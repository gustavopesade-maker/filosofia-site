"""Monta o protótipo inteiro como um app de uma página só.
python3 -I scripts/montar_app.py usina usina-app/index.html
Cada tela vira uma <section> escondida; o menu troca a tela pelo #nome do endereço."""
import re, sys, os, json

base, saida = sys.argv[1:3]
src = os.path.join(base, 'src')
ler = lambda p: open(os.path.join(src, p), encoding='utf-8').read()
here = os.path.dirname(os.path.abspath(__file__))

telas = []
for linha in open(os.path.join(os.path.dirname(here), 'telas.txt'), encoding='utf-8'):
    linha = linha.strip()
    if linha:
        nome, titulo, ativo = linha.split('|')
        telas.append((nome, titulo, ativo))
NOMES = {n for n, _, _ in telas}

# ---------- CSS: escopo por tela ----------
def split_top(s):
    partes, d, cur = [], 0, ''
    for ch in s:
        if ch in '([':
            d += 1
        elif ch in ')]':
            d -= 1
        if ch == ',' and d == 0:
            partes.append(cur); cur = ''
        else:
            cur += ch
    partes.append(cur)
    return [p.strip() for p in partes if p.strip()]

def prefixar(sel, pref):
    if re.match(r'(:root|html|body)\b', sel):
        return pref + sel[len(re.match(r'(:root|html|body)', sel).group(0)):]
    return pref + ' ' + sel

def escopo(css, pref):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    out, i, n = [], 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0:
            break
        cab = css[i:j].strip()
        d, k = 1, j + 1
        while d:
            if css[k] == '{': d += 1
            elif css[k] == '}': d -= 1
            k += 1
        corpo = css[j + 1:k - 1]
        if cab.startswith(('@media', '@supports')):
            out.append(cab + '{' + escopo(corpo, pref) + '}')
        elif cab.startswith('@'):
            out.append(cab + '{' + corpo + '}')
        else:
            out.append(','.join(prefixar(s, pref) for s in split_top(cab)) + '{' + corpo + '}')
        i = k
    return '\n'.join(out)

# ---------- HTML de cada tela ----------
def corpo_da_tela(nome):
    corpo = ler(f'telas/{nome}.html')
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
    css = ''
    m = re.match(r'\s*<style>(.*?)</style>\n?', corpo, re.S)
    if m:
        css, corpo = m.group(1), corpo[m.end():]
    corpo = corpo.replace('<!--FULL-->', '').strip()
    return corpo, css, full

def links(html):
    # Tela.dc.html -> #Tela
    return re.sub(r'href="(\w+)\.dc\.html"', lambda m: f'href="#{m.group(1)}"', html)

def ids_unicos(html, nome):
    """Prefixa id, for, name e referências (#id, url(#id)) para não repetir entre telas."""
    ids = set(re.findall(r'\sid="([^"]+)"', html))
    for i in sorted(ids, key=len, reverse=True):
        novo = f'{nome}--{i}'
        e = re.escape(i)
        html = re.sub(r'(\s(?:id|for|aria-labelledby|aria-describedby|aria-controls))="' + e + '"', r'\1="' + novo + '"', html)
        html = re.sub(r'((?:xlink:)?href)="#' + e + '"', r'\1="#' + novo + '"', html)
        html = html.replace(f'url(#{i})', f'url(#{novo})')
    html = re.sub(r'(<input[^>]*\sname=")([^"]+)"', lambda m: f'{m.group(1)}{nome}--{m.group(2)}"', html)
    html = re.sub(r'data-quando="([^"]+)"', lambda m: 'data-quando="' + ' '.join(f'{nome}--{t}' for t in m.group(1).split()) + '"', html)
    return html

def tabelas(html):
    return re.sub(r'(<table class="tbl[^"]*"[^>]*>.*?</table>)', r'<div class="tblw">\1</div>', html, flags=re.S)

# ---------- moldura do app ----------
aside = links(ler('aside.html').replace(' class="nav on"', ' class="nav"'))
aside = aside.replace('<aside class="side" aria-label="Menu principal">', '<aside class="side" id="menu" aria-label="Menu principal">')
aside = re.sub(r'<a class="(nav[^"]*)" href="#(\w+)">', lambda m: f'<a class="{m.group(1)}" href="#{m.group(2)}" data-nav="{m.group(2)}">', aside)

header = links(ler('header.html'))
menu_btn = ('<button class="icon-btn menu-btn" id="menu-btn" type="button" aria-label="Abrir o menu" aria-controls="menu" aria-expanded="false">'
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>')
header = header.replace('<div class="top-l">', '<div class="top-l">\n        ' + menu_btn, 1)
header = re.sub(r'(<span class="av">AX</span>)O Axolote Explica', r'\1<span class="chan-n">O Axolote Explica</span>', header)
header = header.replace('</svg>Escritório<span class="n"', '</svg><span class="t">Escritório</span><span class="n"')
header = header.replace('</svg>Novo tema</a>', '</svg><span class="t">Novo tema</span></a>')
header = header.replace('<button class="icon-btn" type="button" aria-label="Avisos">', '<button class="icon-btn avisos" type="button" aria-label="Avisos">')
header = header.replace('<label class="search">', '<label class="search" for="busca">').replace('<input type="search"', '<input id="busca" type="search"')
header = header.replace('<a class="office" href="#Escritorio">', '<a class="office" href="#Escritorio" aria-label="Escritório, 2 agentes esperando você">')
header = header.replace('<a class="btn pri" href="#NovoTema">', '<a class="btn pri novo" href="#NovoTema" aria-label="Novo tema">')

secoes_normais, secoes_cheias, css_telas = [], [], []
for nome, titulo, ativo in telas:
    corpo, css, full = corpo_da_tela(nome)
    corpo = tabelas(ids_unicos(links(corpo), nome))
    pref = f'#scr-{nome}'
    if css.strip():
        css_telas.append(f'/* {nome} */\n' + escopo(css, pref))
    attrs = f'class="scr" id="scr-{nome}" data-title="{titulo}" data-ativo="{ativo}" aria-label="{titulo}" hidden'
    if full:
        secoes_cheias.append(f'<section {attrs} data-full="1">\n<div class="app full">\n{corpo}\n</div>\n</section>')
    else:
        secoes_normais.append(f'<section {attrs}>\n{corpo}\n</section>')

base_css = ler('base.css')
app_css = open(os.path.join(here, 'app_extra.css'), encoding='utf-8').read()
app_js = open(os.path.join(here, 'app.js'), encoding='utf-8').read()

html = f'''<title>Protótipo navegável da Usina</title>
<meta name="description" content="O protótipo da Usina como um app: o menu troca a tela no lugar e o layout se ajusta ao celular.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;family=Space+Grotesk:wght@500;600;700&amp;display=swap" rel="stylesheet">
<style>
{base_css}
{chr(10).join(css_telas)}
{app_css}
</style>
<div class="app" id="app">
{aside}
  <div class="scrim" id="scrim" hidden></div>
  <main class="main" id="main">
{header}
    <div class="content" id="content">
{chr(10).join(secoes_normais)}
    </div>
    <div class="foot">Protótipo de layout · dados de exemplo · nada aqui funciona de verdade</div>
  </main>
</div>
{chr(10).join(secoes_cheias)}
<script>
{app_js}
</script>
'''
os.makedirs(os.path.dirname(saida), exist_ok=True)
open(saida, 'w', encoding='utf-8').write(html)
print('ok', saida, len(html.encode()) // 1024, 'KB', len(telas), 'telas')
