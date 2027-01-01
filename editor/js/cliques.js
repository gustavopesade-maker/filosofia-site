// Melhor clique: várias fotos ou um vídeo viram uma seleção com a mais nítida na frente.
import { el, dialogo } from './ui.js';
import { tela, ctx, escala, notaFoto } from './imagem.js';
import { LADO_MAX } from './config.js';

export async function carregaImagem(arq) {
  let b; try { b = await createImageBitmap(arq, { imageOrientation: 'from-image' }); }
  catch { throw new Error(/heic|heif/i.test(arq.type + arq.name) ? 'Este navegador não abre HEIC. No iPhone funciona direto; no computador, converta para JPEG.' : 'Não consegui abrir este arquivo como imagem.'); }
  const k = Math.min(1, LADO_MAX / Math.max(b.width, b.height)), c = tela(b.width * k, b.height * k), x = ctx(c); x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, c.width, c.height); b.close(); return c;
}
async function quadros(arq, prog, n = 20) {
  const v = el('video', { muted: true, playsInline: true, preload: 'auto' }); v.src = URL.createObjectURL(arq);
  const espera = (ev) => new Promise((ok, no) => { const t = setTimeout(() => no(new Error('Não consegui ler este vídeo.')), 15000); v.addEventListener(ev, () => { clearTimeout(t); ok(); }, { once: true }); v.addEventListener('error', () => { clearTimeout(t); no(new Error('Este navegador não abre este formato de vídeo.')); }, { once: true }); });
  try {
    await espera('loadeddata');
    if (!isFinite(v.duration)) { const p = espera('durationchange'); v.currentTime = 1e7; await p; }
    const k = Math.min(1, LADO_MAX / Math.max(v.videoWidth, v.videoHeight)), out = [];
    for (let i = 0; i < n; i++) { const p = espera('seeked'); v.currentTime = Math.max(.001, v.duration * ((i + .5) / n)); await p; const c = tela(v.videoWidth * k, v.videoHeight * k); ctx(c).drawImage(v, 0, 0, c.width, c.height); out.push({ c, nota: notaFoto(c) }); prog?.((i + 1) / n); }
    return out.sort((a, b) => b.nota - a.nota).slice(0, 9);
  } finally { URL.revokeObjectURL(v.src); }
}
export async function escolhe(arqs, prog) {
  const video = arqs.find((a) => a.type.startsWith('video/')); let lista;
  if (video) lista = await quadros(video, prog);
  else if (arqs.length === 1) return carregaImagem(arqs[0]);
  else { lista = []; for (const [i, a] of arqs.slice(0, 20).entries()) { const c = await carregaImagem(a); lista.push({ c, nota: notaFoto(c) }); prog?.((i + 1) / Math.min(20, arqs.length)); } lista.sort((a, b) => b.nota - a.nota); }
  prog?.(null); let fim;
  const grade = el('div', { class: 'cliques' }, lista.map((q, i) => el('button', { type: 'button', 'aria-label': i ? `Foto ${i + 1}` : 'Foto mais nítida', onclick: () => { fim = q.c; document.getElementById('dialogo').close(); } }, (() => { const k = 240 / Math.max(q.c.width, q.c.height); return escala(q.c, q.c.width * k, q.c.height * k); })(), i ? null : el('b', {}, 'Mais nítida'))));
  await dialogo('Escolha o melhor clique', [el('p', {}, 'Ordenadas por nitidez e exposição.'), grade], [{ nome: 'Cancelar' }]); return fim || null;
}
