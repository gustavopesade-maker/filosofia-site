// Uso: node prints.js <pasta_project> <pasta_saida> <escala> [arquivo1 arquivo2 ...]
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const [proj0, out0, escala, ...lista] = process.argv.slice(2);
const proj = path.resolve(proj0), out = path.resolve(out0);

function limpar(html) {
  return html
    .replace(/<script src="\.\/support\.js"><\/script>/, '')
    .replace(/<script type="text\/x-dc"[\s\S]*?<\/script>/, '')
    .replace(/<\/?x-dc>/g, '')
    .replace(/<\/?helmet>/g, '');
}

(async () => {
  const arquivos = lista.length ? lista : fs.readdirSync(proj).filter(f => f.endsWith('.dc.html'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: Number(escala) || 1 });
  for (const f of arquivos) {
    const html = limpar(fs.readFileSync(path.join(proj, f), 'utf8'));
    const tmp = path.join(out, f.replace('.dc.html', '.tmp.html'));
    fs.writeFileSync(tmp, html);
    await page.goto('file://' + tmp, { waitUntil: 'networkidle' }).catch(() => {});
    await page.waitForTimeout(400);
    const dims = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, w: document.documentElement.scrollWidth }));
    await page.screenshot({ path: path.join(out, f.replace('.dc.html', '.png')), fullPage: true });
    console.log(f, JSON.stringify(dims));
    fs.unlinkSync(tmp);
  }
  await browser.close();
})();
