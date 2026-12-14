(function () {
'use strict';
const Z = window.Z;
const { Store, treinar, nn, esc, diaCurto, ARR } = Z;
const intervalos = [1, 3, 7, 15, 30, 60, 90];

// Reconstrói a agenda a partir das respostas, inclusive de outras abas e simulados.
// Errar reinicia o intervalo. Repetir no mesmo dia não adianta várias etapas.
function calcular(lista, base) {
  const agenda = {};
  for (const a of lista.slice().sort((a,b) => a.at - b.at)) {
    const q = Store.byId(a.qid);
    if (!q || q.anulada || (a.legado && a.ok)) continue;
    const origem = a.extra?.revisa;
    const alvo = origem && Store.byId(origem);
    const ids = [a.qid];
    if (alvo && alvo.id!==q.id && alvo.materia===q.materia && alvo.conteudo===q.conteudo) ids.push(origem);
    for (const id of ids) {
      const anterior = agenda[id];
      let etapa = -1;
      if (a.ok) {
        etapa = anterior && anterior.dia === a.day ? Math.max(0, anterior.etapa)
          : Math.min(intervalos.length - 1, (anterior?.etapa ?? -1) + 1);
        if (a.extra?.confianca === 'chute') etapa = 0;
        if (a.extra?.confianca === 'duvida') etapa = Math.min(etapa, 1);
      }
      const aposErro = !a.ok || !!anterior?.aposErro;
      // Um atraso desloca a próxima revisão, preservando o intervalo entre os marcos.
      const dias = etapa < 0 ? 0 : aposErro && etapa>0 && etapa<6
        ? intervalos[etapa]-intervalos[etapa-1] : intervalos[etapa];
      agenda[id] = { dia:a.day, etapa, aposErro, proxima:Store.addDays(a.day,dias) };
    }
  }
  for (const [id, r] of Object.entries(base || {})) {
    const q = Store.byId(id);
    if (!q || q.anulada || !r.due) continue;
    // Só usa a agenda antiga se a tentativa não estiver mais no histórico.
    if (!agenda[id]) agenda[id] = { etapa: r.box - 1, proxima: r.due };

  }
  return agenda;
}
function fila() {
  const ext = Store.ext('revisao-espacada');
  const agenda = calcular(Store.query(), Store.data.srs);
  if (JSON.stringify(ext.agenda || {}) !== JSON.stringify(agenda)) {
    ext.agenda = agenda;
    Store.save();
  }
  const hoje = Store.dayKey();
  const todos = Object.entries(agenda).map(([id,r]) => ({ id, ...r })).sort((a,b) => a.proxima.localeCompare(b.proxima));
  const consolidados = new Set(todos.filter(x=>x.etapa>=4 && x.proxima>hoje).map(x=>Store.byId(x.id)).map(q=>q.materia+'|'+q.conteudo));
  for (const x of todos.filter(x=>x.etapa<4 || x.proxima<=hoje)) {
    const q=Store.byId(x.id);
    consolidados.delete(q.materia+'|'+q.conteudo);
  }
  return { hoje, consolidados:consolidados.size, vencidas: todos.filter(x => x.proxima <= hoje), seguinte: todos.find(x => x.proxima > hoje) };
}
function resumo() {
  const {hoje,vencidas,consolidados}=fila();
  const atraso=vencidas.filter(x=>x.proxima<hoje).length;
  const tempo=Math.ceil(Math.min(10,vencidas.length)*(Store.analyze(Store.query()).avgMs||150000)/60000);
  return `<section class="card estudo" data-agenda>
    <div class="card-h"><h2 class="h2 serif">Revisões de hoje</h2>
    ${vencidas.length?`<button class="btn btn-blue" data-variar>Começar revisão · ~${tempo} min ${ARR}</button>`:'<a class="link" href="#/revisao">Abrir revisão e cartões</a>'}</div>
    <div class="estudo-acoes"><span class="pill tone t-red">${atraso} em atraso</span><span class="pill tone t-orange">${vencidas.length-atraso} para hoje</span><span class="pill tone t-green">${nn(consolidados,'conceito consolidado','conceitos consolidados')}</span>
    <a class="link" href="#/aprovacao">Rumo à aprovação ↗</a></div></section>`;
}
function variacoes(vencidas) {
  const usados=new Set(vencidas.map(x=>x.id)), origens={};
  const ids=vencidas.slice(0,10).map(({id})=>{
    const outra=Z.Resolucao.similares(Store.byId(id)).find(x=>!usados.has(x.id) && !Store.latest(x.id));
    if (!outra) return id;
    usados.add(outra.id); origens[outra.id]=id;
    return outra.id;
  });
  return {ids,origens};
}
function html({ hoje, vencidas, seguinte }) {
  if (!vencidas.length && !seguinte) return '';
  const atraso = vencidas.filter(x => x.proxima < hoje).length;
  return `<section class="card estudo" data-agenda>
    <div class="card-h"><h2 class="h2 serif">Revisão espaçada</h2>
      ${vencidas.length ? `<button class="btn btn-blue" data-fila>Revisar agora (${Math.min(10,vencidas.length)}) ${ARR}</button>` : ''}</div>
    <p class="muted">${vencidas.length ? `${nn(vencidas.length,'questão para hoje','questões para hoje')}${atraso ? ' · ' + nn(atraso,'atrasada','atrasadas') : ''}.` : 'Fila de hoje concluída.'}
      ${seguinte ? 'Próxima revisão em ' + diaCurto(seguinte.proxima) + '.' : ''}</p>
    ${vencidas.length ? `<details><summary>Ver a fila em ordem de vencimento</summary>
      ${vencidas.map(x => {
        const q = Store.byId(x.id);
        return `<div class="estudo-row"><div><b>${esc(q.materia)} · ${esc(q.conteudo)}</b>
          <small>${q.vest} ${q.ano} · Questão ${q.n}</small></div><span>${x.proxima === hoje ? 'Hoje' : 'Desde ' + diaCurto(x.proxima)}</span></div>`;
      }).join('')}</details>` : ''}
    ${vencidas.length?'<button class="link" data-variar>Variar com questões inéditas do mesmo conteúdo</button>':''}
    <details><summary>Quando rever cada questão?</summary><p class="muted">Errou? A questão volta hoje. Depois da correção, revisa nos dias 1, 3, 7, 15, 30 e 60 se cumprir a agenda. Se atrasar, o intervalo conta do dia em que revisou. Um chute certo volta amanhã e uma dúvida volta em até 3 dias. A fila começa pelas mais antigas, em blocos de até 10.</p></details>
  </section>`;
}
function mount(root, ctx) {
  const box = root.querySelector('[data-agenda]');
  ctx.on(root.querySelector('[data-variar]'),'click',()=>{
    const {hoje,vencidas}=fila(), {ids,origens}=variacoes(vencidas);
    if (!ids.length) return ctx.toast('A fila já está em dia.');
    const sessao=Store.openSession({kind:'revisao',key:'variar:'+hoje+':'+ids.join(','),title:'Revisão por conceito',qids:ids});
    const dados=Store.ext('revisao-espacada');
    if (!dados.origens) dados.origens={};
    dados.origens[sessao.s.id]=origens;
    Store.save();
    Z.startSession(ctx,sessao);
  });
  ctx.on(box, 'toggle', () => ctx.refresh(), true);
  ctx.on(root.querySelector('[data-fila]'), 'click', () => {
    const { hoje, vencidas } = fila();
    treinar(ctx, 'espacada:' + hoje, 'Revisão espaçada', vencidas.slice(0,10).map(x => x.id));
  });
}
const Agenda = { calcular, fila, html, mount, resumo, variacoes };
Object.assign(Z, { Agenda });
})();
