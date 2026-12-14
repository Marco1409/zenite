/* ═══════════════════════════════════════════════════════════
   Zênite — página Questões
   Gerado a partir do antigo js/pages.js; carregado como script clássico.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const {
  ARR, BANK, CHECK, CHEV, CONFIANCA, CadernoErros, Resolucao, Foco, IMG, KIND_NAME, LANGS, LANG_NAME, LETTERS,
  Pages, SEARCH, SEP, Sess, Store, YEARS, appFoot, appHeader, bankConts,
  bankMats, blockHTML, dm, esc, examName, examOf, nn, norm, qLang, qText,
  resumeSpec, runWord, sessProgress, textHTML
} = Z;

const dificuldades = ['Fácil','Média','Difícil'];
const natureza = ['Física', 'Química', 'Biologia'];
const chaveConteudo = (mat, cont) => mat + '|' + cont;
function multiFiltro(chave, titulo, todos) {
  return `<div class="fl-group fl-multi" data-multi="${chave}">
    <div class="fl-titulo"><p>${titulo}</p>${chave === 'mat' ? '<button type="button" data-natureza aria-pressed="false" title="Física, Química e Biologia">Natureza</button>' : ''}</div>
    <details>
      <summary aria-label="Selecionar ${titulo.toLowerCase()}"><span data-resumo>${todos}</span>${CHEV}</summary>
      <div class="fl-painel">
        ${chave === 'cont' ? '<input type="search" data-busca-cont aria-label="Buscar conteúdo" placeholder="Buscar conteúdo">' : ''}
        <button class="fl-todos" data-todos>${todos}</button>
        <div class="fl-lista" data-lenis-prevent role="group" aria-label="${titulo}"></div>
      </div>
    </details>
    <div class="fl-marcados"></div>
  </div>`;
}

Pages.questoes = {
  title: 'Banco de questões — Zênite',
  html: () => `
  <div class="page">
    ${appHeader('questoes')}
    <main class="wrap">
      <section class="p-head line">
        <div>
          <p class="eyebrow" data-a>${[...new Set(BANK.provas.map(e => e.vestibular))].join(' e ') || 'UFRGS e PUCRS'}${SEP}Vestibular ${YEARS[0]}${YEARS[1] !== YEARS[0] ? ` – ${YEARS[1]}` : ''}${SEP}${BANK.questoes.length} questões</p>
          <h1 class="p-title serif" data-split>Banco de <em>questões</em></h1>
        </div>
        <label class="search" data-a>${SEARCH}<span class="sr">Buscar no enunciado</span><input type="search" placeholder="Buscar no enunciado" data-search></label>
      </section>

      <div class="qb">
        <button class="qb-filters-toggle" data-ftoggle aria-expanded="false">Filtros <span>${CHEV.replace('<svg', '<svg style="width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6"')}</span></button>
        <aside class="card qb-filters" aria-label="Filtros" data-a>
          <div class="fl-head"><h2 class="serif">Filtros</h2><button data-clear>Limpar</button></div>
          <p class="fl-lock" data-flock hidden></p>
          <div class="fl-group"><p>Vestibular</p>
            <div class="fl-two"><button class="check-chip on" data-vest="UFRGS" aria-pressed="true">${CHECK}UFRGS</button><button class="check-chip on" data-vest="PUCRS" aria-pressed="true">${CHECK}PUCRS</button></div>
          </div>
          ${multiFiltro('mat','Disciplinas','Todas as disciplinas')}
          ${multiFiltro('cont','Conteúdos','Todos os conteúdos')}
          <div class="fl-group"><p>Ano do vestibular</p>
            <div class="range" data-range><span class="trk"></span><span class="fill"></span>
              <input type="range" min="${YEARS[0]}" max="${YEARS[1]}" value="${YEARS[0]}" aria-label="Ano inicial" data-min>
              <input type="range" min="${YEARS[0]}" max="${YEARS[1]}" value="${YEARS[1]}" aria-label="Ano final" data-max>
            </div>
            <div class="range-labels"><span data-minl>${YEARS[0]}</span><span data-maxl>${YEARS[1]}</span></div>
            <p class="fl-hint">O ano é o do ingresso: o Vestibular 2027 foi aplicado no fim de 2026.</p>
          </div>
          <div class="fl-group"><p>Dificuldade</p>
            <div class="seg chips" role="group" aria-label="Dificuldade" data-dif>${dificuldades.map(d => `<button class="chip" data-d="${d}" data-nivel="${d}" aria-pressed="false">${d}</button>`).join('')}</div>
          </div>
          <div class="fl-group"><p>Língua estrangeira</p>
            <div class="seg chips" role="group" aria-label="Língua estrangeira" data-lang>${LANGS.map(l => `<button class="chip" data-l="${l}">${LANG_NAME[l]}</button>`).join('')}</div>
          </div>
          <div class="checks">
            ${[['novas', 'Só não respondidas'], ['erradas', 'Só as que errei'], ['salvas', 'Questões salvas']].map(([k, t]) => `<label class="cb"><input type="checkbox" data-chk="${k}"><span class="box">${CHECK}</span>${t}</label>`).join('')}
          </div>
        </aside>
        <section class="card qs" aria-label="Resolução de questões" data-a>
          <p class="sr" role="status" data-leitor></p>
          <div class="qs-sess" data-sessbar></div>
          <p class="qs-avail" data-avail></p>
          <div class="qs-nav">
            <div class="qs-nav-t"><b data-pos></b><span data-count-ans></span></div>
            <div class="qs-nav-bar"><i data-progbar></i></div>
            <button class="link qs-all" data-pager-toggle aria-expanded="false">Ver todas as questões</button>
          </div>
          <div class="pager" aria-label="Questões da sessão" hidden>
            <div class="pager-legenda">${dificuldades.map(d => `<span data-nivel="${d}">${d}</span>`).join('')}<span>✓ Acerto</span><span>× Erro</span></div>
            <div class="pager-numeros"></div>
          </div>
          ${Foco.html()}
          ${Resolucao.painel()}
          <details class="q-atalhos">
            <summary>Atalhos de teclado</summary>
            <p><kbd>A</kbd> a <kbd>E</kbd> ou <kbd>1</kbd> a <kbd>5</kbd> para marcar uma alternativa. Usa ↑ e ↓ nas alternativas. <kbd>Enter</kbd> confirma a alternativa em foco.</p>
            <p><kbd>F</kbd> alterna o foco e <kbd>Esc</kbd> fecha a ferramenta ativa. Depois de responder, usa ← e → para navegar.</p>
          </details>
          <div class="q-wrap"></div>
        </section>
      </div>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    let s = Store.active();
    const F0 = () => ({ vest: ['UFRGS', 'PUCRS'], mat: [], cont: [], y0: YEARS[0], y1: YEARS[1], dif: [], chk: [], q: '' });
    const F = F0();
    const materias = bankMats();
    const assuntos = materias.map(mat => ({ mat, opcoes: bankConts(mat).map(nome => [chaveConteudo(mat,nome), nome]) }));
    const disponiveis = () => assuntos.filter(g => !F.mat.length || F.mat.includes(g.mat));
    const loadF = () => {
      Object.assign(F, F0(), s.kind === 'livre' ? (s.filt || {}) : {}, { q: '' });
      // O banco livre antigo gravava uma matéria e um nome de conteúdo por vez.
      F.mat = materias.filter(m => [F.mat].flat().includes(m));
      const salvos = [F.cont].flat();
      F.cont = disponiveis().flatMap(g => g.opcoes)
        .filter(([id,nome]) => salvos.includes(id) || salvos.includes(nome)).map(([id]) => id);
      F.y0 = Math.max(YEARS[0], Math.min(F.y0, YEARS[1]));
      F.y1 = Math.max(F.y0, Math.min(F.y1, YEARS[1]));
    };
    loadF();
    let list = [], cur = 0, sel = null, busy = false, lastRes = null;
    const $ = q => root.querySelector(q);
    const ferramentas = Foco.mount(root, ctx);
    const wrapEl = $('.q-wrap'), pager = $('.pager'), countEl = $('[data-count-ans]'), posEl = $('[data-pos]'), barEl = $('[data-progbar]');
    const sessEl = $('[data-sessbar]'), availEl = $('[data-avail]'), filters = $('.qb-filters'), ptog = $('[data-pager-toggle]');
    const free = () => s.kind === 'livre';
    const keep = () => { if (free()) Store.patchSession(s.id, { filt: Object.assign({}, F, { q: '' }) }); };
    const pickOf = q => (s.picks[q.id] && Store.attById(s.picks[q.id])) || null;

    /* filters of the free bank, and why a question is left out */
    const words = () => norm(F.q).split(/\s+/).filter(Boolean);
    const match = (q, skipLang) => (skipLang || qLang(q))
      && F.vest.includes(q.vest)
      && (!F.mat.length || F.mat.includes(q.materia))
      && (!F.cont.length || F.cont.includes(chaveConteudo(q.materia,q.conteudo)))
      && q.ano >= F.y0 && q.ano <= F.y1
      && (!F.dif.length || F.dif.includes(q.dif))
      && (!F.chk.includes('novas') || Store.state.answers[q.id] === undefined)
      && (!F.chk.includes('erradas') || (Store.state.answers[q.id] !== undefined && !Store.isRight(q, Store.state.answers[q.id])))
      && (!F.chk.includes('salvas') || Store.state.saved[q.id])
      && (!words().length || (t => words().every(w => t.includes(w)))(qText(q)));
    const build = () => free() ? BANK.questoes.filter(q => match(q)) : s.qids.map(id => Store.byId(id)).filter(Boolean);
    const availText = () => {
      if (!free()) return '';
      const all = BANK.questoes.filter(q => match(q, true)), byLang = all.length - list.length;
      const other = [...new Set(all.filter(q => !qLang(q)).map(q => LANG_NAME[q.lingua]))];
      return `<b>${list.length}</b> de ${BANK.questoes.length} questões disponíveis com os filtros atuais.`
        + (byLang ? ` ${nn(byLang, 'questão fica', 'questões ficam')} de fora por ser de ${other.join(' ou ').toLowerCase()}: cada prova usa uma língua estrangeira só, e a tua é ${LANG_NAME[Store.state.lang].toLowerCase()}${Store.state.lang !== 'de' && BANK.questoes.some(q => q.lingua === 'de') ? ' (a UFRGS 2027 só tem o caderno de alemão no banco, então ela entra com alemão)' : ''}.` : '');
    };

    /* the session bar: what this session is, and the other open ones */
    const paintSess = () => {
      const open = Store.openSessions();
      const opts = [Store.livre()].concat(open).map(x => `<option value="${x.id}"${x.id === s.id ? ' selected' : ''}>${esc(x.kind === 'livre' ? 'Banco livre' : `${KIND_NAME[x.kind]}: ${x.title}`)}${x.kind !== 'livre' ? ` (${sessProgress(x).n}/${x.qids.length})` : ''}</option>`).join('');
      sessEl.innerHTML = `<div class="qs-sess-t"><span class="pill tone t-${{ livre: 'blue', rec: 'purple', revisao: 'orange', prova: 'green', salvas: 'teal', erradas: 'red' }[s.kind]}">${KIND_NAME[s.kind]}</span><b>${esc(free() ? 'Banco livre' : s.title)}</b>${s.sub && !free() ? `<small>${esc(s.sub)}</small>` : ''}</div>
        <div class="qs-sess-a">
          ${open.length || !free() ? `<label class="select sess-sel"><span class="sr">Trocar de sessão</span><select data-switch>${opts}</select>${CHEV}</label>` : ''}
          ${free() ? '' : `<button class="link" data-free>Banco livre</button><button class="link" data-end>Encerrar sessão</button>`}
          <button class="link qs-pause" data-pause>${Store.clock.paused ? 'Retomar tempo' : 'Pausar tempo'}</button>
        </div>
        ${s.note && !free() ? `<p class="qs-note">${esc(s.note)}</p>` : ''}
        ${s.kind === 'prova' ? `<p class="qs-note">Prova completa, na ordem do caderno, ${(l => l ? `com ${LANG_NAME[l].toLowerCase()} de língua estrangeira` : 'sem língua estrangeira')(Store.langFor(s.eid))}. O progresso desta prova conta só o que tu responde aqui. Termina as ${s.qids.length} e ganha +${Store.XP.prova} XP.</p>` : ''}`;
      filters.classList.toggle('dim', !free());
      $('.qb').classList.toggle('dirigida',!free());
      if (!free() && !filters.dataset.sessao) {
        filters.classList.remove('open');
        $('[data-ftoggle]').setAttribute('aria-expanded','false');
      }
      filters.dataset.sessao=free()?'':s.id;
      const lock = $('[data-flock]');
      lock.hidden = free();
      lock.textContent = 'Os filtros valem só no banco livre. Esta sessão tem as questões dela.';
    };

    const paintPager = () => {
      const done = list.filter(q => s.picks[q.id]).length;
      pager.querySelectorAll('button').forEach((b, i) => {
        const q = list[i], a = pickOf(q);
        b.className = (a ? (a.ok ? 'ok' : 'bad') : Store.latest(q.id) ? 'seen' : '') + (i === cur ? ' cur' : '');
        b.setAttribute('aria-current', i === cur ? 'step' : 'false');
        const status = a ? (a.ok ? 'Acerto' : 'Erro') : Store.latest(q.id) ? 'Já vista' : 'Sem resposta';
        const titulo = `Questão ${q.n}${q.lingua ? ' de ' + LANG_NAME[q.lingua] : ''}, ${examName(examOf(q.prova))} · ${$('.qs').classList.contains('sem-pistas') ? '' : q.dif+' · '}${status}`;
        b.title = titulo;
        b.setAttribute('aria-label',titulo);
      });
      posEl.textContent = list.length ? `Questão ${cur + 1} de ${list.length}` : 'Nenhuma questão';
      const acertos = list.filter(q=>pickOf(q)?.ok).length;
      countEl.textContent = list.length ? `${Math.round(100*done/list.length)}% · ${nn(acertos,'acerto','acertos')} · ${nn(done-acertos,'erro','erros')}` : '';
      barEl.style.transform = `scaleX(${list.length ? done / list.length : 0})`;
    };

    const feedbackHTML = (q, a, res) => {
      const ok = a.ok, L = LETTERS[q.resposta], e = examOf(q.prova), off = q.gabarito === 'oficial' || e?.gabarito === 'oficial';
      const fonte = off ? 'oficial' : q.externo ? 'de referência (Clique Vestibular)' : 'do Zênite';
      const src = q.anulada ? `Questão anulada pela ${q.vest}: vale como acerto pra todo mundo.` : `Letra ${L}, pelo gabarito ${fonte}.`;
      const last = cur >= list.length - 1, rest = list.filter(x => !s.picks[x.id]).length;
      const next = `<button class="btn btn-blue" data-next>${!last ? 'Próxima questão' : rest ? 'Ir pra que falta' : s.kind === 'prova' ? 'Ver as provas' : s.kind === 'revisao' || s.kind === 'erradas' ? 'Voltar pra revisão' : 'Ver desempenho'} ${ARR}</button>`;
      const xp = res && res.events.find(ev => ev.reason && ev.reason.startsWith('Acerto'));
      const xpTag = xp ? `<span class="xp">+${xp.amount} XP</span>` : '';
      const done = list.filter(x => s.picks[x.id]).map(pickOf), r = done.filter(x => x.ok).length;
      const redo = !a.first ? `<p class="redo">Tentativa ${Store.history(q.id).indexOf(a) + 1} nesta questão: conta como revisão, não muda a taxa principal${ok && !xp ? '; o XP dela já tinha sido ganho' : ''}.</p>` : '';
      const grau = CONFIANCA.find(c => c.id === a.extra?.confianca);
      const registro = grau ? `<p class="redo">Tua escolha foi “${grau.label}”.${!ok && grau.id === 'certeza' ? ' Esse erro pode indicar um ponto cego.' : ''}</p>` : '';
      return (ok
        ? `<div class="feedback right"><div class="tx"><h3>${q.anulada ? 'Questão anulada' : res && res.run >= 2 ? runWord(res.run) : 'Acertou!'}</h3><p>${src}</p>${registro}${redo}</div><div class="who"><img src="${IMG.comemora}" alt="" width="1100" height="1100"></div>${xpTag}</div>
           <div class="q-act">${next}<span class="side">${r} de ${done.length} certas nesta sessão</span></div>`
        : `<div class="feedback wrong"><div class="tx"><h3>Onde foi a confusão?</h3><p>A resposta é a letra ${L}, pelo gabarito ${fonte}. Vale rever ${q.conteudo.toLowerCase()}. Ela já está na tua revisão.</p>${registro}${redo}</div><div class="who"><img src="${IMG.pensando}" alt="" width="1100" height="1100"></div></div>
           <div class="q-act">${next}</div>`) + Resolucao.depois(q,a);
    };

    const emptyHTML = () => free()
      ? `<div class="q-empty"><h2 class="serif">Nenhuma questão com esses filtros.</h2><p>Tira algum filtro ou limpa a busca pra ver mais questões.</p><button class="btn btn-blue" data-clear2>Limpar filtros ${ARR}</button></div>`
      : `<div class="q-empty"><h2 class="serif">Esta sessão ficou sem questões.</h2><p>Volta pro banco livre pra continuar.</p><button class="btn btn-blue" data-free>Banco livre ${ARR}</button></div>`;

    // A sessão já mudou enquanto a questão anterior ainda está saindo.
    const transicao = on => {
      wrapEl.inert = on;
      $('.q-ferramentas').inert = on;
      $('.qs').setAttribute('aria-busy', String(on));
    };
    const render = () => {
      transicao(false);
      sel = null; busy = false;
      if (!list.length) { $('[data-leitor]').textContent = 'Nenhuma questão com esses filtros.'; ferramentas.render(s,null); wrapEl.innerHTML = emptyHTML(); paintPager(); return; }
      const q = list[cur], a = pickOf(q), e = examOf(q.prova), hist = Store.history(q.id);
      $('[data-leitor]').textContent = `Questão ${cur+1} de ${list.length}.${$('.qs').classList.contains('sem-pistas') ? '' : ' '+q.materia+'. '+q.conteudo+'.'}`;
      const prevA = !a && hist.length ? hist[hist.length - 1] : null;
      const texts = q.texto.map(id => BANK.textos[id]).filter(Boolean);
      wrapEl.innerHTML = `
        <div class="q-meta"><p class="eyebrow">${q.materia}${SEP}${q.conteudo}${q.sub ? `<span class="q-sub"> › ${q.sub}</span>` : ''}</p><span><b class="q-nivel" data-nivel="${q.dif}">${q.dif}</b><i>/</i>${e ? `${examName(e)} · ${e.edicao}` : q.vest}</span></div>
        <h2 class="q-title serif" tabindex="-1">Questão ${q.n}${q.lingua ? `<small>${LANG_NAME[q.lingua]}</small>` : ''}</h2>
        ${Resolucao.ferramentas(q,a,s)}
        ${prevA ? `<p class="q-prev">Tu já respondeu essa questão ${prevA.legado ? 'antes' : `em ${dm(prevA.at)}`} e ${prevA.ok ? 'acertou' : 'errou'}. Responder de novo vale como revisão: a primeira tentativa continua guardada.</p>` : ''}
        ${texts.length ? `<div class="q-texts">${texts.map(t => textHTML(t, texts.length === 1)).join('')}</div>` : ''}
        <div class="q-stem">${q.enunciado.map(blockHTML).join('')}</div>
        <div class="opts" role="radiogroup" aria-label="Alternativas">
          ${q.alternativas.map((t, i) => {
            let cls = '', msg = '';
            if (a) {
              if (q.anulada) { if (i === a.pick) { cls = ' right'; msg = 'Anulada'; } }
              else if (i === q.resposta) { cls = ' right'; msg = a.pick === q.resposta ? 'Acertou!' : 'Correta'; }
              else if (i === a.pick) { cls = ' wrong'; msg = 'Tua resposta'; }
            }
            return `<div class="opt-linha"><button class="opt${cls}${t.startsWith('<img') ? ' opt-img' : ''}" data-i="${i}" role="radio" aria-checked="${!!a && i === a.pick}"${a ? ' disabled' : ''}><span class="l">${LETTERS[i]}</span><span class="t">${t}</span><span class="msg">${msg}</span></button>${a ? '' : Foco.botaoRisco(i)}</div>`;
          }).join('')}
        </div>
        <div class="q-after">${a ? feedbackHTML(q, a, lastRes && lastRes.att === a ? lastRes : null) : `
          <fieldset class="q-confianca">
            <legend>Grau de confiança <span>(opcional)</span></legend>
            <div class="chips">${CONFIANCA.map(c => `<button type="button" class="chip" data-confianca="${c.id}" aria-pressed="false">${c.label}</button>`).join('')}</div>
          </fieldset>
          <div class="q-hint"><span>Confirma a alternativa pra ver a resposta. ${q.gabarito === 'oficial' || e?.gabarito === 'oficial' ? 'Gabarito oficial.' : q.externo ? 'Gabarito de referência (Clique Vestibular).' : 'Gabarito do Zênite, ainda sem o oficial.'}</span><span>${cur + 1} de ${list.length}</span></div>
          <div class="q-act"><button class="btn btn-blue" data-confirm disabled>Confirmar resposta ${ARR}</button></div>`}</div>`;
      ferramentas.render(s,q);
      if (!a && s.sel && s.sel.qid === q.id) select(s.sel.i, true);
      paintPager();
      ctx.refresh && ctx.refresh();
    };

    /* rebuild the list (after a filter change, or a session switch) */
    const reload = (animate = true) => {
      gsap.killTweensOf(wrapEl);
      gsap.set(wrapEl, { x: 0, clearProps: 'filter' });
      list = build();
      let i = list.findIndex(q => q.id === s.curId);
      if (i < 0 && !free()) i = list.findIndex(q => !s.picks[q.id]);
      cur = Math.max(0, i);
      paintSess();
      availEl.innerHTML = availText();
      availEl.hidden = !free();
      pager.querySelector('.pager-numeros').innerHTML = list.map((q,k) =>
        `<button data-q="${k}" data-qid="${esc(q.id)}" data-nivel="${q.dif}">${s.kind === 'prova' ? q.n : k+1}</button>`).join('');
      if (list[cur] && s.curId !== list[cur].id) Store.patchSession(s.id, { curId: list[cur].id }, false);
      if (!animate) return render();
      transicao(true);
      gsap.to(wrapEl, { autoAlpha: 0, y: 8, duration: .18, onComplete() {
        render();
        gsap.fromTo(wrapEl, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .6, ease: 'expo.out' });
      } });
    };

    const go = n => {
      if (wrapEl.inert || n === cur || n < 0 || n >= list.length) return;
      transicao(true);
      const dir = n > cur ? 1 : -1;
      gsap.to(wrapEl, { autoAlpha: 0, x: -24 * dir, filter: 'blur(4px)', duration: .26, ease: 'power2.in', onComplete() {
        cur = n; Store.patchSession(s.id, { curId: list[n].id }); lastRes = null; render();
        gsap.fromTo(wrapEl, { autoAlpha: 0, x: 24 * dir, filter: 'blur(4px)' }, { autoAlpha: 1, x: 0, filter: 'blur(0px)', duration: .7, ease: 'expo.out', clearProps: 'filter' });
        gsap.from(wrapEl.querySelectorAll('.opt-linha'), { y: 10, autoAlpha: 0, duration: .6, stagger: .04, ease: 'expo.out', delay: .1 });
        wrapEl.querySelector('.q-title').focus({ preventScroll: true });
        const top = root.querySelector('.qs').getBoundingClientRect().top;
        if (top < 0) ctx.scrollTo(root.querySelector('.qs'), -110);
      } });
    };

    /* picking an option only marks it; nothing is recorded until it is confirmed */
    function select(i, quiet) {
      const q = list[cur];
      if (!q || pickOf(q) || i >= q.alternativas.length) return;
      ferramentas.restaurar(i);
      sel = i;
      wrapEl.querySelectorAll('.opt').forEach(o => {
        const on = +o.dataset.i === i;
        o.classList.toggle('sel', on);
        o.setAttribute('aria-checked', String(on));
        o.querySelector('.msg').textContent = on ? 'Selecionada' : '';
      });
      if (!quiet) Store.patchSession(s.id, { sel: { qid: q.id, i } });
      const btn = wrapEl.querySelector('[data-confirm]');
      if (btn && btn.disabled) { btn.disabled = false; if (!quiet) gsap.fromTo(btn, { scale: .94 }, { scale: 1, duration: .7, ease: 'elastic.out(1,.5)' }); }
    }

    const confirm = () => {
      const q = list[cur];
      if (busy || sel === null || !q || pickOf(q)) return;
      busy = true;
      const btn = wrapEl.querySelector('[data-confirm]');
      if (btn) btn.disabled = true;
      const confianca = wrapEl.querySelector('[data-confianca].on')?.dataset.confianca;
      const revisa=Store.ext('revisao-espacada').origens?.[s.id]?.[q.id];
      const extra={...(confianca?{confianca}:{}),...(revisa?{revisa}:{})};
      const res = Store.answer(q, sel, { sid: s.id, extra:Object.keys(extra).length?extra:undefined });
      if (res.dup) {
        busy = false;
        if (btn) btn.disabled = false;
        ctx.toast('Espera um instante para confirmar de novo.');
        return;
      }
      lastRes = res;
      s = Store.data.sessions[s.id];
      const opts = wrapEl.querySelectorAll('.opt');
      opts.forEach(o => { o.disabled = true; o.classList.remove('sel'); o.querySelector('.msg').textContent = ''; });
      ferramentas.confirmar();
      const right = q.anulada ? opts[sel] : opts[q.resposta], picked = opts[sel];
      if (res.ok) {
        right.classList.add('right'); right.querySelector('.msg').textContent = q.anulada ? 'Anulada' : 'Acertou!';
        gsap.fromTo(right, { scale: .98 }, { scale: 1, duration: .9, ease: 'elastic.out(1,.45)' });
      } else {
        picked.classList.add('wrong'); picked.querySelector('.msg').textContent = 'Tua resposta';
        gsap.fromTo(picked, { x: -7 }, { x: 0, duration: .7, ease: 'elastic.out(1,.3)' });
        setTimeout(() => { right.classList.add('right'); right.querySelector('.msg').textContent = 'Correta'; }, 380);
      }
      const after = wrapEl.querySelector('.q-after');
      gsap.to(after, { autoAlpha: 0, y: 8, duration: .2, onComplete() {
        if (!after.isConnected) return;
        wrapEl.querySelector('.extras-q').outerHTML=Resolucao.ferramentas(q,res.att,s);
        after.innerHTML = feedbackHTML(q, res.att, res);
        gsap.fromTo(after, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .8, ease: 'expo.out' });
        const fb = after.querySelector('.feedback');
        fb.tabIndex = -1;
        fb.focus({ preventScroll: true });
        gsap.from(fb, { clipPath: 'inset(0 0 100% 0 round 14px)', duration: .9, ease: 'expo.out' });
        gsap.from(fb.querySelector('.who img'), { yPercent: 40, autoAlpha: 0, duration: 1.1, ease: 'expo.out', delay: .15 });
        gsap.from(fb.querySelectorAll('h3, p, .xp'), { y: 12, autoAlpha: 0, duration: .7, stagger: .07, ease: 'expo.out', delay: .1 });
        if (res.events.length) ctx.reward(res.events, res.ok ? right : picked);
      } });
      paintPager();
      paintSess();
    };

    const toggleText = h => {
      const box = h.closest('[data-text]'), open = !box.classList.contains('open');
      box.classList.toggle('open', open); h.setAttribute('aria-expanded', String(open));
      if (open) gsap.fromTo(box.querySelector('.q-text-b'), { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'expo.out' });
      ctx.refresh && ctx.refresh();
    };
    const switchTo = r => { s = r.s; loadF(); paintFilters(); lastRes = null; reload(); };
    const nextStep = () => {
      if (cur < list.length - 1) return go(cur + 1);
      const k = list.findIndex(x => !s.picks[x.id]);
      if (k >= 0) return go(k);
      ctx.go(s.kind === 'prova' ? '#/provas' : s.kind === 'revisao' || s.kind === 'erradas' ? '#/revisao' : '#/desempenho');
    };

    ctx.on(pager, 'click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.q); });
    ctx.on(ptog, 'click', () => {
      const open = pager.hidden;
      pager.hidden = !open; ptog.setAttribute('aria-expanded', String(open));
      ptog.textContent = open ? 'Esconder a lista' : 'Ver todas as questões';
      if (open) gsap.from(pager.querySelectorAll("button"), { autoAlpha: 0, y: 6, duration: .35, stagger: { amount: .3 }, ease: 'expo.out' });
      ctx.refresh();
    });
    ctx.on(wrapEl, 'click', e => {
      if (wrapEl.inert) return;
      const risco = e.target.closest('[data-riscar]');
      if (risco && !busy) {
        const i = +risco.dataset.riscar;
        if (sel === i) {
          sel = null;
          const o = wrapEl.querySelector('.opt.sel');
          o.classList.remove('sel');
          o.setAttribute('aria-checked','false');
          o.querySelector('.msg').textContent = '';
          $('[data-confirm]').disabled = true;
          Store.patchSession(s.id, { sel: null });
        }
        ferramentas.risco(i);
        return;
      }
      const grau = e.target.closest('[data-confianca]');
      if (grau && !busy) {
        wrapEl.querySelectorAll('[data-confianca]').forEach(b => {
          const on = b === grau && !b.classList.contains('on');
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', String(on));
        });
        return;
      }
      const o = e.target.closest('.opt');
      if (o && !o.disabled) return select(+o.dataset.i);
      const h = e.target.closest('[data-text-toggle]');
      if (h) return toggleText(h);
      if (e.target.closest('[data-confirm]')) return confirm();
      if (e.target.closest('[data-clear2]')) return clear();
      if (e.target.closest('[data-free]')) return switchTo(Sess.free(false));
      if (e.target.closest('[data-next]')) return nextStep();
    });
    ctx.on(sessEl, 'change', e => { const sw = e.target.closest('[data-switch]'); if (!sw) return; const x = Store.data.sessions[sw.value]; if (x) switchTo(Store.openSession(resumeSpec(x))); });
    ctx.on(sessEl, 'click', e => {
      if (e.target.closest('[data-free]')) return switchTo(Sess.free(false));
      if (e.target.closest('[data-end]')) { Store.closeSession(s.id); ctx.toast('Sessão encerrada. O que tu respondeu fica no histórico.'); return switchTo(Sess.free(false)); }
      const p = e.target.closest('[data-pause]');
      if (p) { if (Store.clock.paused) Store.clock.resume(); else Store.clock.pause(); p.textContent = Store.clock.paused ? 'Retomar tempo' : 'Pausar tempo'; ctx.toast(Store.clock.paused ? 'Tempo pausado' : 'Tempo voltou a contar'); }
    });
    ctx.on(document, 'keydown', e => {
      if (wrapEl.inert || e.target.closest('input, select, textarea, [contenteditable], .menu, .idle') || e.metaKey || e.ctrlKey || e.altKey || e.isComposing || e.defaultPrevented) return;
      if (e.repeat && ['Enter','f'].includes(e.key)) return;
      const k = e.key.toUpperCase();
      if (list[cur] && k === 'F') return $('[data-foco]').click();
      const opt = e.target.closest('.opt');
      if (opt && ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) {
        e.preventDefault();
        const n = list[cur].alternativas.length;
        const dir = ['ArrowUp','ArrowLeft'].includes(e.key) ? -1 : 1;
        const pos = (+opt.dataset.i + dir + n) % n;
        wrapEl.querySelectorAll('.opt')[pos].focus();
        select(pos);
        return;
      }
      const i = LETTERS.indexOf(k);
      if (k.length === 1 && (i >= 0 || /^[1-5]$/.test(k))) {
        const indice = i >= 0 ? i : +k - 1;
        select(indice);
        wrapEl.querySelectorAll('.opt')[indice]?.focus();
        return;
      }
      const q = list[cur];
      if (e.key === 'Enter' && opt && sel !== +opt.dataset.i) return;
      if (e.key === 'Enter' && sel !== null && !e.target.closest('button:not(.opt):not([data-confirm]),summary,a')) { e.preventDefault(); confirm(); }
      if (e.key === 'ArrowRight' && q && pickOf(q)) go(cur + 1);
      if (e.key === 'ArrowLeft' && q && pickOf(q)) go(cur - 1);
    });

    /* time on each question: only while the clock really counts */
    Store.clock.start('questoes');
    ctx.cleanup.push(() => Store.clock.stop('questoes'));
    ctx.cleanup.push(Store.on(ev => {
      const q = list[cur];
      if (!q) return;
      if (ev.type === 'tick') Store.tickQ(s.id, q.id);
      if (ev.type === 'tick' || ev.type === 'clock') ferramentas.relogio(s.qms[q.id]);
    }));

    /* filters (free bank only) */
    const changed = () => {
      if (!free()) { s = Sess.free(false).s; paintSess(); ctx.toast('Filtros aplicados no banco livre'); }
      keep(); reload();
    };
    const vestBtns = [...root.querySelectorAll('[data-vest]')];
    const multiMat = $('[data-multi="mat"]'), multiCont = $('[data-multi="cont"]');
    const buscaCont = $('[data-busca-cont]');
    const opcao = (chave,id,nome) => `<label><input type="checkbox" data-${chave === 'mat' ? 'disc' : 'cont'} value="${esc(id)}"><span>${esc(nome)}</span></label>`;
    multiMat.querySelector('.fl-lista').innerHTML = materias.map(m => opcao('mat',m,m)).join('');
    function pesquisarCont() {
      const filtro = norm(buscaCont.value.trim());
      let total = 0;
      multiCont.querySelectorAll('fieldset').forEach(grupo => {
        let n = 0;
        grupo.querySelectorAll('label').forEach(l => {
          l.hidden = !norm(l.querySelector('input').value).includes(filtro);
          if (!l.hidden) n++;
        });
        grupo.hidden = !n;
        total += n;
      });
      $('[data-sem-conteudo]').hidden = total > 0;
    }
    function pintarMulti(box) {
      const chave = box.dataset.multi, valores = F[chave];
      const itens = box.querySelectorAll('input[type=checkbox]');
      const ativos = [];
      itens.forEach(item => {
        item.checked = valores.includes(item.value);
        if (item.checked) ativos.push(item);
      });
      const todos = box.querySelector('[data-todos]');
      todos.setAttribute('aria-pressed', String(!ativos.length));
      box.querySelector('[data-resumo]').textContent = !ativos.length ? todos.textContent :
        chave === 'mat' ? nn(ativos.length,'disciplina','disciplinas') : nn(ativos.length,'conteúdo','conteúdos');
      box.querySelector('.fl-marcados').innerHTML = ativos.map(item => {
        const nome = item.value.split('|').join(' · ');
        return `<button type="button" data-remover="${esc(item.value)}" aria-label="Remover ${esc(nome)}">${esc(nome)}<span aria-hidden="true">×</span></button>`;
      }).join('');
      if (box === multiMat) {
        $('[data-natureza]').setAttribute('aria-pressed',String(natureza.every(m => F.mat.includes(m))));
      }
    }
    function preencherConteudos() {
      const grupos = disponiveis();
      const permitidos = new Set(grupos.flatMap(g => g.opcoes.map(([id]) => id)));
      F.cont = F.cont.filter(id => permitidos.has(id));
      multiCont.querySelector('.fl-lista').innerHTML = grupos.map(g =>
        `<fieldset><legend>${esc(g.mat)}</legend>${g.opcoes.map(([id,nome]) => opcao('cont',id,nome)).join('')}</fieldset>`
      ).join('') + '<p class="fl-hint" data-sem-conteudo hidden>Nenhum conteúdo encontrado.</p>';
      buscaCont.value = '';
      pintarMulti(multiCont);
    }
    function aplicarMulti(box,valores) {
      F[box.dataset.multi] = valores;
      pintarMulti(box);
      if (box === multiMat) preencherConteudos();
      changed();
    }
    for (const box of [multiMat,multiCont]) {
      const painel = box.querySelector('details');
      ctx.on(painel,'toggle',() => {
        if (painel.open) {
          const outro = box === multiMat ? multiCont : multiMat;
          outro.querySelector('details').open = false;
        }
        ctx.refresh();
      });
      ctx.on(box,'change',e => {
        if (!e.target.matches('input[type=checkbox]')) return;
        aplicarMulti(box,Array.from(box.querySelectorAll('input:checked'),i => i.value));
      });
      ctx.on(box,'click',e => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.hasAttribute('data-todos')) {
          if (box === multiCont) { buscaCont.value = ''; pesquisarCont(); }
          aplicarMulti(box,[]);
        } else if (b.hasAttribute('data-remover')) {
          aplicarMulti(box,F[box.dataset.multi].filter(v => v !== b.dataset.remover));
          box.querySelector('summary').focus({preventScroll:true});
        } else if (b.hasAttribute('data-natureza')) {
          const outras = F.mat.filter(m => !natureza.includes(m));
          aplicarMulti(box,natureza.every(m => F.mat.includes(m)) ? outras : [...outras,...natureza]);
        }
      });
      ctx.on(box,'keydown',e => {
        if (e.key === 'Escape' && painel.open) {
          painel.open = false;
          painel.querySelector('summary').focus();
        }
      });
    }
    ctx.on(buscaCont,'input',pesquisarCont);
    const difSeg = $('[data-dif]'), langSeg = $('[data-lang]');
    const rmin = $('[data-min]'), rmax = $('[data-max]');
    const fill = root.querySelector('.range .fill');
    const span = Math.max(1, YEARS[1] - YEARS[0]);
    const paintRange = e => {
      if (+rmin.value > +rmax.value) { if (e && e.target === rmin) rmin.value = rmax.value; else rmax.value = rmin.value; }
      const a = (rmin.value - YEARS[0]) / span, b = (rmax.value - YEARS[0]) / span;
      fill.style.left = `calc(6px + (100% - 12px) * ${a})`;
      fill.style.width = `calc((100% - 12px) * ${b - a})`;
      $('[data-minl]').textContent = rmin.value;
      $('[data-maxl]').textContent = rmax.value;
    };
    function paintFilters() {
      vestBtns.forEach(c => { const on = F.vest.includes(c.dataset.vest); c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); });
      pintarMulti(multiMat); preencherConteudos();
      rmin.value = F.y0; rmax.value = F.y1; paintRange();
      difSeg.querySelectorAll('.chip').forEach(x => { const on = F.dif.includes(x.dataset.d); x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      langSeg.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x.dataset.l === Store.state.lang));
      root.querySelectorAll('[data-chk]').forEach(i => (i.checked = F.chk.includes(i.dataset.chk)));
      const se = $('[data-search]'); if (se && !F.q) se.value = '';
    }
    vestBtns.forEach(c => ctx.on(c, 'click', () => {
      const v = c.dataset.vest, on = !F.vest.includes(v);
      if (!on && F.vest.length === 1) { ctx.toast('Deixa pelo menos um vestibular marcado'); return; }
      F.vest = on ? [...F.vest, v] : F.vest.filter(x => x !== v);
      paintFilters(); changed();
    }));
    ctx.on(rmin, 'input', paintRange); ctx.on(rmax, 'input', paintRange);
    const yearsDone = () => { F.y0 = +rmin.value; F.y1 = +rmax.value; changed(); };
    ctx.on(rmin, 'change', yearsDone); ctx.on(rmax, 'change', yearsDone);
    ctx.on(difSeg, 'click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      const d = b.dataset.d;
      F.dif = F.dif.includes(d) ? F.dif.filter(x => x !== d) : [...F.dif, d];
      paintFilters(); changed();
    });
    ctx.on(langSeg, 'click', e => {
      const b = e.target.closest('.chip'); if (!b || b.dataset.l === Store.state.lang) return;
      Store.setLang(b.dataset.l); paintFilters(); changed();
      ctx.toast(`Língua estrangeira: ${LANG_NAME[Store.state.lang].toLowerCase()}`);
    });
    root.querySelectorAll('[data-chk]').forEach(i => ctx.on(i, 'change', () => {
      F.chk = i.checked ? [...F.chk, i.dataset.chk] : F.chk.filter(x => x !== i.dataset.chk);
      changed();
    }));
    function clear() {
      Object.assign(F, F0());
      paintFilters(); changed();
      ctx.toast('Filtros limpos');
    }
    ctx.on($('[data-clear]'), 'click', clear);
    const ft = $('[data-ftoggle]');
    ctx.on(ft, 'click', () => { const o = !filters.classList.contains('open'); filters.classList.toggle('open', o); ft.setAttribute('aria-expanded', String(o)); if (o) gsap.fromTo(filters, { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'expo.out' }); });
    let tSearch = 0;
    ctx.on($('[data-search]'), 'input', e => { clearTimeout(tSearch); tSearch = setTimeout(() => { F.q = e.target.value.trim(); if (!free()) { s = Sess.free(false).s; paintSess(); } reload(); }, 220); });

    CadernoErros.registrar(root,ctx);
    Resolucao.mount(root,ctx,()=>({q:list[cur],lista:list}),()=>{ if (!wrapEl.inert) render(); });
    paintFilters();
    reload(false);
  },
};

Object.assign(Z, {
  
});
})();
