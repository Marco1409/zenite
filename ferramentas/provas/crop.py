# crop.py pdf page x y w h out.webp   (coords measured on the 110 dpi render)
import sys, subprocess
from PIL import Image
pdf, page, x, y, w, h, out = sys.argv[1], int(sys.argv[2]), *map(float, sys.argv[3:7]), sys.argv[7]
k = 220 / 110
tmp = '/tmp/claude-0/s/569457317767/scratchpad/_crop'
subprocess.run(['pdftoppm', '-r', '220', '-f', str(page), '-l', str(page), '-x', str(int(x*k)), '-y', str(int(y*k)), '-W', str(int(w*k)), '-H', str(int(h*k)), '-png', '-singlefile', pdf, tmp], check=True)
im = Image.open(tmp + '.png').convert('RGB')
im.save(out, 'WEBP', quality=82)
print(out, im.size)
