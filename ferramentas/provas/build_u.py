# build_u.py spec.py out.json
# Builder for UFRGS cadernos: questions "01." ... with alternatives "(A)" ... "(E)".
# The reading-order text comes from tools/order.py; the spec fixes what the PDF text loses
# (formulas, tables, italics split by kerning, figures).
import sys, re, json, runpy

spec = runpy.run_path(sys.argv[1])
EX, TX, QS = spec['EXAM'], spec.get('TEXTS', {}), spec['Q']
PULAR = set(spec.get('PULAR', ()))  # números que ficam fora do banco (ex.: língua estrangeira retirada)
SUBS = spec.get('SUBS', {})
lines = [''] + open(EX['src'], encoding='utf-8').read().split('\n')
N = len(lines)
used = [False] * N

SECTIONS = {'MATEMÁTICA', 'FÍSICA', 'QUÍMICA', 'BIOLOGIA', 'HISTÓRIA', 'LÍNGUA PORTUGUESA', 'ALEMÃO',
            'LITERATURA EM LÍNGUA PORTUGUESA', 'GEOGRAFIA', 'REDAÇÃO'}
FOOT = re.compile(r'^\s*$|^UFRGS – VESTIBULAR|^\d{1,2}\s*$|^@@PAGE')

def rng(a, b):
    return range(a, b + 1)

def take(a, b):
    out = []
    for i in rng(a, b):
        used[i] = True
        s = lines[i].strip()
        if FOOT.match(s):
            continue
        out.append(s)
    return out

ENCL = ('se', 'lo', 'la', 'los', 'las', 'lhe', 'lhes', 'me', 'te', 'nos', 'vos', 'o', 'a', 'os', 'as')
def join(ls):
    t = ''
    for s in ls:
        s = s.strip()
        if not s:
            continue
        if t.endswith('-') and s[:1].islower() and not t.endswith(' -'):
            first = re.match(r'[^\s,.;:!?)]*', s).group(0)
            keep = '/' in t.split(' ')[-1] or first in ENCL
            t = (t if keep else t[:-1]) + s
        elif t:
            t += ' ' + s
        else:
            t = s
    return re.sub(r'\s+', ' ', t).strip()

def fix(t):
    for a, b in SUBS.items():
        t = t.replace(a, b)
    while re.search(r'(https?://\S+[/=-]) (\S)', t):
        t = re.sub(r'(https?://\S+[/=-]) (\S)', r'\1\2', t)
    t = re.sub(r'(?<=[^\s(]) ([.,;:?!])(?=\s|$|<)', r'\1', t)
    t = re.sub(r'(?<=[^\s(]) \)', ')', t)
    t = re.sub(r'\( (?=[^\s)])', '(', t)
    return t

def numbered(a, b):
    """Text whose lines carry 'NN.' markers before or after them (UFRGS 2nd day)."""
    got, pend = {}, []
    for i in rng(a, b):
        used[i] = True
        s = lines[i].strip()
        if not s or FOOT.match(s) and not re.match(r'^\d\d\.$', s):
            continue
        m = re.match(r'^(\d\d)\.\s+(.*)$', s) or re.match(r'^(.*?)\s+(\d\d)\.$', s)
        if re.match(r'^\d\d\.$', s):
            got[int(s[:2])] = pend.pop(0) if pend else ''
            continue
        if m:
            if m.re.pattern.startswith('^(\\d'):
                n, x = int(m.group(1)), m.group(2)
            else:
                x, n = m.group(1), int(m.group(2))
            got[n] = x
        else:
            pend.append(s)
    if pend:
        print('  ! unnumbered text lines', pend)
    return [fix(got[k]) for k in sorted(got)]

# ── texts ──
texts = {}
for tid, t in TX.items():
    d = {'id': tid}
    for k in ('label', 'title', 'author', 'intro', 'img', 'lang', 'nota'):
        if k in t:
            d[k] = t[k]
    if 'num' in t:
        body = numbered(*t['num'])
        d['numbered'] = True
    elif 'pars' in t:
        body = [fix(join(take(*r))) for r in t['pars']]
        d['numbered'] = False
    elif isinstance(t.get('verse'), list):
        body = []
        for r in t['verse']:
            if body:
                body.append('')
            body += [fix(x) for x in take(*r)]
        d['numbered'] = False
        d['verse'] = True
    elif 'lines' in t:
        body = t['lines']
        d['numbered'] = t.get('numbered', False)
        d['verse'] = t.get('verse', False)
    for a_, b_ in t.get('sub', {}).items():
        body = [x.replace(a_, b_) for x in body]
    d['lines'] = body
    if 'src' in t:
        d['src'] = fix(join(take(*t['src']))) if isinstance(t['src'], tuple) else t['src']
    for r in t.get('drop', []):
        take(*r)
    texts[tid] = d

for r in spec.get('DROP', []):
    take(*r)

# blocks pulled out of the flow (quotes, captions) are inserted where they started
inner = {}
for key, q in QS.items():
    for qb in q.get('quote', []):
        a = qb['r'][0]
        blk = {'t': 'q', 'l': [fix(join(take(*r))) for r in qb.get('pars', [qb['r']])]}
        if qb.get('verse'):
            blk['l'] = [fix(x) for x in take(*qb['r'])]
        if 'src' in qb:
            blk['src'] = fix(join(take(*qb['src'])))
        if 'title' in qb:
            blk['title'] = qb['title']
        inner.setdefault(a, []).append(blk)
    for d in q.get('drop', []):
        take(*d)
    for at, blk in q.get('ins', []):
        blk = dict(blk)
        if isinstance(blk.get('cap'), tuple):
            blk['cap'] = fix(join(take(*blk['cap'])))
        inner.setdefault(at, []).append(blk)

ITEM = re.compile(r'^(\(\s*\)|\(\d\)|[IVX]+\s*[-–.]\s?|\d\s-\s|- )')
CLOSE = re.compile(r'^(Quais|Qual|A sequência|Assinale|Considere|Com base|Considerando|Associe|Sobre |Baseado|Welche|Betrachten|'
                   r'Observe|Ao ressoar|Simultaneamente|Desprezando|Para que|Sendo a|Uma carga|A bobina|É correto|O campo|'
                   r'Mit |In Münster|In den|Den Satz|Com relação|A partir|Leia|Pra quem)')
ALT = re.compile(r'^\(([A-E])\)\s*(.*)$')
QST = re.compile(r'^(?:\S{1,3}\s+){0,2}(\d\d)\.\s+(.*)$')

qs, cur = [], None
def flush(c):
    if c['buf']:
        out, para = [], []
        for s in c['buf']:
            if para and (ITEM.match(s) or CLOSE.match(s)):
                out.append(join(para)); para = []
            para.append(s)
        if para:
            out.append(join(para))
        c['blocks'].append({'t': 'p', 'x': fix('\n'.join(out))})
        c['buf'] = []

def close():
    global cur
    if cur:
        flush(cur)
        qs.append(cur)
    cur = None

expect = 1
for i in range(1, N):
    if i in inner and cur is not None:
        flush(cur)
        cur['blocks'].extend(inner[i])
    if used[i]:
        continue
    s = lines[i].strip()
    if s in SECTIONS:
        close(); continue
    if FOOT.match(s):
        continue
    m = QST.match(s)
    if m and int(m.group(1)) == expect:
        close()
        cur = {'n': expect, 'blocks': [], 'buf': [m.group(2)], 'alts': {}, 'last': None}
        expect += 1
        continue
    if cur is None:
        continue
    a = ALT.match(s)
    if a and ((cur['last'] is None and a.group(1) == 'A') or (cur['last'] and ord(a.group(1)) == ord(cur['last']) + 1)):
        if cur['last'] is None:
            flush(cur)
        cur['last'] = a.group(1); cur['alts'][a.group(1)] = [a.group(2)]; continue
    if cur['last']:
        cur['alts'][cur['last']].append(s)
    else:
        cur['buf'].append(s)
close()

out_q, problems = [], []
for q in qs:
    n = q['n']
    if n in PULAR:
        continue  # fora do banco de propósito (ver EXAM['pendente'])
    sp = QS.get(n)
    if sp is None:
        problems.append(f'no spec for {n}'); continue
    alts = [fix(join(q['alts'].get(k, []))) for k in 'ABCDE']
    if 'a' in sp:
        alts = sp['a']
    blocks = q['blocks']
    if 'e' in sp:
        blocks = [{'t': 'p', 'x': b} if isinstance(b, str) else b for b in sp['e']]
    for at, img in sp.get('img', []):
        blocks.insert(len(blocks) if at == -1 else at, {'t': 'img', 'src': EX['imgdir'] + img})
    for at, h in sp.get('html', []):
        blocks.insert(len(blocks) if at == -1 else at, {'t': 'html', 'x': h})
    for k, v in sp.get('sub', {}).items():
        hit = False
        for b in blocks:
            if b['t'] == 'p' and k in b['x']:
                b['x'] = b['x'].replace(k, v); hit = True
            if b['t'] == 'q' and any(k in x for x in b['l']):
                b['l'] = [x.replace(k, v) for x in b['l']]; hit = True
        if not hit:
            problems.append(f'{n}: sub not found {k!r}')
    for k, v in sp.get('asub', {}).items():
        if not any(k in x for x in alts):
            problems.append(f'{n}: asub not found {k!r}')
        alts = [x.replace(k, v) for x in alts]
    if sp.get('chem'):
        def ch(x):
            x = re.sub(r'(?<=[A-Za-z\)])\s(\d{1,2})(?=[\s(A-Z+\-–)]|$|[,.;])', r'<sub>\1</sub>', x)
            return re.sub(r'</sub>\s(?=[A-Z(])', '</sub>', x)
        blocks = [dict(b, x=ch(b['x'])) if b['t'] == 'p' else b for b in blocks]
        alts = [ch(x) for x in alts]
    if not all(alts) or len(alts) != 5:
        problems.append(f'missing alternative in {n}')
    d = {
        'id': f"{EX['id']}-{n}", 'n': n, 'materia': sp['m'], 'conteudo': sp['c'],
        'texto': sp.get('t', []), 'enunciado': blocks, 'alternativas': alts,
        'resposta': None if sp['r'] == 'ANULADA' else 'ABCDE'.index(sp['r']), 'dif': sp.get('d', 'Média'),
    }
    if sp['r'] == 'ANULADA':
        d['anulada'] = True
    if sp.get('lang'):
        d['lingua'] = sp['lang']
    out_q.append(d)

seen = {q['n'] for q in qs}
for k in QS:
    if k not in seen:
        problems.append(f'spec key never parsed: {k}')

# textos usados só por questões puladas também ficam fora
if PULAR:
    usados = {t for q in out_q for t in q['texto']}
    texts = {k: v for k, v in texts.items() if k in usados}
exam = {k: v for k, v in EX.items() if k not in ('src', 'imgdir')}
exam['gabarito'] = EX.get('gabarito', 'zenite')
json.dump({'prova': exam, 'textos': texts, 'questoes': out_q}, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(out_q), 'questions,', len(texts), 'texts')
for p in problems:
    print('  !', p)
