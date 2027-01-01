import * as SH from './shaders.js';
import { lookPorId } from './looks.js';
import { matriz, paraGL } from './geo.js';

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a + (b - a) * t;
const MODO = { nenhum: 0, desfoque: 1, cor: 2, degrade: 3, imagem: 4, transparente: 5, pb: 6 };

export class Renderizador {
  constructor() {
    this.cv = document.createElement('canvas');
    const gl = this.gl = this.cv.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) throw new Error('Este navegador não oferece WebGL2, necessário para editar.');
    this.max = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.pr = {}; this.fb = {}; this.cache = new Map();
    for (const n of ['CENA', 'LENTE', 'PELE', 'LUZ', 'LUZB', 'COR', 'GAUSS', 'FINAL', 'ANIMA']) this.pr[n] = this.#programa(SH[n], n);
    this.branco = this.#dados(new Float32Array([1]), 1, 1);
  }

  #programa(fs, nome) {
    const gl = this.gl, p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, SH.VERT], [gl.FRAGMENT_SHADER, fs]]) {
      const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(`Shader ${nome}: ${gl.getShaderInfoLog(o)}`);
      gl.attachShader(p, o);
    }
    gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`Programa ${nome}: ${gl.getProgramInfoLog(p)}`);
    const u = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const a = gl.getActiveUniform(p, i), n = a.name.replace('[0]', '');
      u[n] = { l: gl.getUniformLocation(p, a.name), t: a.type };
    }
    return { p, u };
  }

  #filtro(mip) {
    const gl = this.gl;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  #dados(f32, w, h, borda) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    if (borda) { const d = new Float32Array(w * h * 2); for (let i = 0; i < w * h; i++) { d[i * 2] = f32[i]; d[i * 2 + 1] = borda[i]; } gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, w, h, 0, gl.RG, gl.FLOAT, d); }
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, w, h, 0, gl.RED, gl.FLOAT, f32);
    this.#filtro(false); return t;
  }
  // Textura de uma fonte (canvas, imagem, vídeo ou {data,w,h}); guarda as mais recentes.
  textura(src, viva = false) {
    if (!src) return this.branco;
    const gl = this.gl; let e = this.cache.get(src);
    if (e && !viva) { this.cache.delete(src); this.cache.set(src, e); return e; }
    if (src.data instanceof Float32Array) e = this.#dados(src.data, src.w, src.h, src.borda);
    else {
      e = e || gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, e);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      this.#filtro(!viva); if (!viva) gl.generateMipmap(gl.TEXTURE_2D);
    }
    this.cache.set(src, e);
    while (this.cache.size > 8) { const k = this.cache.keys().next().value; gl.deleteTexture(this.cache.get(k)); this.cache.delete(k); }
    return e;
  }
  esquece(src) { const t = this.cache.get(src); if (t) { this.gl.deleteTexture(t); this.cache.delete(src); } }

  #alvo(nome, w, h, dez = false) {
    const gl = this.gl; let f = this.fb[nome];
    if (f && f.w === w && f.h === h) return f;
    if (f) { gl.deleteTexture(f.t); gl.deleteFramebuffer(f.f); }
    f = { w, h, t: gl.createTexture(), f: gl.createFramebuffer() };
    gl.bindTexture(gl.TEXTURE_2D, f.t);
    if (dez) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB10_A2, w, h, 0, gl.RGBA, gl.UNSIGNED_INT_2_10_10_10_REV, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    this.#filtro(false); gl.bindFramebuffer(gl.FRAMEBUFFER, f.f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, f.t, 0);
    return this.fb[nome] = f;
  }
  #mip(f) { const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D, f.t); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }

  #passo(nome, alvo, v) {
    const gl = this.gl, { p, u } = this.pr[nome]; gl.useProgram(p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, alvo ? alvo.f : null);
    gl.viewport(0, 0, alvo ? alvo.w : this.cv.width, alvo ? alvo.h : this.cv.height);
    let un = 0; v.uFlip = alvo ? 0 : 1;
    for (const n in u) {
      const { l, t } = u[n], x = v[n];
      if (t === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + un); gl.bindTexture(gl.TEXTURE_2D, x || this.branco); gl.uniform1i(l, un++); }
      else if (x === undefined) continue;
      else if (t === gl.FLOAT) gl.uniform1f(l, x);
      else if (t === gl.INT) gl.uniform1i(l, x);
      else if (t === gl.FLOAT_VEC2) gl.uniform2fv(l, x);
      else if (t === gl.FLOAT_VEC3) gl.uniform3fv(l, x);
      else if (t === gl.FLOAT_VEC4) gl.uniform4fv(l, x);
      else if (t === gl.FLOAT_MAT3) gl.uniformMatrix3fv(l, false, x);
    }
    gl.activeTexture(gl.TEXTURE0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // Versão desfocada e pequena; sigma em fração do lado menor.
  #baixa(nome, src, asp, sigma, corte = 0) {
    const m = Math.max(12, Math.round(3 / sigma)), w = asp > 1 ? Math.round(m * asp) : m, h = asp > 1 ? m : Math.round(m / asp);
    const a = this.#alvo(nome + 'a', w, h), b = this.#alvo(nome, w, h);
    this.#passo('GAUSS', a, { uSrc: src, uDir: [1 / w, 0], uCorte: corte });
    this.#passo('GAUSS', b, { uSrc: a.t, uDir: [0, 1 / h], uCorte: 0 });
    return b.t;
  }

  /* d: {base, w, h (px da foto), matte, prof, r (receita), W, H (px da saída), inteiro, ganho, refProf, viva} */
  desenha(d) {
    const { r, W, H } = d, a = r.aj, n = (k) => a[k] / 100, asp = W / H;
    if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; }
    const X = paraGL(matriz(d.w, d.h, r.geo, d.inteiro));
    const base = this.textura(d.base, d.viva), matte = d.matte ? this.textura(d.matte) : null, prof = d.prof ? this.textura(d.prof) : null;
    const modo = matte ? MODO[r.fundo.modo] : 0, comum = { uX: X, uAsp: asp, uTemProf: prof ? 1 : 0, uProf: prof };

    let desf = null;
    if (modo === 1) {
      const k = Math.min(1, 900 / Math.max(W, H)), f = this.#alvo('lente', Math.round(W * k), Math.round(H * k));
      this.#passo('LENTE', f, { ...comum, uBase: base, uMatte: matte, uRaio: (r.fundo.raio / 100) * .075 * Math.min(1, asp), uRef: d.refProf ?? .8, uPxB: [d.w, d.h] });
      desf = f.t;
    }
    let fuv = [1, 1, 0, 0], fimg = null;
    if (modo === 4 && r.fundo.img) {
      fimg = this.textura(r.fundo.img); const fa = r.fundo.img.width / r.fundo.img.height;
      fuv = fa > asp ? [asp / fa, 1, 0, 0] : [1, fa / asp, 0, 0];
    }
    let t1 = this.#alvo('cena', W, H);
    this.#passo('CENA', t1, { uX: X, uBase: base, uMatte: matte, uFundo: fimg, uDesfoque: desf, uModo: modo, uTemMatte: matte ? 1 : 0,
      uCorA: hex(r.fundo.corA), uCorB: hex(r.fundo.corB), uFundoUv: fuv, uTx: d.matte ? [1 / d.matte.width, 1 / d.matte.height] : [0, 0] });

    const L = lookPorId(r.look), f = L.id === 'original' ? 0 : r.forca / 100, c = L.c || {}, fx = L.fx || {}, ll = L.l;
    const pele = Math.min(1, n('pele') + (L.pele || 0) * f);
    if (pele > 0) { const t = this.#alvo('pele', W, H), R = .011 * Math.min(W, H); this.#passo('PELE', t, { uSrc: t1.t, uR: [R / W, R / H], uForca: pele }); t1 = t; }
    this.#mip(t1);
    const baixa = this.#baixa('bx', t1.t, asp, .03);

    // A luz escolhida no estúdio substitui a do look.
    let flash = 0, amb = 1, pts = [];
    if (r.luz) { flash = r.luz.flash; amb = r.luz.amb; pts = r.luz.pontos; }
    else if (ll && f > 0) { flash = (ll.flash || 0) * f; amb = mix(1, ll.amb ?? 1, f); pts = (ll.pontos || []).map((p) => ({ ...p, i: p.i * f })); }
    const LP = [0, 0, 0, 0, 0, 0], LC = [0, 0, 0, 0, 0, 0];
    pts.forEach((p, i) => { LP.splice(i * 3, 3, p.x * asp, p.y, p.z); LC.splice(i * 3, 3, ...p.cor.map((v) => (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4) * p.i)); });
    const temLuz = flash > 0 || pts.length > 0, v3 = (k, z) => c[k] || [z, z, z];

    let luz = null;
    if (temLuz || amb !== 1) {
      const lw = asp > 1 ? 720 : Math.round(720 * asp), lh = Math.round(lw / asp), a = this.#alvo('luz', lw, lh, true), b = this.#alvo('luzb', lw, lh, true);
      this.#passo('LUZ', a, { ...comum, uGanho: d.ganho ?? 1, uFlash: flash, uAmb: amb, uNL: pts.length, uLP: LP, uLC: LC });
      this.#passo('LUZB', b, { ...comum, uSrc: a.t, uRaio: .0125 }); luz = b.t;
    }
    const t2 = this.#alvo('cor', W, H, true);
    this.#passo('COR', t2, { uSrc: t1.t, uBaixa: baixa, uLuz: luz, uTemLuz: luz ? 1 : 0,
      uExposicao: n('exposicao') * 1.8, uContraste: n('contraste') * .85, uRealces: n('realces'), uSombras: n('sombras'), uTemp: n('temp'), uMatiz: n('matiz'),
      uVibracao: n('vibracao'), uSaturacao: n('saturacao'), uClareza: n('clareza') * .9, uDesbotado: n('desbotado'),
      uWB: (r.wb || [1, 1, 1]).map((v) => v ** n('neutro')), uBrancos: n('brancos'), uPretos: n('pretos'), uSujeito: n('sujeito'), uRosto: n('rosto'), uResto: n('resto'), uMatte: matte, uTemMatte: matte ? 1 : 0, uX: X,
      uOmbro: temLuz ? 1 : Math.min(1, Math.max(0, n('exposicao') * 2.5, n('sombras') * 1.5, n('realces') * 2, n('sujeito') * 3, n('rosto') * 3, n('brancos') * 2)),
      uMix: f, uLSat: c.sat ?? 1, uLCon: c.con ?? 0, uLFade: c.fade ?? 0, uGuarda: L.guarda ?? 1, uPB: L.id === 'pb' ? 1 : 0,
      uLift: v3('lift', 0), uGama: v3('gama', 1), uGain: v3('gain', 1), uTSom: v3('som', 0), uTLuz: v3('luz', 0) });
    this.#mip(t2);
    const g = (k) => (fx[k] || 0) * f, brilho = g('brilho') + n('brilho'), halo = g('halo');
    const g1 = brilho > 0 || halo > 0 ? this.#baixa('g1', t2.t, asp, .012, .62) : null, g2 = brilho > 0 ? this.#baixa('g2', t2.t, asp, .055, .5) : null;
    const px = Math.max(1, Math.min(W, H) / 1300);
    this.#passo('FINAL', null, { uSrc: t2.t, uG1: g1, uG2: g2, uMatte: matte, uX: X, uE: [px / W, px / H], uAsp: asp, uSeed: d.semente ?? 3,
      uBrilho: brilho, uHalo: halo, uCA: g('ca'), uSuave: g('suave'), uNitidez: g('nitidez') + Math.max(0, n('nitidez')) * 1.4, uVinheta: g('vinheta') + n('vinheta'),
      uGrao: g('grao') + n('grao'), uRuido: g('ruido'), uVaza: g('vaza'), uTransp: modo === 5 ? 1 : 0 });
    return this.cv;
  }

  anima(src, prof, W, H, p) {
    if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; }
    this.#passo('ANIMA', null, { uSrc: this.textura(src), uProf: this.textura(prof), uDes: p.des, uZoom: p.zoom, uZProf: p.zprof, uFoco: p.foco, uBril: p.bril });
    return this.cv;
  }
  // Solta os buffers grandes depois de exportar.
  libera() { const gl = this.gl; for (const k in this.fb) { gl.deleteTexture(this.fb[k].t); gl.deleteFramebuffer(this.fb[k].f); } this.fb = {}; }
}
