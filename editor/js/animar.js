// Foto animada: paralaxe pela profundidade, gravada em vídeo no próprio aparelho.
import { tela, ctx } from './imagem.js';
import { matriz, aplica } from './geo.js';

export const MOVIMENTOS = [{ id: 'orbita', nome: 'Órbita' }, { id: 'aproxima', nome: 'Aproximar' }, { id: 'balanco', nome: 'Câmera na mão' }, { id: 'pulso', nome: 'Pulso de luz' }];

// Reamostra a profundidade da foto para o quadro recortado e alarga um pouco as bordas do que está perto.
export function profRecortada(prof, w, h, geo, asp) {
  const W = asp > 1 ? 320 : Math.round(320 * asp), H = Math.round(W / asp), m = matriz(w, h, geo), a = new Float32Array(W * H), o = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const [u, v] = aplica(m, (x + .5) / W, (y + .5) / H), i = Math.min(prof.w - 1, Math.max(0, (u * prof.w) | 0)), j = Math.min(prof.h - 1, Math.max(0, (v * prof.h) | 0)); a[y * W + x] = prof.data[j * prof.w + i]; }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let mx = 0, s = 0, n = 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const j = Math.min(H - 1, Math.max(0, y + dy)) * W + Math.min(W - 1, Math.max(0, x + dx)); mx = Math.max(mx, a[j]); s += a[j]; n++; } o[y * W + x] = mx * .7 + (s / n) * .3; }
  return { data: o, w: W, h: H };
}
// Parâmetros em t (0..1). Todos voltam ao início: o vídeo repete sem emenda.
export function quadro(mov, t, forca) {
  const p = t * Math.PI * 2, f = forca / 100, b = { des: [0, 0], zoom: 1 + .045 * f, zprof: 0, foco: .55, bril: 1 };
  if (mov === 'orbita') b.des = [Math.sin(p) * .034 * f, Math.cos(p) * .016 * f];
  if (mov === 'aproxima') { const k = (1 - Math.cos(p)) / 2; b.zprof = k * .16 * f; b.zoom = 1 + .02 * f + k * .07 * f; }
  if (mov === 'balanco') { b.des = [(Math.sin(p) * .6 + Math.sin(p * 3 + 1) * .25 - .21) * .022 * f, (Math.sin(p * 2 + .5) * .6 + Math.sin(p * 5) * .2 - .288) * .016 * f]; }
  if (mov === 'pulso') { b.des = [Math.sin(p) * .012 * f, 0]; b.bril = 1 + .22 * f * Math.sin(p * 2) ** 2; }
  return b;
}
export const formatoVideo = () => ['video/mp4;codecs=avc1.42E028', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find((m) => globalThis.MediaRecorder?.isTypeSupported(m));

export async function grava({ render, foto, prof, mov, forca, segundos = 4, prog, sinal }) {
  const mime = formatoVideo(); if (!mime || !HTMLCanvasElement.prototype.captureStream) throw new Error('Este navegador não grava vídeo a partir da foto.');
  const par = (v) => Math.round(v / 2) * 2, c = tela(par(foto.width), par(foto.height)), x = ctx(c);
  const pinta = (t) => x.drawImage(render.anima(foto, prof, c.width, c.height, quadro(mov, t, forca)), 0, 0); pinta(0);
  const fluxo = c.captureStream(30), rec = new MediaRecorder(fluxo, { mimeType: mime, videoBitsPerSecond: 12e6 }), ps = []; rec.ondataavailable = (e) => e.data.size && ps.push(e.data);
  const fim = new Promise((ok, no) => { rec.onstop = ok; rec.onerror = () => no(new Error('A gravação falhou.')); }); rec.start(500);
  const t0 = performance.now(); let parou = false;
  await new Promise((ok) => { const q = () => { const t = (performance.now() - t0) / 1000 / segundos; if (sinal?.aborted) { parou = true; return ok(); } pinta(Math.min(t, 1) % 1); prog?.(Math.min(t, 1)); t < 1 ? requestAnimationFrame(q) : ok(); }; q(); });
  rec.stop(); await fim; fluxo.getTracks().forEach((t) => t.stop()); if (parou) return null;
  return { blob: new Blob(ps, { type: mime.split(';')[0] }), ext: mime.includes('mp4') ? 'mp4' : 'webm' };
}
