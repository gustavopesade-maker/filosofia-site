import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from estacoes_base import ag, COR, ICON
OUT = sys.argv[1]
VOCE = '<span class="av" style="width:34px;height:34px;border-radius:50%;background:#2F3A4A;color:#CFE0F7;font-size:11px">você</span>'
ASSIST = ag('Coord').replace('style="--c:#ECEEF0"','style="--c:#F2A93B"')
TEMA = {'peixe':'#FFD34D','rato':'#C9A2F2','polvo':'#F07167','canal':'#7D858E'}
def tema(t, nome):
    return f'<span class="chip"><i class="dot" style="background:{TEMA[t]}"></i>{nome}</span>'
def row(h, av, quem, oque, det, tm, ver='', acts='', cls=''):
    v = f'<span class="tagx v">{ver}</span>' if ver else '<span></span>'
    return f'''            <div class="hrow{cls}"><span class="num hh">{h}</span>{av}<div style="min-width:0"><div class="what"><b>{quem}</b> {oque}</div><div class="dim">{det}</div></div>{tm}{v}<div class="row acts" style="gap:6px;justify-content:flex-end">{acts}</div></div>'''
B = lambda t, cls='ghost': f'<button class="btn sm {cls}" type="button" style="min-height:30px;padding:0 10px">{t}</button>'
LOCK = '<span class="locked"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>publicado</span>'
P = tema('peixe','O peixe que anda'); R = tema('rato','O rato-toupeira'); O = tema('polvo','O polvo'); C = tema('canal','Canal')
diff = '''            <div class="diff" aria-label="Diferença entre v1 e v2 do roteiro">
              <div class="row" style="justify-content:space-between"><b style="font-size:13px">Roteiro do rato-toupeira · cena 1</b><span class="dim">v1 → v2</span></div>
              <div class="dl del">− Esse é o bicho mais estranho que você vai ver hoje.</div>
              <div class="dl add">+ Pimenta não arde nesse rato. E não é só a pimenta.</div>
              <div class="dim">Desfazer volta a v1. Como a Voz ainda não começou, nada mais precisa ser refeito.</div>
            </div>'''
hoje = [
 row('15:12', ag('Pente'), 'Inspetor', 'conferiu o vídeo inteiro: 1 aviso e 1 decisão sua', 'Pente-fino final', P, '', '<a class="btn sm" href="Producao.dc.html" style="min-height:30px;padding:0 10px">Abrir</a>', ' pend'),
 row('15:04', ag('Montagem'), 'Editor', 'diminuiu a legenda do short 2 de 72 para 60 px', 'você pediu na estação Montagem', P, 'Short 2 v1 → v2', B('Ver diferença')+B('Desfazer')),
 row('14:41', VOCE, 'Você', 'aprovou a estação Som', '', P, '', ''),
 row('14:28', ag('Som'), 'Sonoplasta', 'tirou o efeito "passos" da 0:09', 'você pediu: "ficou engraçado demais"', P, 'Efeitos v2 → v3', B('Ver diferença')+B('Desfazer')),
 row('13:52', ag('Visual'), 'Diretor de arte', 'gerou a cena 12 com IA · US$ 0,40', 'gasto aprovado por você · desfazer não devolve o crédito', P, 'Cena 12 v1', B('Ver diferença')+B('Desfazer')),
 row('13:10', ag('Voz'), 'Narrador', 'refez a frase 12, 10% mais devagar', 'só esta frase mudou', P, 'Frase 12 v1 → v2', B('Ver diferença')+B('Desfazer')),
 row('12:40', ag('Roteiro'), 'Roteirista', 'trocou o gancho do roteiro', 'você pediu: "começa pela dor"', R, 'Roteiro v1 → v2', B('Ver diferença','')+B('Desfazer'), ' open'),
 diff,
 row('11:38', VOCE, 'Você', 'mudou o texto da cena 5 do roteiro', '<span class="casc">cascata: refez 1 frase de voz e 1 cena; o resto ficou</span>', P, 'Roteiro v2 → v3', B('Ver diferença')+B('Desfazer')),
 row('10:55', ag('Pauta'), 'Pauteiro', 'trocou o ângulo do polvo para "três corações"', 'desfeito por você às 11:00', O, 'Pauta v1 → v2', '<span class="dim">desfeito</span>', ' undone'),
]
ontem = [
 row('18:00', ASSIST, 'Assistente', 'publicou "O peixe-bolha não é feio" no YouTube', 'com seu OK · para tirar do ar, só no YouTube Studio', C, '', LOCK),
 row('16:30', ASSIST, 'Assistente', 'moveu "A lula-vampiro" de sexta para sábado no Calendário', 'você pediu no chat', C, '', B('Desfazer')),
 row('09:12', ag('Pauta'), 'Pauteiro', 'segurou a ideia "Os bichos que quase não envelhecem"', '72% parecido com "O tubarão que vive 400 anos", já pronto', C, '', B('Ver o parecido')),
]
html = f'''<style>
.hfilt{{display:flex;gap:10px;flex-wrap:wrap;align-items:center}}
.hfilt .input{{width:auto;min-width:170px}}
.hgrp{{font-size:11px;font-weight:600;letter-spacing:.09em;text-transform:uppercase;color:#7D858E;padding:10px 0 4px}}
.hrow{{display:grid;grid-template-columns:46px 34px minmax(0,1fr) 170px 130px 230px;gap:12px;align-items:center;padding:11px 0;border-top:1px solid #23262B}}
.hrow .hh{{font-size:13px;color:#A0A7AF}}
.hrow .what{{font-size:13px;line-height:1.45}}
.hrow .what b{{font-weight:600}}
.hrow .tagx{{justify-self:start}}
.hrow .chip{{justify-self:start;max-width:100%;overflow:hidden;text-overflow:ellipsis}}
.hrow.undone .what,.hrow.undone .tagx{{text-decoration:line-through;color:#7D858E}}
.hrow.undone .ag{{opacity:.5}}
.hrow.pend{{background:rgba(242,169,59,.05);box-shadow:inset 2px 0 0 #F2A93B;padding-left:8px;margin-left:-8px}}
.hrow.open{{border-bottom:0}}
.casc{{color:#D9C9A8}}
.locked{{font-size:12px;color:#A0A7AF;display:inline-flex;align-items:center;gap:6px}}
.diff{{margin:0 0 10px 92px;padding:12px 14px;border-radius:11px;border:1px solid #2C3D55;background:#111316;display:flex;flex-direction:column;gap:6px}}
.dl{{font:13px/1.5 'Space Grotesk',Inter,sans-serif;padding:5px 9px;border-radius:7px}}
.dl.del{{background:rgba(240,113,103,.10);color:#F6A19A;text-decoration:line-through}}
.dl.add{{background:rgba(76,195,138,.10);color:#7DD9AC}}
.hsum{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}}
.hsum .card{{padding:16px;gap:4px}}
</style>
      <div class="card-h">
        <div>
          <h1 class="h1">Histórico</h1>
          <div class="muted">Tudo o que você, o Assistente e os agentes fizeram. Dá para ver a diferença e desfazer até a publicação.</div>
        </div>
        <a class="btn" href="Escritorio.dc.html">Ver no Escritório</a>
      </div>

      <div class="hsum">
        <div class="card"><span class="dim">Hoje</span><b class="stat" style="font-size:26px">23 ações</b><span class="dim">17 dos agentes · 6 suas</span></div>
        <div class="card"><span class="dim">Desfeitas</span><b class="stat" style="font-size:26px">2</b><span class="dim">nada foi perdido: as versões ficam guardadas</span></div>
        <div class="card"><span class="dim">Pedindo seu OK</span><b class="stat" style="font-size:26px;color:#F7C576">2</b><span class="dim">Inspetor (peixe) · Roteirista (rato)</span></div>
        <div class="card"><span class="dim">Gasto hoje</span><b class="stat" style="font-size:26px">US$ 0,80</b><span class="dim">de US$ 10 no mês</span></div>
      </div>

      <section class="card" aria-label="Ações">
        <div class="hfilt">
          <div class="segctl" role="group" aria-label="Quem fez"><button type="button" class="on">Todos</button><button type="button">Agentes</button><button type="button">Assistente</button><button type="button">Você</button></div>
          <select class="input select" aria-label="Tema"><option>Todos os temas</option></select>
          <select class="input select" aria-label="Tipo"><option>Todos os tipos</option></select>
          <label class="ck" style="font-size:13px;margin-left:auto"><input type="checkbox">Só o que dá para desfazer</label>
        </div>
        <div>
          <div class="hgrp">Hoje · 2 de dezembro</div>
{chr(10).join(hoje)}
          <div class="hgrp" style="padding-top:18px">Ontem</div>
{chr(10).join(ontem)}
        </div>
        <a class="ask-link" href="Historico.dc.html">Carregar dias anteriores →</a>
      </section>

      <section class="card" aria-label="Como o desfazer funciona" style="gap:10px">
        <h2 class="h2">Como o desfazer funciona</h2>
        <div class="g3">
          <div class="sub"><b style="font-size:13px">Volta a versão anterior</b><div class="muted" style="font-size:13px">Toda mudança vira uma versão nova (v1, v2, v3). Desfazer volta para a anterior, sem apagar nenhuma.</div></div>
          <div class="sub"><b style="font-size:13px">Refaz só o que dependia</b><div class="muted" style="font-size:13px">Se uma frase do roteiro volta, só a voz e a cena daquela frase são refeitas. A Usina mostra antes o que vai mudar.</div></div>
          <div class="sub"><b style="font-size:13px">O que não volta</b><div class="muted" style="font-size:13px">Crédito gasto em IA paga não volta. Vídeo publicado só sai do ar na própria plataforma, com seu OK.</div></div>
        </div>
      </section>

      <div class="behind" aria-label="Ferramentas por trás desta tela">
        <span class="dim" style="font-weight:600">Por trás desta tela:</span>
        <span class="tool">Versões de cada estação</span><span class="tool">Cascata · refaz só o que depende</span><span class="tool">Registro do Assistente e dos agentes</span>
      </div>
'''
open(os.path.join(OUT,'Historico.html'),'w',encoding='utf-8').write(html)
print('ok Historico')
