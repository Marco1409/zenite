(function () {
'use strict';
const Z = window.Z;
const { Pages, Store, BANK, qLang, esc, appFoot, appHeader, filtro, pct, treinar } = Z;
const perfis = {
  PUCRS: {
    nome:'Medicina · PUCRS Verão 2027', metodo:'Média aritmética ponderada dos escores padronizados',
    url:'https://hmg-portal.pucrs.br/wp-content/uploads/2026/09/2026_09_24-vestibular_verao_2027-00-oc_01-medicina-prova_5_dez-manual_do_candidato.pdf#page=26',
    areas:[['Natureza',4,['Física','Química','Biologia']],['Humanas e Literatura',2,['História','Geografia','Literatura']],['Português',1],['Matemática',1],['Língua estrangeira',1,['Inglês','Espanhol']],['Redação',1]]
  },
  UFRGS: {
    nome:'Medicina · UFRGS 2027', metodo:'Média harmônica ponderada dos escores padronizados. Usa o escore conjunto de Português e Redação',
    url:'https://www.prouni.pro.br/wp-content/uploads/2026/08/Edital-COPERSE-n.-16-2026-Vestibular-UFRGS-2027.pdf#page=64',
    areas:[['Português e Redação',3,['Português']],['Literatura',1],['História',1],['Geografia',1],['Matemática',1],['Língua estrangeira',2,['Inglês','Espanhol']],['Física',1],['Química',2],['Biologia',3]]
  },
  UFCSPA: {
    nome:'Medicina · UFCSPA SiSU 2024', metodo:'Média das notas do Enem. Edição histórica de 2024, com mínimo de 500 em cada prova e na média',
    url:'https://ufcspa.edu.br/documentos/graduacao/SISU/termo_adesao_2024.pdf',
    areas:[['Redação',1],['Natureza',1],['Humanas',1],['Linguagens',1],['Matemática',1]]
  }
};
function peso(q) {
  return perfis[q.vest]?.areas.find(([nome,,mats])=>(mats||[nome]).includes(q.materia))?.[1]||1;
}
function calcular(id,notas) {
  const areas=perfis[id].areas;
  if (notas.length!==areas.length || notas.some(n=>!Number.isFinite(n)||n<0||(id==='UFRGS'&&n===0))) return null;
  const total=areas.reduce((s,a)=>s+a[1],0);
  const soma=areas.reduce((s,a,i)=>s+(id==='UFRGS'?a[1]/notas[i]:a[1]*notas[i]),0);
  return id==='UFRGS'?total/soma:soma/total;
}
function incidencia(vest) {
  const lista=BANK.questoes.filter(q=>q.vest===vest && qLang(q) && !q.anulada);
  const anos=[...new Set(lista.map(q=>q.ano))].sort(), grupos=new Map();
  for (const q of lista) {
    const k=q.materia+' · '+q.conteudo;
    if (!grupos.has(k)) grupos.set(k,[]);
    grupos.get(k).push(q);
  }
  return [...grupos].map(([nome,qs])=>{
    const an=Store.analyze(qs.flatMap(q=>Store.history(q.id)));
    const serie=anos.map(ano=>({ano,n:qs.filter(q=>q.ano===ano).length,total:lista.filter(q=>q.ano===ano).length}));
    const dif=qs.map(q=>['','Fácil','Média','Difícil'].indexOf(q.dif)).filter(v=>v>0);
    const media=dif.length?(dif.reduce((a,b)=>a+b)/dif.length).toFixed(1):'—';
    const prioridade=qs.length*peso(qs[0])*(an.rate===null?0.5:1-an.rate);
    return { nome, qs, an, serie, media, prioridade };
  }).sort((a,b)=>b.prioridade-a.prioridade || b.qs.length-a.qs.length);
}
const dados=()=>Store.ext('aprovacao');
Pages.aprovacao={
  rota:true,title:'Rumo à aprovação — Zênite',
  html:()=>`<div class="page">${appHeader('desempenho')}<main class="wrap">
    <section class="p-head"><h1 class="p-title serif">Rumo à <em>aprovação</em></h1></section>
    <div class="estudo">${filtro('data-curso','Curso e edição',Object.entries(perfis).map(([k,p])=>[k,p.nome]),dados().curso)}</div>
    <div data-objetivo></div></main>${appFoot()}</div>`,
  mount(root,ctx) {
    const curso=root.querySelector('[data-curso]'), out=root.querySelector('[data-objetivo]');
    let temas, grupos;
    const valor=()=>dados()[curso.value] || {};
    function pintar() {
      const id=curso.value,p=perfis[id],d=valor(), enem=id==='UFCSPA';
      const qs=BANK.questoes.filter(q=>q.vest===id && q.ano===2027 && qLang(q));
      grupos=p.areas.map(([nome,peso,mats])=>{
        const itens=qs.filter(q=>(mats||[nome]).includes(q.materia));
        return {nome,peso,itens,an:Store.analyze(itens.flatMap(q=>Store.history(q.id)))};
      });
      temas=incidencia(id);
      out.innerHTML=`<section class="card estudo"><h2 class="h2 serif">Simular a nota</h2>
        <p class="muted">${p.metodo}. <a class="link" target="_blank" rel="noopener noreferrer" href="${p.url}">Consultar documento ↗</a></p>
        <p class="note">${enem?'Usa as notas do boletim do Enem.':'Preenche os escores já padronizados do boletim. Acertos brutos não bastam para calcular a nota.'} A simulação não verifica classificação, vagas ou todos os critérios eliminatórios.</p>
        <form class="notas">${p.areas.map(([nome,peso],i)=>`<label>${nome} · peso ${peso}<input aria-label="${nome}" data-escore="${i}" type="number" min="${id==='UFRGS'?'0.01':'0'}" ${enem?'max="1000"':''} step="any" value="${esc(d['n'+i]??'')}"></label>`).join('')}
        <label>Nota que quero atingir<input data-alvo type="number" min="0" step="any" value="${esc(d.alvo??'')}"></label></form>
        <p class="resultado" data-nota-final aria-live="polite"></p></section>
        ${enem?'':`<section class="card estudo"><h2 class="h2 serif">Metas de treino · 2027</h2>
        <p class="muted">Primeiras respostas das objetivas. Define quantos acertos tu quer por área. A prioridade pondera a diferença pela proporção da prova e pelo peso. Questões em branco ainda podem render pontos.</p>
        ${grupos.map(({nome,peso,itens,an},i)=>!itens.length?'':`<div class="estudo-row"><div><b>${esc(nome)}</b><small>${an.first?an.right+' acertos em '+an.first+' respostas':'Sem respostas'} · ${itens.length} questões</small></div>
          <label>Meta <input class="meta-curta" type="number" min="0" max="${itens.length}" data-meta="${i}" value="${esc(d['m'+i]??'')}"></label><span data-falta="${i}"></span>
          <button class="link" data-area-meta="${i}">Treinar</button></div>`).join('')}
        <p class="resultado" data-ganho></p></section>
        <section class="card estudo"><h2 class="h2 serif">Incidência por edição</h2>
        <p class="muted">Frequência entre as questões válidas da língua escolhida. Ordem de prioridade por frequência, peso e erros na primeira tentativa. Sem histórico, usamos metade do peso. A dificuldade média vai de 1 (fácil) a 3 (difícil). Poucas edições para inferir tendência.</p>
        ${temas.map(({nome,qs,an,serie,media},i)=>`<div class="estudo-row"><div><b>${esc(nome)}</b>
          <small>${serie.map(s=>s.ano+' · '+s.n+'/'+s.total+' ('+(100*s.n/s.total).toFixed(1)+'%)').join(' → ')} · Dificuldade ${media}</small></div>
          <span>${an.first?pct(an.rate)+'% de acerto':'Sem respostas'}</span><button class="link" data-incidencia="${i}">Treinar (${qs.length})</button></div>`).join('')}</section>`}`;
      atualizar(); ctx.refresh();
    }
    function atualizar() {
      const id=curso.value;
      const notas=Array.from(out.querySelectorAll('[data-escore]'),el=>el.validity.valid?el.valueAsNumber:NaN);
      const nota=calcular(id,notas),alvo=out.querySelector('[data-alvo]').valueAsNumber;
      const fmt=v=>v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
      out.querySelector('[data-nota-final]').textContent=nota===null?'Preenche todas as áreas para ver o resultado.':
        'Nota simulada · '+fmt(nota)+(Number.isFinite(alvo)?(alvo>nota?' · Faltam '+fmt(alvo-nota)+' pontos':' · Meta atingida'):'')+
        (id==='UFCSPA' && notas.some(n=>n<500)?' · Abaixo do mínimo por prova':'');
      if (id==='UFCSPA') return;
      const metas=[];
      for (const el of out.querySelectorAll('[data-meta]')) {
        const i=el.dataset.meta, {an,peso,nome,itens}=grupos[i], meta=el.valueAsNumber;
        const falta=Math.max(0,meta-an.right), ok=el.validity.valid && Number.isFinite(meta);
        out.querySelector(`[data-falta="${i}"]`).textContent=ok?(falta?'Faltam '+falta:'Atingida'):el.value?'Meta inválida':'—';
        if (ok) metas.push({meta,nome,n:an.right,ganho:peso*falta/itens.length});
      }
      const melhor=metas.sort((a,b)=>b.ganho-a.ganho)[0];
      out.querySelector('[data-ganho]').textContent=melhor?'Nas áreas com meta · '+metas.reduce((s,a)=>s+a.n,0)+' de '+metas.reduce((s,a)=>s+a.meta,0)+' acertos'+(melhor.ganho?' · Prioriza '+melhor.nome:''):'Define uma meta para receber uma sugestão.';
    }
    ctx.on(curso,'change',()=>{ dados().curso=curso.value; Store.save(); pintar(); });
    ctx.on(out,'input',e=>{
      const el=e.target, k=el.hasAttribute('data-meta')?'m'+el.dataset.meta:el.hasAttribute('data-escore')?'n'+el.dataset.escore:'alvo';
      const d=valor();
      if (el.validity.valid) { d[k]=el.value; dados()[curso.value]=d; Store.save(); }
      atualizar();
    });
    ctx.on(out,'submit',e=>e.preventDefault());
    ctx.on(out,'click',e=>{
      const b=e.target.closest('button'); if (!b) return;
      const g=temas[b.dataset.incidencia] || grupos[b.dataset.areaMeta];
      if (g) treinar(ctx,'incidencia',g.nome,(g.qs||g.itens).map(q=>q.id));
    });
    pintar();
  }
};
const Aprovacao={ peso, calcular, incidencia };
Object.assign(Z, { Aprovacao });
})();
