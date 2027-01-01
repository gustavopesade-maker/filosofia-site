import { $, el, icone, aviso, regua, fichas, dialogo, guarda } from './ui.js';
import { LOOKS, LUZES, lookPorId, receitaPadrao, ajustesPadrao, precisaProfundidade, precisaRecorte } from './looks.js';
import { matriz, inversa, aplica, tamanhoSaida, arrastaCorte, encaixa } from './geo.js';
import { Renderizador } from './render.js';
import { tela, ctx, escala, pixels, medidas, correcao, afiaBordas, ganhoLuz } from './imagem.js';
import * as IA from './ia.js';
import { criar } from './gemini.js';
import { entende } from './frases.js';
import { GEMINI, PERMITE_REDE_EXTERNA } from './config.js';
import { compoeFinal, margens, dialogoSalvar, dataPadrao, salva, compartilha, podeCompartilhar, nomeArquivo } from './saida.js';
import { MOVIMENTOS, profRecortada, quadro as quadroAnim, grava } from './animar.js';
import { escolhe, carregaImagem } from './cliques.js';
import { abreCamera } from './camera.js';
import { le as leSessao, grava as gravaSessao } from './sessao.js';

const ABAS = [['looks', 'Looks'], ['luz', 'Luz'], ['pincel', 'Pincel'], ['fundo', 'Fundo'], ['ajustes', 'Ajustes'], ['cortar', 'Cortar'], ['animar', 'Animar']];
const EXEMPLOS = [{ id: 'filosofo', nome: 'Busto de um filósofo', luz: 'duas', matte: true }, { id: 'frutas', nome: 'Natureza-morta' }];

let render = novoRender();
const E = { base: null, origem: null, matte: null, r: receitaPadrao(), aba: 'looks', exemplo: null, hist: [], pos: -1,
  zoom: 1, px: 0, py: 0, comparar: false, divisor: .5, luzSel: 0, sel: null, pincel: 46, modoPincel: 'toca', apaga: 'apagar', refina: null, mov: 'orbita', movForca: 60, recusou: false, arrastando: false };
const info = new WeakMap(); // por foto: {prof, velha, ganho}
const dados = (b = E.base) => { let d = info.get(b); if (!d) info.set(b, d = { ganho: ganhoLuz(b) }); return d; };
const clona = (r) => ({ ...r, aj: { ...r.aj }, luz: r.luz && structuredClone(r.luz), fundo: { ...r.fundo }, geo: { ...r.geo }, data: { ...r.data } });

function novoRender() {
  const r = new Renderizador();
  r.cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); setTimeout(() => { try { render = novoRender(); redesenha(); } catch { aviso('O navegador ficou sem memória gráfica. Recarregue a página.', 8000); } }, 400); });
  return r;
}

/* ---------- histórico ---------- */
function grava1() {
  E.hist.length = E.pos + 1; E.hist.push({ base: E.base, matte: E.matte, r: clona(E.r) }); E.pos++;
  // Cada foto-base em resolução cheia pesa na memória: mantém só as mais recentes (menos no celular).
  for (;;) { if (new Set(E.hist.map((h) => h.base)).size <= (matchMedia('(pointer:coarse)').matches ? 3 : 5) && E.hist.length <= 80) break; E.hist.shift(); E.pos--; }
  botoes(); gravaSessao(E); miniaturasDepois();
}
function anda(d) {
  const h = E.hist[E.pos + d]; if (!h) return; E.pos += d; const geo = JSON.stringify(E.r.geo) + (E.base === h.base);
  E.base = h.base; E.matte = h.matte; E.r = clona(h.r); E.luzSel = 0; botoes(); if (geo !== JSON.stringify(E.r.geo) + true) resetaZoom(); gravaSessao(E); painel(); redesenha();
}
function botoes() { $('desfazer').disabled = E.pos <= 0; $('refazer').disabled = E.pos >= E.hist.length - 1; }

/* ---------- abrir ---------- */
function abre(c, { look, prof, matte, exemplo = null, r } = {}) {
  E.base = E.origem = c; E.matte = matte || null; E.exemplo = exemplo; E.r = r || receitaPadrao(); E.sel = null; E.refina = null; E.luzSel = 0; E.hist = []; E.pos = -1; E.recusou = false; compararLiga(false);
  if (prof) Object.assign(dados(), { prof, ganho: ganhoLuz(c, prof) }); resetaZoom(); grava1();
  if (look && look !== 'original') { E.r.look = look; grava1(); garanteParaReceita(); }
  painel(); redesenha();
}
async function carregaExemplo(i) {
  const x = EXEMPLOS[i], pega = async (s) => createImageBitmap(await (await fetch(`exemplos/${x.id}${s}`)).blob());
  const [f, p, m] = await Promise.all([pega('.jpg'), pega('-prof.png'), x.matte ? pega('-recorte.png') : null]);
  const c = tela(f.width, f.height); ctx(c).drawImage(f, 0, 0);
  // Profundidade em 16 bits: byte alto no vermelho, byte baixo no verde.
  const a = pixels(escala(p, p.width, p.height)), prof = { w: p.width, h: p.height, data: new Float32Array(p.width * p.height) };
  for (let k = 0; k < prof.data.length; k++) prof.data[k] = (a[k * 4] * 256 + a[k * 4 + 1]) / 65535;
  abre(c, { prof: afiaBordas(prof), matte: m && escala(m, m.width, m.height), exemplo: i });
  if (x.luz) { E.r.luzId = x.luz; E.r.luz = structuredClone(LUZES.find((l) => l.id === x.luz).luz); grava1(); painel(); redesenha(); }
}
async function recebe(arqs) {
  arqs = [...arqs].filter((a) => a.type.startsWith('image/') || a.type.startsWith('video/') || /\.(hei[cf]|jpe?g|png|webp)$/i.test(a.name)); if (!arqs.length) return aviso('Escolha uma imagem ou um vídeo.');
  try { const c = await escolhe(arqs, (p) => (p === null ? espera(null) : espera('Procurando o melhor clique', p))); if (c) abre(c); } catch (e) { aviso(e.message, 6000); } finally { espera(null); }
}

/* ---------- IA local ---------- */
let cancelaAtual = null;
function espera(txt, p = null, cancela = null) {
  const w = $('espera'); w.hidden = !txt; cancelaAtual = cancela; if (!txt) return; w.querySelector('b').textContent = txt; const b = w.querySelector('progress'); p === null ? b.removeAttribute('value') : (b.value = p); $('cancelar').hidden = !cancela;
}
const progresso = (txt) => (p, total) => espera(p < 1 && total ? `Baixando para o seu aparelho, só desta vez (${Math.round(total / 1e6)} MB)` : txt, p < 1 ? p : null);
// Pergunta uma vez; modelos grandes perguntam sempre que ainda não estiverem no aparelho.
async function permiteBaixar(tarefas, grande = false) {
  const mb = await IA.faltaBaixar(tarefas); if (!mb || (!grande && guarda.le('baixar', false))) return true;
  const sim = await dialogo(grande ? 'Baixar o modo Caprichado?' : 'Baixar a inteligência do editor?', [el('p', {}, `São ${mb} MB, uma única vez. Depois disso, tudo roda no seu aparelho: a foto não é enviada a ninguém e não há limite de uso.`)], [{ nome: 'Agora não', valor: 'nao' }, { nome: 'Baixar', quente: true, valor: 'sim' }]);
  if (sim === 'sim') { guarda.poe('baixar', true); return true; } return false;
}
let filaIA = Promise.resolve();
// Garante profundidade e/ou recorte para a foto atual. Devolve true se conseguiu.
function garante(quais, { insiste = false } = {}) {
  return filaIA = filaIA.catch(() => {}).then(async () => {
    const base = E.base, d = dados(base), faltam = quais.filter((q) => (q === 'profundidade' ? !d.prof || d.velha : !E.matte)); if (!faltam.length) return true;
    if (E.recusou && !insiste) return false; if (!(await permiteBaixar(faltam))) { E.recusou = true; return false; }
    try {
      for (const q of faltam) {
        if (q === 'profundidade') { espera('Medindo a profundidade da cena'); d.prof = await IA.profundidade(base, progresso('Medindo a profundidade da cena')); d.velha = false; d.ganho = ganhoLuz(base, d.prof); }
        else { espera('Recortando a pessoa'); const m = await IA.recorte(base, progresso('Recortando a pessoa')); if (E.base !== base) return false; E.matte = m; if (E.hist[E.pos]) E.hist[E.pos].matte = m; }
      }
      return E.base === base;
    } catch (e) { console.error(e); aviso(navigator.onLine === false ? 'Sem internet para baixar o modelo.' : 'Não consegui baixar ou rodar o modelo. Tente de novo.', 5000); return false; } finally { espera(null); redesenha(); }
  });
}
async function garanteParaReceita() { const q = []; if (precisaProfundidade(E.r)) q.push('profundidade'); if (precisaRecorte(E.r)) q.push('recorte'); if (q.length) { await garante(q); miniaturasDepois(); } }
const refs = new WeakMap();
function refProf() {
  const p = dados().prof; if (!p || !E.matte) return .8; if (refs.has(E.matte)) return refs.get(E.matte);
  const m = pixels(escala(E.matte, p.w, p.h)), v = []; for (let i = 0; i < p.data.length; i += 3) if (m[i * 4] > 160) v.push(p.data[i]); v.sort((a, b) => a - b); const x = v.length ? v[(v.length * .3) | 0] : .8; refs.set(E.matte, x); return x;
}

/* ---------- desenho ---------- */
const vista = $('vista'), sobre = $('sobre'), quadroEl = $('quadro'), visor = $('visor');
let pend = 0, antes = { k: '', c: null }, caixa = { w: 1, h: 1 };
function redesenha() { if (!pend) pend = requestAnimationFrame(() => { pend = 0; if (E.base && E.aba !== 'animar') desenhaVista(); }); }
const comMoldura = () => !['pincel', 'luz', 'cortar'].includes(E.aba) && !E.refina && !E.comparar;
const pedido = (r, W, H, extra = {}) => ({ base: E.base, w: E.base.width, h: E.base.height, matte: E.matte, prof: dados().prof, ganho: dados().ganho, refProf: r.fundo.modo === 'desfoque' ? refProf() : .8, r, W, H, ...extra });
function desenhaVista() {
  const r = E.r, inteiro = E.aba === 'cortar', [ow, oh] = tamanhoSaida(E.base.width, E.base.height, r.geo, Infinity, inteiro), m = margens(comMoldura() ? r.moldura : 'nenhuma', ow, oh), tw = ow + m.e + m.d, th = oh + m.t + m.b;
  const folga = E.aba === 'cortar' ? 26 : innerWidth < 900 ? 0 : 20, aw = Math.max(40, visor.clientWidth - folga * 2), ah = Math.max(40, visor.clientHeight - folga * 2), s = Math.min(aw / tw, ah / th); caixa = { w: tw * s, h: th * s, ow, oh };
  quadroEl.style.width = caixa.w + 'px'; quadroEl.style.height = caixa.h + 'px'; posiciona();
  const dpr = Math.min(3, devicePixelRatio || 1), q = Math.min(1, s * dpr * Math.min(3, E.zoom) * (E.arrastando ? .6 : 1), 2400 / Math.max(ow, oh)), W = Math.max(1, Math.round(ow * q)), H = Math.max(1, Math.round(oh * q));
  compoeFinal(vista, render.desenha(pedido(r, W, H, { inteiro })), r, comMoldura()); quadroEl.classList.toggle('xadrez', r.fundo.modo === 'transparente');
  if (E.comparar) {
    const k = JSON.stringify([r.geo, W, H, inteiro]); if (antes.k !== k || antes.b !== E.origem) { const n = receitaPadrao(); n.geo = r.geo; const g = render.desenha({ base: E.origem, w: E.origem.width, h: E.origem.height, r: n, W, H, inteiro }); const c = tela(W, H); ctx(c).drawImage(g, 0, 0); antes = { k, c, b: E.origem }; }
    const x = ctx(vista), d = Math.round(W * E.divisor); if (d > 0) x.drawImage(antes.c, 0, 0, d, H, 0, 0, d, H); $('divisor').style.left = E.divisor * 100 + '%';
  }
  desenhaSobre(); const l = lookPorId(r.look); $('osd').textContent = `${ow} × ${oh}` + (l.id !== 'original' ? `  ${l.nome} ${r.forca}%` : '') + (E.zoom > 1.02 ? `  ${E.zoom.toFixed(1)}×` : '');
}
function posiciona() {
  const vw = visor.clientWidth, vh = visor.clientHeight, w = caixa.w * E.zoom, h = caixa.h * E.zoom, mx = Math.max(0, (w - vw) / 2 + 40), my = Math.max(0, (h - vh) / 2 + 40);
  if (E.zoom <= 1) { E.px = E.py = 0; } E.px = Math.max(-mx, Math.min(mx, E.px)); E.py = Math.max(-my, Math.min(my, E.py));
  quadroEl.style.transform = `translate(${(vw - w) / 2 + E.px}px,${(vh - h) / 2 + E.py}px) scale(${E.zoom})`;
}
function resetaZoom() { E.zoom = 1; E.px = E.py = 0; }
// Mantém sob o dedo o mesmo ponto da foto enquanto o zoom muda.
function zoomEm(cx, cy, novo) {
  novo = Math.max(1, Math.min(8, novo)); const v = visor.getBoundingClientRect(), x = cx - v.left - v.width / 2, y = cy - v.top - v.height / 2, k = novo / E.zoom; E.px = x - (x - E.px) * k; E.py = y - (y - E.py) * k; E.zoom = novo; posiciona(); desenhaSobre(); clearTimeout(zoomEm.t); zoomEm.t = setTimeout(redesenha, 160);
}

const matr = () => matriz(E.base.width, E.base.height, E.r.geo, E.aba === 'cortar');
function fonteParaTela(x, mw, mh, W, H) { const i = inversa(matr()); x.setTransform(W * i[0][0] / mw, H * i[1][0] / mw, W * i[0][1] / mh, H * i[1][1] / mh, W * i[0][2], H * i[1][2]); }
function desenhaSobre() {
  const dpr = Math.min(2, devicePixelRatio || 1) * Math.min(3, E.zoom), W = Math.round(caixa.w * dpr), H = Math.round(caixa.h * dpr); if (sobre.width !== W || sobre.height !== H) { sobre.width = W; sobre.height = H; }
  const x = ctx(sobre), u = dpr / E.zoom; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); if (!E.base) return;
  if (E.aba === 'pincel' && E.sel) { x.globalAlpha = .55; fonteParaTela(x, E.sel.width, E.sel.height, W, H); x.drawImage(E.sel, 0, 0); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; }
  if (E.aba === 'fundo' && E.refina && E.refina !== 'toca' && E.matte) { x.fillStyle = '#e8401a'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'destination-out'; fonteParaTela(x, E.matte.width, E.matte.height, W, H); x.drawImage(alfaDaMatte(), 0, 0); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'destination-in'; x.globalAlpha = .6; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; }
  if (E.aba === 'luz' && E.r.luz) E.r.luz.pontos.forEach((p, i) => {
    const [cx, cy] = posLuz(p, W, H, u), c = `rgb(${p.cor.map((v) => v * 255 | 0)})`, sel = i === E.luzSel; x.lineWidth = 2.5 * u; x.strokeStyle = '#000a'; x.beginPath(); x.arc(cx, cy, 17 * u, 0, 7); x.stroke(); x.strokeStyle = '#fff'; x.beginPath(); x.arc(cx, cy, 15 * u, 0, 7); x.stroke(); x.fillStyle = c; x.beginPath(); x.arc(cx, cy, (sel ? 11 : 7) * u, 0, 7); x.fill();
    if (sel) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; x.beginPath(); x.moveTo(cx + Math.cos(a) * 20 * u, cy + Math.sin(a) * 20 * u); x.lineTo(cx + Math.cos(a) * 26 * u, cy + Math.sin(a) * 26 * u); x.stroke(); }
  });
  if (E.aba === 'cortar') {
    const g = E.r.geo, a = g.x * W, b = g.y * H, w = g.w * W, h = g.h * H; x.fillStyle = '#000a'; x.beginPath(); x.rect(0, 0, W, H); x.rect(a, b, w, h); x.fill('evenodd'); x.strokeStyle = '#fff'; x.lineWidth = 1.5 * u; x.strokeRect(a, b, w, h); x.globalAlpha = .45; x.lineWidth = u;
    for (const t of [1 / 3, 2 / 3]) { x.beginPath(); x.moveTo(a + w * t, b); x.lineTo(a + w * t, b + h); x.moveTo(a, b + h * t); x.lineTo(a + w, b + h * t); x.stroke(); } x.globalAlpha = 1; x.lineWidth = 4 * u; const L = Math.min(22 * u, w / 3, h / 3);
    for (const [cx, cy, sx, sy] of [[a, b, 1, 1], [a + w, b, -1, 1], [a, b + h, 1, -1], [a + w, b + h, -1, -1]]) { x.beginPath(); x.moveTo(cx + sx * L, cy); x.lineTo(cx, cy); x.lineTo(cx, cy + sy * L); x.stroke(); }
  }
}
// A alça da luz fica sempre ao alcance, mesmo com a luz fora do quadro.
const posLuz = (p, W, H, u) => [Math.max(28 * u, Math.min(W - 28 * u, p.x * W)), Math.max(28 * u, Math.min(H - 28 * u, p.y * H))];
let alfaM = { k: null, c: null };
function alfaDaMatte(força = false) { if (alfaM.k === E.matte && !força) return alfaM.c; const c = tela(E.matte.width, E.matte.height), x = ctx(c, true), s = pixels(E.matte), d = x.createImageData(c.width, c.height); for (let i = 0; i < s.length; i += 4) d.data[i + 3] = s[i]; x.putImageData(d, 0, 0); alfaM = { k: E.matte, c }; return c; }

/* ---------- gestos ---------- */
const dedos = new Map(); let gesto = null, pinca = null;
const uvDe = (e) => { const b = quadroEl.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height, b]; };
function traco(alvo, e0, e1, cor, apaga) {
  const m = matr(), b = quadroEl.getBoundingClientRect(), p = [e0, e1].map(([u, v]) => { const [a, c] = aplica(m, u, v); return [a * alvo.width, c * alvo.height]; }), x = ctx(alvo); const esc = Math.hypot(m[0][0] * alvo.width, m[1][0] * alvo.height) / b.width;
  x.save(); x.lineCap = x.lineJoin = 'round'; x.lineWidth = E.pincel * esc; x.strokeStyle = cor; if (apaga) x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.moveTo(...p[0]); x.lineTo(p[1][0] + .01, p[1][1]); x.stroke(); x.restore();
}
function garanteSel() { if (!E.sel) { const k = Math.min(1, 1536 / Math.max(E.base.width, E.base.height)); E.sel = tela(E.base.width * k, E.base.height * k); } return E.sel; }
visor.addEventListener('pointerdown', (e) => {
  if (!E.base || e.target.closest('button,#divisor,#espera')) return; e.preventDefault(); visor.setPointerCapture(e.pointerId); dedos.set(e.pointerId, e);
  if (dedos.size === 2) { if (gesto?.desfaz) gesto.desfaz(); gesto = null; const [a, b] = [...dedos.values()]; pinca = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), z: E.zoom, x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }; return; }
  if (dedos.size > 2) return; const [u, v, b] = uvDe(e), pan = () => (E.zoom > 1 ? { move: (n, o) => { E.px += n.clientX - o.clientX; E.py += n.clientY - o.clientY; posiciona(); } } : null); gesto = null;
  if (e.button === 1) gesto = pan();
  else if (!E.comparar && ((E.aba === 'pincel' && E.modoPincel === 'toca') || (E.aba === 'fundo' && E.refina === 'toca'))) {
    const p = pan(), [x, y] = [e.clientX, e.clientY]; let andou = false; gesto = { move: (n, o) => { if (Math.hypot(n.clientX - x, n.clientY - y) > 8) andou = true; if (andou) p?.move(n, o); }, fim: () => { if (!andou) tocaObjeto(u, v); } };
  } else if (E.aba === 'pincel' && !E.comparar) {
    const s = garanteSel(), copia = escala(s, s.width, s.height); let ult = [u, v]; const pinta = (q) => { traco(s, ult, q, '#e8401a', E.modoPincel === 'limpa'); ult = q; desenhaSobre(); }; pinta([u, v]);
    gesto = { move: (n) => pinta(uvDe(n)), fim: () => estadoPincel(), desfaz: () => { const x = ctx(s); x.clearRect(0, 0, s.width, s.height); x.drawImage(copia, 0, 0); desenhaSobre(); } };
  } else if (E.aba === 'fundo' && E.refina && E.refina !== 'toca' && E.matte && !E.comparar) {
    const velha = E.matte, m = E.matte = escala(velha, velha.width, velha.height), cor = E.refina === 'mais' ? '#fff' : '#000'; let ult = [u, v]; const pinta = (q) => { traco(m, ult, q, cor); ult = q; render.esquece(m); alfaDaMatte(true); redesenha(); }; pinta([u, v]);
    gesto = { move: (n) => pinta(uvDe(n)), fim: grava1, desfaz: () => { E.matte = velha; redesenha(); } };
  } else if (E.aba === 'luz' && E.r.luz?.pontos.length) {
    const ds = E.r.luz.pontos.map((p) => { const [x, y] = posLuz(p, b.width, b.height, 1); return Math.hypot(x - u * b.width, y - v * b.height); }), i = ds.indexOf(Math.min(...ds)), p = E.r.luz.pontos[i]; if (ds[i] > 60) { gesto = pan(); return; }
    if (i !== E.luzSel) { E.luzSel = i; painel(); } const [hx, hy] = posLuz(p, b.width, b.height, 1), ox = hx / b.width - u, oy = hy / b.height - v; E.arrastando = true; gesto = { move: (n) => { const [a, c] = uvDe(n); p.x = Math.max(-.4, Math.min(1.4, a + ox)); p.y = Math.max(-.4, Math.min(1.4, c + oy)); E.r.luzId = 'sua'; redesenha(); }, fim: grava1 };
  } else if (E.aba === 'cortar') {
    const g = { ...E.r.geo }, t = 30, dx = [Math.abs(u - g.x) * b.width, Math.abs(u - g.x - g.w) * b.width], dy = [Math.abs(v - g.y) * b.height, Math.abs(v - g.y - g.h) * b.height], den = u > g.x - t / b.width && u < g.x + g.w + t / b.width && v > g.y - t / b.height && v < g.y + g.h + t / b.height; if (!den) return;
    let a = (dy[0] < t && dy[0] <= dy[1] ? 'n' : dy[1] < t ? 's' : '') + (dx[0] < t && dx[0] <= dx[1] ? 'o' : dx[1] < t ? 'l' : ''); a ||= 'm'; const prop = propUV(); gesto = { move: (n) => { const [x, y] = uvDe(n); Object.assign(E.r.geo, arrastaCorte(g, a, x - u, y - v, prop)); desenhaSobre(); osdCorte(); }, fim: grava1 };
  } else gesto = pan();
});
visor.addEventListener('pointermove', (e) => {
  if (!dedos.has(e.pointerId)) return; const o = dedos.get(e.pointerId); dedos.set(e.pointerId, e);
  if (pinca && dedos.size >= 2) { const [a, b] = [...dedos.values()], x = (a.clientX + b.clientX) / 2, y = (a.clientY + b.clientY) / 2; E.px += x - pinca.x; E.py += y - pinca.y; pinca.x = x; pinca.y = y; zoomEm(x, y, pinca.z * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / pinca.d); return; }
  gesto?.move?.(e, o);
});
const solta = (e) => { if (!dedos.delete(e.pointerId)) return; if (pinca) { if (!dedos.size) { pinca = null; redesenha(); } return; } const g = gesto; gesto = null; E.arrastando = false; g?.fim?.(); redesenha(); };
visor.addEventListener('pointerup', solta); visor.addEventListener('pointercancel', solta);
visor.addEventListener('wheel', (e) => { e.preventDefault(); zoomEm(e.clientX, e.clientY, E.zoom * Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0018))); }, { passive: false });
visor.addEventListener('dblclick', (e) => { if (e.target.closest('button') || E.aba === 'pincel') return; E.zoom > 1 ? resetaZoom() : zoomEm(e.clientX, e.clientY, 2.5); redesenha(); });
$('divisor').addEventListener('pointerdown', (e) => { e.stopPropagation(); const d = $('divisor'); d.setPointerCapture(e.pointerId); d.onpointermove = (n) => { E.divisor = Math.max(0, Math.min(1, uvDe(n)[0])); redesenha(); }; d.onpointerup = d.onpointercancel = () => { d.onpointermove = null; }; });
function compararLiga(v) { E.comparar = v; E.divisor = .5; $('divisor').hidden = !v; $('comparar').setAttribute('aria-pressed', String(v)); }

/* ---------- painéis ---------- */
const vivo = (f) => (v) => { f(v); E.arrastando = true; redesenha(); };
const fim = () => { E.arrastando = false; grava1(); redesenha(); };
const R = (o) => regua({ fim, ...o, vivo: vivo(o.vivo) });
function aba(id) {
  const antesAba = E.aba; E.aba = id; for (const b of $('abas').children) b.setAttribute('aria-selected', String(b.dataset.id === id)); if (id !== 'fundo') E.refina = null; if (id === 'animar' || id === 'cortar') { compararLiga(false); resetaZoom(); } $('comparar').hidden = id === 'animar' || id === 'cortar'; if (antesAba === 'animar') paraAnim();
  painel(); $('painel').scrollTop = 0; if (id === 'pincel' && E.modoPincel === 'toca' && guarda.le('baixar', false)) preparaToque(); if (id === 'animar') iniciaAnim(); else redesenha();
}
function painel() { const p = $('painel'), f = PAINEIS[E.aba](); p.replaceChildren(...(E.exemplo !== null && E.aba === 'looks' ? [cartaoExemplo()] : []), ...f.filter(Boolean)); }
const cartaoExemplo = () => el('div', { class: 'linha' }, el('p', { style: 'flex:1' }, 'Exemplo'), el('button', { class: 'ficha', onclick: () => carregaExemplo((E.exemplo + 1) % EXEMPLOS.length) }, 'Outro exemplo'), el('button', { class: 'ficha', 'aria-pressed': 'true', onclick: () => $('arquivo').click() }, 'Abrir a sua'));

const minis = new Map(); let tMini, filaMini = [];
function miniaturasDepois() { clearTimeout(tMini); tMini = setTimeout(() => { if (E.aba === 'looks') { filaMini = [...minis.keys()]; proxMini(); } }, 250); }
function proxMini() {
  if (E.aba !== 'looks' || E.arrastando) return; for (const k of filaMini.splice(0, 3)) miniatura(k, minis.get(k)); if (filaMini.length) requestAnimationFrame(proxMini); else redesenha();
}
function miniatura(k, c) {
  if (!c?.isConnected && !minis.has(k)) return; const r = clona(E.r); r.moldura = 'nenhuma'; if (k.startsWith('meu:')) Object.assign(r, aplicaMeu(r, meus()[+k.slice(4)])); else { r.look = k; r.forca = Math.max(r.forca, 70); }
  const [ow, oh] = tamanhoSaida(E.base.width, E.base.height, r.geo), s = Math.max(c.width / ow, c.height / oh), W = Math.ceil(ow * s), H = Math.ceil(oh * s), g = render.desenha(pedido(r, W, H)), x = ctx(c); x.fillStyle = '#999'; x.fillRect(0, 0, c.width, c.height); x.drawImage(g, (c.width - W) / 2, (c.height - H) * .35);
}
const meus = () => guarda.le('looks', []);
const aplicaMeu = (r, m) => ({ ...r, look: m.look, forca: m.forca, aj: { ...ajustesPadrao(), ...m.aj }, luz: m.luz && structuredClone(m.luz), luzId: m.luzId });

const CORES_LUZ = [[1, .96, .9], [1, .62, .26], [1, .3, .2], [1, .2, .6], [.6, .4, 1], [.15, .55, 1], [.2, .9, .7]];
const PROPS = [['livre', 'Livre', null], ['foto', 'Original', 0], ['1', '1:1', 1], ['4:5', '4:5', .8], ['3:4', '3:4', .75], ['9:16', '9:16', .5625], ['16:9', '16:9', 16 / 9]];
function propUV() { const p = PROPS.find((x) => x[0] === E.r.geo.prop); if (!p || p[2] === null) return null; const [w, h] = tamanhoSaida(E.base.width, E.base.height, E.r.geo, Infinity, true); return (p[2] || w / h) * h / w; }
function osdCorte() { const [w, h] = tamanhoSaida(E.base.width, E.base.height, E.r.geo); $('osd').textContent = `${w} × ${h}`; }
const AJ = [['Luz', [['exposicao', 'Exposição'], ['contraste', 'Contraste'], ['realces', 'Realces'], ['sombras', 'Sombras']]], ['Cor', [['temp', 'Temperatura'], ['matiz', 'Matiz'], ['vibracao', 'Vibração'], ['saturacao', 'Saturação']]], ['Detalhe e filme', [['nitidez', 'Nitidez', 0], ['clareza', 'Clareza'], ['pele', 'Suavizar pele', 0], ['brilho', 'Brilho difuso', 0], ['grao', 'Grão', 0], ['vinheta', 'Vinheta'], ['desbotado', 'Desbotado', 0]]]];

const PAINEIS = {
  looks() {
    minis.clear(); const bt = (k, nome, atual, ao, x) => { const c = tela(164, 192); minis.set(k, c); return el('button', { class: 'look', 'aria-pressed': String(atual), onclick: ao }, c, nome, x); };
    const lista = LOOKS.map((l) => bt(l.id, l.nome, E.r.look === l.id, () => { E.r.look = l.id; if (l.id !== 'original' && E.r.forca === 0) E.r.forca = 80; grava1(); painel(); redesenha(); garanteParaReceita(); }));
    const ms = meus().map((m, i) => bt('meu:' + i, m.nome, false, () => { E.r = aplicaMeu(E.r, m); grava1(); painel(); redesenha(); garanteParaReceita(); }, el('span', { class: 'x', role: 'button', 'aria-label': 'Excluir ' + m.nome, onclick: (e) => { e.stopPropagation(); const t = meus(); t.splice(i, 1); guarda.poe('looks', t); painel(); } }, '×')));
    const t = el('div', { class: 'tira looks' }, ms, lista); miniaturasDepois(); requestAnimationFrame(() => { const a = t.querySelector('[aria-pressed=true]'); if (a) t.scrollLeft = a.offsetLeft - t.offsetLeft - 60; });
    return [t, E.r.look !== 'original' && R({ id: 'forca', nome: 'Intensidade', min: 0, max: 100, valor: E.r.forca, padrao: 80, vivo: (v) => { E.r.forca = v; } }), el('button', { class: 'bt cheio', onclick: salvaMeuLook }, 'Guardar esta edição como look')];
  },
  luz() {
    const r = E.r, L = r.luz, p = L?.pontos[E.luzSel], muda = () => { r.luzId = 'sua'; }, sem3d = L && !dados().prof;
    const pre = fichas(LUZES, r.luzId, (id) => { const x = LUZES.find((l) => l.id === id); if (x.corrigir) { Object.assign(r.aj, correcao(medidas(E.base, E.matte))); r.luz = null; aviso('Luz corrigida. Ajuste fino na aba Ajustes.'); } else r.luz = x.luz && structuredClone(x.luz); r.luzId = id; E.luzSel = 0; grava1(); painel(); redesenha(); garanteParaReceita().then(() => E.aba === 'luz' && painel()); });
    if (!L) return [pre, el('p', {}, lookPorId(r.look).l ? `O look ${lookPorId(r.look).nome} já traz a própria luz. Escolha outra aqui para substituir.` : 'Escolha uma luz e arraste o ponto sobre a foto para mudar de onde ela vem. Os traços do rosto não são alterados.')];
    return [pre, sem3d && el('div', { class: 'linha' }, el('p', { style: 'flex:1' }, 'Sem a medida de profundidade a luz fica plana.'), el('button', { class: 'ficha', onclick: () => garante(['profundidade'], { insiste: true }).then(painel) }, 'Ativar luz 3D')),
      p && el('div', { class: 'tira' }, CORES_LUZ.map((c) => el('button', { class: 'cor', style: `background:rgb(${c.map((v) => v * 255 | 0)})`, 'aria-label': 'Cor da luz', 'aria-pressed': String(c.join() === p.cor.join()), onclick: () => { p.cor = [...c]; muda(); grava1(); painel(); redesenha(); } })), L.pontos.length < 2 ? el('button', { class: 'ficha', onclick: () => { L.pontos.push({ x: 1 - p.x, y: p.y, z: p.z, cor: [.15, .55, 1], i: p.i }); E.luzSel = 1; muda(); grava1(); painel(); redesenha(); } }, 'Segunda luz') : el('button', { class: 'ficha', onclick: () => { L.pontos.splice(E.luzSel, 1); E.luzSel = 0; muda(); grava1(); painel(); redesenha(); } }, 'Tirar esta luz')),
      el('div', { class: 'reguas' }, p && R({ id: 'li', nome: 'Força da luz', min: 0, max: 100, padrao: 50, valor: Math.round(p.i * 40), vivo: (v) => { p.i = v / 40; muda(); } }), p && R({ id: 'lz', nome: 'Distância', min: 0, max: 100, padrao: 35, valor: Math.round((p.z - .45) * 100), vivo: (v) => { p.z = .45 + v / 100; muda(); } }),
        R({ id: 'la', nome: 'Luz original da foto', min: 0, max: 100, padrao: 60, valor: Math.round(L.amb * 100), vivo: (v) => { L.amb = v / 100; muda(); } }), R({ id: 'lf', nome: 'Flash frontal', min: 0, max: 100, padrao: 0, valor: Math.round(L.flash * 100), vivo: (v) => { L.flash = v / 100; muda(); } }))];
  },
  pincel() {
    const tem = E.sel && IA.temPintura(E.sel);
    const modo = (id, nome) => el('button', { class: 'ficha', 'aria-pressed': String(E.modoPincel === id), onclick: () => { E.modoPincel = id; painel(); if (id === 'toca') preparaToque(); } }, nome);
    return [el('p', {}, E.modoPincel === 'toca' ? 'Toque no objeto para selecionar inteiro. Toque em outros para somar.' : 'Cubra o objeto todo, com um pouco de sobra. ' + (matchMedia('(pointer:coarse)').matches ? 'Dois dedos aproximam.' : 'A roda do mouse aproxima.')),
      el('div', { class: 'tira' }, modo('toca', 'Tocar'), modo('pinta', 'Pintar'), modo('limpa', 'Borracha'), el('button', { class: 'ficha', onclick: () => selecionaPessoa(false) }, 'Só a pessoa'), el('button', { class: 'ficha', onclick: () => selecionaPessoa(true) }, 'Só o fundo'), el('button', { class: 'ficha', onclick: () => { E.sel = null; painel(); desenhaSobre(); } }, 'Limpar tudo')),
      E.modoPincel !== 'toca' && regua({ id: 'tam', nome: 'Tamanho do pincel', min: 8, max: 140, padrao: 46, valor: E.pincel, vivo: (v) => { E.pincel = v; } }),
      el('button', { class: 'bt quente cheio', id: 'bt-apagar', disabled: !tem, onclick: fazApagar }, 'Apagar a seleção'),
      fichas([{ id: 'apagar', nome: 'Rápido' }, { id: 'capricho', nome: 'Caprichado' }], E.apaga, (v) => { E.apaga = v; painel(); }), E.apaga === 'capricho' && el('p', {}, 'Refaz texturas e objetos escondidos atrás. Pode levar de 10 a 60 segundos.'),
      el('div', { class: 'linha' }, el('textarea', { id: 'pedido', rows: 1, placeholder: 'Ou descreva o que criar', 'aria-label': 'O que colocar na área selecionada', value: E.pedido || '', oninput: (e) => { E.pedido = e.target.value; estadoPincel(); } }), el('button', { class: 'bt', id: 'bt-criar', disabled: !tem || !E.pedido?.trim(), onclick: fazCriar }, 'Criar')),
      el('p', {}, 'Apagar é grátis e roda no aparelho. Criar usa a sua chave do Google Gemini e só mexe na área selecionada.')];
  },
  fundo() {
    const f = E.r.fundo, modos = [['nenhum', 'Original'], ['desfoque', 'Desfocar'], ['pb', 'Preto e branco'], ['cor', 'Cor'], ['degrade', 'Degradê'], ['imagem', 'Imagem'], ['transparente', 'Transparente']].map(([id, nome]) => ({ id, nome })), cor = (k, n) => el('label', { class: 'marca' }, el('input', { type: 'color', value: f[k], 'aria-label': n, oninput: (e) => { f[k] = e.target.value; redesenha(); }, onchange: grava1 }), n);
    return [fichas(modos, f.modo, (id) => { if (id === 'imagem' && !f.img) { painel(); $('arquivo-fundo').click(); return; } poeFundo({ modo: id }); }),
      f.modo === 'nenhum' && el('p', {}, 'Pessoas são reconhecidas sozinhas. Para recortar um objeto, escolha um fundo e use Tocar no objeto.'),
      f.modo === 'desfoque' && R({ id: 'raio', nome: 'Desfoque da lente', min: 5, max: 100, padrao: 45, valor: f.raio, vivo: (v) => { f.raio = v; } }),
      f.modo === 'cor' && el('div', { class: 'tira' }, ['#f2f0ea', '#ffffff', '#111111', '#d9d2c5', '#b9d3e6', '#f2b9c6', '#e8401a', '#2b4c3f'].map((c) => el('button', { class: 'cor', style: `background:${c}`, 'aria-label': 'Cor ' + c, 'aria-pressed': String(c === f.corA), onclick: () => { f.corA = c; grava1(); painel(); redesenha(); } })), cor('corA', 'Outra')),
      f.modo === 'degrade' && el('div', { class: 'linha' }, cor('corA', 'Em cima'), cor('corB', 'Embaixo')),
      f.modo === 'imagem' && el('button', { class: 'bt', onclick: () => $('arquivo-fundo').click() }, 'Trocar imagem'),
      f.modo !== 'nenhum' && E.matte && el('div', {}, el('h2', {}, 'Corrigir o recorte'), fichas([{ id: null, nome: 'Pronto' }, { id: 'toca', nome: 'Tocar no objeto' }, { id: 'mais', nome: 'Incluir' }, { id: 'menos', nome: 'Retirar' }], E.refina, (v) => { E.refina = v; if (v === 'toca') preparaToque(); painel(); redesenha(); }, { style: 'margin-top:8px' })),
      E.refina === 'toca' && el('p', {}, 'Toque no que deve ficar na frente. O resto vira fundo.'), E.refina && E.refina !== 'toca' && regua({ id: 'tam', nome: 'Tamanho do pincel', min: 8, max: 140, padrao: 46, valor: E.pincel, vivo: (v) => { E.pincel = v; } })];
  },
  ajustes() {
    const r = E.r, tx = el('input', { type: 'text', id: 'frase', placeholder: 'Descreva: mais quente, menos contraste', 'aria-label': 'Descreva o ajuste', onkeydown: (e) => { if (e.key === 'Enter') porTexto(tx.value); } });
    return [el('div', { class: 'linha' }, tx, el('button', { class: 'bt', onclick: () => porTexto(tx.value) }, 'Aplicar')),
      ...AJ.map(([g, l], i) => el('details', { open: i === 0 || l.some(([k]) => r.aj[k]) }, el('summary', {}, g), el('div', { class: 'reguas' }, l.map(([k, nome, min = -100]) => R({ id: k, nome, min, valor: r.aj[k], vivo: (v) => { r.aj[k] = v; } }))))),
      el('details', { open: r.data.on || r.moldura !== 'nenhuma' }, el('summary', {}, 'Data e moldura'), el('label', { class: 'marca' }, el('input', { type: 'checkbox', checked: r.data.on, onchange: (e) => { r.data.on = e.target.checked; r.data.texto ||= dataPadrao(); grava1(); painel(); redesenha(); } }), 'Carimbar a data'),
        r.data.on && el('input', { type: 'text', value: r.data.texto, maxLength: 14, 'aria-label': 'Texto da data', style: 'margin-bottom:10px', oninput: (e) => { r.data.texto = e.target.value.replace(/[^\d ':./]/g, ''); redesenha(); }, onchange: grava1 }), fichas([{ id: 'nenhuma', nome: 'Sem moldura' }, { id: 'branca', nome: 'Branca' }, { id: 'instantanea', nome: 'Instantânea' }, { id: 'preta', nome: 'Preta' }], r.moldura, (v) => { r.moldura = v; grava1(); redesenha(); })),
      el('button', { class: 'bt cheio', onclick: () => { r.aj = ajustesPadrao(); grava1(); painel(); redesenha(); } }, 'Zerar ajustes')];
  },
  cortar() {
    const g = E.r.geo, feito = () => { grava1(); painel(); redesenha(); }, encaixaProp = () => { const p = propUV(); Object.assign(g, p ? encaixa(p) : { x: 0, y: 0, w: 1, h: 1 }); };
    return [fichas(PROPS.map(([id, nome]) => ({ id, nome })), g.prop, (id) => { g.prop = id; if (id !== 'livre') encaixaProp(); feito(); }),
      R({ id: 'ang', nome: 'Nivelar', min: -20, max: 20, valor: g.ang, vivo: (v) => { g.ang = v; } }),
      el('div', { class: 'fichas' }, el('button', { class: 'ficha', onclick: () => { g.rot = (g.rot + 1) % 4; encaixaProp(); feito(); } }, 'Girar 90°'), el('button', { class: 'ficha', onclick: () => { g.flip = !g.flip; g.x = 1 - g.x - g.w; feito(); } }, 'Espelhar'), el('button', { class: 'ficha', onclick: () => { E.r.geo = receitaPadrao().geo; feito(); } }, 'Redefinir'))];
  },
  animar() {
    return [el('p', {}, 'A foto ganha movimento usando a profundidade da cena. O vídeo repete sem emenda.'), fichas(MOVIMENTOS, E.mov, (v) => { E.mov = v; }), regua({ id: 'mf', nome: 'Movimento', min: 10, max: 100, padrao: 60, valor: E.movForca, vivo: (v) => { E.movForca = v; } }), el('button', { class: 'bt quente cheio', id: 'bt-gravar', onclick: fazVideo }, 'Gravar vídeo de 4 segundos')];
  },
};
function estadoPincel() { const t = E.sel && IA.temPintura(E.sel); if ($('bt-apagar')) { $('bt-apagar').disabled = !t; $('bt-criar').disabled = !t || !E.pedido?.trim(); } }

/* ---------- ações ---------- */
// Um toque seleciona o objeto inteiro: soma na seleção do pincel ou define o sujeito do fundo.
async function preparaToque() { if (!(await permiteBaixar(['visao', 'toque']))) { E.modoPincel = 'pinta'; painel(); return false; } const b = E.base; try { await IA.analisa(b, null); return E.base === b; } catch (e) { console.error(e); return false; } }
async function tocaObjeto(u, v) {
  const [x, y] = aplica(matr(), u, v), base = E.base, naSel = E.aba === 'pincel'; if (x < 0 || x > 1 || y < 0 || y > 1 || !(await permiteBaixar(['visao', 'toque']))) return;
  try {
    const t = setTimeout(() => espera('Analisando a foto (só na primeira vez)'), 250), W = Math.min(1024, base.width), H = Math.round(W * base.height / base.width); let m; try { m = await IA.toca(base, x, y, W, H, (p, tot) => { if (p < 1 && tot) progresso('Analisando a foto')(p, tot); }); } finally { clearTimeout(t); espera(null); }
    if (E.base !== base) return; const c = tela(W, H), d = ctx(c).createImageData(W, H), cor = naSel ? [232, 64, 26, 255] : [255, 255, 255, 255]; for (let i = 0; i < m.length; i++) if (m[i]) d.data.set(cor, i * 4); ctx(c).putImageData(d, 0, 0);
    if (naSel) { const s = garanteSel(); ctx(s).drawImage(c, 0, 0, s.width, s.height); estadoPincel(); desenhaSobre(); }
    else { const n = tela(W, H), q = ctx(n); q.fillStyle = '#000'; q.fillRect(0, 0, W, H); if (E.objeto === base && E.matte) q.drawImage(E.matte, 0, 0, W, H); q.drawImage(escala(escala(c, W / 1.5, H / 1.5), W, H), 0, 0); E.matte = n; E.objeto = base; grava1(); redesenha(); }
  } catch (e) { console.error(e); aviso(navigator.onLine === false ? 'Sem internet para baixar o modelo.' : 'Não consegui selecionar. Use Pintar.', 4500); }
}
async function poeFundo(n) { Object.assign(E.r.fundo, n); painel(); if (precisaRecorte(E.r)) { const ok = await garante(E.r.fundo.modo === 'desfoque' && dados().prof ? ['recorte'] : ['recorte'], { insiste: true }); if (!ok && !E.matte) { E.r.fundo.modo = 'nenhum'; painel(); redesenha(); return; } } grava1(); painel(); redesenha(); }
async function salvaMeuLook() {
  const i = el('input', { type: 'text', maxLength: 24, placeholder: 'Nome do look', 'aria-label': 'Nome do look', id: 'nome-look' });
  await dialogo('Guardar look', [el('p', {}, 'Guarda look, ajustes e luz. Recorte e fundo ficam de fora.'), i], [{ nome: 'Cancelar' }, { nome: 'Guardar', quente: true, ao: () => { const n = i.value.trim(); if (!n) { i.focus(); return false; } const r = E.r, l = meus(); l.unshift({ nome: n, look: r.look, forca: r.forca, aj: r.aj, luz: r.luz, luzId: r.luzId }); aviso(guarda.poe('looks', l.slice(0, 24)) ? 'Look guardado no início da lista.' : 'Este navegador não deixou guardar.'); painel(); return true; } }]);
}
function porTexto(t) {
  if (!t.trim()) return; const p = entende(t), r = E.r;
  if (p.corrigir) Object.assign(r.aj, correcao(medidas(E.base, E.matte))); for (const [k, v] of Object.entries(p.ajustes)) r.aj[k] = Math.max(k === 'pele' || k === 'grao' || k === 'nitidez' || k === 'brilho' || k === 'desbotado' ? 0 : -100, Math.min(100, r.aj[k] + v));
  if (p.look) { r.look = p.look; r.forca ||= 80; } if (p.flash) { r.luz = structuredClone(LUZES.find((l) => l.id === 'flash').luz); r.luzId = 'flash'; } if (p.luz) { r.luz = { flash: 0, amb: .58, pontos: [{ ...p.luz, z: .78, cor: [1, .96, .9], i: 1.15 }] }; r.luzId = 'sua'; }
  const fez = p.feito.length > 0; if (fez) { if (p.fundo) poeFundo(p.fundo); else grava1(); painel(); redesenha(); garanteParaReceita(); }
  if (p.pincel) { aba('pincel'); return aviso('Toque no que quer apagar e depois em "Apagar a seleção".', 5000); }
  aviso(fez ? 'Apliquei: ' + p.feito.join(', ') + (p.naoEntendi.length ? `. Não entendi "${p.naoEntendi.join(', ')}".` : '.') : 'Não entendi. Tente "mais quente", "abrir as sombras" ou "fundo desfocado".', 5000);
}
async function selecionaPessoa(fundo) {
  if (!(await garante(['recorte'], { insiste: true }))) return; E.sel = null; const s = garanteSel(), x = ctx(s), m = pixels(escala(E.matte, s.width, s.height)), d = x.createImageData(s.width, s.height); let n = 0;
  for (let i = 0; i < m.length; i += 4) { const v = m[i] > 110; if (v) n++; if (v !== fundo) d.data.set([232, 64, 26, 255], i); } x.putImageData(d, 0, 0); if (n < m.length / 4 * .01) { E.sel = null; aviso('Não encontrei uma pessoa nesta foto.'); } painel(); desenhaSobre();
}
function novaBase(c) { const d = dados(); info.set(c, { ganho: d.ganho, prof: d.prof, velha: !!d.prof }); E.base = c; E.sel = null; grava1(); painel(); redesenha(); }
async function fazApagar() {
  const base = E.base, sel = E.sel, modo = E.apaga; if (!sel || !(await permiteBaixar([modo], modo === 'capricho'))) return; espera('Apagando'); $('bt-apagar').disabled = true;
  try { const c = await IA.apagar(base, sel, progresso(modo === 'capricho' ? 'Refazendo com capricho. Pode levar até um minuto' : 'Apagando'), modo); if (E.base === base) { novaBase(c); garanteParaReceita(); if (modo === 'apagar' && !guarda.le('dica-capricho', false)) { guarda.poe('dica-capricho', true); aviso('Ficou estranho? Desfaça e tente o modo Caprichado.', 5000); } } } catch (e) { console.error(e); aviso('Não consegui apagar. ' + (navigator.onLine === false ? 'Falta internet para baixar o modelo.' : 'Tente uma área menor.'), 5000); } finally { espera(null); estadoPincel(); }
}
let chaveMem = null;
async function pedeChave() {
  const atual = chaveMem || guarda.le('chave', null); if (atual) return atual;
  const i = el('input', { type: 'password', id: 'chave', autocomplete: 'off', placeholder: 'Cole a chave aqui', 'aria-label': 'Chave do Gemini' }), l = el('input', { type: 'checkbox', id: 'lembrar' });
  return dialogo('Criar com a sua chave do Gemini', [el('p', {}, `Criar coisas novas exige um modelo grande, que roda nos servidores do Google e custa ${GEMINI.precoAprox}, cobrados na sua conta. O Clarão não fica com nada.`), el('p', {}, el('a', { href: 'https://aistudio.google.com/apikey', target: '_blank', rel: 'noopener' }, 'Criar uma chave no Google AI Studio')), i, el('label', { class: 'marca' }, l, 'Lembrar neste aparelho'), el('p', {}, 'Ao tocar em Criar, o pedaço da foto em volta da área pintada é enviado ao Google. Use só fotos suas ou com autorização de quem aparece.')],
    [{ nome: 'Cancelar' }, { nome: 'Continuar', quente: true, ao: () => { const v = i.value.trim(); if (v.length < 20) { i.focus(); return false; } chaveMem = v; if (l.checked) guarda.poe('chave', v); return v; } }]);
}
async function fazCriar() {
  if (!PERMITE_REDE_EXTERNA) return dialogo('Criar funciona no site publicado', [el('p', {}, 'Esta prévia não pode chamar outros servidores. No site, o botão Criar envia só a área pintada ao Gemini com a sua chave. Todo o resto do editor funciona aqui.')], [{ nome: 'Entendi', quente: true }]);
  const texto = E.pedido?.trim(), base = E.base; if (!texto || !E.sel) return; const chave = await pedeChave(); if (!chave) return; const ab = new AbortController(); espera('Criando com o Gemini (pode levar até um minuto)', null, () => ab.abort());
  try { const c = await criar({ base, mask: E.sel, texto, chave, sinal: ab.signal }); if (E.base === base) { E.pedido = ''; novaBase(c); garanteParaReceita(); } }
  catch (e) { if (e.name !== 'AbortError') { if (/chave/.test(e.message)) { chaveMem = null; guarda.poe('chave', null); } aviso(e.message, 7000); } } finally { espera(null); }
}
function final(lado) { const [W, H] = tamanhoSaida(E.base.width, E.base.height, E.r.geo, Math.min(lado, render.max)), c = compoeFinal(tela(1, 1), render.desenha(pedido(E.r, W, H)), E.r); render.libera(); return c; }
async function exporta() { if (!E.base) return; await garanteParaReceita(); await dialogoSalvar({ tamanho: tamanhoSaida(E.base.width, E.base.height, E.r.geo), transparente: E.r.fundo.modo === 'transparente', gera: async (l) => final(l) }); redesenha(); }

/* ---------- animação ---------- */
let anim = null;
async function iniciaAnim() {
  const eu = anim = { t0: performance.now() }; if (!(await garante(['profundidade'], { insiste: true })) && !dados().prof) { aviso('A animação precisa da medida de profundidade.'); return aba('looks'); }
  if (anim !== eu) return; eu.foto = (() => { const [W, H] = tamanhoSaida(E.base.width, E.base.height, E.r.geo, 1280), c = tela(W, H); ctx(c).drawImage(render.desenha(pedido(E.r, W, H)), 0, 0); return c; })(); eu.prof = profRecortada(dados().prof, E.base.width, E.base.height, E.r.geo, eu.foto.width / eu.foto.height);
  const s = Math.min(visor.clientWidth / eu.foto.width, visor.clientHeight / eu.foto.height); caixa = { w: eu.foto.width * s, h: eu.foto.height * s }; quadroEl.style.width = caixa.w + 'px'; quadroEl.style.height = caixa.h + 'px'; posiciona(); ctx(sobre).clearRect(0, 0, sobre.width, sobre.height); vista.width = eu.foto.width; vista.height = eu.foto.height; $('osd').textContent = '';
  const q = () => { if (anim !== eu) return; eu.id = requestAnimationFrame(q); if (eu.pausa || document.hidden) return; ctx(vista).drawImage(render.anima(eu.foto, eu.prof, vista.width, vista.height, quadroAnim(E.mov, ((performance.now() - eu.t0) / 4000) % 1, E.movForca)), 0, 0); }; q();
}
function paraAnim() { if (anim) cancelAnimationFrame(anim.id); if (anim?.foto) { render.esquece(anim.foto); render.esquece(anim.prof); } anim = null; }
async function fazVideo() {
  if (!anim?.foto) return; const a = anim, ab = new AbortController(); a.pausa = true; $('bt-gravar').disabled = true;
  try {
    const v = await grava({ render, foto: a.foto, prof: a.prof, mov: E.mov, forca: E.movForca, sinal: ab.signal, prog: (p) => espera('Gravando o vídeo', p, () => ab.abort()) }); espera(null); if (!v) return; const nome = nomeArquivo(v.ext), vid = el('video', { src: URL.createObjectURL(v.blob), autoplay: true, loop: true, muted: true, playsInline: true, controls: true, style: 'width:100%;max-height:50vh;border-radius:12px;background:#000' }), roda = (f) => async () => { try { await f(v.blob, nome); return true; } catch (e) { if (e.name !== 'AbortError') aviso(e.message, 5000); return false; } };
    await dialogo('Vídeo pronto', [vid], [{ nome: 'Fechar' }, podeCompartilhar(v.blob, nome) ? { nome: 'Compartilhar', ao: roda(compartilha) } : null, { nome: 'Salvar', quente: true, ao: roda(salva) }].filter(Boolean)); URL.revokeObjectURL(vid.src);
  } catch (e) { aviso(e.message, 5000); } finally { espera(null); a.pausa = false; if ($('bt-gravar')) $('bt-gravar').disabled = false; }
}

/* ---------- ligações ---------- */
$('abas').append(...ABAS.map(([id, nome]) => el('button', { role: 'tab', 'data-id': id, 'aria-selected': String(id === 'looks'), onclick: () => aba(id) }, icone(id), nome)));
$('abrir').onclick = () => $('arquivo').click(); $('arquivo').onchange = (e) => { const f = [...e.target.files]; e.target.value = ''; if (f.length) recebe(f); };
$('arquivo-fundo').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { E.r.fundo.img = await carregaImagem(f); poeFundo({ modo: 'imagem' }); } catch (x) { aviso(x.message, 5000); } };
$('camera').hidden = !navigator.mediaDevices?.getUserMedia; $('camera').onclick = async () => { const volta = E.aba === 'animar'; if (volta) aba('looks'); const r = await abreCamera(render); if (r) { aba('looks'); abre(r.foto, { look: r.look }); } redesenha(); };
$('desfazer').onclick = () => anda(-1); $('refazer').onclick = () => anda(1); $('exportar').onclick = exporta; $('comparar').onclick = () => { compararLiga(!E.comparar); redesenha(); }; $('cancelar').onclick = () => cancelaAtual?.();
addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]') || e.target.matches('input[type=text],input[type=password],textarea')) return; const c = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (c && k === 'z') { e.preventDefault(); anda(e.shiftKey ? 1 : -1); } else if (c && k === 'y') { e.preventDefault(); anda(1); } else if (c && k === 's') { e.preventDefault(); exporta(); } else if (k === '[' || k === ']') { E.pincel = Math.max(8, Math.min(140, E.pincel + (k === ']' ? 8 : -8))); if (['pincel', 'fundo'].includes(E.aba)) painel(); }
});
addEventListener('dragover', (e) => { e.preventDefault(); $('solte').hidden = false; }); addEventListener('dragleave', (e) => { if (!e.relatedTarget) $('solte').hidden = true; }); addEventListener('drop', (e) => { e.preventDefault(); $('solte').hidden = true; if (e.dataTransfer.files.length) recebe(e.dataTransfer.files); });
addEventListener('paste', (e) => { const f = [...(e.clipboardData?.files || [])]; if (f.length) recebe(f); });
new ResizeObserver(() => { if (E.aba === 'animar') { paraAnim(); iniciaAnim(); } else redesenha(); }).observe(visor);
if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.claude) navigator.serviceWorker.register('sw.js').catch(() => {});

const anterior = await leSessao();
if (anterior) { abre(anterior.base, { r: { ...receitaPadrao(), ...anterior.r } }); aviso('Retomei sua última edição.'); garanteParaReceita(); } else await carregaExemplo(0).catch((e) => { console.error(e); aviso('Abra uma foto para começar.'); });
// Gancho para testes no navegador.
window.__clarao = { E, final, aba, recebe };
