(function () {
'use strict';
const Z = window.Z;
const { BANK, Store, CONFIANCA, esc, filtro, treinar, nn, dm, ARR } = Z;
const causas = [['', 'Sem classificação'], ['conteudo', 'Conteúdo'], ['distracao', 'Distração'], ['chute', 'Chute'], ['tempo', 'Tempo']];
const dados = () => Store.ext('caderno-erros');
function historico() {
  const erros = new Map();
  for (const a of Store.query()) {
    if (a.ok || !Store.byId(a.qid)) continue;
    const antes = erros.get(a.qid);
    erros.set(a.qid, { a, n: (antes?.n || 0) + 1 });
  }
  return [...erros.values()].sort((x, y) => y.a.at - x.a.at).map(({ a, n }) => {
    const q = Store.byId(a.qid), ficha = dados()[q.id] || {};
    const causa = ficha.causa ?? (a.extra?.confianca === 'chute' ? 'chute' : '');
    return { a, q, n, causa, nota: ficha.nota || '', corrigida: Store.latest(q.id).ok };
  });
}
function html() {
  const lista = historico();
  const materias = [...new Set(lista.map(x => x.a.mat))].sort();
  const provas = BANK.provas.filter(e => lista.some(x => x.a.prova === e.id));
  return `<section class="card estudo" data-caderno>
    <h2 class="h2 serif">Caderno de erros</h2>
    ${!lista.length ? '<p class="muted">Quando uma resposta sair errada, registra aqui o motivo e o que vale lembrar na próxima tentativa.</p>' : `
    <p class="muted">As questões corrigidas ficam no histórico. Se tu marcou “Chutei”, a causa sugerida é Chute. Tu pode mudar a causa e anotar o que aprendeu.</p>
    <div class="estudo-acoes">
      ${filtro('data-erro-mat','Matéria do erro',[['','Todas as matérias'], ...materias.map(m => [m,m])])}
      ${filtro('data-erro-prova','Prova do erro',[['','Todas as provas'], ...provas.map(e => [e.id,e.titulo])])}
      ${filtro('data-erro-causa','Causa do erro',[['todas','Todas as causas'], ...causas])}
      ${filtro('data-erro-estado','Situação',[['','Todo o histórico'],['pendente','Pendentes'],['corrigida','Corrigidas']])}
    </div><div data-fichas></div>`}
  </section>`;
}
function ficha({ q, a, n, causa, nota, corrigida }) {
  const grau = CONFIANCA.find(c => c.id === a.extra?.confianca);
  const nome = `${a.mat} · ${a.cont}`;
  const prova = BANK.provas.find(e => e.id === a.prova);
  const ref = `${prova?.titulo || a.vest} · Questão ${q.n}`;
  return `<li class="estudo-row" data-ficha="${esc(q.id)}">
    <div><b>${esc(nome)}</b><small>${esc(ref)}</small>
      <small>${corrigida ? 'Corrigida' : 'Pendente'} · ${nn(n,'erro','erros')} · Último em ${dm(a.at)}${grau ? ' · ' + grau.label : ''}</small></div>
    ${filtro('data-causa','Causa · '+ref,causas,causa)}
    <label class="erro-nota">Minha nota<textarea data-nota aria-label="Nota · ${esc(ref)}" maxlength="1200" rows="2" placeholder="O que vale lembrar?">${esc(nota)}</textarea></label>
    <button class="link" data-refazer>Refazer</button></li>`;
}
function mount(root, ctx) {
  const box = root.querySelector('[data-caderno]'), out = box.querySelector('[data-fichas]');
  if (!out) return;
  const valor = nome => box.querySelector('[data-erro-' + nome + ']').value;
  let lista;
  function pintar() {
    const mat = valor('mat'), prova = valor('prova'), causa = valor('causa'), estado = valor('estado');
    lista = historico().filter(x => (!mat || x.a.mat === mat) && (!prova || x.a.prova === prova)
      && (causa === 'todas' || causa === x.causa) && (!estado || x.corrigida === (estado === 'corrigida')));
    const grupos = causas.map(([id, nome]) => {
      const itens = lista.filter(x => x.causa === id);
      return itens.length ? `<details open><summary>${nome} · ${nn(itens.length,'questão','questões')}</summary><ul>${itens.map(ficha).join('')}</ul></details>` : '';
    });
    out.innerHTML = `<div class="estudo-acoes"><span role="status">${lista.length ? nn(lista.length,'questão','questões') : 'Nenhuma questão com esses filtros.'}</span>
      ${lista.length ? `<button class="btn btn-blue" data-refazer-filtro>Refazer só estas ${ARR}</button>` : '<button class="link" data-erro-limpar>Limpar filtros</button>'}</div>${grupos.join('')}`;
    ctx.refresh();
  }
  function guardar(el, campo) {
    const id = el.closest('[data-ficha]').dataset.ficha;
    const d = dados();
    d[id] = { ...d[id], [campo]: el.value };
    Store.save();
    return id;
  }
  ctx.on(box, 'input', e => { if (e.target.matches('[data-nota]')) guardar(e.target, 'nota'); });
  ctx.on(box, 'change', e => {
    if (!e.target.matches('select')) return;
    const id = e.target.matches('[data-causa]') && guardar(e.target, 'causa');
    pintar();
    if (id) (out.querySelector(`[data-ficha="${CSS.escape(id)}"] [data-causa]`) || box.querySelector('[data-erro-causa]')).focus({ preventScroll: true });
  });
  ctx.on(box, 'click', e => {
    if (e.target.closest('[data-erro-limpar]')) {
      box.querySelectorAll('.estudo-acoes select').forEach(el => el.selectedIndex = 0);
      pintar();
    }
    const row = e.target.closest('[data-refazer]');
    if (row || e.target.closest('[data-refazer-filtro]')) {
      const ids = row ? [row.closest('[data-ficha]').dataset.ficha] : lista.map(x => x.q.id);
      treinar(ctx, 'caderno', 'Caderno de erros', ids);
    }
  });
  ctx.on(out, 'toggle', () => ctx.refresh(), true);
  pintar();
}
const CadernoErros = { html, mount };
Object.assign(Z, { CadernoErros });
})();
