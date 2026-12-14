/* Zênite — contas e sincronização (C1/C2), com um Supabase de mentira (o site não sabe a diferença):
   entrar com senha, link do e-mail, erro, dois aparelhos juntando progresso sem duplicar XP,
   salvas que somem nos dois, sem conexão, sair, perfis e cópia de segurança. */
const { page, U, chromium, devices } = require('./lib.js');
const res = [];
const ok = (n, c, i = '') => { res.push(!!c); console.log(c ? 'PASSOU' : 'FALHOU', '|', n, i !== '' ? '| ' + JSON.stringify(i) : ''); };
const W = ms => new Promise(r => setTimeout(r, ms));
const SB = 'https://edzwqugasohpwsbtddii.supabase.co';

/* ── o servidor de mentira: usuários, sessões e a tabela progresso ── */
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = u => `${b64({ alg: 'HS256' })}.${b64({ sub: u.id, email: u.email, exp: Math.floor(Date.now() / 1000) + 3600 })}.x`;
const S = { users: { 'aluno@exemplo.com': { id: '11111111-2222-3333-4444-555555555555', email: 'aluno@exemplo.com', senha: 'segredo1' } }, linhas: {}, pedidos: [], fora: false };
const sessao = u => ({ access_token: jwt(u), refresh_token: 'r-' + u.id, expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, token_type: 'bearer', user: { id: u.id, email: u.email } });
const quem = req => { const a = req.headers()['authorization'] || ''; try { return JSON.parse(Buffer.from(a.split(' ')[1].split('.')[1], 'base64url').toString()).sub; } catch (e) { return null; } };
async function supabase(route) {
  const req = route.request(), u = new URL(req.url()), m = req.method();
  S.pedidos.push(`${m} ${u.pathname}`);
  if (S.fora) return route.abort('internetdisconnected');
  const json = (status, body) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body), headers: { 'access-control-allow-origin': '*' } });
  if (m === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
  if (!req.headers()['apikey']) return json(401, { message: 'No API key found in request' });
  const corpo = () => { try { return JSON.parse(req.postData() || '{}'); } catch (e) { return {}; } };
  if (u.pathname === '/auth/v1/token') {
    const c = corpo();
    if (u.searchParams.get('grant_type') === 'password') {
      const us = S.users[c.email];
      return us && us.senha === c.password ? json(200, sessao(us)) : json(400, { code: 400, error_code: 'invalid_credentials', msg: 'Invalid login credentials' });
    }
    const us = Object.values(S.users).find(x => 'r-' + x.id === c.refresh_token);
    return us ? json(200, sessao(us)) : json(400, { error_code: 'refresh_token_not_found', msg: 'Invalid Refresh Token' });
  }
  if (u.pathname === '/auth/v1/signup') { S.ultimoRedirect = u.searchParams.get('redirect_to'); return json(200, { id: 'novo', email: corpo().email }); }
  if (u.pathname === '/auth/v1/otp') { S.ultimoRedirect = u.searchParams.get('redirect_to'); return json(200, {}); }
  if (u.pathname === '/auth/v1/logout') return route.fulfill({ status: 204 });
  if (u.pathname === '/auth/v1/user') return quem(req) ? json(200, { id: quem(req) }) : json(401, { msg: 'no' });
  if (u.pathname === '/rest/v1/progresso') {
    const uid = quem(req);
    if (!uid) return json(401, { message: 'JWT expected' });
    if (m === 'GET') {
      if (u.searchParams.get('user_id') !== 'eq.' + uid) return json(200, []);
      const l = S.linhas[uid];
      return json(200, l ? [u.searchParams.get('select') === 'atualizado' ? { atualizado: l.atualizado } : l] : []);
    }
    const c = corpo();
    if (c.user_id !== uid) return json(403, { message: 'new row violates row-level security policy' });
    S.linhas[uid] = { doc: c.doc, atualizado: new Date(Date.now() + Object.keys(S.linhas).length).toISOString() + Math.random() };
    return json(201, [{ atualizado: S.linhas[uid].atualizado }]);
  }
  return json(404, { message: 'nf' });
}
const aparelho = async (b, opts = { viewport: { width: 1440, height: 900 } }) => {
  const p = await page(b, opts);
  await p.context().route(SB + '/**', supabase);
  return p;
};
const go = async (p, h) => { await p.evaluate(h => { location.hash = h; }, h); await W(1500); };
const responder = (p, n, de = 0, certo = true) => p.evaluate(([n, de, certo]) => {
  const qs = ZBank.questoes.filter(q => !q.lingua && !q.anulada).slice(de, de + n), s = Store.active();
  qs.forEach(q => Store.answer(q, certo ? q.resposta : (q.resposta + 1) % q.alternativas.length, { sid: s.id }));
  return qs.map(q => q.id);
}, [n, de, certo]);
const estado = p => p.evaluate(() => ({ pid: Store.pid, att: Store.data.attempts.length, xp: Store.state.total, refs: Store.data.xp.length, uniq: new Set(Store.data.xp.map(x => x.ref)).size, nuvem: Nuvem.estado.estado, logado: Conta.logado() }));
const esperaSync = async p => { for (let i = 0; i < 40; i++) { const e = await p.evaluate(() => Nuvem.estado.estado); if (e !== 'sincronizando' && e !== 'desligado') return e; await W(150); } return 'tempo'; };
const entrar = async (p, email, senha, juntar = true) => {
  await go(p, '#/conta');
  await p.fill('[data-entrar] input[name=email]', email);
  await p.fill('[data-entrar] input[name=senha]', senha);
  const j = await p.$('[data-entrar] input[name=juntar]');
  if (j && !juntar) await j.uncheck();
  await Promise.all([p.waitForEvent('load', { timeout: 8000 }).catch(() => null), p.click('[data-acao="entrar"]')]);
  await W(2200);
};

(async () => {
  const b = await chromium.launch();
  const A = await aparelho(b);
  await A.goto(U + '#/inicio'); await W(2500);

  /* 1. sem conta não fala com o servidor */
  for (const r of ['questoes', 'provas', 'simulados', 'revisao']) await go(A, '#/' + r);
  ok('sem conta, nenhuma chamada ao Supabase', S.pedidos.length === 0, S.pedidos);
  const qa = await responder(A, 3, 0);
  await go(A, '#/conta');
  ok('página Conta oferece entrar e levar o progresso', await A.$('[data-entrar] input[name=juntar]') !== null && /3 respostas/.test(await A.textContent('[data-entrar]')));
  ok('Conta está no menu e no rodapé', await A.$('#menu a[href="#/conta"]') !== null && await A.$('.a-foot a[href="#/conta"]') !== null);

  /* 2. senha errada */
  await A.fill('[data-entrar] input[name=email]', 'aluno@exemplo.com');
  await A.fill('[data-entrar] input[name=senha]', 'errada12');
  await A.click('[data-acao="entrar"]'); await W(800);
  ok('senha errada avisa em português', /E-mail ou senha não conferem/.test(await A.textContent('[data-entrar] [data-msg]')), await A.textContent('[data-entrar] [data-msg]'));
  await A.fill('[data-entrar] input[name=email]', 'nao-e-email');
  await A.click('[data-acao="entrar"]'); await W(300);
  ok('e-mail inválido nem vai ao servidor', /e-mail válido/.test(await A.textContent('[data-entrar] [data-msg]')));

  /* 3. entrar: perfil da conta, progresso levado, enviado à nuvem */
  await entrar(A, 'aluno@exemplo.com', 'segredo1');
  await esperaSync(A);
  let eA = await estado(A);
  const uid = S.users['aluno@exemplo.com'].id;
  ok('entrou: perfil da conta, com as 3 respostas', eA.pid === 'c-' + uid && eA.att === 3 && eA.logado, eA);
  ok('progresso enviado para a nuvem', eA.nuvem === 'ok' && S.linhas[uid] && S.linhas[uid].doc.attempts.length === 3, eA.nuvem);
  ok('perfil sem conta continua intacto no aparelho', await A.evaluate(() => JSON.parse(localStorage.getItem('zenite:v3:local')).attempts.length) === 3);
  ok('página mostra a conta e "Sincronizado"', /aluno@exemplo\.com/.test(await A.textContent('[data-logado]')) && /Sincronizado/.test(await A.textContent('[data-sync]')));

  /* 4. outro aparelho: uma questão igual (certa nos dois) e duas novas */
  const B = await aparelho(b, devices['iPhone 13']);
  await B.goto(U + '#/inicio'); await W(2500);
  await responder(B, 1, 0); await responder(B, 2, 10);
  const xpB0 = (await estado(B)).xp;
  await entrar(B, 'aluno@exemplo.com', 'segredo1');
  await esperaSync(B);
  const eB = await estado(B);
  ok('segundo aparelho junta: 3 + 3 = 6 tentativas', eB.att === 6, eB);
  ok('XP não duplica: cada ref uma vez só', eB.refs === eB.uniq, eB);
  const xpEsperado = await B.evaluate(() => Store.data.xp.reduce((s, x) => s + x.amount, 0));
  ok('XP da questão feita nos dois aparelhos conta uma vez', eB.xp === xpEsperado && eB.xp < eA.xp + xpB0, { eB: eB.xp, A: eA.xp, B: xpB0 });
  ok('primeira tentativa recalculada depois de juntar', await B.evaluate(id => Store.history(id).filter(a => a.first).length === 1 && Store.history(id).length === 2, qa[0]));
  await A.evaluate(() => Nuvem.sincronizar()); await W(300);
  eA = await estado(A);
  ok('primeiro aparelho recebe o que o segundo fez', eA.att === 6 && eA.xp === eB.xp, eA);

  /* 5. salvar num, tirar no outro: some nos dois */
  await A.evaluate(id => { Store.toggleSaved(id); return Nuvem.sincronizar(); }, qa[1]); await W(200);
  await B.evaluate(() => Nuvem.sincronizar()); await W(200);
  ok('questão salva chega no outro aparelho', await B.evaluate(id => !!Store.state.saved[id], qa[1]));
  await W(20);
  await B.evaluate(id => { Store.toggleSaved(id); return Nuvem.sincronizar(); }, qa[1]); await W(200);
  await A.evaluate(() => Nuvem.sincronizar()); await W(200);
  ok('tirar dos salvos também sincroniza', await A.evaluate(id => !Store.state.saved[id], qa[1]));

  /* 6. sem conexão: continua funcionando e avisa */
  S.fora = true;
  await responder(A, 1, 20);
  await A.evaluate(() => Nuvem.sincronizar()); await W(200);
  ok('sem conexão: estado "offline", resposta guardada aqui', (await estado(A)).nuvem === 'offline' && (await estado(A)).att === 7);
  S.fora = false;
  await A.evaluate(() => dispatchEvent(new Event('online'))); await W(600);
  ok('conexão voltou: envia sozinho', (await estado(A)).nuvem === 'ok' && S.linhas[uid].doc.attempts.length === 7);

  /* 7. sessão vencida é renovada com o refresh token */
  await A.evaluate(() => { const k = 'zenite:conta:' + Store.pid, s = JSON.parse(localStorage.getItem(k)); s.expires_at = 1; localStorage.setItem(k, JSON.stringify(s)); });
  const antes = S.pedidos.length;
  await A.evaluate(() => Nuvem.sincronizar()); await W(200);
  ok('token vencido é renovado', S.pedidos.slice(antes).includes('POST /auth/v1/token') && (await estado(A)).nuvem === 'ok');

  /* 8. sair: volta ao perfil sem conta, com o que ele tinha */
  await go(A, '#/conta');
  await Promise.all([A.waitForEvent('load', { timeout: 8000 }).catch(() => null), A.click('[data-acao="sair"]')]);
  await W(2200);
  const eS = await estado(A);
  ok('sair volta ao perfil sem conta (3 respostas) e não sincroniza mais', eS.pid === 'local' && eS.att === 3 && !eS.logado && eS.nuvem === 'desligado', eS);
  ok('depois de sair a página oferece entrar de novo', await A.$('[data-entrar]') !== null);

  /* 9. link do e-mail: tokens na URL viram sessão e somem da barra */
  const C = await aparelho(b);
  await C.goto(U + '#/inicio'); await W(1500);
  await go(C, '#/conta');
  await C.click('[data-modo] [data-m="link"]');
  await C.fill('[data-entrar] input[name=email]', 'aluno@exemplo.com');
  await C.click('[data-acao="entrar"]'); await W(600);
  ok('link pedido, com volta para o site', /mandamos um link/.test(await C.textContent('[data-entrar] [data-msg]')) && S.ultimoRedirect === 'http://zenite.test/index.html', S.ultimoRedirect);
  const s = sessao(S.users['aluno@exemplo.com']);
  await C.goto('about:blank');
  await C.goto(`${U}#access_token=${s.access_token}&expires_at=${s.expires_at}&expires_in=3600&refresh_token=${s.refresh_token}&token_type=bearer&type=magiclink`); await W(3000);
  await esperaSync(C);
  const eC = await estado(C);
  ok('link do e-mail entra na conta e baixa o progresso', eC.logado && eC.att === 7, eC);
  ok('tokens não ficam na barra de endereço', (await C.evaluate(() => location.hash)) === '#/conta');
  await C.goto('about:blank');
  await C.goto(`${U}#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired`); await W(2500);
  ok('link vencido mostra aviso em português', /expirou/.test(await C.textContent('#toast')) && (await C.evaluate(() => location.hash)) === '#/conta', await C.textContent('#toast'));

  /* 10. perfis: novo perfil sem conta e volta */
  await go(C, '#/conta');
  await C.fill('[data-novo] input[name=nome]', 'Irmã');
  await Promise.all([C.waitForEvent('load', { timeout: 8000 }).catch(() => null), C.click('[data-novo] button')]);
  await W(2200);
  const eN = await estado(C);
  ok('perfil novo começa vazio e sem conta', /^p-/.test(eN.pid) && eN.att === 0 && !eN.logado && (await C.evaluate(() => Store.profile().nome)) === 'Irmã', eN);
  await Promise.all([C.waitForEvent('load', { timeout: 8000 }).catch(() => null), C.click(`[data-usar="c-${uid}"]`)]);
  await W(2200);
  ok('volta ao perfil da conta com o progresso', (await estado(C)).att === 7 && (await estado(C)).logado);

  /* 11. cópia de segurança: exportar e juntar num perfil vazio */
  const copia = await C.evaluate(() => Store.exportar());
  const D2 = await aparelho(b);
  await D2.goto(U + '#/inicio'); await W(1500);
  const r = await D2.evaluate(c => { const r1 = Store.mesclar(c); const r2 = Store.mesclar(c); return [r1.tentativas, r2.tentativas, Store.state.total]; }, copia);
  ok('restaurar cópia junta tudo, e restaurar de novo não duplica', r[0] === 7 && r[1] === 0 && r[2] === eC.xp, r);
  const bad = await D2.evaluate(() => { try { Store.mesclar({ v: 2 }); return 'aceitou'; } catch (e) { return e.message; } });
  ok('arquivo que não é do Zênite é recusado', /formato v3/.test(bad), bad);

  /* 12. celular sem rolagem lateral na Conta, e sem erros */
  await go(B, '#/conta');
  ok('Conta no iPhone sem rolagem horizontal', await B.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
  const errs = [A, B, C, D2].flatMap(p => p.errs.filter(e => !/fonts\.g|internetdisconnected|Failed to load resource/.test(e)));
  ok('sem erros no console', !errs.length, errs.slice(0, 4));

  await b.close();
  const f = res.filter(x => !x).length;
  console.log(`\n${res.length - f} passaram, ${f} falharam`);
  process.exitCode = f ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
