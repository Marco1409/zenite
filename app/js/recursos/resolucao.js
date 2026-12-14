(function () {
'use strict';
const Z = window.Z;
const { Store, BANK, LETTERS, esc, dm, filtro, qLang, treinar, comentario } = Z;
const prefs = () => Store.ext('resolucao');
const modo = () => prefs().modo || 'aprender';
function similares(q) {
  return BANK.questoes.filter(x => x.id !== q.id && !x.anulada && qLang(x) && x.materia === q.materia && x.conteudo === q.conteudo)
    .sort((a,b) => Number(!!Store.latest(a.id))-Number(!!Store.latest(b.id)));
}
function painel() {
  return `<details class="estudo ajustes-q"><summary>Modo de resolução e ferramentas</summary>
    <div class="estudo-acoes">${filtro('data-modo','Modo de resolução',[['aprender','Aprendizado'],['treino','Treinamento'],['vest','Vestibular']],modo())}
    <label><input type="checkbox" data-ocultar ${prefs().ocultar?'checked':''}> Ocultar matéria, assunto e dificuldade</label>
    <button class="link" data-tela>Tela cheia</button></div>
    <div data-config-modo></div></details>`;
}
function ferramentas(q,a,s) {
  const c = comentario(q), hist = Store.history(q.id);
  const dica = c?.dica || (q.texto.length ? 'Lê o comando primeiro e procura no texto uma evidência para cada alternativa.' :
    ['Matemática','Física','Química'].includes(q.materia) ? 'Separa os dados, confere as unidades e estima a ordem de grandeza antes de calcular.' :
    'Identifica o que o comando pede. Circula mentalmente termos como “exceto” e procura uma evidência que descarte cada opção.');
  const meta = prefs().ocultar || modo() !== 'aprender';
  return `<div class="estudo extras-q" data-atual="${esc(q.id)}">
    <button class="link" data-favorito aria-pressed="${!!Store.state.saved[q.id]}">${Store.state.saved[q.id]?'★ Salva':'☆ Salvar questão'}</button>
    <details><summary>Anotações</summary><textarea rows="3" maxlength="2000" placeholder="O que tu quer lembrar?" aria-label="Anotação da questão" data-anotacao>${esc(prefs().notas?.[q.id]||'')}</textarea></details>
    ${!a && !meta ? `<details><summary>Me dê uma dica</summary>${esc(dica)}<small>Orientação de IA · sem revisão editorial</small></details>`:''}
    ${!a && modo()==='aprender' && s.kind==='livre' ? `<details><summary>Calculadora</summary><small>Somente no aprendizado livre</small>
      <form data-calculo><input type="number" step="any" required name="a" aria-label="Primeiro número"><select name="op" aria-label="Operação"><option>+</option><option>−</option><option>×</option><option>÷</option></select><input type="number" step="any" required name="b" aria-label="Segundo número"><button class="chip">=</button><output></output></form></details>`:''}
    ${hist.length && (a || !meta) ? `<details><summary>Histórico (${hist.length})</summary>${hist.slice().reverse().map(t=>`<p>${t.legado?'Anterior':dm(t.at)} · ${LETTERS[t.pick]||'Em branco'} · ${t.ok?'Acerto':'Erro'}${t.ms?' · '+Math.round(t.ms/1000)+' s':''}</p>`).join('')}</details>`:''}
  </div>`;
}
function depois(q,a) {
  const grau = a.extra?.confianca;
  const diag = grau==='certeza' ? (a.ok?'Provável domínio':'Possível erro conceitual. Revisa com prioridade.') :
    grau==='duvida' ? (a.ok?'Acertou com dúvida. Vale reforçar.':'Conhecimento incompleto. Compara as duas opções.') :
    grau==='chute' ? 'Retoma o conceito sem olhar as alternativas.' : '';
  const url = new URL('https://github.com/Marco1409/zenite/issues/new');
  url.searchParams.set('title','Conferir gabarito · '+q.id);
  url.searchParams.set('body','Questão '+q.id+' · gabarito exibido '+LETTERS[q.resposta]+'.\nMotivo e fonte para conferência:\n');
  return `<section class="estudo pos-q" data-atual="${esc(q.id)}">
    ${diag&&!q.anulada?`<p>${diag}</p>`:''}
    ${a.ok?'':Z.CadernoErros.imediato(q,a)}
    ${comentario(q)?.html || `<p class="muted">${q.anulada?'Questão anulada.':`Para revisar · ${esc(q.conteudo)}. Ainda sem comentário específico.`}</p>`}
    <div class="estudo-acoes">${similares(q).length ? '<button class="link" data-similar>Treinar questão semelhante</button>':''}
    <a class="link" href="${esc(url.href)}" target="_blank" rel="noopener noreferrer">Reportar gabarito no GitHub ↗</a></div>
    <small>O relato abre um formulário público. Confere o texto antes de enviar.</small>
  </section>`;
}
function mount(root,ctx,estado,render) {
  const $ = s => root.querySelector(s), painel = $('[data-config-modo]');
  function config() {
    const treino = modo()==='treino', vest = modo()==='vest';
    $('.qs').classList.toggle('sem-pistas',!!prefs().ocultar || treino || vest);
    painel.innerHTML = vest || treino ? `<div class="estudo-acoes">
      ${treino?'<label><input type="checkbox" data-final '+(prefs().final?'checked':'')+'> Corrigir só ao finalizar</label>':''}
      <label>Questões <input type="number" min="1" max="${estado().lista.length || 1}" value="${Math.min(25,estado().lista.length)||1}" data-tamanho></label>
      <label ${treino&&!prefs().final?'hidden':''}>Minutos <input type="number" min="1" max="600" value="${Math.min(75,Math.max(1,estado().lista.length*3))}" data-limite></label>
      <button class="btn btn-blue" data-iniciar-modo>Começar ${vest?'vestibular':'treino'}</button></div>
      <small>Usa as primeiras questões da seleção atual. ${vest || prefs().final?'Cartão-resposta e correção ao entregar.':'Correção imediata e cronômetro por questão. O limite global só vale para correção ao final.'}</small>` :
      '<small>Correção imediata. Dicas e comentários disponíveis durante o aprendizado.</small>';
    ctx.refresh();
  }
  ctx.on($('.ajustes-q'),'toggle',()=>{ if ($('.ajustes-q').open) config(); });
  ctx.on(root,'change',e=>{
    const el=e.target;
    if (el.matches('[data-modo]')) prefs().modo=el.value;
    else if (el.matches('[data-ocultar]')) prefs().ocultar=el.checked;
    else if (el.matches('[data-final]')) prefs().final=el.checked;
    else return;
    Store.save(); config(); render();
  });
  ctx.on(root,'input',e=>{
    if (!e.target.matches('[data-anotacao]')) return;
    const d=prefs(); if (!d.notas) d.notas={};
    d.notas[e.target.closest('[data-atual]').dataset.atual]=e.target.value;
    Store.save();
  });
  ctx.on(root,'submit',e=>{
    if (!e.target.matches('[data-calculo]')) return;
    e.preventDefault();
    const f=new FormData(e.target), a=Number(f.get('a')), b=Number(f.get('b'));
    const n={'+':a+b,'−':a-b,'×':a*b,'÷':a/b}[f.get('op')];
    e.target.querySelector('output').value=Number.isFinite(n)?n.toLocaleString('pt-BR',{maximumSignificantDigits:12}):'Divisão inválida';
  });
  ctx.on(root,'click',async e=>{
    const el=e.target.closest('button'); if (!el) return;
    const {q,lista}=estado();
    if (el.matches('[data-tela]')) {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else if(document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
        else throw Error();
      } catch { ctx.toast('Tela cheia indisponível neste navegador. Usa o modo foco.'); }
    }
    if (el.matches('[data-favorito]') && q) {
      const on=Store.toggleSaved(q.id);
      el.textContent=on?'★ Salva':'☆ Salvar questão';
      el.setAttribute('aria-pressed',String(on));
    }
    if (el.matches('[data-similar]') && q) treinar(ctx,'similar',q.conteudo,similares(q).slice(0,5).map(x=>x.id));
    if (el.matches('[data-iniciar-modo]')) {
      const tam=$('[data-tamanho]'), tempo=$('[data-limite]');
      tam.max=String(lista.length);
      if (!lista.length || !tam.value || !tempo.value || !tam.reportValidity() || !tempo.reportValidity()) return ctx.toast('Confere o tamanho, o tempo e os filtros.');
      const qids=lista.slice(0,+tam.value).map(x=>x.id);
      if (modo()==='treino' && !prefs().final) return treinar(ctx,'treino','Treinamento',qids,'rec');
      Store.createSim({titulo:modo()==='vest'?'Vestibular':'Treinamento',qids,limite:+tempo.value*60});
      ctx.go('#/caderno');
    }
  });
  ctx.on(document,'fullscreenchange',()=>{ $('[data-tela]').textContent=document.fullscreenElement?'Sair da tela cheia':'Tela cheia'; });
  ctx.on(root,'toggle',e=>{ if(e.target.closest('.qs')) ctx.refresh(); },true);
  config();
}
const Resolucao = { painel, ferramentas, depois, mount, similares, modo };
Object.assign(Z, { Resolucao });
})();
