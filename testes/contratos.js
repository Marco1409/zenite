/* Zênite — testa os pontos de extensão de docs/CONTRATOS.md §5:
   Store.ext, extra nas tentativas, rotas registradas com rota: true e persistência. */
const { page, U, chromium } = require('./lib.js');
const res = [];
const go = async (p, h) => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(1200); };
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
  /* gabarito corrigido: uma tentativa feita com o gabarito antigo passa a valer pelo atual.
     A tentativa "antiga" é escrita antes da Store carregar, no próximo carregamento. */
  const rg = await p.evaluate(() => { const q = ZBank.questoes.find(q => q.id === 'ufrgs-2027-d2-14'); return Store.answer(q, 0, { sid: Store.active().id }).att.id; }); /* A: errada pelo oficial (C) */
  await p.context().addInitScript(id => {
    if (sessionStorage.getItem('regrade-feito')) return;
    sessionStorage.setItem('regrade-feito', '1');
    const d = JSON.parse(localStorage.getItem('zenite:v3:local'));
    const a = d.attempts.find(x => x.id === id); a.gab = 0; a.ok = true; delete d.srs['ufrgs-2027-d2-14'];
    localStorage.setItem('zenite:v3:local', JSON.stringify(d));
  }, rg);
  await p.reload(); await p.waitForTimeout(1500);
  const depois = await p.evaluate(id => { const a = Store.data.attempts.find(x => x.id === id); return { ok: a.ok, gab: a.gab, antes: a.regrade && a.regrade.ok, srs: Store.data.srs['ufrgs-2027-d2-14'] }; }, rg);
  ok('tentativa com gabarito antigo é recorrigida pelo atual', depois.ok === false && depois.gab === 2 && depois.antes === true && depois.srs && depois.srs.box === 0, depois);
  /* questão retirada do banco (Alemão): sessões, salvas e revisão deixam de apontar para ela; a tentativa fica */
  await p.context().addInitScript(() => {
    if (sessionStorage.getItem('poda-feita')) return;
    sessionStorage.setItem('poda-feita', '1');
    const d = JSON.parse(localStorage.getItem('zenite:v3:local'));
    const s = Object.values(d.sessions)[0];
    s.qids = (s.qids || []).concat('ufrgs-2027-d2-16'); s.curId = 'ufrgs-2027-d2-16';
    d.saved['ufrgs-2027-d2-16'] = 1; d.srs['ufrgs-2027-d2-16'] = { box: 0, due: '2026-12-14', erros: 1 };
    d.attempts.push(Object.assign({}, d.attempts[0], { id: 'a-alemao', qid: 'ufrgs-2027-d2-16', mat: 'Alemão' }));
    localStorage.setItem('zenite:v3:local', JSON.stringify(d));
  });
  await p.reload(); await p.waitForTimeout(1500);
  const poda = await p.evaluate(() => { const D = Store.data, q = 'ufrgs-2027-d2-16'; return { sess: Object.values(D.sessions).some(s => (s.qids || []).includes(q) || s.curId === q), saved: q in D.saved, srs: q in D.srs, att: D.attempts.some(a => a.id === 'a-alemao') }; });
  ok('questão retirada sai das sessões, salvas e revisão; a tentativa fica', !poda.sess && !poda.saved && !poda.srs && poda.att, poda);
  await go(p, '#/questoes'); await go(p, '#/revisao'); await go(p, '#/desempenho');
  await p.evaluate(() => Store.setSim('ufrgs-2027-d2'));
  await p.evaluate(() => { location.hash = '#/caderno'; }); await p.waitForTimeout(1800);
  const cab = await p.$eval('.cad-head-r', e => e.textContent).catch(() => '');
  ok('caderno da UFRGS 2º dia mostra gabarito oficial parcial', /gabarito oficial em 38 de 60/.test(cab), cab);
  const pend = await p.$eval('.cad-pend', e => e.textContent).catch(() => '');
  const nums = await p.$$eval('.cad-q .cad-n', l => l.map(x => x.textContent));
  ok('caderno de Inglês contínuo, sem reaproveitar IDs de Alemão', !pend && nums[14] === '15.' && nums[15] === '16.' && nums[30] === '31.' && nums.length === 60 && await p.locator('.cad-q a[href*="Prova_Ingles"]').count() === 15, nums.length);
  const errs = p.errs.filter(e => !/fonts\.g/.test(e));
  ok('sem erros de console', !errs.length, errs);
  await b.close();
  const f = res.filter(x => !x).length;
  console.log(`\n${res.length - f} passaram, ${f} falharam`);
  process.exitCode = f ? 1 : 0;
})();
