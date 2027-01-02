import { Motor, reduz, tela } from './motor.js';
import { GRUPOS, PRESETS } from './receitas.js';

const $ = (i) => document.getElementById(i), E = { id: 'claro', forca: 100, minha: false, pronta: false, vez: 0 };
let motor, tAviso;
const aviso = (t, ms = 3500) => { $('aviso').textContent = t; $('aviso').classList.add('on'); clearTimeout(tAviso); tAviso = setTimeout(() => $('aviso').classList.remove('on'), ms); };
const receita = () => PRESETS.find((p) => p.id === E.id);

function mostra(original = false) {
  if (!E.pronta) return;
  const c = $('foto'), lado = Math.min(1800, Math.max($('palco').clientWidth, $('palco').clientHeight) * Math.min(3, devicePixelRatio || 1));
  const r = motor.desenha(receita(), original ? 0 : E.forca / 100, lado); c.width = r.width; c.height = r.height; c.getContext('2d').drawImage(r, 0, 0);
}
let marcado = false; const breve = () => { if (!marcado) { marcado = true; requestAnimationFrame(() => { marcado = false; mostra(); }); } };

// miniaturas: cada preset já aplicado na foto da pessoa, poucas por quadro para não travar o celular
function miniaturas() {
  const vez = ++E.vez, cs = [...document.querySelectorAll('.pre canvas')]; let i = 0;
  const passo = () => {
    if (vez !== E.vez) return;
    for (const fim = Math.min(i + 3, cs.length); i < fim; i++) { const c = cs[i], r = motor.desenha(PRESETS[i], 1, 420), s = Math.min(r.width, r.height); c.width = c.height = 260; c.getContext('2d').drawImage(r, (r.width - s) / 2, r.height > r.width ? (r.height - s) * .2 : 0, s, s, 0, 0, 260, 260); }
    i < cs.length ? requestAnimationFrame(passo) : 0;
  }; passo();
}

function escolhe(id) { E.id = id; E.forca = 100; regua(); for (const b of document.querySelectorAll('.pre')) b.setAttribute('aria-pressed', b.dataset.id === id); mostra(); }
function regua() { $('regua').value = E.forca; $('regua').style.setProperty('--v', E.forca + '%'); $('valor').textContent = E.forca; }

function usa(c, minha) { motor.foto(c); E.c = c; E.pronta = true; E.minha = minha; $('selo').hidden = minha; $('salvar').disabled = false; $('abrir').classList.toggle('quente', !minha); $('salvar').classList.toggle('quente', minha); $('abrir').textContent = minha ? 'Outra foto' : 'Abrir foto'; mostra(); miniaturas(); }
async function abre(f) {
  if (!f) return; aviso('Abrindo a foto…', 20000);
  let b; try { b = await createImageBitmap(f, { imageOrientation: 'from-image' }); } catch { return aviso('O navegador não abre este tipo de arquivo. Escolha uma foto em JPG ou PNG.', 6000); }
  try { usa(reduz(b, motor.max), true); $('lista').scrollTop = 0; $('aviso').classList.remove('on'); } catch (e) { console.error(e); aviso('Não consegui abrir esta foto. Tente uma menor.', 6000); } finally { b.close(); }
}

// No Claude o arquivo sai pela permissão de download; fora dele, por um link comum.
const noClaude = () => typeof globalThis.claude?.use === 'function'; let baixador = noClaude() ? globalThis.claude.use('downloads').catch(() => null) : null;
async function salva() {
  const b = $('salvar'); b.disabled = true; aviso('Preparando a foto…', 20000);
  try {
    const cv = motor.desenha(receita(), E.forca / 100, motor.max), blob = await new Promise((ok) => cv.toBlob(ok, 'image/jpeg', .94)), nome = `foto-${E.id}.jpg`; mostra();
    if (!blob) throw new Error('vazio');
    if (noClaude()) { const d = await baixador; if (!d) throw new Error('sem-download'); await d.save({ filename: nome, data: blob }); }
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
    aviso('Foto salva. Procure em Downloads.');
  } catch (e) { console.error(e); aviso(e.message === 'sem-download' ? 'Salvar não funciona nesta visualização. Abra o link no navegador com a sua conta.' : 'A foto não foi salva. Toque em Salvar de novo.', 6000); } finally { b.disabled = false; }
}

$('lista').append(...GRUPOS.flatMap((g) => {
  const h = document.createElement('h2'), d = document.createElement('div'); h.textContent = g.nome; d.className = 'grade';
  d.append(...g.itens.map((p) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pre'; b.dataset.id = p.id; b.setAttribute('aria-pressed', p.id === E.id); b.append(tela(1, 1), p.nome); b.onclick = () => escolhe(p.id); return b; })); return [h, d];
}), $('credito'));
$('arquivo').onchange = (e) => { abre(e.target.files[0]); e.target.value = ''; };
$('regua').oninput = (e) => { E.forca = +e.target.value; regua(); breve(); };
$('salvar').onclick = salva;
const ve = (o) => (e) => { e.preventDefault(); mostra(o); };
$('palco').addEventListener('pointerdown', ve(true));
for (const t of ['pointerup', 'pointercancel', 'pointerleave']) $('palco').addEventListener(t, ve(false));
$('palco').oncontextmenu = (e) => e.preventDefault();
$('antes').onkeydown = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); mostra(true); } }; $('antes').onkeyup = $('antes').onblur = () => mostra();
addEventListener('dragover', (e) => e.preventDefault()); addEventListener('drop', (e) => { e.preventDefault(); abre(e.dataTransfer.files[0]); });
new ResizeObserver(breve).observe($('palco'));

try {
  motor = new Motor(); regua();
  // se o celular ficar sem memória de vídeo, recomeça com a foto menor
  motor.cv.addEventListener('webglcontextlost', () => { E.pronta = false; const c = reduz(E.c, 2048), m = E.minha; motor = new Motor(); motor.max = 2048; if (E.filmes) motor.carregaFilmes(E.filmes); usa(c, m); }, { once: true });
  const pega = async (u, op) => { const r = await fetch(u); if (!r.ok) throw new Error(u); return createImageBitmap(await r.blob(), op); };
  const exemplo = pega('exemplo.jpg'); exemplo.catch(() => {});
  // sem as tabelas de filme, os presets que dependem delas saem da lista em vez de aparecer errados
  try { const f = await pega('filmes/filmes.png', { colorSpaceConversion: 'none' }); motor.carregaFilmes(E.filmes = reduz(f, 1e6)); if (E.pronta) miniaturas(); }
  catch (e) { console.error(e); for (const p of PRESETS) if (p.filme >= 0) document.querySelector(`[data-id=${p.id}]`).hidden = true; $('credito').hidden = true; }
  const b = await exemplo; if (!E.minha) usa(reduz(b, 1600), false);
} catch (e) { console.error(e); if (!motor) { $('selo').textContent = 'Este navegador não abre o editor. Use o Chrome atualizado.'; $('abrir').classList.remove('quente'); $('arquivo').disabled = true; } }
