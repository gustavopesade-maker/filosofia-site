import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from estacoes_base import ag, msg, COR, ICON, CHAT_ICON
OUT = sys.argv[1]
AMBER = '#F2A93B'
ST = {'work':('#6AA6F8','#9CC3FA'),'wait':(AMBER,'#F7C576'),'idle':('#5F666E','#8F969D')}

def bubble(x, y, nome, status, kind, sel=False, anchor='c'):
    w = max(len(nome)*7.4, len(status)*6.3) + 34
    h = 42
    bx = x - w/2
    by = y - h
    dot, txt = ST[kind]
    stroke = AMBER if sel else '#2F333A'
    pulse = ' class="blink"' if kind == 'wait' else ''
    return (f'<g><rect x="{bx:.0f}" y="{by:.0f}" width="{w:.0f}" height="{h}" rx="10" fill="#0E0F11" stroke="{stroke}" stroke-width="{2 if sel else 1}"/>'
            f'<path d="M{x-6:.0f} {by+h:.0f} l6 7 l6 -7z" fill="#0E0F11" stroke="{stroke}" stroke-width="{2 if sel else 1}"/><rect x="{x-7:.0f}" y="{by+h-2:.0f}" width="14" height="3" fill="#0E0F11"/>'
            f'<text x="{bx+14:.0f}" y="{by+17:.0f}" font-size="12" font-weight="600" fill="#ECEEF0">{nome}</text>'
            f'<circle{pulse} cx="{bx+17:.0f}" cy="{by+30:.0f}" r="3.5" fill="{dot}"/>'
            f'<text x="{bx+25:.0f}" y="{by+34:.0f}" font-size="11" fill="{txt}">{status}</text></g>')

def agente(k, x, y, kind, sel=False, cor=None, label=None):
    c = cor or COR[k]
    s = 0.95
    ring = ''
    if kind == 'wait':
        ring = f'<circle class="ring" cx="{x}" cy="{y}" r="27" fill="none" stroke="{AMBER}" stroke-width="2"/>'
    if sel:
        ring += f'<circle cx="{x}" cy="{y}" r="30" fill="none" stroke="{AMBER}" stroke-width="3"/>'
    op = ' opacity=".72"' if kind == 'idle' else ''
    return (f'<a href="Escritorio.dc.html" aria-label="{label}">{ring}<g{op}><circle cx="{x}" cy="{y}" r="22" fill="{c}"/>'
            f'<g transform="translate({x-12*s:.1f} {y-12*s:.1f}) scale({s})" fill="none" stroke="#0E0F11" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{ICON[k]}</g></g></a>')

def mesa(x, y, w=136, h=46, kind='idle', tema=None, vert=False):
    if vert:
        w, h = h, w
    glow = f'<rect class="glow" x="{x-22 if not vert else x-6:.0f}" y="{y-6 if not vert else y-22:.0f}" width="{44 if not vert else 12}" height="{12 if not vert else 44}" rx="3" fill="#6AA6F8" opacity=".55"/>' if kind == 'work' else ''
    mon = f'<rect x="{x-22 if not vert else x-6:.0f}" y="{y-6 if not vert else y-22:.0f}" width="{44 if not vert else 12}" height="{12 if not vert else 44}" rx="3" fill="#2A2F36"/>'
    papel = ''
    if tema:
        tx = x + (w/2 - 24 if not vert else 0)
        ty = y + (0 if not vert else h/2 - 22)
        papel = f'<g><rect x="{tx-20:.0f}" y="{ty-9:.0f}" width="40" height="18" rx="4" fill="#ECEEF0"/><text x="{tx:.0f}" y="{ty+4:.0f}" font-size="10" font-weight="700" fill="#0E0F11" text-anchor="middle">{tema}</text></g>'
    return f'<rect x="{x-w/2:.0f}" y="{y-h/2:.0f}" width="{w}" height="{h}" rx="8" fill="#2A2219" stroke="#3B3024"/>{mon}{glow}{papel}'

def planta(x, y, r=16):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#1F3A2B"/><circle cx="{x-5}" cy="{y-4}" r="{r*.6:.0f}" fill="#2E5A3F"/><circle cx="{x+6}" cy="{y+3}" r="{r*.5:.0f}" fill="#3D7350"/>'

def nome_st(x, y, t):
    return f'<text x="{x}" y="{y}" font-size="11" font-weight="600" fill="#7D858E" text-anchor="middle" letter-spacing=".08em">{t.upper()}</text>'

svg = []
svg.append('<defs><pattern id="tile" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#1B1E23" stroke-width="1"/></pattern>'
           '<marker id="seta" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1l7 4-7 4" fill="none" stroke="#5F666E" stroke-width="1.6"/></marker></defs>')
# piso e paredes
svg.append('<rect x="20" y="20" width="960" height="660" rx="18" fill="#14171B"/><rect x="20" y="20" width="960" height="660" rx="18" fill="url(#tile)"/>')
svg.append('<rect x="20" y="20" width="960" height="660" rx="18" fill="none" stroke="#2C3138" stroke-width="8"/>')
# janelas no topo
for wx in (120, 330, 540):
    svg.append(f'<rect x="{wx}" y="16" width="120" height="8" rx="3" fill="#2B4A63"/>')
# porta da aprovacao (parede esquerda)
svg.append('<rect x="12" y="470" width="16" height="72" fill="#0E0F11"/><path d="M28 470 a72 72 0 0 1 0 72" fill="none" stroke="#3A3F47" stroke-dasharray="3 4"/>')
svg.append('<g><rect x="36" y="432" width="104" height="26" rx="13" fill="#1B1913" stroke="#4A3A1F"/><text x="88" y="449" font-size="11" font-weight="600" fill="#F7C576" text-anchor="middle">← Aprovação</text></g>')
# cabine de voz
svg.append('<rect x="612" y="40" width="236" height="210" rx="14" fill="#161C22" stroke="#355066" stroke-width="2" stroke-dasharray="10 5"/>')
svg.append('<text x="836" y="240" font-size="10" fill="#4F7A99" text-anchor="end" letter-spacing=".08em">CABINE DE VOZ</text>')
for i in range(4):
    svg.append(f'<rect x="{622+i*9}" y="{120+i*14}" width="4" height="40" rx="2" fill="#24313C"/>')
# estante perto da pauta
svg.append('<rect x="36" y="80" width="22" height="160" rx="4" fill="#2A2219"/>' + ''.join(f'<rect x="40" y="{88+i*18}" width="14" height="12" rx="2" fill="{c}"/>' for i,c in enumerate(['#6B4E8F','#3F6E8C','#8C5A3F','#3F7A5A','#7A6A3F','#5A3F6E','#3F5A7A','#8C3F4E'])))
# tapete e mesa redonda do coordenador
svg.append('<rect x="352" y="290" width="276" height="172" rx="86" fill="#191C21" stroke="#262A30" stroke-dasharray="6 6"/>')
svg.append('<circle cx="490" cy="376" r="54" fill="#2A2219" stroke="#3B3024"/>')
for a,(dx,dy) in enumerate([(-74,0),(74,0),(0,-74),(0,74)]):
    pass
# caminho do fluxo
svg.append('<path d="M190 278 H700 Q800 278 800 350 V430 Q800 506 700 506 H34" fill="none" stroke="#3A3F47" stroke-width="2.5" stroke-dasharray="7 7" marker-end="url(#seta)"/>')
for mx in (315, 580):
    svg.append(f'<path d="M{mx-4} 272 l8 6 -8 6" fill="none" stroke="#5F666E" stroke-width="2"/>')
    svg.append(f'<path d="M{mx+4} 500 l-8 6 8 6" fill="none" stroke="#5F666E" stroke-width="2"/>')
svg.append('<path d="M794 386 l6 8 6 -8" fill="none" stroke="#5F666E" stroke-width="2"/>')
# plantas
svg += [planta(950, 52, 18), planta(950, 650, 20), planta(300, 650, 14), planta(560, 56, 14), planta(600, 650, 14)]
# maquina de cafe
svg.append('<rect x="890" y="560" width="38" height="44" rx="6" fill="#23272D" stroke="#30353C"/><circle cx="909" cy="574" r="5" fill="#F07167" opacity=".7"/><text x="909" y="620" font-size="10" fill="#5F666E" text-anchor="middle">café</text>')

# estacoes: (k, nome estacao, x mesa, y mesa, x agente, y agente, kind, tema, bolha (nome, status), sel, vert)
E = [
 ('Pauta','Pauta',190,120,190,170,'work',None,('Pauteiro','pesquisando ideias · 7 de 10'),False,False),
 ('Roteiro','Roteiro',440,120,440,170,'wait','rato',('Roteirista','rato v2 · esperando você'),True,False),
 ('Voz','Voz',730,120,730,170,'work','polvo',('Narrador','polvo · frase 11 de 38'),False,False),
 ('Visual','Visual',930,385,872,385,'idle',None,('Diretor de arte','livre · depois: polvo'),False,True),
 ('Som','Som',720,605,720,555,'idle',None,('Sonoplasta','livre'),False,False),
 ('Montagem','Montagem',440,605,440,555,'idle',None,('Editor','livre'),False,False),
 ('Pente','Pente-fino',190,605,190,555,'wait','peixe',('Inspetor','peixe · esperando você'),False,False),
]
bolhas = []
for k,nst,mx,my,axx,ayy,kind,tema,(bn,bs),sel,vert in E:
    svg.append(mesa(mx, my, kind=kind, tema=tema, vert=vert))
    svg.append(agente(k, axx, ayy, kind, sel, label=f'{bn}: {bs}'))
    if k in ('Pauta','Roteiro','Voz'):
        svg.append(nome_st(mx, my+90, nst))
        bolhas.append(bubble(mx, my-30, bn, bs, kind, sel))
    elif k == 'Visual':
        svg.append(nome_st(axx-10, ayy+46, nst))
        bolhas.append(bubble(axx-20, ayy-32, bn, bs, kind, sel))
    else:
        svg.append(nome_st(mx, my+46, nst))
        bolhas.append(bubble(axx, ayy-32, bn, bs, kind, sel))
# coordenador
svg.append(agente('Coord', 490, 376, 'work', cor=AMBER, label='Coordenador: 3 temas na linha'))
svg.append('<rect x="452" y="414" width="76" height="16" rx="4" fill="#ECEEF0"/><text x="490" y="426" font-size="9.5" font-weight="700" fill="#0E0F11" text-anchor="middle">CALENDÁRIO</text>')
bolhas.append(bubble(490, 344, 'Coordenador', 'o Assistente · 3 temas na linha', 'work'))
svg += bolhas
svg_html = '\n'.join(svg)

R = ag('Roteiro', lg=True)
html = f'''<style>
.otop{{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:14px 24px;border-bottom:1px solid #24272C;background:#111316}}
.otop .brand{{padding:0}}
.otop h1{{font-family:'Space Grotesk',Inter,sans-serif;font-size:20px;font-weight:600;margin:0}}
.ofilt{{display:flex;gap:6px;flex-wrap:wrap}}
.ofilt button{{display:inline-flex;align-items:center;gap:7px;min-height:32px;padding:0 12px;border-radius:999px;border:1px solid #2A2E34;background:#15171A;color:#C9CED3;font:500 12px Inter,sans-serif;cursor:pointer}}
.ofilt button.on{{border-color:#F2A93B;background:#1B1913;color:#FFFFFF}}
.leg{{display:flex;gap:14px;align-items:center;font-size:12px;color:#A0A7AF}}
.leg span{{display:inline-flex;align-items:center;gap:6px}}
.owrap{{display:grid;grid-template-columns:minmax(0,1fr) 392px;gap:20px;padding:20px 24px 24px;align-items:start;max-width:1440px;box-sizing:border-box}}
.floor{{background:#0E0F11;border-radius:16px;min-width:0}}
.floor svg{{display:block;width:100%;height:auto;font-family:Inter,system-ui,sans-serif}}
.floor a:focus-visible circle{{stroke:#FFFFFF;stroke-width:3}}
.onote{{display:flex;gap:10px;align-items:flex-start;margin-top:12px;padding:11px 14px;border:1px dashed #2F333A;border-radius:12px;font-size:12px;color:#A0A7AF}}
.opanel{{display:flex;flex-direction:column;gap:14px;min-width:0}}
.res{{display:flex;flex-direction:column;gap:8px}}
.res .ln{{font-size:13px;line-height:1.5;padding:8px 10px;border-radius:8px;background:#0E0F11;border:1px solid #23262B}}
.res .ln .n{{font:600 11px 'Space Grotesk',sans-serif;color:#7D858E;margin-right:6px}}
@media (prefers-reduced-motion: no-preference){{
  .glow{{animation:glow 1.2s ease-in-out infinite}}
  @keyframes glow{{0%,100%{{opacity:.25}}50%{{opacity:.75}}}}
  .ring{{transform-box:fill-box;transform-origin:center;animation:ring 1.8s ease-out infinite}}
  @keyframes ring{{0%{{opacity:.9;transform:scale(.85)}}100%{{opacity:0;transform:scale(1.35)}}}}
  .blink{{animation:pulse 1.6s ease-in-out infinite}}
}}
</style>
<!--FULL-->
      <header class="otop">
        <div class="row" style="gap:16px;flex-wrap:wrap">
          <a class="btn sm" href="Producao.dc.html"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>Voltar à Produção</a>
          <div><h1>Escritório</h1><div class="dim">O Axolote Explica · 7 agentes e o Coordenador</div></div>
        </div>
        <div class="ofilt" role="group" aria-label="Filtrar por tema"><button type="button" class="on">Todos os temas · 3</button><button type="button">O peixe que anda</button><button type="button">O polvo</button><button type="button">O rato-toupeira</button></div>
        <div class="leg" aria-label="Legenda"><span><i class="pip work"></i>trabalhando</span><span><i class="pip wait"></i>esperando você</span><span><i class="pip idle"></i>livre</span></div>
      </header>

      <div class="owrap">
        <div style="min-width:0">
          <div class="floor">
            <svg viewBox="-10 0 1010 700" role="img" aria-label="Planta do escritório com os 7 agentes em linha e o Coordenador no meio">
{svg_html}
            </svg>
          </div>
          <div class="onote"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F2A93B" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="flex:none"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span>As animações só mostram o que está acontecendo de verdade: a tela acesa é um agente trabalhando agora; o anel amarelo é alguém esperando você. Clique num agente para ver o que ele fez e falar com ele.</span></div>
          <div class="g3" style="margin-top:14px">
            <a class="card" href="Historico.dc.html" style="padding:14px;gap:4px;text-decoration:none;color:#ECEEF0"><span class="dim">Hoje no escritório</span><b class="num" style="font-size:22px">23 ações</b><span class="ask-link">Ver o histórico →</span></a>
            <div class="card" style="padding:14px;gap:4px"><span class="dim">Esperando você</span><b class="num" style="font-size:22px;color:#F7C576">2</b><span class="dim">Roteirista (rato) · Inspetor (peixe)</span></div>
            <div class="card" style="padding:14px;gap:4px"><span class="dim">Na fila</span><b class="num" style="font-size:22px">2 temas</b><span class="dim">lula-vampiro · cavalo-marinho</span></div>
          </div>
        </div>

        <aside class="opanel" aria-label="Agente selecionado: Roteirista">
          <section class="card" style="padding:16px;gap:12px">
            <div class="row" style="justify-content:space-between;align-items:flex-start"><div class="row" style="gap:12px">{R}<div><div class="row" style="gap:8px;flex-wrap:wrap"><h2 class="h2">Roteirista</h2><span class="badge b-wait">esperando você</span></div><div class="dim">estação Roteiro · tema: o rato-toupeira</div></div></div><a class="icon-btn" href="Escritorio.dc.html" aria-label="Fechar" style="width:32px;height:32px">×</a></div>
            <div class="sub" style="gap:6px"><span class="lbl">Fazendo agora</span><div style="font-size:13px;line-height:1.5">Reescreveu o gancho do roteiro de <b>"O rato-toupeira que não sente dor"</b> como você pediu. Está parado esperando seu OK, porque este tema está em <b>Revisar o principal</b>.</div></div>
            <div class="res">
              <div class="row" style="justify-content:space-between"><b style="font-size:13px">Roteiro v2</b><span class="dim">1.380 palavras · 9:10 · 41 cenas</span></div>
              <div class="ln"><span class="n">01</span>Pimenta não arde nesse rato. E não é só a pimenta.</div>
              <div class="ln"><span class="n">02</span>Ele vive embaixo da terra, no escuro, num ar que deixaria a gente tonto.</div>
              <div class="ln"><span class="n">03</span>E o corpo dele resolveu esse problema de um jeito que ninguém esperava.</div>
              <div class="row" style="gap:6px;flex-wrap:wrap"><span class="tagx ok">✓ 16 fatos com fonte</span><span class="tagx ok">✓ gancho em 4 s</span><span class="tagx w">1 frase de IA trocada</span></div>
            </div>
          </section>

          <section class="card" style="padding:16px;gap:12px" aria-label="Conversa com o Roteirista">
            <div class="card-h"><h2 class="h2" style="font-size:15px">Conversa</h2><span class="dim">só com o Roteirista</span></div>
            <div class="chatc">
              {msg('ag', 'Terminei a v1. Comecei pela aparência dele, que é o que mais aparece nos vídeos gringos.')}
              {msg('eu', 'Começa pela dor, não pela aparência.')}
              {msg('ag', 'Troquei o gancho. Antes: "Esse é o bicho mais estranho que você vai ver hoje." Agora: "Pimenta não arde nesse rato." O Pente-fino conferiu o fato.', 'Roteiro v1 → v2')}
            </div>
            <div class="ask">{CHAT_ICON}<input type="text" aria-label="Mensagem para o Roteirista" placeholder="Mensagem para o Roteirista…"><button class="btn sm pri" type="button">Enviar</button></div>
          </section>

          <section class="card" style="padding:16px;gap:10px">
            <button class="btn pri" type="button">Aprovar e seguir para a Voz</button>
            <div class="row" style="gap:8px"><a class="btn sm" href="ProducaoRoteiro.dc.html" style="flex:1">Abrir a estação</a><a class="btn sm ghost" href="Historico.dc.html" style="flex:1">Ver diferença</a></div>
            <a class="ask-link" href="ProducaoRoteiro.dc.html">Ajustes do Roteirista →</a>
          </section>
        </aside>
      </div>
'''
open(os.path.join(OUT,'Escritorio.html'),'w',encoding='utf-8').write(html)
print('ok Escritorio')
