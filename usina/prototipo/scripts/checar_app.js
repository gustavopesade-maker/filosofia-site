// node scripts/checar_app.js usina-app/index.html <largura> <pasta_prints> [Tela ...]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [, , arq, larg, pasta, ...so] = process.argv;
const W = parseInt(larg, 10);
const corpo = fs.readFileSync(arq, 'utf8');
const pagina = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><style>:root{color-scheme:light;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0;font:14px system-ui}img{max-width:100%}[hidden]{display:none!important}</style></head><body>${corpo}</body></html>`;
const tmp = path.join(path.dirname(arq), '_preview.html');
fs.writeFileSync(tmp, pagina);
const telas = so.length ? so : fs.readFileSync(path.join(__dirname, '..', 'telas.txt'), 'utf8').trim().split('\n').map(l => l.split('|')[0]);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: 860 }, deviceScaleFactor: 1 });
  const erros = [];
  p.on('pageerror', e => erros.push(String(e)));
  p.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
  await p.goto('file://' + path.resolve(tmp));
  await p.waitForTimeout(400);
  fs.mkdirSync(pasta, { recursive: true });
  for (const t of telas) {
    await p.evaluate(n => { location.hash = n; }, t);
    await p.waitForTimeout(120);
    const r = await p.evaluate((W) => {
      const doc = document.documentElement;
      const fora = [];
      const rolaveis = el => { for (let x = el.parentElement; x; x = x.parentElement) { const o = getComputedStyle(x).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') return true; } return false; };
      document.querySelectorAll('section.scr:not([hidden]) *, .top *').forEach(el => {
        const rc = el.getBoundingClientRect();
        if (rc.width && (rc.right > W + 1 || rc.left < -1) && !rolaveis(el)) {
          fora.push((el.className && el.className.baseVal === undefined ? el.className : el.tagName) + ' r=' + Math.round(rc.right) + ' w=' + Math.round(rc.width) + ' :: ' + (el.textContent || '').trim().slice(0, 40));
        }
      });
      return { sw: doc.scrollWidth, h: doc.scrollHeight, fora: fora.slice(0, 8), n: fora.length, titulo: document.title };
    }, W);
    console.log(`${t}: largura=${r.sw}${r.sw > W ? ' (ROLA DE LADO)' : ''} altura=${r.h} fora=${r.n}  [${r.titulo}]`);
    r.fora.forEach(f => console.log('    ' + f));
    if (pasta !== '-') await p.screenshot({ path: path.join(pasta, `${t}.png`), fullPage: true });
  }
  if (erros.length) console.log('ERROS:', erros);
  await b.close();
})();
