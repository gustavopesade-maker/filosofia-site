// Receitas fixas. Números em fração (1 = máximo). cores: [giro do matiz em graus, saturação, luz].
// tomS / tomM / tomL tingem sombras, meios-tons e luzes: [matiz em graus, intensidade].
// filme: número da faixa em filmes/filmes.png.
export const GRUPOS = [
  { nome: 'Luz e contraste', itens: [
    { id: 'iluminar', nome: 'Iluminar', exposicao: 1.15, sombras: .62, realces: .45, contraste: .22, clareza: .25, vib: .22 },
    { id: 'claro', nome: 'Claro e nítido', exposicao: .55, sombras: .5, realces: .5, contraste: .3, clareza: .6, nitidez: .8, vib: .3, branco: .96 },
    { id: 'contraste', nome: 'Contraste forte', contraste: .52, sombras: .22, realces: .3, clareza: .6, nitidez: .7, preto: .015, vib: .22 },
    { id: 'detalhe', nome: 'Tudo à mostra', sombras: .95, realces: .9, clareza: .95, contraste: .25, nitidez: .7, vib: .38, cores: { azul: [0, .2, -.2], agua: [0, .15, -.1] } },
    { id: 'segurar', nome: 'Menos claridade', exposicao: -.7, realces: .85, sombras: .2, contraste: .4, clareza: .45, vib: .3, cores: { azul: [0, .25, -.25], agua: [0, .15, -.15] } },
    { id: 'macio', nome: 'Luz macia', exposicao: .4, sombras: .42, realces: .3, contraste: .1, clareza: -.22, brilho: .5, corBrilho: [1, .95, .87], temp: .1, vib: .18, tomL: [35, .1] },
    { id: 'retrato', nome: 'Retrato', exposicao: .32, sombras: .4, realces: .4, contraste: .28, clareza: .12, nitidez: .5, temp: .05, vib: .14, tomS: [215, .07], tomL: [34, .07], brilho: .16, corBrilho: [1, .95, .88], vinheta: .2 },
  ] },
  { nome: 'Filme clássico', itens: [
    { id: 'slide', nome: 'Slide vibrante', filme: 0, exposicao: .6, sombras: .4, realces: .2, clareza: .35, nitidez: .5, cores: { laranja: [-5, -.08, 0], amarelo: [-10, -.1, 0] } },
    { id: 'prata', nome: 'Prata', filme: 1, exposicao: -.1, sombras: .15, realces: .45, contraste: .12, clareza: .75, nitidez: .7, grao: .16, vinheta: .2 },
    { id: 'pelicula', nome: 'Película', filme: 2, exposicao: .65, sombras: .28, realces: .25, contraste: .34, clareza: .45, vib: .32, brilho: .16, corBrilho: [1, .6, .4], grao: .16 },
    { id: 'revelada', nome: 'Foto revelada', filme: 3, exposicao: .25, sombras: .25, realces: .35, contraste: .16, clareza: .15, vib: .2, tomS: [200, .1], tomL: [350, .08], brilho: .14, corBrilho: [1, .85, .85], desbota: .05, grao: .2 },
  ] },
  { nome: 'Cores', itens: [
    { id: 'vivas', nome: 'Cores vivas', contraste: .34, clareza: .35, sombras: .3, realces: .3, vib: .85, sat: .14, nitidez: .5 },
    { id: 'praia', nome: 'Praia', exposicao: .42, sombras: .45, realces: .35, contraste: .22, clareza: .3, vib: .35, cores: { azul: [-22, .25, .06], agua: [-6, .35, .06], verde: [14, -.05, .05], laranja: [-3, .1, .1], amarelo: [-8, -.15, .08] }, tomS: [195, .1] },
    { id: 'tarde', nome: 'Sol da tarde', temp: .36, matiz: .1, exposicao: .3, sombras: .4, realces: .45, contraste: .25, clareza: .2, brilho: .22, corBrilho: [1, .78, .48], cores: { verde: [-26, -.1, .05], azul: [-10, -.3, 0], amarelo: [-10, .15, .05] }, tomS: [350, .05], tomL: [40, .22], vib: .2 },
    { id: 'rosa', nome: 'Céu rosa', temp: .1, matiz: .34, exposicao: .22, sombras: .35, realces: .4, contraste: .2, vib: .25, brilho: .18, corBrilho: [1, .72, .82], cores: { azul: [28, .05, .05], agua: [30, -.1, 0], amarelo: [-22, 0, .05], verde: [-10, -.45, 0] }, tomS: [265, .22], tomL: [338, .2] },
    { id: 'verdes', nome: 'Verdes fundos', sombras: .2, realces: .5, contraste: .34, clareza: .5, sat: -.06, cores: { verde: [22, -.12, -.3], amarelo: [30, -.25, -.16], azul: [-10, -.25, -.16], laranja: [-2, .12, .05] }, tomS: [165, .16], tomL: [45, .07], vinheta: .2 },
    { id: 'outono', nome: 'Outono', temp: .16, contraste: .3, clareza: .4, sombras: .25, realces: .4, cores: { verde: [-72, .05, .02], amarelo: [-24, .2, .02], laranja: [-5, .18, 0], azul: [-12, -.4, -.1], agua: [-10, -.45, -.05] }, tomS: [20, .1], tomL: [42, .12], vib: .2 },
    { id: 'comida', nome: 'Comida', temp: .1, exposicao: .5, sombras: .4, realces: .3, contraste: .32, clareza: .45, nitidez: .9, vib: .3, cores: { vermelho: [4, .22, .04], laranja: [0, .25, .06], amarelo: [-4, .2, .08], verde: [8, .2, .08], azul: [0, -.4, 0] } },
  ] },
  { nome: 'Clima', itens: [
    { id: 'cinema', nome: 'Cinema', contraste: .42, realces: .35, clareza: .35, sat: -.08, cores: { laranja: [-2, .15, .06], amarelo: [-14, -.1, 0], verde: [40, -.45, -.1], azul: [-26, .05, -.1] }, tomS: [192, .34], tomL: [32, .24], desbota: .02, vinheta: .24 },
    { id: 'dramatico', nome: 'Dramático', exposicao: -.3, contraste: .48, realces: .6, sombras: .2, clareza: .95, nitidez: .7, sat: -.36, tomS: [215, .12], vinheta: .46 },
    { id: 'terra', nome: 'Tons de terra', exposicao: -.12, contraste: .32, realces: .5, clareza: .3, temp: .14, cores: { verde: [-46, -.5, -.2], amarelo: [-16, -.25, -.06], laranja: [-4, .06, .03], azul: [-20, -.65, -.12], agua: [0, -.6, -.1], vermelho: [8, -.12, 0] }, tomS: [28, .2], tomL: [38, .12], desbota: .05, vinheta: .26 },
    { id: 'noite', nome: 'Noite azul', exposicao: -.5, temp: -.42, contraste: .42, realces: .25, sombras: .12, clareza: .35, sat: -.1, tomS: [220, .38], tomL: [205, .1], brilho: .25, corBrilho: [.7, .85, 1], vinheta: .4 },
    { id: 'neon', nome: 'Neon', exposicao: .05, contraste: .4, sombras: .15, realces: .25, clareza: .5, vib: .45, matiz: .14, temp: -.12, cores: { vermelho: [-22, .2, .05], laranja: [-14, .05, .04], amarelo: [-40, .1, 0], verde: [50, .1, 0], azul: [18, .3, 0], roxo: [14, .3, .05], rosa: [0, .3, .05] }, tomS: [248, .44], tomL: [325, .2], brilho: .24, corBrilho: [1, .5, .95] },
  ] },
  { nome: 'Filme', itens: [
    { id: 'filme-quente', nome: 'Filme quente', temp: .2, exposicao: .2, contraste: .24, realces: .35, sombras: .2, cores: { verde: [-18, -.25, 0], azul: [-24, -.2, 0], laranja: [0, .12, .04], vermelho: [6, .12, 0] }, tomS: [165, .12], tomL: [44, .22], desbota: .07, teto: .97, grao: .3, vinheta: .18, brilho: .12, corBrilho: [1, .7, .45] },
    { id: 'filme-frio', nome: 'Filme frio', temp: -.14, matiz: -.1, exposicao: .12, contraste: .34, realces: .35, sombras: .25, sat: -.16, cores: { verde: [14, -.15, 0], azul: [-16, .05, 0] }, tomS: [182, .24], tomL: [60, .1], desbota: .06, teto: .97, grao: .3 },
    { id: 'anos90', nome: 'Anos 90', exposicao: .45, contraste: .46, clareza: .3, nitidez: .9, vib: .2, matiz: .1, cores: { vermelho: [-4, .2, 0], verde: [6, .1, 0] }, tomS: [205, .22], tomL: [48, .14], desbota: .05, grao: .4, vinheta: .46 },
    { id: 'desbotado', nome: 'Desbotado', exposicao: .3, contraste: .12, sombras: .3, realces: .35, sat: -.3, temp: .08, tomS: [222, .12], tomL: [36, .16], desbota: .12, teto: .96, grao: .22 },
  ] },
  { nome: 'Preto e branco', itens: [
    { id: 'pb-forte', nome: 'P&B forte', pb: [.5, .42, .08], contraste: .5, sombras: .2, realces: .35, clareza: .9, nitidez: .8, preto: .02, grao: .25, vinheta: .28 },
    { id: 'pb-claro', nome: 'P&B claro', pb: [.55, .38, .07], exposicao: .6, sombras: .4, realces: .3, contraste: .32, clareza: .25, branco: .95, brilho: .2 },
    { id: 'sepia', nome: 'Sépia', pb: [.42, .46, .12], contraste: .3, clareza: .3, realces: .2, tomS: [26, .3], tomM: [32, .22], tomL: [42, .24], desbota: .06, teto: .97, grao: .42, vinheta: .36 },
  ] },
];
export const PRESETS = GRUPOS.flatMap((g) => g.itens);
