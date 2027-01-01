// Utilidades de pixel que não dependem da interface.
export function tela(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
export const ctx = (c, leitura = false) => c.getContext('2d', { willReadFrequently: leitura });
export function escala(src, w, h) { const c = tela(w, h), x = ctx(c, true); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height); return c; }
export const pixels = (c) => ctx(c, true).getImageData(0, 0, c.width, c.height).data;

// Máscara booleana -> regiões separadas (4-vizinhos), da maior para a menor.
export function regioes(m, w, h, minimo = 12) {
  const vis = new Uint8Array(w * h), out = [], pilha = [];
  for (let s = 0; s < w * h; s++) {
    if (!m[s] || vis[s]) continue;
    const r = { x0: w, y0: h, x1: 0, y1: 0, n: 0, px: [] }; pilha.push(s); vis[s] = 1;
    while (pilha.length) {
      const i = pilha.pop(), x = i % w, y = (i / w) | 0; r.px.push(i); r.n++;
      if (x < r.x0) r.x0 = x; if (x > r.x1) r.x1 = x; if (y < r.y0) r.y0 = y; if (y > r.y1) r.y1 = y;
      if (x > 0 && m[i - 1] && !vis[i - 1]) { vis[i - 1] = 1; pilha.push(i - 1); }
      if (x < w - 1 && m[i + 1] && !vis[i + 1]) { vis[i + 1] = 1; pilha.push(i + 1); }
      if (y > 0 && m[i - w] && !vis[i - w]) { vis[i - w] = 1; pilha.push(i - w); }
      if (y < h - 1 && m[i + w] && !vis[i + w]) { vis[i + w] = 1; pilha.push(i + w); }
    }
    if (r.n >= minimo) out.push(r);
  }
  return out.sort((a, b) => b.n - a.n);
}

// Expande um retângulo com contexto em volta, sem sair da imagem.
export function comContexto(r, W, H, fator = .9, minimo = 64) {
  const w = r.x1 - r.x0, h = r.y1 - r.y0, m = Math.max(minimo, Math.max(w, h) * fator);
  const x = Math.max(0, Math.floor(r.x0 - m)), y = Math.max(0, Math.floor(r.y0 - m));
  return { x, y, w: Math.min(W, Math.ceil(r.x1 + m)) - x, h: Math.min(H, Math.ceil(r.y1 + m)) - y };
}

// Normaliza a profundidade para 0..1 ignorando extremos (percentis 1 e 99).
export function normaliza(data) {
  const o = Float32Array.from(data).sort(), a = o[(o.length * .01) | 0], b = o[(o.length * .99) | 0], k = 1 / Math.max(1e-6, b - a);
  return Float32Array.from(data, (v) => Math.min(1, Math.max(0, (v - a) * k)));
}

// Os modelos devolvem degraus borrados entre objeto e fundo. Empurra cada ponto da
// transição para o lado mais próximo, deixando a silhueta nítida e o relevo interno intacto.
export function afiaBordas({ data, w, h }, voltas = 2, salto = .07) {
  let a = data;
  for (let v = 0; v < voltas; v++) {
    const o = new Float32Array(a.length);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let lo = 1, hi = 0; for (let dy = -2; dy <= 2; dy++) { const j = Math.min(h - 1, Math.max(0, y + dy)) * w; for (let dx = -2; dx <= 2; dx++) { const q = a[j + Math.min(w - 1, Math.max(0, x + dx))]; if (q < lo) lo = q; if (q > hi) hi = q; } }
      const d = a[y * w + x], f = hi - lo; if (f < salto) { o[y * w + x] = d; continue; }
      const t = Math.min(1, Math.max(0, ((d - lo) / f - .3) / .4)), k = Math.min(1, (f - salto) / salto); o[y * w + x] = d + (lo + f * t * t * (3 - 2 * t) - d) * k;
    }
    a = o;
  }
  // Marca as silhuetas: degraus grandes demais para serem relevo de uma mesma superfície.
  const borda = new Float32Array(a.length);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let lo = 1, hi = 0; for (let dy = -3; dy <= 3; dy++) { const j = Math.min(h - 1, Math.max(0, y + dy)) * w; for (let dx = -3; dx <= 3; dx++) { const q = a[j + Math.min(w - 1, Math.max(0, x + dx))]; if (q < lo) lo = q; if (q > hi) hi = q; } }
    borda[y * w + x] = Math.min(1, Math.max(0, (hi - lo - .1) / .1));
  }
  return { data: a, w, h, borda };
}

// Quanta luz nova a foto aguenta: mede o que está perto da câmera e compensa se já é claro.
export function ganhoLuz(c, prof) {
  const a = pixels(escala(c, 64, 64)); let s = 0, n = 0;
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
    const i = (y * 64 + x) * 4, l = (.2126 * a[i] + .7152 * a[i + 1] + .0722 * a[i + 2]) / 255, d = prof ? prof.data[((y + .5) / 64 * prof.h | 0) * prof.w + ((x + .5) / 64 * prof.w | 0)] : .5, k = d * d * (.25 + l); s += l * k; n += k;
  }
  return Math.max(.45, Math.min(1.4, (.44 / Math.max(.1, s / n)) ** 1.25));
}

// Cor da luz da cena: ganhos por canal que deixariam neutros os tons quase cinza.
// Começa pelas áreas claras e refina três vezes, ignorando o que é colorido de verdade e a pele.
function ganhosNeutros(px) {
  const L = (v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }, q = []; for (let i = 0; i < px.length; i += 4) { const c = [L(px[i]), L(px[i + 1]), L(px[i + 2])], m = Math.max(...c); if (m > .004 && m < .93) q.push(c); }
  if (q.length < 300) return null; const de = (v) => { const y = .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; return v.map((x) => Math.max(.3, Math.min(3.2, y / Math.max(x, 1e-4)))); };
  let g = de([0, 1, 2].map((k) => (q.reduce((a, c) => a + c[k] ** 4, 0) / q.length) ** .25)), n = 0;
  for (let v = 0; v < 3; v++) { const s = [0, 0, 0]; n = 0; for (const c of q) { const r = c[0] * g[0], e = c[1] * g[1], b = c[2] * g[2], M = Math.max(r, e, b), m = Math.min(r, e, b), pele = r > e && e > b && (r - b) / M > .3; if ((M - m) / M > .5 || pele) continue; const p = Math.sqrt(M); for (let k = 0; k < 3; k++) s[k] += c[k] * p; n++; } if (n < 150) break; g = de(s); }
  return n < 150 ? null : g;
}

// Medidas da foto para a correção automática e para dosar a luz.
export function medidas(c, matte) {
  const a = pixels(escala(c, 64, 64)), m = matte ? pixels(escala(matte, 64, 64)) : null;
  const ls = []; let r = 0, g = 0, b = 0, n = 0, suj = 0, ns = 0, fun = 0, nf = 0, es = 0;
  for (let i = 0; i < 4096; i++) {
    const R = a[i * 4] / 255, G = a[i * 4 + 1] / 255, B = a[i * 4 + 2] / 255, l = .2126 * R + .7152 * G + .0722 * B; ls.push(l);
    if (Math.max(R, G, B) - Math.min(R, G, B) < .35 && l > .1 && l < .95) { r += R; g += G; b += B; n++; }
    if (m && m[i * 4] > 128) { suj += l; ns++; } else { fun += l; nf++; } if (l > .96) es++;
  }
  ls.sort((x, y) => x - y); const p = (q) => ls[Math.floor(q * 4095)];
  return { media: ls.reduce((x, y) => x + y, 0) / 4096, p1: p(.01), p99: p(.99), neutro: ganhosNeutros(a), estouro: es / 4096, fundo: m && ns > 40 && nf > 200 ? fun / nf : null, p5: p(.05), p50: p(.5), p95: p(.95), sujeito: ns > 40 ? suj / ns : null, cinza: n > 200 ? [r / n, g / n, b / n] : null };
}

// "Corrigir luz": clareia o sujeito, abre sombras e neutraliza parte da cor dominante.
export function correcao(md) {
  const alvo = .46, l = md.sujeito ?? md.p50, lim = (v, a = 100) => Math.round(Math.max(-a, Math.min(a, v)));
  const falta = Math.log2(alvo / Math.max(.03, l)), o = {};
  o.exposicao = lim(falta * (falta > 0 ? 42 : 26), 62);
  o.sombras = lim((.24 - md.p5) * 110 + Math.max(0, falta) * 16, 60); if (o.sombras < 0) o.sombras = 0;
  o.realces = md.p95 > .85 ? -lim((md.p95 - .85) * 300 + Math.max(0, falta) * 12, 55) : 0;
  o.contraste = lim((.62 - (md.p95 - md.p5)) * 45, 22);
  if (md.cinza) { const [r, g, b] = md.cinza; o.temp = lim((b - r) * 150, 38); o.matiz = lim((g - (r + b) / 2) * 130, 22); }
  o.vibracao = 10; return o;
}

// Nota de nitidez e exposição, para escolher o melhor clique.
export function notaFoto(c) {
  const k = 320 / Math.max(c.width, c.height), s = escala(c, c.width * k, c.height * k), w = s.width, h = s.height, a = pixels(s), L = new Float32Array(w * h);
  let media = 0, est = 0; for (let i = 0; i < w * h; i++) { L[i] = .2126 * a[i * 4] + .7152 * a[i * 4 + 1] + .0722 * a[i * 4 + 2]; media += L[i]; if (L[i] > 250 || L[i] < 4) est++; }
  media /= w * h; let q = 0, n = 0;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x, v = 4 * L[i] - L[i - 1] - L[i + 1] - L[i - w] - L[i + w], p = 1.6 - Math.hypot(x / w - .5, y / h - .45) * 1.6; q += v * v * p; n += p;
  }
  return Math.log1p(q / n) * (1 - Math.min(.5, est / (w * h))) * (1 - Math.abs(media / 255 - .5) * .5);
}
