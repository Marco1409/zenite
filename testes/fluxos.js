/* Zênite — testes de fluxo (novo usuário, sessões, provas, simulados, revisão, migração, abas, inatividade).
   Rodar: npm test (na pasta testes/) ou node fluxos.js */
const { page, U, D, chromium, devices } = require('./lib.js');
const results = [];
const ok = (name, cond, info = '') => { results.push([cond ? 'PASSOU' : 'FALHOU', name, info]); console.log(cond ? 'PASSOU' : 'FALHOU', '|', name, '|', typeof info === 'string' ? info : JSON.stringify(info)); };
const W = ms => new Promise(r => setTimeout(r, ms));
const cur = p => p.evaluate(() => { const s = Store.active(); const q = Store.byId(s.curId); return { sid: s.id, kind: s.kind, key: s.key, id: q.id, n: q.n, r: q.resposta, len: q.alternativas.length, cont: q.conteudo, mat: q.materia, anul: !!q.anulada }; });
const data = p => p.evaluate(() => JSON.parse(localStorage.getItem('zenite:v3:local')));
const go = async (p, h) => { await p.evaluate(h => (location.hash = h), h); await p.waitForTimeout(1100); };
const txt = (p, sel) => p.$eval(sel, e => e.innerText.replace(/\s+/g, ' ').trim()).catch(() => null);
// Os contadores só iniciam quando o cartão aparece na tela.
async function revelar(p, seletor) {
  await p.locator(seletor).first().evaluate(el=>el.scrollIntoView({block:'center'}));
  await p.locator(seletor).first().waitFor({state:'visible'});
  await p.waitForTimeout(1800);
}
const statV = (p, root, i) => p.$$eval(`${root} .stat`, (els, i) => els[i] && els[i].querySelector('.stat-v').innerText.trim() + ' || ' + els[i].querySelector('.stat-s').innerText.trim(), i);
async function skipAnulada(p) { for (let k = 0; k < 5; k++) { const c = await cur(p); if (!c.anul) return; await p.click('[data-pager-toggle]'); const b = await p.$$('.pager button'); await b[k + 1].click(); await p.waitForTimeout(700); await p.click('[data-pager-toggle]'); } }
async function answer(p, right) {
  await skipAnulada(p);
  const c = await cur(p);
  const i = right ? c.r : (c.r + 1) % c.len;
  await p.click(`.opt[data-i="${i}"]`);
  await p.click('[data-confirm]');
  await p.waitForTimeout(1000);
  return Object.assign(c, { pick: i });
}
const clickR = async (p, sel) => { await p.$eval(sel, e => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(1300); await p.click(sel); };
const next = async p => { await p.click('[data-next]'); await p.waitForTimeout(800); };
const filterTo = async (p, mat, cont) => {
  if (!await p.locator('[data-clear]').isVisible()) await p.click('[data-ftoggle]');
  await p.click('[data-clear]');
  await p.locator('[data-multi="mat"] details').evaluate(d => d.open = true);
  await p.locator(`[data-disc][value="${mat}"]`).check();
  if (cont) {
    await p.click('[data-multi="cont"] summary');
    await p.locator(`[data-cont][value="${mat}|${cont}"]`).check();
  }
  await p.locator('.fl-multi details[open] summary').click();
  await p.waitForSelector('.qs[aria-busy=false]');
};

(async () => {
  const b = await chromium.launch();
  const p = await page(b, { viewport: { width: 1440, height: 900 } });
  await p.goto(U + '#/inicio'); await p.waitForTimeout(3000);

  /* 1 — novo usuário */
  {
    const d = await data(p);
    await revelar(p,'.home .stats');
    const home = [await statV(p, '.stats', 0), await statV(p, '.stats', 1), await statV(p, '.stats', 2), await statV(p, '.stats', 3)];
    ok('T1 dados salvos começam vazios', d.attempts.length === 0 && d.xp.length === 0 && Object.keys(d.study).length === 0, { attempts: d.attempts.length, xp: d.xp.length });
    ok('T1 Início: nível 1, 0 XP, taxa —, 0 questões, 0 dias', /^1 \|\| 0 de 230 XP/.test(home[0]) && /^— \|\|/.test(home[1]) && /^0 \|\|/.test(home[2]) && /^0 dias/.test(home[3]), home);
    ok('T1 Início: sem sessão em andamento', /Nenhuma sessão em andamento/.test(await txt(p, '.continue')));
    await go(p, '#/perfil');
    await revelar(p,'.rev-none');
    const prof = await txt(p, '.tab-panel[data-panel="0"]');
    ok('T1 Perfil: nenhuma sessão, nada pra revisar', /Nenhuma sessão aberta/.test(prof) && /Nada pra revisar/.test(prof));
    const bad = await p.$$eval('.badge:not(.locked)', l => l.length);
    ok('T1 Perfil: nenhuma conquista desbloqueada', bad === 0, `${bad} desbloqueadas`);
    const meta = await p.$$eval('.tab-panel[data-panel="1"] .mission .row span', l => l.map(x => x.textContent));
    ok('T1 Perfil: metas do dia e da semana zeradas', meta.every(t => /^0/.test(t)), meta);
    await go(p, '#/revisao');
    ok('T1 Revisão: "Tudo em dia!" com o texto pedido', /Tudo em dia!/.test(await txt(p, '.rev-banner')) && /Quando tu errar uma questão, ela vai aparecer aqui para revisar\./.test(await txt(p, '.rev-banner')) && !!(await p.$('[data-free]')));
    await go(p, '#/desempenho');
    ok('T1 Desempenho: taxa —, todas as disciplinas "Sem dados"', /^— \|\|/.test(await statV(p, '[data-k="cards"]', 0)) && (await p.$$eval('.area-row', l => l.every(r => /Sem dados/.test(r.innerText)) && l.length)) === await p.evaluate(() => new Set(ZBank.questoes.map(q => q.materia)).size));
    await go(p, '#/provas');
    ok('T1 Provas: todas 0/total', (await p.$$eval('.ed-p span', l => l.map(x => x.textContent))).every(t => /^0\//.test(t)));
  }

  /* 2 — primeira resposta certa */
  await go(p, '#/questoes');
  const q1 = await answer(p, true);
  {
    const d = await data(p);
    ok('T2 uma tentativa registrada, certa e primeira', d.attempts.length === 1 && d.attempts[0].ok && d.attempts[0].first && d.attempts[0].qid === q1.id, d.attempts[0]);
    ok('T2 tentativa tem os campos pedidos', ['id', 'qid', 'sid', 'origem', 'at', 'day', 'pick', 'gab', 'ok', 'vest', 'ano', 'mat', 'cont', 'dif', 'prova'].every(k => k in d.attempts[0]), Object.keys(d.attempts[0]).join(','));
    ok('T2 +5 XP uma vez', d.xp.filter(x => x.ref === 'q:' + q1.id).length === 1 && d.xp.reduce((s, x) => s + x.amount, 0) === 5);
    await go(p, '#/desempenho');
    const r = await statV(p, '[data-k="cards"]', 0);
    ok('T2 Desempenho 100% com aviso de amostra pequena', /^100% \|\| 1 de 1 na primeira tentativa · amostra pequena/.test(r), r);
    await go(p, '#/inicio');
    await revelar(p,'.home .stats');
    ok('T2 Início mostra sequência de 1 dia', /^1 dia/.test(await statV(p, '.stats', 3)));
  }

  /* 3 — segunda resposta errada */
  await go(p, '#/questoes');
  await next(p);
  const q2 = await answer(p, false);
  {
    await go(p, '#/desempenho');
    const r = await statV(p, '[data-k="cards"]', 0);
    ok('T3 Desempenho 50% (1/2)', /^50% \|\| 1 de 2/.test(r), r);
    await go(p, '#/revisao');
    const rv = await txt(p, '.rev-banner');
    ok('T3 errada aparece na Revisão', rv.includes(q2.cont) && /1 questão pendente/i.test(rv), rv.slice(0, 120));
  }

  /* 4 — revisar o erro mantém o registro original */
  await clickR(p, '.rev-banner [data-rev-mat]'); await p.waitForTimeout(1300);
  {
    const c = await cur(p);
    ok('T4 "Revisar agora" abre sessão de revisão com a questão errada', c.kind === 'revisao' && c.id === q2.id, c);
    await answer(p, true);
    const d = await data(p);
    const h = d.attempts.filter(a => a.qid === q2.id);
    ok('T4 histórico guarda as duas tentativas', h.length === 2 && h[0].ok === false && h[0].first === true && h[1].ok === true && h[1].first === false && h[1].prev === 'erro', h.map(a => [a.ok, a.first, a.prev]));
    ok('T4 acerto de revisão vale +10 XP', d.xp.some(x => x.ref === 'q:' + q2.id && x.amount === 10));
    await go(p, '#/desempenho');
    const r = await statV(p, '[data-k="cards"]', 0), rv = await statV(p, '[data-k="cards"]', 4);
    ok('T4 taxa principal continua 50%; revisão separada 100%', /^50% \|\| 1 de 2/.test(r) && /^100% \|\| 1 de 1 refeitas certas · 1 erro corrigido/.test(rv), [r, rv]);
    await go(p, '#/revisao');
    ok('T4 Revisão volta a "Tudo em dia!"', /Tudo em dia!/.test(await txt(p, '.rev-banner')));
  }

  /* 5 — recomendação de Citologia abre só Citologia */
  await go(p, '#/questoes');
  await filterTo(p, 'Biologia', 'Citologia');
  await answer(p, false); await next(p); await answer(p, false);
  {
    await go(p, '#/revisao');
    const row = await p.$('.next-list [data-rev-cont="Citologia"]') || await p.$('.rev-banner [data-rev-cont="Citologia"]');
    await row.scrollIntoViewIfNeeded(); await p.waitForTimeout(1300); await row.click(); await p.waitForTimeout(1300);
    const qs = await p.evaluate(() => Store.active().qids.map(id => Store.byId(id).conteudo));
    ok('T5 revisão de Citologia só tem Citologia', qs.length === 2 && qs.every(c => c === 'Citologia'), qs);
    const note = await txt(p, '.qs-note');
    ok('T5 sessão menor que o planejado avisa o tamanho', /Eram 5 questões planejadas; só 2 estão esperando revisão aqui/.test(note || ''), note);
    await go(p, '#/desempenho');
    await p.evaluate(() => document.querySelector('.subj-table').scrollIntoView()); await p.waitForTimeout(1500);
    if (!(await p.$('.st-subj[data-subj="biologia"].open'))) { await p.click('.st-subj[data-subj="biologia"] .st-main'); await p.waitForTimeout(900); }
    await clickR(p, '[data-topic="Biologia|Citologia"]'); await p.waitForTimeout(1300);
    const qs2 = await p.evaluate(() => { const s = Store.active(); return { kind: s.kind, c: s.qids.map(id => Store.byId(id).conteudo) }; });
    ok('T5 "Treinar" Citologia no Desempenho abre só Citologia', qs2.kind === 'rec' && qs2.c.length > 0 && qs2.c.every(c => c === 'Citologia'), qs2);
  }

  /* 6 — trocar de revisão de Biologia pra Química não deixa filtro de Biologia */
  await go(p, '#/questoes');
  await p.selectOption('[data-switch]', await p.evaluate(() => Store.livre().id)); await p.waitForTimeout(900);
  await filterTo(p, 'Química', null);
  await answer(p, false);
  {
    await go(p, '#/revisao');
    await clickR(p, '[data-by] [data-v="mat"]'); await p.waitForTimeout(700);
    await clickR(p, '.next-list [data-rev-mat="Biologia"]'); await p.waitForTimeout(1300);
    const a = await p.evaluate(() => Store.active().qids.map(id => Store.byId(id).materia));
    await go(p, '#/revisao');
    await clickR(p, '.next-list [data-rev-mat="Química"]'); await p.waitForTimeout(1300);
    const s = await p.evaluate(() => { const s = Store.active(); return { kind: s.kind, mats: s.qids.map(id => Store.byId(id).materia), filt: s.filt }; });
    const shown = await txt(p, '.q-meta .eyebrow');
    ok('T6 revisão de Biologia só com Biologia', a.length > 0 && a.every(m => m === 'Biologia'), a);
    ok('T6 revisão de Química só com Química e sem filtro herdado', s.kind === 'revisao' && s.mats.every(m => m === 'Química') && !s.filt && /QUÍMICA/i.test(shown), [s, shown]);
    ok('T6 a sessão de Biologia continua aberta pra retomar', await p.evaluate(() => Store.openSessions().some(x => x.key === 'rev:Biologia:*')));
    ok('T6 filtros do banco livre ficam travados na sessão de revisão', await p.$eval('[data-flock]', e => !e.hidden));
  }

  /* 9 — sem duplicata ao confirmar várias vezes */
  await go(p, '#/questoes');
  await p.selectOption('[data-switch]', await p.evaluate(() => Store.livre().id)); await p.waitForTimeout(900);
  await next(p);
  {
    await skipAnulada(p);
    const before = (await data(p)).attempts.length, c = await cur(p);
    await p.click(`.opt[data-i="${c.r}"]`);
    await p.evaluate(() => { const b = document.querySelector('[data-confirm]'); for (let i = 0; i < 6; i++) b.click(); });
    await p.keyboard.press('Enter'); await p.keyboard.press('Enter');
    await p.waitForTimeout(1200);
    const d = await data(p);
    ok('T9 seis cliques + Enter = uma tentativa só', d.attempts.length === before + 1, `${before} → ${d.attempts.length}`);
    ok('T9 XP da questão concedido uma vez', d.xp.filter(x => x.ref === 'q:' + c.id).length === 1);
  }

  /* 10 — trocar o tema mantém questão, alternativa marcada e progresso */
  await next(p);
  {
    await skipAnulada(p);
    const c = await cur(p), sel = (c.r + 2) % c.len;
    await p.click(`.opt[data-i="${sel}"]`);
    const prog = await txt(p, '.qs-nav-t');
    await p.click('.a-head [data-theme-toggle]'); await p.waitForTimeout(1400);
    const c2 = await cur(p);
    const st = await p.evaluate(() => ({ sel: [...document.querySelectorAll('.opt')].findIndex(o => o.classList.contains('sel')), btn: !document.querySelector('[data-confirm]').disabled, theme: document.documentElement.dataset.theme }));
    ok('T10 mesma questão, mesma alternativa marcada, confirmar ativo', c2.id === c.id && st.sel === sel && st.btn && st.theme === 'dark', [c.id, c2.id, st]);
    ok('T10 progresso igual', (await txt(p, '.qs-nav-t')) === prog, prog);
    ok('T10 nada foi registrado só por marcar', (await data(p)).attempts.every(a => a.qid !== c.id));
    await p.click('.a-head [data-theme-toggle]'); await p.waitForTimeout(1000);
  }

  /* 11 — retomar volta pra questão exata, com filtros e respostas */
  {
    await go(p, '#/questoes');
    await p.selectOption('[data-switch]', await p.evaluate(() => Store.livre().id)); await p.waitForTimeout(800);
    await filterTo(p, 'Física', null);
    await answer(p, true); await next(p); await answer(p, false); await next(p);
    const c = await cur(p), pos = await txt(p, '.qs-nav-t'), filt = await p.evaluate(() => Store.livre().filt);
    await go(p, '#/inicio');
    await clickR(p, '[data-resume]'); await p.waitForTimeout(1300);
    const c2 = await cur(p);
    ok('T11 "Continuar estudando" volta pra mesma questão', c2.id === c.id && (await txt(p, '.qs-nav-t')) === pos, [c.id, c2.id, pos]);
    ok('T11 filtro de Física continua no banco livre', (await p.$$eval('[data-disc]:checked', els => els.map(e => e.value).join())) === 'Física' && filt.mat.length === 1 && filt.mat[0] === 'Física');
    await p.click('[data-pager-toggle]');
    const marks = await p.$$eval('.pager button', l => l.slice(0, 3).map(b => b.className.trim()));
    ok('T11 respostas anteriores marcadas na grade', /ok/.test(marks[0]) && /bad/.test(marks[1]) && /cur/.test(marks[2]), marks);
    /* 7 — persistência depois de recarregar */
    const before = await data(p);
    await p.reload(); await p.waitForTimeout(3000);
    const after = await data(p), c3 = await cur(p);
    ok('T7 depois de recarregar: tentativas, XP e sessão iguais', after.attempts.length === before.attempts.length && after.xp.length === before.xp.length && c3.id === c.id, [before.attempts.length, after.attempts.length, c3.id]);
    ok('T7 alternativa e filtro continuam depois de recarregar', (await p.$$eval('[data-disc]:checked', els => els.map(e => e.value).join())) === 'Física');
  }

  /* 8 — integração entre páginas */
  {
    const n = await p.evaluate(() => Store.analyze(Store.query()));
    const xp = await p.evaluate(() => Store.state.total);
    await go(p, '#/inicio'); await p.waitForTimeout(2000);
    await revelar(p,'.home .stats');
    const home = await statV(p, '.stats', 2), rate = await statV(p, '.stats', 1);
    await go(p, '#/perfil');
    const donut = await p.$eval('.donut b span', e => e.getAttribute('data-count')), xpP = await txt(p, '[data-live="total"]');
    await go(p, '#/desempenho');
    const perf = await statV(p, '[data-k="cards"]', 1), prate = await statV(p, '[data-k="cards"]', 0);
    ok('T8 questões feitas iguais em Início, Perfil e Desempenho', home.startsWith(n.unique + ' ') && +donut === n.unique && perf.startsWith(n.unique + ' '), [n.unique, home, donut, perf]);
    ok('T8 taxa igual em Início e Desempenho', rate.split(' || ')[0] === prate.split(' || ')[0], [rate, prate]);
    ok('T8 XP igual no Perfil e no Store', xpP.replace(/\D/g, '') === String(xp), [xpP, xp]);
    const mis = await p.evaluate(() => Store.missions());
    ok('T8 missão PUCRS/UFRGS = tentativas de hoje', mis.ufrgs + mis.pucrs === n.attempts, [mis, n.attempts]);
  }
  await p.screenshot({ path: D + 't-desemp.png', fullPage: false });
  console.log('ERROS DE CONSOLE (contexto 1):', p.errs.filter(e => !/fonts\.g/.test(e)));

  /* 12 — prova e simulado, em contexto novo */
  const q = await page(b, { viewport: { width: 1440, height: 900 } });
  await q.goto(U + '#/provas'); await q.waitForTimeout(3000);
  {
    await clickR(q, '.ed-rows [data-open="pucrs-2027-verao"]'); await q.waitForTimeout(1300);
    const c = await cur(q);
    ok('T12 "Começar" abre sessão da prova na questão 1', c.kind === 'prova' && c.n === 1, c);
    await answer(q, true); await next(q); await answer(q, false); await next(q); await answer(q, true);
    await go(q, '#/provas');
    const pr = await q.$eval('.ed-rows .ed-row', e => e.innerText.replace(/\s+/g, ' '));
    ok('T12 progresso da prova = 3 respondidas', /3\/70/.test(pr), pr);
    /* answer a question of the same exam in the free bank: the exam progress does not move */
    await go(q, '#/questoes');
    await q.selectOption('[data-switch]', await q.evaluate(() => Store.livre().id)); await q.waitForTimeout(900);
    await filterTo(q, 'Química', null);
    await answer(q, true);
    await go(q, '#/provas');
    ok('T12 responder no banco livre não mexe no progresso da prova', /3\/70/.test(await q.$eval('.ed-rows .ed-row', e => e.innerText)), await q.$eval('.ed-rows .ed-row', e => e.innerText.replace(/\s+/g, ' ')));
    await clickR(q, '.ed-rows [data-open="pucrs-2027-verao"]'); await q.waitForTimeout(1300);
    ok('T12 "Continuar prova" volta na questão em que parou (3)', (await cur(q)).n === 3);
    /* simulado */
    const att0 = (await data(q)).attempts.length;
    await go(q, '#/simulados');
    await clickR(q, '[data-sim="ufrgs-2027-d1"]'); await q.waitForTimeout(3500);
    const opts = await q.$$('.cad-opts');
    await (await opts[0].$$('.cad-opt'))[0].click(); await (await opts[1].$$('.cad-opt'))[1].click(); await (await opts[2].$$('.cad-opt'))[2].click();
    await q.waitForTimeout(500);
    const leak = await q.evaluate(() => ({ ok: document.querySelectorAll('.cad-opt.ok, .cad-opt.bad, .cad-grid .ok, .cad-grid .bad').length, titles: [...document.querySelectorAll('.cad-grid button')].filter(b => b.title).length, res: !document.querySelector('[data-res]').hidden, st: [...document.querySelectorAll('.cad-q[data-st]')].filter(x => x.dataset.st).length }));
    ok('T12 simulado não mostra gabarito antes de entregar', leak.ok === 0 && leak.titles === 0 && !leak.res && leak.st === 0, leak);
    ok('T12 marcar no simulado não cria tentativa', (await data(q)).attempts.length === att0);
    await q.reload(); await q.waitForTimeout(3500);
    ok('T12 marcas do simulado sobrevivem ao recarregar', (await q.$$eval('.cad-opt.on', l => l.length)) === 3);
    await q.click('[data-hand]'); await q.waitForTimeout(300); await q.click('[data-hand]'); await q.waitForTimeout(1500);
    const d = await data(q), m = d.sims['ufrgs-2027-d1'];
    const shown = await q.evaluate(() => document.querySelectorAll('.cad-opt.ok').length);
    ok('T12 entregar: 3 tentativas novas, 72 em branco fora das tentativas', d.attempts.length === att0 + 3 && m.blank === 72 && m.answered === 3, { a: d.attempts.length - att0, blank: m.blank });
    ok('T12 depois de entregar o gabarito aparece', shown > 0 && !(await q.$eval('[data-res]', e => e.hidden)));
    await go(q, '#/provas');
    ok('T12 simulado não mexe no progresso da prova', /0\/75/.test(await q.$eval('.ed-rows', e => e.innerText)) && /3\/70/.test(await q.$eval('.ed-rows', e => e.innerText)));
  }
  console.log('ERROS DE CONSOLE (contexto 2):', q.errs.filter(e => !/fonts\.g/.test(e)));

  /* extra — migração do formato antigo, sem apagar nada */
  const m = await page(b, { viewport: { width: 1280, height: 800 } });
  await m.context().addInitScript(() => { if (!localStorage.getItem('zenite-v2')) localStorage.setItem('zenite-v2', JSON.stringify({ v: 2, real: 1, total: 245, today: 15, todayKey: null, streak: 3, best: 5, lastDay: null, answers: { 'pucrs-2027-verao-11': 0, 'pucrs-2027-verao-12': 3, 'ufrgs-2027-d1-1': 1 }, lang: 'en', days: { '2026-12-10': { ufrgs: [1, 0], pucrs: [2, 1] } }, sims: {}, examsDone: {}, saved: { 'pucrs-2027-verao-12': true } })); });
  await m.goto(U + '#/inicio'); await m.waitForTimeout(3000);
  {
    const d = await data(m), old = await m.evaluate(() => localStorage.getItem('zenite-v2'));
    ok('Extra migração: 3 respostas antigas viraram tentativas marcadas como legado', d.attempts.length === 3 && d.attempts.every(a => a.legado), d.attempts.length);
    ok('Extra migração: XP antigo (245) preservado', await m.evaluate(() => Store.state.total) === 245);
    ok('Extra migração: língua, salvas e cópia do formato antigo mantidas', d.lang === 'en' && d.saved['pucrs-2027-verao-12'] && !!old);
    ok('Extra migração: prova começada vira sessão de prova com progresso', await m.evaluate(() => Store.examProgress('pucrs-2027-verao').answered) === 2);
  }

  /* extra — duas abas: uma vê a resposta da outra; tempo não conta em dobro */
  const ctx2 = m.context(), m2 = await ctx2.newPage();
  await m2.goto(U + '#/inicio'); await m2.waitForTimeout(2500);
  await go(m, '#/questoes');
  await answer(m, true);
  await m2.waitForTimeout(1500);
  const seen = await m2.evaluate(() => Store.data.attempts.length);
  ok('Extra outra aba recebe a resposta sem recarregar', seen === 4, seen);
  m2.errs = [];
  await go(m2, '#/questoes');
  await m.bringToFront();
  const t0 = await m.evaluate(() => Store.data.study[Store.dayKey()] || 0);
  await W(6000);
  const t1 = await m.evaluate(() => Store.data.study[Store.dayKey()] || 0);
  ok('Extra com duas abas abertas o tempo conta uma vez só (≈1 s por segundo)', t1 - t0 >= 4 && t1 - t0 <= 7, `${t1 - t0} s em 6 s`);
  /* idle */
  await m.evaluate(() => { Store.clock.idleMs = 1500; });
  await W(3500);
  const idle = await m.evaluate(() => ({ on: document.querySelector('.idle').classList.contains('on'), s: Store.data.study[Store.dayKey()] }));
  await W(2000);
  const idle2 = await m.evaluate(() => Store.data.study[Store.dayKey()]);
  ok('Extra inatividade abre "Ainda estudando?" e para o tempo', idle.on && idle2 === idle.s, [idle, idle2]);
  await m.click('[data-idle="go"]');
  console.log('ERROS DE CONSOLE (contexto 3):', m.errs.concat(m2.errs).filter(e => !/fonts\.g/.test(e)));

  const f = results.filter(r => r[0] === 'FALHOU').length;
  console.log(`\n${results.length - f} passaram, ${f} falharam`);
  require('fs').writeFileSync(D + 'fluxos.json', JSON.stringify(results, null, 1));
  await b.close();
  process.exitCode = f ? 1 : 0;
})();
