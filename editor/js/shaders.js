// Shaders GLSL ES 3.0. Convenção: uv (0,0) = canto superior esquerdo da imagem.
export const VERT = `#version 300 es
in vec2 p; out vec2 uv; uniform float uFlip;
void main(){ uv=p*.5+.5; if(uFlip>.5) uv.y=1.-uv.y; gl_Position=vec4(p,0.,1.); }`;

const HEAD = `#version 300 es
precision highp float; precision highp int;
in vec2 uv; out vec4 o;
float luma(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 hash3(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
vec3 toLin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }
vec3 toS(vec3 c){ c=max(c,0.); return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); }
`;

// Semelhança com tom de pele (qualquer tom: o matiz varia pouco, a luminância muito).
const SKIN = `
float pele(vec3 c){
  float cb=dot(c,vec3(-.169,-.331,.5)), cr=dot(c,vec3(.5,-.419,-.081));
  float a=(cb+.095)/.085, b=(cr-.095)/.07;
  return exp(-(a*a+b*b))*smoothstep(.04,.18,luma(c));
}
`;

// 1. Recorta, gira e troca o fundo. Saída: rgb + alfa = sujeito.
export const CENA = HEAD + `
uniform sampler2D uBase,uMatte,uFundo,uDesfoque; uniform mat3 uX; uniform vec2 uTx;
uniform int uModo; uniform vec3 uCorA,uCorB; uniform vec4 uFundoUv; uniform float uTemMatte;
float M(vec2 s){ return texture(uMatte,s).r; }
void main(){
  vec2 s=(uX*vec3(uv,1.)).xy; vec3 c=texture(uBase,s).rgb; float m=1.;
  if(uTemMatte>.5){
    m=smoothstep(.04,.96,M(s));
    if(uModo>0 && m>.002 && m<.998){
      // Na borda, busca a cor um pouco para dentro do sujeito: evita a auréola do fundo antigo.
      vec2 g=vec2(M(s+vec2(uTx.x,0.))-M(s-vec2(uTx.x,0.)),M(s+vec2(0.,uTx.y))-M(s-vec2(0.,uTx.y)));
      float l=length(g);
      if(l>1e-4 && uModo!=1) c=mix(c,texture(uBase,s+g/l*uTx*3.).rgb,(1.-m)*.85);
    }
  }
  vec3 b=c;
  if(uModo==1){ vec4 d=texture(uDesfoque,uv); b=d.rgb; }
  else if(uModo==2) b=uCorA;
  else if(uModo==3) b=mix(uCorA,uCorB,smoothstep(0.,1.,uv.y*.85+uv.x*.15));
  else if(uModo==4) b=texture(uFundo,(uv-.5)*uFundoUv.xy+.5).rgb;
  else if(uModo==5) b=c;
  else if(uModo==6) b=vec3(luma(c));
  o=vec4(mix(b,c,m),m);
}`;

// Desfoque de lente do fundo: disco dourado, ignora o sujeito e acende os pontos de luz.
export const LENTE = HEAD + `
uniform sampler2D uBase,uMatte,uProf; uniform mat3 uX; uniform float uRaio,uAsp,uTemProf,uRef; uniform vec2 uPxB;
void main(){
  vec2 s0=(uX*vec3(uv,1.)).xy; float r=uRaio;
  if(uTemProf>.5) r*=clamp((uRef-texture(uProf,s0).r)*2.6,.22,1.);
  // Cada amostra lê um mipmap do tamanho do vão entre elas: suave e sem granulado.
  float vao=r*.16; vec2 e=(mat2(uX)*vec2(vao/uAsp,vao)); float lod=max(0.,log2(max(abs(e.x)*uPxB.x,abs(e.y)*uPxB.y)));
  vec3 a=vec3(0.); float w=0.;
  for(int i=0;i<110;i++){
    float f=sqrt((float(i)+.5)/110.), t=float(i)*2.39996;
    vec2 s=(uX*vec3(uv+vec2(cos(t)/uAsp,sin(t))*f*r,1.)).xy;
    vec3 c=textureLod(uBase,s,lod).rgb; float k=(1.-smoothstep(.01,.35,textureLod(uMatte,s,max(0.,lod-1.)).r))+1e-4;
    float l=luma(c); k*=1.+7.*pow(l,7.); a+=toLin(c)*k; w+=k;
  }
  o=vec4(toS(a/w),1.);
}`;

// 2. Suaviza só a pele, preservando bordas (bilateral) e devolvendo parte da textura.
export const PELE = HEAD + SKIN + `
uniform sampler2D uSrc; uniform vec2 uR; uniform float uForca;
void main(){
  vec4 t=texture(uSrc,uv); vec3 c=t.rgb; float sk=pele(c);
  if(sk<.03){ o=t; return; }
  vec3 a=c; float w=1.;
  for(int i=0;i<40;i++){
    float f=sqrt((float(i)+.5)/40.), g=float(i)*2.39996;
    vec3 q=texture(uSrc,uv+vec2(cos(g),sin(g))*f*uR).rgb; vec3 d=q-c;
    float k=exp(-dot(d,d)*130.)*exp(-f*f*1.4); a+=q*k; w+=k;
  }
  o=vec4(mix(c,a/w,sk*uForca*.82),t.a);
}`;

// 3. Mapa de luz: relevo, sombras e queda do flash, em resolução fixa (igual na prévia e no arquivo final).
// uProf: r = profundidade (1 = perto), g = silhueta (1 = degrau entre objetos, onde não há relevo confiável).
export const LUZ = HEAD + `
uniform sampler2D uProf; uniform mat3 uX; uniform float uAsp,uTemProf,uGanho,uFlash,uAmb;
uniform int uNL; uniform vec3 uLP[2]; uniform vec3 uLC[2];
const float Z=.62;
vec2 D2(vec2 q){
  if(uTemProf>.5) return texture(uProf,(uX*vec3(q,1.)).xy).rg;
  vec2 k=(q-vec2(.5,.46))*(uAsp>1.?vec2(uAsp,1.):vec2(1.,1./uAsp)); return vec2(1.-smoothstep(.12,.85,length(k)),0.);
}
float D(vec2 q){ return D2(q).x; }
vec2 grad(vec2 q,float e){
  vec2 x=vec2(e/uAsp,0.), y=vec2(0.,e);
  return vec2(D(q+x)-D(q-x),D(q+y)-D(q-y))*Z/(2.*e);
}
void main(){
  vec2 q=uv, d2=D2(q); float d=d2.x;
  vec2 g=grad(q,.005)*.55+grad(q,.013)*.75; g*=1.-d2.y; g/=sqrt(1.+dot(g,g)*.2); vec3 n=normalize(vec3(-g,1.));
  float perto=smoothstep(.22,.95,d);
  vec3 e=vec3(uAmb*(1.-.6*uFlash))+uFlash*uGanho*vec3(1.02,1.,.97)*(.06+1.3*perto*perto*pow(n.z,1.3));
  vec3 P=vec3(q.x*uAsp,q.y,d*Z);
  for(int i=0;i<2;i++){
    if(i>=uNL) break;
    vec3 L=uLP[i]-P; float r=length(L); vec3 l=L/r;
    float dif=clamp((dot(n,l)+.22)/1.22,0.,1.); dif*=dif*.35+.65;
    float at=1./(1.+r*r*1.6), s=1.;
    if(uTemProf>.5){
      vec3 st=l*min(r,.5)/28.; float j=hash(gl_FragCoord.xy+float(i)*17.);
      for(int k=1;k<=28;k++){
        vec3 p=P+st*(float(k)-.5+j*.9); vec2 h=vec2(p.x/uAsp,p.y);
        if(h.x<0.||h.x>1.||h.y<0.||h.y>1.) break;
        vec2 o2=D2(h); float df=o2.x*Z-p.z;
        // Só sombra própria (nariz, queixo, dobras): a distância real até o fundo é desconhecida.
        s=min(s,1.-smoothstep(.01,.05,df)*(1.-smoothstep(.1,.18,df))*(1.-o2.y)*(1.-float(k)/32.));
      }
      s=mix(1.,s,.7);
    }
    e+=uLC[i]*uGanho*dif*at*s*2.5;
  }
  o=vec4(sqrt(clamp(e/8.,0.,1.)),1.);
}`;

// Suaviza o mapa de luz sem atravessar silhuetas; nas bordas, herda a luz do lado certo.
export const LUZB = HEAD + `
uniform sampler2D uSrc,uProf; uniform mat3 uX; uniform float uAsp,uTemProf,uRaio;
vec2 D2(vec2 q){ return texture(uProf,(uX*vec3(q,1.)).xy).rg; }
void main(){
  vec3 c=texture(uSrc,uv).rgb; if(uTemProf<.5){ o=vec4(c,1.); return; }
  vec2 d=D2(uv); vec3 a=c*.02; float w=.02, r=uRaio*(1.+d.y*1.3);
  for(int i=0;i<44;i++){
    float f=sqrt((float(i)+.5)/44.), t=float(i)*2.39996; vec2 p=uv+vec2(cos(t)/uAsp,sin(t))*f*r, e=D2(p); float z=(e.x-d.x)/.045;
    float k=exp(-z*z)*exp(-f*f*1.5)*(1.04-e.y); a+=texture(uSrc,p).rgb*k; w+=k;
  }
  o=vec4(a/w,1.);
}`;

// 4. Aplica a luz, os ajustes e o look.
export const COR = HEAD + SKIN + `
uniform sampler2D uSrc,uBaixa,uLuz; uniform float uTemLuz;
uniform float uExposicao,uContraste,uRealces,uSombras,uTemp,uMatiz,uVibracao,uSaturacao,uClareza,uDesbotado,uOmbro;
uniform vec3 uWB; uniform float uBrancos,uPretos,uSujeito,uRosto,uResto,uTemMatte; uniform sampler2D uMatte; uniform mat3 uX;
uniform float uMix,uLSat,uLCon,uLFade,uGuarda,uPB; uniform vec3 uLift,uGama,uGain,uTSom,uTLuz;
vec3 look(vec3 c){
  vec3 x=pow(max(c*uGain+uLift*(1.-c),0.),1./uGama); x=min(x,1.15);
  float k=clamp(uLCon,-1.,1.); vec3 y=clamp(x,0.,1.);
  x=k>0.?mix(x,y*y*(3.-2.*y),k):mix(x,.5+(x-.5)*.55,-k);
  float l=luma(x); x=mix(vec3(l),x,uLSat); x=mix(x,vec3(l),uPB);
  l=clamp(l,0.,1.); x+=uTSom*(1.-l)*(1.-l)+uTLuz*l*l;
  return x*(1.-uLFade*.16)+uLFade*.085;
}
void main(){
  vec4 t=texture(uSrc,uv); vec3 c=t.rgb, orig=c, bx=texture(uBaixa,uv).rgb;
  // Pontos de preto e de branco.
  float bp=-uPretos*.2, wp=1.-uBrancos*(uBrancos>0.?.45:.25), Ll=clamp((luma(bx)-bp)/(wp-bp),0.,1.); c=max((c-bp)/(wp-bp),0.);
  c=max(c+uClareza*(luma(c)-Ll)*(1.-abs(2.*Ll-1.)*.55)*.9,0.);
  float som=1.-smoothstep(0.,.58,Ll), rea=smoothstep(.42,1.,Ll);
  // Luz por região: pessoa, rosto (pele dentro da pessoa) e fundo. Sem recorte, usa as áreas escuras no lugar da pessoa.
  float ev=uExposicao+uSombras*som*1.5+uRealces*rea*1.15, eb=0.; if(uSujeito!=0.||uRosto!=0.||uResto!=0.){
    vec2 mp=(uX*vec3(uv,1.)).xy; float m=uTemMatte>.5?texture(uMatte,mp).r*.55+textureLod(uMatte,mp,3.5).r*.45:som*.75, f=smoothstep(.1,.5,pele(bx))*(uTemMatte>.5?m:1.);
    ev+=uSujeito*m*2.6+uRosto*f*1.25; eb=uResto*(1.-m)*(uTemMatte>.5?1.6:.7); }
  // Ao escurecer, o que já é branco continua branco em vez de virar cinza chapado.
  vec3 l=toLin(c); float br=smoothstep(.12,1.,luma(l)); if(ev<0.) ev*=1.-br*.92; if(eb<0.) eb*=1.-br*.45; l*=exp2(ev+eb);
  vec3 tp=vec3(1.+.26*uTemp+.07*uMatiz,1.-.13*uMatiz,1.-.28*uTemp+.07*uMatiz), rf=toS(toLin(orig)*uWB*tp); l*=tp;
  l*=uWB;
  if(uTemLuz>.5){ vec3 e=texture(uLuz,uv).rgb; l*=e*e*8.; } c=toS(l);
  const float J=.7; vec3 h=J+(1.-J)*(1.-exp(-(max(c,J)-J)/(1.-J))); c=mix(c,mix(c,h,step(J,c)),uOmbro);
  vec3 y=clamp(c,0.,1.); c=uContraste>0.?mix(c,y*y*(3.-2.*y),uContraste):mix(c,.5+(c-.5)*.5,-uContraste);
  // Clarear e dar contraste satura a pele até ficar laranja: segura a saturação dela perto da original.
  float sk=pele(orig), g=luma(c), a0=max(rf.r,max(rf.g,rf.b)), a1=max(c.r,max(c.g,c.b)), s0=(a0-min(rf.r,min(rf.g,rf.b)))/max(a0,.02), s1=(a1-min(c.r,min(c.g,c.b)))/max(a1,.02);
  c=g+(c-g)*mix(1.,min(1.,(s0*.97+.01)/max(s1,.02)),sk*.85);
  float s=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
  c=mix(vec3(g),c,max(0.,1.+uSaturacao+uVibracao*(1.-s)*(1.-.6*sk)));
  c=c*(1.-uDesbotado*.2)+uDesbotado*.1;
  vec3 k=look(c); float kl=luma(k);
  // Protege a pele: mantém o matiz original e deixa o look agir na luz.
  k=mix(k,kl+(c-luma(c))*mix(1.,uLSat,.5),sk*uGuarda*.55*(1.-uPB));
  c=mix(c,k,uMix); c=mix(c,vec3(luma(c)),uPB*smoothstep(0.,.4,uMix));
  o=vec4(clamp(c,0.,1.),1.);
}`;

// Redução + gaussiana separável. uCorte>0 isola as altas-luzes.
export const GAUSS = HEAD + `
uniform sampler2D uSrc; uniform vec2 uDir; uniform float uCorte;
void main(){
  vec4 a=vec4(0.); float w=0.;
  for(int i=-7;i<=7;i++){ float k=exp(-float(i*i)/18.); vec4 c=texture(uSrc,uv+uDir*float(i));
    if(uCorte>0.) c.rgb*=smoothstep(uCorte,1.,luma(c.rgb)); a+=c*k; w+=k; }
  o=a/w;
}`;

// 5. Acabamento óptico: brilho, halo, lente, vinheta, grão.
export const FINAL = HEAD + `
uniform sampler2D uSrc,uG1,uG2,uMatte; uniform mat3 uX; uniform vec2 uE; uniform float uAsp,uSeed;
uniform float uBrilho,uHalo,uCA,uSuave,uNitidez,uVinheta,uGrao,uRuido,uVaza,uTransp;
vec3 T(vec2 q){ return texture(uSrc,q).rgb; }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec2 q=uv-.5; vec3 c=T(uv);
  if(uCA>0.){ vec2 k=q*dot(q,q)*uCA*.028; c.r=T(uv+k).r; c.b=T(uv-k).b; }
  if(uSuave>0.||uNitidez>0.){
    vec3 b=(T(uv+vec2(uE.x,0.))+T(uv-vec2(uE.x,0.))+T(uv+vec2(0.,uE.y))+T(uv-vec2(0.,uE.y)))*.25;
    c=mix(c,b,uSuave); c+=clamp(c-b,-.12,.12)*uNitidez*1.7;
  }
  vec3 g1=texture(uG1,uv).rgb, g2=texture(uG2,uv).rgb;
  c=1.-(1.-clamp(c,0.,1.))*(1.-clamp((g1*.45+g2*.75)*uBrilho,0.,1.));
  c=1.-(1.-c)*(1.-vec3(1.,.26,.08)*luma(g1)*uHalo*.6);
  vec2 v=q*(uAsp>1.?vec2(1.,mix(1.,1./uAsp,.5)):vec2(mix(1.,uAsp,.5),1.)); float vg=smoothstep(.28,.78,length(v));
  c=uVinheta>0.?c*(1.-uVinheta*vg*.8):c+(1.-c)*(-uVinheta)*vg*.6;
  if(uVaza>0.){
    float a=smoothstep(.62,1.05,uv.x+.13*sin(uv.y*4.1+.7)+.05*sin(uv.y*9.)), b=smoothstep(.5,0.,uv.x+.5*uv.y+.08*sin(uv.x*7.));
    c=1.-(1.-c)*(1.-clamp(vec3(1.,.36,.1)*a*.85+vec3(1.,.62,.28)*b*.5,0.,1.)*uVaza);
  }
  float l=luma(c); vec2 gp=uv*vec2(uAsp,1.)*(uAsp>1.?1.:1./uAsp);
  if(uGrao>0.){ float n=vn(gp*760.+uSeed)*.6+vn(gp*1400.+uSeed+9.)*.4-.5; c+=n*uGrao*.3*(1.-abs(2.*l-1.)*.55); }
  if(uRuido>0.){ vec3 n=hash3(floor(gp*1100.)+uSeed)-.5; c+=mix(vec3(luma(n)),n,.55)*uRuido*.17*(1.15-l); }
  c+=(hash(gl_FragCoord.xy)-.5)/255.; float m=1.;
  if(uTransp>.5) m=smoothstep(.04,.96,texture(uMatte,(uX*vec3(uv,1.)).xy).r);
  o=vec4(clamp(c,0.,1.)*m,m);
}`;

// Foto animada: desloca cada ponto conforme a profundidade (paralaxe).
export const ANIMA = HEAD + `
uniform sampler2D uSrc,uProf; uniform vec2 uDes; uniform float uZoom,uZProf,uFoco,uBril;
void main(){
  vec2 q=(uv-.5)/uZoom+.5, a=q; float ant=1.;
  for(int i=0;i<=24;i++){
    float d=1.-float(i)/24.; vec2 p=.5+(q-.5)/(1.+uZProf*(d-uFoco))+uDes*(d-uFoco); a=p;
    if(texture(uProf,p).r>=d) break;
  }
  o=vec4(texture(uSrc,a).rgb*uBril,1.);
}`;
