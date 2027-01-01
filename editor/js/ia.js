// Ponte entre a interface e o worker de IA.
import { MODELOS, WASM } from './config.js';
import { tela, ctx, escala, pixels, regioes, comContexto, normaliza, afiaBordas } from './imagem.js';

let w, seq = 0; const espera = new Map();
function worker() {
  if (w) return w;
  w = new Worker(new URL('./ia-worker.js', import.meta.url), { type: 'module' });
  w.onmessage = ({ data }) => {
    const e = espera.get(data.id); if (!e) return;
    if (data.progresso !== undefined) return e.prog?.(data.progresso, data.total);
    espera.delete(data.id); data.erro ? e.rej(new Error(data.erro)) : e.res(data.r);
  };
  w.onerror = (ev) => { for (const e of espera.values()) e.rej(new Error(ev.message || 'A IA local não pôde iniciar.')); espera.clear(); w = null; };
  return w;
}
const pede = (tarefa, dados, prog) => new Promise((res, rej) => { const id = ++seq; espera.set(id, { res, rej, prog }); worker().postMessage({ id, tarefa, dados }); });

const usados = new Set(); let temWasm = false;
// Quantos MB faltam baixar para estas tarefas (0 se já estão no aparelho).
export async function faltaBaixar(tarefas) {
  let n = 0; const tem = async (u) => { try { return !!(await (await caches.open('clarao-modelos-v1')).match(u)); } catch { return false; } };
  for (const t of tarefas) if (!usados.has(t) && !(await tem(MODELOS[t].url))) n += MODELOS[t].bytes;
  if (n && !temWasm && !(await tem(WASM.url))) n += WASM.bytes;
  return Math.round(n / 1e6);
}
const ok = (t) => { usados.add(t); temWasm = true; };

export async function profundidade(c, prog) {
  const k = Math.sqrt((700 * 196) / (c.width * c.height)), f = (v) => Math.max(14, Math.min(770, Math.round((v * k) / 14) * 14));
  const s = escala(c, f(c.width), f(c.height)), r = await pede('profundidade', { px: pixels(s), w: s.width, h: s.height }, prog); ok('profundidade');
  return afiaBordas({ data: normaliza(r.data), w: r.w, h: r.h });
}

// Devolve um canvas com o recorte no canal vermelho (branco = pessoa).
export async function recorte(c, prog) {
  const k = 512 / Math.min(c.width, c.height), f = (v) => Math.max(32, Math.min(896, Math.round((v * k) / 32) * 32));
  const s = escala(c, f(c.width), f(c.height)), r = await pede('recorte', { px: pixels(s), w: s.width, h: s.height }, prog); ok('recorte');
  const m = tela(r.w, r.h), im = ctx(m).createImageData(r.w, r.h);
  for (let i = 0; i < r.data.length; i++) { const v = Math.max(0, Math.min(255, r.data[i] * 255)); im.data.set([v, v, v, 255], i * 4); }
  ctx(m).putImageData(im, 0, 0);
  const g = 1024 / Math.max(c.width, c.height); return escala(m, c.width * Math.min(1, g), c.height * Math.min(1, g));
}

// Toque para selecionar: analisa a foto uma vez e depois cada toque leva uma fração de segundo.
const chaves = new WeakMap(); let nChave = 0, analisada = null, analisando = null;
const medida = (c) => { const k = 1024 / Math.max(c.width, c.height); return [Math.round(c.width * k), Math.round(c.height * k)]; };
export function analisa(c, prog) {
  if (!chaves.has(c)) chaves.set(c, ++nChave); const chave = chaves.get(c); if (analisada === chave) return Promise.resolve();
  if (analisando?.chave === chave) { analisando.prog = prog || analisando.prog; return analisando.p; }
  const [w, h] = medida(c), eu = analisando = { chave, prog }; eu.p = pede('visao', { px: pixels(escala(c, w, h)), w, h, chave }, (p, t) => eu.prog?.(p, t)).then(() => { ok('visao'); analisada = chave; }).finally(() => { if (analisando === eu) analisando = null; }); return eu.p;
}
export async function toca(c, x, y, W, H, prog) { await analisa(c, prog); const [w, h] = medida(c), r = await pede('toque', { x, y, w, h, chave: chaves.get(c), W, H }, prog); ok('toque');
  // Descarta respingos soltos longe do objeto principal.
  const rs = regioes(r.m, W, H, 1), m = new Uint8Array(W * H); for (const q of rs) if (q.n >= rs[0].n * .04) for (const i of q.px) m[i] = 1; return m;
}

// Máscara do pincel (canvas) ampliada, com borda dilatada e suave, no tamanho pedido.
export function mascaraSuave(mask, box, W, H, w, h, dilata, suave) {
  const c = tela(w, h), x = ctx(c, true), kx = mask.width / W, ky = mask.height / H;
  const pinta = (dx, dy) => x.drawImage(mask, box.x * kx, box.y * ky, box.w * kx, box.h * ky, dx, dy, w, h);
  pinta(0, 0);
  if (dilata) for (let i = 0; i < 12; i++) pinta(Math.cos(i * .5236) * dilata, Math.sin(i * .5236) * dilata);
  // Suaviza reduzindo e ampliando: ctx.filter não existe em todos os Safari.
  return suave > 1 ? escala(escala(c, w / suave, h / suave), w, h) : c;
}

// Copia `novo` sobre `base` só onde a máscara permite; fora dela nada muda.
export function compoe(base, novo, box, mk) {
  const out = tela(base.width, base.height), x = ctx(out); x.drawImage(base, 0, 0);
  const c = tela(box.w, box.h), y = ctx(c); y.imageSmoothingQuality = 'high'; y.drawImage(novo, 0, 0, box.w, box.h);
  y.globalCompositeOperation = 'destination-in'; y.drawImage(mk, 0, 0, box.w, box.h); x.drawImage(c, box.x, box.y); return out;
}

// Apaga cada região pintada separadamente: cada uma recebe a resolução total do modelo.
export async function apagar(base, mask, prog, modo = 'apagar') {
  const lama = modo === 'capricho', fator = lama ? .7 : .9, folga = .012;
  const W = base.width, H = base.height, e = Math.min(1, 512 / Math.max(mask.width, mask.height)), q = escala(mask, mask.width * e, mask.height * e), a = pixels(q);
  const m = new Uint8Array(q.width * q.height); for (let i = 0; i < m.length; i++) m[i] = a[i * 4 + 3] > 40 ? 1 : 0;
  const rs = regioes(m, q.width, q.height, 4).slice(0, 8); let atual = base;
  for (let i = 0; i < rs.length; i++) {
    const kx = W / q.width, ky = H / q.height, r = rs[i], s1 = tela(q.width, q.height), d = ctx(s1).createImageData(q.width, q.height);
    for (const p of r.px) d.data[p * 4 + 3] = 255; ctx(s1).putImageData(d, 0, 0);
    // Uma única região: usa o traço original, mais preciso que a versão reduzida.
    const fonte = rs.length === 1 ? mask : s1;
    const b = comContexto({ x0: r.x0 * kx, y0: r.y0 * ky, x1: (r.x1 + 1) * kx, y1: (r.y1 + 1) * ky }, W, H, fator), k = Math.min(1, lama ? Math.sqrt(512 * 512 / (b.w * b.h)) : 1024 / Math.max(b.w, b.h)), passo = lama ? 8 : 1, w1 = Math.max(64, Math.round(b.w * k / passo) * passo), h1 = Math.max(64, Math.round(b.h * k / passo) * passo);
    const c = tela(w1, h1); ctx(c, true).drawImage(atual, b.x, b.y, b.w, b.h, 0, 0, w1, h1);
    const dil = Math.max(3, Math.max(w1, h1) * folga), furo = pixels(mascaraSuave(fonte, b, W, H, w1, h1, dil, 0)), mk = new Uint8Array(w1 * h1);
    for (let j = 0; j < mk.length; j++) mk[j] = furo[j * 4 + 3] > 20 ? 1 : 0;
    const o = await pede(modo, { px: pixels(c), mk, w: w1, h: h1 }, (p, t) => prog?.((i + Math.min(p, .99)) / rs.length, i ? 0 : t)); ok(modo);
    const n = tela(w1, h1); ctx(n).putImageData(new ImageData(o.px, w1, h1), 0, 0);
    atual = compoe(atual, n, b, mascaraSuave(fonte, b, W, H, w1, h1, dil * .6, dil * .35));
  }
  return atual;
}
export const temPintura = (mask) => { const a = pixels(escala(mask, 96, 96)); for (let i = 3; i < a.length; i += 4) if (a[i] > 30) return true; return false; };
