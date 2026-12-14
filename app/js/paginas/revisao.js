/* ═══════════════════════════════════════════════════════════
   Zênite — página Revisão
   Gerado a partir do antigo js/pages.js; carregado como script clássico.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const {
  ARR, Agenda, CHEV, CadernoErros, IMG, MAT_ORDER, NE, Pages, SEP, Sess, Store, appFoot,
  appHeader, bar, dateLong, dm, esc, nn, reviewGroups, startSession
} = Z;

/* ═════════════════════════ Revisão ═════════════════════════ */
Pages.revisao = {
  title: 'Revisão — Zênite',
  st: { by: 'cont', sort: 'erros' },
  html: () => {
    const items = Store.reviewItems(), st = Pages.revisao.st;
    const done = Store.state.missions.erros, nSaved = Object.keys(Store.state.saved).filter(id => Store.byId(id)).length;
    const fila = Agenda.fila();
    const head = `
      <section class="p-head">
        <div>
          <p class="eyebrow" data-a>Revisão${SEP}${dateLong}</p>
          <h1 class="p-title serif" data-split>O que revisar <em>hoje?</em></h1>
        </div>
        <a href="#/desempenho" class="btn btn-dark" style="width:219px;margin-bottom:8px" data-a>Ver desempenho ${ARR}</a>
      </section>`;
    if (!items.length) return `
  <div class="page">
    ${appHeader('revisao')}
    <main class="wrap">
      ${head}
      <section class="rev-banner" data-frame>
        <div class="navy-panel">
          <p class="eyebrow">Revisão${SEP}sem erros pendentes</p>
          <h2 class="serif">${fila.vencidas.length ? 'Hora de relembrar' : 'Tudo em dia!'}</h2>
          <p>${fila.vencidas.length ? 'Tem questões na fila de revisão espaçada logo abaixo.' : 'Quando tu errar uma questão, ela vai aparecer aqui para revisar.'}</p>
          <div class="acts"><button class="btn btn-navy" data-free>Resolver questões ${ARR}</button>${nSaved ? `<button class="btn btn-ghost-navy" data-saved>Questões salvas (${nSaved})</button>` : ''}</div>
        </div>
        <div class="tear-host rev-img" data-tearable>
          <canvas class="tear" aria-hidden="true"></canvas>
          <div class="kid" data-kid><img src="${IMG.comemora}" alt="Estudante comemorando" width="1100" height="1100"></div>
        </div>
      </section>
      ${Agenda.html(fila)}
      ${Z.Cartoes.html()}
      ${CadernoErros.html()}
    </main>
    ${appFoot()}
  </div>`;
    const top = reviewGroups('cont').sort((a, b) => b.erros - a.erros || b.last - a.last)[0];
    const plan = Math.min(5, top.n);
    return `
  <div class="page">
    ${appHeader('revisao')}
    <main class="wrap">
      ${head}
      <section class="rev-banner" data-frame>
        <div class="navy-panel">
          <p class="eyebrow">${esc(top.mat)}${SEP}${nn(top.n, 'questão pendente', 'questões pendentes')}</p>
          <h2 class="serif">${esc(top.cont)}</h2>
          <p>${nn(top.erros, 'erro', 'erros')} em ${nn(top.tries, 'tentativa', 'tentativas')}. Última em ${dm(top.last)}. Refaz ${plan === 1 ? 'a questão' : `as ${plan} questões`} que tu errou.</p>
          <div class="acts"><button class="btn btn-navy" data-rev-mat="${esc(top.mat)}" data-rev-cont="${esc(top.cont)}">Revisar agora ${ARR}</button><span class="xp">+${Store.XP.revisao} XP por acerto</span></div>
        </div>
        <div class="tear-host rev-img" data-tearable>
          <canvas class="tear" aria-hidden="true"></canvas>
          <div class="kid" data-kid><img src="${IMG.lendo}" alt="Estudante lendo um livro" width="1100" height="1100"></div>
        </div>
      </section>

      <section class="card next-card">
        <div class="next-head">
          <h2 class="h2 serif" data-a>Esperando revisão <small class="muted">${nn(items.length, 'questão', 'questões')}</small></h2>
          <div class="goal" data-a><div class="row"><span>Meta do dia</span><span>${done} de 5 erros revisados</span></div>${bar(Math.min(1, done / 5))}</div>
        </div>
        <div class="rev-tools" data-a>
          <div class="chips" role="group" aria-label="Agrupar por" data-by>${[['cont', 'Por conteúdo'], ['mat', 'Por disciplina']].map(([k, l]) => `<button class="chip${st.by === k ? ' on' : ''}" data-v="${k}">${l}</button>`).join('')}</div>
          <label class="select rev-sort"><span class="sr">Ordenar</span><select data-sort>${[['erros', 'Mais erros'], ['recente', 'Mais recentes'], ['tentativas', 'Mais tentativas'], ['nome', 'Disciplina']].map(([k, l]) => `<option value="${k}"${st.sort === k ? ' selected' : ''}>${l}</option>`).join('')}</select>${CHEV}</label>
        </div>
        <ol class="next-list" data-list>${revRows(st)}</ol>
        <div class="rev-more" data-a>
          <button class="btn btn-blue" data-all>Revisar todas (${items.length > 10 ? '10 por vez' : items.length}) ${ARR}</button>
          <button class="link-ne" data-wrong><span>Questões erradas</span>${NE}</button>
          ${nSaved ? `<button class="link-ne" data-saved><span>Questões salvas (${nSaved})</span>${NE}</button>` : ''}
        </div>
        <p class="note">Uma questão sai daqui quando tu acerta ela de novo. A primeira tentativa continua no histórico e na taxa principal.</p>
      </section>
      ${Agenda.html(fila)}
      ${Z.Cartoes.html()}
      ${CadernoErros.html()}
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    ctx.scene(root.querySelector('.rev-img'), { mode: 1, paper: IMG.sky(), under: IMG.stars, zoom: 1.04, anchor: [.62, .5], fallbackBg: IMG.sky() });
    Agenda.mount(root, ctx);
    Z.Cartoes.mount(root,ctx);
    CadernoErros.mount(root, ctx);
    const st = Pages.revisao.st, listEl = root.querySelector('[data-list]');
    const repaint = () => { listEl.innerHTML = revRows(st); gsap.from(listEl.children, { autoAlpha: 0, y: 8, duration: .45, stagger: .03, ease: 'expo.out' }); ctx.refresh(); };
    ctx.on(root.querySelector('[data-by]'), 'click', e => {
      const b = e.target.closest('.chip'); if (!b || b.classList.contains('on')) return;
      b.parentElement.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
      st.by = b.dataset.v; repaint();
    });
    ctx.on(root.querySelector('[data-sort]'), 'change', e => { st.sort = e.target.value; repaint(); });
    ctx.on(root, 'click', e => {
      const r = e.target.closest('[data-rev-mat]');
      if (r) return startSession(ctx, Sess.review(r.dataset.revMat, r.dataset.revCont || null), 'Essa revisão já está em dia');
      if (e.target.closest('[data-all]')) return startSession(ctx, Sess.review(null, null, 10));
      if (e.target.closest('[data-wrong]')) return startSession(ctx, Sess.wrong());
      if (e.target.closest('[data-saved]')) return startSession(ctx, Sess.saved(), 'Nenhuma questão salva');
      if (e.target.closest('[data-free]')) return startSession(ctx, Sess.free(true));
    });
  },
};
function revRows(st) {
  const open = new Set(Store.openSessions().filter(s => s.kind === 'revisao').map(s => s.key));
  const g = reviewGroups(st.by);
  const sorters = { erros: (a, b) => b.erros - a.erros || b.last - a.last, recente: (a, b) => b.last - a.last, tentativas: (a, b) => b.tries - a.tries, nome: (a, b) => MAT_ORDER.indexOf(a.mat) - MAT_ORDER.indexOf(b.mat) || String(a.cont).localeCompare(String(b.cont), 'pt-BR') };
  return g.sort(sorters[st.sort] || sorters.erros).map((x, i) => {
    const going = open.has(`rev:${x.mat}:${x.cont || '*'}`);
    return `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(x.cont || x.mat)}${x.cont ? `<small>${esc(x.mat)}</small>` : ''}</h3><span class="d">última em ${dm(x.last)}</span><span class="pill dif tone t-${going ? 'blue' : 'orange'}">${going ? 'Em revisão' : 'Pendente'}</span><span class="e">${nn(x.n, 'questão', 'questões')} · ${nn(x.erros, 'erro', 'erros')} · ${nn(x.tries, 'tentativa', 'tentativas')}</span><button class="link-ne" data-rev-mat="${esc(x.mat)}" data-rev-cont="${esc(x.cont || '')}"><span>${going ? 'Continuar' : 'Revisar'}</span>${NE}</button></li>`;
  }).join('');
}

Object.assign(Z, {
  revRows
});
})();
