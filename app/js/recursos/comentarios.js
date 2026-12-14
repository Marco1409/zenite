(function () {
'use strict';
const Z = window.Z;
const { LETTERS, esc } = Z;
// Comentários autorais, separados do gabarito. Só aparecem se a chave ainda confere.
const notas = {
  33: ['B','Quantas vezes é preciso dividir 100% por dois para chegar perto de 3%?',
    ['De 1987 a 2137 passam 150 anos.','As frações restantes são 50%, 25%, 12,5%, 6,25% e 3,125%.','São cinco meias-vidas em 150 anos. Cada uma dura 150 ÷ 5 = 30 anos.'],
    'Reconhece 3,125% como 1/32. O expoente em 32 = 2⁵ dá o número de meias-vidas.',
    ['5 é a quantidade de intervalos.','Cinco intervalos de 30 anos completam 150 anos.','Em 150 anos caberiam pouco mais de três intervalos de 45, restando mais de 6%.','150 anos é todo o período observado.'],
    'Imagina que a quantidade cai pela metade a cada rodada. Foram cinco rodadas com a mesma duração.'],
  38: ['C','O número de prótons identifica o elemento. O que falta somar para encontrar a massa?',
    ['O núcleo tem seis prótons. O número atômico 6 identifica o carbono.','Somando cinco nêutrons aos seis prótons, obtemos 11 núcleons.'],
    'Descarta primeiro os elementos com número atômico diferente de 6.',
    ['O boro tem cinco prótons e a massa também difere.','A massa coincide, mas o boro tem cinco prótons.','Seis prótons e cinco nêutrons formam carbono-11.','Carbono-12 teria seis nêutrons.'],
    'Os prótons dão o nome do elemento. Prótons mais nêutrons dão o número depois do nome.'],
  39: ['A','Converte o tempo para horas antes de usar o rendimento.',
    ['Em meia hora há 0,9 × 0,5 = 0,45 mol de CO₂.','A proporção com BaCO₃ é 1 para 1. Com rendimento de 80%, formam-se 0,36 mol.','A massa molar é aproximadamente 197 g/mol. Assim, 0,36 × 197 ≈ 71 g.'],
    'Combina tempo e rendimento num fator só. Metade de 80% corresponde a 40% da produção teórica de uma hora.',
    ['A conta inclui o tempo e o rendimento.','89 g seria o rendimento de 100% em meia hora.','177 g é a massa teórica de uma hora inteira.','197 g corresponde a um mol inteiro.'],
    'Calcula a quantidade em meia hora e guarda só 80% do que seria produzido.'],
  40: ['B','Identifica a ligação que permite a existência dos isômeros geométricos.',
    ['C11 e C12 formam uma dupla. Cada um possui três regiões de ligação e hibridização sp².','A ligação π exige alinhamento dos orbitais p. Girar livremente eliminaria essa sobreposição.'],
    'Busca a dupla C=C. A própria isomeria geométrica indica rotação restrita.',
    ['A hibridização confere, mas a rotação da dupla é restrita.','Os carbonos são sp² e a ligação π limita a rotação.','Ambas as propriedades correspondem a uma ligação simples entre carbonos saturados.','Os carbonos da dupla não são sp³.'],
    'A dupla prende os dois lados na mesma orientação até que se forneça energia suficiente para mudar a configuração.'],
  42: ['B','Olha qual átomo está ligado ao carbono da carbonila no meio da cadeia.',
    ['Localiza o trecho –CO–NH–.','O carbono da carbonila liga-se diretamente ao nitrogênio. Essa função é uma amida, presente na ligação peptídica.'],
    'Compara os vizinhos da carbonila. O nitrogênio identifica a amida.',
    ['Cada carbono α tem quatro substituintes distintos.','A ligação peptídica contém amida.','O fragmento possui amida e não apresenta éster.','A carboxila é polar e pode ionizar em água.'],
    'A ponte que une os dois aminoácidos contém um carbono com oxigênio duplamente ligado e um nitrogênio vizinho.'],
  43: ['A','Para transformar a mesma quantidade, o que acontece com o tempo quando a velocidade dobra?',
    ['De 36 a 37 °C o tempo cai de 16 para 8 minutos.','A 38 °C a velocidade dobra novamente. O tempo cai de 8 para 4 minutos.'],
    'Duas duplicações multiplicam a velocidade por quatro. Divide 16 por quatro.',
    ['É um quarto do tempo inicial.','Considera uma única duplicação.','Subtrair quatro minutos não representa a relação inversa.','É o tempo inicial a 36 °C.'],
    'O trabalho é o mesmo. Com quatro vezes a velocidade, tu termina em um quarto do tempo.'],
  44: ['D','Quem cede elétrons permite que o outro reagente se reduza.',
    ['No Fe₂O₃, os três oxigênios totalizam −6. Cada ferro tem NOX +3.','O ferro passa de 0 para +3 e se oxida. O oxigênio passa de 0 para −2 e se reduz.'],
    'O reagente cujo NOX aumenta é o agente redutor.',
    ['O ferro está em +3.','O oxigênio se reduz e atua como oxidante.','O ferro perde elétrons.','Ao ceder elétrons, o ferro reduz o oxigênio.'],
    'O ferro fornece os elétrons que o oxigênio recebe.'],
  45: ['B','Distingue o que ocorre em um indivíduo da mudança de concentração entre níveis alimentares.',
    ['O enunciado compara níveis tróficos distintos.','O aumento da concentração de um contaminante ao longo da cadeia caracteriza a biomagnificação.'],
    'Se a comparação é entre presa e predador, procura o conceito que descreve o aumento entre níveis.',
    ['A transferência indica passagem, sem exigir aumento de concentração.','O termo descreve a concentração crescente na cadeia.','Bioacumulação trata do acúmulo em um organismo ao longo do tempo.','Uma resposta biológica não especifica o aumento entre níveis tróficos.'],
    'O predador come várias presas. A pista é que a concentração cresce de um nível alimentar para o próximo.']
};
function comentario(q) {
  const n = q.prova === 'pucrs-2027-verao' && notas[q.n];
  if (!n || q.anulada || n[0] !== LETTERS[q.resposta]) return null;
  const [,dica,passos,atalho,opcoes,simples] = n;
  return { dica, simples, html:`<details class="estudo guia"><summary>Resolução comentada · ${n[0]}</summary>
    <small>Comentário de IA · aguarda revisão editorial. O gabarito da prova aparece acima.</small>
    <ol>${passos.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
    <b>Caminho rápido</b><p>${esc(atalho)}</p>
    ${opcoes.map((x,i)=>`<p><b>${LETTERS[i]}</b> · ${esc(x)}</p>`).join('')}
    <p>Revisa ${esc(q.conteudo)}.</p>
    <details><summary>Explique mais fácil</summary>${esc(simples)}</details></details>` };
}
Object.assign(Z, { comentario });
})();
