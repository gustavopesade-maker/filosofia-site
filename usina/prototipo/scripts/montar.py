"""Monta uma tela do prototipo: python3 -I montar.py <pasta_usina> <Nome> <titulo> <link_ativo> <altura>"""
import re, sys, os
base, nome, titulo, ativo, altura = sys.argv[1:6]
src = os.path.join(base, 'src')
ler = lambda p: open(os.path.join(src, p), encoding='utf-8').read()
css = ler('base.css')
aside = ler('aside.html').replace('class="nav on"', 'class="nav"')
aside = re.sub(r'<a class="(nav[^"]*)" href="' + re.escape(ativo) + '">', lambda k: f'<a class="{k.group(1)} on" aria-current="page" href="{ativo}">', aside)
header = ler('header.html')
corpo = ler(f'telas/{nome}.html')
extra = ''
if '<!--REDES-->' in corpo:
    abas = ler('redes_tabs.html')
    for n in ('EmAlta', 'RaioX', 'MeuCanal'):
        abas = abas.replace(f'class="tab@@{n}"', 'class="tab on" aria-current="page"' if n == nome else 'class="tab"')
    corpo = corpo.replace('<!--REDES-->', abas.rstrip('\n'))
pt = re.search(r'<!--PRODTOP:(\w+)-->', corpo)
if pt:
    top = ler('prod_top.html')
    for n in ('Pauta', 'Roteiro', 'Voz', 'Visual', 'Som', 'Montagem', 'Pente'):
        top = top.replace(f'class="st@@{n}"', 'class="st on" aria-current="step"' if n == pt.group(1) else 'class="st"')
    corpo = corpo.replace(pt.group(0), top.rstrip('\n'))
full = '<!--FULL-->' in corpo
m = re.match(r'\s*<style>(.*?)</style>\n?', corpo, re.S)
if m:
    extra, corpo = m.group(1), corpo[m.end():]
if full:
    miolo = f'''<div class="app full">
{corpo.replace('<!--FULL-->', '').strip()}
</div>'''
else:
    miolo = f'''<div class="app">
{aside}
  <main class="main">
{header}
    <div class="content">
{corpo.rstrip()}
    </div>
    <div class="foot">Protótipo de layout · dados de exemplo</div>
  </main>
</div>'''
html = f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Usina · {titulo}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Space+Grotesk:wght@500;600;700&amp;display=swap" rel="stylesheet">
<style>
{css}{extra}</style>
</helmet>
{miolo}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":{altura}}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>
</body>
</html>
'''
open(os.path.join(base, 'project', f'{nome}.dc.html'), 'w', encoding='utf-8').write(html)
print('ok', nome)
