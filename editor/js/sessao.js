// Guarda a edição em andamento no próprio navegador (IndexedDB), para não perder nada ao recarregar.
let bd; const abre = () => (bd ||= new Promise((ok, no) => { const r = indexedDB.open('clarao', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
const loja = async (modo) => (await abre()).transaction('s', modo).objectStore('s'), prom = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
let t, ultima = null;
export function grava(E) {
  if (E.exemplo !== null) return; clearTimeout(t);
  t = setTimeout(async () => {
    try {
      const r = structuredClone({ ...E.r, fundo: { ...E.r.fundo, img: null, modo: E.r.fundo.modo === 'imagem' ? 'nenhum' : E.r.fundo.modo } }), base = E.base;
      if (base !== ultima) { const b = await new Promise((ok) => base.toBlob(ok, 'image/jpeg', .96)); if (!b || E.base !== base) return; await prom((await loja('readwrite')).put(b, 'foto')); ultima = base; }
      await prom((await loja('readwrite')).put(r, 'receita'));
    } catch { /* modo privado ou sem espaço: segue sem salvar */ }
  }, 1200);
}
export async function le() {
  try {
    const foto = await prom((await loja('readonly')).get('foto')), r = await prom((await loja('readonly')).get('receita')); if (!foto || !r) return null;
    const b = await createImageBitmap(foto), c = document.createElement('canvas'); c.width = b.width; c.height = b.height; c.getContext('2d').drawImage(b, 0, 0); ultima = c; return { base: c, r };
  } catch { return null; }
}
