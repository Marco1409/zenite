/* Testes da avaliação em perfil isolado, sem login ou envio de dados. */
const assert=require('node:assert/strict');
const {chromium,devices,page,U,D}=require('./lib.js');
(async()=>{
  const b=await chromium.launch();
  try {
    const p=await page(b,{...devices['iPhone 13'],colorScheme:'dark'});
    await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));
    p.setDefaultTimeout(12000);
    const el=s=>p.locator(s), click=async s=>el(s).first().click();
    async function go(nome,seletor) {
      await p.goto(U+'#/'+nome);
      await el(seletor).first().waitFor();
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),nome);
    }
    await go('inicio','[data-plano]');
    assert.deepEqual(await p.evaluate(()=>[ZBank.questoes.length,ZBank.info.problemas.length,Store.examQs('ufrgs-2027-d2').length,Store.query().length]),[295,0,60,0]);
    assert.equal(await p.evaluate(()=>ZBank.questoes.filter(q=>Z.comentario(q)).length),20);
    await p.evaluate(()=>Store.openSession({kind:'rec',key:'test',title:'Química',qids:['pucrs-2027-verao-39']}));
    await go('questoes','.q-title');
    await click('[data-favorito]');
    await click('.extras-q details summary');
    await el('[data-anotacao]').fill('0,9 mol por hora');
    await click('[data-i="2"]'); await click('[data-confianca="duvida"]'); await click('[data-confirm]');
    await el('[data-motivo]').selectOption('calculo');
    await el('[data-lembrete]').fill('Converter minutos para horas');
    assert.match(await el('.guia').textContent(),/0,36/);
    await p.reload(); await el('[data-motivo]').waitFor();
    assert.equal(await el('[data-motivo]').inputValue(),'calculo');
    assert.equal(await el('[data-anotacao]').inputValue(),'0,9 mol por hora');
    assert.equal(await el('[data-favorito]').getAttribute('aria-pressed'),'true');
    console.log('PASSOU | Comentário, erro imediato, histórico, favorito e anotação');
    const agenda=await p.evaluate(()=>{
      const a=Store.query()[0], lista=[a];
      return [0,1,3,7,15,30].map(i=>{
        lista.push({...a,day:Store.addDays(a.day,i),at:a.at+i*86400000+1,ok:true,extra:{confianca:'certeza'}});
        return Z.Agenda.calcular(lista,{})[a.qid].proxima;
      }).map(d=>Math.round((Date.parse(d)-Date.parse(a.day))/86400000));
    });
    assert.deepEqual(agenda,[1,3,7,15,30,60]);
    await go('revisao','[data-ficha]');
    assert.match(await el('[data-fichas]').textContent(),/Cálculo · 1 \(100%\)/);
    await click('[data-cartoes] summary'); await click('[data-virar]');
    assert.match(await el('[data-verso]').textContent(),/Converter minutos/);
    await click('[data-avaliar="1"]');
    assert.match(await el('[data-cartoes]').textContent(),/Em dia/);
    assert.equal(await p.evaluate(()=>Store.query().length),1);
    await go('inicio','[data-variar]');
    await click('[data-variar]'); await el('.q-title').waitFor();
    assert.equal(await p.evaluate(()=>Store.byId(Store.active().curId).conteudo),'Estequiometria');
    console.log('PASSOU | Relatório de motivos, flashcards e revisão por conceito');
    await go('aprovacao','[data-curso]');
    const notas=await p.evaluate(()=>[
      Z.Aprovacao.calcular('PUCRS',[800,600,500,500,500,500]),
      Z.Aprovacao.calcular('UFRGS',Array(9).fill(700)),
      Z.Aprovacao.calcular('UFCSPA',Array(5).fill(680)),
      Z.Aprovacao.calcular('UFCSPA',[]),
      Z.Aprovacao.incidencia('PUCRS').every(x=>x.serie.length===2)
    ]);
    assert.deepEqual(notas,[640,700,680,null,true]);
    await el('[data-meta="0"]').fill('15');
    assert.match(await el('[data-ganho]').textContent(),/Natureza/);
    await el('[data-curso]').selectOption('UFCSPA');
    for (const nota of await el('[data-escore]').all()) await nota.fill('700');
    await el('[data-alvo]').fill('760');
    assert.match(await el('[data-nota-final]').textContent(),/Faltam 60/);
    await p.reload(); await el('[data-escore]').first().waitFor();
    assert.equal(await el('[data-curso]').inputValue(),'UFCSPA');
    console.log('PASSOU | Três fórmulas, metas, persistência e incidência');
    await go('perfil','[data-desafio]');
    await click('.perfil-opcoes summary'); await click('[data-avatar="Leitura"]');
    assert.match(await el('.prof-ava img').getAttribute('src'),/lendo/);
    await click('[data-desafio] details:last-child summary');
    await el('[data-grupo]').fill('Teste');
    await el('[data-apelido]').fill('Marco');
    const semana=await p.evaluate(()=>Store.week().from);
    const codigo={grupo:'Teste',semana,nome:'Colega',certas:8};
    await el('[data-codigo]').fill(JSON.stringify({...codigo,certas:11}));
    await click('[data-importar]'); assert.equal(await el('[data-ranking]').innerText(),'');
    for (let i=0;i<2;i++) {
      await el('[data-codigo]').fill(JSON.stringify(codigo)); await click('[data-importar]');
    }
    assert.equal(await el('[data-ranking] .estudo-row').count(),1);
    await click('[data-duelo]'); await el('.q-title').waitFor();
    assert(await p.evaluate(()=>Store.active().qids.length===10&&Store.active().qids.every(id=>Store.byId(id).dif!=='Fácil')));
    await p.evaluate(()=>{ const s=Store.active(); for (const id of s.qids) {const q=Store.byId(id);Store.answer(q,q.resposta,{sid:s.id});} });
    await go('perfil','[data-desafio]');
    await click('[data-desafio] details:last-child summary'); await click('[data-exportar]');
    assert.equal(JSON.parse(await el('[data-codigo]').inputValue()).certas,10);
    assert.equal(await el('[data-ranking] .estudo-row').count(),2);
    console.log('PASSOU | Avatar e duelo de dez questões, entrada inválida e placar sem duplicação');
    await p.evaluate(()=>Z.Sess.free(false));
    await go('questoes','.q-title');
    await click('.ajustes-q summary');
    await el('[data-ocultar]').check();
    assert(await el('.q-meta').isHidden());
    await el('[data-modo]').selectOption('treino');
    assert.equal(await el('[data-calculo]').count(),0);
    await el('[data-final]').check();
    await el('[data-tamanho]').fill('4'); await el('[data-limite]').fill('9');
    await click('[data-iniciar-modo]'); await el('.cad-head-r').waitFor();
    assert.deepEqual(await p.evaluate(()=>{ const id=Store.state.simId; return [Store.simQs(id).length,Store.sim(id).limite,Store.sim(id).done]; }),[4,540,false]);
    assert.deepEqual(p.errs.filter(s=>!s.includes('fonts.g')),[]);
    console.log('PASSOU | Modo sem pistas, tempo e correção ao final');
  }finally{ await b.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
