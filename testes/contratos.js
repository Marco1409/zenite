/* Zênite — testa os pontos de extensão de docs/CONTRATOS.md §5:
   Store.ext, extra nas tentativas, rotas registradas com rota: true e persistência. */
const { page, U, chromium } = require('./lib.js');
const res = [];
const ok = (n, c, i = '') => { res.push(c); console.log(c ? 'PASSOU' : 'FALHOU', '|', n, i ? '| ' + JSON.stringify(i) : ''); };
(async () => {
  const b = await chromium.launch();
  const p = await page(b, { viewport: { width: 1280, height: 800 } });
  await p.goto(U + '#/inicio'); await p.waitForTimeout(2000);
  ok('Store.CONTRATO é 1', await p.evaluate(() => Store.CONTRATO === 1));
  const ext = await p.evaluate(() => { const a = Store.ext('caderno-erros'); a.notas = { x: 'nota' }; Store.save(); return Store.ext('caderno-erros') === a && Store.data.ext['caderno-erros'].notas.x === 'nota'; });
  ok('Store.ext devolve o mesmo objeto e guarda em D.ext', ext);
  ok('Store.ext recusa nome inválido', await p.evaluate(() => { try { Store.ext('Nome Ruim'); return false; } catch (e) { return true; } }));
  const att = await p.evaluate(() => { const q = ZBank.questoes.find(q => !q.lingua && !q.anulada); const s = Store.active(); const r = Store.answer(q, q.resposta, { sid: s.id, extra: { confianca: 'certeza' } }); return r.att.extra; });
  ok('extra vai para a tentativa', att && att.confianca === 'certeza', att);
  const semExtra = await p.evaluate(() => { const q = ZBank.questoes.filter(q => !q.lingua && !q.anulada)[1]; return 'extra' in Store.answer(q, q.resposta, { sid: Store.active().id }).att; });
  ok('sem extra, a tentativa não ganha o campo', !semExtra);
  await p.reload(); await p.waitForTimeout(1500);
  const kept = await p.evaluate(() => ({ nota: Store.ext('caderno-erros').notas.x, conf: Store.data.attempts.some(a => a.extra && a.extra.confianca === 'certeza') }));
  ok('ext e extra sobrevivem ao recarregar', kept.nota === 'nota' && kept.conf, kept);
  await p.evaluate(() => { Pages.teste = { rota: true, title: 'Teste — Zênite', html: () => '<main class="page" id="teste-ok">ok</main>', mount() {} }; location.hash = '#/teste'; });
  await p.waitForTimeout(1200);
  ok('rota registrada com rota: true abre', !!(await p.$('#teste-ok')));
  await p.evaluate(() => { Pages.oculta = { title: 'x', html: () => '<main class="page" id="oculta">x</main>', mount() {} }; location.hash = '#/oculta'; });
  await p.waitForTimeout(1200);
  ok('página sem rota: true não vira rota', !(await p.$('#oculta')));
  const errs = p.errs.filter(e => !/fonts\.g/.test(e));
  ok('sem erros de console', !errs.length, errs);
  await b.close();
  const f = res.filter(x => !x).length;
  console.log(`\n${res.length - f} passaram, ${f} falharam`);
  process.exitCode = f ? 1 : 0;
})();
