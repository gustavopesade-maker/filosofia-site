// Composição final (moldura, data) e gravação do arquivo.
import { tela, ctx } from './imagem.js';
import { el, dialogo, aviso, fichas } from './ui.js';

// Dígitos de sete segmentos, como o carimbo das câmeras antigas.
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
export function carimbo(x, texto, W, H, cor) {
  const h = Math.min(W, H) * .034, w = h * .54, e = h * .13, esp = w * .42; let larg = 0;
  for (const c of texto) larg += c in SEG ? w + esp : c === ' ' ? w * 1.1 : w * .7;
  let px = W - larg - Math.min(W, H) * .045; const py = H - h - Math.min(W, H) * .05;
  x.save(); x.strokeStyle = x.fillStyle = cor; x.lineWidth = e; x.lineCap = 'round'; x.shadowColor = cor; x.shadowBlur = h * .35 * Math.hypot(x.getTransform().a, x.getTransform().b); x.transform(1, 0, -.08, 1, py * .08, 0);
  for (const c of texto) {
    if (c in SEG) {
      const g = e * .7, S = { a: [g, 0, w - g, 0], b: [w, g, w, h / 2 - g], c: [w, h / 2 + g, w, h - g], d: [g, h, w - g, h], e: [0, h / 2 + g, 0, h - g], f: [0, g, 0, h / 2 - g], g: [g, h / 2, w - g, h / 2] };
      x.beginPath(); for (const s of SEG[c]) { const [a, b, d, f] = S[s]; x.moveTo(px + a, py + b); x.lineTo(px + d, py + f); } x.stroke(); px += w + esp;
    } else { if (c === "'") x.fillRect(px + w * .1, py, e, h * .26); else if (c === ':') { x.fillRect(px + w * .1, py + h * .28, e, e); x.fillRect(px + w * .1, py + h * .66, e, e); } else if (c === '.' || c === '/') x.fillRect(px + w * .1, py + h - e * .5, e, e); px += c === ' ' ? w * 1.1 : w * .7; }
  }
  x.restore();
}
export function dataPadrao(d = new Date()) { const z = (n) => String(n).padStart(2, '0'); return `${z(d.getDate())} ${z(d.getMonth() + 1)} '${z(d.getFullYear() % 100)}`; }

export function margens(tipo, W, H) {
  const m = Math.min(W, H);
  if (tipo === 'branca') return { e: m * .05, t: m * .05, d: m * .05, b: m * .05, cor: '#fff' };
  if (tipo === 'instantanea') return { e: m * .065, t: m * .065, d: m * .065, b: m * .24, cor: '#f6f4ee' };
  if (tipo === 'preta') return { e: m * .035, t: m * .035, d: m * .035, b: m * .035, cor: '#0c0c0c' };
  return { e: 0, t: 0, d: 0, b: 0, cor: null };
}
// Desenha a imagem do GL com data e moldura no canvas de destino.
export function compoeFinal(dest, gl, r, comMoldura = true) {
  const m = margens(comMoldura ? r.moldura : 'nenhuma', gl.width, gl.height), W = Math.round(gl.width + m.e + m.d), H = Math.round(gl.height + m.t + m.b);
  if (dest.width !== W || dest.height !== H) { dest.width = W; dest.height = H; }
  const x = ctx(dest); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); if (m.cor) { x.fillStyle = m.cor; x.fillRect(0, 0, W, H); }
  x.translate(Math.round(m.e), Math.round(m.t)); x.drawImage(gl, 0, 0); if (r.data.on && r.data.texto) carimbo(x, r.data.texto, gl.width, gl.height, r.data.cor); x.setTransform(1, 0, 0, 1, 0, 0);
  return dest;
}

// No Claude a página usa a permissão de download da plataforma; fora dele, um link comum.
let baixador; const noClaude = () => typeof globalThis.claude?.use === 'function';
if (noClaude()) window.claude.use('downloads').then((d) => { baixador = d; }).catch(() => {});
export async function salva(blob, nome) {
  if (noClaude()) { baixador ||= await window.claude.use('downloads'); if (!baixador) throw new Error('Salvar arquivos não está disponível nesta visualização.'); await baixador.save({ filename: nome, data: blob }); return; }
  const a = el('a', { href: URL.createObjectURL(blob), download: nome }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
export function podeCompartilhar(blob, nome) { try { return !noClaude() && !!navigator.canShare?.({ files: [new File([blob], nome, { type: blob.type })] }); } catch { return false; } }
export const compartilha = (blob, nome) => navigator.share({ files: [new File([blob], nome, { type: blob.type })] });
export const nomeArquivo = (ext) => { const d = new Date(), z = (n) => String(n).padStart(2, '0'); return `clarao-${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}.${ext}`; };

export async function dialogoSalvar({ tamanho, tamanhos, transparente, gera }) {
  const [W, H] = tamanho || [1, 1], maior = Math.max(W, H), op = { fmt: transparente ? 'png' : 'jpg', lado: tamanhos ? tamanhos[0].id : maior };
  const tams = tamanhos || [{ id: maior, nome: `Original ${W}×${H}` }, ...[2048, 1080].filter((l) => l < maior).map((l) => ({ id: l, nome: `${l} px` }))];
  const faz = async () => { const c = await gera(op.lado), b = await new Promise((ok) => c.toBlob(ok, op.fmt === 'png' ? 'image/png' : 'image/jpeg', .94)); if (!b) throw new Error('O navegador não conseguiu gerar um arquivo deste tamanho. Tente um tamanho menor.'); return b; };
  let blob = null, chave = ''; const pronto = async () => { const k = op.fmt + op.lado; if (k !== chave) { blob = await faz(); chave = k; } return blob; };
  const roda = (f) => async () => { try { await f(await pronto(), nomeArquivo(op.fmt)); return true; } catch (e) { if (e.name !== 'AbortError') aviso(e.message || 'Não foi possível salvar.', 5000); return false; } };
  const teste = new Blob(['x'], { type: 'image/jpeg' });
  await dialogo('Salvar foto', [
    el('div', {}, el('p', {}, 'Tamanho'), fichas(tams, op.lado, (v) => { op.lado = v; })),
    el('div', {}, el('p', {}, 'Formato'), fichas([{ id: 'jpg', nome: 'JPEG' }, { id: 'png', nome: transparente ? 'PNG transparente' : 'PNG' }], op.fmt, (v) => { op.fmt = v; })),
    transparente ? el('p', {}, 'JPEG não guarda transparência: o fundo sairia preto.') : null,
  ], [
    { nome: 'Cancelar' },
    podeCompartilhar(teste, 'a.jpg') ? { nome: 'Compartilhar', ao: roda(compartilha) } : null,
    { nome: 'Salvar', quente: true, ao: roda(async (b, n) => { await salva(b, n); aviso('Foto salva.'); }) },
  ].filter(Boolean));
}
