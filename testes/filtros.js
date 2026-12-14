/* Filtros combinados, dificuldade e remoção seletiva de grifos. */
const assert = require('node:assert/strict');
const { chromium, devices, page, U } = require('./lib.js');
(async () => {
  const browser = await chromium.launch();
  try {
    const p = await page(browser, { viewport:{width:1440,height:950} });
    await p.route('https://fonts.googleapis.com/**', r => r.fulfill({contentType:'text/css',body:''}));
    p.setDefaultTimeout(10000);
    const el = s => p.locator(s);
    const pronto = () => el('.qs[aria-busy="false"] .q-title').waitFor();
    const conferir = async (mats,conts=[]) => {
      await pronto();
      const esperado = await p.evaluate(({mats,conts}) => ZBank.questoes.filter(q =>
        mats.includes(q.materia) && (!conts.length || conts.includes(q.materia + '|' + q.conteudo)))
        .map(q => [q.id,q.dif]),{mats,conts});
      assert.deepEqual(await el('.pager button').evaluateAll(btns=>btns.map(b=>[b.dataset.qid,b.dataset.nivel])),esperado);
    };
    await p.goto(U + '#/questoes');
    await el('[data-multi=mat] summary').click();
    for (const m of ['Química','Física']) await el(`[data-disc][value="${m}"]`).check();
    await conferir(['Química','Física']);
    console.log('PASSOU | Química e Física na mesma lista',await el('.pager button').count());
    await p.reload();
    await conferir(['Química','Física']);
    await el('[data-multi=cont] summary').click();
    const topicos = [];
    for (const m of ['Química','Física']) {
      const c = el(`[data-cont][value^="${m}|"]`).first();
      topicos.push(await c.inputValue());
      await c.check();
    }
    await conferir(['Química','Física'],topicos);
    await p.reload();
    await conferir(['Química','Física'],topicos);
    await el('[data-remover="Química"]').click();
    await conferir(['Física'],[topicos[1]]);
    assert.equal(await el('[data-cont]:checked').count(),1);
    await el('[data-clear]').click();
    await el('[data-natureza]').click();
    await conferir(['Física','Química','Biologia']);
    console.log('PASSOU | Conteúdos em conjunto, recarga, remoção e Natureza');
    await el('[data-pager-toggle]').click();
    await el('.pager button').first().waitFor();
    const cores = await p.evaluate(()=>[...document.querySelectorAll('[data-d]')].map(b=>[
      getComputedStyle(b).backgroundColor,getComputedStyle(document.querySelector(`.pager [data-nivel="${b.dataset.d}"]`)).backgroundColor
    ]));
    assert.equal(new Set(cores.map(c=>c[0])).size,3);
    assert(cores.every(([a,b])=>a===b));
    await el('[data-d="Difícil"]').click();
    await pronto();
    assert(await el('.pager button').count());
    assert.equal(await el('.pager button:not([data-nivel="Difícil"])').count(),0);
    console.log('PASSOU | Dificuldade nos filtros e na grade');
    await el('[data-clear]').click();
    await pronto();
    await p.evaluate(()=>Store.patchSession(Store.active().id,{filt:{mat:'Biologia',cont:'Citologia'}}));
    await p.reload();
    await conferir(['Biologia'],['Biologia|Citologia']);
    assert.deepEqual(p.errs.filter(e=>!/fonts\.g/.test(e)),[]);

    const celular = await page(browser, {...devices['iPhone 13'],colorScheme:'dark'});
    await celular.route('https://fonts.googleapis.com/**', r => r.fulfill({contentType:'text/css',body:''}));
    celular.setDefaultTimeout(10000);
    await celular.goto(U+'#/questoes');
    const grifo = celular.locator('.q-stem mark');
    const par = celular.locator('.q-stem p').first();
    const selecionar = async (alvo,de,ate) => {
      await alvo.evaluate((e,[a,b]) => {
        e.scrollIntoView({block:'center'});
        const range = document.createRange(), s = getSelection();
        range.setStart(e.firstChild,a); range.setEnd(e.firstChild,b);
        s.removeAllRanges(); s.addRange(range);
      },[de,ate]);
    };
    await selecionar(par,0,18);
    await celular.locator('[data-grifar]').tap();
    await selecionar(grifo.first(),4,9);
    await celular.locator('[data-retirar-grifo]').tap();
    assert.deepEqual(await grifo.evaluateAll(ms=>ms.map(m=>m.textContent.length)),[4,9]);
    await grifo.first().tap();
    await celular.locator('[data-retirar-grifo]').tap();
    assert.equal(await grifo.count(),1);
    await celular.reload();
    await grifo.waitFor();
    assert.equal((await grifo.textContent()).length,9);
    await celular.locator('[data-ftoggle]').tap();
    await celular.locator('[data-natureza]').tap();
    await celular.locator('[data-multi=cont] summary').tap();
    await celular.locator('[data-busca-cont]').fill('citologia');
    await celular.locator('[data-cont]:visible').first().check();
    assert(await celular.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(celular.errs.filter(e=>!/fonts\.g/.test(e)),[]);
    console.log('PASSOU | Compatibilidade com filtro antigo, remoção de grifos e uso no celular');
  } finally {await browser.close();}
})().catch(err=>{ console.error(err); process.exitCode=1; });
