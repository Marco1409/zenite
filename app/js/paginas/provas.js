/* ═══════════════════════════════════════════════════════════
   Zênite — página Provas
   Gerado a partir do antigo js/pages.js; carregado como script clássico.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const {
  ARR, BANK, IMG, NE, Pages, SEP, SORT, Store, YEARS, appFoot, appHeader,
  bar, examName, examOf, startSession
} = Z;

/* ═════════════════════════ Provas ═════════════════════════ */
const applied = e => e.data ? new Date(e.data + 'T12:00').toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' }).replace('.', '').replace(' de ', '/') : '';
const examRow = e => {
  const pr = Store.examProgress(e.id);
  return { id: e.id, y: e.ano, v: e.vestibular, ed: `${e.edicao}<i>/</i>${e.curso}`, ap: applied(e), p: pr.p, pr };
};
Pages.provas = {
  title: 'Provas anteriores — Zênite',
  html: () => {
    const rows = BANK.provas.map(examRow);
    const now = rows.find(r => r.pr.s && !r.pr.done) || rows.find(r => r.p === 0) || rows[0];
    const e = now && examOf(now.id);
    const st = r => r.pr.done ? 'done' : r.p > 0 ? 'going' : 'new';
    return `
  <div class="page">
    ${appHeader('provas')}
    <main class="wrap">
      <section class="p-head">
        <div>
          <p class="eyebrow" data-a>Acervo${SEP}Vestibulares ${YEARS[0]}${YEARS[1] !== YEARS[0] ? ` e ${YEARS[1]}` : ''}${SEP}${BANK.provas.length} provas</p>
          <h1 class="p-title serif" data-split>Provas <em>anteriores</em></h1>
        </div>
        <div class="p-right" data-a>
          <div class="chips" data-f role="group" aria-label="Vestibular"><button class="chip on" data-v="all">Todas</button><button class="chip" data-v="UFRGS">UFRGS</button><button class="chip" data-v="PUCRS">PUCRS</button></div>
        </div>
      </section>

      <section class="exam-banner tear-host" data-tearable data-frame aria-label="${now && st(now) === 'going' ? 'Prova em andamento' : 'Próxima prova'}">
        <canvas class="tear" aria-hidden="true"></canvas>
        <div class="exam-copy">
          ${e ? `<p class="eyebrow" data-a>${{ going: 'Em andamento', done: 'Concluída', new: 'Pra começar' }[st(now)]}</p>
          <h2 class="serif" data-split>${examName(e)}</h2>
          <p data-a>${e.edicao}<i>/</i>aplicada em ${now.ap}<i>/</i>${now.p > 0 ? `${now.pr.answered} de ${now.pr.total} questões` : `${now.pr.total} questões`}</p>
          <button class="btn btn-white" data-a data-open="${e.id}">${{ going: 'Continuar prova', done: 'Refazer', new: 'Começar' }[st(now)]} ${ARR}</button>` : ''}
        </div>
      </section>

      <section class="card ed-card">
        <div class="card-h">
          <h2 class="h2 serif" data-a>Por edição</h2>
          <button class="sort" data-sort data-a>Mais recentes primeiro ${SORT}</button>
        </div>
        <div class="ed-table" role="table" aria-label="Provas por edição">
          <div class="ed-row ed-th" role="row" data-a><span role="columnheader">ANO</span><span role="columnheader">VESTIBULAR</span><span role="columnheader">EDIÇÃO</span><span role="columnheader">PROGRESSO</span><span role="columnheader">SITUAÇÃO</span><span></span></div>
          <div class="ed-rows" role="rowgroup"></div>
        </div>
        <p class="note" data-a>O ano é o do vestibular (ingresso); a data de aplicação aparece embaixo. O progresso de cada prova conta só as questões respondidas dentro dela. As da PUCRS usam o gabarito oficial e as anuladas contam como acerto; as da UFRGS usam o gabarito do Zênite até sair o oficial.</p>
      </section>
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    ctx.scene(root.querySelector('.exam-banner'), {
      mode: 2, paper: IMG.athena(), paper2: IMG.sky(), under: IMG.stars, zoom: 1.02, anchor: [.5, 1], sweep: true, sweepDelay: 450, fallbackBg: IMG.athena(),
    });
    const st = { f: 'all', asc: false };
    const rowsEl = root.querySelector('.ed-rows');
    const sortBtn = root.querySelector('[data-sort]');
    const rowHTML = e => {
      const s = e.pr.done ? ['done', 'Concluída', 'Refazer'] : e.p > 0 ? ['going', 'Em andamento', 'Continuar'] : ['', 'Não iniciada', 'Começar'];
      return `<div class="ed-row" role="row"><span class="ed-y" role="cell">${e.y}<small>aplicada em ${e.ap}</small></span><span class="ed-v" role="cell">${e.v}</span><span class="ed-e" role="cell">${e.ed}</span>
        <span class="ed-p" role="cell">${bar(e.p, e.pr.done ? 'done' : '')}<span>${e.pr.answered}/${e.pr.total}</span></span>
        <span class="ed-s ${s[0]}" role="cell">${s[1]}${!e.pr.done ? `<small>${Store.state.examsDone[e.id] ? 'XP da prova já ganho' : `+${Store.XP.prova} XP ao concluir`}</small>` : `<small>${e.pr.right} de ${e.pr.total} certas</small>`}</span>
        <button class="link-ne" role="cell" data-open="${e.id}"><span>${s[2]}</span>${NE}</button></div>`;
    };
    const list = () => { let l = BANK.provas.map(examRow).filter(r => st.f === 'all' || r.v === st.f); if (st.asc) l = l.slice().reverse(); return l; };
    const render = animate => {
      const l = list();
      rowsEl.innerHTML = l.length ? l.map(rowHTML).join('') : `<div class="ed-empty"><b>Ainda não tem prova da ${st.f} no banco.</b></div>`;
      if (animate) {
        gsap.from(rowsEl.children, { autoAlpha: 0, y: 14, duration: .7, stagger: .045, ease: 'expo.out' });
        rowsEl.querySelectorAll('.bar>i').forEach((b, i) => gsap.fromTo(b, { '--v': 0 }, { '--v': parseFloat(b.style.getPropertyValue('--v')), duration: 1.2, ease: 'expo.out', delay: .1 + i * .04 }));
      }
    };
    render(false);
    rowsEl.querySelectorAll('.ed-row').forEach(r => r.setAttribute('data-a', ''));
    const swap = () => gsap.to(rowsEl.children, { autoAlpha: 0, y: -8, duration: .22, stagger: .02, ease: 'power2.in', onComplete: () => render(true) });
    ctx.on(root.querySelector('[data-f]'), 'click', e => {
      const b = e.target.closest('.chip');
      if (!b || b.classList.contains('on')) return;
      b.parentElement.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
      st.f = b.dataset.v; swap();
    });
    ctx.on(sortBtn, 'click', () => {
      st.asc = !st.asc;
      sortBtn.classList.toggle('asc', st.asc);
      sortBtn.firstChild.textContent = st.asc ? 'Mais antigas primeiro ' : 'Mais recentes primeiro ';
      swap();
    });
    ctx.on(root, 'click', e => {
      const b = e.target.closest('[data-open]');
      if (!b) return;
      const pr = Store.examProgress(b.dataset.open);
      startSession(ctx, Store.openExam(b.dataset.open, pr.done));
    });
  },
};

Object.assign(Z, {
  applied, examRow
});
})();
