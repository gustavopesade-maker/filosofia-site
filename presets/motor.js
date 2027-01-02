// Motor de presets: um único passe de WebGL 2, sem IA e sem rede.
// Cada preset é uma receita fixa (ver receitas.js). A foto só é medida para separar
// luz geral de detalhe (filtro guiado), nunca para escolher ajustes sozinha.
const VS = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv=vec2(p.x*.5+.5,.5-p.y*.5); gl_Position=vec4(p,0.,1.); }`;

const FS = `#version 300 es
precision highp float; precision highp sampler3D;
in vec2 uv; out vec4 o;
uniform sampler2D uFoto,uBase,uBorrao;
uniform sampler3D uFilme; uniform float uTemFilme;
uniform vec2 uPx; uniform float uProp,uForca;
uniform vec3 uWB; uniform float uExp,uSombras,uRealces,uContraste,uPreto,uBranco,uClareza,uNitidez;
uniform float uSat,uVib,uDesbota,uTeto,uBrilho,uVinheta,uGrao,uPB;
uniform vec3 uMixPB,uTomS,uTomM,uTomL,uCorBrilho; uniform vec3 uCores[8];
const vec3 Y=vec3(.299,.587,.114);
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ruido(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
vec3 rgb2hsl(vec3 c){ float a=max(c.r,max(c.g,c.b)),b=min(c.r,min(c.g,c.b)),d=a-b,l=(a+b)*.5,h=0.;
  if(d>1e-5){ if(a==c.r)h=mod((c.g-c.b)/d,6.); else if(a==c.g)h=(c.b-c.r)/d+2.; else h=(c.r-c.g)/d+4.; }
  return vec3(h*60.,d<1e-5?0.:d/(1.-abs(2.*l-1.)+1e-5),l); }
vec3 hsl2rgb(vec3 h){ vec3 k=clamp(abs(mod(h.x/60.+vec3(0,4,2),6.)-3.)-1.,0.,1.); return h.z+h.y*(k-.5)*(1.-abs(2.*h.z-1.)); }
float S(float x,float k){ float p=.45,e=1.+abs(k)*1.5; if(k<0.)e=1./e; x=clamp(x,0.,1.);
  return x<p?p*pow(x/p,e):1.-(1.-p)*pow((1.-x)/(1.-p),e); }
vec3 cabe(vec3 c,float l){ float m=max(c.r,max(c.g,c.b)); l=clamp(l,0.,1.); return m>1.?l+(c-l)*(1.-l)/max(m-l,1e-4):max(c,0.); }
void main(){
  vec3 c0=texture(uFoto,uv).rgb, c=c0;
  if(uNitidez>0.){ vec3 v=(texture(uFoto,uv+vec2(uPx.x,0)).rgb+texture(uFoto,uv-vec2(uPx.x,0)).rgb+texture(uFoto,uv+vec2(0,uPx.y)).rgb+texture(uFoto,uv-vec2(0,uPx.y)).rgb)*.25;
    c=clamp(c+clamp(dot(c0-v,Y),-.08,.08)*uNitidez*2.,0.,1.); }
  float L0=dot(c0,Y);
  // temperatura e exposição em luz linear; a curva racional mantém o branco no lugar
  vec3 l=pow(c,vec3(2.2))*uWB; float g=exp2(uExp); l=l*g/(1.+l*(g-1.)); c=pow(l,vec3(1./2.2));
  if(uPB>.5) c=vec3(clamp(dot(c,uMixPB),0.,1.));
  float L=dot(c,Y); vec2 ab=texture(uBase,uv).rg;
  float b=clamp((ab.x*L0+ab.y)*(L+.004)/(L0+.004),0.,1.), d=L-b;
  float q=1.-b; float b1=b+uSombras*2.6*b*q*q*q*smoothstep(0.,.05,b)-uRealces*2.2*q*b*b*b;
  float N=b1+d*(1.+uClareza*1.5*(1.-.5*smoothstep(.75,1.,b)));
  N=S(N,uContraste); N=(N-uPreto)/(uBranco-uPreto); N=clamp(N,0.,1.);
  float k=(N+.002)/(L+.002); c=N+(c*k-N)*pow(min(1.,1.25/k),.75); c=cabe(c,N); // sombra muito clareada não pode inventar cor
  if(uTemFilme>.5) c=texture(uFilme,clamp(c,0.,1.)*(32./33.)+.5/33.).rgb; // tabela de cor de um filme (filmes/)
  if(uPB<.5){
    // cores: 8 famílias, cada uma com matiz, saturação e luz
    vec3 h=rgb2hsl(c); float C[8]=float[8](0.,30.,60.,120.,180.,225.,270.,320.); float G[9]=float[9](40.,30.,30.,60.,60.,45.,45.,50.,40.);
    vec3 aj=vec3(0.); for(int i=0;i<8;i++){ float x=mod(h.x-C[i]+540.,360.)-180.; float w=x<0.?1.+x/G[i]:1.-x/G[i+1]; aj+=uCores[i]*max(w,0.); }
    float cr=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)),w=smoothstep(.03,.2,cr); aj.y=aj.y>0.?aj.y*(1.-.6*h.y):aj.y; aj.z*=aj.z>0.?1.-dot(c,Y):1.;
    vec3 n=hsl2rgb(vec3(h.x+aj.x*w,clamp(h.y*(1.+aj.y*w),0.,1.),h.z)); float ln=dot(n,Y),alvo=clamp(dot(c,Y)*(1.+aj.z*w),0.,1.);
    c=cabe(n*(alvo+.002)/(ln+.002),alvo);
    float l2=dot(c,Y),sa=rgb2hsl(c).y; float pele=1.-.55*smoothstep(-5.,12.,h.x)*(1.-smoothstep(38.,55.,h.x));
    float f=1.+uSat+uVib*(1.-sa)*pele; c=cabe(l2+(c-l2)*max(f,0.),l2);
  }
  float t=dot(c,Y);
  c+=uTomS*(1.-smoothstep(0.,.6,t))*(.35+t)+uTomM*4.*t*(1.-t)*.35+uTomL*smoothstep(.35,1.,t)*(1.25-t*.55);
  c=uDesbota+clamp(c,0.,1.)*(uTeto-uDesbota);
  if(uBrilho>0.){ vec3 bb=texture(uBorrao,uv).rgb; bb*=smoothstep(.25,.85,dot(bb,Y)); bb=uPB>.5?vec3(dot(bb,Y)):bb; bb=bb*bb*uCorBrilho; c=1.-(1.-clamp(c,0.,1.))*(1.-bb*uBrilho); }
  vec2 v=(uv-.5)*vec2(min(uProp,1.25),min(1./uProp,1.25)); float vd=smoothstep(.22,.85,length(v)); c*=1.-uVinheta*vd*(uVinheta>0.?1.:0.); 
  if(uGrao>0.){ vec2 gp=uv*vec2(uProp>1.?uProp:1.,uProp>1.?1.:1./uProp)*620.; float r=(ruido(gp)+ruido(gp*2.1+7.))-1.; float y=dot(c,Y); c+=r*uGrao*.22*(1.-abs(2.*y-1.)*.6); }
  o=vec4(mix(c0,clamp(c,0.,1.),uForca),1.);
}`;

export const tela = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
export const reduz = (f, max) => { const k = Math.min(1, max / Math.max(f.width, f.height)), c = tela(f.width * k, f.height * k), x = c.getContext('2d', { willReadFrequently: max < 600 }); x.imageSmoothingQuality = 'high'; x.drawImage(f, 0, 0, c.width, c.height); return c; };

// média em janela (2r+1)², com soma corrida: custo independe do raio
function media(a, w, h, r) {
  const t = new Float32Array(a.length), o = new Float32Array(a.length);
  for (let y = 0; y < h; y++) { let s = 0, n = 0, i = y * w; for (let x = 0; x < Math.min(r, w); x++) { s += a[i + x]; n++; } for (let x = 0; x < w; x++) { if (x + r < w) { s += a[i + x + r]; n++; } if (x - r - 1 >= 0) { s -= a[i + x - r - 1]; n--; } t[i + x] = s / n; } }
  for (let x = 0; x < w; x++) { let s = 0, n = 0; for (let y = 0; y < Math.min(r, h); y++) { s += t[y * w + x]; n++; } for (let y = 0; y < h; y++) { if (y + r < h) { s += t[(y + r) * w + x]; n++; } if (y - r - 1 >= 0) { s -= t[(y - r - 1) * w + x]; n--; } o[y * w + x] = s / n; } }
  return o;
}
// Filtro guiado: L ≈ a·L + b respeitando bordas, para clarear sombras sem auréola.
export function separaLuz(c) {
  const w = c.width, h = c.height, p = c.getContext('2d').getImageData(0, 0, w, h).data, n = w * h, L = new Float32Array(n), L2 = new Float32Array(n);
  for (let i = 0; i < n; i++) { const v = (p[i * 4] * .299 + p[i * 4 + 1] * .587 + p[i * 4 + 2] * .114) / 255; L[i] = v; L2[i] = v * v; }
  const r = Math.max(4, Math.round(Math.max(w, h) / 22)), m = media(L, w, h, r), m2 = media(L2, w, h, r), a = new Float32Array(n), b = new Float32Array(n);
  for (let i = 0; i < n; i++) { const v = Math.max(0, m2[i] - m[i] * m[i]); a[i] = v / (v + .012); b[i] = m[i] * (1 - a[i]); }
  const A = media(a, w, h, r), B = media(b, w, h, r), o = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { o[i * 4] = A[i]; o[i * 4 + 1] = B[i]; o[i * 4 + 3] = 1; }
  return { w, h, o };
}
function borra(c) {
  const w = c.width, h = c.height, p = c.getContext('2d').getImageData(0, 0, w, h).data, r = Math.max(2, Math.round(Math.max(w, h) / 40)), o = new Uint8Array(w * h * 4).fill(255);
  for (let k = 0; k < 3; k++) { let a = new Float32Array(w * h); for (let i = 0; i < a.length; i++) a[i] = p[i * 4 + k]; a = media(media(a, w, h, r), w, h, r); for (let i = 0; i < a.length; i++) o[i * 4 + k] = a[i]; }
  return { w, h, o };
}

const matizRGB = (g) => [0, 4, 2].map((d) => Math.min(1, Math.max(0, Math.abs((g / 60 + d) % 6 - 3) - 1)));
// [matiz, intensidade] → deslocamento de cor sem mudar a luz
const tom = (t) => { if (!t) return [0, 0, 0]; const c = matizRGB(t[0]), y = c[0] * .299 + c[1] * .587 + c[2] * .114; return c.map((v) => (v - y) * t[1]); };
const CORES = ['vermelho', 'laranja', 'amarelo', 'verde', 'agua', 'azul', 'roxo', 'rosa'];

export class Motor {
  constructor() {
    this.cv = document.createElement('canvas');
    const gl = this.gl = this.cv.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true });
    if (!gl) throw new Error('sem-webgl');
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const p = this.p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    this.u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name.replace('[0]', ''); this.u[n] = gl.getUniformLocation(p, n); }
    gl.uniform1i(this.u.uFoto, 0); gl.uniform1i(this.u.uBase, 1); gl.uniform1i(this.u.uBorrao, 2); gl.uniform1i(this.u.uFilme, 3); this.filmes = []; this._filme(null);
    this.tx = {}; this.max = Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE));
  }
  _tex(nome, un, sobe, mip) { const gl = this.gl; if (this.tx[nome]) gl.deleteTexture(this.tx[nome]); const t = this.tx[nome] = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + un); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); sobe(gl);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); if (mip) gl.generateMipmap(gl.TEXTURE_2D); }
  // filmes.png: uma faixa de 33 linhas por filme; cada faixa tem 33 quadros de 33×33 (vermelho → x, verde → y, azul → quadro)
  carregaFilmes(c) { const n = 33, x = c.getContext('2d', { willReadFrequently: true }); for (let k = 0; k * n < c.height; k++) { const p = x.getImageData(0, k * n, n * n, n).data, o = new Uint8Array(n ** 3 * 4); for (let b = 0; b < n; b++) for (let g = 0; g < n; g++) o.set(p.subarray((g * n * n + b * n) * 4, (g * n * n + b * n + n) * 4), (b * n + g) * n * 4); this.filmes.push(this._filme(o)); } }
  _filme(o) { const gl = this.gl, t = gl.createTexture(), n = o ? 33 : 1; gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_3D, t); gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA8, n, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, o || new Uint8Array(4)); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D, k, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t; }
  foto(c) { // c: canvas com a foto
    const b = separaLuz(reduz(c, 384)), g = borra(reduz(c, 200)); this.w = c.width; this.h = c.height;
    this._tex('foto', 0, (gl) => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c), true);
    this._tex('base', 1, (gl) => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, b.w, b.h, 0, gl.RGBA, gl.FLOAT, b.o));
    this._tex('borrao', 2, (gl) => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, g.w, g.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, g.o));
  }
  desenha(r, forca, lado) { // devolve o canvas do motor com o resultado
    const gl = this.gl, u = this.u, k = Math.min(1, lado / Math.max(this.w, this.h)), W = Math.max(1, Math.round(this.w * k)), H = Math.max(1, Math.round(this.h * k)), f = (n, v) => gl.uniform1f(u[n], v ?? 0);
    if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; } gl.viewport(0, 0, W, H);
    const t = r.temp || 0, m = r.matiz || 0, wb = [1 + t * .42, 1 - m * .22, 1 - t * .5], mx = Math.max(...wb);
    gl.uniform3fv(u.uWB, wb.map((v) => v / mx)); f('uForca', forca); gl.uniform2f(u.uPx, 1 / (this.w * Math.min(1, 1500 / Math.max(this.w, this.h))), 1 / (this.h * Math.min(1, 1500 / Math.max(this.w, this.h)))); f('uProp', this.w / this.h);
    f('uExp', r.exposicao); f('uSombras', r.sombras); f('uRealces', r.realces); f('uContraste', r.contraste); f('uPreto', r.preto); f('uBranco', r.branco ?? 1); f('uClareza', r.clareza); f('uNitidez', r.nitidez);
    f('uSat', r.sat); f('uVib', r.vib); f('uDesbota', r.desbota); f('uTeto', r.teto ?? 1); f('uBrilho', r.brilho); f('uVinheta', r.vinheta); f('uGrao', r.grao); f('uPB', r.pb ? 1 : 0);
    gl.uniform3fv(u.uMixPB, r.pb || [0, 0, 0]); gl.uniform3fv(u.uTomS, tom(r.tomS)); gl.uniform3fv(u.uTomM, tom(r.tomM)); gl.uniform3fv(u.uTomL, tom(r.tomL)); gl.uniform3fv(u.uCorBrilho, r.corBrilho || [1, 1, 1]);
    const fl = this.filmes[r.filme]; f('uTemFilme', fl ? 1 : 0); if (fl) { gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_3D, fl); }
    gl.uniform3fv(u.uCores, CORES.flatMap((n) => r.cores?.[n] || [0, 0, 0])); gl.drawArrays(gl.TRIANGLES, 0, 3); return this.cv;
  }
}
