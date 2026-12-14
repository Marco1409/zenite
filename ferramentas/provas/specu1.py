# UFRGS · Vestibular 2027 · 1º dia (Matemática, Física, Química, Biologia, História)
# Line numbers point to ou27d1.txt (tools/order.py output).
import os
D = os.environ.get('PROVAS', 'trabalho') + '/'
EXAM = dict(
    id='ufrgs-2027-d1', src=D + 'ou27d1.txt', imgdir='provas/ufrgs-2027-d1/',
    vestibular='UFRGS', ano=2027, edicao='1º dia', curso='Todos os cursos', data='2026-11-28',
    titulo='UFRGS 2027 · 1º dia', pdf='provas/pdf/ufrgs-2027-1o-dia.pdf',
    gabarito='oficial',    # gabarito oficial da UFRGS (gabaritos/ufrgs-2027-d1.txt)
)

MAT = 'Matemática'; FIS = 'Física'; QUI = 'Química'; BIO = 'Biologia'; HIS = 'História'

def F(n, d):
    return f'<span class="fr"><span>{n}</span><span>{d}</span></span>'
def V(x):
    return f'<i>{x}</i>'
def P(x): return {'t': 'p', 'x': x}
def H(x): return {'t': 'html', 'x': x}
def IM(f, cap=None):
    b = {'t': 'img', 'src': 'provas/ufrgs-2027-d1/' + f}
    if cap: b['cap'] = cap
    return b
QUAIS3 = ['Apenas I.', 'Apenas II.', 'Apenas III.']
SQ = '√'

DROP = [(41, 47), (615, 631)]

Q = {
    # ── Matemática ──
    1: dict(m=MAT, c='Potências e radicais', r='E', d='Média',
            e=[f'O valor da expressão 3 · √3 · <sup>4</sup>√3 · <sup>8</sup>√3 · ⋯ é'],
            a=['<sup>12</sup>√3.', '<sup>10</sup>√3.', '3.', '6.', '9.']),
    2: dict(m=MAT, c='Números naturais', r='B', d='Média'),
    3: dict(m=MAT, c='Logaritmos', r='A', d='Média',
            e=[f'O produto das raízes da equação 2<sup>log({V("x")}² − {V("x")} − 19)</sup> = 1 é'],
            a=['−20.', '−19.', '1.', '19.', '20.']),
    4: dict(m=MAT, c='Sequências', r='E', d='Fácil',
            e=['Considere o padrão de construção com palitos, representados nas etapas indicadas, nas figuras abaixo.',
               IM('q04.webp'), 'O número de palitos usados para construir a figura da etapa 50 é']),
    5: dict(m=MAT, c='Frações', r='ANULADA', d='Fácil',
            e=[f'Em uma fazenda, {F(1,3)} dos animais se alimentam exclusivamente com a ração do tipo A. Do restante, {F(2,5)} dos animais se alimentam exclusivamente com a ração do tipo B.',
               'A razão que representa os animais dessa fazenda que não se alimentam com a ração do tipo A nem com a ração do tipo B é'],
            a=[F(4, 15) + '.', F(1, 3) + '.', F(2, 3) + '.', F(2, 5) + '.', F(3, 5) + '.']),
    6: dict(m=MAT, c='Geometria plana', r='B', d='Média',
            e=[f'Na figura abaixo, os quadriláteros {V("ABCD")} e {V("BEFG")} são quadrados de lados 1 e 2, respectivamente.',
               IM('q06.webp'), f'A área do triângulo {V("AFC")} é'],
            a=['0,2.', '0,5.', '1.', '√2.', F('√2', 2) + '.']),
    7: dict(m=MAT, c='Polígonos regulares', r='C', d='Média',
            e=[f'Na figura abaixo, {V("ABCDEF")} é um hexágono regular, e {V("EDGHI")} é um pentágono regular.',
               IM('q07.webp'), f'A medida do ângulo {V("F")}{V("Ĉ")}{V("G")} é'],
            a=['88°.', '86°.', '84°.', '82°.', '78°.']),
    8: dict(m=MAT, c='Geometria plana', r='D', d='Difícil',
            e=[f'Na figura abaixo, {V("ABCDEF")} é um hexágono regular de lado {V("a")}. Os seis círculos são tangentes entre si dois a dois e tangentes aos lados do hexágono regular.',
               IM('q08.webp'), 'A área da região sombreada é'],
            a=[F(f'π{V("a")}²', 18) + '.', F(f'π{V("a")}²', 6) + '.', F(f'π{V("a")}²', 3) + '.', F(f'π{V("a")}²', 2) + '.', f'π{V("a")}².']),
    9: dict(m=MAT, c='Geometria espacial', r='C', d='Difícil',
            e=[f'Na figura abaixo, {V("ABCD")} é um tetraedro regular de lado {V("a")}. Os pontos {V("E")} e {V("F")} são pontos médios dos lados <span class="ov">{V("BC")}</span> e <span class="ov">{V("AC")}</span>, respectivamente.',
               IM('q09.webp'), f'O volume do sólido {V("ABEFD")} é'],
            a=[F(f'{V("a")}³√2', k) + '.' for k in (48, 24, 16, 12, 6)]),
    10: dict(m=MAT, c='Geometria espacial', r='A', d='Média',
             e=[f'A figura abaixo mostra a vista superior de uma pirâmide {V("ABCDE")}. A projeção ortogonal do vértice {V("E")} sobre o plano da base é o ponto médio do lado <span class="ov">{V("AB")}</span>.',
                IM('q10.webp'),
                f'Sabendo que as medidas de <span class="ov">{V("AB")}</span>, <span class="ov">{V("BC")}</span> e <span class="ov">{V("CE")}</span> são, respectivamente, 2, 1 e √3, o volume da pirâmide {V("ABCDE")} é'],
             a=[F(2, 3) + '.', F('2√3', 3) + '.', F('√3', 3) + '.', '2.', '3.']),
    11: dict(m=MAT, c='Funções quadráticas', r='B', d='Média',
             e=[f'Na figura abaixo, {V("ABCD")}, {V("AEFG")} e {V("FHCJ")} são quadrados. A medida do segmento <span class="ov">{V("AB")}</span> é {V("a")}, a medida do segmento <span class="ov">{V("AE")}</span> é {V("x")}, e {V("A")}({V("x")}) representa a soma das áreas dos retângulos sombreados.',
                IM('q11.webp'), f'É correto afirmar que a função {V("A")}({V("x")}) é crescente no intervalo'],
             a=[f'(0, {V("a")}).', f'(0, {F(V("a"), 2)}).', f'(0, {F(V("a") + "² − 4" + V("a"), 2)}).', f'({F(V("a"), 2)}, 0).', f'({F(V("a") + "² − 4" + V("a"), 2)}, 0).']),
    12: dict(m=MAT, c='Funções quadráticas', r='E', d='Média',
             e=[f'Abaixo estão representados os gráficos das funções quadráticas {V("f")} e {V("g")}, definidas por {V("f")}({V("x")}) e {V("g")}({V("x")}), com {V("f")}({V("x")}) = {V("x")}².',
                IM('q12.webp'),
                f'Considerando que o gráfico de {V("g")}({V("x")}) foi obtido a partir do gráfico de {V("f")}({V("x")}) por meio de transformações, entre as alternativas, é correto afirmar que'],
             a=[f'{V("g")}({V("x")}) = {F(1, 2)}{V("f")}({V("x")} − 3) + 1.', f'{V("g")}({V("x")}) = 2{V("f")}({V("x")} + 3) + 1.',
                f'{V("g")}({V("x")}) = {F(1, 2)}{V("f")}({V("x")} + 3) + 1.', f'{V("g")}({V("x")}) = {V("f")}({V("x")} − 3) + 1.',
                f'{V("g")}({V("x")}) = 2{V("f")}({V("x")} − 3) + 1.']),
    13: dict(m=MAT, c='Porcentagem e gráficos', r='A', d='Média',
             drop=[(242, 242)], ins=[(243, {'t': 'img', 'src': 'provas/ufrgs-2027-d1/q13.webp', 'cap': (243, 244)})]),
    14: dict(m=MAT, c='Análise combinatória', r='D', d='Fácil',
             a=['10!.', '7!.', '7! + 4!.', '7! · 4!.', F('7!', '4!') + '.']),
    15: dict(m=MAT, c='Probabilidade', r='C', d='Difícil',
             e=['Uma urna não transparente e fechada contém cartões de mesmo peso e tamanho, numerados com os números naturais de 1 até 999. A escrita desses números naturais não considera zeros à esquerda. A probabilidade de se retirar dessa urna um cartão que contenha um número em que apareça, pelo menos uma vez, o algarismo zero é'],
             a=[F(2, 111) + '.', F(10, 111) + '.', F(20, 111) + '.', F(30, 111) + '.', F(1, 999) + '.']),
    # ── Física ──
    16: dict(m=FIS, c='Lançamento horizontal', r='A', d='Difícil',
             e=[f'A figura abaixo mostra um projétil lançado horizontalmente do topo de uma estrutura de altura {V("H")}, com velocidade com módulo {V("v")}<sub>0</sub>. Simultaneamente, um alvo circular e de raio {V("R")}, inicialmente em repouso a uma distância horizontal {V("D")} do ponto de lançamento, cai em queda livre a partir da mesma altura {V("H")}.',
                IM('q16.webp'),
                f'Desprezando a resistência do ar e considerando a aceleração da gravidade {V("g")}, assinale a alternativa correta.'],
             a=[f'O projétil atinge o alvo durante a queda para qualquer valor de {V("v")}<sub>0</sub>, desde que {V("v")}<sub>0</sub> ≥ {V("D")} ({V("g")}/(2({V("H")} − {V("R")})))<sup>1/2</sup>.',
                f'O projétil atinge o alvo durante a queda apenas se {V("v")}<sub>0</sub> = ({V("gDR")}/(2{V("H")}))<sup>1/2</sup>.',
                f'O projétil atinge o alvo durante a queda apenas se {V("v")}<sub>0</sub> = ({V("gD")})<sup>1/2</sup>.',
                'O projétil nunca atinge o alvo, pois ambos caem com a mesma aceleração.',
                f'O projétil atinge o alvo durante a queda para qualquer valor de {V("v")}<sub>0</sub>, desde que {V("v")}<sub>0</sub> &lt; {V("D")} ({V("gH")}/(2({V("H")} − {V("R")})))<sup>1/2</sup>.']),
    17: dict(m=FIS, c='Gravitação', r='D', d='Média', ins=[(325, IM('q17.webp'))]),
    18: dict(m=FIS, c='Impulso e trabalho', r='C', d='Fácil'),
    19: dict(m=FIS, c='Pêndulo simples', r='A', d='Fácil',
             sub={'campo gravitacional de módulo 𝑔𝑔.': f'campo gravitacional de módulo {V("g")}.', 'comprimento 𝐿𝐿, e': f'comprimento {V("L")}, e', 'comprimento 𝐿𝐿/4.': f'comprimento {V("L")}/4.'}),
    20: dict(m=FIS, c='Ondas sonoras', r='B', d='Média'),
    21: dict(m=FIS, c='Termodinâmica', r='E', d='Fácil'),
    22: dict(m=FIS, c='Termodinâmica', r='C', d='Média'),
    23: dict(m=FIS, c='Óptica geométrica', r='B', d='Média'),
    24: dict(m=FIS, c='Eletrostática', r='D', d='Média'),
    25: dict(m=FIS, c='Circuitos elétricos', r='D', d='Média',
             sub={'e (III).': 'e (III).'}, ins=[(469, IM('q25.webp'))],
             e=[f'Na figura abaixo, quatro lâmpadas idênticas, representadas por sua resistência elétrica constante {V("R")}, ligadas a uma fonte ideal de tensão constante {V("V")}, estão arranjadas em três circuitos distintos, (I), (II) e (III).',
                IM('q25.webp'),
                'Considerando a potência total dissipada por cada arranjo, assinale a alternativa que ordena corretamente os arranjos, da menor para a maior potência dissipada.'],
             a=['I &lt; II = III.', 'I &lt; III &lt; II.', 'III &lt; I = II.', 'II = III &lt; I.', 'III &lt; II &lt; I.']),
    26: dict(m=FIS, c='Magnetismo', r='B', d='Difícil',
             e=['Três regiões adjacentes e bem delimitadas do espaço contêm campos magnéticos uniformes, perpendiculares ao plano da página, com módulos e sentidos que podem ser diferentes, conforme mostrado na figura.',
                IM('q26.webp'),
                'Uma carga elétrica positiva, com velocidade de módulo constante e paralela ao plano desta página, penetra na região de <b>B</b><sub>1</sub>, e segue pela trajetória também mostrada na figura, até emergir da região de <b>B</b><sub>3</sub>.',
                'Considerando que a força magnética é a única força atuando sobre a partícula, e que a trajetória na região 1 é no sentido anti-horário e na região 3 no sentido anti-horário, e que o raio na região 2 é maior que na região 1, assinale a alternativa que preenche corretamente as lacunas do enunciado abaixo, na ordem em que aparecem.',
                '<em>O campo magnético <b>B</b><sub>1</sub> está ........ plano da página. O módulo de <b>B</b><sub>2</sub> é ........ do que o módulo de <b>B</b><sub>1</sub>, e o sentido de <b>B</b><sub>3</sub> é ........ ao de <b>B</b><sub>1</sub>.</em>']),
    27: dict(m=FIS, c='Indução eletromagnética', r='E', d='Média',
             e=[f'O carregador por indução, amplamente utilizado em <em>smartphones</em> e <em>smartwatches</em>, baseia-se na Lei de Faraday-Lenz da indução eletromagnética. Considere um carregador composto por duas bobinas planas, circulares e coaxiais, separadas por uma distância {V("d")}, conforme representado na figura.',
                IM('q27.webp'),
                f'A bobina emissora (primária) é conectada a uma fonte de tensão alternada que produz uma corrente {V("i")}({V("t")}) = {V("I")}<sub>0</sub> sen({V("ωt")}), onde {V("I")}<sub>0</sub> é a amplitude da corrente, e {V("ω")} é a frequência de oscilação da tensão da fonte. A bobina receptora (secundária), presente no dispositivo a ser carregado, possui {V("N")} espiras, área {V("A")} e resistência total {V("R")}. O acoplamento magnético entre as bobinas é máximo quando estão perfeitamente alinhadas e próximas.',
                'Sobre o funcionamento desse carregador, assinale a alternativa correta.']),
    28: dict(m=FIS, c='Radiação de corpo negro', r='E', d='Média',
             drop=[(536, 550)], ins=[(551, IM('q28.webp'))],
             asub={'λ máx T = b': 'λ<sub>máx</sub>T = b'}),
    29: dict(m=FIS, c='Física moderna', r='D', d='Difícil',
             ins=[(571, IM('q29.webp'))],
             sub={'Eₙ ≅ −13,60/n² eV': '<i>E<sub>n</sub></i> ≅ −13,60/<i>n</i>² eV', 'E fóton ≅ E inicial − E final': '<i>E</i><sub>fóton</sub> ≅ <i>E</i><sub>inicial</sub> − <i>E</i><sub>final</sub>'}),
    30: dict(m=FIS, c='Radioatividade', r='A', d='Média',
             e=['O césio-137 (<sup>137</sup><sub>55</sub>Cs), que esteve na origem da contaminação radioativa ocorrida no acidente de Goiânia, em 1987, possui meia-vida de aproximadamente 30 anos. De forma simplificada, o césio-137 sofre a seguinte transformação nuclear:',
                H('<p class="eq"><span class="nuc"><sup>137</sup><sub>55</sub></span>Cs → <span class="nuc"><sup>137</sup><sub>56</sub></span>Ba<sup>*</sup> + <i>X</i></p>'),
                'em que <sup>137</sup><sub>56</sub>Ba<sup>*</sup> indica o núcleo de bário-137 excitado, que posteriormente decai por emissão γ, e <i>X</i> representa o produto emitido no processo de decaimento radiativo.',
                'Considere uma região que, imediatamente após o acidente, apresentasse N<sub>0</sub> = 1,6 × 10<sup>21</sup> núcleos de césio-137. Admita que não tenha ocorrido remoção ou migração do material radioativo dessa região.',
                'Assinale a alternativa que preenche corretamente as lacunas do texto abaixo, na ordem em que aparecem.',
                '<em>Com base nas informações fornecidas, 90 anos após o acidente ainda estarão presentes aproximadamente ........ átomos de césio-137. Além disso, analisando a conservação do número de massa e do número atômico na equação nuclear, identifica-se como uma emissão ........ .</em>'],
             a=['2,0 × 10<sup>20</sup> – β<sup>−</sup>', '2,0 × 10<sup>20</sup> – β<sup>+</sup>', '5,3 × 10<sup>20</sup> – β<sup>+</sup>', '5,3 × 10<sup>20</sup> – β<sup>−</sup>', '8,0 × 10<sup>20</sup> – β<sup>−</sup>']),
    # ── Química ──
    31: dict(m=QUI, c='Misturas e soluções', r='D', d='Fácil', chem=True, ins=[(634, IM('q31.webp'))]),
    32: dict(m=QUI, c='Tabela periódica', r='B', d='Média'),
    33: dict(m=QUI, c='Tabela periódica', r='C', d='Média'),
    34: dict(m=QUI, c='Química ambiental', r='E', d='Fácil'),
    35: dict(m=QUI, c='Termoquímica', r='A', d='Difícil',
             e=['O processo de fotossíntese, catalisado por enzimas, é representado pela reação química',
                H('<p class="eq">6 CO<sub>2</sub> (g) + 6 H<sub>2</sub>O (l) → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> (s) + 6 O<sub>2</sub> (g)</p>'),
                'Sabendo que a entalpia molar padrão de combustão (Δ<i>H</i>°<sub>combustão</sub>) da glicose é −2808 kJ mol<sup>−1</sup> e que a fração molar do gás CO<sub>2</sub> no ar é 0,00041, a entalpia da reação de fotossíntese, a partir do gás CO<sub>2</sub> contido em 298 L de ar a 1 atm e a 25 °C, é']),
    36: dict(m=QUI, c='Soluções e solubilidade', r='B', d='Difícil',
             e=['A tabela a seguir apresenta a solubilidade e a entalpia de solubilização de sais em água, nas condições padrão.',
                H('<table><tr><th>Sal</th><th>Solubilidade<br>(g/100 mL H<sub>2</sub>O)</th><th>Δ<i>H</i>°<sub>solubilização</sub><br>kJ mol<sup>−1</sup></th></tr>'
                  '<tr><td>AgI</td><td>2,1 × 10<sup>−7</sup></td><td>+ 65</td></tr><tr><td>Li<sub>2</sub>SO<sub>4</sub></td><td>35</td><td>− 30</td></tr>'
                  '<tr><td>KBr</td><td>54</td><td>+ 19</td></tr><tr><td>NH<sub>4</sub>Cl</td><td>37</td><td>+ 15</td></tr></table>'),
                'Com base nas informações da tabela e nas propriedades físico-químicas desses compostos, assinale com V (verdadeiro) ou F (falso) as afirmações abaixo.\n'
                '( ) A solução de cloreto de amônio é ácida, e a solução de brometo de potássio é neutra.\n'
                '( ) O sulfato de lítio é mais solúvel em água a 50 °C do que a 25 °C.\n'
                '( ) A solubilidade do cloreto de amônio, em uma solução de sulfato de amônio, é maior do que em água pura.\n'
                '( ) O produto de solubilidade (K<sub>PS</sub>) do iodeto de prata é igual a 8,1 × 10<sup>−17</sup>, considerando que a densidade da solução saturada é 1,0 g mL<sup>−1</sup>.\n'
                'A sequência correta de preenchimento dos parênteses, de cima para baixo, é']),
    37: dict(m=QUI, c='Reações químicas', r='E', d='Média',
             a=['2 Na (s) + 2 H<sub>2</sub>O (l) → 2 NaOH (aq) + H<sub>2</sub> (g)',
                'H<sub>2</sub>SO<sub>4</sub> (aq) + CaO (s) → CaSO<sub>4</sub> (aq) + H<sub>2</sub>O (l)',
                'BaCl<sub>2</sub> (aq) + K<sub>2</sub>CO<sub>3</sub> (aq) → BaCO<sub>3</sub> (s) + 2 KCl (aq)',
                'CH<sub>3</sub>CH<sub>2</sub>COOH (aq) + KOH (aq) → CH<sub>3</sub>CH<sub>2</sub>COOK (aq) + H<sub>2</sub>O (l)',
                'MgSO<sub>4</sub> (aq) + CuCl<sub>2</sub> (aq) → MgCl<sub>2</sub> (aq) + CuSO<sub>4</sub> (aq)']),
    38: dict(m=QUI, c='Química orgânica', r='C', d='Média', chem=True, ins=[(765, IM('q38.webp'))],
             sub={'Cu 2+': 'Cu<sup>2+</sup>', 'COO -,': 'COO<sup>−</sup>,'}),
    39: dict(m=QUI, c='Química orgânica', r='A', d='Média', ins=[(785, IM('q39.webp'))]),
    40: dict(m=QUI, c='Isomeria', r='D', d='Difícil', ins=[(804, IM('q40.webp'))],
             sub={'C 21 H 30 O 2': 'C<sub>21</sub>H<sub>30</sub>O<sub>2</sub>'}),
    41: dict(m=QUI, c='Óxidos', r='E', d='Média',
             e=['Na coluna da esquerda abaixo, estão listados diferentes óxidos; na coluna da direita, propriedades físico-químicas desses óxidos a 25 °C e 1 atm.',
                'Associe adequadamente as duas colunas.',
                H('<table class="assoc"><tr><td>(1) TiO<sub>2</sub><br>(2) CO<sub>2</sub><br>(3) CaO<br>(4) SiO<sub>2</sub><br>(5) ClO<sub>2</sub></td>'
                  '<td>( ) Óxido gasoso, ácido, covalente, com molécula angular e polar.<br>( ) Óxido sólido, básico, iônico, com estrutura cristalina.<br>'
                  '( ) Óxido gasoso, ácido, covalente, com molécula linear e apolar.<br>( ) Óxido sólido, ácido, covalente, com estrutura cristalina ou amorfa.<br>'
                  '( ) Óxido sólido, anfótero, iônico, com estrutura cristalina.</td></tr></table>'),
                'A sequência correta de preenchimento dos parênteses, de cima para baixo, é']),
    42: dict(m=QUI, c='Equilíbrio químico', r='A', d='Difícil',
             e=['Em um reator de paredes fixas, foi colocado N<sub>2</sub>O<sub>4</sub> gasoso na pressão de 1,00 atm, permitindo sua decomposição de acordo com a reação química reversível:',
                H('<p class="eq">N<sub>2</sub>O<sub>4</sub> (g) ⇌ 2 NO<sub>2</sub> (g)</p>'),
                'O gráfico a seguir mostra a variação da pressão dos gases no reator, ao longo do tempo. No intervalo de tempo t<sub>0</sub> a t<sub>4</sub>, a reação ocorreu a 100 °C. O sistema foi então resfriado, e, entre t<sub>4</sub> e t<sub>6</sub>, a reação ocorreu a 50 °C.',
                IM('q42.webp'),
                'A partir da análise do gráfico, assinale com V (verdadeiro) ou F (falso) as seguintes afirmações sobre esse sistema.\n'
                '( ) A constante de equilíbrio químico K<sub>P</sub> dessa reação, na temperatura de 100 °C, é 12,8.\n'
                '( ) A retirada de NO<sub>2</sub> do reator, no tempo t<sub>2</sub>, provocou um deslocamento do equilíbrio químico no sentido direto da reação.\n'
                '( ) Essa reação é exotérmica, no sentido direto.\n'
                '( ) O uso de um catalisador, a 50 °C, diminui o valor de t<sub>5</sub>.\n'
                'A sequência correta de preenchimento dos parênteses, de cima para baixo, é']),
    43: dict(m=QUI, c='Soluções', r='C', d='Média',
             e=['Quantos litros de solução aquosa de nitrato de potássio 0,5 mol L<sup>−1</sup> podem ser obtidos a partir da mistura de duas soluções <b>A</b> e <b>B</b> desse sal, abaixo representadas?',
                IM('q43.webp')], drop=[(853, 853), (860, 860)]),
    44: dict(m=QUI, c='Cinética química', r='D', d='Média',
             e=['A velocidade inicial (v<sub>0</sub>) da reação química entre o brometo de terc-butila e o íon hidroxila, abaixo representada, foi determinada experimentalmente em diferentes concentrações iniciais de reagentes em solvente orgânico e em temperatura constante.',
                H('<p class="eq">(CH<sub>3</sub>)<sub>3</sub>CBr + OH<sup>−</sup> → (CH<sub>3</sub>)<sub>3</sub>COH + Br<sup>−</sup></p>'),
                'A tabela a seguir apresenta os resultados obtidos.',
                H('<table><tr><th>Experimento</th><th>[(CH<sub>3</sub>)<sub>3</sub>CBr]<sub>0</sub><br>(mol L<sup>−1</sup>)</th><th>[OH<sup>−</sup>]<sub>0</sub><br>(mol L<sup>−1</sup>)</th><th>v<sub>0</sub><br>(mol L<sup>−1</sup> s<sup>−1</sup>)</th></tr>'
                  '<tr><td>1</td><td>0,10</td><td>0,10</td><td>1,2 × 10<sup>−3</sup></td></tr><tr><td>2</td><td>0,10</td><td>0,20</td><td>1,2 × 10<sup>−3</sup></td></tr>'
                  '<tr><td>3</td><td>0,20</td><td>0,10</td><td>2,4 × 10<sup>−3</sup></td></tr></table>'),
                'Sobre a cinética dessa reação, considere as seguintes afirmações.\n'
                'I - Essa reação é de primeira ordem global com constante cinética igual a 0,012 s<sup>−1</sup>.\n'
                'II - Essa reação ocorre em uma única etapa elementar.\n'
                'III - A velocidade dessa reação independe da concentração do íon hidroxila.\nQuais estão corretas?']),
    45: dict(m=QUI, c='Eletroquímica', r='B', d='Difícil',
             e=['Os telefones celulares utilizam baterias de lítio como fonte de energia para o seu funcionamento. Elas são constituídas por um eletrodo de carbono grafite hexagonal com Li metálico intercalado em sua rede (LiC<sub>6</sub>), e outro eletrodo de CoO<sub>2</sub> sólido, ambos inseridos em um eletrólito de LiClO<sub>4</sub> dissolvido em solvente não aquoso. A reação química reversível dessa bateria pode ser representada, de forma simplificada, como:',
                H('<p class="eq">LiC<sub>6</sub> (s) + CoO<sub>2</sub> (s) ⇌ LiCoO<sub>2</sub> (s) + C<sub>6</sub> (s) &nbsp;&nbsp; E<sub>bateria</sub> = +4,0 V</p>'),
                'Considerando os processos eletroquímicos de descarga e de carga de um telefone celular que utiliza essa bateria, assinale com V (verdadeiro) ou F (falso) as seguintes afirmações.\n'
                '( ) Durante a descarga do telefone celular, o Li metálico se oxida a cátion Li<sup>+</sup>, e o Co<sup>4+</sup> se reduz a Co<sup>3+</sup>, produzindo o óxido duplo LiCoO<sub>2</sub>, em um processo espontâneo.\n'
                '( ) Durante a carga do telefone celular, o cátion Li<sup>+</sup> se reduz a Li metálico, e o Co<sup>3+</sup> se oxida a Co<sup>4+</sup>, originando novamente LiC<sub>6</sub> e CoO<sub>2</sub>, em um processo eletrolítico que utiliza uma fonte de energia externa.\n'
                '( ) Tanto na carga quanto na descarga do telefone celular, o eletrodo de LiC<sub>6</sub> é o ânodo, e o eletrodo de CoO<sub>2</sub> é o cátodo dos processos eletroquímicos.\n'
                '( ) Devido à alta reatividade do Li metálico com a água, o meio eletrolítico da bateria de lítio não pode ser aquoso.\n'
                'A sequência correta de preenchimento dos parênteses, de cima para baixo, é']),
    # ── Biologia ──
    46: dict(m=BIO, c='Saúde e vacinação', r='A', d='Fácil', drop=[(916, 920)],
             e=[{'t': 'q', 'l': ['Após a confirmação recente de cinco casos de sarampo em São Paulo, a Diretoria de Vigilância em Saúde, vinculada à Secretaria de Saúde de Porto Alegre (SMS), emitiu nesta quinta-feira um alerta epidemiológico à rede da Capital. Não há casos confirmados na cidade.'],
                 'src': 'Disponível em: https://gauchazh.clicrbs.com.br/saude/noticia/2026/07/casos-de-sarampo-em-sp-e-rj-o-que-voce-precisa-saber-para-se-proteger-cmr51svb100vb01i24za68ksr.html. Acesso em: 10 ago. 2026.'},
                'Considere as afirmações abaixo, quanto a fatores relacionados ao sarampo.\n'
                'I - O aumento no número de casos da doença, no Brasil, está associado à queda na cobertura vacinal contra o sarampo na população brasileira.\n'
                'II - O vírus do sarampo, apesar de ter baixo índice de transmissão, é bastante persistente no ambiente, o que leva à existência de grande número de pessoas portadoras assintomáticas.\n'
                'III - O uso de antibióticos de amplo espectro para o tratamento de infecções infantis está diretamente associado ao aumento da ocorrência de casos de sarampo no Brasil.\n'
                'Quais estão corretas?']),
    47: dict(m=BIO, c='Ecologia', r='D', d='Fácil', drop=[(935, 938)],
             e=[{'t': 'q', 'l': ['A temporada de incêndios florestais que assola a Europa já é a maior da história da França e da Espanha, e as novas ondas de calor previstas para esta semana mantêm as autoridades em alerta.'],
                 'src': 'Disponível em: https://g1.globo.com/mundo/noticia/2026/07/30/intensidade-de-bomba-atomica-pior-crise-desde-a-2a-guerra-a-luta-da-europa-para-conter-incendios-devastadores.ghtml. Acesso em: 10 ago. 2026.'},
                'Em relação às alterações climáticas e aos grandes incêndios que se tornaram mais comuns durante os verões europeus, é correto afirmar que']),
    48: dict(m=BIO, c='Genética molecular', r='C', d='Difícil', sub={'promotora. 5’ TGACGTATGCTCGAG 3’': 'promotora.\n5’ TGACGTATGCTCGAG 3’'}),
    49: dict(m=BIO, c='Zoologia', r='B', d='Média'),
    50: dict(m=BIO, c='Genética', r='D', d='Média'),
    51: dict(m=BIO, c='Evolução', r='C', d='Média'),
    52: dict(m=BIO, c='Ecologia', r='A', d='Fácil'),
    53: dict(m=BIO, c='Botânica', r='D', d='Média'),
    54: dict(m=BIO, c='Embriologia', r='E', d='Difícil'),
    55: dict(m=BIO, c='Citologia', r='C', d='Média'),
    56: dict(m=BIO, c='Fisiologia humana', r='C', d='Média',
             e=['Considere o laudo laboratorial hipotético abaixo.',
                H('<table><tr><th colspan="3">LAUDO DE DOSAGEM VITAMÍNICA – PERFIL HIDROSSOLÚVEL E LIPOSSOLÚVEL</th></tr>'
                  '<tr><th>Vitamina</th><th>Resultado obtido</th><th>Valores de referência</th></tr>'
                  '<tr><td>Vitamina B1</td><td>79,0 ng/mL</td><td>28 a 85 ng/mL</td></tr><tr><td>Vitamina B6</td><td>45,0 nmol/L</td><td>30 a 100 nmol/L</td></tr>'
                  '<tr><td>Vitamina B12</td><td>138 pg/mL</td><td>200 a 900 pg/mL</td></tr><tr><td>Vitamina A</td><td>45,0 µg/dL</td><td>20 a 50 µg/dL</td></tr>'
                  '<tr><td>Vitamina D</td><td>24 ng/mL</td><td>acima de 20 ng/mL para pacientes com menos de 60 anos<br>acima de 30 ng/mL para pacientes com 60 anos ou mais</td></tr></table>'),
                'Dados do paciente: indivíduo do sexo feminino com idade de 62 anos.',
                'Com base nos resultados acima e no papel das vitaminas, considere as seguintes afirmações.\n'
                'I - O paciente apresenta deficiência de vitaminas B12 e D.\n'
                'II - A deficiência de vitaminas B12 e D pode levar a quadros de anemia e predisposição à osteoporose, respectivamente.\n'
                'III - A suplementação com vitamina D pode auxiliar no tratamento da osteoporose, uma vez que impede a excreção renal de minerais essenciais à mineralização dos ossos, como cálcio e fósforo.\n'
                'Quais estão corretas?']),
    57: dict(m=BIO, c='Citologia', r='A', d='Média'),
    58: dict(m=BIO, c='Fisiologia vegetal', r='E', d='Média', chem=True,
             drop=[(1172, 1173)], ins=[(1174, {'t': 'img', 'src': 'provas/ufrgs-2027-d1/q58.webp', 'cap': 'MERLIN, Marco; DRAGÕES DE GARAGEM. <em>Cientirinhas #104</em>. Disponível em: https://dragoesdegaragem.com/cientirinhas. Acesso em: 08 ago. 2026.'})]),
    59: dict(m=BIO, c='Fisiologia animal', r='E', d='Fácil',
             e=['Observe o quadro abaixo, sobre as formas predominantes de excreção de compostos nitrogenados em animais.',
                H('<table><tr><th rowspan="2">Característica</th><th colspan="3">Resíduo nitrogenado excretado</th></tr><tr><th>Amônia</th><th>Ureia</th><th>Ácido úrico</th></tr>'
                  '<tr><td>Toxicidade</td><td>Alta</td><td>Moderada</td><td>Baixa</td></tr><tr><td>Solubilidade em água</td><td>Alta</td><td>Moderada</td><td>Baixa</td></tr>'
                  '<tr><td>Classificação</td><td>Amoniotélicos</td><td>Ureotélicos</td><td>Uricotélicos</td></tr></table>'),
                'Com base nas informações apresentadas no quadro, assinale a alternativa que indica, correta e respectivamente, exemplos de animais predominantemente amoniotélicos, ureotélicos e uricotélicos.'],
             a=['peixes ósseos – insetos – anfíbios adultos.', 'peixes cartilaginosos – mamíferos – moluscos.', 'crustáceos – répteis terrestres – anfíbios adultos.',
                'peixes cartilaginosos – répteis terrestres – moluscos.', 'peixes ósseos – mamíferos – aves.']),
    60: dict(m=BIO, c='Fisiologia humana', r='B', d='Média'),
    # ── História ──
    61: dict(m=HIS, c='Antiguidade', r='D', d='Fácil'),
    62: dict(m=HIS, c='Idade Média', r='B', d='Média'),
    63: dict(m=HIS, c='Brasil Colônia', r='B', d='Média',
             quote=[dict(r=(1266, 1270), src=(1271, 1273)), dict(r=(1274, 1277), src=(1278, 1280))]),
    64: dict(m=HIS, c='Idade Moderna', r='C', d='Média'),
    65: dict(m=HIS, c='Revolução Industrial', r='A', d='Fácil'),
    66: dict(m=HIS, c='América no século XIX', r='E', d='Difícil', quote=[dict(r=(1350, 1370), src=(1371, 1372))]),
    67: dict(m=HIS, c='Escravidão no Brasil', r='D', d='Média', quote=[dict(r=(1401, 1409), src=(1410, 1410))]),
    68: dict(m=HIS, c='Independências na América', r='D', d='Média',
             e=['Na coluna da esquerda abaixo, estão listados eventos vinculados ao contexto das emancipações políticas na América Latina; na da direita, características desses eventos.',
                'Associe adequadamente a coluna da direita à da esquerda.',
                H('<table class="assoc"><tr><td>(1) Batalha de Maipu<br>(2) Carta da Jamaica<br>(3) Batalha de Carabobo<br>(4) Grito de Dolores</td>'
                  '<td>( ) Consolidou a independência do Chile.<br>( ) Marcou a conquista da independência da Venezuela.<br>( ) Foi marcada pelo ideal de unidade Americana.<br>( ) Marcou a Proclamação da Independência Mexicana.</td></tr></table>'),
                'A sequência correta de preenchimento dos parênteses, de cima para baixo, é']),
    69: dict(m=HIS, c='Rio Grande do Sul', r='A', d='Média'),
    70: dict(m=HIS, c='Segunda Guerra Mundial', r='A', d='Média'),
    71: dict(m=HIS, c='Ditadura militar', r='E', d='Fácil'),
    72: dict(m=HIS, c='História contemporânea', r='B', d='Difícil',
             quote=[dict(r=(1492, 1496), src=(1497, 1497)), dict(r=(1498, 1502), src=(1503, 1503)), dict(r=(1504, 1509), src=(1510, 1512))]),
    73: dict(m=HIS, c='Oriente Médio', r='C', d='Média'),
    74: dict(m=HIS, c='Movimentos sociais', r='E', d='Média',
             quote=[dict(r=(1551, 1555), src=(1556, 1557))],
             drop=[(1559, 1561)], ins=[(1562, {'t': 'img', 'src': 'provas/ufrgs-2027-d1/q74.webp', 'cap': 'Figura 1: João Loureiro, <em>JAZ</em>, 2007. Disponível em: https://sp1-object.adentro.com.br/sites/420/Conteudos/2510/x42gwg9sdg5gi2rxbpgc_IMG_9161_260R.JPG. Acesso em: 12 ago. 2026.'})]),
    75: dict(m=HIS, c='Movimento operário', r='C', d='Fácil'),
}

Q[72]['drop'] = [(1513, 1532)]
Q[72]['html'] = [(-1, '<p>Os fragmentos abordam situações relacionadas à última Copa do Mundo de Futebol masculino, torneio da FIFA, realizado em 2026, com sede no Canadá, Estados Unidos e México. Esses trechos também mencionam conflitos que foram alvo de protestos em outros torneios. Os conflitos e contextos aos quais os fragmentos fazem menção ocorreram em tempos e locais distintos e por motivos distintos.</p>'
    '<p>A partir dessas informações e dos conhecimentos consolidados sobre os assuntos, associe a coluna da esquerda com as informações da coluna da direita.</p>'
    '<table class="assoc"><tr><td>(1) Independência do Haiti<br>(2) Guerra das Malvinas<br>(3) Guerra do Kosovo<br>(4) Independência do Congo</td>'
    '<td>( ) Um dos desdobramentos foi o sequestro e assassinato do líder por forças rebeldes apoiadas pelos Estados Unidos, Bélgica e França.<br>'
    '( ) Um dos desdobramentos foi a abolição da escravidão no país.<br>( ) Um dos desdobramentos foi o apoio da OTAN e posterior declaração “unilateral” de independência.<br>'
    '( ) Um dos desdobramentos foi o fortalecimento do Partido Conservador no país vencedor.</td></tr></table>'
    '<p>A sequência correta de preenchimento dos parênteses, de cima para baixo, é</p>')]

SUBS = {
    'R evista': 'Revista', 'Revista Brasileira de História .': '<em>Revista Brasileira de História</em>.', 'P araguai': 'Paraguai',
    'Revista P arêntese': '<em>Revista Parêntese</em>', 'universi-dade': 'universidade', 'Piauí ,': '<em>Piauí</em>,',
    'smartwatches ,': 'smartwatches,', 'genos ,': 'genos,', 'ARSB .': 'ARSB.', 'ARSB ,': 'ARSB,',
}
