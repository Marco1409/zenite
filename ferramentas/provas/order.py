# order.py exam.pdf out.txt : text in reading order (full-width bands, then left column, then right column)
import sys, re, subprocess, html
from xml.etree import ElementTree as ET
pdf, out = sys.argv[1], sys.argv[2]
x = subprocess.run(['pdftotext', '-bbox-layout', pdf, '-'], capture_output=True, text=True).stdout
x = re.sub(r'<!DOCTYPE[^>]*>', '', x)
x = re.sub(r'<html[^>]*>', '<html>', x)
root = ET.fromstring(x)
ns = ''
res = []
for pi, page in enumerate(root.iter('page'), 1):
    W = float(page.get('width'))
    mid = W / 2
    blocks = []
    for b in page.iter('block'):
        x0, y0, x1, y1 = (float(b.get(k)) for k in ('xMin', 'yMin', 'xMax', 'yMax'))
        lines = []
        for ln in b.iter('line'):
            ws = [w.text or '' for w in ln.iter('word')]
            lines.append((float(ln.get('yMin')), float(ln.get('xMin')), ' '.join(ws)))
        blocks.append(dict(x0=x0, y0=y0, x1=x1, y1=y1, lines=lines))
    # header/footer
    blocks = [b for b in blocks if not (b['y0'] > 0.93 * float(page.get('height')) or b['y1'] < 0.035 * float(page.get('height')))]
    def kind(b):
        if b['x0'] < mid - 10 and b['x1'] > mid + 10: return 'F'
        return 'L' if b['x1'] <= mid + 10 else 'R'
    for b in blocks: b['k'] = kind(b)
    full = sorted([b for b in blocks if b['k'] == 'F'], key=lambda b: b['y0'])
    cuts = [-1] + [b['y0'] for b in full] + [1e9]
    out_lines = []
    fi = 0
    for i in range(len(cuts) - 1):
        lo, hi = cuts[i], cuts[i + 1]
        if i > 0:
            fb = full[i - 1]
            out_lines += [l[2] for l in sorted(fb['lines'])]
        for side in 'LR':
            seg = [b for b in blocks if b['k'] == side and lo <= b['y0'] < hi]
            ls = sorted([l for b in seg for l in b['lines']], key=lambda l: (round(l[0]), l[1]))
            # merge a line-number with the text on the same row
            merged = []
            for l in ls:
                if merged and abs(merged[-1][0] - l[0]) < 2.5:
                    merged[-1] = (merged[-1][0], merged[-1][1], merged[-1][2] + ' ' + l[2])
                else:
                    merged.append(l)
            out_lines += [m[2] for m in merged]
    res.append(f'@@PAGE {pi}')
    res += out_lines
open(out, 'w', encoding='utf-8').write('\n'.join(res) + '\n')
print(out, len(res))
