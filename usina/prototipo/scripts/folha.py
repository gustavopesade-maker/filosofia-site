# python3 scripts/folha.py saida.png alt img1 [img2 ...] : corta cada print em fatias de <alt> px e põe lado a lado
import sys
from PIL import Image
out, alt, imgs = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
fatias = []
for f in imgs:
    im = Image.open(f)
    for y in range(0, im.height, alt):
        fatias.append(im.crop((0, y, im.width, min(y + alt, im.height))))
W = sum(f.width + 8 for f in fatias)
folha = Image.new('RGB', (W, alt), (60, 60, 60))
x = 0
for f in fatias:
    folha.paste(f, (x, 0)); x += f.width + 8
folha.save(out); print(out, folha.size)
