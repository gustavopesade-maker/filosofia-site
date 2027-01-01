// Peças pequenas de interface.
export const $ = (id) => document.getElementById(id);
export function el(tag, attrs = {}, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v);
  }
  e.append(...filhos.flat().filter((f) => f !== null && f !== undefined && f !== false)); return e;
}
export const icone = (n) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#i-' + n); s.append(u); return s; };

let tAviso;
export function aviso(t, ms = 3200) { const a = $('aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('on'), ms); }

// Controle deslizante: muda ao vivo em `vivo`, grava no histórico em `fim`.
export function regua({ id, nome, min = -100, max = 100, valor, padrao = 0, vivo, fim }) {
  const zero = min >= 0, out = el('button', { type: 'button', title: 'Voltar ao padrão', 'aria-label': `Voltar ${nome} ao padrão` });
  const inp = el('input', { type: 'range', id: 'r-' + id, min, max, step: 1, 'aria-label': nome }); inp.value = valor;
  const cx = el('div', { class: 'regua' + (zero ? ' zero' : '') }, el('label', { htmlFor: 'r-' + id }, nome), el('output', {}, out), inp);
  const mostra = () => { const v = +inp.value; out.textContent = (min < 0 && v > 0 ? '+' : '') + v; cx.classList.toggle('ativa', v !== padrao); };
  inp.addEventListener('input', () => { if (min < 0 && Math.abs(inp.value) < 3 && inp.matches(':active')) inp.value = 0; mostra(); vivo(+inp.value); });
  inp.addEventListener('espelha', mostra); inp.addEventListener('change', () => fim?.());
  out.addEventListener('click', () => { inp.value = padrao; mostra(); vivo(padrao); fim?.(); });
  mostra(); return cx;
}
export function fichas(itens, atual, ao, attrs = {}) {
  const c = el('div', { class: 'fichas tira', role: 'group', ...attrs });
  for (const i of itens) c.append(el('button', { class: 'ficha', type: 'button', 'aria-pressed': String(i.id === atual), onclick: () => { c.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', 'false')); c.children[itens.indexOf(i)].setAttribute('aria-pressed', 'true'); ao(i.id); } }, i.nome));
  return c;
}

// Diálogo que resolve com o valor do botão tocado (ou null se fechado).
export function dialogo(titulo, corpo, botoes) {
  const d = $('dialogo'); return new Promise((ok) => {
    let r = null;
    d.replaceChildren(el('div', { class: 'pilha' }, el('h2', {}, titulo), ...corpo, el('div', { class: 'fim' }, botoes.map((b) => el('button', { class: 'bt' + (b.quente ? ' quente' : ''), type: 'button', onclick: async () => { const v = b.ao ? await b.ao() : b.valor; if (v === false) return; r = v ?? null; d.close(); } }, b.nome)))));
    d.onclose = () => ok(r); d.showModal();
  });
}
export const guarda = { le(k, p) { try { return JSON.parse(localStorage.getItem('clarao:' + k)) ?? p; } catch { return p; } }, poe(k, v) { try { v === null ? localStorage.removeItem('clarao:' + k) : localStorage.setItem('clarao:' + k, JSON.stringify(v)); return true; } catch { return false; } } };
