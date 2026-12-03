"""python3 -I altura.py <canvas.json> Nome=altura ..."""
import json, sys
p = sys.argv[1]
c = json.load(open(p, encoding='utf-8'))
for a in sys.argv[2:]:
    n, h = a.split('=')
    c['boards'][f'{n}.dc.html']['h'] = int(h)
json.dump(c, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print({k: v['h'] for k, v in c['boards'].items()})
# reorganiza as linhas: cada linha começa abaixo da mais alta da linha anterior
linhas = [c['order'][0:4], c['order'][4:8], c['order'][8:]]
y = 0
for i, linha in enumerate(linhas):
    for j, n in enumerate(linha):
        c['boards'][n]['x'] = j * 1520
        c['boards'][n]['y'] = y
    c['notes'][f'row{i+1}']['y'] = y - 300
    y += max(c['boards'][n]['h'] for n in linha) + 420
json.dump(c, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print({k: (v['x'], v['y'], v['h']) for k, v in c['boards'].items()})
