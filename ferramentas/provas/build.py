# build.py spec.py out.json
# Turns the reading-order text of an exam (tools/order.py) plus a hand-written spec
# into the question-bank JSON used by the site.
import sys, re, json, runpy

spec = runpy.run_path(sys.argv[1])
EX, TX, QS = spec['EXAM'], spec['TEXTS'], spec['Q']
lines = [''] + open(EX['src'], encoding='utf-8').read().split('\n')   # 1-based
N = len(lines)
used = [False] * N

FOOT = re.compile(r'^\s*$|^PUCRS\s*$|^Concurso Vestibular\s*$|^\d{1,2}\s*$|^www\.pucrs\.br|^@@PAGE|^_{5,}\s*$|'
                  r'^(LÍNGUA PORTUGUESA|MATEMÁTICA|FÍSICA, QUÍMICA E BIOLOGIA|LITERATURA, HISTÓRIA E|GEOGRAFIA|'
                  r'INSTRUÇÃO GERAL: Para cada questão, escolher|apenas uma alternativa de resposta\.)\s*$')

def rng(rs):
    out = []
    for a, b in rs:
        out += list(range(a, b + 1))
    return out

def take(rs, numbered=False):
    """Return the text lines of the ranges and mark them as used."""
    out = []
    for i in rng(rs):
        used[i] = True
        s = lines[i].strip()
        if FOOT.match(s):
            continue
        if numbered:
            m = re.match(r'^(\d\d)\s+(.*)$', s)
            s = m.group(2) if m else s
        out.append(s)
    return out

def join(ls):
    """Join wrapped lines into one paragraph, healing hyphenated breaks."""
    t = ''
    for s in ls:
        s = s.strip()
        if not s:
            continue
        if t.endswith('-') and s[:1].islower() and not t.endswith(' -'):
            first = re.match(r'[^\s,.;:!?)]*', s).group(0)
            keep = '/' in t.split(' ')[-1] or first in ('se', 'lo', 'la', 'los', 'las', 'lhe', 'lhes', 'me', 'te', 'nos', 'vos', 'o', 'a', 'os', 'as')
            t = (t if keep else t[:-1]) + s
        elif t:
            t += ' ' + s
        else:
            t = s
    return re.sub(r'\s+', ' ', t).strip()

def fix(t):
    for a, b in (('/Acesso em', '/. Acesso em'), ('/(adapted)', '/ (adapted)'), ('pasanporque', 'pasan-porque'), ('gauchofeito', 'gaucho-feito'), ('festivalinternacional', 'festival-internacional')):
        t = t.replace(a, b)
    t = t.replace('Ɩ', '·')
    while re.search(r'(https?://\S+[/=-]) (\S)', t):
        t = re.sub(r'(https?://\S+[/=-]) (\S)', r'\1\2', t)
    t = t.replace('IAdo', 'IA do')
    # "Apaisagem", "Aordem": pdftotext glues a capital article to the next word
    t = re.sub(r'\b([AO])(paisagem|ordem|apresentação|presença|geração|redução|diminuição|litosfera|projeção|crosta)\b', r'\1 \2', t)
    t = re.sub(r'\bdas(Américas)', r'das \1', t)
    t = re.sub(r'\bda(América)', r'da \1', t)
    t = re.sub(r'\.(A|Ao|Até) ', r'. \1 ', t)
    t = re.sub(r'\((\d{4})- (\d{4})\)', r'(\1-\2)', t)
    t = t.replace('pós- ', 'pós-')
    for a, b in (('/(adapted)', '/ (adapted)'), ('Ti-pos-de-leitos', 'Tipos-de-leitos'), ('cravosnasceu', 'cravos-nasceu')):
        t = t.replace(a, b)
    t = re.sub(r'\b(\d+) (st|nd|rd|th)\b', r'\1\2', t)
    return t

# ── texts ──
texts = {}
for tid, t in TX.items():
    d = {'id': tid}
    for k in ('label', 'title', 'author', 'intro', 'img', 'lang', 'nota'):
        if k in t:
            d[k] = t[k]
    if 'title_r' in t:
        d['title'] = join(take([t['title_r']]))
    if 'author_r' in t:
        d['author'] = fix(join(take([t['author_r']])))
    if 'body' in t or 'pars' in t:
        if 'pars' in t:
            body = [fix(join(take([r]))) for r in t['pars']]
            t['numbered'] = False
        else:
            body = take(t['body'], numbered=t.get('numbered', True))
        for a_, b_ in t.get('sub', {}).items():
            body = [x.replace(a_, b_) for x in body]
        d['lines'] = body
        d['numbered'] = t.get('numbered', True)
        if t.get('heads'):
            d['heads'] = t['heads']          # line numbers that are subheadings
    if 'src' in t:
        d['src'] = fix(join(take([t['src']])))
    for r in t.get('drop', []):
        take([r])
    texts[tid] = d

for r in spec.get('DROP', []):
    take([r])

# ── question-internal blocks (quotes, images) are pulled out before parsing ──
inner = {}    # first line -> block
for key, q in QS.items():
    for qb in q.get('quote', []):
        if 'pars' in qb:
            a = qb['pars'][0][0]
            blk = {'t': 'q', 'l': [fix(join(take([r]))) for r in qb['pars']]}
        else:
            a, b = qb['r']
            blk = {'t': 'q', 'l': take([(a, b)], numbered=False)}
        if 'src' in qb:
            blk['src'] = fix(join(take([qb['src']])))
        if qb.get('prose'):
            blk['l'] = [fix(join(blk['l']))]
        if 'title' in qb:
            blk['title'] = qb['title']
        inner[a] = inner.get(a, []) + [blk] if isinstance(inner.get(a, []), list) else [inner[a], blk]
    for d in q.get('drop', []):
        take([d])
    for at, blk in q.get('ins', []):
        blk = dict(blk)
        if 'cap' in blk:
            blk['cap'] = fix(join(take([blk['cap']])))
        inner.setdefault(at, [])
        inner[at] = inner[at] + [blk] if isinstance(inner[at], list) else [inner[at], blk]

# ── parse questions in reading order ──
ITEM = re.compile(r'^(\(\s*\)|[IVX]+\.\s|\d\.\s|[a-e]\)\s)')
CLOSE = re.compile(r'^(La secuencia|Está|Están|Estão|A ordem|O correto|The correct|The top|The item|Considerando a adequação|'
                   r'Choose|Which one|Mark the|Now consider|Assinale|Com base|Considere|Sobre |Levando|What alternative|Mark true|Dados?:|Dado:|'
                   r'Considerando|Associe|Para o|Se a|Esse|É correto|Tais|A ordem|Com base nessas)')
ALT = re.compile(r'^([A-D])\)\s?(.*)$')
qs, cur, sec = [], None, None

def flush_par(c):
    if c['buf']:
        c['blocks'].append({'t': 'p', 'x': fix(join_items(c['buf']))})
        c['buf'] = []

def join_items(buf):
    out, para = [], []
    for s in buf:
        if para and (ITEM.match(s) or CLOSE.match(s)):
            out.append(join(para)); para = []
        para.append(s)
    if para:
        out.append(join(para))
    return '\n'.join(out)

def close():
    global cur
    if cur:
        flush_par(cur)
        qs.append(cur)
    cur = None

i = 0
while i < N - 1:
    i += 1
    if i in inner and cur is not None:
        flush_par(cur)
        cur['blocks'].extend(inner[i] if isinstance(inner[i], list) else [inner[i]])
    if used[i]:
        continue
    s = lines[i].strip()
    if s == 'LÍNGUA ESPANHOLA': close(); sec = 'es'; continue
    if s == 'LÍNGUA INGLESA': close(); sec = 'en'; continue
    if s == 'MATEMÁTICA': close(); sec = None; continue
    if FOOT.match(s):
        if re.match(r'^_{5,}', s): close()
        continue
    m = re.match(r'^Questão (\d+)$', s)
    if m:
        close()
        n = int(m.group(1))
        cur = {'key': f'{sec}{n}' if sec and n <= 10 else str(n), 'n': n, 'blocks': [], 'buf': [], 'alts': {}, 'last': None, 'start': i}
        continue
    if cur is None or s.startswith('INSTRUÇÃO'):
        close(); continue
    a = ALT.match(s)
    if a and (a.group(1) == 'A' or cur['last']) and (cur['last'] is None or ord(a.group(1)) == ord(cur['last']) + 1):
        if cur['last'] is None:
            flush_par(cur)
        cur['last'] = a.group(1); cur['alts'][a.group(1)] = [a.group(2)]; continue
    if cur['last']:
        cur['alts'][cur['last']].append(s)
    else:
        cur['buf'].append(s)
close()

# ── merge with the spec ──
out_q, problems = [], []
seen = set()
for q in qs:
    key = q['key']
    if key in seen:
        problems.append(f'duplicate {key}')
    seen.add(key)
    sp = QS.get(key)
    if sp is None:
        problems.append(f'no spec for {key}'); continue
    alts = [fix(join(q['alts'].get(k, []))) for k in 'ABCD']
    if 'a' in sp:
        alts = sp['a']
    blocks = q['blocks']
    if 'e' in sp:
        blocks = sp['e']
    for at, img in sp.get('img', []):
        pos = len(blocks) if at == -1 else at
        blocks.insert(pos, {'t': 'img', 'src': img})
    for at, h in sp.get('html', []):
        blocks.insert(len(blocks) if at == -1 else at, {'t': 'html', 'x': h})
    for k, v in sp.get('sub', {}).items():      # small text fixes inside paragraphs and quotes
        for b in blocks:
            if b['t'] == 'p':
                b['x'] = b['x'].replace(k, v)
            if b['t'] == 'q':
                b['l'] = [x.replace(k, v) for x in b['l']]
    for k, v in sp.get('asub', {}).items():
        alts = [x.replace(k, v) for x in alts]
    def tidy(x):
        x = re.sub(r'(?<=[^\s(]) ([.,;])(?=\s|$)', r'\1', x)
        return re.sub(r'(?<=[^\s(]) \)', ')', x)
    alts = [tidy(x) for x in alts]
    for b in blocks:
        if b['t'] == 'p':
            b['x'] = tidy(b['x'])
    if not all(alts):
        problems.append(f'missing alternative in {key}')
    lang = 'es' if key.startswith('es') else 'en' if key.startswith('en') else None
    d = {
        'id': f"{EX['id']}-{key}", 'n': q['n'], 'materia': sp['m'], 'conteudo': sp['c'],
        'texto': sp.get('t', []), 'enunciado': blocks, 'alternativas': alts,
        'resposta': None if sp['r'] == 'ANULADA' else 'ABCDE'.index(sp['r']), 'dif': sp.get('d', 'Média'),
    }
    if sp['r'] == 'ANULADA':
        d['anulada'] = True
    if lang:
        d['lingua'] = lang
    out_q.append(d)

for key in QS:
    if key not in seen:
        problems.append(f'spec key never parsed: {key}')

exam = {k: v for k, v in EX.items() if k != 'src'}
exam['gabarito'] = EX.get('gabarito', 'zenite')
json.dump({'prova': exam, 'textos': texts, 'questoes': out_q}, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(out_q), 'questions,', len(texts), 'texts')
for p in problems:
    print('  !', p)
