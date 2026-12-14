(function () {
'use strict';
const Z = window.Z;
const { Store, pad2, LETTERS } = Z;
const html = () => `<div class="q-ferramentas">
  <div class="q-tools" role="group" aria-label="Ferramentas de resolução">
    <button class="chip" data-foco aria-pressed="false">Modo foco</button>
    <span class="q-tempo" role="timer" aria-label="Tempo na questão">00:00</span>
    <button class="link" data-desgrifar hidden>Limpar grifos</button>
  </div>
</div>`;

function botaoRisco(i) {
  return `<button type="button" class="opt-riscar" data-riscar="${i}" aria-pressed="false" aria-label="Riscar alternativa ${LETTERS[i]}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 7c-.5-2-2.4-3-5-3-3.2 0-5 1.4-5 3.4 0 1 .4 1.7 1.3 2.3M15 14.3c1.4.6 2 1.4 2 2.5 0 1.9-2.1 3.2-5 3.2-2.8 0-4.9-1.1-5.5-3.4M3 12h18"/></svg>
  </button>`;
}

// Aplica os grifos aos nós de texto, sem substituir imagens ou formatação do enunciado.
function destacar(stem, faixas) {
  stem.querySelectorAll('mark[data-grifo]').forEach(m => m.replaceWith(m.textContent));
  stem.normalize();
  const walker = document.createTreeWalker(stem, NodeFilter.SHOW_TEXT);
  const nos = [];
  let offset = 0;
  while (walker.nextNode()) {
    const no = walker.currentNode;
    nos.push({ no, offset });
    offset += no.length;
  }
  for (const { no, offset } of nos) {
    for (const [de,ate] of [...faixas].reverse()) {
      const a = Math.max(0, de - offset), b = Math.min(no.length, ate - offset);
      if (b <= a) continue;
      const range = document.createRange();
      range.setStart(no,a); range.setEnd(no,b);
      const mark = document.createElement('mark');
      mark.dataset.grifo = String(de);
      mark.title = 'Desgrifar';
      mark.tabIndex = 0;
      mark.setAttribute('role','button');
      range.surroundContents(mark);
    }
  }
}
function mount(root, ctx) {
  const $ = sel => root.querySelector(sel);
  const page = $('.page'), tools = $('.q-ferramentas'), foco = $('[data-foco]');
  const limpar = $('[data-desgrifar]'), tempo = $('.q-tempo');
  const menu = document.createElement('div');
  menu.className = 'q-grifar';
  menu.hidden = true;
  menu.innerHTML = '<button type="button" data-grifar>Grifar</button><button type="button" data-retirar-grifo>Desgrifar</button>';
  page.append(menu);
  const grifar = menu.querySelector('[data-grifar]'), retirar = menu.querySelector('[data-retirar-grifo]');
  let id, marcacoes, selecao;
  function salvar() {
    if (!id) return;
    Store.ext('foco')[id] = marcacoes;
    Store.save();
  }
  function alternarFoco() {
    const on = page.classList.toggle('modo-foco');
    foco.classList.toggle('on',on);
    foco.setAttribute('aria-pressed',String(on));
    foco.textContent = on ? 'Sair do foco' : 'Modo foco';
    ctx.refresh();
    ctx.scrollTo($('.qs'),on ? -16 : -100);
  }
  function relogio(seg) {
    const t = seg || 0;
    tempo.textContent = pad2(Math.floor(t/60)) + ':' + pad2(t%60);
    tempo.classList.toggle('pausado', Store.clock.paused);
  }
  function pintarRiscos() {
    root.querySelectorAll('.opt').forEach(el => {
      const on = !el.disabled && marcacoes.riscos.includes(+el.dataset.i);
      el.classList.toggle('riscada',on);
      const b = el.parentElement.querySelector('[data-riscar]');
      if (b) {
        b.hidden = el.disabled;
        b.setAttribute('aria-pressed', String(on));
        b.title = (on ? 'Restaurar' : 'Riscar') + ' alternativa ' + LETTERS[el.dataset.i];
        b.setAttribute('aria-label',b.title);
      }
      if (on) el.setAttribute('aria-description','Alternativa riscada');
      else el.removeAttribute('aria-description');
    });
  }
  function fechar() {
    menu.hidden = true;
    selecao = null;
  }
  function blocos() {
    return [$('.q-stem'), ...root.querySelectorAll('.q-text-b')];
  }
  function render(s,q) {
    tools.hidden = !q;
    fechar();
    id = q ? s.id + ':' + q.id : null;
    if (!id) return;
    marcacoes = { riscos: [], grifos: [], apoio: {}, ...Store.ext('foco')[id] };
    pintarRiscos();
    blocos().forEach((bloco,i) => {
      const faixas = i ? marcacoes.apoio[i] : marcacoes.grifos;
      if (faixas?.length) destacar(bloco,faixas);
    });
    limpar.hidden = !marcacoes.grifos.length && !Object.keys(marcacoes.apoio).length;
    relogio(s.qms[q.id]);
  }
  function risco(i) {
    const l = marcacoes.riscos;
    marcacoes.riscos = l.includes(i) ? l.filter(x => x !== i) : [...l,i];
    pintarRiscos(); salvar();
  }
  function restaurar(i) {
    if (marcacoes.riscos.includes(i)) risco(i);
  }
  function oferecerGrifo() {
    const s = window.getSelection();
    if (!id || tools.inert || !s?.rangeCount || s.isCollapsed) return fechar();
    const range = s.getRangeAt(0);
    const lista = blocos();
    const i = lista.findIndex(b => b?.contains(range.commonAncestorContainer));
    if (i < 0 || !range.toString().trim()) return fechar();
    const bloco = lista[i];
    const antes = document.createRange();
    antes.selectNodeContents(bloco);
    antes.setEnd(range.startContainer,range.startOffset);
    const de = antes.toString().length;
    oferecer(bloco,i,de,de + range.toString().length,range,s.focusNode === range.startContainer && s.focusOffset === range.startOffset);
  }
  function oferecer(bloco,i,de,ate,alvo,invertida) {
    const faixas = i ? marcacoes.apoio[i] || [] : marcacoes.grifos;
    selecao = { bloco,i,de,ate,alvo,invertida };
    grifar.hidden = faixas.some(([a,b]) => a <= de && ate <= b);
    retirar.hidden = !faixas.some(([a,b]) => a < ate && b > de);
    reposicionar();
  }
  function reposicionar() {
    if (!selecao) return;
    const { bloco, alvo, invertida } = selecao;
    const rect = bloco.getBoundingClientRect();
    const linhas = [...alvo.getClientRects()].filter(r => r.width && r.height &&
      r.bottom > Math.max(0,rect.top) && r.top < Math.min(innerHeight,rect.bottom));
    if (!linhas.length) { menu.hidden = true; return; }
    const linha = invertida ? linhas[0] : linhas[linhas.length-1];
    menu.hidden = false;
    const w = menu.offsetWidth, h = menu.offsetHeight;
    const x = (linha.left + linha.right - w)/2;
    const y = linha.bottom + h + 12 < innerHeight ? linha.bottom + 8 : linha.top - h - 8;
    menu.style.left = Math.max(8,Math.min(x,innerWidth - w - 8)) + 'px';
    menu.style.top = Math.max(8,Math.min(y,innerHeight - h - 8)) + 'px';
  }
  function abrirGrifo(marca) {
    const lista = blocos();
    const i = lista.findIndex(b => b?.contains(marca));
    if (i < 0 || tools.inert) return;
    const faixas = i ? marcacoes.apoio[i] : marcacoes.grifos;
    const faixa = faixas.find(([a]) => a === +marca.dataset.grifo);
    if (faixa) oferecer(lista[i],i,faixa[0],faixa[1],marca,false);
  }
  ctx.on(root,'click',e => {
    const marca = e.target.closest('mark[data-grifo]');
    if (marca && window.getSelection().isCollapsed) abrirGrifo(marca);
  });
  ctx.on(root,'keydown',e => {
    if (e.target.matches('mark[data-grifo]') && ['Enter',' '].includes(e.key)) {
      e.preventDefault();
      abrirGrifo(e.target);
      retirar.focus({preventScroll:true});
    }
  });
  ctx.on(document,'pointerdown',e => {
    if (!menu.contains(e.target)) fechar();
  });
  ctx.on(document,'selectionchange',() => {
    if (selecao?.alvo instanceof HTMLElement && window.getSelection().isCollapsed) return;
    oferecerGrifo();
  });
  ctx.on(document,'scroll',reposicionar,true);
  ctx.on(window,'resize',reposicionar);
  ctx.on(menu,'pointerdown',e => e.preventDefault());
  function aplicar(faixas) {
    const { bloco,i } = selecao;
    fechar();
    window.getSelection().removeAllRanges();
    if (!i) marcacoes.grifos = faixas;
    else if (faixas.length) marcacoes.apoio[i] = faixas;
    else delete marcacoes.apoio[i];
    destacar(bloco,faixas);
    limpar.hidden = !marcacoes.grifos.length && !Object.keys(marcacoes.apoio).length;
    salvar();
  }
  ctx.on(retirar,'click',() => {
    if (!selecao || tools.inert) return;
    const { i,de,ate } = selecao;
    const faixas = i ? marcacoes.apoio[i] : marcacoes.grifos;
    const restantes = [];
    for (const [a,b] of faixas) {
      if (a < de) restantes.push([a,Math.min(b,de)]);
      if (b > ate) restantes.push([Math.max(a,ate),b]);
    }
    aplicar(restantes);
  });
  ctx.on(grifar,'click',() => {
    if (!selecao || tools.inert) return;
    const { i, de, ate } = selecao;
    const faixas = i ? marcacoes.apoio[i] || [] : marcacoes.grifos;
    const lista = [...faixas,[de,ate]].sort((a,b) => a[0]-b[0]);
    const unidas = [];
    for (const [a,b] of lista) {
      const anterior = unidas[unidas.length-1];
      if (anterior && a <= anterior[1]) anterior[1] = Math.max(anterior[1],b);
      else unidas.push([a,b]);
    }
    aplicar(unidas);
  });
  ctx.on(limpar,'click',() => {
    fechar();
    window.getSelection().removeAllRanges();
    marcacoes.grifos = [];
    marcacoes.apoio = {};
    blocos().forEach(b => destacar(b,[]));
    limpar.hidden = true; salvar();
  });
  ctx.on(foco,'click',alternarFoco);
  ctx.on(document,'keydown',e => {
    if (e.key !== 'Escape') return;
    if (selecao) { fechar(); window.getSelection().removeAllRanges(); }
    else if (page.classList.contains('modo-foco')) alternarFoco();
  });
  return { render, relogio, risco, restaurar, confirmar: pintarRiscos };
}
const Foco = { html, botaoRisco, mount };
Object.assign(Z, { Foco });
})();
