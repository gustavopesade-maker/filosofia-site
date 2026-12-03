import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from estacoes_base import ag, COR, ICON
OUT = sys.argv[1]
st_nomes = [('Pauta','Pauta'),('Roteiro','Roteiro'),('Voz','Voz'),('Visual','Visual'),('Som','Som'),('Montagem','Montagem'),('Pente','Pente-fino')]
paradas = {'Pauta','Roteiro'}
stops = ''.join(f'<span class="stp{" on" if k in paradas else ""}"><span class="sd" style="--c:{COR[k]}"></span>{n}{"<b>para</b>" if k in paradas else ""}</span>' for k,n in st_nomes) + '<span class="stp on"><span class="sd" style="--c:#F2A93B"></span>Aprovação<b>para</b></span>'
html = f'''<style>
.nt{{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}}
.crumb{{font-size:13px;color:#7D858E;display:flex;gap:8px;align-items:center}}
.crumb a{{color:#A0A7AF;text-decoration:none}}
.stepn{{display:inline-flex;width:24px;height:24px;border-radius:50%;align-items:center;justify-content:center;background:#262A30;color:#ECEEF0;font:600 12px 'Space Grotesk',sans-serif;flex:none}}
.opt2{{display:grid;grid-template-columns:1fr 1fr;gap:10px}}
.opt{{display:flex;gap:12px;align-items:flex-start;padding:14px;border-radius:12px;border:1px solid #2F333A;background:#111316;text-align:left;color:#ECEEF0;font:inherit;cursor:pointer}}
.opt.on{{border-color:#F2A93B;background:#1B1913;box-shadow:0 0 0 1px #F2A93B inset}}
.opt b{{display:block;font-size:14px;margin-bottom:3px}}
.opt .muted{{font-size:12px;line-height:1.45}}
.opt .rd{{width:16px;height:16px;border-radius:50%;border:2px solid #4A4F57;flex:none;margin-top:2px;box-sizing:border-box}}
.opt.on .rd{{border:5px solid #F2A93B}}
.drop{{display:flex;align-items:center;justify-content:center;gap:10px;padding:16px;border:1.5px dashed #3A3F47;border-radius:11px;color:#A0A7AF;font-size:13px}}
.file{{display:grid;grid-template-columns:36px minmax(0,1fr) 190px 32px;gap:12px;align-items:center;padding:9px 0;border-top:1px solid #23262B;font-size:13px}}
.file:first-child{{border-top:0}}
.fic{{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;background:#1F2328;color:#C9CED3}}
.file .input{{min-height:34px;padding:6px 10px;font-size:13px}}
.x{{width:32px;height:32px;border-radius:8px;border:0;background:transparent;color:#7D858E;cursor:pointer;font-size:16px}}
.rad{{display:flex;flex-direction:column;gap:8px}}
.rad label{{display:flex;gap:10px;align-items:flex-start;font-size:13px;cursor:pointer}}
.rad input{{accent-color:#F2A93B;width:16px;height:16px;margin:2px 0 0;flex:none}}
.pscore{{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:11px;border:1px solid #3A2F4A;background:#15121B}}
.pscore .n{{font:600 30px 'Space Grotesk',sans-serif;color:#C9A2F2;line-height:1}}
.opt3{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}}
.opt3 .opt{{flex-direction:column;gap:6px}}
.opt3 .opt .row{{gap:8px}}
.stops{{display:flex;flex-wrap:wrap;gap:6px}}
.stp{{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;border:1px solid #2A2E34;background:#111316;font-size:12px;color:#7D858E}}
.stp .sd{{width:8px;height:8px;border-radius:50%;background:var(--c)}}
.stp.on{{color:#ECEEF0;border-color:#4A3A1F;background:#1B1913}}
.stp b{{font-size:10px;font-weight:700;color:#1A1204;background:#F2A93B;border-radius:999px;padding:0 6px;line-height:16px}}
.cks{{display:flex;flex-wrap:wrap;gap:16px}}
.cks .ck{{font-size:13px}}
.fpan{{display:flex;flex-direction:column;gap:12px}}
[hidden]{{display:none!important}}
</style>
      <div class="ph">
        <div style="display:flex;flex-direction:column;gap:6px">
          <div class="crumb"><a href="Producao.dc.html">Produção</a><span>/</span><span>Novo tema</span></div>
          <h1 class="h1">Novo tema</h1>
          <div class="muted">Diga de onde vem o material, qual é o tema e onde a Usina deve parar para você ver.</div>
        </div>
      </div>

      <div class="nt">
        <div style="display:flex;flex-direction:column;gap:16px;min-width:0">
          <section class="card" aria-label="Como começar">
            <div class="row" style="gap:10px"><span class="stepn">1</span><h2 class="h2">Como começar</h2></div>
            <div class="opt2" role="radiogroup" aria-label="Origem do material">
              <button class="opt" type="button" role="radio" aria-checked="false"><span class="rd"></span><span><b>Do zero</b><span class="muted">A Usina pesquisa, escreve, narra e cria as imagens.</span></span></button>
              <button class="opt on" type="button" role="radio" aria-checked="true"><span class="rd"></span><span><b>Com meus arquivos</b><span class="muted">Você manda gravações, fotos ou vídeos. A Usina edita tudo no estilo do molde.</span></span></button>
            </div>
            <div class="drop"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>Arraste arquivos aqui ou <a href="NovoTema.dc.html">escolha no computador</a></div>
            <div>
              <div class="file"><span class="fic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg></span><div style="min-width:0"><b>gravacao-aquario.mp4</b><div class="dim">4:12 · 1080p · com som</div></div><select class="input select" aria-label="O que é este arquivo"><option>Gravação com fala</option></select><button class="x" type="button" aria-label="Tirar arquivo">×</button></div>
              <div class="file"><span class="fic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg></span><div style="min-width:0"><b>fotos-mergulho</b><div class="dim">14 imagens</div></div><select class="input select" aria-label="O que é este arquivo"><option>Imagens de apoio</option></select><button class="x" type="button" aria-label="Tirar arquivo">×</button></div>
              <div class="file"><span class="fic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg></span><div style="min-width:0"><b>violao-calmo.mp3</b><div class="dim">2:40 · gravado por você</div></div><select class="input select" aria-label="O que é este arquivo"><option>Música de fundo</option></select><button class="x" type="button" aria-label="Tirar arquivo">×</button></div>
            </div>
            <div class="sub">
              <span class="lbl">Quem narra</span>
              <div class="rad" role="radiogroup" aria-label="Quem narra">
                <label><input type="radio" name="narra" checked><span><b>Minha fala da gravação</b><span class="dim" style="display:block">A Usina transcreve, tira pausas e erros, e o Roteirista organiza no formato do molde.</span></span></label>
                <label><input type="radio" name="narra"><span><b>A voz do canal</b><span class="dim" style="display:block">Uso só as imagens. O Roteirista escreve e o Narrador narra.</span></span></label>
              </div>
            </div>
            <div class="dim">Com seus arquivos, o Diretor de arte usa o seu material primeiro e só completa com o banco quando faltar.</div>
          </section>

          <section class="card" aria-label="Tema">
            <div class="row" style="gap:10px;justify-content:space-between;flex-wrap:wrap"><div class="row" style="gap:10px"><span class="stepn">2</span><h2 class="h2">Tema</h2></div><button class="btn sm" type="button">{ag('Pauta').replace('style="--c:#C9A2F2"','style="--c:#C9A2F2;width:22px;height:22px"').replace('width="17" height="17"','width="13" height="13"')}Pedir ideias ao Pauteiro</button></div>
            <div class="field"><label class="lbl" for="tema">Sobre o que é o vídeo</label><input class="input" id="tema" type="text" value="Por que é o cavalo-marinho macho que fica grávido"></div>
            <div class="pscore"><span class="n">8,2</span><div style="min-width:0"><b style="font-size:13px">Nota do Pauteiro</b><div class="dim" style="font-size:12px">Boa procura, pouca concorrência em português e 4% parecido com outro vídeo do canal. Ângulo sugerido: <b style="color:#ECEEF0">"É o pai que dá à luz. E isso tem uma vantagem."</b></div></div><button class="btn sm ghost" type="button">Usar ângulo</button></div>
            <div class="field"><label class="lbl" for="ang">Ângulo (opcional)</label><input class="input" id="ang" type="text" placeholder="O que deixa esse tema diferente"></div>
          </section>

          <section class="card" aria-label="Formato">
            <div class="row" style="gap:10px"><span class="stepn">3</span><h2 class="h2">Formato</h2></div>
            <div class="opt3" role="radiogroup" aria-label="O que produzir">
              <button class="opt" type="button" role="radio" aria-checked="false" aria-controls="fmt-ls"><span class="row"><span class="rd"></span><b style="margin:0">Longo + shorts</b></span><span class="muted">Um vídeo longo e shorts tirados dele.</span><span class="tagx w" style="align-self:flex-start">padrão do canal</span></button>
              <button class="opt on" type="button" role="radio" aria-checked="true" aria-controls="fmt-ss"><span class="row"><span class="rd"></span><b style="margin:0">Só shorts</b></span><span class="muted">Só vídeos verticais curtos. Para quem posta só no TikTok, Shorts ou Reels.</span></button>
              <button class="opt" type="button" role="radio" aria-checked="false" aria-controls="fmt-sl"><span class="row"><span class="rd"></span><b style="margin:0">Só longo</b></span><span class="muted">Só o vídeo longo. Shorts dá para pedir depois.</span></button>
            </div>
            <div class="fpan" id="fmt-ls" hidden>
              <div class="g2">
                <div class="field"><label class="lbl" for="mol">Molde</label><select class="input select" id="mol"><option>Bicho estranho · explicação</option></select></div>
                <div class="field"><label class="lbl" for="dur2">Duração do longo</label><select class="input select" id="dur2"><option>8 a 10 minutos</option></select></div>
                <div class="field"><label class="lbl" for="nsh">Shorts tirados do longo</label><select class="input select" id="nsh"><option>3 shorts</option></select></div>
                <div class="field"><label class="lbl" for="dsh">Duração de cada short</label><select class="input select" id="dsh"><option>até 50 segundos</option></select></div>
              </div>
              <div class="dim">Cada short usa um pedaço do longo, ganha um gancho próprio de 2 segundos e termina chamando para o vídeo completo.</div>
            </div>
            <div class="fpan" id="fmt-ss">
              <div class="g2">
                <div class="field"><label class="lbl" for="mol2">Molde</label><select class="input select" id="mol2"><option>Bicho estranho · short vertical</option></select></div>
                <div class="field"><label class="lbl" for="nsh2">Quantos shorts</label><select class="input select" id="nsh2"><option>3 shorts</option></select></div>
                <div class="field"><label class="lbl" for="dsh2">Duração de cada</label><select class="input select" id="dsh2"><option>30 a 45 segundos</option></select></div>
                <div class="field"><span class="lbl">Como os shorts se ligam</span><div class="segctl" role="group" aria-label="Como os shorts se ligam"><button type="button">Soltos</button><button type="button" class="on">Série: Parte 1, 2, 3</button></div></div>
              </div>
              <div class="dim">Sem vídeo longo. O Roteirista escreve cada short inteiro para a tela vertical, com gancho nos 2 primeiros segundos. Na série, cada parte termina chamando a próxima; soltos terminam chamando para seguir o canal. A Montagem faz só 9:16.</div>
            </div>
            <div class="fpan" id="fmt-sl" hidden>
              <div class="g2">
                <div class="field"><label class="lbl" for="mol3">Molde</label><select class="input select" id="mol3"><option>Bicho estranho · explicação</option></select></div>
                <div class="field"><label class="lbl" for="dur3">Duração do longo</label><select class="input select" id="dur3"><option>8 a 10 minutos</option></select></div>
              </div>
              <div class="dim">Sem shorts agora. Se o vídeo for bem, dá para pedir shorts dele depois, na Aprovação ou ao Assistente.</div>
            </div>
            <div class="field"><span class="lbl">Onde publica</span><div class="cks"><label class="ck"><input type="checkbox" checked>YouTube</label><label class="ck"><input type="checkbox" checked>TikTok (rascunho)</label><label class="ck"><input type="checkbox" checked>Capa</label></div></div>
          </section>

          <section class="card" aria-label="Onde parar">
            <div class="row" style="gap:10px"><span class="stepn">4</span><h2 class="h2">Onde parar para você ver</h2></div>
            <div class="opt3" role="radiogroup" aria-label="Modo de parada">
              <button class="opt" type="button" role="radio" aria-checked="false"><span class="row"><span class="rd"></span><b style="margin:0">Automático</b></span><span class="muted">Para só no fim, na Aprovação. Bom para temas que você já confia.</span></button>
              <button class="opt on" type="button" role="radio" aria-checked="true"><span class="row"><span class="rd"></span><b style="margin:0">Revisar o principal</b></span><span class="muted">Para na Pauta e no Roteiro, onde mais muda o vídeo.</span><span class="tagx w" style="align-self:flex-start">padrão do canal</span></button>
              <button class="opt" type="button" role="radio" aria-checked="false"><span class="row"><span class="rd"></span><b style="margin:0">Controle total</b></span><span class="muted">Para em todas as 7 estações. Você aprova cada uma.</span></button>
            </div>
            <div class="stops" aria-label="Onde este tema vai parar">{stops}</div>
            <div class="dim">Em qualquer modo, o Pente-fino segura o vídeo sozinho se achar um problema sério. Você pode mudar o modo no meio da produção.</div>
          </section>
        </div>

        <aside style="display:flex;flex-direction:column;gap:16px;min-width:0" aria-label="Resumo">
          <section class="card" style="padding:16px">
            <h2 class="h2" style="font-size:15px">Resumo</h2>
            <div class="kvs">
              <div class="k"><span class="muted">Começa com</span><span>seus 3 arquivos</span></div>
              <div class="k" data-quando="fmt-ls" hidden><span class="muted">Sai</span><span>1 longo + 3 shorts</span></div>
              <div class="k" data-quando="fmt-ss"><span class="muted">Sai</span><span>3 shorts em série · 9:16</span></div>
              <div class="k" data-quando="fmt-sl" hidden><span class="muted">Sai</span><span>1 vídeo longo</span></div>
              <div class="k"><span class="muted">Narração</span><span>sua fala</span></div>
              <div class="k"><span class="muted">Para em</span><span>Pauta, Roteiro, Aprovação</span></div>
              <div class="k"><span class="muted">Custo previsto</span><span>US$ 0 · IA paga só com OK</span></div>
              <div class="k" data-quando="fmt-ls" hidden><span class="muted">Até a Aprovação</span><span>cerca de 40 min</span></div>
              <div class="k" data-quando="fmt-ss"><span class="muted">Até a Aprovação</span><span>cerca de 20 min</span></div>
              <div class="k" data-quando="fmt-sl" hidden><span class="muted">Até a Aprovação</span><span>cerca de 35 min</span></div>
            </div>
            <button class="btn pri" type="button">Começar agora</button>
            <button class="btn" type="button">Salvar na fila</button>
            <div class="dim">Na fila, ele começa sozinho quando a linha estiver livre.</div>
          </section>
          <section class="card" style="padding:16px;gap:10px">
            <b style="font-size:13px">Ou peça ao Assistente</b>
            <div class="ask"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg><input type="text" aria-label="Pedir ao Assistente" placeholder="faz um vídeo com estes arquivos…"><button class="btn sm pri" type="button">Enviar</button></div>
          </section>
        </aside>
      </div>

      <div class="behind" aria-label="Ferramentas por trás desta tela">
        <span class="dim" style="font-weight:600">Por trás desta tela:</span>
        <span class="tool">Pauteiro · nota do tema</span><span class="tool">Whisper · transcreve sua gravação</span><span class="tool">FFmpeg · corta pausas</span><span class="tool">Moldes · Remotion</span><span class="tool">Fila da Produção</span>
      </div>
'''
open(os.path.join(OUT,'NovoTema.html'),'w',encoding='utf-8').write(html)
print('ok NovoTema')
