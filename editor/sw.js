// Deixa o editor abrir sem internet. Os modelos de IA têm cache próprio (ver js/ia-worker.js).
// Troque a versão ao publicar mudanças.
const V = 'clarao-app-v3';
const ARQ = ['./', 'index.html', 'estilo.css', 'icone.svg', 'icone-192.png', 'manifest.webmanifest', 'vendor/ort.wasm.bundle.min.mjs', 'exemplos/filosofo.jpg', 'exemplos/filosofo-prof.png', 'exemplos/filosofo-recorte.png',
  ...['anton', 'archivo', 'bodoni-500i', 'bodoni-800', 'caveat', 'space-mono'].map((f) => `fontes/${f}.woff2`),
  ...['app', 'animar', 'camera', 'cliques', 'config', 'frases', 'gemini', 'geo', 'ia', 'ia-worker', 'imagem', 'looks', 'modelos', 'prontos', 'render', 'saida', 'sessao', 'shaders', 'ui'].map((m) => `js/${m}.js`)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(ARQ)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('clarao-app-') && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
// Rede primeiro (sempre a versão nova), cache se estiver sem internet. Só para arquivos do próprio editor.
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(V).then((k) => k.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
