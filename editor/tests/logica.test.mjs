// node --test editor/tests/*.test.mjs   (sem dependências)
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync, readdirSync } from 'node:fs';
import { matriz, inversa, aplica, tamanhoSaida, escalaNivel, arrastaCorte, encaixa } from '../js/geo.js';
import { entende } from '../js/frases.js'; import { regioes, comContexto, normaliza, afiaBordas, correcao } from '../js/imagem.js';
import { montaPedido, achaImagem, explicaErro } from '../js/gemini.js'; import { LOOKS, receitaPadrao, precisaProfundidade } from '../js/looks.js'; import { quadro, MOVIMENTOS } from '../js/animar.js';
const perto = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`), geo = (o) => ({ ...receitaPadrao().geo, ...o });

test('sem corte, a matriz é a identidade', () => { const [u, v] = aplica(matriz(400, 300, geo()), .25, .7); perto(u, .25); perto(v, .7); });
test('girar 90° leva o canto superior esquerdo ao canto inferior esquerdo da foto', () => { const m = matriz(400, 300, geo({ rot: 1 })); const [u, v] = aplica(m, 0, 0); perto(u, 0); perto(v, 1); assert.deepEqual(tamanhoSaida(400, 300, geo({ rot: 1 })), [300, 400]); });
test('quatro giros voltam ao início e espelhar inverte só o eixo x', () => { const [u, v] = aplica(matriz(400, 300, geo({ rot: 4 })), .2, .6); perto(u, .2); perto(v, .6); const [a, b] = aplica(matriz(400, 300, geo({ flip: true })), .2, .6); perto(a, .8); perto(b, .6); });
test('nivelar nunca mostra área fora da foto', () => { for (const [w, h] of [[400, 300], [300, 900], [1000, 200]]) for (let ang = -20; ang <= 20; ang += 5) for (let rot = 0; rot < 4; rot++) { const m = matriz(w, h, geo({ ang, rot })); for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1]]) for (const c of aplica(m, u, v)) assert.ok(c > -1e-9 && c < 1 + 1e-9, `${w}x${h} ${ang}° rot${rot}: ${c}`); } perto(escalaNivel(400, 300, 0), 1); });
test('a inversa desfaz a matriz', () => { const m = matriz(1600, 900, geo({ rot: 1, flip: true, ang: 7, x: .1, y: .2, w: .5, h: .6 })), [a, b] = aplica(m, .3, .9), [u, v] = aplica(inversa(m), a, b); perto(u, .3); perto(v, .9); });
test('recorte respeita limites e proporção em todas as alças', () => { const c = { x: .2, y: .2, w: .4, h: .4 }; for (const al of ['m', 'n', 's', 'l', 'o', 'no', 'nl', 'so', 'sl']) for (const d of [-2, -.1, .1, 2]) for (const p of [null, 1, .5]) { const r = arrastaCorte(c, al, d, d, p); assert.ok(r.x >= -1e-9 && r.y >= -1e-9 && r.x + r.w <= 1 + 1e-9 && r.y + r.h <= 1 + 1e-9 && r.w > 0 && r.h > 0, `${al} ${d} ${p} ${JSON.stringify(r)}`); if (p && al !== 'm') perto(r.w / r.h, p, 1e-6); } const e = encaixa(2); perto(e.w, 1); perto(e.h, .5); perto(encaixa(.5).h, 1); });

test('entende pedidos de ajuste com intensidade e sentido', () => {
  const a = entende('um pouco mais quente, muito contraste e menos saturação').ajustes; assert.equal(a.temp, 16); assert.equal(a.contraste, 51); assert.equal(a.saturacao, -28);
  assert.ok(entende('clarear as sombras').ajustes.sombras > 0); assert.ok(entende('sombras mais escuras').ajustes.sombras < 0); assert.ok(entende('recuperar o céu estourado').ajustes.realces < 0); assert.ok(entende('mais escuro').ajustes.exposicao < 0);
});
test('entende fundo, look, luz e correção', () => {
  assert.equal(entende('desfocar o fundo').fundo.modo, 'desfoque'); assert.equal(entende('fundo branco').fundo.corA, '#ffffff'); assert.equal(entende('remover o fundo').fundo.modo, 'transparente'); assert.equal(entende('fundo preto e branco').fundo.modo, 'pb');
  assert.equal(entende('cara de câmera digital').look, 'digicam'); assert.equal(entende('preto e branco').look, 'pb'); assert.ok(entende('luz vindo da esquerda').luz.x < .5); assert.equal(entende('corrigir a luz').corrigir, true);
});
test('pedido de remoção leva ao pincel e o resto é devolvido como não entendido', () => { assert.equal(entende('tirar a pessoa do fundo').pincel, true); assert.equal(entende('apagar o poste').pincel, true); const r = entende('xablau total'); assert.equal(r.feito.length, 0); assert.deepEqual(r.naoEntendi, ['xablau total']); });

test('separa regiões e dá contexto dentro da foto', () => { const w = 20, m = new Uint8Array(400); for (const i of [21, 22, 41, 42]) m[i] = 1; for (let y = 10; y < 15; y++) for (let x = 10; x < 15; x++) m[y * w + x] = 1; const r = regioes(m, w, 20, 2); assert.equal(r.length, 2); assert.equal(r[0].n, 25); assert.deepEqual([r[1].x0, r[1].y0, r[1].x1, r[1].y1], [1, 1, 2, 2]); const b = comContexto(r[1], 20, 20); assert.ok(b.x >= 0 && b.y >= 0 && b.x + b.w <= 20 && b.y + b.h <= 20); });
test('profundidade: normaliza, mantém relevo suave e marca silhuetas', () => { const w = 24, h = 8, d = new Float32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) d[y * w + x] = x < 11 ? .1 : x === 11 ? .45 : .9 + (x - 12) * .002; const r = afiaBordas({ data: d, w, h }); assert.ok(r.borda[4 * w + 11] === 1 && r.borda[4 * w + 2] === 0 && r.borda[4 * w + 20] === 0); perto(r.data[4 * w + 20], d[4 * w + 20], 1e-6); const n = normaliza([5, 1, 3]); assert.equal(Math.min(...n), 0); assert.equal(Math.max(...n), 1); });
test('correção clareia foto escura, segura foto clara e fica nos limites', () => { const e = correcao({ p5: .01, p50: .12, p95: .5, sujeito: null, cinza: [.5, .45, .35] }), c = correcao({ p5: .5, p50: .85, p95: .99, sujeito: null, cinza: null }); assert.ok(e.exposicao > 20 && e.sombras > 0 && e.temp < 0); assert.ok(c.exposicao < 0 && c.realces < 0 && c.sombras === 0); for (const v of [...Object.values(e), ...Object.values(c)]) assert.ok(Math.abs(v) <= 100); });

test('pedido ao Gemini segue a edição por máscara e a resposta é lida nos dois formatos', () => {
  const p = montaPedido('AA', 'BB', 'um vaso'); assert.equal(p.model, 'gemini-nano-banana-3'); assert.deepEqual(p.input.map((i) => i.annotations?.[0].reference_type), ['base_image', 'mask', undefined]); assert.equal(p.input[1].mime_type, 'image/png'); assert.match(p.input[2].text, /um vaso/);
  const c = [{ type: 'text', text: 'oi' }, { type: 'image', data: 'ZZ' }]; assert.equal(achaImagem({ steps: [{ type: 'thought', content: [{ type: 'image', data: 'NO' }] }, { type: 'model_output', content: c }] }).img.data, 'ZZ'); assert.equal(achaImagem({ outputs: c }).img.data, 'ZZ'); assert.equal(achaImagem({}).img, null); assert.match(explicaErro(429), /Limite/); assert.match(explicaErro(400, 'API key not valid'), /chave/);
});
test('looks: ids únicos, e só os que têm luz pedem profundidade', () => { assert.equal(new Set(LOOKS.map((l) => l.id)).size, LOOKS.length); const r = receitaPadrao(); assert.equal(precisaProfundidade(r), false); r.look = 'flash'; assert.equal(precisaProfundidade(r), true); r.forca = 0; assert.equal(precisaProfundidade(r), false); r.look = 'filme'; r.forca = 80; assert.equal(precisaProfundidade(r), false); });
test('animações começam e terminam no mesmo ponto', () => { for (const { id } of MOVIMENTOS) { const a = quadro(id, 0, 100), b = quadro(id, 1, 100); perto(a.des[0], b.des[0], 1e-9); perto(a.des[1], b.des[1], 1e-9); perto(a.zoom, b.zoom); perto(a.zprof, b.zprof); } });
test('o service worker lista todos os módulos', () => { const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8'); for (const f of readdirSync(new URL('../js/', import.meta.url))) assert.ok(sw.includes(`'${f.replace('.js', '')}'`), f); });
test('modelos: ids e categorias válidos, look existente, textos e cores bem formados', async () => {
  const { MODELOS, CATEGORIAS, alturaModelo, modeloPorId } = await import('../js/modelos.js'), cats = new Set(CATEGORIAS.map((c) => c[0])), looks = new Set(LOOKS.map((l) => l.id)), hex = (c) => /^#[0-9a-f]{6}$/.test(c);
  assert.equal(new Set(MODELOS.map((m) => m.id)).size, MODELOS.length); assert.ok(MODELOS.length >= 20);
  for (const m of MODELOS) {
    assert.ok(cats.has(m.cat), m.id); assert.ok(m.prop > .5 && m.prop <= 1.6, m.id); assert.equal(typeof m.d, 'function'); if (m.look) assert.ok(looks.has(m.look), `${m.id}: ${m.look}`); assert.ok(!m.ia || ['pessoa', 'objeto'].includes(m.ia), m.id);
    for (const [rotulo, valor] of Object.values(m.textos || {})) assert.ok(rotulo && valor && valor.length <= 90, m.id); for (const c of m.cores || []) assert.ok(c.flat().every(hex), m.id);
    assert.ok(alturaModelo(m, 1080) <= 1920, m.id); assert.equal(modeloPorId(m.id), m);
  }
  for (const [c] of CATEGORIAS) assert.ok(c === 'todos' || MODELOS.some((m) => m.cat === c), c);
});
test('receita nova não tem modelo; o service worker guarda as fontes dos modelos', () => { assert.equal(receitaPadrao().modelo, null); const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8'); for (const f of readdirSync(new URL('../fontes/', import.meta.url))) if (f.endsWith('.woff2')) assert.ok(sw.includes(`'${f.replace('.woff2', '')}'`), f); });
const base = { media: .48, p1: .02, p5: .06, p50: .47, p95: .92, p99: .97, sujeito: null, fundo: null, neutro: [1, 1, 1], estouro: 0 };
test('prontos: a correção automática mexe pouco em foto boa e muito em foto escura', async () => {
  const { diagnostico, calcula } = await import('../js/prontos.js'), boa = calcula('auto', diagnostico(base)).aj, escura = calcula('auto', diagnostico({ ...base, media: .12, p50: .08, p95: .3, p99: .36 })).aj;
  assert.ok(Math.abs(boa.exposicao) < 8 && Math.abs(boa.brancos) < 8 && Math.abs(boa.pretos) < 8, JSON.stringify(boa)); assert.ok(escura.exposicao > 40 && escura.brancos > 60, JSON.stringify(escura));
});
test('prontos: reconhece cada problema e sugere quem resolve primeiro', async () => {
  const { diagnostico, sugestoes, frase } = await import('../js/prontos.js'), v = (o) => diagnostico({ ...base, ...o });
  assert.deepEqual(v({}).problemas, []); assert.match(frase(v({})), /boa/);
  const c = v({ sujeito: .18, fundo: .85, media: .45 }); assert.ok(c.problemas.includes('contraluz')); assert.deepEqual(sugestoes(c).slice(0, 2), ['auto', 'contraluz']); assert.ok(c.auto.sujeito > 20);
  assert.ok(v({ media: .8, estouro: .3 }).problemas.includes('clara')); assert.ok(v({ p5: .4, p95: .7 }).problemas.includes('apagada')); assert.ok(v({ neutro: [.8, 1, 2.2] }).problemas.includes('amarelada')); assert.ok(v({ media: .15, p50: .12, p95: .5, p99: .6 }).problemas.includes('escura'));
  // Pele escura bem exposta não é "contra a luz" nem recebe clareamento.
  const e = v({ sujeito: .3, fundo: .42 }); assert.deepEqual(e.problemas, []); assert.equal(e.auto.sujeito, 0);
});
test('prontos: todos válidos, dentro dos limites, e força zero devolve a foto original', async () => {
  const { PRONTOS, GRUPOS, diagnostico, calcula } = await import('../js/prontos.js'), { ajustesPadrao } = await import('../js/looks.js'), d = diagnostico({ ...base, media: .2, p50: .15, sujeito: .1, fundo: .6 }), chaves = Object.keys(ajustesPadrao()).sort();
  assert.equal(new Set(PRONTOS.map((p) => p.id)).size, PRONTOS.length); for (const [g] of GRUPOS) assert.ok(g === 'foto' || PRONTOS.some((p) => p.grupo === g), g);
  for (const p of PRONTOS) { for (const c of Object.keys(p.f(d).aj || {})) assert.ok(chaves.includes(c), `${p.id}: ${c}`); const r = calcula(p.id, d, 150); assert.deepEqual(Object.keys(r.aj).sort(), chaves); for (const x of Object.values(r.aj)) assert.ok(x >= -100 && x <= 100 && Number.isInteger(x)); const z = calcula(p.id, d, 0); assert.ok(Object.values(z.aj).every((x) => x === 0)); assert.equal(z.luz, null); assert.equal(z.forca, 0); }
});
