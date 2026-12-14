/* Zênite — troca de página rápida (antes de a anterior terminar de carregar) não pode dar erro:
   tarefas assíncronas de uma página não podem mexer na página seguinte. Testa todos os pares. */
const { page, U, chromium } = require('./lib.js');
const R = ['inicio', 'questoes', 'provas', 'simulados', 'caderno', 'desempenho', 'revisao', 'perfil'];
(async () => {
  const b = await chromium.launch();
  const p = await page(b, { viewport: { width: 1280, height: 800 } });
  await p.goto(U + '#/inicio'); await p.waitForTimeout(2000);
  const falhas = [];
  for (const a of R) for (const c of R) {
    if (a === c) continue;
    p.errs.length = 0;
    for (const h of [a, c, a]) await p.evaluate(h => { location.hash = '#/' + h; }, h);
    await p.waitForTimeout(700);
    const e = p.errs.filter(x => !/fonts\.g/.test(x));
    if (e.length) falhas.push(`${a}→${c}→${a}: ${e[0]}`);
  }
  await p.waitForTimeout(2000);
  const tarde = p.errs.filter(x => !/fonts\.g/.test(x));
  if (tarde.length) falhas.push('depois: ' + tarde[0]);
  await b.close();
  console.log(falhas.length ? falhas.join('\n') + `\n\nNAVEGAÇÃO: ${falhas.length} erro(s)` : `${R.length * (R.length - 1)} sequências rápidas sem erro`);
  process.exitCode = falhas.length ? 1 : 0;
})();
