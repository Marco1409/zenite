/* X1 — escolha opcional, persistência e recortes do painel de confiança. */
const assert = require('node:assert/strict');
const { chromium, devices, page, U } = require('./lib.js');

(async () => {
  const browser = await chromium.launch();
  try {
    const p = await page(browser, { ...devices['iPhone 13'], colorScheme: 'dark' });
    const chip = grau => p.locator(`[data-confianca="${grau}"]`);
    const taxa = grau => p.locator(`[data-grau="${grau}"] span`).textContent();
    const marcar = async certa => {
      const i = await p.evaluate(certa => {
        const q = Store.byId(Store.active().curId);
        return certa ? q.resposta : (q.resposta + 1) % q.alternativas.length;
      }, certa);
      await p.locator(`.opt[data-i="${i}"]`).click();
    };
    const confirmar = async () => {
      await p.locator('[data-confirm]').click();
      await p.locator('.feedback').waitFor();
    };
    const proxima = async () => {
      await p.locator('[data-next]').click();
      await chip('chute').waitFor();
      assert.equal(await p.locator('[data-confianca][aria-pressed=true]').count(), 0);
    };

    await p.goto(U + '#/questoes');
    await chip('chute').click();
    assert(await p.locator('[data-confirm]').isDisabled());
    await marcar(false);
    await chip('certeza').press('Enter');
    assert.equal(await chip('chute').getAttribute('aria-pressed'), 'false');
    assert.equal(await chip('certeza').getAttribute('aria-pressed'), 'true');
    assert.equal(await p.evaluate(() => Store.query().length), 0);
    await confirmar();
    assert.match(await p.locator('.feedback').textContent(), /ponto cego/);
    await p.reload();
    await p.locator('.feedback').waitFor();
    assert.match(await p.locator('.feedback').textContent(), /Tenho certeza/);
    for (const grau of ['duvida', 'chute', null]) {
      await proxima();
      await marcar(true);
      await chip(grau || 'certeza').click();
      if (!grau) await chip('certeza').click();
      await confirmar();
    }
    const registros = await p.evaluate(() => Store.query().map(a => a.extra?.confianca ?? null));
    assert.deepEqual(registros, ['certeza', 'duvida', 'chute', null]);
    console.log('PASSOU | Troca, teclado, confirmação opcional e persistência');

    const vest = await p.evaluate(() => {
      const a = Store.query()[0], q = Store.byId(a.qid);
      Store.answer(q, q.resposta, { extra: { confianca: 'certeza' } });
      const outra = ZBank.questoes.find(x => x.vest !== a.vest && !x.anulada);
      Store.answer(outra, outra.resposta, { extra: { confianca: 'certeza' } });
      return a.vest;
    });
    await p.goto(U + '#/desempenho');
    await p.locator('[data-grau="certeza"]').waitFor();
    assert.equal(await taxa('certeza'), '50% (1/2)');
    assert.equal(await taxa('duvida'), '100% (1/1)');
    assert.equal(await taxa('chute'), '100% (1/1)');
    await p.locator('.pontos-cegos summary').click();
    assert.equal(await p.locator('.pontos-cegos li').count(), 1);
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await p.locator(`[data-f] [data-v="${vest}"]`).click();
    assert.equal(await taxa('certeza'), '0% (0/1)');
    await p.getByLabel('Incluir revisões').check();
    assert.equal(await taxa('certeza'), '50% (1/2)');
    await p.reload();
    await p.locator('[data-grau="certeza"]').waitFor();
    assert(await p.getByLabel('Incluir revisões').isChecked());
    assert.equal(await taxa('certeza'), '67% (2/3)');
    await p.locator('[data-p="custom"]').click();
    const ontem = await p.evaluate(() => Store.addDays(Store.dayKey(), -1));
    await p.locator('[data-from]').fill(ontem);
    await p.locator('[data-to]').fill(ontem);
    await p.locator('[data-to]').blur();
    assert.match(await p.locator('[data-k="confianca"]').textContent(), /Sem respostas/);
    assert.equal(await p.locator('.pontos-cegos').count(), 0);
    assert.deepEqual(p.errs.filter(e => !/fonts\.g/.test(e)), []);
    console.log('PASSOU | Acertos, pontos cegos, revisões, vestibular e período no celular');
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
