/* ═══════════════════════════════════════════════════════════
   Zênite — contas (Supabase), sem biblioteca: só fetch na API REST do Supabase Auth e do banco.
   Carregado ANTES da Store: quando o aluno volta do link do e-mail (#access_token=…), a conta é
   ativada e o perfil dela já é o que a Store abre.

   Sem conta, nada muda: o perfil "local" continua só neste navegador.
   Com conta, cada conta tem o seu perfil (c-<id do usuário>) no registro zenite:perfis, e a
   sincronização (dados/nuvem.js) leva o documento D para a tabela public.progresso.

   A chave abaixo é a "publishable" (pública): ela só deixa cada aluno ler e gravar a própria linha,
   por causa das regras de segurança (ferramentas/supabase/esquema.sql).
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const CFG = {
  url: 'https://edzwqugasohpwsbtddii.supabase.co',
  chave: 'sb_publishable_ew-PYJr2Yu_9xX_iVfJlUw_58MQmDe9',
};
const PKEY = 'zenite:perfis', PEND = 'zenite:conta:pendente', AVISO = 'zenite:conta:aviso';
const SKEY = pid => `zenite:conta:${pid}`;
const pidDe = uid => `c-${uid}`;

let LS = null;
try { LS = window.localStorage; } catch (e) { LS = null; }
const rd = k => { try { const s = LS && LS.getItem(k); return s ? JSON.parse(s) : null; } catch (e) { return null; } };
const wr = (k, v) => { try { if (LS) LS.setItem(k, JSON.stringify(v)); } catch (e) { /* sem espaço: a conta fica só nesta visita */ } };
const rm = k => { try { if (LS) LS.removeItem(k); } catch (e) { /* nada */ } };

/* registro de perfis (o mesmo que a Store lê) */
function perfis() {
  const P = rd(PKEY);
  return P && P.perfis ? P : { atual: 'local', perfis: { local: { id: 'local', nome: 'Marco Antonio', curso: 'Medicina', criado: Date.now() } } };
}
const atual = () => { const P = perfis(); return P.perfis[P.atual] ? P.atual : Object.keys(P.perfis)[0]; };

/* JWT: só para ler quem é o usuário (sem confiar nele para nada além de mostrar e escolher o perfil) */
function jwt(t) {
  try { const b = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(decodeURIComponent(escape(atob(b + '='.repeat((4 - b.length % 4) % 4))))); }
  catch (e) { return null; }
}
const normalizar = s => {
  const u = s.user || {}, j = jwt(s.access_token) || {};
  return {
    access_token: s.access_token, refresh_token: s.refresh_token,
    expires_at: s.expires_at ? Number(s.expires_at) : Math.floor(Date.now() / 1000) + Number(s.expires_in || 3600),
    user: { id: u.id || j.sub, email: u.email || j.email || '' },
  };
};

/* a conta entra: o perfil dela vira o atual; o progresso do perfil de antes pode ser juntado */
function ativar(s, juntar, de) {
  const S = normalizar(s);
  if (!S.user.id || !S.refresh_token) throw new Error('Resposta do login sem usuário.');
  const P = perfis(), pid = pidDe(S.user.id), antes = de || atual();
  const nomeAntes = (P.perfis[antes] && P.perfis[antes].nome) || '';
  if (!P.perfis[pid]) P.perfis[pid] = { id: pid, nome: (antes === 'local' && nomeAntes) || S.user.email.split('@')[0], curso: 'Medicina', criado: Date.now() };
  P.perfis[pid].conta = { id: S.user.id, email: S.user.email };
  P.atual = pid;
  wr(PKEY, P);
  wr(SKEY(pid), S);
  if (juntar && antes !== pid) wr(PEND, { de: antes, em: Date.now() });
  return pid;
}

/* ── volta do e-mail (confirmação de cadastro ou link de entrada): #access_token=…&refresh_token=… ── */
(function retorno() {
  const h = location.hash;
  if (!/(^#|&)(access_token|error_description|error)=/.test(h.replace(/^#\/?/, '#'))) return;
  const q = new URLSearchParams(h.replace(/^#\/?/, ''));
  const limpo = location.pathname + location.search + '#/conta';
  if (q.get('access_token') && q.get('refresh_token')) {
    try {
      const pend = rd(PEND + ':pedido');
      rm(PEND + ':pedido');
      ativar({ access_token: q.get('access_token'), refresh_token: q.get('refresh_token'), expires_at: q.get('expires_at'), expires_in: q.get('expires_in') }, pend ? pend.juntar : true, pend && pend.de);
      try { sessionStorage.setItem(AVISO, JSON.stringify({ ok: true, t: q.get('type') === 'signup' ? 'E-mail confirmado. Tua conta está pronta.' : 'Pronto, tu entrou na tua conta.' })); } catch (e) { /* nada */ }
    } catch (e) { console.error('Zênite: link de entrada inválido', e); }
  } else {
    const d = q.get('error_code') === 'otp_expired' ? 'Esse link expirou ou já foi usado. Pede um novo.' : (q.get('error_description') || 'Não deu para entrar com esse link.').replace(/\+/g, ' ');
    try { sessionStorage.setItem(AVISO, JSON.stringify({ ok: false, t: d })); } catch (e) { /* nada */ }
  }
  history.replaceState(null, '', limpo);
})();

/* ── chamadas ── */
const ERROS = [
  [/invalid login credentials|invalid_credentials|invalid_grant/i, 'E-mail ou senha não conferem.'],
  [/email not confirmed|email_not_confirmed/i, 'Falta confirmar o e-mail: abre o link que mandamos para ti.'],
  [/already registered|user_already_exists/i, 'Já existe uma conta com esse e-mail. Entra com a senha ou pede um link.'],
  [/password.*(at least|characters)|weak_password/i, 'A senha precisa ter pelo menos 6 caracteres.'],
  [/rate limit|over_email_send_rate_limit|too many/i, 'Muitos pedidos seguidos. Espera um pouco e tenta de novo.'],
  [/invalid.*email|validation_failed|email_address_invalid/i, 'Esse e-mail não parece válido.'],
  [/signups? not allowed|signup_disabled/i, 'O cadastro de contas novas está fechado.'],
  [/refresh token|session_not_found|refresh_token_not_found/i, 'Tua sessão expirou. Entra de novo.'],
  [/relation .* does not exist|PGRST205|could not find the table/i, 'A tabela do Zênite ainda não foi criada no Supabase.'],
];
class ErroConta extends Error {
  constructor(msg, status, cru) { super(msg); this.status = status; this.cru = cru; }
}
async function req(caminho, { metodo = 'GET', corpo, token, cab = {} } = {}) {
  let r;
  try {
    r = await fetch(CFG.url + caminho, {
      method: metodo,
      headers: { apikey: CFG.chave, 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...cab },
      body: corpo === undefined ? undefined : JSON.stringify(corpo),
    });
  } catch (e) { throw new ErroConta('Sem conexão com o servidor. Teu progresso fica guardado neste aparelho.', 0, String(e)); }
  const txt = await r.text();
  let j = null;
  try { j = txt ? JSON.parse(txt) : null; } catch (e) { j = null; }
  if (!r.ok) {
    const cru = j ? [j.error_code, j.code, j.error, j.msg, j.message, j.error_description].filter(Boolean).join(' · ') : txt.slice(0, 200);
    const achou = ERROS.find(([re]) => re.test(cru));
    throw new ErroConta(achou ? achou[1] : `O servidor recusou (${r.status}).`, r.status, cru);
  }
  return j;
}
const volta = () => location.origin + location.pathname;

/* sessão do perfil atual */
const sessao = (pid = atual()) => rd(SKEY(pid));
const conta = (pid = atual()) => { const p = perfis().perfis[pid]; return p && p.conta ? p.conta : null; };
let renovando = null;
async function token() {
  const pid = atual(), S = sessao(pid);
  if (!S) throw new ErroConta('Entra na tua conta para sincronizar.', 401, 'sem sessão');
  if (S.expires_at - 60 > Date.now() / 1000) return S.access_token;
  if (!renovando) renovando = req('/auth/v1/token?grant_type=refresh_token', { metodo: 'POST', corpo: { refresh_token: S.refresh_token } })
    .then(n => { const N = normalizar(n); wr(SKEY(pid), N); return N.access_token; })
    .catch(e => { if (e.status >= 400 && e.status < 500) rm(SKEY(pid)); throw e; })
    .finally(() => { renovando = null; });
  return renovando;
}

/* pedido feito nesta página: o que fazer quando a conta entrar (pode ser depois do link do e-mail) */
const pedido = juntar => wr(PEND + ':pedido', { juntar: !!juntar, de: atual(), em: Date.now() });

window.Conta = {
  CFG, pidDe, perfis, atual, conta, sessao, ErroConta,
  logado: () => !!(conta() && sessao()),
  aviso() { try { const a = JSON.parse(sessionStorage.getItem(AVISO) || 'null'); sessionStorage.removeItem(AVISO); return a; } catch (e) { return null; } },
  pendente: () => rd(PEND),
  limparPendente: () => rm(PEND),

  async entrar(email, senha, juntar) {
    const s = await req('/auth/v1/token?grant_type=password', { metodo: 'POST', corpo: { email, password: senha } });
    return ativar(s, juntar);
  },
  async cadastrar(email, senha, juntar) {
    pedido(juntar);
    const s = await req(`/auth/v1/signup?redirect_to=${encodeURIComponent(volta())}`, { metodo: 'POST', corpo: { email, password: senha } });
    if (s && s.access_token) return { pid: ativar(s, juntar) };   /* projeto sem confirmação por e-mail */
    return { confirmar: true };
  },
  async link(email, juntar) {
    pedido(juntar);
    await req(`/auth/v1/otp?redirect_to=${encodeURIComponent(volta())}`, { metodo: 'POST', corpo: { email, create_user: true } });
  },
  async trocarSenha(senha) {
    await req('/auth/v1/user', { metodo: 'PUT', corpo: { password: senha }, token: await token() });
  },
  /* sai da conta: a cópia deste aparelho fica (a nuvem tem tudo); volta para o perfil sem conta */
  async sair() {
    const pid = atual(), S = sessao(pid);
    if (S) req('/auth/v1/logout?scope=local', { metodo: 'POST', token: S.access_token }).catch(() => {});
    rm(SKEY(pid));
    const P = perfis();
    P.atual = P.perfis.local ? 'local' : Object.keys(P.perfis).find(k => !P.perfis[k].conta) || 'local';
    if (!P.perfis[P.atual]) P.perfis.local = { id: 'local', nome: 'Estudante', curso: 'Medicina', criado: Date.now() };
    wr(PKEY, P);
  },
  usarPerfil(pid) { const P = perfis(); if (!P.perfis[pid]) return false; P.atual = pid; wr(PKEY, P); return true; },
  novoPerfil(nome) {
    const P = perfis(), id = `p-${Date.now().toString(36)}`;
    P.perfis[id] = { id, nome: String(nome || 'Estudante').trim().slice(0, 60) || 'Estudante', curso: 'Medicina', criado: Date.now() };
    P.atual = id;
    wr(PKEY, P);
    return id;
  },

  /* tabela public.progresso: uma linha por aluno */
  async baixar(soData) {
    const c = conta();
    const r = await req(`/rest/v1/progresso?select=${soData ? 'atualizado' : 'doc,atualizado'}&user_id=eq.${encodeURIComponent(c.id)}`, { token: await token() });
    return r && r[0] ? r[0] : null;
  },
  async enviar(doc) {
    const c = conta();
    const r = await req('/rest/v1/progresso?on_conflict=user_id', {
      metodo: 'POST', token: await token(),
      cab: { Prefer: 'resolution=merge-duplicates,return=representation' },
      corpo: { user_id: c.id, doc, atualizado: new Date().toISOString(), aparelho: (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '' },
    });
    return r && r[0] ? r[0].atualizado : null;
  },
};
})();
