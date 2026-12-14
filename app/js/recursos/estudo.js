(function () {
'use strict';
const Z = window.Z;
const { Store, startSession, esc, CHEV } = Z;

// Uma sessão filtrada só pode retomar a mesma seleção de questões.
function treinar(ctx, origem, title, ids, kind = 'revisao') {
  const qids = [...new Set(ids)].filter(id => Store.byId(id));
  if (!qids.length) return ctx.toast('Nenhuma questão disponível nesse recorte.');
  const key = origem + ':' + qids.join(',');
  startSession(ctx, Store.openSession({ kind, key, qids, title, plan: qids.length }));
}
function filtro(attr, nome, opcoes, valor) {
  return `<label class="select"><span class="sr">${esc(nome)}</span><select ${attr}>${opcoes.map(([v, t]) =>
    `<option value="${esc(v)}"${v === valor ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>${CHEV}</label>`;
}
const diaCurto = k => k.slice(8, 10) + '/' + k.slice(5, 7);
Object.assign(Z, { treinar, filtro, diaCurto });
})();
