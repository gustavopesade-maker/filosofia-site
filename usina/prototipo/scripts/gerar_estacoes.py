import os, sys, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from estacoes_base import tela, msg, ag, COR

OUT = sys.argv[1]  # pasta telas
def w(nome, html):
    open(os.path.join(OUT, nome + '.html'), 'w', encoding='utf-8').write(html)
    print('escrito', nome)

PLAY = '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>'
def rodape(quando, cascata, extra=''):
    return f'''          <div class="foot2">
            <span class="okline">✓ Você aprovou às {quando}</span>
            <div class="row" style="flex-wrap:wrap;gap:8px">{extra}<button class="btn sm ghost" type="button">Pedir ajuste</button><button class="btn sm ghost" type="button">Editar à mão</button><button class="btn sm" type="button">Refazer a estação</button></div>
          </div>
          <div class="cascade"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F2A93B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:2px"><path d="M4 4v6h6M20 20v-6h-6M5 15a8 8 0 0 0 14 2M19 9A8 8 0 0 0 5 7"/></svg><span>{cascata}</span></div>'''

def ok_badge(t): return f'<span class="badge b-live">✓ {t}</span>'
def mini_sw(txt, on=True): return f'<label class="sw"><span>{txt}</span><input type="checkbox"{" checked" if on else ""} aria-label="{txt}"></label>'

def wave(seed, n=26, cor='#F07167', h=22):
    r = random.Random(seed); bw = 3; gap = 1.6
    bars = ''.join(f'<rect x="{i*(bw+gap):.1f}" y="{(h-(v:=max(3,r.random()*h)))/2:.1f}" width="{bw}" height="{v:.1f}" rx="1.2"/>' for i in range(n))
    return f'<svg width="{n*(bw+gap):.0f}" height="{h}" viewBox="0 0 {n*(bw+gap):.0f} {h}" fill="{cor}" aria-hidden="true">{bars}</svg>'

# ---------------- PAUTA ----------------
pauta_css = '''.score{font:600 46px 'Space Grotesk',sans-serif;line-height:1;color:#C9A2F2}
.crit{display:grid;grid-template-columns:150px minmax(0,1fr) 40px;gap:2px 12px;align-items:center;padding:9px 0;border-top:1px solid #23262B;font-size:13px}
.crit:first-child{border-top:0}
.crit .bar{height:6px}.crit .bar>span{background:#C9A2F2}
.crit .note{grid-column:1/4;color:#7D858E;font-size:12px}
.crit .v{text-align:right;font-weight:600}
.idea{display:grid;grid-template-columns:40px minmax(0,1fr) auto auto;gap:12px;align-items:center;padding:10px 0;border-top:1px solid #23262B}
.idea:first-of-type{border-top:0}
.idea .s{font:600 17px 'Space Grotesk',sans-serif;color:#C9A2F2}
.idea.held .s{color:#7D858E}
.idea b{font-size:13px;font-weight:600}
.capa{aspect-ratio:16/9;border-radius:9px;background:linear-gradient(160deg,#10243A,#0A1420);position:relative;overflow:hidden;display:flex;align-items:flex-end;padding:10px;box-sizing:border-box}
.capa .tx{font:700 22px 'Space Grotesk',sans-serif;color:#FFD34D;letter-spacing:.01em;position:relative}'''
fish = '<svg viewBox="0 0 200 110" style="position:absolute;right:6%;top:12%;width:62%" aria-hidden="true"><ellipse cx="96" cy="52" rx="54" ry="26" fill="#C46A4F"/><path d="M148 52l34-20v40z" fill="#A9563F"/><circle cx="64" cy="44" r="6" fill="#FFF"/><circle cx="62" cy="44" r="3" fill="#111"/><path d="M80 74l-10 24M84 75l2 24M112 74l8 24M116 75l20 20" stroke="#A9563F" stroke-width="7" stroke-linecap="round"/><path d="M40 98h150" stroke="#2C4B66" stroke-width="3"/></svg>'
pauta_corpo = f'''          <div class="g2" style="align-items:start">
            <div class="sub" style="gap:12px">
              <span class="lbl">Tema escolhido</span>
              <b style="font-size:17px;font-family:'Space Grotesk',sans-serif">O peixe que anda no fundo do mar</b>
              <div class="muted" style="font-size:13px"><b style="color:#ECEEF0">Ângulo:</b> ele usa as nadadeiras como pernas. Mostrar como ele anda e por que andar gasta menos energia do que nadar, lá embaixo.</div>
              <div class="hr"></div>
              <span class="lbl">Título provisório</span>
              <div style="font-size:15px;font-weight:600">Esse peixe anda. E não é piada.</div>
              <span class="lbl">Ideia de capa</span>
              <div class="capa">{fish}<span class="tx">ELE ANDA</span></div>
              <div class="dim">O Pauteiro pensa título e capa antes do roteiro. Se não dá para vender a ideia numa frase, ela volta para o banco.</div>
            </div>
            <div class="sub" style="gap:6px">
              <div class="row" style="justify-content:space-between;align-items:flex-end"><div><span class="lbl">Nota do tema</span><div class="dim">média dos critérios abaixo</div></div><span class="score">8,6</span></div>
              <div>
                <div class="crit"><span>Procura</span><span class="bar"><span style="width:90%"></span></span><span class="v">9</span><span class="note">buscas por "peixe que anda" subindo nos últimos 90 dias</span></div>
                <div class="crit"><span>Prova de que funciona</span><span class="bar"><span style="width:95%"></span></span><span class="v">9,5</span><span class="note">@abismo.curioso fez 6,2× a média dele com um tema parecido</span></div>
                <div class="crit"><span>Combina com o canal</span><span class="bar"><span style="width:90%"></span></span><span class="v">9</span><span class="note">bichos do fundo do mar são seus 3 vídeos mais vistos</span></div>
                <div class="crit"><span>Pouca concorrência</span><span class="bar"><span style="width:70%"></span></span><span class="v">7</span><span class="note">11 vídeos grandes no último ano, nenhum em português</span></div>
                <div class="crit"><span>Rende shorts</span><span class="bar"><span style="width:80%"></span></span><span class="v">8</span><span class="note">3 cortes claros: o passo, o "cotovelo", a boca</span></div>
                <div class="crit"><span>Risco de monetização</span><span class="okc" style="font-weight:600">baixo</span><span class="v okc">✓</span><span class="note">sem tema sensível; fatos fáceis de checar</span></div>
                <div class="crit"><span>Já fizemos?</span><span class="okc" style="font-weight:600">8% parecido</span><span class="v okc">✓</span><span class="note">com "O peixe-bolha não é feio" (fev). Limite: 30%</span></div>
              </div>
            </div>
          </div>

          <div class="sub" style="gap:4px">
            <div class="card-h" style="padding-bottom:6px"><div><b style="font-size:14px">Outras ideias do banco</b><div class="dim">o Pauteiro dá nota a tudo que entra, de onde vier</div></div><button class="btn sm" type="button">Pedir mais ideias</button></div>
            <div class="idea"><span class="s">8,1</span><div><b>A lula-vampiro não é vampira</b><div class="dim">veio de: Em alta · YouTube</div></div><span class="tagx ok">0% repetido</span><button class="btn sm ghost" type="button">Usar esta</button></div>
            <div class="idea"><span class="s">7,8</span><div><b>O peixe que enxerga sem luz nenhuma</b><div class="dim">veio de: Raio-x de @abismo.curioso</div></div><span class="tagx ok">5% repetido</span><button class="btn sm ghost" type="button">Usar esta</button></div>
            <div class="idea"><span class="s">7,4</span><div><b>Por que o polvo tem três corações</b><div class="dim">veio de: você · anotado pelo celular</div></div><span class="tagx w">vira short do polvo?</span><button class="btn sm ghost" type="button">Usar esta</button></div>
            <div class="idea held"><span class="s">6,9</span><div><b>Os bichos que quase não envelhecem</b><div class="dim">veio de: Reddit · 72% parecido com "O tubarão que vive 400 anos"</div></div><span class="tagx r">segurada · 72%</span><button class="btn sm ghost" type="button">Ver o parecido</button></div>
            <div class="dim" style="padding-top:6px">Acima de 30% parecido com um vídeo do canal, a ideia fica segurada. O YouTube não paga vídeos quase iguais em série.</div>
          </div>
{rodape("11:02", "Mudar a pauta depois de aprovada refaz tudo que vem depois. A Usina avisa o custo antes: hoje seriam 38 frases de voz e 38 cenas.")}'''
pauta_msgs = [
 msg('eu', 'Tem bicho do fundo do mar que ninguém fez em português?'),
 msg('ag', 'Achei três. O melhor é o peixe que anda: deu 6,2× num canal gringo e não tem vídeo grande em português. Os outros dois foram para o banco.'),
 msg('eu', 'Troca o título, tá com cara de clickbait.'),
 msg('ag', 'Troquei "Você NÃO vai acreditar nesse peixe" por "Esse peixe anda. E não é piada." Agora ele promete só o que o vídeo mostra.', 'Título v1 → v2'),
]
pauta_aj = f'''            <span class="lbl">De onde vêm as ideias</span>
            <div class="mini">{mini_sw('Em alta (YouTube e TikTok)')}{mini_sw('Raio-x dos perfis de referência')}{mini_sw('Seu banco de ideias')}{mini_sw('Reddit')}{mini_sw('Wikipedia · datas do dia', False)}</div>
            <div class="row" style="justify-content:space-between"><span style="font-size:13px">Segurar se parecer mais de</span><input class="input" type="text" value="30%" aria-label="Limite de repetição" style="width:70px;text-align:center"></div>
            <div class="row" style="justify-content:space-between"><span style="font-size:13px">Ideias novas por semana</span><input class="input" type="text" value="10" aria-label="Ideias por semana" style="width:70px;text-align:center"></div>'''
w('ProducaoPauta', tela('Pauta', 'Pauta', ok_badge('aprovada'), 'escolhe o tema, o ângulo e a embalagem',
  '<a class="btn sm ghost" href="Escritorio.dc.html">Ver no Escritório</a>', pauta_corpo, pauta_msgs, 'Peça ideias, troque o ângulo…', pauta_aj,
  ['Claude · Pauteiro', 'Skill de pauta (compilada de skills de outliers)', 'YouTube Data API · busca', 'Banco de ideias', 'Anti-repetição'], pauta_css))

# ---------------- ROTEIRO ----------------
rot_css = '''.scn{display:grid;grid-template-columns:30px 44px minmax(0,1fr) auto;gap:10px;align-items:start;padding:10px 10px;border-top:1px solid #23262B;font-size:14px;line-height:1.5}
.scn:first-child{border-top:0}
.scn .n{font:600 12px 'Space Grotesk',sans-serif;color:#7D858E;padding-top:2px}
.scn .t{font:500 12px 'Space Grotesk',sans-serif;color:#7D858E;padding-top:2px}
.scn.chg{background:rgba(106,166,248,.07);border-radius:9px;box-shadow:inset 2px 0 0 #6AA6F8}
.scn.fix{background:rgba(76,195,138,.06);border-radius:9px;box-shadow:inset 2px 0 0 #4CC38A}
.scn s{color:#7D858E}
.meta{display:flex;gap:8px;flex-wrap:wrap}'''
rot_corpo = f'''          <div class="row" style="justify-content:space-between;flex-wrap:wrap">
            <div class="tabs" style="border:0" role="tablist" aria-label="Versão do vídeo"><a class="tab on" href="ProducaoRoteiro.dc.html" role="tab" aria-selected="true">Longo</a><a class="tab" href="ProducaoRoteiro.dc.html" role="tab" aria-selected="false">Short 1 · o passo</a><a class="tab" href="ProducaoRoteiro.dc.html" role="tab" aria-selected="false">Short 2 · o cotovelo</a><a class="tab" href="ProducaoRoteiro.dc.html" role="tab" aria-selected="false">Short 3 · a boca</a></div>
            <div class="meta"><span class="chip">1.240 palavras</span><span class="chip">8:40</span><span class="chip">38 cenas</span><span class="chip">tom: curioso e leve</span></div>
          </div>
          <div class="sub" style="padding:6px;gap:0">
            <div class="scn chg"><span class="n">01</span><span class="t">0:00</span><span>Esse peixe não nada. Ele anda. Apoia as nadadeiras no chão do mar e dá um passo de cada vez.</span><span class="tagx v">mudou na v2</span></div>
            <div class="scn"><span class="n">02</span><span class="t">0:07</span><span>E não é efeito de vídeo. As nadadeiras dele viraram quase uma perna, com uma dobra no meio que funciona como cotovelo.</span><span class="tagx">gancho</span></div>
            <div class="scn"><span class="n">03</span><span class="t">0:18</span><span>O nome dele é peixe-morcego. E, sinceramente, o nome é a parte menos estranha.</span><span></span></div>
            <div class="scn fix"><span class="n">04</span><span class="t">0:26</span><span><s>Todos os peixes-morcego vivem no fundo do oceano profundo.</s> Muitas espécies vivem no fundo do mar; algumas ficam em águas bem rasas.</span><span class="tagx ok">fato corrigido · com fonte</span></div>
            <div class="scn"><span class="n">05</span><span class="t">0:37</span><span>Lá embaixo, comida é rara. Nadar o tempo todo gasta energia. Andar devagar gasta menos.</span><span class="tagx ok">fonte</span></div>
            <div class="scn"><span class="n">06</span><span class="t">0:49</span><span>Então ele fica parado no chão, esperando. E tem um truque na cara para atrair a comida até ele.</span><span></span></div>
            <div style="padding:10px"><a class="ask-link" href="ProducaoRoteiro.dc.html">Ver as outras 32 cenas →</a></div>
          </div>
          <div class="sub" style="gap:10px;border-color:#4A2D3A">
            <div class="row" style="justify-content:space-between"><div class="row" style="gap:10px">{ag('Pente', cls='')}<div><b style="font-size:14px">Pente-fino do roteiro</b><div class="dim">rodou logo depois da v1 e de novo na v2</div></div></div><span class="badge b-live">tudo ok</span></div>
            <div class="chk"><span class="i ok">✓</span><span><b>Fatos:</b> 14 afirmações conferidas, todas com fonte. 1 estava exagerada e foi corrigida (cena 4).</span></div>
            <div class="chk"><span class="i ok">✓</span><span><b>Gancho:</b> diz o assunto nos primeiros 5 segundos.</span></div>
            <div class="chk"><span class="i ok">✓</span><span><b>Anti-slop:</b> 2 frases de "texto de IA" trocadas.</span></div>
            <div class="chk"><span class="i ok">✓</span><span><b>Repetição:</b> 8% parecido com outro vídeo do canal.</span></div>
          </div>
{rodape("11:40", "Se você mudar o roteiro agora, a Usina refaz só o que depende das frases mudadas. Exemplo: mudar a cena 5 refaz 1 frase de voz e 1 cena. O resto fica como está.", '<div class="vers" role="group" aria-label="Versões"><button type="button">v1</button><button type="button" class="on">v2</button></div>')}'''
rot_msgs = [
 msg('eu', 'Começa pelo que ele faz, não pela aparência.'),
 msg('ag', 'Troquei o gancho. Antes: "Esse é um dos peixes mais feios do mundo." Agora: "Esse peixe não nada. Ele anda." Ficou com 5 segundos.', 'Roteiro v1 → v2'),
 msg('ag', 'O Pente-fino achou um exagero na cena 4. Já corrigi e pus a fonte.'),
]
rot_aj = f'''            <div class="field"><label class="lbl" for="tom">Tom</label><select class="input select" id="tom"><option>Curioso e leve</option></select></div>
            <div class="field"><label class="lbl" for="dur">Duração do longo</label><select class="input select" id="dur"><option>8 a 10 minutos</option></select></div>
            <div class="mini">{mini_sw('Frases curtas (até 18 palavras)')}{mini_sw('Pergunta ao público só no fim')}{mini_sw('Sempre citar a fonte dos números')}</div>
            <a class="ask-link" href="Configuracoes.dc.html">Regras anti-slop →</a>'''
w('ProducaoRoteiro', tela('Roteiro', 'Roteiro', ok_badge('v2 aprovada'), 'escreve o longo e os shorts no formato do molde',
  '<a class="btn sm ghost" href="Escritorio.dc.html">Ver no Escritório</a>', rot_corpo, rot_msgs, 'Peça uma mudança no texto…', rot_aj,
  ['Claude · Roteirista', 'Skill do molde · roteiro', 'Wikipedia · fontes', 'Pente-fino do roteiro', 'Anti-slop'], rot_css))

# ---------------- VOZ ----------------
voz_css = '''.fr{display:grid;grid-template-columns:28px 26px minmax(0,1fr) 120px 40px auto;gap:10px;align-items:center;padding:9px 6px;border-top:1px solid #23262B;font-size:13px}
.fr:first-child{border-top:0}
.fr .n{font:600 12px 'Space Grotesk',sans-serif;color:#7D858E}
.fr .d{font:500 12px 'Space Grotesk',sans-serif;color:#7D858E;text-align:right}
.fr.flag{background:rgba(242,169,59,.06);border-radius:9px}
.fr .note{grid-column:3/7;font-size:12px;color:#D9C9A8;margin-top:-4px}
.big{display:flex;align-items:center;gap:14px;padding:12px 14px;border:1px solid #2A2E34;border-radius:11px;background:#111316}
.big .pbtn{width:40px;height:40px;background:#F07167;border-color:#F07167;color:#1A0E0D}'''
fr_rows = [
 ('01','Esse peixe não nada. Ele anda.','0:03',None),
 ('02','Apoia as nadadeiras no chão do mar e dá um passo de cada vez.','0:04',None),
 ('03','E não é efeito de vídeo.','0:02',None),
 ('07','O nome dele é peixe-morcego.','0:02','Whisper ouviu "peixe morcêgo". Ajustei a pronúncia e refiz a frase; a palavra foi para o dicionário.'),
 ('11','Os cientistas chamam a família de Ogcocephalidae.','0:04','Nome científico: li como "og-co-cé-fa-li-dê". Você ouviu e aceitou.'),
 ('12','Lá embaixo, comida é rara.','0:03','Refeita a seu pedido, 10% mais devagar (v2).'),
 ('13','Nadar o tempo todo gasta energia.','0:02',None),
]
def fr(n,t,d,note,i):
    cls = ' flag' if note else ''
    nt = f'<span class="note">{note}</span>' if note else ''
    return f'<div class="fr{cls}"><button class="pbtn" type="button" aria-label="Ouvir frase {n}">{PLAY}</button><span class="n">{n}</span><span>{t}</span>{wave(i)}<span class="d">{d}</span><button class="btn sm ghost" type="button" style="min-height:28px;padding:0 9px">Refazer</button>{nt}</div>'
voz_rows = '\n            '.join(fr(*r, i) for i, r in enumerate(fr_rows))
voz_corpo = f'''          <div class="big"><button class="pbtn" type="button" aria-label="Ouvir a narração inteira">{PLAY}</button><div style="flex:1;min-width:0"><div class="row" style="justify-content:space-between"><b style="font-size:14px">Narração inteira</b><span class="dim">Tiago · ElevenLabs · 8:41 · 38 frases</span></div><div class="bar" style="margin-top:8px;height:6px"><span style="width:0%"></span></div></div></div>
          <div class="sub" style="padding:6px;gap:0">
            {voz_rows}
            <div style="padding:10px 6px"><a class="ask-link" href="ProducaoVoz.dc.html">Ver as outras 31 frases →</a></div>
          </div>
          <div class="g2">
            <div class="sub"><b style="font-size:13px">Conferência pelo Whisper</b><div class="muted" style="font-size:13px">A Usina transcreve a voz gerada e compara com o roteiro. <b style="color:#ECEEF0">38 de 38 frases batem.</b> 2 palavras tiveram a pronúncia ajustada.</div></div>
            <div class="sub"><b style="font-size:13px">Tempo de cada palavra</b><div class="muted" style="font-size:13px">O Whisper também marca quando cada palavra é dita. É isso que faz as animações e as legendas entrarem na hora certa.</div></div>
          </div>
{rodape("12:15", "Refazer uma frase não mexe nas outras. As cenas que entram nessa frase só mudam de tempo, sem refazer a arte.")}'''
voz_msgs = [
 msg('eu', 'A frase 12 ficou rápida demais.'),
 msg('ag', 'Refiz a 12 com 10% menos velocidade. Só ela mudou; o resto da narração ficou igual.', 'Frase 12 v1 → v2'),
 msg('ag', 'Uma dúvida que eu resolvi com você: "Ogcocephalidae". Deixei no dicionário para os próximos vídeos.'),
]
voz_aj = f'''            <div class="field"><label class="lbl" for="narr">Narrador</label><select class="input select" id="narr"><option>Tiago · ElevenLabs</option></select></div>
            <div class="row" style="justify-content:space-between"><span style="font-size:13px">Velocidade</span><input class="input" type="text" value="1,0×" aria-label="Velocidade" style="width:70px;text-align:center"></div>
            <div class="row" style="justify-content:space-between"><span style="font-size:13px">Pausa entre blocos</span><input class="input" type="text" value="0,4 s" aria-label="Pausa entre blocos" style="width:70px;text-align:center"></div>
            <a class="ask-link" href="Voz.dc.html">Voz do canal e pronúncias →</a>'''
w('ProducaoVoz', tela('Voz', 'Voz', ok_badge('aprovada'), 'narra frase por frase e confere com o Whisper',
  '<a class="btn sm ghost" href="Escritorio.dc.html">Ver no Escritório</a>', voz_corpo, voz_msgs, 'Peça para refazer uma frase…', voz_aj,
  ['ElevenLabs · voz', 'Whisper · confere e marca o tempo', 'Dicionário de pronúncia'], voz_css))

# ---------------- VISUAL ----------------
vis_css = '''.vg{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}
.vt{position:relative;aspect-ratio:16/9;border-radius:8px;overflow:hidden;border:1px solid #2A2E34;display:flex;align-items:flex-end;padding:5px 6px;box-sizing:border-box;font:600 10px Inter,sans-serif;color:#E5E8EB;text-decoration:none}
.vt.on{border-color:#F2A93B;box-shadow:0 0 0 2px #F2A93B}
.vt .src{position:absolute;top:5px;left:5px;padding:0 5px;border-radius:4px;font:700 9px Inter,sans-serif;line-height:15px;color:#0E0F11}
.s-rem{background:#4CC38A}.s-ban{background:#6AA6F8}.s-3d{background:#C9A2F2}.s-ia{background:#F2A93B}
.c1{background:linear-gradient(160deg,#12304A,#0A1726)}.c2{background:linear-gradient(160deg,#21324A,#101826)}.c3{background:linear-gradient(160deg,#1E3A33,#0D1B18)}.c4{background:linear-gradient(160deg,#2E2442,#15101F)}.c5{background:linear-gradient(160deg,#3A2E1F,#1A140C)}
.fchips{display:flex;gap:6px;flex-wrap:wrap}
.fchips button{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:0 11px;border-radius:999px;border:1px solid #2A2E34;background:#15171A;color:#C9CED3;font:500 12px Inter,sans-serif;cursor:pointer}
.fchips button.on{border-color:#F2A93B;color:#FFFFFF;background:#1B1913}
.fchips i{width:8px;height:8px;border-radius:2px;display:inline-block}
.pv{position:relative;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:linear-gradient(160deg,#10243A,#08121C)}
.pv .tx{position:absolute;left:7%;top:12%;font:700 38px 'Space Grotesk',sans-serif;color:#FFD34D;letter-spacing:.01em}
.pv .tm{position:absolute;left:10px;right:10px;bottom:8px;display:flex;align-items:center;gap:8px;font:500 11px Inter,sans-serif;color:#C9CED3}
.pv .tm .bar{flex:1;height:4px}
.props{display:flex;flex-direction:column}
.props .k{display:grid;grid-template-columns:118px minmax(0,1fr);gap:10px;padding:8px 0;border-top:1px solid #23262B;font-size:13px;align-items:center}
.props .k:first-child{border-top:0}
.props .k>span:first-child{color:#7D858E;font-size:12px}'''
fish2 = '<svg viewBox="0 0 200 110" style="position:absolute;right:8%;bottom:14%;width:50%" aria-hidden="true"><ellipse cx="96" cy="52" rx="54" ry="26" fill="#C46A4F"/><path d="M148 52l34-20v40z" fill="#A9563F"/><circle cx="64" cy="44" r="6" fill="#FFF"/><circle cx="62" cy="44" r="3" fill="#111"/><path d="M80 74l-10 24M84 75l2 24M112 74l8 24M116 75l20 20" stroke="#A9563F" stroke-width="7" stroke-linecap="round"/><path d="M8 100h190" stroke="#2C4B66" stroke-width="3"/></svg><svg viewBox="0 0 100 40" style="position:absolute;left:30%;top:44%;width:22%" aria-hidden="true"><path d="M4 8c30 0 52 6 70 22" fill="none" stroke="#FFD34D" stroke-width="5" stroke-linecap="round"/><path d="M62 30l14 2-4-14" fill="none" stroke="#FFD34D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
cenas = [('01','rem','Remotion','c1','Gancho · texto'),('02','ban','Banco','c3','Fundo do mar'),('03','rem','Remotion','c2','Nome na tela'),('04','3d','3D','c4','Nadadeira 3D'),('05','rem','Remotion','c1','Mapa de fundo'),('06','ban','Banco','c3','Areia'),
         ('07','rem','Remotion','c1','ELE ANDA'),('08','rem','Remotion','c2','Gráfico energia'),('09','ban','Banco','c5','Isca na cara'),('10','rem','Remotion','c2','Comparação'),('11','3d','3D','c4','Esqueleto 3D'),('12','ia','IA paga','c5','Peixe andando')]
vt = '\n            '.join(f'<a class="vt {c}{" on" if n=="07" else ""}" href="ProducaoVisual.dc.html"{" aria-current=\"true\"" if n=="07" else ""}><span class="src s-{s}">{lb}</span>{n} · {d}</a>' for n,s,lb,c,d in cenas)
vis_corpo = f'''          <div class="row" style="justify-content:space-between;flex-wrap:wrap">
            <div class="fchips" role="group" aria-label="Filtrar cenas por fonte"><button type="button" class="on">Todas · 38</button><button type="button"><i class="s-rem"></i>Animação do molde · 24</button><button type="button"><i class="s-ban"></i>Banco · 9</button><button type="button"><i class="s-3d"></i>3D · 3</button><button type="button"><i class="s-ia"></i>IA paga · 2</button></div>
            <span class="dim">gasto neste vídeo: US$ 0,80 de US$ 2,00</span>
          </div>
          <div class="vg">
            {vt}
          </div>
          <div class="g2" style="align-items:start">
            <div style="display:flex;flex-direction:column;gap:8px;min-width:0">
              <div class="pv">{fish2}<span class="tx">ELE ANDA</span><div class="tm"><button class="pbtn" type="button" aria-label="Tocar a cena 7" style="width:24px;height:24px">{PLAY}</button><span class="bar"><span style="width:38%"></span></span>0:41 / 0:44</div></div>
              <div class="dim">Prévia na hora, sem esperar renderizar. A cena já toca com a voz.</div>
            </div>
            <div class="sub" style="gap:6px">
              <div class="row" style="justify-content:space-between"><b style="font-size:14px">Cena 7</b><span class="tagx v">v2 · seta movida</span></div>
              <div class="props">
                <div class="k"><span>Fonte</span><span><span class="src s-rem" style="position:static;display:inline-block;padding:0 6px;border-radius:4px;font:700 10px Inter,sans-serif;line-height:16px;color:#0E0F11">Remotion</span> Texto grande + seta</span></div>
                <div class="k"><span>Texto</span><input class="input" type="text" value="ELE ANDA" aria-label="Texto da cena" style="min-height:32px;padding:5px 10px"></div>
                <div class="k"><span>Cor</span><span class="row" style="gap:8px"><span style="width:16px;height:16px;border-radius:4px;background:#FFD34D"></span>Amarelo do canal</span></div>
                <div class="k"><span>Entra quando a voz diz</span><span>"<b>anda</b>" · 0:41,2</span></div>
                <div class="k"><span>Duração</span><span>3,1 s · até a próxima frase</span></div>
              </div>
              <div class="row" style="flex-wrap:wrap;gap:8px;padding-top:4px"><button class="btn sm" type="button">Trocar a fonte</button><button class="btn sm ghost" type="button">Refazer a cena</button></div>
            </div>
          </div>
{rodape("14:05", "Mudar uma cena não mexe na voz nem no som. Só a Montagem é refeita, e leva cerca de 6 minutos.")}'''
vis_msgs = [
 msg('ag', 'Para a cena 12 eu queria o peixe andando de verdade e não achei vídeo com licença livre. Gerar com IA custa uns US$ 0,40. Posso?', 'Gasto pedido · você aprovou 13:52', 'Ver'),
 msg('eu', 'Pode.'),
 msg('ag', 'Feito. Como parece filmagem real, avisei o Pente-fino para conferir a marca de conteúdo alterado.'),
 msg('eu', 'Na cena 7 a seta tá cobrindo o peixe.'),
 msg('ag', 'Movi a seta para a esquerda. A prévia já mostra.', 'Cena 7 v1 → v2'),
]
vis_aj = f'''            <span class="lbl">Ordem de preferência</span>
            <div class="dim" style="font-size:13px;color:#C9CED3">1. Animação do molde · 2. Banco livre · 3. 3D · 4. IA paga</div>
            <div class="field"><label class="lbl" for="cam">Movimento em fotos</label><select class="input select" id="cam"><option>Leve (zoom lento)</option></select></div>
            <div class="row" style="justify-content:space-between"><span style="font-size:13px">Teto de IA paga por vídeo</span><input class="input" type="text" value="US$ 2" aria-label="Teto de IA paga" style="width:80px;text-align:center"></div>
            <div class="mini">{mini_sw('Pedir OK antes de cada gasto')}</div>'''
w('ProducaoVisual', tela('Visual', 'Visual', ok_badge('aprovado'), 'escolhe ou cria a imagem de cada cena',
  '<a class="btn sm ghost" href="Escritorio.dc.html">Ver no Escritório</a>', vis_corpo, vis_msgs, 'Peça uma mudança numa cena…', vis_aj,
  ['Remotion · animações do molde', 'Pexels · Pixabay · Openverse', '@remotion/three · 3D', 'kie.ai · vídeo de IA (pago, pede OK)'], vis_css))

# ---------------- SOM ----------------
som_css = '''.tl{display:flex;flex-direction:column;gap:6px}
.ruler{display:grid;grid-template-columns:86px minmax(0,1fr);gap:10px;font:500 11px 'Space Grotesk',sans-serif;color:#7D858E}
.ruler .tk{display:flex;justify-content:space-between}
.trk{display:grid;grid-template-columns:86px minmax(0,1fr);gap:10px;align-items:center}
.trk>b{font-size:12px;font-weight:600;color:#C9CED3}
.lane{position:relative;height:38px;border-radius:8px;background:#0E0F11;border:1px solid #23262B;overflow:hidden}
.blk{position:absolute;top:5px;bottom:5px;box-sizing:border-box;border-radius:5px;display:flex;align-items:center;padding:0 6px;font:600 10px Inter,sans-serif;color:#0E0F11;white-space:nowrap;overflow:hidden}
.fx{position:absolute;top:6px;bottom:6px;width:6px;border-radius:3px;background:#55D6DE}
.fx.off{background:transparent;border:1px dashed #7D858E}
.fxl{position:absolute;top:50%;transform:translateY(-50%);font:600 10px Inter,sans-serif;color:#9BE7EC;white-space:nowrap}
.fxl.off{color:#7D858E;text-decoration:line-through}
.duck{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
.tbl s{color:#7D858E}'''
VB = [(4,8,'f1'),(13,10,'f2'),(24,4,'f3'),(31,11,'f4–5'),(46,8,'f6'),(57,13,'f7–8'),(73,8,'f9'),(84,12,'f10')]
voz_blk = ''.join(f'<span class="blk" style="left:{a}%;width:{b}%;background:#F07167">{t}</span>' for a,b,t in VB)
pts = ['M0 8']
for a,b,t in VB:
    pts.append(f'L{a-0.6} 8 L{a+0.4} 25 L{a+b-0.4} 25 L{a+b+0.6} 8')
pts.append('L100 8')
d = ' '.join(pts)
duck = f'<svg class="duck" viewBox="0 0 100 38" preserveAspectRatio="none" aria-hidden="true"><path d="{d} L100 38 L0 38z" fill="rgba(85,214,222,.12)"/><path d="{d}" fill="none" stroke="#55D6DE" stroke-width="1.4" vector-effect="non-scaling-stroke"/></svg>'
fx = [(1.7,'bolhas',False),(15,'passos',True),(35,'whoosh',False),(73,'estalo grave',False)]
fx_html = ''.join(f'<span class="fx{" off" if off else ""}" style="left:{p}%"></span><span class="fxl{" off" if off else ""}" style="left:calc({p}% + 10px)">{n}</span>' for p,n,off in fx)
som_corpo = f'''          <div class="row" style="justify-content:space-between;flex-wrap:wrap"><div class="segctl" role="group" aria-label="Zoom da linha do tempo"><button type="button" class="on">0:00 – 1:00</button><button type="button">Vídeo inteiro</button></div><button class="btn sm" type="button">{PLAY.replace('11','12')} Ouvir este trecho</button></div>
          <div class="tl" aria-label="Linha do tempo do som">
            <div class="ruler"><span></span><span class="tk"><span>0:00</span><span>0:15</span><span>0:30</span><span>0:45</span><span>1:00</span></span></div>
            <div class="trk"><b>Voz</b><div class="lane">{voz_blk}</div></div>
            <div class="trk"><b>Trilha<span class="dim" style="display:block;font-weight:400;font-size:11px">abaixa na voz</span></b><div class="lane">{duck}</div></div>
            <div class="trk"><b>Efeitos</b><div class="lane">{fx_html}</div></div>
          </div>
          <div class="g2" style="align-items:start">
            <div class="sub" style="gap:2px">
              <b style="font-size:13px;padding-bottom:4px">Mixagem</b>
              <div class="kvs">
                <div class="k"><span class="muted">Trilha</span><span>Abismo lento · Pixabay</span></div>
                <div class="k"><span class="muted">Abaixa a trilha na voz</span><span>−18 dB</span></div>
                <div class="k"><span class="muted">Volume final</span><span>−14 LUFS · padrão do YouTube</span></div>
                <div class="k"><span class="muted">Efeitos no vídeo</span><span>9</span></div>
              </div>
            </div>
            <div class="sub" style="gap:6px">
              <b style="font-size:13px">Efeitos</b>
              <table class="tbl"><thead><tr><th>Tempo</th><th>Efeito</th><th>Licença</th></tr></thead><tbody>
                <tr><td class="num">0:01</td><td>Bolhas subindo</td><td>Freesound · CC0</td></tr>
                <tr><td class="num"><s>0:09</s></td><td><s>Passos na areia</s> <span class="tagx">tirado por você</span></td><td><s>CC0</s></td></tr>
                <tr><td class="num">0:21</td><td>Whoosh na troca de cena</td><td>Freesound · CC0</td></tr>
                <tr><td class="num">0:44</td><td>Estalo grave</td><td>Pixabay</td></tr>
              </tbody></table>
            </div>
          </div>
          <div class="dim">Música própria fica para depois. Por enquanto a trilha vem de banco com licença livre.</div>
{rodape("14:30", "Mudar o som não mexe em voz nem em imagem. Só a Montagem é refeita.")}'''
som_msgs = [
 msg('eu', 'Tira os passos, ficou engraçado demais.'),
 msg('ag', 'Tirei os passos da 0:09. Ficaram 9 efeitos no vídeo todo.', 'Efeitos v2 → v3'),
 msg('ag', 'A trilha abaixa 18 dB sempre que a voz fala. Se quiser a trilha mais presente, é só pedir.'),
]
som_aj = f'''            <div class="field"><span class="lbl">Quantidade de efeitos</span><div class="segctl" role="group" aria-label="Quantidade de efeitos"><button type="button">Poucos</button><button type="button" class="on">Médio</button><button type="button">Muitos</button></div></div>
            <div class="row" style="justify-content:space-between"><span style="font-size:13px">Abaixar a trilha na voz</span><input class="input" type="text" value="−18 dB" aria-label="Ducking" style="width:80px;text-align:center"></div>
            <div class="mini">{mini_sw('Só sons com licença livre')}</div>'''
w('ProducaoSom', tela('Som', 'Som', ok_badge('aprovado'), 'trilha, efeitos e volume',
  '<a class="btn sm ghost" href="Escritorio.dc.html">Ver no Escritório</a>', som_corpo, som_msgs, 'Peça uma mudança no som…', som_aj,
  ['Pixabay · Freesound', 'FFmpeg · mixagem', 'Abaixa a trilha na voz', 'Volume −14 LUFS'], som_css))

# ---------------- MONTAGEM ----------------
mon_css = '''.pl{position:relative;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:linear-gradient(160deg,#10243A,#08121C)}
.pl .cap{position:absolute;left:50%;bottom:16%;transform:translateX(-50%);font:700 26px 'Space Grotesk',sans-serif;color:#FFFFFF;text-shadow:0 2px 0 #000,0 0 12px rgba(0,0,0,.6);white-space:nowrap}
.pl .cap em{font-style:normal;color:#FFD34D}
.pl .ctr{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:10px;padding:8px 12px;background:linear-gradient(transparent,rgba(0,0,0,.6));font:500 12px Inter,sans-serif;color:#E5E8EB}
.pl .ctr .bar{flex:1;height:4px}
.vert{aspect-ratio:9/16;width:100%;border-radius:10px;overflow:hidden;position:relative;background:linear-gradient(170deg,#10243A,#08121C)}
.vert .cap{position:absolute;left:50%;top:62%;transform:translateX(-50%);font:700 15px 'Space Grotesk',sans-serif;color:#FFF;text-shadow:0 2px 0 #000;white-space:nowrap}
.vert .cap em{font-style:normal;color:#FFD34D}
.strip{display:flex;gap:2px;height:30px;border-radius:7px;overflow:hidden}
.strip span{flex:1}
.chap{display:grid;grid-template-columns:44px minmax(0,1fr);gap:8px;padding:6px 0;border-top:1px solid #23262B;font-size:13px}
.chap:first-child{border-top:0}
.chap .num{color:#7D858E}
.capst{display:flex;gap:6px;flex-wrap:wrap}'''
cores = ['#4CC38A','#6AA6F8','#4CC38A','#C9A2F2','#4CC38A','#6AA6F8','#4CC38A','#4CC38A','#6AA6F8','#4CC38A','#C9A2F2','#F2A93B','#4CC38A','#6AA6F8','#4CC38A','#4CC38A','#6AA6F8','#4CC38A','#4CC38A','#C9A2F2','#4CC38A','#6AA6F8','#4CC38A','#4CC38A']
strip = ''.join(f'<span style="background:{c};opacity:{.55 if i%2 else .8}"></span>' for i,c in enumerate(cores))
fish3 = '<svg viewBox="0 0 200 110" style="position:absolute;left:28%;top:16%;width:44%" aria-hidden="true"><ellipse cx="96" cy="52" rx="54" ry="26" fill="#C46A4F"/><path d="M148 52l34-20v40z" fill="#A9563F"/><circle cx="64" cy="44" r="6" fill="#FFF"/><circle cx="62" cy="44" r="3" fill="#111"/><path d="M80 74l-10 24M84 75l2 24M112 74l8 24M116 75l20 20" stroke="#A9563F" stroke-width="7" stroke-linecap="round"/><path d="M8 100h190" stroke="#2C4B66" stroke-width="3"/></svg>'
fish4 = '<svg viewBox="0 0 200 110" style="position:absolute;left:6%;top:30%;width:88%" aria-hidden="true"><ellipse cx="96" cy="52" rx="54" ry="26" fill="#C46A4F"/><path d="M148 52l34-20v40z" fill="#A9563F"/><circle cx="64" cy="44" r="6" fill="#FFF"/><circle cx="62" cy="44" r="3" fill="#111"/><path d="M80 74l-10 24M84 75l2 24M112 74l8 24M116 75l20 20" stroke="#A9563F" stroke-width="7" stroke-linecap="round"/></svg>'
mon_corpo = f'''          <div class="tabs" role="tablist" aria-label="Saídas"><a class="tab on" href="ProducaoMontagem.dc.html" role="tab" aria-selected="true">Longo · 8:41</a><a class="tab" href="ProducaoMontagem.dc.html" role="tab" aria-selected="false">Short 1 · 0:42</a><a class="tab" href="ProducaoMontagem.dc.html" role="tab" aria-selected="false">Short 2 · 0:38</a><a class="tab" href="ProducaoMontagem.dc.html" role="tab" aria-selected="false">Short 3 · 0:51</a></div>
          <div style="display:grid;grid-template-columns:minmax(0,1fr) 150px;gap:14px;align-items:start">
            <div style="display:flex;flex-direction:column;gap:10px;min-width:0">
              <div class="pl">{fish3}<span class="cap">ele não nada. ele <em>anda</em>.</span><div class="ctr"><button class="pbtn" type="button" aria-label="Tocar o vídeo" style="width:26px;height:26px">{PLAY}</button><span class="num">0:03</span><span class="bar"><span style="width:1%"></span></span><span class="num">8:41</span></div></div>
              <div class="strip" aria-label="Cenas na linha do tempo">{strip}</div>
              <div class="row" style="gap:14px;flex-wrap:wrap"><span class="dim"><i class="dot" style="background:#4CC38A"></i> animação do molde</span><span class="dim"><i class="dot" style="background:#6AA6F8"></i> banco</span><span class="dim"><i class="dot" style="background:#C9A2F2"></i> 3D</span><span class="dim"><i class="dot" style="background:#F2A93B"></i> IA paga</span></div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px"><div class="vert">{fish4}<span class="cap">ele <em>anda</em></span></div><span class="dim" style="text-align:center">Short 2 · prévia</span></div>
          </div>
          <div class="g2" style="align-items:start">
            <div class="sub" style="gap:10px">
              <b style="font-size:13px">Legenda</b>
              <div class="capst" role="group" aria-label="Estilo da legenda"><button class="btn sm" type="button" style="border-color:#F2A93B;background:#1B1913">Palavra por palavra</button><button class="btn sm ghost" type="button">Frase inteira</button><button class="btn sm ghost" type="button">Sem legenda</button></div>
              <div class="kvs"><div class="k"><span class="muted">Destaque</span><span>palavra-chave em amarelo</span></div><div class="k"><span class="muted">Tamanho</span><span>72 px · short 2: 60 px</span></div><div class="k"><span class="muted">Sincronia</span><span>tempo do Whisper</span></div></div>
            </div>
            <div class="sub" style="gap:6px">
              <div class="row" style="justify-content:space-between"><b style="font-size:13px">Capítulos automáticos</b><span class="tagx ok">vão na descrição</span></div>
              <div>
                <div class="chap"><span class="num">0:00</span><span>Esse peixe anda</span></div>
                <div class="chap"><span class="num">0:37</span><span>Por que andar e não nadar</span></div>
                <div class="chap"><span class="num">2:10</span><span>A nadadeira que virou perna</span></div>
                <div class="chap"><span class="num">4:25</span><span>A isca na cara</span></div>
                <div class="chap"><span class="num">7:50</span><span>Onde ele vive</span></div>
              </div>
            </div>
          </div>
          <div class="kvs sub" style="gap:0"><div class="k"><span class="muted">Render</span><span>Remotion · 1080p 30 fps · feito no seu computador, pelo Claude Code</span></div><div class="k"><span class="muted">Tempo</span><span>6 min o longo · 1 min cada short</span></div></div>
{rodape("15:10", "Qualquer mudança antes daqui (uma frase, uma cena, um efeito) refaz só a Montagem, sozinha.")}'''
mon_msgs = [
 msg('eu', 'A legenda tá grande no short 2.'),
 msg('ag', 'Diminuí de 72 para 60 px só no short 2. Os outros ficaram iguais.', 'Short 2 v1 → v2'),
 msg('ag', 'Vi também um texto encostando na borda na cena 22 desse short. Deixei anotado para o Pente-fino.'),
]
mon_aj = f'''            <div class="field"><label class="lbl" for="leg">Legenda padrão</label><select class="input select" id="leg"><option>Palavra por palavra</option></select></div>
            <div class="row" style="justify-content:space-between"><span style="font-size:13px">Shorts por vídeo</span><input class="input" type="text" value="3" aria-label="Shorts por vídeo" style="width:70px;text-align:center"></div>
            <div class="mini">{mini_sw('Capítulos automáticos')}{mini_sw('Reenquadrar cenas no vertical')}{mini_sw('Tela final com próximo vídeo')}</div>'''
w('ProducaoMontagem', tela('Montagem', 'Montagem', ok_badge('aprovada'), 'junta tudo, põe legenda e renderiza',
  '<a class="btn sm ghost" href="Escritorio.dc.html">Ver no Escritório</a>', mon_corpo, mon_msgs, 'Peça uma mudança na edição…', mon_aj,
  ['Remotion · monta e renderiza', 'Whisper · tempo das legendas', 'FFmpeg'], mon_css))

# ---------------- PENTE-FINO ----------------
pf_css = '''.pgs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.pgs a{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:10px;border:1px solid #2A2E34;background:#111316;text-decoration:none;color:#ECEEF0;font-size:13px;font-weight:600}
.pgs a .dim{font-weight:500}
.pgs a.w{border-color:#4A3A1F;background:#17150F}
.pgs a.d{border-color:#5A2F44;background:#1C1218}
.pg{border:1px solid #2A2E34;border-radius:12px;background:#111316;padding:14px;display:flex;flex-direction:column;gap:10px}
.pg.w{border-color:#4A3A1F}
.pg.d{border-color:#5A2F44}
.pg-h{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.pg-h b{font-size:14px}
.oks{display:flex;flex-wrap:wrap;gap:6px}
.safe{position:relative;aspect-ratio:9/16;width:110px;flex:none;border-radius:8px;overflow:hidden;background:linear-gradient(170deg,#10243A,#08121C)}
.safe .zone{position:absolute;left:8%;right:20%;top:12%;bottom:22%;border:1px dashed #4CC38A;border-radius:4px}
.safe .ui{position:absolute;right:4%;bottom:22%;display:flex;flex-direction:column;gap:6px}
.safe .ui i{width:12px;height:12px;border-radius:50%;background:rgba(255,255,255,.55);display:block}
.safe .txt{position:absolute;left:30%;top:40%;font:700 11px 'Space Grotesk',sans-serif;color:#FFD34D;white-space:nowrap;outline:1.5px solid #F07167;outline-offset:2px}
.dec{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.dec button{display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;padding:11px 12px;border-radius:10px;border:1px solid #2F333A;background:#16181B;color:#ECEEF0;font:600 13px Inter,sans-serif;cursor:pointer}
.dec button span{font-weight:400;font-size:12px;color:#A0A7AF}
.dec button.rec{border-color:#F2A93B;background:#1B1913}
.trail{display:flex;gap:6px;flex-wrap:wrap;align-items:center}'''
pf_status = '<span class="badge b-wait"><span class="pip wait pulse"></span>esperando você</span>'
pf_botoes = '<button class="btn sm" type="button">Corrigir o que der sozinho</button><button class="btn sm pri" type="button" aria-disabled="true" style="opacity:.55">Mandar para a Aprovação</button>'
pf_corpo = f'''          <div class="pgs" aria-label="Resumo do Pente-fino">
            <a href="#g-rot">Roteiro<span class="okc">✓ ok</span></a>
            <a class="w" href="#g-img">Imagem<span class="wc">1 aviso</span></a>
            <a href="#g-som">Som<span class="okc">✓ ok</span></a>
            <a class="d" href="#g-reg">Regras<span style="color:#FF8FB1">1 decisão sua</span></a>
            <a href="#g-mon">Monetização<span class="okc">✓ ok</span></a>
          </div>

          <div class="pg d" id="g-reg">
            <div class="pg-h"><b>Regras das plataformas</b><span class="badge" style="background:rgba(255,143,177,.14);color:#FFB3CB">decisão sua</span></div>
            <div style="font-size:14px;line-height:1.5">A <b>cena 12</b> foi gerada por IA e parece filmagem real: o peixe andando na areia. O YouTube pede para marcar <b>"conteúdo alterado ou sintético"</b> quando algo feito por IA parece real.</div>
            <div class="dec" role="group" aria-label="Decisão sobre a cena 12"><button class="rec" type="button">Marcar "conteúdo alterado"<span>Recomendado. Aparece um aviso na descrição do vídeo.</span></button><button type="button">Não precisa<span>Só se a cena for claramente uma ilustração.</span></button></div>
            <div class="oks"><span class="tagx ok">✓ título bate com o vídeo</span><span class="tagx ok">✓ sem promessa de resultado</span><span class="tagx ok">✓ sem palavrão</span><span class="tagx ok">✓ não parece feito para crianças</span></div>
          </div>

          <div class="pg w" id="g-img">
            <div class="pg-h"><b>Imagem</b><span class="badge b-wait">1 aviso · dá para corrigir sozinho</span></div>
            <div class="row" style="align-items:flex-start;gap:14px">
              <div class="safe" aria-label="Short 2, cena 22, com a área segura marcada"><span class="zone"></span><span class="ui"><i></i><i></i><i></i></span><span class="txt">DUAS NADADEIRAS</span></div>
              <div style="display:flex;flex-direction:column;gap:10px;min-width:0">
                <div style="font-size:14px;line-height:1.5"><b>Short 2, cena 22:</b> o texto "DUAS NADADEIRAS" passa da área segura. No celular, os botões de curtir e comentar ficam por cima.</div>
                <div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn sm pri" type="button">Corrigir sozinho</button><button class="btn sm ghost" type="button">Ver a cena</button><button class="btn sm ghost" type="button">Ignorar</button></div>
                <div class="oks"><span class="tagx ok">✓ nenhuma marca d'água de banco</span><span class="tagx ok">✓ 38 cenas em 1080p</span><span class="tagx ok">✓ nada piscando rápido</span></div>
              </div>
            </div>
          </div>

          <div class="g3" style="align-items:start">
            <div class="pg" id="g-rot"><div class="pg-h"><b>Roteiro</b><span class="okc" style="font-weight:600">✓</span></div><div class="chk"><span class="i ok">✓</span><span>14 fatos com fonte. 1 foi corrigido na estação Roteiro.</span></div><div class="chk"><span class="i ok">✓</span><span>Gancho em 5 s, sem frases de IA.</span></div></div>
            <div class="pg" id="g-som"><div class="pg-h"><b>Som</b><span class="okc" style="font-weight:600">✓</span></div><div class="chk"><span class="i ok">✓</span><span>−14 LUFS. Nenhuma palavra cortada.</span></div><div class="chk"><span class="i ok">✓</span><span>Trilha e 9 efeitos com licença livre.</span></div></div>
            <div class="pg" id="g-mon"><div class="pg-h"><b>Monetização</b><span class="okc" style="font-weight:600">✓</span></div><div class="chk"><span class="i ok">✓</span><span>Repetição: 8% (limite 30%).</span></div><div class="chk"><span class="i ok">✓</span><span>Não é "conteúdo inautêntico": roteiro próprio, narração e estrutura diferente dos últimos 5.</span></div><div class="chk"><span class="i ok">✓</span><span>Seguro para anunciantes. 38 de 38 cenas com licença anotada.</span></div></div>
          </div>

          <div class="sub" style="gap:8px">
            <b style="font-size:13px">O Pente-fino passou por todas as estações</b>
            <div class="trail"><span class="tagx ok">Pauta ✓</span><span class="tagx ok">Roteiro ✓ · 1 fato corrigido</span><span class="tagx ok">Voz ✓ · 2 pronúncias</span><span class="tagx ok">Visual ✓</span><span class="tagx ok">Som ✓</span><span class="tagx ok">Montagem ✓</span><span class="tagx w">Final · 2 itens</span></div>
            <div class="dim">Depois de cada estação ele faz uma conferência rápida. Aqui no fim, assiste ao vídeo inteiro.</div>
          </div>

          <div class="foot2">
            <span class="dim" style="font-size:13px">Quando você decidir a cena 12 e o aviso da cena 22 for resolvido, o vídeo vai para a Aprovação.</span>
            <a class="btn sm" href="Aprovacao.dc.html">Ver na Aprovação</a>
          </div>'''
pf_msgs = [
 msg('ag', 'Achei 2 coisas. Uma eu corrijo sozinho: o texto na borda. A outra é decisão sua: a cena 12 parece real.'),
 msg('eu', 'Por que a cena 12 precisa de aviso?'),
 msg('ag', 'Porque mostra um animal de verdade fazendo algo que parece filmado, e foi feito por IA. Sem a marca, se alguém denunciar, o vídeo pode perder a monetização. Com a marca, só aparece um aviso na descrição.'),
]
pf_aj = '''            <div class="kvs">
              <div class="k"><span>Roteiro</span><span class="wc" style="font-weight:600">segurar</span></div>
              <div class="k"><span>Imagem</span><span class="muted">só avisar</span></div>
              <div class="k"><span>Som</span><span class="muted">só avisar</span></div>
              <div class="k"><span>Regras</span><span class="wc" style="font-weight:600">segurar</span></div>
              <div class="k"><span>Monetização</span><span class="wc" style="font-weight:600">segurar</span></div>
            </div>
            <div class="dim">"Segurar" não deixa o vídeo seguir até você ver.</div>
            <a class="ask-link" href="Configuracoes.dc.html">Todos os ajustes em Configurações →</a>'''
w('Producao', tela('Pente', 'Pente-fino', pf_status, 'conferiu o vídeo inteiro às 15:12', pf_botoes, pf_corpo, pf_msgs, 'Pergunte por que ele avisou…', pf_aj,
  ['Claude · Inspetor', 'Playwright · quadros e área segura', 'Whisper · confere a fala', 'FFmpeg · volume', 'Wikipedia · fatos', 'Anti-repetição'], pf_css))
