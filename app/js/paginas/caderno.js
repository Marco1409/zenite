/* ═══════════════════════════════════════════════════════════
   Zênite — página Caderno (simulado no formato do caderno impresso)
   Gerado a partir do antigo js/pages.js; carregado como script clássico.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const {
  ARR, BANK, DOWN, LANG_NAME, LETTERS, Pages, SEP, Store, appFoot,
  appHeader, bar, blockHTML, clock, esc, examName, examOf, limTxt, norm,
  pad2, pct, ranges
} = Z;

/* ── the caderno: the exam laid out like the printed booklet ── */
/* oficial, do Zênite, ou oficial só em parte (questões com gabarito: 'oficial') */
const gabTxt = qs => { const n = qs.filter(q => q.gabarito === 'oficial' || (examOf(q.prova) || {}).gabarito === 'oficial').length; return n === qs.length ? 'gabarito oficial' : n ? `gabarito oficial em ${n} de ${qs.length}` : 'gabarito do Zênite'; };
/* o simulado aberto: o escolhido (prova ou montado), senão uma prova em andamento, senão a primeira */
const cadSim = () => {
  const S = Store.state, ok = id => id && Store.simInfo(id) && !(S.sims[id] && S.sims[id].arquivado);
  return ok(S.simId) ? S.simId : (BANK.provas.find(e => S.sims[e.id] && !S.sims[e.id].done) || BANK.provas[0] || {}).id;
};
const cadExam = () => examOf(cadSim());
const LIMITES = [3600, 7200, 10800, 14400, 16200, 18000];

/* every piece of the booklet, in reading order; k = keep with the next piece */
/* num: número mostrado (a prova usa o do caderno; o montado numera de 1); orig: mostra de que prova veio */
function cadUnits(qs, num = q => q.n, orig = false) {
  const U = [], put = (h, k) => U.push({ h, k: !!k });
  const uses = {};
  qs.forEach(q => q.texto.forEach(t => (uses[t] = uses[t] || []).push(num(q))));
  const seen = new Set();
  let mat = null;
  qs.forEach(q => {
    const e = examOf(q.prova), pend = !orig && e && e.pendente ? e.pendente.questoes : [];
    if (pend.length && q.n === pend[pend.length - 1] + 1) put(`<p class="cad-pend">Questões ${ranges(pend)}: ainda não estão no banco. ${esc(e.pendente.motivo)}.</p>`);
    if (q.materia !== mat) { mat = q.materia; put(`<h3 class="cad-sec">${mat}</h3>`, 1); }
    q.texto.forEach(id => {
      const t = BANK.textos[id];
      if (!t || seen.has(id)) return;
      seen.add(id);
      const ns = uses[id];
      put(`<p class="cad-instr"><b>Instrução:</b> ${ns.length > 1 ? `As questões ${ranges(ns)} estão relacionadas` : `A questão ${pad2(ns[0])} está relacionada`} ao texto abaixo.</p>`, 1);
      const key = x => norm(x).replace(/[^a-z0-9]/g, '').slice(0, 24);
      if (t.title && !(t.lines[0] && key(t.lines.slice(0, 2).join(' ')).startsWith(key(t.title)))) put(`<p class="cad-ttl">${t.title}</p>`, 1);
      if (t.intro) put(`<p class="cad-intro">${t.intro}</p>`, 1);
      if (t.author) put(`<p class="cad-by">${t.author}</p>`, 1);
      if (t.img) put(`<figure class="cad-fig"><img src="${t.img}" alt=""></figure>`);
      t.lines.forEach((l, i) => {
        if (t.numbered) put(`<div class="cad-ln"><i>${(i + 1) % 5 === 0 ? pad2(i + 1) : ''}</i><span>${l}</span></div>`, i === 0);
        else if (t.verse) put(`<p class="cad-vs">${l || '&nbsp;'}</p>`, i === 0);
        else put(`<p class="cad-pr">${l}</p>`, i === 0);
      });
      if (t.nota) put(`<p class="cad-note">${t.nota}</p>`);
      if (t.src) put(`<p class="cad-src">${t.src}</p>`);
    });
    const [b0, ...bs] = q.enunciado;
    const src = orig && examOf(q.prova) ? `<small class="cad-orig">${examName(examOf(q.prova))} · questão ${pad2(q.n)}</small>` : '';
    put(`<div class="cad-q" id="cq-${q.id}"><b class="cad-n">${pad2(num(q))}.</b>${src}${b0 ? blockHTML(b0) : ''}</div>`, 1);
    bs.forEach(b => put(`<div class="cad-qb">${blockHTML(b)}</div>`, 1));
    put(`<div class="cad-opts" data-q="${q.id}">${q.alternativas.map((t, i) => `<button class="cad-opt${t.startsWith('<img') ? ' img' : ''}" data-i="${i}" aria-pressed="false"><span class="bub">${LETTERS[i]}</span><span class="t">${t}</span></button>`).join('')}</div>`);
  });
  return U;
}

Pages.caderno = {
  title: 'Simulado — Zênite',
  html: () => {
    const id = cadSim(), info = id && Store.simInfo(id);
    if (!info) return `<div class="page">${appHeader('simulados')}<main class="wrap"><p class="cad-wait">Nenhuma prova no banco ainda.</p></main>${appFoot()}</div>`;
    const e = info.prova, qs = Store.simQs(id), lg = e ? Store.langFor(e.id) : null, m = Store.sim(id);
    const lims = [...new Set([m.limite, e && e.duracao ? e.duracao * 60 : null, ...LIMITES].filter(Boolean))].sort((a, b) => a - b);
    return `
  <div class="page cad-page">
    ${appHeader('simulados')}
    <main class="wrap">
      <section class="p-head cad-head">
        <div>
          <p class="eyebrow" data-a><a href="#/simulados">Simulados</a>${SEP}${e ? `${e.vestibular} ${e.ano}${SEP}${e.edicao}` : `Montado${SEP}${esc(info.sub)}`}</p>
          <h1 class="p-title serif" data-split>${e ? `${e.vestibular} <em>${e.ano}</em>` : `<em>${esc(info.titulo)}</em>`}</h1>
        </div>
        <p class="cad-head-r" data-a>${qs.length} questões${lg ? `<i>/</i>${LANG_NAME[lg]}` : ''}<i>/</i>${gabTxt(qs)}</p>
      </section>
      <div class="cad">
        <div class="cad-sheets" data-sheets aria-label="Caderno de questões"><p class="cad-wait">Montando o caderno…</p></div>
        <aside class="cad-side" data-side aria-label="Cartão-resposta">
          <div class="cad-card">
            <div class="cad-time"><span data-clock-l>Tempo de prova</span><b data-clock>0:00:00</b><button class="link cad-pause" data-pause>Pausar</button></div>
            <label class="cad-lim"><span>Limite</span><select data-limit aria-label="Limite de tempo"${m.done ? ' disabled' : ''}><option value="">Sem limite</option>${lims.map(s => `<option value="${s}"${m.limite === s ? ' selected' : ''}>${limTxt(s)}${e && e.duracao && s === e.duracao * 60 ? ' (oficial)' : ''}</option>`).join('')}</select></label>
            <div class="cad-count"><span data-cnt></span><div class="cad-prog"><i></i></div></div>
            <div class="cad-res" data-res hidden></div>
            <p class="cad-card-h">Cartão-resposta</p>
            <div class="cad-grid" data-grid>${qs.map((q, i) => `<button data-go="${q.id}" aria-label="Questão ${e ? q.n : i + 1}"><i>${pad2(e ? q.n : i + 1)}</i><b></b></button>`).join('')}</div>
            <div class="cad-acts">
              <button class="btn btn-blue btn-full" data-hand>Entregar prova ${ARR}</button>
              <div class="cad-links">${e && e.pdf ? `<a href="${e.pdf}" download>${DOWN}<span>Baixar PDF</span></a>` : ''}<a href="#/simulados">Sair do caderno</a></div>
            </div>
          </div>
        </aside>
        <button class="cad-fab" data-fab aria-expanded="false"><span data-fab-t></span><b data-fab-c></b></button>
      </div>
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    const id = cadSim(), info = id && Store.simInfo(id);
    if (!info) return;
    Store.setSim(id);
    const e = info.prova, qs = Store.simQs(id), byId = Object.fromEntries(qs.map(q => [q.id, q]));
    const numOf = Object.fromEntries(qs.map((q, i) => [q.id, e ? q.n : i + 1])), num = q => numOf[q.id];
    let m = Store.sim(id);
    const $ = s => root.querySelector(s);
    const sheets = $('[data-sheets]'), side = $('[data-side]'), grid = $('[data-grid]'), clockEl = $('[data-clock]'), resEl = $('[data-res]'), hand = $('[data-hand]'), fab = $('[data-fab]');
    const units = cadUnits(qs, num, !e);
    const head = e ? `<span><b>${e.vestibular}</b> – Vestibular ${e.ano}</span><span>${e.edicao}</span>` : `<span><b>Zênite</b> – Simulado montado</span><span>${esc(info.titulo)}</span>`;

    /* ── lay the pieces out on A4 sheets with two columns (one column on phones) ── */
    let laid = 0;
    const layout = () => {
      const anchor = [...sheets.querySelectorAll('.cad-q')].find(x => x.getBoundingClientRect().bottom > 90);
      const keepY = anchor && anchor.getBoundingClientRect().top;
      const W = sheets.clientWidth;
      laid = W;
      sheets.innerHTML = '';
      const nodes = units.map(u => { const d = document.createElement('div'); d.innerHTML = u.h; return d.firstElementChild; });
      if (W < 700) {
        const one = document.createElement('div');
        one.className = 'cad-sheet flow';
        one.innerHTML = `<header class="cad-ph">${head}</header><div class="cad-col"></div>`;
        sheets.appendChild(one);
        nodes.forEach(n => one.lastChild.appendChild(n));
      } else {
        const H = Math.round(W * 1.414);
        let page = 0, col = null, cols = [];
        const newPage = () => {
          page++;
          const p = document.createElement('section');
          p.className = 'cad-sheet';
          p.style.height = H + 'px';
          p.innerHTML = `<header class="cad-ph">${head}</header><div class="cad-cols"><div class="cad-col"></div><div class="cad-col"></div></div><footer class="cad-pf">${page}</footer>`;
          sheets.appendChild(p);
          cols = [...p.querySelectorAll('.cad-col')];
          col = cols[0];
        };
        const next = () => { if (col === cols[0]) col = cols[1]; else newPage(); };
        const over = () => col.scrollHeight > col.clientHeight + 1;
        newPage();
        /* groups: a piece marked k stays with the one after it */
        const groups = [];
        let g = [];
        units.forEach((u, i) => { g.push(nodes[i]); if (!u.k) { groups.push(g); g = []; } });
        if (g.length) groups.push(g);
        groups.forEach(gr => {
          const had = col.children.length;
          gr.forEach(n => col.appendChild(n));
          if (!over()) return;
          if (had) { next(); gr.forEach(n => col.appendChild(n)); if (!over()) return; }
          /* too tall for one column: let it run piece by piece */
          gr.forEach(n => { col.appendChild(n); if (over() && col.children.length > 1) { next(); col.appendChild(n); } });
        });
      }
      paint();
      if (anchor) { const a = document.getElementById(anchor.id); if (a) window.scrollBy(0, a.getBoundingClientRect().top - keepY); }
      ctx.refresh();
    };

    /* ── marks, answer sheet, result ── */
    const right = q => q.anulada ? -1 : q.resposta;
    function paint() {
      const done = m.done, n = Object.keys(m.marks).length;
      sheets.querySelectorAll('.cad-opts').forEach(box => {
        const q = byId[box.dataset.q], a = m.marks[q.id];
        box.classList.toggle('graded', done);
        box.querySelectorAll('.cad-opt').forEach(o => {
          const i = +o.dataset.i, on = a === i;
          o.classList.toggle('on', on);
          o.setAttribute('aria-pressed', String(on));
          o.classList.toggle('ok', done && (q.anulada ? on : i === q.resposta));
          o.classList.toggle('bad', done && on && !Store.isRight(q, i));
          o.disabled = done;
        });
        const q0 = document.getElementById('cq-' + q.id);
        if (q0) q0.dataset.st = done ? (a === undefined ? 'blank' : Store.isRight(q, a) ? 'ok' : 'bad') : '';
      });
      grid.querySelectorAll('[data-go]').forEach(b => {
        const q = byId[b.dataset.go], a = m.marks[q.id];
        b.querySelector('b').textContent = a === undefined ? '' : LETTERS[a];
        b.className = a === undefined ? (done ? 'blank' : '') : done ? (Store.isRight(q, a) ? 'ok' : 'bad') : 'on';
        b.title = done && a === undefined ? `Em branco · gabarito ${q.anulada ? 'anulada' : LETTERS[right(q)]}` : done && !Store.isRight(q, a) ? `Gabarito ${LETTERS[right(q)]}` : '';
      });
      $("[data-cnt]").textContent = done ? `${n} de ${qs.length} marcadas · entregue` : `${n} de ${qs.length} marcadas`;
      side.querySelector('.cad-prog>i').style.transform = `scaleX(${n / qs.length})`;
      $('[data-fab-t]').textContent = done ? `${m.right} de ${m.total} acertos` : `${n} de ${qs.length} marcadas`;
      hand.hidden = done;
      resEl.hidden = !done;
      if (done) resEl.innerHTML = resultHTML();
    }
    /* entregas anteriores deste simulado */
    const histTxt = () => {
      const h = Store.simHist(id);
      if (h.length < 2) return '';
      const prev = h.slice(0, -1), best = Math.max(...prev.map(x => x.right)), last = prev[prev.length - 1];
      const d = m.right - last.right;
      return `<p class="cad-hist">${h.length}ª entrega · ${d > 0 ? `+${d} em relação à anterior` : d < 0 ? `${d} em relação à anterior` : 'igual à anterior'} · melhor antes: ${best} de ${last.total}</p>`;
    };
    const resultHTML = () => {
      const mats = [...new Set(qs.map(q => q.materia))].map(mt => {
        const l = qs.filter(q => q.materia === mt), r = l.filter(q => Store.isRight(q, m.marks[q.id])).length;
        return `<li><span>${mt}</span>${bar(r / l.length, r / l.length >= .6 ? 'done' : '')}<b>${r}/${l.length}</b></li>`;
      }).join('');
      return `<p class="eyebrow">Resultado</p><p class="cad-score serif"><b>${m.right}</b> de ${m.total}</p>
        <p class="cad-score-s">${m.answered ? `${pct(m.right / m.answered)}% das respondidas` : 'Nenhuma respondida'} · ${m.total - m.answered} em branco (não contam como erro) · ${clock(m.time)}${m.limite ? ` de ${limTxt(m.limite)}${m.estouro ? `, passou ${clock(m.estouro)}` : ''}` : ''}</p>
        <ul class="cad-mats">${mats}</ul>${histTxt()}
        <p class="cad-legend"><i class="ok"></i>certa<i class="bad"></i>errada<i class="blank"></i>em branco</p>
        <button class="btn btn-dark btn-full" data-redo>Refazer o simulado ${ARR}</button>`;
    };

    ctx.on(sheets, 'click', ev => {
      const o = ev.target.closest('.cad-opt');
      if (!o || m.done) return;
      const q = o.closest('.cad-opts').dataset.q;
      m = Store.mark(id, q, +o.dataset.i);
      paint();
      if (o.classList.contains('on')) gsap.fromTo(o.querySelector('.bub'), { scale: .6 }, { scale: 1, duration: .55, ease: 'back.out(3)' });
      disarm();
    });
    const goTo = id => { const el = document.getElementById('cq-' + id); if (el) ctx.scrollTo(el, -110); };
    ctx.on(grid, 'click', ev => { const b = ev.target.closest('[data-go]'); if (b) { goTo(b.dataset.go); closeSide(); } });

    /* handing in asks twice when there are blanks */
    let armed = 0;
    const disarm = () => { if (armed) { clearTimeout(armed); armed = 0; hand.firstChild.textContent = 'Entregar prova '; hand.classList.remove('armed'); } };
    ctx.on(hand, 'click', () => {
      const blank = qs.length - Object.keys(m.marks).length;
      if (blank && !armed) {
        hand.firstChild.textContent = `${blank} em branco. Entregar? `;
        hand.classList.add('armed');
        armed = setTimeout(disarm, 4000);
        return;
      }
      disarm();
      const res = Store.finishSim(id);
      m = Store.sim(id);
      limSel.disabled = true;
      Store.clock.stop('caderno');
      paint();
      gsap.from(resEl, { autoAlpha: 0, y: 14, duration: .8, ease: 'expo.out' });
      gsap.from(sheets.querySelectorAll('.cad-opt.ok, .cad-opt.bad'), { scale: .97, duration: .6, stagger: .004, ease: 'expo.out' });
      ctx.toast(`Prova entregue: ${res.right} de ${res.total}`);
      if (res.events.length) ctx.reward(res.events, resEl);
    });
    ctx.on(side, 'click', ev => {
      if (!ev.target.closest('[data-redo]')) return;
      m = Store.resetSim(id);
      Store.clock.start('caderno');
      limSel.disabled = false;
      avisou = false;
      paintClock();
      paint();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      ctx.toast('Caderno limpo. Boa prova!');
    });

    /* phones: the answer sheet opens from a button at the bottom */
    const closeSide = () => { side.classList.remove('open'); fab.setAttribute('aria-expanded', 'false'); };
    ctx.on(fab, 'click', () => { const o = !side.classList.contains('open'); side.classList.toggle('open', o); fab.setAttribute('aria-expanded', String(o)); if (o) gsap.fromTo(side, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, ease: 'expo.out' }); });

    /* the clock counts only real study: tab visible, not paused, not idle (Store.clock) */
    let vivo = true; /* root é o #app, que continua no DOM depois de trocar de página */
    ctx.cleanup.push(() => { vivo = false; });
    if (!m.done) Store.clock.start('caderno');
    ctx.cleanup.push(() => { Store.clock.stop('caderno'); Store.save(); });
    ctx.cleanup.push(Store.on(ev => {
      if (ev.type === 'tick' && !m.done) { m.time++; paintClock(); }
      if (ev.type === 'clock') paintPause();
    }));
    const pauseBtn = $('[data-pause]');
    const paintPause = () => { pauseBtn.textContent = Store.clock.paused ? 'Retomar' : 'Pausar'; side.classList.toggle('paused', Store.clock.paused); };
    ctx.on(pauseBtn, 'click', () => { if (Store.clock.paused) Store.clock.resume(); else Store.clock.pause(); paintPause(); });
    paintPause();

    /* com limite, o relógio conta para trás; passado o limite, mostra o excesso (não entrega sozinho) */
    const clockL = $('[data-clock-l]'), limSel = $('[data-limit]');
    let avisou = !!(m.limite && m.time >= m.limite);
    function paintClock() {
      const L = m.limite, over = L && m.time > L;
      clockL.textContent = !L ? 'Tempo de prova' : over ? 'Passou do limite' : 'Tempo restante';
      const t = !L ? clock(m.time) : over ? '+' + clock(m.time - L) : clock(L - m.time);
      clockEl.textContent = t;
      clockEl.classList.toggle('over', !!over);
      $('[data-fab-c]').textContent = t;
      if (L && m.time >= L && !avisou && !m.done) { avisou = true; ctx.toast('Tempo esgotado. Dá pra entregar agora ou seguir; o excesso fica anotado.'); }
    }
    ctx.on(limSel, 'change', () => { m = Store.setSimLimit(id, +limSel.value || null); avisou = !!(m.limite && m.time >= m.limite); paintClock(); ctx.toast(m.limite ? `Limite: ${limTxt(m.limite)}` : 'Sem limite de tempo'); });
    paintClock();

    /* wait for the figures, so the sheets are measured with them */
    const imgs = [...new Set(units.flatMap(u => [...u.h.matchAll(/src="([^"]+)"/g)].map(x => x[1])))];
    Promise.all(imgs.map(src => new Promise(r => { const im = new Image(); im.onload = im.onerror = r; im.src = src; }))).then(() => {
      if (!vivo) return; /* saiu da página antes das figuras carregarem */
      layout();
      gsap.from(sheets.children, { autoAlpha: 0, y: 24, duration: .8, stagger: .06, ease: 'expo.out' });
    });
    let rt = 0;
    ctx.on(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (Math.abs(sheets.clientWidth - laid) > 2) layout(); }, 200); });
  },
};

Object.assign(Z, {
  cadExam, cadSim, cadUnits, gabTxt
});
})();
