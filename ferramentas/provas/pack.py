# pack.py out_dir exam.json [exam.json ...]
# Joins the exam JSONs into one script (window.ZBank) the site loads with a plain <script>,
# so it also works opened from disk. Text ids get the exam id as prefix.
import sys, json, os, shutil
out = sys.argv[1]
bank = {'provas': [], 'textos': {}, 'questoes': []}
for path in sys.argv[2:]:
    d = json.load(open(path, encoding='utf-8'))
    ex = d['prova']; eid = ex['id']
    langs = sorted({q['lingua'] for q in d['questoes'] if q.get('lingua')})
    # a caderno is taken in one foreign language: count the first one only
    ex = dict(ex, total=len([q for q in d['questoes'] if q.get('lingua') in (None, 'es' if 'es' in langs else (langs or [None])[0])]), linguas=langs)
    if 'pdf' not in ex and os.path.exists(os.path.join(out, 'pdf', eid + '.pdf')):
        ex['pdf'] = f'provas/pdf/{eid}.pdf'
    bank['provas'].append(ex)
    for tid, t in d['textos'].items():
        bank['textos'][f'{eid}/{tid}'] = dict(t, id=f'{eid}/{tid}')
    for q in d['questoes']:
        q = dict(q, prova=eid, vest=ex['vestibular'], ano=ex['ano'], texto=[f'{eid}/{t}' for t in q['texto']])
        bank['questoes'].append(q)
    shutil.copy(path, os.path.join(out, eid + '.json'))
bank['provas'].sort(key=lambda e: (-e['ano'], e['vestibular'], e['id']))
js = ('/* Zênite — banco de questões. Gerado por tools/pack.py a partir dos JSON desta pasta. */\n'
      'window.ZBank = ' + json.dumps(bank, ensure_ascii=False, separators=(',', ':')) + ';\n')
open(os.path.join(out, 'banco.js'), 'w', encoding='utf-8').write(js)
print(len(bank['questoes']), 'questões,', len(bank['textos']), 'textos,', len(js) // 1024, 'KB')
