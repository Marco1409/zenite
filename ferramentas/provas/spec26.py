# PUCRS · Vestibular de Verão 2026 · Medicina · prova de 22/11/2025
# Line numbers point to o2026.txt (tools/order.py output).
import os
D = os.environ.get('PROVAS', 'trabalho') + '/'
EXAM = dict(
    id='pucrs-2026-verao', src=D + 'o2026.txt',
    vestibular='PUCRS', ano=2026, edicao='Verão', curso='Medicina', data='2025-11-22',
    titulo='PUCRS Verão 2026 · Medicina',
    gabarito='oficial',
)
IMG = 'provas/pucrs-2026-verao/'

CTX = ('Em 1932, a Liga das Nações, por meio de seu Instituto Internacional de Cooperação Intelectual, propôs a Einstein '
       'que convidasse alguém de sua preferência para um debate sobre o tema que desejasse. Einstein escolheu Freud para '
       'discutir sobre a inclinação humana para a guerra.')

TEXTS = {
    'es-t1': dict(label='Texto 1', lang='es', body=[(8, 53)], src=(54, 55)),
    'es-t2': dict(label='Texto 2', lang='es', title_r=(115, 115), author_r=(116, 116), body=[(117, 149)], src=(150, 150)),
    'en-t1': dict(label='Text 1', lang='en', body=[(226, 288)], src=(289, 291)),
    'en-t2': dict(label='Text 2', lang='en', body=[(390, 408)], src=(409, 410)),
    'pt-t1': dict(label='Texto 1', intro=CTX, title_r=(671, 671), body=[(673, 692)], src=(693, 697),
                  nota='¹ Elite intelectual de um país.', drop=[(661, 667), (672, 672), (698, 698)],
                  sub={'“Intelligentsia” 1 a': '“Intelligentsia”¹ a'}),
    'pt-t2': dict(label='Texto 2', intro=CTX, title_r=(735, 735), body=[(737, 755), (762, 772)], src=(773, 777),
                  drop=[(736, 736)]),
    'pt-t3': dict(label='Texto 3', body=[(830, 837)], src=(838, 842)),
    'lit-qd': dict(label='Quarto de despejo',
                   intro='Trechos relativos ao ano de 1956 da obra Quarto de despejo: diário de uma favelada (1960), de Carolina Maria de Jesus (1914-1977).',
                   pars=[(1567, 1567), (1568, 1569), (1570, 1570), (1571, 1579), (1580, 1581), (1582, 1583),
                         (1584, 1584), (1585, 1592), (1593, 1595)],
                   src=(1596, 1597), drop=[(1563, 1566)]),
}

DROP = [(881, 974)]     # redação pages

ES = 'Espanhol'; EN = 'Inglês'; MAT = 'Matemática'; PT = 'Português'
FIS = 'Física'; QUI = 'Química'; BIO = 'Biologia'; LIT = 'Literatura'; HIS = 'História'; GEO = 'Geografia'

def P(x): return {'t': 'p', 'x': x}
def H(x): return {'t': 'html', 'x': x}
def IM(f, cap=None):
    b = {'t': 'img', 'src': IMG + f}
    if cap: b['cap'] = cap
    return b
def QT(lines, src=None, title=None):
    b = {'t': 'q', 'l': lines}
    if src: b['src'] = src
    if title: b['title'] = title
    return b
def ALTIMG(k): return '<img src="%s" alt="Gráfico %s">' % (IMG + 'q16%s.webp' % k.lower(), k)
SUP = {'m/s 2': 'm/s²', 'cm 2': 'cm²'}

Q = {
    # ── Espanhol ──
    'es1': dict(m=ES, c='Verbos', r='D', t=['es-t1'], d='Fácil'),
    'es2': dict(m=ES, c='Interpretação de texto', r='D', t=['es-t1'], d='Fácil'),
    'es3': dict(m=ES, c='Interpretação de texto', r='B', t=['es-t1'], d='Fácil'),
    'es4': dict(m=ES, c='Vocabulário', r='A', t=['es-t1'], d='Fácil'),
    'es5': dict(m=ES, c='Interpretação de texto', r='A', t=['es-t1'], d='Média'),
    'es6': dict(m=ES, c='Interpretação de texto', r='C', t=['es-t2'], d='Fácil'),
    'es7': dict(m=ES, c='Conectivos', r='D', t=['es-t2'], d='Média'),
    'es8': dict(m=ES, c='Vocabulário', r='B', t=['es-t2'], d='Média'),
    'es9': dict(m=ES, c='Vocabulário', r='A', t=['es-t2'], d='Média',
                quote=[dict(pars=[(184, 186), (187, 189), (190, 193)], title='todavía (de toda y vía)')], drop=[(183, 183)]),
    'es10': dict(m=ES, c='Interpretação de texto', r='C', t=['es-t1', 'es-t2'], d='Média',
                 e=[P('Considere las afirmativas a continuación.\n'
                      'I. Los textos 1 y 2 alternan información sobre María Moliner, una de las figuras más destacadas de la lexicografía hispánica, quien erigió un diccionario que reúne rigor científico e innovación semántica.\n'
                      'II. El texto 1 presenta datos descriptivos que facilitan la comprensión del lector, mientras que el texto 2 adopta un tono más poético, abriendo espacio para la formación de imágenes.\n'
                      'III. El texto 1 se caracteriza, con relación a su contenido, como expositivo-explicativo, y el texto 2 como instruccional.\n'
                      'Está(n) correcta(s) solamente')]),
    # ── Inglês ──
    'en1': dict(m=EN, c='Preposições', r='A', t=['en-t1'], d='Média'),
    'en2': dict(m=EN, c='Interpretação de texto', r='B', t=['en-t1'], d='Difícil'),
    'en3': dict(m=EN, c='Vocabulário', r='C', t=['en-t1'], d='Fácil'),
    'en4': dict(m=EN, c='Pronomes relativos', r='ANULADA', t=['en-t1'], d='Difícil'),
    'en5': dict(m=EN, c='Phrasal verbs', r='D', t=['en-t1'], d='Média'),
    'en6': dict(m=EN, c='Semântica', r='C', t=['en-t1'], d='Média'),
    'en7': dict(m=EN, c='Vocabulário', r='C', t=['en-t1'], d='Média'),
    'en8': dict(m=EN, c='Interpretação de texto', r='A', t=['en-t2'], d='Fácil'),
    'en9': dict(m=EN, c='Interpretação de texto', r='D', t=['en-t1', 'en-t2'], d='Fácil'),
    'en10': dict(m=EN, c='Interpretação de texto', r='B', t=['en-t1', 'en-t2'], d='Fácil',
                 e=[P('Consider the statements about texts 1 and 2.\n'
                      'I. Boca de Rua allows homeless individuals to participate in journalism, giving them a sense of purpose and public voice.\n'
                      'II. The sculpture Invisible Homeless was created to foster long-term housing solutions for people on the streets.\n'
                      'III. Both the newspaper and the sculpture seek to raise awareness about how society often overlooks homeless individuals.\n'
                      'The correct statement(s) is/are')]),

    # ── Matemática ──
    '11': dict(m=MAT, c='Função quadrática', r='C', d='Média', drop=[(460, 464)],
               ins=[(460, H('<table><tr><th>Tempo decorrido (segundos)</th><th>Posição do objeto (metros)</th></tr>'
                            '<tr><td>1</td><td>80</td></tr><tr><td>2</td><td>60</td></tr><tr><td>4</td><td>8</td></tr></table>'))]),
    '12': dict(m=MAT, c='Probabilidade', r='D', d='Média'),
    '13': dict(m=MAT, c='Logaritmos e exponenciais', r='D', d='Média',
               e=[P('Duas cidades turísticas, aqui denominadas Hortênsia e Girassol, apresentaram, a partir de 1950, crescimentos exponenciais anuais na ordem de, respectivamente, <i>x(n) = 1024(10)<sup>cn</sup></i>, sendo <b><i>c</i></b> positivo, e <i>y(n) = 3125(2)<sup>n</sup></i>, onde <b><i>n</i></b> denota cada ano passado desde 1950. Se, em 1955, a população de Hortênsia era a metade da população de Girassol, qual é o valor de <b><i>c</i></b>? (Considere que log representa o logaritmo decimal.)')],
               a=['5 − 9 log(2)', '5 − 11 log(2)', '1 − (9/5) log(2)', '1 − (11/5) log(2)']),
    '14': dict(m=MAT, c='Geometria espacial', r='B', d='Média', a=['30', '60', '30∛9', '60∛9']),
    '15': dict(m=MAT, c='Determinantes e progressões', r='A', d='Média',
               e=[P('Considerando o determinante'),
                  H('<span class="mat"><i>A</i><sub>1</sub> = <table class="det"><tr><td>1</td><td>4</td><td>6</td></tr><tr><td>0</td><td>1/2</td><td>5</td></tr><tr><td>0</td><td>0</td><td>1/3</td></tr></table></span>'),
                  P('e a sequência definida por'),
                  H('<span class="mat"><i>A</i><sub>n+1</sub> = <table class="det"><tr><td><i>A</i><sub>n</sub></td><td>4</td><td>6</td></tr><tr><td>0</td><td>1/2</td><td>5</td></tr><tr><td>0</td><td>0</td><td>1/3</td></tr></table></span>'),
                  P('para n = 1, 2, 3, ..., são feitas as seguintes afirmações:\n'
                    'I. A sequência assim construída é uma PG.\n'
                    'II. O inverso do sexto termo desta sequência é igual ao produto de 64 pelo cubo de 9.\n'
                    'III. A soma dos infinitos termos desta sequência é igual a 6/5.\n'
                    'Estão corretas as afirmativas')]),
    '16': dict(m=MAT, c='Funções e gráficos', r='C', d='Média',
               e=[P('O gráfico da função <i>f(x)</i> está representado na figura a seguir:'), IM('q16.webp'),
                  P('Assinale a alternativa que apresenta um esboço do gráfico de |3<i>f</i>(<i>x</i> + 2)| − 1.')],
               a=[ALTIMG(k) for k in 'ABCD']),
    '17': dict(m=MAT, c='Trigonometria', r='D', d='Difícil', drop=[(565, 566)], ins=[(565, IM('q17.webp'))],
               asub={'sen 2 (θ)': 'sen²(θ)'}),
    '18': dict(m=MAT, c='Porcentagem', r='A', d='Fácil'),
    '19': dict(m=MAT, c='Geometria analítica', r='A', d='Fácil', sub={'igual a 2 5 .': 'igual a 2√5.'}),
    '20': dict(m=MAT, c='Estatística', r='B', d='Difícil', drop=[(620, 637)],
               ins=[(620, IM('q20.webp', cap=(638, 639)))]),

    # ── Português ──
    '21': dict(m=PT, c='Interpretação de texto', r='D', t=['pt-t1'], d='Fácil'),
    '22': dict(m=PT, c='Conectivos e coesão', r='B', t=['pt-t1'], d='Fácil'),
    '23': dict(m=PT, c='Coesão e referenciação', r='C', t=['pt-t1'], d='Difícil'),
    '24': dict(m=PT, c='Crase e ortografia', r='A', t=['pt-t2'], d='Média'),
    '25': dict(m=PT, c='Coesão e referenciação', r='C', t=['pt-t2'], d='Fácil'),
    '26': dict(m=PT, c='Interpretação de texto', r='A', t=['pt-t2'], d='Média'),
    '27': dict(m=PT, c='Interpretação de texto', r='C', t=['pt-t1', 'pt-t2'], d='Difícil'),
    '28': dict(m=PT, c='Concordância', r='B', t=['pt-t3'], d='Média'),
    '29': dict(m=PT, c='Interpretação de texto', r='C', t=['pt-t3'], d='Fácil'),
    '30': dict(m=PT, c='Interpretação de texto', r='B', t=['pt-t1', 'pt-t2', 'pt-t3'], d='Média'),

    # ── Física, Química e Biologia ──
    '31': dict(m=FIS, c='Eletrodinâmica', r='C', d='Fácil', drop=[(982, 990)],
               ins=[(982, IM('q31.webp')),
                    (982, H('<table><tr><td>1</td><td>Secador de cabelo</td><td>1980 W</td></tr><tr><td>2</td><td>Lâmpada</td><td>11 W</td></tr>'
                            '<tr><td>3</td><td>Aquecedor</td><td>880 W</td></tr><tr><td>4</td><td>Chuveiro</td><td>5500 W</td></tr></table>'))]),
    '32': dict(m=FIS, c='Física moderna', r='D', d='Fácil'),
    '33': dict(m=FIS, c='Calorimetria', r='ANULADA', d='Média'),
    '34': dict(m=FIS, c='Trabalho e potência', r='A', d='Fácil', quote=[dict(r=(1036, 1041), src=(1042, 1044), prose=True)], sub=SUP),
    '35': dict(m=FIS, c='Física moderna', r='C', d='Fácil'),
    '36': dict(m=FIS, c='Estática', r='A', d='Fácil', drop=[(1075, 1077)], ins=[(1075, IM('q36.webp'))],
               sub={'T 1 , T 2 e T 3': 'T<sub>1</sub>, T<sub>2</sub> e T<sub>3</sub>', 'P , T 1 , T 2 e T 3': 'P, T<sub>1</sub>, T<sub>2</sub> e T<sub>3</sub>'},
               asub={'T 1': 'T<sub>1</sub>', 'T 2': 'T<sub>2</sub>', 'T 3': 'T<sub>3</sub>'}),
    '37': dict(m=FIS, c='Hidrostática (pressão)', r='D', d='Média',
               quote=[dict(r=(1086, 1099), src=(1100, 1101), prose=True)], ins=[(1102, IM('q37.webp'))], sub=SUP),
    '38': dict(m=QUI, c='Tabela periódica', r='A', d='Fácil'),
    '39': dict(m=QUI, c='Ligações e forças intermoleculares', r='C', d='Média'),
    '40': dict(m=QUI, c='pH e equilíbrio iônico', r='D', d='Média', drop=[(1161, 1166)],
               ins=[(1161, H('<table><tr><th>Alimento</th><th>pH</th></tr><tr><td>Limão</td><td>2,0</td></tr><tr><td>Ameixa</td><td>3,0</td></tr>'
                             '<tr><td>Café</td><td>5,0</td></tr><tr><td>Leite</td><td>6,0</td></tr><tr><td>Merengue</td><td>8,0</td></tr></table>'))],
               asub={'10 -2 mol L -1': '10<sup>−2</sup> mol L<sup>−1</sup>', '10 -6 mol L -1': '10<sup>−6</sup> mol L<sup>−1</sup>'}),
    '41': dict(m=QUI, c='Soluções e gases', r='B', d='Média', drop=[(1191, 1191)],
               ins=[(1191, H('<p class="eq">2 H<sub>2</sub>O<sub>2(aq)</sub> → 2 H<sub>2</sub>O<sub>(l)</sub> + O<sub>2(g)</sub></p>'))],
               sub={'H 2 O 2': 'H<sub>2</sub>O<sub>2</sub>', 'O 2 nas': 'O<sub>2</sub> nas', 'g L -1': 'g L<sup>−1</sup>',
                    'atm.L.K -1 .mol -1': 'atm·L·K<sup>−1</sup>·mol<sup>−1</sup>'}),
    '42': dict(m=QUI, c='Nomenclatura orgânica', r='A', d='Fácil', drop=[(1208, 1208)], ins=[(1208, IM('q42.webp'))]),
    '43': dict(m=QUI, c='Termoquímica (entropia)', r='ANULADA', d='Média', drop=[(1223, 1223)],
               ins=[(1223, H('<p class="eq">NH<sub>3(g)</sub> + O<sub>2(g)</sub> → NO<sub>(g)</sub> + H<sub>2</sub>O<sub>(g)</sub></p>'))]),
    '44': dict(m=BIO, c='Embriologia', r='D', d='Fácil'),
    '45': dict(m=BIO, c='Citologia', r='C', d='Fácil'),
    '46': dict(m=BIO, c='Ecologia', r='D', d='Fácil'),
    '47': dict(m=BIO, c='Fisiologia vegetal', r='C', d='Fácil'),
    '48': dict(m=BIO, c='Zoologia', r='A', d='Fácil'),
    '49': dict(m=BIO, c='Origem da vida', r='B', d='Fácil'),
    '50': dict(m=BIO, c='Botânica', r='D', d='Fácil', drop=[(1317, 1320)],
               a=['o desenvolvimento de esporos móveis em ambientes úmidos.',
                  'o surgimento de cloroplastos e mitocôndrias nas algas verdes.',
                  'a substituição da fotossíntese por quimiossíntese em angiospermas.',
                  'a presença de vasos condutores e sementes protegidas por estruturas reprodutivas.']),

    # ── Literatura, História e Geografia ──
    '51': dict(m=LIT, c='Realismo (crônica)', r='D', d='Média',
               quote=[dict(pars=[(1341, 1347), (1348, 1357), (1358, 1366)], src=(1367, 1368))]),
    '52': dict(m=LIT, c='Romance urbano', r='C', d='Média'),
    '53': dict(m=LIT, c='Modernismo (poesia)', r='A', d='Fácil', quote=[dict(r=(1476, 1486), src=(1487, 1488), title='A rua diferente')],
               drop=[(1475, 1475)]),
    '54': dict(m=LIT, c='Modernismo (prosa de 30)', r='B', d='Difícil',
               quote=[dict(pars=[(1509, 1511), (1512, 1521), (1522, 1526), (1527, 1532)], src=(1533, 1534))]),
    '55': dict(m=LIT, c='Literatura contemporânea', r='D', t=['lit-qd'], d='Difícil'),
    '56': dict(m=LIT, c='Literatura contemporânea', r='B', t=['lit-qd'], d='Média'),
    '57': dict(m=LIT, c='Poesia contemporânea', r='A', d='Fácil', quote=[dict(r=(1649, 1655), src=(1656, 1657))]),
    '58': dict(m=HIS, c='Grécia Antiga', r='D', d='Fácil', quote=[dict(r=(1679, 1689), src=(1690, 1691), prose=True)]),
    '59': dict(m=HIS, c='Feudalismo', r='A', d='Fácil'),
    '60': dict(m=HIS, c='América colonial', r='C', d='Fácil'),
    '61': dict(m=HIS, c='Século XX', r='D', d='Fácil', ins=[(1755, IM('q61.webp', cap=(1755, 1760)))]),
    '62': dict(m=HIS, c='Brasil Colônia', r='A', d='Fácil', ins=[(1779, IM('q62.webp', cap=(1779, 1782)))],
               quote=[dict(r=(1783, 1791), src=(1792, 1793), prose=True)]),
    '63': dict(m=HIS, c='Brasil Império', r='D', d='Média', ins=[(1817, IM('q63.webp', cap=(1817, 1817)))],
               quote=[dict(r=(1818, 1826), src=(1827, 1829), prose=True)]),
    '64': dict(m=HIS, c='Ditadura militar', r='B', d='Fácil', quote=[dict(r=(1852, 1856), src=(1857, 1859), prose=True)]),
    '65': dict(m=GEO, c='Hidrografia', r='D', d='Média', drop=[(1892, 1895)], ins=[(1892, IM('q65.webp', cap=(1896, 1898)))]),
    '66': dict(m=GEO, c='Geopolítica', r='C', d='Média',
               quote=[dict(pars=[(1913, 1915), (1916, 1919), (1920, 1925)], src=(1926, 1927))]),
    '67': dict(m=GEO, c='Questões ambientais', r='B', d='Média',
               quote=[dict(pars=[(1948, 1953), (1954, 1954), (1955, 1960)], src=(1961, 1963))]),
    '68': dict(m=GEO, c='Região Nordeste', r='D', d='Difícil', drop=[(1999, 2008)],
               ins=[(1999, H('<table><tr><th></th><th>Área</th><th>Atividade</th></tr>'
                             '<tr><td>1</td><td>Porto de Suape</td><td>Complexo de escoamento de minérios</td></tr>'
                             '<tr><td>2</td><td>Juazeiro-Petrolina</td><td>Polo de agricultura irrigada</td></tr>'
                             '<tr><td>3</td><td>Recôncavo Baiano</td><td>Polo agroindustrial cacaueiro</td></tr>'
                             '<tr><td>4</td><td>Região Metropolitana de Fortaleza</td><td>Polo têxtil e de confecções</td></tr>'
                             '<tr><td>5</td><td>Matopiba</td><td>Agricultura de grãos</td></tr></table>'))]),
    '69': dict(m=GEO, c='Geografia regional (Ásia)', r='A', d='Média', ins=[(2018, IM('q69.webp', cap=(2018, 2019)))]),
    '70': dict(m=GEO, c='Geografia urbana', r='C', d='Fácil', quote=[dict(r=(2040, 2049), src=(2050, 2052), prose=True)]),
}
