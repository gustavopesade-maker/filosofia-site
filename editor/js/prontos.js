// Prontos: arrumam a luz, o contraste e a cor da própria foto com um toque.
// Não são filtros fixos. Cada um parte das medidas da foto (diagnostico) e calcula os
// ajustes dela: a mesma opção clareia muito uma foto escura e quase nada uma já clara.
import { ajustesPadrao } from './looks.js';

const lim = (v, a, b) => Math.max(a, Math.min(b, v));

// d: resultado de medidas() em imagem.js. Devolve o que há de errado e a correção neutra (`auto`).
export function diagnostico(d) {
  // Pontos de preto e branco: estica a foto até usar a escala toda, sem cortar nada.
  const bp = lim(d.p1 - .015, 0, .16), wp = lim(d.p99 + .02, .58, 1), n = (v) => lim((v - bp) / (wp - bp), 0, 1);
  const crua = .6 * d.p50 + .4 * d.media, meio = .6 * n(d.p50) + .4 * n(d.media), noite = d.p99 > .8 && d.p50 < .17;
  const suj = d.sujeito === null ? null : n(d.sujeito), fun = d.fundo === null ? null : n(d.fundo), contraluz = suj !== null && suj < .36 && fun - suj > .2;
  // Quanto falta (em passos de luz) para o meio-tom ficar no lugar. Parcial de propósito, para manter o clima da cena.
  const falta = Math.log2(.45 / Math.max(.04, meio)); let exposicao = falta > 0 ? falta * 50 : falta * 46; if (falta < 0) exposicao *= d.media > .66 && d.estouro > .06 ? 1 - .5 * Math.min(1, d.estouro / .3) : .35; if (noite) exposicao *= .55; if (contraluz) exposicao *= .6;
  exposicao = lim(exposicao, -42, 70);
  // Cor dominante, em passos: positivo = amarelada, negativo = azulada.
  const cor = d.neutro ? Math.log2(d.neutro[2] / d.neutro[0]) : 0;
  const faixa = n(d.p95) - n(d.p5), P = [];
  if (contraluz) P.push('contraluz'); if (crua < .27) P.push(noite ? 'noite' : 'escura'); if (d.media > .66 && d.estouro > .06) P.push('clara'); if (d.p95 - d.p5 < .48) P.push('apagada'); if (cor > .85) P.push('amarelada'); if (cor < -.95) P.push('azulada');
  const auto = {
    pretos: -bp / .2 * 85, brancos: (1 - wp) / .45 * 92, exposicao,
    sombras: lim((.2 - n(d.p5) * 1.2) * 60 + Math.max(0, falta) * 16, 0, 42), realces: -lim((n(d.p95) - .8) * 150 + Math.max(0, exposicao) * .28, 0, 55),
    contraste: lim(8 + (.6 - faixa) * 40, 4, 24), neutro: d.neutro ? 30 : 0, vibracao: 14, clareza: 10, nitidez: 14, sujeito: contraluz ? lim(Math.log2(.46 / Math.max(.05, suj)) * 46, 10, 52) : 0,
  };
  return { ...d, problemas: P, auto, cor, falta, noite, contraluz, temPessoa: suj !== null, meio };
}
const NOMES = { contraluz: 'contra a luz', escura: 'escura', noite: 'escura', clara: 'clara demais', apagada: 'sem contraste', amarelada: 'amarelada', azulada: 'azulada' };
export function frase(d) { const p = d.problemas.map((x) => NOMES[x]); return p.length ? `Esta foto está ${p.length > 1 ? p.slice(0, -1).join(', ') + ' e ' + p.at(-1) : p[0]}. Comece pelos primeiros.` : 'A luz desta foto está boa. Escolha um clima.'; }

// Cada `f` recebe o diagnóstico e devolve { aj: somado à correção automática, luz }. `so`: quanto da correção automática usar.
const ponto = (x, y, z, cor, i) => ({ x, y, z, cor, i });
export const GRUPOS = [['foto', 'Para esta foto'], ['arrumar', 'Arrumar a luz'], ['rosto', 'Luz na pessoa'], ['clima', 'Clima'], ['tipo', 'Tipo de foto']];
export const PRONTOS = [
  { id: 'auto', nome: 'Automático', grupo: 'arrumar', f: () => ({}) },
  { id: 'escura', nome: 'Foto escura', grupo: 'arrumar', f: () => ({ aj: { exposicao: 16, sombras: 26, realces: -14, vibracao: 6, rosto: 14 } }) },
  { id: 'contraluz', nome: 'Contra a luz', grupo: 'arrumar', f: (d) => ({ aj: { exposicao: d.contraluz ? 0 : 4, sombras: 22, realces: -38, sujeito: d.contraluz ? 20 : 26, resto: -22, rosto: 16, contraste: 4 } }) },
  { id: 'clara', nome: 'Clara demais', grupo: 'arrumar', f: (d) => ({ aj: { exposicao: -14 - Math.max(0, -d.falta) * 12, realces: -40, contraste: 4, pretos: -12, clareza: 6, vibracao: 8 } }) },
  { id: 'apagada', nome: 'Sem contraste', grupo: 'arrumar', f: () => ({ aj: { contraste: 30, pretos: -14, clareza: 24, vibracao: 18 } }) },
  { id: 'cor', nome: 'Cor natural', grupo: 'arrumar', f: () => ({ aj: { neutro: 62, vibracao: 2 } }) },
  { id: 'sombra', nome: 'Sombra no rosto', grupo: 'arrumar', f: () => ({ aj: { sombras: 44, realces: -22, rosto: 34, clareza: -12, contraste: -4 } }) },

  { id: 'rosto', nome: 'Rosto iluminado', grupo: 'rosto', f: () => ({ aj: { rosto: 46, sujeito: 10, resto: -14, brilho: 8, pele: 14, contraste: 4 } }) },
  { id: 'janela', nome: 'Luz de janela', grupo: 'rosto', f: () => ({ aj: { exposicao: 8, resto: -10, contraste: 8, pele: 10 }, luz: { flash: .14, amb: .7, pontos: [ponto(-.02, .22, .84, [1, .985, .95], 1.35)] } }) },
  { id: 'estudio', nome: 'Estúdio', grupo: 'rosto', f: () => ({ aj: { exposicao: 8, rosto: 8, resto: -38, pele: 18, clareza: 6, brilho: 6 }, luz: { flash: .2, amb: .7, pontos: [ponto(.74, .06, 1.0, [1, .985, .96], 1.3)] } }) },
  { id: 'sol', nome: 'Sol dourado', grupo: 'rosto', f: () => ({ aj: { neutro: -30, temp: 18, brilho: 24, vibracao: 8, sombras: 8 }, luz: { flash: .06, amb: .74, pontos: [ponto(1.02, .14, .74, [1, .7, .38], 1.05)] } }) },
  { id: 'foco', nome: 'Foco na pessoa', grupo: 'rosto', f: () => ({ aj: { sujeito: 16, rosto: 12, resto: -52, vinheta: 18, contraste: 6 } }) },
  { id: 'flash', nome: 'Flash suave', grupo: 'rosto', f: () => ({ aj: { contraste: 8, rosto: 10, resto: -14, realces: -12 }, luz: { flash: .6, amb: .95, pontos: [] } }) },

  { id: 'forte', nome: 'Contraste forte', grupo: 'clima', f: () => ({ aj: { contraste: 46, pretos: -16, clareza: 34, vibracao: 8, nitidez: 12 } }) },
  { id: 'suave', nome: 'Clara e suave', grupo: 'clima', f: () => ({ aj: { exposicao: 26, sombras: 28, contraste: -24, clareza: -14, brilho: 20, vibracao: -4, desbotado: 10, pele: 12 } }) },
  { id: 'quente', nome: 'Quente', grupo: 'clima', f: () => ({ aj: { neutro: -30, temp: 46, matiz: 2, vibracao: 12, brilho: 8, contraste: 4 } }) },
  { id: 'fria', nome: 'Fria', grupo: 'clima', f: () => ({ aj: { temp: -52, contraste: 12, vibracao: -2, clareza: 8 } }) },
  { id: 'dramatica', nome: 'Dramática', grupo: 'clima', f: () => ({ aj: { exposicao: -16, contraste: 38, clareza: 46, realces: -18, saturacao: -24, vinheta: 38, resto: -18, rosto: 10 } }) },
  { id: 'viva', nome: 'Cores vivas', grupo: 'clima', f: () => ({ aj: { vibracao: 44, saturacao: 10, contraste: 18, clareza: 14 } }) },
  { id: 'cinema', nome: 'Cinema', grupo: 'clima', look: 'cinema', forca: 70, f: () => ({ aj: { exposicao: -6, resto: -14, rosto: 10, contraste: 4 } }) },
  { id: 'pb', nome: 'Preto e branco', grupo: 'clima', look: 'pb', forca: 70, f: () => ({ aj: { contraste: 10, clareza: 24, rosto: 12, resto: -12 } }) },

  { id: 'selfie', nome: 'Selfie', grupo: 'tipo', f: () => ({ aj: { rosto: 24, sujeito: 8, pele: 30, sombras: 14, clareza: -8, temp: 6, brilho: 8, contraste: -2 } }) },
  { id: 'comida', nome: 'Comida', grupo: 'tipo', f: () => ({ aj: { exposicao: 10, temp: 14, vibracao: 30, saturacao: 6, clareza: 26, nitidez: 18, sombras: 14, contraste: 8 } }) },
  { id: 'paisagem', nome: 'Paisagem', grupo: 'tipo', f: () => ({ aj: { realces: -34, sombras: 22, clareza: 36, vibracao: 34, contraste: 14, nitidez: 18, pretos: -8 } }) },
  { id: 'praia', nome: 'Praia', grupo: 'tipo', f: () => ({ aj: { exposicao: 8, realces: -30, temp: 8, vibracao: 30, clareza: 16, sombras: 20, rosto: 10 } }) },
  { id: 'noite', nome: 'Noite', grupo: 'tipo', f: () => ({ aj: { exposicao: 8, sombras: 20, realces: -36, temp: -14, clareza: 14, contraste: 16, vibracao: 14, rosto: 20 } }) },
  { id: 'casa', nome: 'Dentro de casa', grupo: 'tipo', f: () => ({ aj: { exposicao: 12, sombras: 26, realces: -14, neutro: 34, rosto: 14, vibracao: 8 } }) },
  { id: 'produto', nome: 'Produto', grupo: 'tipo', f: () => ({ aj: { exposicao: 14, brancos: 10, sombras: 22, neutro: 44, clareza: 18, nitidez: 22, contraste: 10 } }) },
];
export const prontoPorId = (id) => PRONTOS.find((p) => p.id === id);
const MINIMO0 = new Set(['neutro', 'nitidez', 'pele', 'brilho', 'grao', 'desbotado']);

// Ajustes finais de um pronto para uma foto. `forca` vai de 0 a 150 (100 = como foi pensado).
export function calcula(id, d, forca = 100) {
  const p = prontoPorId(id), x = p.f(d), k = forca / 100, aj = ajustesPadrao();
  for (const c in aj) { const v = ((d.auto[c] || 0) + (x.aj?.[c] || 0)) * k; aj[c] = Math.round(lim(v, MINIMO0.has(c) ? 0 : -100, 100)); }
  const l = x.luz, luz = l && k > 0 ? { flash: lim(l.flash * k, 0, 1), amb: lim(1 - (1 - l.amb) * k, .1, 1), pontos: l.pontos.map((q) => ({ ...q, cor: [...q.cor], i: q.i * k })) } : null;
  return { aj, luz, wb: d.neutro, look: p.look || 'original', forca: Math.round(lim((p.forca || 80) * k, 0, 100)) };
}
// Os que resolvem os problemas encontrados vêm primeiro; depois os que combinam com a foto.
export function sugestoes(d) {
  const de = { contraluz: ['contraluz'], escura: ['escura', 'casa'], noite: ['noite', 'escura'], clara: ['clara'], apagada: ['apagada'], amarelada: ['cor'], azulada: ['cor'] };
  const s = ['auto', ...d.problemas.flatMap((p) => de[p]), ...(d.temPessoa ? ['rosto', 'janela', 'selfie', 'estudio'] : ['forte', 'paisagem', 'viva', 'suave'])]; return [...new Set(s)].slice(0, 6);
}
