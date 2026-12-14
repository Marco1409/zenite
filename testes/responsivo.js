/* Zênite — sem rolagem horizontal em iPhone, iPad e desktop, em todas as páginas. */
const { page, U, D, chromium, devices } = require('./lib.js');
let falhas = 0;
(async () => {
  const b = await chromium.launch();
  for (const [name, opts] of [['iphone', devices['iPhone 13']], ['ipad', devices['iPad (gen 7)']], ['desk', { viewport: { width: 1440, height: 900 } }]]) {
    const p = await page(b, opts);
    await p.goto(U + '#/inicio'); await p.waitForTimeout(2500);
    /* some data so every block has content */
    await p.evaluate(() => { const qs = window.ZBank.questoes.filter(q => !q.lingua || q.lingua === 'es').slice(0, 30); const s = Store.active(); qs.forEach((q, i) => Store.answer(q, i % 3 ? q.resposta : (q.resposta + 1) % q.alternativas.length, { sid: s.id })); });
    for (const r of ['inicio', 'questoes', 'provas', 'simulados', 'desempenho', 'revisao', 'perfil', 'conta', 'aprovacao']) {
      await p.evaluate(h => location.hash = h, '#/' + r); await p.waitForTimeout(1200);
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
      await p.waitForTimeout(800);
      const o = await p.evaluate(() => {
        const W = document.documentElement.clientWidth, bad = [];
        document.querySelectorAll('.page *').forEach(el => { const r = el.getBoundingClientRect(); if (r.width && (r.right > W + 1 || r.left < -1) && !el.closest('.tear-host,.kid,.l-kid,canvas,.pager,.chips,.cad-sheets') && getComputedStyle(el).position !== 'fixed') bad.push(el.className + ' ' + Math.round(r.left) + '-' + Math.round(r.right)); });
        return { sw: document.documentElement.scrollWidth, W, bad: bad.slice(0, 6) };
      });
      if (o.sw > o.W) falhas++;
      console.log(name, r, o.sw > o.W ? 'OVERFLOW ' + o.sw + '>' + o.W : 'ok', o.bad.length ? o.bad : '');
      if (['questoes', 'desempenho', 'revisao', 'inicio'].includes(r)) await p.screenshot({ path: D + `r-${name}-${r}.png`, fullPage: name !== 'desk' });
    }
    const errs = p.errs.filter(e => !/fonts\.g/.test(e)); falhas += errs.length;
    console.log(name, 'erros de console', errs);
  }
  await b.close();
  console.log(falhas ? `\n${falhas} problema(s)` : '\nsem rolagem horizontal nem erros');
  process.exitCode = falhas ? 1 : 0;
})();
