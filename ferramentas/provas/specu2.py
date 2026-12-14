# UFRGS · Vestibular 2027 · 2º dia (Português, Literatura, Geografia).
# O texto vem do caderno de Alemão. As questões de Alemão (16 a 30) e os textos delas continuam
# descritos aqui (o construtor precisa deles para separar as linhas), mas ficam fora do banco
# a pedido do Marco (PULAR) até a prova de Inglês ser transcrita.
# Line numbers point to ou27d2.txt (tools/order.py output).
import os
D = os.environ.get('PROVAS', 'trabalho') + '/'
EXAM = dict(
    id='ufrgs-2027-d2', src=D + 'ou27d2.txt', imgdir='provas/ufrgs-2027-d2/',
    vestibular='UFRGS', ano=2027, edicao='2º dia', curso='Todos os cursos', data='2026-11-29',
    titulo='UFRGS 2027 · 2º dia', pdf='provas/pdf/ufrgs-2027-2o-dia-alemao.pdf',
    gabarito='zenite',
    pendente=dict(questoes=list(range(16, 31)), motivo='Língua estrangeira: a prova de Alemão foi retirada a pedido do Marco; a de Inglês ainda não foi transcrita'),
)
PULAR = range(16, 31)
PT = 'Português'; DE = 'Alemão'; LIT = 'Literatura'; GEO = 'Geografia'

def H(x): return {'t': 'html', 'x': x}
def IM(f, cap=None):
    b = {'t': 'img', 'src': 'provas/ufrgs-2027-d2/' + f}
    if cap is not None: b['cap'] = cap
    return b
def E(x): return f'<em>{x}</em>'

TEXTS = {
    'pt-t1': dict(label='Texto 1', title='Todos nós adorávamos caubóis', num=(50, 127), src=(128, 129)),
    'pt-t2': dict(label='Texto 2', title='Na ponta da língua', num=(250, 353), src=(354, 356),
                  sub={'a migração de bodas da posição acompanhar': 'acompanhar a migração de bodas da posição',
                       'fazer as pazes. Mas é muito mais do expressão': 'expressão fazer as pazes. Mas é muito mais do'}),
    'de-t1': dict(label='Text 1', lang='de', title='Geselliges Essen', num=(489, 526), src=(527, 531)),
    'de-t2': dict(label='Text 2', lang='de', title='„Ich glaube, wir brauchen wieder eine Anwesenheitspflicht“', num=(626, 679), src=(680, 683)),
    'epilogos': dict(label='Excerto 1', title='Epílogos', author='Gregório de Matos e Guerra',
                     verse=[(752, 754), (755, 758), (759, 761), (762, 765), (780, 780), (781, 783), (784, 787), (788, 790), (791, 794)],
                     drop=[(750, 751), (779, 779)]),
    'brasil': dict(label='Excerto 2', title='Brasil', author='Cazuza, Jorge Israel e Nilo Romero',
                   verse=[(766, 773), (774, 777), (796, 799), (800, 807)], drop=[(795, 795)]),
    'demonio': dict(label='Excerto', title='O demônio familiar', author='José de Alencar', pars=[(834, 838)], src=(839, 839), drop=[(831, 833)]),
    'sangue': dict(label='Canção', title='Sangue latino', author='Paulinha Mendonça, gravada por Secos & Molhados', verse=[(841, 851)], drop=[(840, 840)]),
    'mariarosa': dict(label='Canção 1', title='Maria Rosa', author='Lupicínio Rodrigues', drop=[(904, 933)], verse=True, lines=[
        'Vocês estão vendo aquela mulher de cabelos brancos', 'Vestindo farrapos calçando tamancos', 'Pedindo nas portas pedaços de pão?',
        'A conheci quando moça era um anjo de formosa', 'Seu nome é Maria Rosa, seu sobrenome: Paixão',
        'Os trapos de sua veste não é só necessidade', 'Cada um para ela representa uma saudade', 'Ou de um vestido de baile, ou de um presente, talvez',
        'Que algum dos seus apaixonados lhe fez', 'Quis certo dia Maria pôr a fantasia de tempos passados', 'Pôr em sua galeria uns novos apaixonados',
        'Esta mulher que outrora a tanta gente encantou', 'Nenhum olhar teve agora, nenhum sorriso encontrou',
        'Então dos velhos vestidos que foram outrora sua predileção', 'Mandou fazer essa capa de recordação',
        'Vocês, marias de agora, amem somente uma vez', 'Pra que mais tarde esta capa não sirva em vocês']),
    'moinho': dict(label='Canção 2', title='O mundo é um moinho', author='Cartola', verse=[(935, 938), (939, 942), (943, 946), (947, 950)], drop=[(934, 934)]),
    'krenak': dict(label='Excerto', title='Ideias para adiar o fim do mundo', author='Ailton Krenak', pars=[(1009, 1027)], src=(1028, 1029), drop=[(1004, 1008)]),
    'ratos': dict(label='Texto 1', title='Os ratos', author='Dyonélio Machado',
                  pars=[(1059, 1059), (1060, 1060), (1061, 1061), (1062, 1069), (1070, 1070), (1071, 1082)], src=(1083, 1084), drop=[(1053, 1058)]),
    'falero': dict(label='Texto 2', title='Mas em que mundo tu vive?', author='José Falero', pars=[(1086, 1092), (1093, 1100)], src=(1101, 1102), drop=[(1085, 1085)]),
    'visao': dict(label='Excerto', title='A visão das plantas', author='Djaimilia Pereira de Almeida', intro='Trecho final do romance.',
                  pars=[(1192, 1196), (1197, 1202)], drop=[(1190, 1191)]),
    'conversa': dict(label='Poema', title='conversa de senhoras', author='Ana Cristina César, A teus pés', verse=[(1232, 1256)], drop=[(1228, 1231)]),
    'quincas': dict(label='Excerto', title='Quincas Borba', author='Machado de Assis', intro='Quincas conta como ocorreu a morte de sua avó.',
                    pars=[(1306, 1313), (1314, 1314), (1315, 1315), (1316, 1316), (1317, 1326)], drop=[(1304, 1305)]),
    'macunaima': dict(label='Excerto', title='Macunaíma', author='Mário de Andrade', pars=[(1340, 1350)], drop=[(1339, 1339)]),
    'rosa': dict(label='Entrevista', title='Guimarães Rosa a Günther Lorenz', pars=[(1370, 1373), (1374, 1374), (1375, 1378)], drop=[(1368, 1369)]),
}

DROP = [(48, 49), (248, 249), (473, 473), (487, 488), (624, 625), (1803, 1904)]

Q = {
    # ── Língua Portuguesa ──
    1: dict(m=PT, c='Interpretação de texto', r='D', t=['pt-t1'], d='Média'),
    2: dict(m=PT, c='Pronomes e pessoa do discurso', r='B', t=['pt-t1'], d='Difícil'),
    3: dict(m=PT, c='Concordância', r='A', t=['pt-t1'], d='Média'),
    4: dict(m=PT, c='Semântica', r='A', t=['pt-t1'], d='Média'),
    5: dict(m=PT, c='Pontuação', r='D', t=['pt-t1'], d='Média'),
    6: dict(m=PT, c='Discurso direto', r='B', t=['pt-t1'], d='Fácil'),
    7: dict(m=PT, c='Coesão referencial', r='C', t=['pt-t1'], d='Fácil'),
    8: dict(m=PT, c='Crase e concordância', r='B', t=['pt-t2'], d='Média'),
    9: dict(m=PT, c='Interpretação de texto', r='C', t=['pt-t2'], d='Média'),
    10: dict(m=PT, c='Interpretação de texto', r='C', t=['pt-t2'], d='Média'),
    11: dict(m=PT, c='Coesão referencial', r='E', t=['pt-t2'], d='Difícil'),
    12: dict(m=PT, c='Figuras de linguagem', r='D', t=['pt-t2'], d='Média'),
    13: dict(m=PT, c='Semântica', r='C', t=['pt-t2'], d='Difícil'),
    14: dict(m=PT, c='Paráfrase', r='C', t=['pt-t2'], d='Difícil'),
    15: dict(m=PT, c='Tipologia textual', r='E', t=['pt-t1', 'pt-t2'], d='Fácil'),
    # ── Alemão ──
    16: dict(m=DE, c='Gramática', r='D', t=['de-t1'], d='Média', lang='de'),
    17: dict(m=DE, c='Interpretação de texto', r='B', t=['de-t1'], d='Média', lang='de'),
    18: dict(m=DE, c='Interpretação de texto', r='C', t=['de-t1'], d='Fácil', lang='de'),
    19: dict(m=DE, c='Vocabulário', r='E', t=['de-t1'], d='Média', lang='de'),
    20: dict(m=DE, c='Vocabulário', r='A', t=['de-t1'], d='Média', lang='de'),
    21: dict(m=DE, c='Tradução', r='E', t=['de-t1'], d='Fácil', lang='de'),
    22: dict(m=DE, c='Gramática', r='D', t=['de-t1'], d='Média', lang='de'),
    23: dict(m=DE, c='Vocabulário', r='A', t=['de-t1'], d='Média', lang='de'),
    24: dict(m=DE, c='Interpretação de texto', r='C', t=['de-t2'], d='Fácil', lang='de'),
    25: dict(m=DE, c='Vocabulário', r='E', t=['de-t2'], d='Média', lang='de'),
    26: dict(m=DE, c='Vocabulário', r='B', t=['de-t2'], d='Fácil', lang='de'),
    27: dict(m=DE, c='Vocabulário', r='B', t=['de-t2'], d='Fácil', lang='de'),
    28: dict(m=DE, c='Gramática', r='D', t=['de-t2'], d='Difícil', lang='de'),
    29: dict(m=DE, c='Tradução', r='A', t=['de-t2'], d='Fácil', lang='de'),
    30: dict(m=DE, c='Vocabulário', r='B', t=['de-t2'], d='Média', lang='de'),
    # ── Literatura ──
    31: dict(m=LIT, c='Barroco e canção', r='A', t=['epilogos', 'brasil'], d='Média'),
    32: dict(m=LIT, c='Romantismo', r='ANULADA', t=['demonio', 'sangue'], d='Difícil'),
    33: dict(m=LIT, c='Canção brasileira', r='A', t=['mariarosa', 'moinho'], d='Média'),
    34: dict(m=LIT, c='Literatura gaúcha', r='C', d='Média'),
    35: dict(m=LIT, c='Literatura indígena', r='E', t=['krenak'], d='Fácil'),
    36: dict(m=LIT, c='Literatura gaúcha', r='E', t=['ratos', 'falero'], d='Média'),
    37: dict(m=LIT, c='Literatura latino-americana', r='D', d='Difícil'),
    38: dict(m=LIT, c='Literatura contemporânea', r='C', d='Média'),
    39: dict(m=LIT, c='Literatura africana', r='C', d='Difícil'),
    40: dict(m=LIT, c='Literatura portuguesa', r='E', t=['visao'], d='Média'),
    41: dict(m=LIT, c='Poesia marginal', r='D', t=['conversa'], d='Difícil'),
    42: dict(m=LIT, c='Literatura estrangeira', r='B', d='Difícil'),
    43: dict(m=LIT, c='Realismo', r='D', t=['quincas'], d='Média'),
    44: dict(m=LIT, c='Modernismo', r='A', t=['macunaima'], d='Difícil'),
    45: dict(m=LIT, c='Guimarães Rosa', r='B', t=['rosa'], d='Fácil'),
    # ── Geografia ──
    46: dict(m=GEO, c='Cartografia', r='B', d='Fácil'),
    47: dict(m=GEO, c='Movimentos da Terra', r='A', d='Difícil',
             ins=[(1440, IM('q47.webp', (1440, 1442)))], quote=[dict(r=(1443, 1446), src=(1447, 1448), verse=True)]),
    48: dict(m=GEO, c='Mineração e meio ambiente', r='B', d='Fácil'),
    49: dict(m=GEO, c='Tectônica de placas', r='D', d='Média'),
    50: dict(m=GEO, c='Biomas', r='A', d='Fácil'),
    51: dict(m=GEO, c='Hidrografia', r='E', d='Média'),
    52: dict(m=GEO, c='Mudanças climáticas', r='C', d='Média',
             e=['Considere o quadro abaixo, sobre alguns indicadores de mudanças nas características dos oceanos.',
                H('<table><tr><th>Indicador</th><th>Informação</th></tr><tr><td>Conteúdo de calor</td><td>16% do aumento, desde 1955, ocorreu após 2018</td></tr>'
                  '<tr><td>Nível do mar</td><td>&lt; 2,0 mm/ano (antes de 2015) → 4,3 mm/ano (2023)</td></tr><tr><td>Gelo marinho</td><td>Redução contínua no Ártico e na Antártica</td></tr>'
                  '<tr><td>Zonas “mortas” (hipóxicas)</td><td>Expansão de 4,5 milhões de km² em 50 anos</td></tr></table>'
                  '<p class="src">Adaptado de: ORGANIZAÇÃO DAS NAÇÕES UNIDAS. <em>Resumen de la Tercera evaluación mundial de los océanos</em>. [Tradução oficial da ONU]. Nova York: ONU, p. 11. Disponível em: https://docs.un.org/es/A/80/489. Acesso em: 16 jul. 2026.</p>'),
                'Os dados do quadro mostram diferentes alterações em algumas características físicas e químicas dos oceanos, associadas às mudanças climáticas.',
                'Assinale a alternativa correta, considerando as informações constantes no quadro e suas consequências ambientais.']),
    53: dict(m=GEO, c='África', r='C', d='Fácil'),
    54: dict(m=GEO, c='Europa', r='A', d='Média', drop=[(1629, 1632)], ins=[(1633, IM('q54.webp'))]),
    55: dict(m=GEO, c='Clima', r='D', d='Média'),
    56: dict(m=GEO, c='Hidrografia do Brasil', r='E', d='Difícil',
             drop=[(1671, 1673)], ins=[(1674, IM('q56.webp', 'Disponível em: https://conhecimentocientifico.r7.com/bacias-hidrograficas/. Acesso em: 16 jul. 2026.'))]),
    57: dict(m=GEO, c='Vegetação', r='B', d='Fácil',
             drop=[(1705, 1707)], ins=[(1708, IM('q57.webp', 'Fonte: HARVEY, Edwin E. <em>Yataí Poñí</em>. 2009. Disponível em: https://www.flickr.com/photos/eeh/3904514398/. Acesso em: 16 jul. 2026.'))]),
    58: dict(m=GEO, c='Regiões do Brasil', r='D', d='Média'),
    59: dict(m=GEO, c='Território brasileiro', r='E', d='Fácil'),
    60: dict(m=GEO, c='Migrações', r='C', d='Fácil', quote=[dict(r=(1788, 1793), src=(1794, 1797))]),
}

SUBS = {
    'narradorapersonagem': 'narradora-personagem', 'deixaraode': 'deixarao-de',
    'acham os (l. 13)': E('achamos') + ' (l. 13)', 'chegarm os (l. 18)': E('chegarmos') + ' (l. 18)',
    'Nossa (l. 01)': E('Nossa') + ' (l. 01)', 'nos (l. 14)': E('nos') + ' (l. 14)', 'nos (l. 15 e 21)': E('nos') + ' (l. 15 e 21)',
    'guarita (l. 05)': E('guarita') + ' (l. 05)', 'hoje (l. 09)': E('hoje') + ' (l. 09)', 'talvez (l. 22)': E('talvez') + ' (l. 22)',
    'invariavelm ente (l. 32)': E('invariavelmente') + ' (l. 32)', 'M as (l. 40)': E('Mas') + ' (l. 40)',
    'ao contrário (l. 13)': E('ao contrário') + ' (l. 13)', 'afinal (l. 16)': E('afinal') + ' (l. 16)', 'Cora (l. 34 e 35)': E('Cora') + ' (l. 34 e 35)',
    'Aquilo (l. 76)': E('Aquilo') + ' (l. 76)', 'Aqui (l. 04)': E('Aqui') + ' (l. 04)', 'na frente deles (l. 03-04)': E('na frente deles') + ' (l. 03-04)',
    'desse fenôm eno (l. 24)': E('desse fenômeno') + ' (l. 24)', 'pluralia tantum (l. 20)': E('pluralia tantum') + ' (l. 20)',
    'disso tudo (l. 36)': E('disso tudo') + ' (l. 36)', 'ele (l. 36)': E('ele') + ' (l. 36)', 'o coletivo dos falantes (l. 33-34)': E('o coletivo dos falantes') + ' (l. 33-34)',
    'Um a delas veio a pé e chegou aqui toda lanhada, esfolada, cansadaça. A outra pegou um Uber, saiu de casa bem m ais tarde e chegou cheirosa e intocada':
        E('Uma delas veio a pé e chegou aqui toda lanhada, esfolada, cansadaça. A outra pegou um Uber, saiu de casa bem mais tarde e chegou cheirosa e intocada'),
    'porque (l. 29)': E('porque') + ' (l. 29)', 'aqui (l. 74)': E('aqui') + ' (l. 74)', 'nós (l. 81)': E('nós') + ' (l. 81)',
    'In einem TikTok-Video w ill eine Frau m it ihren Freundinnen alles teilen, aber die bestellen lieber „w as eigenes“.':
        E('In einem TikTok-Video will eine Frau mit ihren Freundinnen alles teilen, aber die bestellen lieber „was eigenes“.'),
    'm it seinem B esteck (l. 26)': E('mit seinem Besteck') + ' (l. 26)', 'ist es vorbei (l. 27)': E('ist es vorbei') + ' (l. 27)',
    'hingegen (l. 06)': E('hingegen') + ' (l. 06)', 'lebhaft (l. 08)': E('lebhaft') + ' (l. 08)', 'nur (l. 14)': E('nur') + ' (l. 14)', 'absolut (l. 18)': E('absolut') + ' (l. 18)',
    'grundsätzlich (Z. 05)': E('grundsätzlich') + ' (Z. 05)', 'w egbleiben (Z. 23)': E('wegbleiben') + ' (Z. 23)', 'm einen (Z. 51)': E('meinen') + ' (Z. 51)',
    'Bildungsforscher (Z. 27)': E('Bildungsforscher') + ' (Z. 27)', 'zuerst (Z. 32)': E('zuerst') + ' (Z. 32)', 'betroffen (Z. 41)': E('betroffen') + ' (Z. 41)',
    'I n M ünster hat unser Rektorat das Them a nun offiziell ganz oben auf die Agenda gesetzt .': E('In Münster hat unser Rektorat das Thema nun offiziell ganz oben auf die Agenda gesetzt.'),
    'I n den Geistesw issenschaften geht es dagegen m eist um Tex te': E('In den Geisteswissenschaften geht es dagegen meist um Texte'),
    'Lücker?': 'Lücke?',
    'O dem ônio fam iliar': E('O demônio familiar'), 'Ideias para adiar o fim do m undo': E('Ideias para adiar o fim do mundo'),
    'M as em que m undo tu vive?': E('Mas em que mundo tu vive?'), 'Os ratos .': E('Os ratos') + '.',
    'R elatório Anual OBM igra2025': E('Relatório Anual OBMigra2025'), 'R evista': 'Revista',
    'Epílogos ,': E('Epílogos') + ',', 'Brasil ,': E('Brasil') + ',',
    'Bem -vindos': 'Bem-vindos',
}
