"""Pecas comuns das telas de estacao da Producao."""
ICON = {
 'Pauta': '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 'Roteiro': '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 'Voz': '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 'Visual': '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
 'Som': '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
 'Montagem': '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4"/>',
 'Pente': '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8 11l2 2 4-4"/>',
 'Coord': '<path d="M4 5h16v11H9l-5 4z"/>',
}
COR = {'Pauta':'#C9A2F2','Roteiro':'#6AA6F8','Voz':'#F07167','Visual':'#4CC38A','Som':'#55D6DE','Montagem':'#E8C547','Pente':'#FF8FB1','Coord':'#ECEEF0'}
AGENTE = {'Pauta':'Pauteiro','Roteiro':'Roteirista','Voz':'Narrador','Visual':'Diretor de arte','Som':'Sonoplasta','Montagem':'Editor','Pente':'Inspetor','Coord':'Coordenador'}

def ag(k, size=34, lg=False, cls=''):
    s = 20 if lg else 17
    return f'<span class="ag{" lg" if lg else ""}{cls}" style="--c:{COR[k]}"><svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICON[k]}</svg></span>'

CHAT_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>'

def msg(quem, texto, acao=None, botao='Desfazer'):
    a = f'<div class="act2"><span>{acao}</span><button class="btn sm ghost" type="button" style="min-height:26px;padding:0 8px">{botao}</button></div>' if acao else ''
    cls = 'me' if quem == 'eu' else 'ag2'
    return f'<div class="cm {cls}">{texto}{a}</div>'

def tela(k, titulo, status_badge, sub, botoes, corpo, msgs, placeholder, ajustes, ferramentas, estilo=''):
    nome = AGENTE[k]
    chat = '\n              '.join(msgs)
    tools = ''.join(f'<span class="tool">{t}</span>' for t in ferramentas)
    return f'''<style>
{estilo}
</style>
<!--PRODTOP:{k}-->

      <div class="sg">
        <section class="card" aria-label="Estação {titulo}">
          <div class="panel-h">
            <div class="who">{ag(k, lg=True)}<div><div class="row" style="gap:8px;flex-wrap:wrap"><h2 class="h2">{titulo}</h2>{status_badge}</div><div class="dim">{nome} · {sub}</div></div></div>
            <div class="row" style="flex-wrap:wrap;gap:8px">{botoes}</div>
          </div>
{corpo}
        </section>

        <div style="display:flex;flex-direction:column;gap:16px;min-width:0">
          <section class="card" aria-label="Conversa com o {nome}" style="padding:16px">
            <div class="card-h"><h2 class="h2" style="font-size:15px">Conversa com o {nome}</h2><a class="ask-link" href="Escritorio.dc.html">no Escritório →</a></div>
            <div class="chatc">
              {chat}
            </div>
            <div class="ask">{CHAT_ICON}<input type="text" aria-label="Mensagem para o {nome}" placeholder="{placeholder}"><button class="btn sm pri" type="button">Enviar</button></div>
          </section>
          <section class="card" aria-label="Ajustes do {nome}" style="padding:16px">
            <div class="card-h"><h2 class="h2" style="font-size:15px">Ajustes do {nome}</h2><span class="dim">valem para o canal</span></div>
{ajustes}
          </section>
        </div>
      </div>

      <div class="behind" aria-label="Ferramentas por trás desta tela">
        <span class="dim" style="font-weight:600">Por trás desta estação:</span>
        {tools}
      </div>
'''
