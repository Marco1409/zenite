/* ═══════════════════════════════════════════════════════════
   Zênite — página Simulados
   Gerado a partir do antigo js/pages.js; carregado como script clássico.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const {
  ARR, BANK, DOWN, IMG, LANG_NAME, Pages, Store, appFoot, appHeader,
  clock
} = Z;

/* ═════════════════════════ Simulados ═════════════════════════ */

const simStatus = e => {
  const m = Store.state.sims[e.id], total = Store.examQs(e.id).length;
  const prev = m && m.hist && m.hist.length ? ` · ${m.hist.length} ${m.hist.length === 1 ? 'entrega anterior' : 'entregas anteriores'}` : '';
  if (!m || (!m.done && !Object.keys(m.marks).length && !m.time)) return { k: '', t: prev ? 'Novo caderno' : 'Não iniciado', s: `${total} questões${prev}`, go: 'Fazer simulado' };
  if (m.done) return { k: 'done', t: `${m.right} de ${m.total}`, s: `Entregue · ${m.total - m.answered} em branco · ${clock(m.time)}`, go: 'Ver resultado' };
  const n = Object.keys(m.marks).length;
  return { k: 'going', t: 'Em andamento', s: `${n} de ${total} marcadas · ${clock(m.time)}`, go: 'Continuar' };
};

Pages.simulados = {
  title: 'Simulados — Zênite',
  html: () => `
  <div class="page">
    ${appHeader('simulados')}
    <main class="wrap">
      <section class="banner sim-banner tear-host" data-tearable data-frame>
        <canvas class="tear" aria-hidden="true"></canvas>
        <div class="kid" data-kid><img src="${IMG.pensando}" alt="Estudante pensando" width="1100" height="1100"></div>
        <div class="b-copy">
          <p class="eyebrow" data-a>Simulados</p>
          <h1 class="b-title serif" data-split>A prova, como <em>no caderno.</em></h1>
          <p class="b-sub" data-a>Duas colunas, linhas numeradas e cartão-resposta. Ou baixa o PDF original.</p>
        </div>
      </section>

      <section class="card cad-list">
        <div class="card-h">
          <h2 class="h2 serif" data-a>Cadernos</h2>
          <p class="cad-list-sub" data-a>O tempo corre só enquanto tu está no caderno, com a aba aberta; dá pra pausar. A correção só aparece quando tu entrega.</p>
        </div>
        <div class="cad-rows">
          ${BANK.provas.map(e => {
            const st = simStatus(e), ls = e.linguas || [];
            return `<article class="cad-row" data-a>
              <span class="pill vest-${e.vestibular.toLowerCase()}">${e.vestibular}</span>
              <div class="cad-row-t"><h3>${e.vestibular} ${e.ano}<span>${e.edicao}</span></h3><p>${e.curso}<i>/</i>${new Date(e.data + 'T12:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
              <div class="cad-row-l">${ls.length > 1 ? `<div class="chips" role="group" aria-label="Língua estrangeira" data-lang-of="${e.id}">${ls.map(l => `<button class="chip${Store.langFor(e.id) === l ? ' on' : ''}" data-l="${l}" aria-pressed="${Store.langFor(e.id) === l}">${LANG_NAME[l]}</button>`).join('')}</div>` : ls.length ? `<span class="cad-lang">${LANG_NAME[ls[0]]}</span>` : ''}</div>
              <div class="cad-row-s ${st.k}"><b>${st.t}</b><small>${st.s}</small></div>
              <div class="cad-row-a">
                ${e.pdf ? `<a class="cad-pdf" href="${e.pdf}" download>${DOWN}<span>Baixar PDF</span></a>` : ''}
                <button class="btn btn-blue" data-sim="${e.id}">${st.go} ${ARR}</button>
              </div>
            </article>`;
          }).join('')}
        </div>
        <p class="note" data-a>Ao entregar, cada marcação vira uma tentativa no teu histórico (em branco não conta como erro): +${Store.XP.acerto} XP por questão acertada pela primeira vez, +${Store.XP.simulado} XP na primeira entrega com metade ou mais respondida e +${Store.XP.prova} XP quando a prova inteira fica respondida.</p>
      </section>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    ctx.scene(root.querySelector('.sim-banner'), { mode: 0, paper: IMG.sky(), under: IMG.stars, zoom: 1.5, anchor: [.97, .98], fallbackBg: IMG.sky() });
    ctx.on(root.querySelector('.cad-rows'), 'click', e => {
      const l = e.target.closest('[data-lang-of] .chip');
      if (l) {
        if (l.classList.contains('on')) return;
        Store.setLang(l.dataset.l);
        root.querySelectorAll('[data-lang-of]').forEach(g => g.querySelectorAll('.chip').forEach(c => { const on = Store.langFor(g.dataset.langOf) === c.dataset.l; c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); }));
        gsap.fromTo(l, { scale: .92 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.5)' });
        ctx.toast(`Língua estrangeira: ${LANG_NAME[l.dataset.l].toLowerCase()}`);
        return;
      }
      const b = e.target.closest('[data-sim]');
      if (b) { Store.setSim(b.dataset.sim); ctx.go('#/caderno'); }
    });
  },
};

Object.assign(Z, {
  simStatus
});
})();
