// Roda os modelos fora da thread da interface. Nenhuma foto sai do aparelho.
import * as ort from '../vendor/ort.wasm.bundle.min.mjs';
import { WASM, MODELOS } from './config.js';

const CACHE = 'clarao-modelos-v1';
const sessoes = {};
let pronto;

// `partes` permite hospedar um modelo dividido em vários arquivos (limites por arquivo de alguns serviços).
async function baixa({ url, partes: urls = [url], bytes }, avisa) {
  let cache = null;
  try { cache = await caches.open(CACHE); const r = await cache.match(url); if (r) { avisa(bytes); return new Uint8Array(await r.arrayBuffer()); } } catch { /* sem Cache API: baixa sempre */ }
  const partes = []; let n = 0;
  for (const u of urls) {
    const r = await fetch(u); if (!r.ok) throw new Error(`Download falhou (${r.status})`); const leitor = r.body.getReader();
    for (;;) { const { done, value } = await leitor.read(); if (done) break; partes.push(value); n += value.length; avisa(n); }
  }
  if (n !== bytes) throw new Error('Download incompleto');
  const buf = new Uint8Array(n); let o = 0; for (const p of partes) { buf.set(p, o); o += p.length; }
  try { await cache?.put(url, new Response(buf)); } catch { /* sem espaço: segue sem guardar */ }
  return buf;
}

async function sessao(nome, progresso) {
  if (sessoes[nome]) return sessoes[nome];
  const total = MODELOS[nome].bytes + (pronto ? 0 : WASM.bytes); let feitoW = 0, feitoM = 0;
  const diz = () => progresso((feitoW + feitoM) / total, total);
  pronto ||= baixa(WASM, (n) => { feitoW = n; diz(); }).then((b) => { ort.env.wasm.wasmBinary = b.buffer; ort.env.wasm.numThreads = 1; ort.env.logLevel = 'error'; });
  const modelo = baixa(MODELOS[nome], (n) => { feitoM = n; diz(); });
  try { await pronto; } catch (e) { pronto = null; modelo.catch(() => {}); throw e; }
  return sessoes[nome] = await ort.InferenceSession.create(await modelo, { executionProviders: ['wasm'] });
}

// RGBA intercalado -> tensor float NCHW normalizado
function planar(px, w, h, media, desvio) {
  const n = w * h, f = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) f[c * n + i] = (px[i * 4 + c] / 255 - media[c]) / desvio[c];
  return new ort.Tensor('float32', f, [1, 3, h, w]);
}
const roda = async (s, x) => { const o = await s.run({ [s.inputNames[0]]: x }); return o[s.outputNames[0]]; };

let cena = null; // codificação da última foto analisada
const TAREFAS = {
  async visao({ px, w, h, chave }, prog) {
    const s = await sessao('visao', prog); prog(1, 0); const N = 1024, f = new Float32Array(3 * N * N), m = [.485, .456, .406], d = [.229, .224, .225];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 3; c++) f[c * N * N + y * N + x] = (px[(y * w + x) * 4 + c] / 255 - m[c]) / d[c];
    cena = { chave, e: await s.run({ pixel_values: new ort.Tensor('float32', f, [1, 3, N, N]) }) }; return { chave };
  },
  async toque({ x, y, w, h, chave, W, H }, prog) {
    if (cena?.chave !== chave) throw new Error('Foto não analisada'); const s = await sessao('toque', prog); prog(1, 0);
    const o = await s.run({ input_points: new ort.Tensor('float32', [x * w, y * h], [1, 1, 1, 2]), input_labels: new ort.Tensor('int64', [1n], [1, 1, 1]), ...cena.e });
    const q = [...o.iou_scores.data], best = Math.max(...q), L = o.pred_masks.data, lw = 256 * w / 1024, lh = 256 * h / 1024; let k = -1, maior = -1;
    // Entre as propostas quase tão boas quanto a melhor, prefere o objeto inteiro à parte dele.
    for (let i = 0; i < 3; i++) { let n = 0; for (let j = 0; j < 65536; j++) if (L[i * 65536 + j] > 0) n++; const fr = n / (lw * lh); if (q[i] > best - .09 && n > maior && (fr < .6 || q[i] === best)) { maior = n; k = i; } }
    const r = new Uint8Array(W * H), v = (a, b) => L[k * 65536 + Math.min(255, b) * 256 + Math.min(255, a)];
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const a = Math.max(0, (i + .5) / W * lw - .5), b = Math.max(0, (j + .5) / H * lh - .5), x0 = a | 0, y0 = b | 0, fx = a - x0, fy = b - y0;
      r[j * W + i] = (v(x0, y0) * (1 - fx) + v(x0 + 1, y0) * fx) * (1 - fy) + (v(x0, y0 + 1) * (1 - fx) + v(x0 + 1, y0 + 1) * fx) * fy > 0 ? 1 : 0;
    }
    return { m: r, W, H };
  },
  async profundidade({ px, w, h }, prog) {
    const s = await sessao('profundidade', prog); prog(1, 0);
    const o = await roda(s, planar(px, w, h, [.485, .456, .406], [.229, .224, .225]));
    const [H, W] = o.dims.slice(-2); return { data: o.data, w: W, h: H };
  },
  async recorte({ px, w, h }, prog) {
    const s = await sessao('recorte', prog); prog(1, 0);
    const o = await roda(s, planar(px, w, h, [.5, .5, .5], [.5, .5, .5])); return { data: o.data, w, h };
  },
  async capricho({ px, mk, w, h }, prog) {
    const s = await sessao('capricho', prog); prog(1, 0); const n = w * h, m = Float32Array.from(mk, (v) => (v ? 1 : 0));
    const o = (await s.run({ image: planar(px, w, h, [0, 0, 0], [1, 1, 1]), mask: new ort.Tensor('float32', m, [1, 1, h, w]) })).output.data, r = new Uint8ClampedArray(n * 4);
    for (let i = 0; i < n; i++) { r[i * 4] = o[i]; r[i * 4 + 1] = o[n + i]; r[i * 4 + 2] = o[2 * n + i]; r[i * 4 + 3] = 255; }
    return { px: r, w, h };
  },
  async apagar({ px, mk, w, h }, prog) {
    const s = await sessao('apagar', prog); prog(1, 0);
    const n = w * h, a = new Uint8Array(n * 3), m = new Uint8Array(n);
    for (let i = 0; i < n; i++) { a[i] = px[i * 4]; a[n + i] = px[i * 4 + 1]; a[2 * n + i] = px[i * 4 + 2]; m[i] = mk[i] ? 0 : 255; }
    const o = (await s.run({ image: new ort.Tensor('uint8', a, [1, 3, h, w]), mask: new ort.Tensor('uint8', m, [1, 1, h, w]) })).result.data;
    const r = new Uint8ClampedArray(n * 4);
    for (let i = 0; i < n; i++) { r[i * 4] = o[i]; r[i * 4 + 1] = o[n + i]; r[i * 4 + 2] = o[2 * n + i]; r[i * 4 + 3] = 255; }
    return { px: r, w, h };
  },
};

// Uma tarefa por vez: o runtime não aceita execuções concorrentes.
let fila = Promise.resolve();
onmessage = ({ data: { id, tarefa, dados } }) => {
  fila = fila.then(async () => {
    try {
      let ult = 0;
      const r = await TAREFAS[tarefa](dados, (p, total) => { const t = performance.now(); if (p >= 1 || t - ult > 80) { ult = t; postMessage({ id, progresso: p, total }); } });
      postMessage({ id, r });
    } catch (e) { postMessage({ id, erro: String(e?.message || e) }); }
  });
};
