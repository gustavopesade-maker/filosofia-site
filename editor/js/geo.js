// Geometria: recorte, giro de 90°, espelho e nivelamento como uma única matriz
// que leva uv da saída para uv da foto original.
export function tamanhoOrientado(w, h, rot) { return rot % 2 ? [h, w] : [w, h]; }

// Quanto encolher o quadro para o giro fino não mostrar cantos vazios.
export function escalaNivel(W, H, graus) {
  const a = (graus * Math.PI) / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a));
  return Math.min(W / (W * c + H * s), H / (W * s + H * c));
}

export function matriz(w, h, geo, quadroInteiro = false) {
  const [W, H] = tamanhoOrientado(w, h, geo.rot);
  const { x, y, w: cw, h: ch } = quadroInteiro ? { x: 0, y: 0, w: 1, h: 1 } : geo;
  const s = escalaNivel(W, H, geo.ang), a = (geo.ang * Math.PI) / 180, co = Math.cos(a), se = Math.sin(a);
  // uv -> posição em px relativa ao centro do quadro nivelado: p = A*uv + b
  const ax = cw * W * s, ay = ch * H * s, bx = (x - .5) * W * s, by = (y - .5) * H * s;
  // gira e normaliza para a foto orientada (0..1)
  let m = [
    [(co * ax) / W, (-se * ay) / W, (co * bx - se * by) / W + .5],
    [(se * ax) / H, (co * ay) / H, (se * bx + co * by) / H + .5],
  ];
  if (geo.flip) m[0] = [-m[0][0], -m[0][1], 1 - m[0][2]];
  // desfaz os giros de 90° (sentido horário): (u,v) -> (v, 1-u)
  for (let i = 0; i < geo.rot % 4; i++) m = [m[1], [-m[0][0], -m[0][1], 1 - m[0][2]]];
  return m;
}
export const paraGL = (m) => [m[0][0], m[1][0], 0, m[0][1], m[1][1], 0, m[0][2], m[1][2], 1];
export const aplica = (m, u, v) => [m[0][0] * u + m[0][1] * v + m[0][2], m[1][0] * u + m[1][1] * v + m[1][2]];
export function inversa(m) {
  const [[a, b, c], [d, e, f]] = m, D = a * e - b * d;
  return [[e / D, -b / D, (b * f - c * e) / D], [-d / D, a / D, (c * d - a * f) / D]];
}
// Tamanho em px da saída recortada, limitado ao lado máximo.
export function tamanhoSaida(w, h, geo, max = Infinity, quadroInteiro = false) {
  const [W, H] = tamanhoOrientado(w, h, geo.rot), s = escalaNivel(W, H, geo.ang);
  let ow = W * s * (quadroInteiro ? 1 : geo.w), oh = H * s * (quadroInteiro ? 1 : geo.h);
  const k = Math.min(1, max / Math.max(ow, oh));
  return [Math.max(1, Math.round(ow * k)), Math.max(1, Math.round(oh * k))];
}

// Arrasta uma alça do recorte. alca: 'm' (mover) ou combinação de n/s/l/o. prop = largura/altura em uv, ou null.
export function arrastaCorte(c, alca, du, dv, prop, min = .06) {
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  if (alca === 'm') return { x: lim(c.x + du, 0, 1 - c.w), y: lim(c.y + dv, 0, 1 - c.h), w: c.w, h: c.h };
  let x0 = c.x, y0 = c.y, x1 = c.x + c.w, y1 = c.y + c.h;
  if (alca.includes('o')) x0 = lim(x0 + du, 0, x1 - min); if (alca.includes('l')) x1 = lim(x1 + du, x0 + min, 1);
  if (alca.includes('n')) y0 = lim(y0 + dv, 0, y1 - min); if (alca.includes('s')) y1 = lim(y1 + dv, y0 + min, 1);
  if (prop) {
    // Ancora no lado oposto à alça e cabe no quadro mantendo a proporção.
    const maxW = alca.includes('o') ? x1 : 1 - x0, maxH = alca.includes('n') ? y1 : 1 - y0;
    let w = /[lo]/.test(alca) ? x1 - x0 : (y1 - y0) * prop; w = Math.min(w, maxW, maxH * prop); const h = w / prop;
    if (alca.includes('o')) x0 = x1 - w; else x1 = x0 + w; if (alca.includes('n')) y0 = y1 - h; else y1 = y0 + h;
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}
export function encaixa(prop) { const w = Math.min(1, prop), h = w / prop; return h > 1 ? { x: (1 - prop) / 2, y: 0, w: prop, h: 1 } : { x: (1 - w) / 2, y: (1 - h) / 2, w, h }; }
