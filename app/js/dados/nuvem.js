/* ═══════════════════════════════════════════════════════════
   Zênite — sincronização com a nuvem (só quando o perfil atual tem conta).
   Ciclo: baixa a cópia da nuvem → junta com a daqui (Store.mesclar: tentativas pelo id, XP pela ref)
   → envia o resultado. Roda ao abrir, um tempo depois de cada mudança, ao sair da aba e ao voltar a
   conexão. Sem internet, tudo continua funcionando e fica guardado neste aparelho.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Store = window.Store, Conta = window.Conta;
const ESPERA = 20000;          /* depois de uma mudança, espera este tanto antes de enviar */
const subs = new Set();
const E = { estado: 'desligado', ultimo: null, erro: null, nuvem: null };
const avisa = () => subs.forEach(fn => { try { fn({ ...E }); } catch (e) { console.error(e); } });
const muda = o => { Object.assign(E, o); avisa(); };

let rodando = null, de_novo = false, timer = null, enviado = null, visto = null;
const ligado = () => !!Conta.conta();

async function ciclo() {
  if (!ligado()) return muda({ estado: 'desligado' });
  if (!Conta.sessao()) return muda({ estado: 'sessao', erro: 'Entra de novo na tua conta para sincronizar.' });
  muda({ estado: 'sincronizando', erro: null });
  try {
    /* 1. o que mudou na nuvem desde a última vez */
    const meta = await Conta.baixar(true);
    if (meta && meta.atualizado !== visto) {
      const r = await Conta.baixar(false);
      if (r && r.doc) Store.mesclar(r.doc);
      visto = r ? r.atualizado : null;
    }
    /* 2. progresso de outro perfil deste aparelho que o aluno pediu para juntar ao entrar */
    const p = Conta.pendente();
    if (p && p.de && p.de !== Store.pid) {
      try { const doc = JSON.parse(localStorage.getItem(`zenite:v3:${p.de}`) || 'null'); if (doc) Store.mesclar(doc); }
      catch (e) { console.error('Zênite: não deu para juntar o perfil ' + p.de, e); }
    }
    Conta.limparPendente();
    /* 3. envia se tem algo novo aqui */
    const D = Store.data;
    if (!meta || D.mod !== enviado) {
      visto = await Conta.enviar(Store.exportar());
      enviado = D.mod;
    }
    muda({ estado: 'ok', ultimo: Date.now(), nuvem: visto });
  } catch (e) {
    const offline = e && e.status === 0;
    muda({ estado: offline ? 'offline' : e && e.status === 401 && !Conta.sessao() ? 'sessao' : 'erro', erro: e ? e.message : String(e) });
    if (!(e instanceof Conta.ErroConta)) console.error(e);
  }
}

/* uma sincronização por vez; se pedirem outra no meio, roda mais uma no fim */
function sincronizar() {
  clearTimeout(timer); timer = null;
  if (rodando) { de_novo = true; return rodando; }
  rodando = ciclo().finally(() => { rodando = null; if (de_novo) { de_novo = false; sincronizar(); } });
  return rodando;
}
const depois = (ms = ESPERA) => { if (ligado() && !timer && !rodando) timer = setTimeout(sincronizar, ms); };

if (ligado()) {
  Store.on(ev => { if (ev.type === 'save' && Store.data.mod !== enviado) depois(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (Store.data.mod !== enviado) sincronizar(); } else if (!E.ultimo || Date.now() - E.ultimo > 60000) sincronizar(); });
  addEventListener('online', () => sincronizar());
  setTimeout(sincronizar, 300);
}

/* outra aba entrou, saiu ou trocou de perfil: esta aba abre o mesmo perfil */
addEventListener('storage', e => {
  if (e.key !== 'zenite:perfis') return;
  try { const P = JSON.parse(e.newValue || 'null'); if (P && P.atual && P.atual !== Store.pid) location.reload(); } catch (x) { /* nada */ }
});

window.Nuvem = {
  get estado() { return { ...E }; },
  sincronizar, depois,
  on(fn) { subs.add(fn); return () => subs.delete(fn); },
};
})();
