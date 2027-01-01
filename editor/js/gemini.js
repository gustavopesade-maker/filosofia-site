// Edição generativa com a chave do próprio usuário. A foto só é enviada quando ele toca em "Criar".
import { GEMINI } from './config.js';
import { tela, ctx, pixels, escala, comContexto } from './imagem.js';
import { compoe, mascaraSuave } from './ia.js';

const b64 = (c) => c.toDataURL('image/png').split(',')[1];

export function montaPedido(imagem, mascara, texto) {
  return {
    model: GEMINI.modelo,
    input: [
      { type: 'image', mime_type: 'image/png', data: imagem, annotations: [{ type: 'image_metadata', reference_type: 'base_image' }] },
      { type: 'image', mime_type: 'image/png', data: mascara, annotations: [{ type: 'image_metadata', reference_type: 'mask' }] },
      { type: 'text', text: `Edit only the masked area of this photo. Request (Brazilian Portuguese): "${texto}". Match the lighting, perspective, grain, sharpness and color of the surrounding photo so the result looks like one untouched photograph. Do not alter anyone's face or body outside the mask.` },
    ],
    response_modalities: ['text', 'image'],
    response_format: { type: 'image', mime_type: 'image/png', image_size: '2K' },
  };
}

// Procura a imagem em qualquer formato de resposta (steps[].content[] ou outputs[]).
export function achaImagem(r) {
  let img = null, texto = '';
  for (const s of [...(r.steps || []).filter((x) => x.type === 'model_output'), ...(r.outputs ? [{ content: r.outputs }] : [])])
    for (const c of s.content || []) { if (c.type === 'image' && c.data) img ||= c; else if (c.type === 'text' && c.text) texto += c.text; }
  return { img, texto };
}

export function explicaErro(status, msg = '') {
  if (status === 400 && /api key/i.test(msg)) return 'A chave não foi aceita. Confira se copiou inteira.';
  if (status === 401 || status === 403) return 'A chave não tem permissão para gerar imagens. Confira o projeto e o faturamento no Google AI Studio.';
  if (status === 429) return 'Limite de uso atingido. A geração de imagem exige faturamento ativo; se já tem, espere um minuto.';
  if (status >= 500) return 'O servidor do Google está instável. Tente de novo em instantes.';
  return msg || `O serviço respondeu com erro ${status}.`;
}

export async function criar({ base, mask, texto, chave, sinal }) {
  const W = base.width, H = base.height, q = escala(mask, mask.width / 2, mask.height / 2), a = pixels(q); let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let y = 0; y < q.height; y++) for (let x = 0; x < q.width; x++) if (a[(y * q.width + x) * 4 + 3] > 30) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < 0) throw new Error('Pinte a área que você quer mudar.');
  const kx = W / q.width, ky = H / q.height, b = comContexto({ x0: x0 * kx, y0: y0 * ky, x1: (x1 + 1) * kx, y1: (y1 + 1) * ky }, W, H, .6, 160);
  const k = Math.min(1, 2048 / Math.max(b.w, b.h)), w = Math.round(b.w * k), h = Math.round(b.h * k), c = tela(w, h); ctx(c).drawImage(base, b.x, b.y, b.w, b.h, 0, 0, w, h);
  const borda = Math.max(4, Math.max(w, h) * .008), dura = pixels(mascaraSuave(mask, b, W, H, w, h, borda, 0)), m = tela(w, h), im = ctx(m).createImageData(w, h);
  for (let i = 0; i < w * h; i++) { const v = dura[i * 4 + 3] > 40 ? 255 : 0; im.data.set([v, v, v, 255], i * 4); } ctx(m).putImageData(im, 0, 0);

  // Sem o cabeçalho Api-Revision dos exemplos oficiais: ele não passa no CORS do navegador.
  let r;
  try { r = await fetch(GEMINI.url, { method: 'POST', signal: sinal, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': chave }, body: JSON.stringify(montaPedido(b64(c), b64(m), texto)) }); }
  catch (e) { if (e.name === 'AbortError') throw e; throw new Error('Sem conexão com o serviço de IA.'); }
  const j = await r.json().catch(() => ({})), corpo = Array.isArray(j) ? j[0] : j;
  if (!r.ok) throw new Error(explicaErro(r.status, corpo?.error?.message));
  const { img, texto: recado } = achaImagem(corpo);
  if (!img) throw new Error(recado ? `A IA não gerou a imagem: ${recado.slice(0, 180)}` : 'A IA não gerou a imagem. Tente descrever de outro jeito.');
  const bin = Uint8Array.from(atob(img.data), (s) => s.charCodeAt(0)), n = await createImageBitmap(new Blob([bin], { type: img.mime_type || 'image/png' }));
  if (Math.abs(n.width / n.height / (w / h) - 1) > .05) throw new Error('A IA devolveu a imagem em outra proporção. Tente de novo ou pinte uma área diferente.');
  return compoe(base, n, b, mascaraSuave(mask, b, W, H, w, h, borda * .6, borda * .5));
}
