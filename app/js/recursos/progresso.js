(function () {
'use strict';
const Z = window.Z;
const { Store, IMG, BANK, esc, diaCurto, themeBtn, treinar, bankMats, bar } = Z;
const dados=()=>Store.ext('desafios');
const padrao=IMG.avatar;
const opcoes=[['Original',padrao,1],['Leitura',IMG.lendo,1],['Pensando',IMG.pensando,1],['Vitória',IMG.comemora,2],['Estrelas',IMG.stars,5]];
function avatar() {
  return opcoes.find(([nome,,min])=>nome===dados().avatar && Store.level().n>=min)?.[1]||padrao;
}
IMG.avatar=avatar();
function calendario() {
  const hoje=Store.dayKey(), ini=Store.addDays(Store.week().from,-77), dias={};
  for (const t of Store.query({from:ini,legado:false})) dias[t.day]=(dias[t.day]||0)+1;
  return `<div class="card estudo"><div class="card-h"><h2 class="h2 serif">Consistência</h2>
    <span>${Object.keys(dias).length} dias de prática em 12 semanas</span></div>
    <div class="calendario">${Array.from({length:84},(_,i)=>{
      const dia=Store.addDays(ini,i), n=dias[dia]||0;
      const texto=diaCurto(dia)+' · '+n+' respostas';
      return dia>hoje?'<span></span>':`<button title="${texto}" aria-label="${texto}" data-dia="${texto}" data-tom="${n>=20?3:n>=5?2:n?1:0}"></button>`;
    }).join('')}</div><small data-info-dia aria-live="polite">Seleciona um dia para ver as respostas. Quanto mais escuro, mais prática.</small></div>`;
}
function conquistas() {
  const an=Store.analyze(Store.query());
  return `<section class="card estudo"><h2 class="h2 serif">Conquistas por matéria</h2><div class="notas">
    ${bankMats().map(mat=>{
      const n=an.byMat[mat]?.right||0;
      return `<div>${esc(mat)} · ${n>=5?'★ Conquistada':n+' / 5'}${bar(Math.min(1,n/5),'t-green')}</div>`;
    }).join('')}</div><small>Cinco acertos na primeira tentativa desbloqueiam a estrela da matéria.</small></section>`;
}
// Uma seleção semanal igual para todos, sem campos pessoais nem filtros do perfil.
function desafio(semana) {
  const itens=BANK.questoes.filter(q=>!q.lingua && !q.anulada && q.dif!=='Fácil');
  const hash=s=>Array.from(s).reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619)>>>0,2166136261);
  return itens.sort((a,b)=>hash(semana+a.id)-hash(semana+b.id)).slice(0,10).map(q=>q.id);
}
function placar(semana,ids) {
  const chave='duelo:'+semana+':'+ids.join(',');
  const sessao=Object.values(Store.data.sessions).filter(s=>s.key===chave).sort((a,b)=>a.created-b.created)[0];
  const respostas=ids.map(id=>Store.attById(sessao?.picks[id])).filter(Boolean);
  return { n:respostas.length, certas:respostas.filter(a=>a.ok).length, sessao };
}
function semanaXP() {
  const {from,to}=Store.week();
  const itens=Store.query({from,to,legado:false}).filter(a=>Store.byId(a.qid) && !Store.byId(a.qid).anulada);
  const vistos=new Set(), categorias=[0,0,0,0,0,0,0];
  let faceis=0;
  for (const a of itens) {
    if (vistos.has(a.qid)) continue;
    vistos.add(a.qid);
    if (a.dif==='Fácil' && ++faceis>10) continue;
    if (a.first) { categorias[0]+=5; if (a.ok) categorias[1]+=10; }
    const hist=Store.history(a.qid);
    const anteriores=hist.filter(t=>t.at<a.at && !t.ok);
    const erro=hist.find(t=>t.at>=a.at && !t.ok && Store.ext('caderno-erros').porTentativa?.[t.id] && t.day<=to);
    const acerto=hist.find(t=>t.at>=a.at && t.ok && t.day<=to && (!erro||t.at>erro.at));
    if (erro && acerto) categorias[2]+=10;
    if (acerto && (anteriores.length || erro) && !hist.some(t=>t.ok && !t.first && t.at<a.at)) {
      categorias[3]+=15;
      if (hist.filter(t=>!t.ok && t.at<acerto.at).length>=2) categorias[4]+=30;
    }
  }
  const simulados=new Set(Object.values(Store.data.sims).filter(m=>m.done && m.answered===m.total && m.total>=20 && Store.dayKey(m.at)>=from && Store.dayKey(m.at)<=to)
    .map(m=>m.montado?m.montado.qids.slice().sort().join(','):m.sid));
  categorias[5]=Math.min(2,simulados.size)*100;
  if (itens.filter(a=>a.first && a.dif!=='Fácil').length>=20) categorias[6]=150;
  return categorias;
}
function html() {
  const pontos=semanaXP(), semana=Store.week().from, ids=desafio(semana), meu=placar(semana,ids);
  const aposta=meu.n===ids.length;
  return `<section class="card estudo" data-desafio>
    <div class="card-h"><h2 class="h2 serif">Desafio da semana</h2><b>${pontos.reduce((s,x)=>s+x,0)} XP de desafio</b></div>
    <p class="muted">Semana de ${diaCurto(semana)} · 20 questões inéditas médias ou difíceis. Esses pontos semanais são separados do nível do perfil.</p>
    <details><summary>Como somar pontos</summary>
    ${['Inédita · +5','Acerto de primeira · +10','Erro classificado e corrigido · +10','Revisão recuperada · +15','Erro recorrente superado · +30','Simulado completo de 20 ou mais · +100','Meta semanal · +150'].map((nome,i)=>`<p>${nome} · ${pontos[i]} XP ganhos</p>`).join('')}
    <small>Cada questão pontua uma vez por categoria na semana. Até dez fáceis e dois simulados distintos.</small></details>
    <details><summary>Duelo e ranking privado</summary>
      <p class="muted">Todos recebem as mesmas dez questões da semana. Vale a primeira rodada. Combinem o mesmo código de grupo e troquem os resultados por mensagem. O placar é local e os resultados são declarados pelos participantes.</p>
      <div class="estudo-acoes"><span>${meu.n}/${ids.length} respondidas</span>
        ${aposta?`<b>${meu.certas} acertos</b>`:'<button class="btn btn-blue" data-duelo>Resolver duelo</button>'}</div>
      <div class="notas"><label>Grupo <input data-grupo maxlength="32" autocomplete="off" value="${esc(dados().grupo||'')}"></label>
      <label>Apelido <input data-apelido maxlength="24" autocomplete="off" value="${esc(dados().apelido||'')}"></label></div>
      <p class="note">Compartilha apenas grupo, semana, apelido e placar. Usa um nome de grupo sem dados pessoais.</p>
      <textarea data-codigo maxlength="480" rows="3" placeholder="Cola aqui o resultado de quem jogou contigo" aria-label="Código de resultado"></textarea>
      <div class="estudo-acoes"><button class="link" data-exportar ${aposta?'':'disabled'}>Gerar meu código</button>
        <button class="link" data-importar>Adicionar resultado</button><button class="link" data-limpar-grupo>Limpar placar local</button></div>
      <p role="status" data-aviso-duelo></p><div data-ranking></div>
    </details></section>${calendario()}`;
}
function perfil() {
  return `<div class="estudo perfil-opcoes"><div class="estudo-acoes">
    <a class="link" href="#/conta">Conta e sincronização</a>${themeBtn()}<a class="link" href="#/aprovacao">Rumo à aprovação</a></div>
    <details><summary>Trocar avatar</summary><div class="estudo-acoes">
    ${opcoes.map(([nome,src,min])=>`<button data-avatar="${nome}" aria-pressed="${avatar()===src}" ${Store.level().n<min?'disabled':''}><img src="${src}" alt="" width="56" height="56">${nome}${min>1?' · nível '+min:''}</button>`).join('')}</div></details></div>`;
}
function mount(root,ctx) {
  const $=s=>root.querySelector(s);
  const semana=Store.week().from, ids=desafio(semana), meu=placar(semana,ids);
  const apelido=()=>$('[data-apelido]').value.trim(), grupo=()=>$('[data-grupo]').value.trim();
  const msg=t=>{ $('[data-aviso-duelo]').textContent=t; };
  function pintar() {
    const lista=(dados().resultados||[]).filter(r=>r.semana===semana && r.grupo===grupo() && r.nome!==apelido());
    if (meu.n===ids.length && apelido() && grupo()) lista.push({nome:apelido(),certas:meu.certas});
    const total=lista.reduce((s,r)=>s+r.certas,0);
    $('[data-ranking]').innerHTML=lista.length?`<p class="resultado">Meta compartilhada · ${total} de ${8*lista.length} acertos (80%)</p>
      ${lista.sort((a,b)=>b.certas-a.certas).map((r,i)=>`<div class="estudo-row">${i+1}º · ${esc(r.nome)} · ${Number(r.certas)}/10</div>`).join('')}`:'';
    ctx.refresh();
  }
  ctx.on(root,'change',e=>{
    if (!e.target.matches('[data-apelido],[data-grupo]')) return;
    Object.assign(dados(),{grupo:grupo(),apelido:apelido()}); Store.save(); pintar();
  });
  ctx.on(root,'click',e=>{
    const b=e.target.closest('button'); if (!b) return;
    if (b.matches('[data-avatar]')) {
      dados().avatar=b.dataset.avatar; Store.save(); IMG.avatar=avatar();
      root.querySelectorAll('.prof-ava img,.avatar img').forEach(img=>img.src=IMG.avatar);
      root.querySelectorAll('[data-avatar]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
      ctx.toast('Avatar atualizado');
    }
    if (b.matches('[data-dia]')) $('[data-info-dia]').textContent=b.dataset.dia;
    if (b.matches('[data-duelo]')) {
      if (meu.sessao && meu.sessao.status!=='aberta') return ctx.toast('Rodada encerrada. Uma nova seleção chega na segunda.');
      return treinar(ctx,'duelo:'+semana,'Duelo semanal',ids,'rec');
    }
    if (!b.matches('[data-exportar],[data-importar],[data-limpar-grupo]')) return;
    if (!grupo() || !apelido()) return msg('Preenche o grupo e teu apelido.');
    const area=$('[data-codigo]');
    if (b.matches('[data-exportar]')) {
      if (meu.n!==ids.length) return;
      area.value=JSON.stringify({semana,grupo:grupo(),nome:apelido(),certas:meu.certas});
      area.focus(); area.select(); msg('Copia a seleção e envia ao teu grupo.');
    } else if (b.matches('[data-limpar-grupo]')) {
      dados().resultados=(dados().resultados||[]).filter(r=>r.grupo!==grupo());
      Store.save(); pintar(); msg('Resultados importados do grupo removidos.');
    } else {
      try {
        const r=JSON.parse(area.value);
        if (r.semana!==semana || r.grupo!==grupo() || typeof r.nome!=='string' || !r.nome.trim() || r.nome.length>24 || r.nome.trim()===apelido() || !Number.isInteger(r.certas) || r.certas<0 || r.certas>ids.length) throw Error();
        const outros=(dados().resultados||[]).filter(x=>x.semana===semana && (x.grupo!==grupo() || x.nome!==r.nome.trim()));
        dados().resultados=[...outros,{nome:r.nome.trim(),certas:r.certas,semana,grupo:grupo()}];
        Store.save(); area.value=''; pintar(); msg('Resultado adicionado.');
      } catch { msg('Confere o código, a semana, o grupo e se os apelidos são diferentes.'); }
    }
  });
  ctx.on(root,'toggle',()=>ctx.refresh(),true);
  pintar();
}
const Progresso={perfil,html,mount,conquistas,desafio,semanaXP};
Object.assign(Z, { Progresso });
})();
