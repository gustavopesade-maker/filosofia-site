// Entende pedidos escritos ("um pouco mais quente e com fundo desfocado") sem servidor.
const limpa = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const MENOS = /\b(menos|diminu\w*|reduz\w*|baix(a|e|ar)|tir(a|e|ar)|sem|abaix\w*|suaviz\w*)\b/;
const POUCO = /\b(pouco|pouquinho|leve|levemente|leves|tiquinho|sutil|discret\w*)\b/, MUITO = /\b(muito|muita|bem|bastante|super|forte|demais|intens\w*)\b/;

// [expressão, ajuste, valor base, descrição]. Valor é o passo para "mais".
const AJUSTES = [
  [/\b(clare(ar?|i[ae])\w* as sombras|abr(a|e|ir) as sombras|sombras? mais claras?)\b/, 'sombras', 40],
  [/\b(escure\w* as sombras|sombras? mais escuras?)\b/, 'sombras', -35],
  [/\b(ceu estourado|recuper\w* (o )?(ceu|realces?|brancos?)|realces?)\b/, 'realces', -45, true],
  [/\bsombras?\b/, 'sombras', 35],
  [/\b(quentes?|aquec\w*|amarelad\w*|dourad\w*)\b/, 'temp', 32], [/\b(fri[oa]s?|esfri\w*|azulad\w*|gelad\w*)\b/, 'temp', -32],
  [/\b(rosad\w*|magenta)\b/, 'matiz', 25], [/\besverdead\w*\b/, 'matiz', -25],
  [/\b(clar[oa]s?|clare\w*|ilumin\w*|luminos\w*|exposicao)\b/, 'exposicao', 28], [/\b(escur[oa]s?|escure\w*)\b/, 'exposicao', -28],
  [/\b(contraste|contrastad\w*)\b/, 'contraste', 30],
  [/\b(vibrantes?|vibracao|vivas?|vivos?|color\w*|cores)\b/, 'vibracao', 38], [/\b(saturad\w*|saturacao)\b/, 'saturacao', 28], [/\b(dessaturad\w*|apagadas?|palid\w*)\b/, 'saturacao', -32],
  [/\b(nitidez|nitid\w*|definid\w*|afiad\w*)\b/, 'nitidez', 38], [/\b(textura|detalhes?|clareza)\b/, 'clareza', 35],
  [/\b(gran\w*|grao|ruido)\b/, 'grao', 38], [/\b(vinheta|bordas escuras)\b/, 'vinheta', 38],
  [/\b(glow|brilho difuso|sonhador\w*|etere\w*|brilho|brilhante)\b/, 'brilho', 40], [/\b(desbotad\w*|vintage|antig\w*|retro|fosc\w*)\b/, 'desbotado', 42],
  [/\b(pele|espinhas?|poros)\b/, 'pele', 45, true],
];
const LOOK = [
  [/\b(digicam|camera digital|cybershot|anos 2000)\b/, 'digicam'], [/\b(flash de festa|balada|festa)\b/, 'flash'], [/\b(hora dourada|golden)\b/, 'dourada'], [/\b(por do sol|sunset|entardecer)\b/, 'poente'],
  [/\b(filme|analogic\w*|pelicula)\b/, 'filme'], [/\b(luz vermelha|vermelha)\b/, 'vermelha'], [/\bneon\b/, 'neon'], [/\bclean\b/, 'clean'], [/\by2k\b/, 'y2k'], [/\bgrunge\b/, 'grunge'],
  [/\b(cinema\w*|cinematografic\w*)\b/, 'cinema'], [/\b(noite|noturn\w*)\b/, 'noite'], [/\binverno\b/, 'inverno'], [/\bverao\b/, 'verao'], [/\b(descartavel|descartaveis)\b/, 'descartavel'], [/\b(preto e branco|p&b|pb|monocromatic\w*)\b/, 'pb'],
];
const CORES = { branco: '#ffffff', preto: '#111111', cinza: '#9a9a9a', azul: '#2f6fe0', vermelho: '#d9322b', verde: '#2f9a5b', amarelo: '#f4c531', rosa: '#f29ab8', laranja: '#f0742a', bege: '#e6d8c3', roxo: '#7a4fc0' };
const LADO = [[/\b(esquerda)\b/, { x: -.02, y: .3 }], [/\b(direita)\b/, { x: 1.02, y: .3 }], [/\b(de cima|do alto|por cima)\b/, { x: .5, y: -.02 }], [/\b(de baixo|por baixo)\b/, { x: .5, y: 1.02 }]];

export function entende(texto) {
  const r = { ajustes: {}, feito: [], naoEntendi: [], pincel: false }; let menosAntes = false;
  // "preto e branco" não pode ser quebrado no "e".
  const partes = limpa(texto).replace(/preto e branco/g, 'pb').split(/,|;|\.|\be\b|\bmas\b|\bcom\b/).map((s) => s.trim()).filter(Boolean);
  for (const p of partes) {
    if (/\b(fundo|plano de fundo|background)\b/.test(p)) {
      const cor = Object.keys(CORES).find((c) => new RegExp(`\\b${c.replace(/o$/, '[oa]')}\\b`).test(p));
      if (/\b(desfoc\w*|embac\w*|borrad\w*|bokeh|blur)\b/.test(p)) { r.fundo = { modo: 'desfoque', raio: MUITO.test(p) ? 75 : POUCO.test(p) ? 25 : 45 }; r.feito.push('fundo desfocado'); continue; }
      if (/\b(transparente|sem fundo|(tir|remov|apag)\w* o fundo)\b/.test(p)) { r.fundo = { modo: 'transparente' }; r.feito.push('fundo transparente'); continue; }
      if (/\bpb\b/.test(p)) { r.fundo = { modo: 'pb' }; r.feito.push('fundo em preto e branco'); continue; }
      if (cor) { r.fundo = { modo: 'cor', corA: CORES[cor] }; r.feito.push(`fundo ${cor}`); continue; }
    }
    if (/\b(desfoc\w*|bokeh)\b/.test(p)) { r.fundo = { modo: 'desfoque', raio: 45 }; r.feito.push('fundo desfocado'); continue; }
    if (/\b(apag|remov|elimin)\w*\b/.test(p) || /\btir(a|e|ar) (o|a|os|as|um|uma|aquel\w|ess\w|est\w) /.test(p) && !AJUSTES.some(([e]) => e.test(p))) { r.pincel = true; continue; }
    if (/\b(corrig\w*|arrum\w*|conserta\w*|automatic\w*|melhor\w*)\b/.test(p)) { r.corrigir = true; r.feito.push('luz corrigida'); continue; }
    if (/\bluz\b|\bilumina\w*/.test(p)) { const l = LADO.find(([e]) => e.test(p)); if (l) { r.luz = l[1]; r.feito.push('luz ' + p.match(l[0])[0].replace(/^(esquerda|direita)$/, 'da $1')); continue; } }
    if (/\bflash\b/.test(p) && !/festa/.test(p)) { r.flash = true; r.feito.push('flash direto'); continue; }
    const k = POUCO.test(p) ? .5 : MUITO.test(p) ? 1.7 : 1, neg = MENOS.test(p) || (menosAntes && !/\bmais\b/.test(p)); menosAntes = MENOS.test(p);
    const a = AJUSTES.find(([e]) => e.test(p)), l = LOOK.find(([e]) => e.test(p));
    if (l && !(a && /\bmais\b|\bmenos\b/.test(p))) { r.look = l[1]; r.feito.push(`look ${l[1]}`); continue; }
    if (a) {
      const fixo = a[3], v = Math.round(a[2] * k * (neg && !fixo ? -1 : 1)), soma = Math.max(-100, Math.min(100, (r.ajustes[a[1]] || 0) + v));
      r.ajustes[a[1]] = soma; r.feito.push(`${NOMES[a[1]]} ${v > 0 ? '+' : ''}${v}`); continue;
    }
    if (p.length > 2) r.naoEntendi.push(p);
  }
  return r;
}
export const NOMES = { exposicao: 'exposição', contraste: 'contraste', realces: 'realces', sombras: 'sombras', temp: 'temperatura', matiz: 'matiz', vibracao: 'vibração', saturacao: 'saturação', clareza: 'clareza', nitidez: 'nitidez', brilho: 'brilho difuso', grao: 'grão', vinheta: 'vinheta', desbotado: 'desbotado', pele: 'pele' };
