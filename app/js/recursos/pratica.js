(function () {
'use strict';
const Z = window.Z;
const { Store, esc, LETTERS, blockHTML, textHTML, BANK, comentario, treinar, diaCurto } = Z;
const fichas = () => Store.ext('cartoes');
function fila() {
  const ids = new Set(Store.query().filter(a=>!a.ok || ['chute','duvida'].includes(a.extra?.confianca)).map(a=>a.qid));
  const lista=[];
  for (const id of ids) {
    const q=Store.byId(id);
    if (!q || q.anulada) continue;
    const d=fichas()[id]||{}, ultima=Store.history(id).filter(a=>!a.ok || ['chute','duvida'].includes(a.extra?.confianca)).pop();
    lista.push({q, data:d.at>=ultima.at?d.data:ultima.day});
  }
  return lista.sort((a,b)=>a.data.localeCompare(b.data));
}
function html() {
  return `<section class="card estudo cartoes"><h2 class="h2 serif">Flashcards</h2>
    <p class="muted">Cartões automáticos dos erros, chutes e dúvidas. Tenta lembrar antes de virar. A autoavaliação só agenda o cartão.</p>
    <div data-cartoes></div></section>`;
}
function mount(root,ctx) {
  const out=root.querySelector('[data-cartoes]');
  function pintar() {
    const todos=fila(), lista=todos.filter(x=>x.data<=Store.dayKey());
    if (!lista.length) {
      out.innerHTML=`<p class="note">${todos.length?'Em dia. Próximo cartão em '+diaCurto(todos[0].data)+'.':'Sem cartões por enquanto.'}</p>`;
      return;
    }
    const q=lista[0].q, nota=Store.ext('caderno-erros')[q.id]?.nota||Store.ext('resolucao').notas?.[q.id];
    out.innerHTML=`<details><summary>Revisar cartões (${lista.length})</summary>
      <article data-cartao="${esc(q.id)}"><b>${esc(q.conteudo)} · ${q.vest} ${q.ano} · ${q.n}</b>
      ${q.texto.map(id=>textHTML(BANK.textos[id],true)).join('')}
      <div class="q-stem">${q.enunciado.map(blockHTML).join('')}</div>
      <details><summary>Ver alternativas</summary>${q.alternativas.map((x,i)=>`<p>${LETTERS[i]} · ${x}</p>`).join('')}</details>
      <button class="btn btn-blue" data-virar>Virar cartão</button>
      <div data-verso hidden><b>${LETTERS[q.resposta]} · ${q.alternativas[q.resposta]}</b>
      ${nota?`<p>Minha nota · ${esc(nota)}</p>`:''}${comentario(q)?.html||''}
      <div class="estudo-acoes"><button class="chip" data-avaliar="0">Rever amanhã</button><button class="chip" data-avaliar="1">Lembrei</button><button class="link" data-praticar>Resolver no banco</button></div></div>
      </article></details>`;
  }
  ctx.on(out,'toggle',()=>ctx.refresh(),true);
  ctx.on(out,'click',e=>{
    const b=e.target.closest('button'), id=b?.closest('[data-cartao]')?.dataset.cartao;
    if (!id) return;
    if (b.matches('[data-virar]')) {
      b.hidden=true;
      out.querySelector('[data-verso]').hidden=false;
      out.querySelector('[data-avaliar]').focus({preventScroll:true});
    }
    if (b.matches('[data-text-toggle]')) {
      const aberto=b.closest('.q-text').classList.toggle('open');
      b.setAttribute('aria-expanded',String(aberto));
    }
    if (b.matches('[data-praticar]')) treinar(ctx,'cartao','Flashcard',[id]);
    if (b.matches('[data-avaliar]')) {
      const etapa=+b.dataset.avaliar?Math.min(5,(fichas()[id]?.etapa||0)+1):0;
      fichas()[id]={at:Date.now(),etapa,data:Store.addDays(Store.dayKey(),[1,3,7,15,30,60][etapa])};
      Store.save(); pintar();
      const proximo=out.querySelector('details');
      if (proximo) { proximo.open=true; proximo.querySelector('summary').focus(); }
    }
    ctx.refresh();
  });
  pintar();
}
const Cartoes = { html, mount, fila };
Object.assign(Z, { Cartoes });
})();
