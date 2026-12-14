/* ═══════════════════════════════════════════════════════════
   Zênite — página Conta (#/conta)
   Entrar com senha ou link no e-mail, sincronização, perfis deste navegador e cópia de segurança.
   Os dados ficam em dados/supabase.js (Conta) e dados/nuvem.js (Nuvem).
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const { ARR, Pages, SEP, Store, appFoot, appHeader, esc, fmt } = Z;
const Conta = window.Conta, Nuvem = window.Nuvem;

const respostasDe = pid => {
  if (pid === Store.pid) return Store.data.attempts.length;
  try { const d = JSON.parse(localStorage.getItem(`zenite:v3:${pid}`) || 'null'); return d && Array.isArray(d.attempts) ? d.attempts.length : 0; }
  catch (e) { return 0; }
};
const nResp = n => `${fmt(n)} ${n === 1 ? 'resposta' : 'respostas'}`;
const quando = t => {
  if (!t) return '';
  const s = Math.round((Date.now() - t) / 1000);
  if (s < 60) return 'agora há pouco';
  if (s < 3600) return `há ${Math.round(s / 60)} min`;
  return new Date(t).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
};
const ESTADO = {
  desligado: ['', 'Sem conta: o progresso fica só neste navegador.'],
  sincronizando: ['', 'Sincronizando…'],
  ok: ['ok', 'Sincronizado'],
  offline: ['warn', 'Sem conexão: o progresso fica guardado aqui e vai quando a internet voltar.'],
  sessao: ['warn', 'A sessão expirou: entra de novo para sincronizar.'],
  erro: ['bad', 'Não deu para sincronizar.'],
};
const estadoTxt = e => {
  const [k, t] = ESTADO[e.estado] || ESTADO.erro;
  const extra = e.estado === 'ok' ? ` ${quando(e.ultimo)}.` : e.estado === 'erro' && e.erro ? ` ${e.erro}` : '';
  return { k, t: t + extra };
};

const campo = (nome, rotulo, tipo, extra = '') => `<label class="ct-field"><span>${rotulo}</span><input name="${nome}" type="${tipo}" ${extra}></label>`;

function entrarHTML(c) {
  const n = Store.data.attempts.length;
  const reentrar = c && !Conta.sessao();
  return `<section class="card ct-card" data-entrar>
    <div class="card-h"><h2 class="h2 serif" data-a>${reentrar ? 'Entra de novo' : 'Entrar'}</h2><p class="cad-list-sub" data-a>${reentrar ? `Tua sessão expirou. O progresso deste aparelho continua aqui e sobe quando tu entrar.` : 'Com conta, o teu progresso vai junto para o celular, o computador e qualquer navegador.'}</p></div>
    <div class="chips ct-modo" role="group" aria-label="Como entrar" data-modo>
      <button class="chip on" data-m="senha" aria-pressed="true">Com senha</button>
      <button class="chip" data-m="link" aria-pressed="false">Link no e-mail</button>
    </div>
    <form class="ct-form" data-form novalidate>
      ${campo('email', 'E-mail', 'email', `autocomplete="email" required${c ? ` value="${esc(c.email)}"` : ''}`)}
      <div data-so="senha">${campo('senha', 'Senha', 'password', 'autocomplete="current-password" minlength="6"')}</div>
      ${!reentrar && n ? `<label class="ct-check"><input type="checkbox" name="juntar" checked><span>Levar o progresso deste perfil (${nResp(n)}) para a conta</span></label>` : ''}
      <p class="ct-msg" data-msg role="status" aria-live="polite"></p>
      <div class="ct-acts">
        <button class="btn btn-blue" type="submit" data-acao="entrar"><span data-so="senha">Entrar</span><span data-so="link" hidden>Mandar link</span> ${ARR}</button>
        <button class="side link" type="button" data-acao="criar" data-so="senha">Criar conta</button>
        <button class="side link" type="button" data-acao="esqueci" data-so="senha">Esqueci a senha</button>
      </div>
    </form>
    <p class="note ct-note" data-a>Sem conta, o Zênite continua funcionando como sempre, só neste navegador. O link no e-mail serve para entrar sem senha, e também para criar a conta.</p>
  </section>`;
}

function contaHTML(c) {
  const p = Store.profile(), e = estadoTxt(Nuvem.estado);
  return `<section class="card ct-card" data-logado>
    <div class="card-h"><h2 class="h2 serif" data-a>Tua conta</h2><p class="cad-list-sub" data-a>${esc(c.email)}</p></div>
    <div class="ct-rows">
      <div class="ct-row"><b>Sincronização</b><div class="ct-sync"><span class="ct-dot ${e.k}" data-sync-dot></span><span data-sync>${esc(e.t)}</span><button class="side link" data-acao="sync">Sincronizar agora</button></div></div>
      <form class="ct-row" data-nome><b>Nome</b><div class="ct-inline">${campo('nome', 'Nome', 'text', `value="${esc(p.nome)}" maxlength="60" autocomplete="name"`)}<button class="side link" type="submit">Salvar</button></div></form>
      <form class="ct-row" data-senha><b>Senha</b><div class="ct-inline">${campo('senha', 'Nova senha', 'password', 'minlength="6" autocomplete="new-password" placeholder="Nova senha"')}<button class="side link" type="submit">Trocar senha</button></div></form>
      <div class="ct-row"><b>Sair</b><div class="ct-inline"><p class="ct-hint">O progresso fica salvo na conta e também neste aparelho.</p><button class="side link ct-sair" data-acao="sair">Sair da conta</button></div></div>
    </div>
    <p class="ct-msg" data-msg role="status" aria-live="polite"></p>
  </section>`;
}

function perfisHTML() {
  const P = Conta.perfis(), ids = Object.keys(P.perfis);
  return `<section class="card cad-list ct-card">
    <div class="card-h"><h2 class="h2 serif" data-a>Perfis neste navegador</h2><p class="cad-list-sub" data-a>Cada perfil tem o próprio progresso. Bom para quem divide o computador.</p></div>
    <div class="cad-rows ct-perfis">${ids.map(id => {
      const p = P.perfis[id], em = id === Store.pid;
      return `<div class="ct-perfil${em ? ' on' : ''}"><div><b>${esc(p.nome)}</b><span>${p.conta ? esc(p.conta.email) : 'Sem conta, só neste navegador'} · ${nResp(respostasDe(id))}</span></div>${em ? '<span class="pill tone t-blue">Em uso</span>' : `<button class="side link" data-usar="${esc(id)}">Usar este perfil</button>`}</div>`;
    }).join('')}</div>
    <form class="ct-novo" data-novo>${campo('nome', 'Nome do novo perfil', 'text', 'maxlength="60" placeholder="Nome do novo perfil"')}<button class="side link" type="submit">Criar perfil sem conta</button></form>
  </section>`;
}

const backupHTML = () => `<section class="card ct-card">
    <div class="card-h"><h2 class="h2 serif" data-a>Cópia de segurança</h2><p class="cad-list-sub" data-a>Um arquivo com todo o teu progresso deste perfil. Restaurar junta a cópia com o que já está aqui: nada se perde.</p></div>
    <div class="ct-acts">
      <button class="btn btn-blue" data-acao="baixar">Baixar cópia ${ARR}</button>
      <label class="side link ct-file">Restaurar de um arquivo<input type="file" accept="application/json,.json" data-restaurar hidden></label>
    </div>
    <p class="ct-msg" data-msg-bk role="status" aria-live="polite"></p>
  </section>`;

Pages.conta = {
  rota: true,
  title: 'Conta — Zênite',
  html: () => {
    const c = Conta.conta(), logado = c && Conta.sessao();
    return `
  <div class="page">
    ${appHeader('conta')}
    <main class="wrap">
      <section class="ct-head">
        <p class="eyebrow" data-a>Conta${SEP}${esc(Store.profile().nome)}</p>
        <h1 class="ct-title serif" data-split>Teu progresso, em <em>qualquer aparelho.</em></h1>
      </section>
      ${logado ? contaHTML(c) : entrarHTML(c)}
      ${perfisHTML()}
      ${backupHTML()}
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    const msg = (el, t, k = '') => { if (!el) return; el.textContent = t; el.className = 'ct-msg' + (k ? ' ' + k : ''); };
    const ocupado = (b, on) => { if (b) b.disabled = on; };
    const recarregar = () => { location.hash = '#/conta'; location.reload(); };
    const aviso = Conta.aviso();
    if (aviso) ctx.toast(aviso.t);

    /* entrar / criar / link */
    const ent = root.querySelector('[data-entrar]');
    if (ent) {
      const f = ent.querySelector('[data-form]'), m = ent.querySelector('[data-msg]');
      let modo = 'senha';
      const modoSet = v => {
        modo = v;
        ent.querySelectorAll('[data-modo] .chip').forEach(c => { c.classList.toggle('on', c.dataset.m === v); c.setAttribute('aria-pressed', String(c.dataset.m === v)); });
        ent.querySelectorAll('[data-so]').forEach(x => { x.hidden = x.dataset.so !== v; });
        msg(m, '');
      };
      ctx.on(ent.querySelector('[data-modo]'), 'click', e => { const c = e.target.closest('.chip'); if (c) modoSet(c.dataset.m); });
      const dados = () => ({ email: f.email.value.trim(), senha: f.senha.value, juntar: f.juntar ? f.juntar.checked : false });
      const emailOk = s => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
      const agir = async (acao, botao) => {
        const d = dados();
        if (!emailOk(d.email)) return msg(m, 'Escreve um e-mail válido.', 'bad');
        if ((acao === 'entrar' || acao === 'criar') && modo === 'senha' && d.senha.length < 6) return msg(m, 'A senha precisa ter pelo menos 6 caracteres.', 'bad');
        ocupado(botao, true);
        msg(m, acao === 'criar' ? 'Criando a conta…' : modo === 'link' || acao === 'esqueci' ? 'Mandando o link…' : 'Entrando…');
        try {
          if (modo === 'link' || acao === 'esqueci') {
            await Conta.link(d.email, d.juntar);
            msg(m, `Pronto: mandamos um link para ${d.email}. Abre ele neste mesmo navegador para entrar.`, 'ok');
          } else if (acao === 'criar') {
            const r = await Conta.cadastrar(d.email, d.senha, d.juntar);
            if (r.pid) return recarregar();
            msg(m, `Conta criada. Mandamos um e-mail para ${d.email}: abre o link nele, neste mesmo navegador, para confirmar.`, 'ok');
          } else {
            await Conta.entrar(d.email, d.senha, d.juntar);
            return recarregar();
          }
        } catch (e) {
          msg(m, e.message || 'Não deu certo. Tenta de novo.', 'bad');
          if (!(e instanceof Conta.ErroConta)) console.error(e);
        }
        ocupado(botao, false);
      };
      ctx.on(f, 'submit', e => { e.preventDefault(); agir('entrar', f.querySelector('[data-acao="entrar"]')); });
      ctx.on(f, 'click', e => { const b = e.target.closest('[data-acao="criar"], [data-acao="esqueci"]'); if (b) agir(b.dataset.acao, b); });
    }

    /* logado */
    const lg = root.querySelector('[data-logado]');
    if (lg) {
      const m = lg.querySelector('[data-msg]');
      const pinta = e => {
        const t = estadoTxt(e), dot = lg.querySelector('[data-sync-dot]'), s = lg.querySelector('[data-sync]');
        if (!s) return;
        s.textContent = t.t; dot.className = 'ct-dot ' + t.k;
      };
      ctx.cleanup.push(Nuvem.on(pinta));
      const relogio = setInterval(() => pinta(Nuvem.estado), 30000);
      ctx.cleanup.push(() => clearInterval(relogio));
      ctx.on(lg, 'click', async e => {
        const b = e.target.closest('[data-acao]');
        if (!b) return;
        if (b.dataset.acao === 'sync') { ocupado(b, true); await Nuvem.sincronizar(); ocupado(b, false); if (Nuvem.estado.estado === 'ok') ctx.toast('Tudo sincronizado'); }
        if (b.dataset.acao === 'sair') {
          ocupado(b, true);
          msg(m, 'Enviando o que falta…');
          await Nuvem.sincronizar();
          if (Nuvem.estado.estado !== 'ok' && !b.classList.contains('armed')) {
            b.classList.add('armed'); ocupado(b, false);
            msg(m, 'Não deu para enviar o progresso de agora. Ele fica guardado neste aparelho e sobe quando tu entrar de novo. Clica de novo para sair mesmo assim.', 'bad');
            return;
          }
          await Conta.sair();
          recarregar();
        }
      });
      ctx.on(lg.querySelector('[data-nome]'), 'submit', e => {
        e.preventDefault();
        const v = e.target.nome.value.trim();
        if (!v) return msg(m, 'O nome não pode ficar vazio.', 'bad');
        Store.setProfile({ nome: v });
        msg(m, 'Nome salvo.', 'ok');
      });
      ctx.on(lg.querySelector('[data-senha]'), 'submit', async e => {
        e.preventDefault();
        const v = e.target.senha.value;
        if (v.length < 6) return msg(m, 'A senha precisa ter pelo menos 6 caracteres.', 'bad');
        try { await Conta.trocarSenha(v); e.target.senha.value = ''; msg(m, 'Senha trocada.', 'ok'); }
        catch (x) { msg(m, x.message, 'bad'); }
      });
    }

    /* perfis */
    ctx.on(root.querySelector('.ct-perfis'), 'click', e => {
      const b = e.target.closest('[data-usar]');
      if (b && Conta.usarPerfil(b.dataset.usar)) recarregar();
    });
    ctx.on(root.querySelector('[data-novo]'), 'submit', e => {
      e.preventDefault();
      const v = e.target.nome.value.trim();
      if (!v) { e.target.nome.focus(); return; }
      Conta.novoPerfil(v);
      recarregar();
    });

    /* cópia de segurança */
    const mb = root.querySelector('[data-msg-bk]');
    ctx.on(root.querySelector('[data-acao="baixar"]'), 'click', () => {
      const blob = new Blob([JSON.stringify(Store.exportar(), null, 1)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `zenite-${Store.profile().nome.split(' ')[0].toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '') || 'perfil'}-${Store.dayKey()}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      msg(mb, 'Cópia baixada.', 'ok');
    });
    ctx.on(root.querySelector('[data-restaurar]'), 'change', async e => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      try {
        const r = Store.mesclar(JSON.parse(await f.text()));
        ctx.toast(r.tentativas ? `Cópia juntada: ${nResp(r.tentativas)} novas${r.xp ? `, +${fmt(r.xp)} XP` : ''}` : 'Cópia juntada. Ela não tinha nenhuma resposta nova.');
        msg(mb, 'Cópia juntada.', 'ok');
      } catch (x) { msg(mb, x instanceof SyntaxError ? 'Esse arquivo não é uma cópia do Zênite.' : x.message, 'bad'); }
      e.target.value = '';
    });
  },
};
})();
