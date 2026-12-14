(function () {
'use strict';
const Z = window.Z;
const { Store, treinar, nn, esc, diaCurto, ARR } = Z;
const intervalos = [1, 3, 7, 14, 30, 60, 90];

// Reconstrói a agenda a partir das respostas, inclusive de outras abas e simulados.
// Errar reinicia o intervalo. Repetir no mesmo dia não adianta várias etapas.
function calcular(lista, base) {
  const agenda = {};
  for (const a of lista.slice().sort((a,b) => a.at - b.at)) {
    const q = Store.byId(a.qid);
    if (!q || q.anulada || (a.legado && a.ok)) continue;
    const anterior = agenda[a.qid];
    let etapa = -1;
    if (a.ok) {
      etapa = anterior && anterior.dia === a.day ? Math.max(0, anterior.etapa)
        : Math.min(intervalos.length - 1, (anterior?.etapa ?? -1) + 1);
      if (a.extra?.confianca === 'chute') etapa = 0;
      if (a.extra?.confianca === 'duvida') etapa = Math.min(etapa, 1);
    }
    agenda[a.qid] = { dia: a.day, etapa, proxima: Store.addDays(a.day, etapa < 0 ? 0 : intervalos[etapa]) };
  }
  for (const [id, r] of Object.entries(base || {})) {
    const q = Store.byId(id);
    if (!q || q.anulada || !r.due) continue;
    // Preserva vencimentos anteriores da revisão básica quando forem mais próximos.
    if (!agenda[id]) agenda[id] = { etapa: r.box - 1, proxima: r.due };
    else if (r.due < agenda[id].proxima && r.box < 5) agenda[id].proxima = r.due;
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
  return { hoje, vencidas: todos.filter(x => x.proxima <= hoje), seguinte: todos.find(x => x.proxima > hoje) };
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
    <details><summary>Quando rever cada questão?</summary><p class="muted">Errou? A questão volta hoje. Depois de um acerto, os intervalos crescem de 1 até 90 dias. Um chute certo volta amanhã e uma dúvida volta em até 3 dias. A fila começa pelas mais antigas, em blocos de até 10.</p></details>
  </section>`;
}
function mount(root, ctx) {
  const box = root.querySelector('[data-agenda]');
  ctx.on(box, 'toggle', () => ctx.refresh(), true);
  ctx.on(root.querySelector('[data-fila]'), 'click', () => {
    const { hoje, vencidas } = fila();
    treinar(ctx, 'espacada:' + hoje, 'Revisão espaçada', vencidas.slice(0,10).map(x => x.id));
  });
}
const Agenda = { calcular, fila, html, mount };
Object.assign(Z, { Agenda });
})();
