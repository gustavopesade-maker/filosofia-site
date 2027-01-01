// Looks: cada um é um conjunto de parâmetros, não uma imagem gerada. Por isso o
// resultado é previsível, instantâneo e nunca redesenha o rosto de ninguém.
// c  = cor: lift/gama/gain por canal, sat, con(traste), fade, som/luz (tonalização)
// fx = lente e filme: brilho, halo, ca, suave, nitidez, vinheta, grao, ruido, vaza
// l  = luz: flash (0..1), amb(iente), pontos [{x,y,z,cor,i}]
export const LOOKS = [
  { id: 'original', nome: 'Original' },
  { id: 'digicam', nome: 'Digicam',
    c: { lift: [.012, .02, .03], gama: [1.0, 1.02, 1.03], gain: [1.04, 1.03, 1.0], sat: 1.14, con: .3, som: [-.012, .008, .02], luz: [.012, .0, -.006] },
    fx: { ca: .7, nitidez: .75, ruido: .42, vinheta: .18, brilho: .16 }, l: { flash: .5 } },
  { id: 'flash', nome: 'Flash de festa',
    c: { lift: [.02, .012, .02], gama: [1.0, .98, .97], gain: [1.08, 1.02, .97], sat: 1.16, con: .42, som: [.0, -.01, .012], luz: [.02, .006, -.01] },
    fx: { nitidez: .45, vinheta: .42, brilho: .22, halo: .18, grao: .14 }, l: { flash: 1, amb: .78 } },
  { id: 'dourada', nome: 'Hora dourada',
    c: { lift: [.03, .012, -.005], gama: [1.06, 1.0, .9], gain: [1.1, 1.01, .82], sat: 1.12, con: .1, som: [.016, .0, -.012], luz: [.03, .012, -.03] },
    fx: { brilho: .5, halo: .3, vinheta: .16, grao: .1 }, l: { amb: .9, pontos: [{ x: 1.02, y: .12, z: .75, cor: [1, .62, .26], i: .62 }] } },
  { id: 'poente', nome: 'Pôr do sol',
    c: { lift: [.035, .0, .04], gama: [1.04, .97, .98], gain: [1.09, .95, .88], sat: 1.14, con: .2, som: [.03, -.018, .05], luz: [.05, .0, -.05] },
    fx: { brilho: .42, halo: .35, vinheta: .28 }, l: { amb: .8, pontos: [{ x: -.05, y: .35, z: .7, cor: [1, .4, .22], i: .8 }] } },
  { id: 'filme', nome: 'Filme suave',
    c: { lift: [.03, .034, .036], gama: [1.07, 1.06, 1.04], gain: [1.0, .99, .95], sat: .88, con: .06, fade: .55, som: [-.004, .012, .01], luz: [.018, .008, -.012] },
    fx: { suave: .22, brilho: .24, halo: .22, grao: .36, vinheta: .1 } },
  { id: 'negativo', nome: 'Negativo quente',
    c: { lift: [.018, .012, .004], gama: [1.05, 1.0, .94], gain: [1.05, 1.0, .88], sat: 1.06, con: .24, fade: .22, som: [-.006, .014, .004], luz: [.028, .012, -.03] },
    fx: { brilho: .18, halo: .4, grao: .42, vinheta: .18 } },
  { id: 'vermelha', nome: 'Luz vermelha', guarda: 0,
    c: { lift: [.02, -.01, .0], gama: [1.05, .7, .68], gain: [1.3, .5, .44], sat: .8, con: .55, som: [.02, -.01, .006], luz: [.08, .02, .0] },
    fx: { brilho: .6, halo: .6, vinheta: .5, grao: .26 }, l: { amb: .4, pontos: [{ x: .1, y: .2, z: .8, cor: [1, .5, .42], i: 1.35 }] } },
  { id: 'neon', nome: 'Neon', guarda: .15,
    c: { lift: [.02, .0, .05], gama: [1, .96, 1.04], gain: [1.0, .94, 1.08], sat: 1.22, con: .3, som: [.012, -.016, .05], luz: [.01, -.01, .02] },
    fx: { brilho: .5, halo: .2, vinheta: .36, grao: .16 }, l: { amb: .42, pontos: [{ x: -.05, y: .3, z: .62, cor: [1, .16, .62], i: 1.15 }, { x: 1.05, y: .36, z: .6, cor: [.12, .66, 1], i: 1.15 }] } },
  { id: 'clean', nome: 'Clean',
    c: { lift: [.012, .012, .012], gama: [1.1, 1.1, 1.1], gain: [1.03, 1.025, 1.015], sat: .96, con: -.06, luz: [.008, .004, .004] },
    fx: { brilho: .18, nitidez: .18 }, pele: .35 },
  { id: 'y2k', nome: 'Y2K', guarda: .5,
    c: { lift: [.02, .03, .07], gama: [1.0, 1.04, 1.12], gain: [1.0, 1.04, 1.1], sat: 1.28, con: .28, som: [-.01, .01, .04], luz: [.01, -.004, .03] },
    fx: { brilho: .62, ca: .9, nitidez: .5, ruido: .2 }, l: { flash: .4 } },
  { id: 'grunge', nome: 'Grunge',
    c: { lift: [.0, .012, -.006], gama: [.95, .97, .88], gain: [1.04, 1.02, .88], sat: .6, con: .5, fade: .2, som: [-.006, .016, .0], luz: [.016, .012, -.03] },
    fx: { nitidez: .5, grao: .72, vinheta: .46, ca: .35 } },
  { id: 'cinema', nome: 'Cinema',
    c: { lift: [-.008, .014, .032], gama: [1.0, 1.0, .99], gain: [1.05, 1.0, .93], sat: .98, con: .3, fade: .12, som: [-.03, .006, .034], luz: [.034, .008, -.034] },
    fx: { brilho: .16, halo: .2, vinheta: .28, grao: .16 } },
  { id: 'noite', nome: 'Noite azul', guarda: .35,
    c: { lift: [-.01, .004, .05], gama: [.9, .96, 1.1], gain: [.88, .96, 1.12], sat: .9, con: .24, som: [-.02, .0, .05], luz: [.0, .004, .016] },
    fx: { brilho: .4, vinheta: .4, grao: .24 }, l: { amb: .72 } },
  { id: 'inverno', nome: 'Inverno',
    c: { lift: [.01, .018, .034], gama: [1.06, 1.08, 1.12], gain: [.98, 1.01, 1.06], sat: .8, con: .08, fade: .18, som: [-.01, .004, .02], luz: [.0, .004, .012] },
    fx: { brilho: .3, grao: .1 } },
  { id: 'verao', nome: 'Verão',
    c: { lift: [.02, .014, .0], gama: [1.09, 1.06, 1.0], gain: [1.06, 1.03, .94], sat: 1.26, con: .12, som: [-.012, .008, .02], luz: [.022, .012, -.016] },
    fx: { brilho: .24, nitidez: .2 } },
  { id: 'descartavel', nome: 'Descartável',
    c: { lift: [.03, .034, .012], gama: [1.03, 1.03, .96], gain: [1.08, 1.02, .9], sat: 1.1, con: .3, fade: .26, som: [-.01, .022, .004], luz: [.03, .01, -.03] },
    fx: { suave: .4, ca: .8, grao: .56, vinheta: .5, halo: .3, vaza: .55 }, l: { flash: .7, amb: .85 } },
  { id: 'pb', nome: 'P&B 400', guarda: 0,
    c: { lift: [0, 0, 0], gama: [1, 1, 1], gain: [1.04, 1.04, 1.04], sat: 0, con: .46 },
    fx: { grao: .6, vinheta: .24, nitidez: .3 } },
];
export const lookPorId = (id) => LOOKS.find((l) => l.id === id) || LOOKS[0];

// Presets do estúdio de luz. Posições em fração da imagem; z maior = mais longe da cena.
export const LUZES = [
  { id: 'nenhuma', nome: 'Sem luz', luz: null },
  { id: 'correcao', nome: 'Corrigir luz', corrigir: true },
  { id: 'flash', nome: 'Flash direto', luz: { flash: .85, amb: .85, pontos: [] } },
  { id: 'janela', nome: 'Janela', luz: { flash: 0, amb: .55, pontos: [{ x: -.02, y: .3, z: .78, cor: [.93, .97, 1], i: 1.1 }] } },
  { id: 'softbox', nome: 'Softbox', luz: { flash: .12, amb: .6, pontos: [{ x: .72, y: .08, z: 1.05, cor: [1, .98, .95], i: 1.15 }] } },
  { id: 'sol', nome: 'Sol baixo', luz: { flash: 0, amb: .58, pontos: [{ x: 1.02, y: .22, z: .7, cor: [1, .6, .24], i: 1.3 }] } },
  { id: 'vela', nome: 'Vela', luz: { flash: 0, amb: .26, pontos: [{ x: .5, y: .92, z: .8, cor: [1, .55, .2], i: 1.4 }] } },
  { id: 'duas', nome: 'Duas cores', luz: { flash: 0, amb: .34, pontos: [{ x: -.02, y: .3, z: .64, cor: [1, .16, .5], i: 1.4 }, { x: 1.02, y: .34, z: .64, cor: [.1, .55, 1], i: 1.4 }] } },
  { id: 'palco', nome: 'Palco', luz: { flash: 0, amb: .16, pontos: [{ x: .5, y: -.02, z: .74, cor: [1, .95, .86], i: 1.8 }] } },
];

export const ajustesPadrao = () => ({
  exposicao: 0, contraste: 0, realces: 0, sombras: 0, brancos: 0, pretos: 0, sujeito: 0, rosto: 0, resto: 0, neutro: 0, temp: 0, matiz: 0, vibracao: 0, saturacao: 0,
  clareza: 0, nitidez: 0, brilho: 0, grao: 0, vinheta: 0, desbotado: 0, pele: 0,
});

export const receitaPadrao = () => ({
  look: 'original', forca: 80,
  aj: ajustesPadrao(),
  luz: null, luzId: 'nenhuma',
  fundo: { modo: 'nenhum', raio: 45, corA: '#f2f0ea', corB: '#f2f0ea', img: null },
  geo: { rot: 0, flip: false, ang: 0, x: 0, y: 0, w: 1, h: 1, prop: 'livre' },
  data: { on: false, texto: '', cor: '#ff8a2b' },
  moldura: 'nenhuma', modelo: null, pronto: null, wb: null,
});

// A receita precisa do mapa de profundidade?
export function precisaProfundidade(r) {
  const l = lookPorId(r.look).l;
  return !!(r.luz || (r.forca > 0 && l && (l.flash || l.pontos)));
}
export const precisaRecorte = (r) => r.fundo.modo !== 'nenhum';
// Ajustes de luz por região (pessoa, rosto, fundo) ficam melhores com o recorte.
export const precisaRegiao = (r) => !!(r.aj.sujeito || r.aj.rosto || r.aj.resto);
