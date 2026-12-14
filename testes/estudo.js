/* X2–X8 — histórico real da Store em um perfil isolado. */
const assert = require('node:assert/strict');
const { chromium, devices, page, U } = require('./lib.js');

(async () => {
  const browser = await chromium.launch();
  try {
    const p = await page(browser, { ...devices['iPhone 13'], colorScheme: 'dark' });
    await p.route('https://fonts.googleapis.com/**', r => r.fulfill({ contentType: 'text/css', body: '' }));
    p.setDefaultTimeout(12000);
    const el = s => p.locator(s);
    const go = async (nome,seletor) => {
      await p.goto(U + '#/' + nome);
      await el(seletor).first().waitFor();
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    };
    await go('inicio','[data-plano]');
    const dados = await p.evaluate(() => {
      const banco = ZBank.questoes.filter(q => !q.anulada && !q.lingua);
      const a = banco.find(q => q.vest === 'PUCRS');
      const b = banco.find(q => q.vest === 'UFRGS' && q.materia !== a.materia);
      const c = banco.find(q => q.id !== a.id && q.materia === a.materia);
      for (const [i,q] of [a,b,c].entries()) {
        Store.answer(q, i === 2 ? q.resposta : (q.resposta+1)%q.alternativas.length,
          { ms: [30000,90000,190000][i], extra: { confianca: i ? 'certeza' : 'chute' } });
      }
      return { a:a.id, b:b.id, c:c.id, mat:a.materia, prova:a.prova, hoje:Store.dayKey(),
        base:JSON.stringify(Store.data.srs), amanha:Store.addDays(Store.dayKey(),1) };
    });
    const limites = await p.evaluate(() => {
      const [a] = Store.query();
      const linha = (dias,ok=true,confianca='certeza') => ({
        ...a, ok, at: a.at + dias*86400000, day: Store.addDays(a.day,dias), extra:{ confianca }
      });
      const base = [linha(0),linha(1),linha(4)];
      const intervalo = lista => Z.Agenda.calcular(lista,{})[a.qid].proxima;
      const semana = Z.Plano.gerar({ vest:'UFRGS', data:Store.addDays(a.day,8), dias:[0,1,2,3,4,5,6], minutos:5 },a.day);
      const ids = semana.plano.flatMap(x=>x.qs);
      return {
        cresceu: intervalo(base) === Store.addDays(a.day,11),
        mesmoDia: intervalo([...base,linha(4)]) === intervalo(base),
        reiniciou: intervalo([...base,linha(11,false)]) === Store.addDays(a.day,11),
        chute: intervalo([...base,linha(11,true,'chute')]) === Store.addDays(a.day,12),
        duvida: intervalo([...base,linha(11,true,'duvida')]) === Store.addDays(a.day,14),
        semana: semana.plano.length === 7 && new Set(ids).size === ids.length,
        prova: ids.every(id => Store.byId(id).vest === 'UFRGS')
      };
    });
    for (const [nome, ok] of Object.entries(limites)) assert(ok,nome);
    await go('revisao','[data-ficha]');
    const primeira = el(`[data-ficha="${dados.a}"]`);
    assert.equal(await primeira.locator('[data-causa]').inputValue(),'chute');
    const nota = 'Rever o sinal <b>antes</b> de concluir.';
    await primeira.locator('textarea').fill(nota);
    await primeira.locator('select').selectOption('distracao');
    await p.reload();
    assert.equal(await primeira.locator('textarea').inputValue(),nota);
    assert.equal(await primeira.locator('select').inputValue(),'distracao');
    await el('[data-erro-mat]').selectOption(dados.mat);
    await el('[data-erro-prova]').selectOption(dados.prova);
    await el('[data-erro-causa]').selectOption('distracao');
    assert.equal(await el('[data-ficha]').count(),1);
    await el('[data-refazer-filtro]').click();
    await el('.q-stem').waitFor();
    assert.deepEqual(await p.evaluate(()=>Store.active().qids),[dados.a]);
    console.log('PASSOU | X2 · causas, notas, filtros e sessão exata');

    await go('revisao','[data-fila]');
    const fila = await p.evaluate(()=>Z.Agenda.fila());
    assert.deepEqual(fila.vencidas.map(x=>x.id).sort(),[dados.a,dados.b].sort());
    assert.equal(fila.seguinte.proxima,dados.amanha);
    assert.equal(await p.evaluate(()=>JSON.stringify(Store.data.srs)),dados.base);
    await el('[data-fila]').click();
    await el('.q-stem').waitFor();
    assert.equal(await p.evaluate(()=>Store.active().qids.length),2);
    await p.evaluate(() => {
      const s = Store.active(), q = Store.byId(s.qids[0]);
      Store.answer(q,q.resposta,{sid:s.id});
    });
    await go('revisao','[data-agenda]');
    assert.equal(await p.evaluate(()=>Z.Agenda.fila().vencidas.length),1);
    await el('[data-erro-estado]').selectOption('corrigida');
    assert.equal(await el('[data-ficha]').count(),1);
    console.log('PASSOU | X3 · vencimentos, nova tentativa e preservação da agenda original');

    await go('desempenho','[data-mapa-mat]');
    await el('[data-mapa-mat]').selectOption(dados.mat);
    assert.equal(await el('[data-area]').count(),1);
    assert(await el('[data-area]').first().evaluate(e=>e.open));
    assert.equal(await p.evaluate(()=>Z.Mapa.calcular(Store.query(), Store.dayKey()).reduce((n,x)=>n+x.total,0)),await p.evaluate(()=>ZBank.questoes.length));
    await el('[data-mapa-nivel]').selectOption('1');
    assert(await el('[data-mapa-treinar]').count());
    assert.match(await el('[data-tempos]').textContent(),/0% \(0\/1\)/);
    assert.match(await el('[data-tempos]').textContent(),/100% \(1\/1\)/);
    const tendencia = await p.evaluate(()=>{
      const [a,,c] = Store.query();
      return Z.Analise.evolucao([{ ...a, day:Store.addDays(c.day,-1) },c]);
    });
    assert.match(tendencia,/\+100 p\.p\./);
    await el('[data-analise-mat]').selectOption(dados.mat);
    await el('[data-f] [data-v="UFRGS"]').click();
    assert.match(await el('[data-analise-lista]').textContent(),/Nenhuma primeira/);
    await el('[data-f] [data-v="all"]').click();
    await el('[data-mapa-treinar]').first().click();
    await el('.q-stem').waitFor();
    assert(await p.evaluate(mat=>Store.active().qids.every(id=>Store.byId(id).materia===mat),dados.mat));
    console.log('PASSOU | X4 e X6 · mapa, treino, tempos e tendência filtrada');

    await go('inicio','.plano-form');
    await el('.plano-form [name=vest]').selectOption('PUCRS');
    await el('.plano-form [name=data]').fill(dados.amanha);
    await el('.plano-form [name=minutos]').fill('10');
    for (const dia of await el('.plano-form [name=dia]').all()) await dia.check();
    await el('.plano-form button').click();
    await el('[data-estudar-dia]').waitFor();
    await p.reload();
    await el('[data-estudar-dia]').waitFor();
    const semana = await p.evaluate(()=>Store.ext('plano-estudos').plano);
    assert.equal(semana.length,1);
    assert.equal(semana[0].dia,dados.hoje);
    await el('[data-estudar-dia]').click();
    await el('.q-stem').waitFor();
    assert.deepEqual(await p.evaluate(()=>Store.active().qids),semana[0].qs);
    assert(await p.evaluate(()=>Store.active().qids.every(id=>Store.byId(id).vest==='PUCRS')));
    console.log('PASSOU | X5 · plano guardado, data limite e sessão da prova escolhida');

    await el('[data-free]').click();
    await el('[data-free]').waitFor({state:'detached'});
    await el('.qs[aria-busy="false"] .q-confianca').waitFor();
    await p.keyboard.press('f');
    await el('.modo-foco').waitFor();
    assert(await el('[data-head]').isHidden());
    assert.equal(await el('[data-rascunho],#q-notas,.q-tools [data-riscar],.q-tools [data-grifar]').count(),0);
    assert.equal(await el('.opt').count(),await el('[data-riscar]').count());
    const riscoA = el('[data-riscar="0"]');
    await riscoA.tap();
    assert.equal(await el('.riscada').count(),1);
    assert(await el('[data-confirm]').isDisabled());
    await riscoA.tap();
    assert.equal(await el('.riscada').count(),0);
    await el('.opt').first().click();
    await riscoA.click();
    assert.equal(await el('.opt.sel').count(),0);
    assert(await el('[data-confirm]').isDisabled());
    assert(await el('[data-grifar]').isHidden());
    await el('.q-stem').evaluate(stem=>stem.scrollIntoView({block:'center'}));
    await el('.q-stem').evaluate(stem=>{
      const range=document.createRange();
      range.selectNodeContents(stem);
      const s=window.getSelection(); s.removeAllRanges(); s.addRange(range);
    });
    await el('[data-grifar]').tap();
    assert(await el('[data-grifar]').isHidden());
    assert(await el('[data-grifo]').count());
    await p.keyboard.press('Escape');
    assert(await el('[data-head]').isVisible());
    await p.reload();
    await el('.riscada').waitFor();
    assert(await el('[data-grifo]').count());
    assert.equal(await el('.opt.sel').count(),0);
    await el('[data-desgrifar]').click();
    assert.equal(await el('[data-grifo]').count(),0);
    await el('[data-pause]').click();
    const t = await el('.q-tempo').innerText();
    await p.waitForTimeout(1400);
    assert.equal(await el('.q-tempo').innerText(),t);
    await el('[data-pause]').click();
    await p.waitForFunction(t=>document.querySelector('.q-tempo').innerText!==t,t);
    const n = await p.evaluate(()=>Store.query().length);
    await p.keyboard.press('a');
    assert.equal(await el('.riscada').count(),0);
    await p.keyboard.press('ArrowDown');
    assert.equal(await el('.opt.sel').getAttribute('data-i'),'1');
    await p.keyboard.press('Enter');
    await el('.feedback').waitFor();
    assert.equal(await p.evaluate(()=>Store.query().length),n+1);
    await el('[data-next]').click();
    await el('.q-confianca').waitFor();
    assert.equal(await el('.riscada, [data-grifo]').count(),0);
    assert.deepEqual(p.errs.filter(e=>!/fonts\.g/.test(e)),[]);
    console.log('PASSOU | X7 e X8 · foco, tempo, riscos por alternativa, grifos por seleção e teclado');
  } finally { await browser.close(); }
})().catch(e => {console.error(e); process.exitCode = 1;});
