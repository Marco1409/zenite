/* Zênite — simulados (C5): provas por ano e filtro, simulado montado (critérios, numeração,
   origem), limite de tempo, entrega, XP, histórico de entregas, excluir. */
const { page, U, chromium } = require('./lib.js');
const res = [];
const ok = (n, c, i = '') => { res.push(!!c); console.log(c ? 'PASSOU' : 'FALHOU', '|', n, i !== '' ? '| ' + JSON.stringify(i) : ''); };
const W = ms => new Promise(r => setTimeout(r, ms));
const txt = (p, s) => p.$eval(s, e => e.innerText.replace(/\s+/g, ' ').trim()).catch(() => null);
const go = async (p, h) => { await p.evaluate(h => { location.hash = h; }, h); await W(1800); };
const clickR = async (p, s) => { await p.$eval(s, e => e.scrollIntoView({ block: 'center' })); await W(900); await p.click(s); };

(async () => {
  const b = await chromium.launch();
  const p = await page(b, { viewport: { width: 1440, height: 900 } });
  await p.goto(U + '#/simulados'); await W(2500);

  /* 1. provas anteriores por ano, com filtro */
  const anos = await p.$$eval('.sim-year', ys => ys.map(y => [y.dataset.year, y.querySelectorAll('.cad-row').length]));
  const esperado = await p.evaluate(() => { const o = {}; ZBank.provas.forEach(e => { o[e.ano] = (o[e.ano] || 0) + 1; }); return Object.entries(o).sort((a, b) => b[0] - a[0]); });
  ok('provas agrupadas por ano, mais novo primeiro', JSON.stringify(anos) === JSON.stringify(esperado), anos);
  await clickR(p, '[data-vfilter] [data-v="UFRGS"]');
  const vis = await p.$$eval('.sim-year .cad-row', rs => rs.filter(r => !r.hidden).map(r => r.dataset.vest));
  ok('filtro UFRGS mostra só a UFRGS', vis.length && vis.every(v => v === 'UFRGS'), vis);
  await p.click('[data-vfilter] [data-v=""]');

  /* 2. critérios do montado */
  const crit = await p.evaluate(() => {
    const qs = ZBank.questoes.filter(q => q.materia === 'Biologia' && !q.lingua).slice(0, 3);
    const s = Store.active();
    Store.answer(qs[0], qs[0].resposta, { sid: s.id }); /* certa */
    Store.answer(qs[1], (qs[1].resposta + 1) % qs[1].alternativas.length, { sid: s.id }); /* errada */
    const pool = c => Z.poolMontado({ vest: 'todos', mats: ['Biologia'], crit: c, n: 10, ritmo: 0 }).map(q => q.id);
    return { todas: pool('todas').length, novas: pool('novas'), erradas: pool('erradas'), ids: qs.map(q => q.id), anul: pool('todas').some(id => Store.byId(id).anulada) };
  });
  ok('"que eu errei" traz só a errada', crit.erradas.length === 1 && crit.erradas[0] === crit.ids[1], crit.erradas);
  ok('"que eu nunca fiz" exclui as respondidas', !crit.novas.includes(crit.ids[0]) && !crit.novas.includes(crit.ids[1]) && crit.novas.length === crit.todas - 2);
  ok('montado não inclui questões anuladas', !crit.anul);
  const eq = await p.evaluate(() => { const qs = Z.sortear(Z.poolMontado({ vest: 'UFRGS', mats: ['Física', 'Química', 'Biologia'], crit: 'todas', n: 12, ritmo: 0 }), 12); const c = {}; qs.forEach(q => { c[q.materia] = (c[q.materia] || 0) + 1; }); return { c, vest: [...new Set(qs.map(q => q.vest))] }; });
  ok('sorteio equilibrado entre matérias e respeita o vestibular', Object.values(eq.c).every(n => n === 4) && eq.vest.join() === 'UFRGS', eq);

  /* 3. montar pela interface: 10 de Biologia, 3 min por questão */
  await go(p, '#/simulados?' + Date.now());
  await clickR(p, '[data-f="mats"] [data-v="Biologia"]');
  await p.click('[data-f="n"] [data-v="10"]');
  await p.click('[data-f="ritmo"] [data-v="180"]');
  const av = await txt(p, '[data-avail]');
  ok('mostra quantas cabem e o tempo', /o simulado terá 10 · 30 min de prova/.test(av), av);
  await p.click('[data-create]'); await W(3200);
  const id = await p.evaluate(() => Store.state.simId);
  const cad = await p.evaluate(() => ({ nums: [...document.querySelectorAll('.cad-q .cad-n')].map(n => n.textContent), orig: document.querySelectorAll('.cad-orig').length, mats: [...new Set(Store.simQs(Store.state.simId).map(q => q.materia))], head: document.querySelector('.cad-head').innerText }));
  ok('montado abre no caderno numerado de 01 a 10', /^m:/.test(id) && cad.nums.join() === '01.,02.,03.,04.,05.,06.,07.,08.,09.,10.', cad.nums);
  ok('cada questão mostra de que prova veio; só Biologia', cad.orig === 10 && cad.mats.join() === 'Biologia', cad);
  ok('relógio conta para trás a partir do limite', /Tempo restante/.test(await txt(p, '.cad-time')) && (await txt(p, '[data-clock]')).startsWith('0:29:'));

  /* 4. limite: passou do tempo mostra o excesso; trocar o limite funciona */
  await p.evaluate(() => { Store.sim(Store.state.simId).time = 1900; });
  await p.selectOption('[data-limit]', '3600'); await W(300);
  ok('trocar o limite para 1h recalcula', /^0:28:[0-2]\d$/.test(await txt(p, '[data-clock]')), await txt(p, '[data-clock]'));
  await p.evaluate(() => { Store.sim(Store.state.simId).time = 3725; });
  await p.selectOption('[data-limit]', '3600'); await p.dispatchEvent('[data-limit]', 'change'); await W(300);
  ok('passado o limite mostra "+" e "Passou do limite"', /Passou do limite/.test(await txt(p, '.cad-time')) && /^\+0:02:[0-2]\d$/.test(await txt(p, '[data-clock]')));

  /* 5. entregar tudo certo: acertos viram tentativas; menos de 20 questões não dá XP de simulado nem de prova */
  const xp0 = await p.evaluate(() => Store.data.xp.length);
  await p.evaluate(() => { const id = Store.state.simId; Store.simQs(id).forEach(q => Store.mark(id, q.id, q.resposta)); });
  await go(p, '#/simulados'); await go(p, '#/caderno'); await W(1500);
  await clickR(p, '[data-hand]'); await W(1500);
  const r1 = await p.evaluate(id => { const m = Store.sim(id); const refs = Store.data.xp.map(x => x.ref); return { right: m.right, total: m.total, estouro: m.estouro, att: Store.data.attempts.filter(a => a.sid && a.sid.startsWith('sim:' + id)).length, simXP: refs.includes('sim:' + id), provaXP: refs.some(r => r === 'prova:' + id) }; }, id);
  ok('entrega: 10 de 10, 10 tentativas, excesso anotado', r1.right === 10 && r1.total === 10 && r1.att === 10 && r1.estouro >= 125 && r1.estouro < 160, r1);
  ok('montado pequeno não rende XP de simulado nem de prova', !r1.simXP && !r1.provaXP, r1);
  ok('resultado mostra o tempo e o limite', /1:02:\d\d de 1h, passou 0:02:\d\d/.test(await txt(p, '.cad-score-s')), await txt(p, '.cad-score-s'));
  const done = await p.evaluate(() => Object.keys(Store.state.examsDone || {}).filter(k => k.startsWith('m:')).length);
  ok('montado não conta como prova concluída', done === 0);

  /* 6. refazer: segunda entrega com 5 marcadas, histórico compara */
  await clickR(p, '[data-redo]'); await W(800);
  await p.evaluate(() => { const id = Store.state.simId; Store.simQs(id).slice(0, 5).forEach(q => Store.mark(id, q.id, q.resposta)); });
  await go(p, '#/simulados'); await go(p, '#/caderno'); await W(1500);
  await clickR(p, '[data-hand]'); await W(300); await p.click('[data-hand]'); await W(1500);
  ok('2ª entrega compara com a anterior', /2ª entrega · -5 em relação à anterior · melhor antes: 10 de 10/.test(await txt(p, '.cad-hist')), await txt(p, '.cad-hist'));

  /* 7. na lista: teus montados, histórico, excluir */
  await go(p, '#/simulados?' + Date.now());
  const row = await p.$eval('.sim-mine .cad-row', e => e.textContent.replace(/\s+/g, ' ').trim()).catch(e => 'ERRO ' + e.message);
  ok('aparece em "Teus simulados montados"', /Biologia/.test(row) && /Histórico \(2\)/.test(row), row);
  await clickR(p, '.sim-mine [data-hist-t]'); await W(600);
  const hist = await p.$$eval('.sim-mine .sim-hist li', l => l.map(x => x.innerText.replace(/\s+/g, ' ')));
  ok('histórico abre com as 2 entregas, a melhor marcada', hist.length === 2 && /10 de 10.*melhor/.test(hist[1]), hist);
  await p.click('.sim-mine [data-del]'); await W(200); await p.click('.sim-mine [data-del]'); await W(2000);
  const after = await p.evaluate(id => ({ row: !!document.querySelector('.sim-mine'), arq: !!(Store.state.sims[id] && Store.state.sims[id].arquivado), att: Store.data.attempts.filter(a => a.sid && a.sid.startsWith('sim:' + id)).length }), id);
  ok('excluir tira da lista e mantém as tentativas', !after.row && after.arq && after.att === 15, after);

  /* 8. montado de 20 com metade respondida rende XP de simulado (uma vez) */
  const x20 = await p.evaluate(() => {
    const qs = Z.sortear(Z.poolMontado({ vest: 'PUCRS', mats: [], crit: 'todas', n: 20, ritmo: 0 }), 20);
    const id = Store.createSim({ titulo: 't', qids: qs.map(q => q.id) });
    qs.slice(0, 10).forEach(q => Store.mark(id, q.id, q.resposta));
    Store.finishSim(id); Store.resetSim(id); qs.slice(0, 10).forEach(q => Store.mark(id, q.id, q.resposta)); Store.finishSim(id);
    return Store.data.xp.filter(x => x.ref === 'sim:' + id).length;
  });
  ok('montado com 20 rende XP de simulado uma vez só', x20 === 1, x20);

  /* 9. prova: limite e histórico também */
  await p.evaluate(() => Store.setSim(ZBank.provas[0].id));
  await go(p, '#/caderno'); await W(1500);
  const lims = await p.$$eval('[data-limit] option', o => o.map(x => x.textContent));
  ok('prova oferece limites de tempo', lims[0] === 'Sem limite' && lims.includes('4h30'), lims);

  const errs = p.errs.filter(e => !/fonts\.g/.test(e));
  ok('sem erros de console', !errs.length, errs);
  await b.close();
  const f = res.filter(x => !x).length;
  console.log(`\n${res.length - f} passaram, ${f} falharam`);
  process.exitCode = f ? 1 : 0;
})();
