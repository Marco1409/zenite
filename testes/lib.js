/* Zênite — utilitários dos testes de navegador.
   Serve a pasta app/ num endereço falso (http://zenite.test) pelo próprio Playwright:
   não precisa subir servidor para testar. */
const { chromium, devices } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', 'app');
const SAIDA = path.join(__dirname, 'saida');
fs.mkdirSync(SAIDA, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.pdf': 'application/pdf' };
async function page(b, opts) {
  const ctx = await b.newContext(opts);
  await ctx.route('http://zenite.test/**', r => {
    const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: 'nf' });
    r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
  });
  const p = await ctx.newPage();
  p.errs = [];
  p.on('pageerror', e => p.errs.push('PE ' + e.message));
  p.on('console', m => { if (m.type() === 'error') p.errs.push('CE ' + m.text()); });
  return p;
}
const U = 'http://zenite.test/index.html';
module.exports = { page, U, D: SAIDA + '/', SAIDA, ROOT, chromium, devices };
