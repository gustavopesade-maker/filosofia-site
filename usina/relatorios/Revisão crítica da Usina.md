# Revisão crítica da Usina

**Data:** 3 de dezembro de 2026
**O que foi revisado:** o documento "Planejamento da plataforma de vídeos" inteiro (versão 36, de 2/12/2026) e o código das 23 telas do protótipo. Também levei em conta a opção nova que está sendo criada agora: cada canal e cada tema escolhe entre "longo + shorts", "só shorts" e "só longo".
**Como foi feito:** primeiro um *premortem* (imaginar que o projeto já fracassou e perguntar por quê). Depois um "ataque" ao plano, área por área. Os fatos externos foram conferidos na web em dezembro de 2026, com links no fim. Não consegui abrir direto as páginas de ajuda do Google e o site de desenvolvedores do TikTok, porque este ambiente bloqueia esses endereços. Esses fatos vieram de resumos de busca dessas mesmas páginas e de notícias. Onde ainda vale conferir, está marcado **(confirmar)**.

O plano é bom em várias coisas. Nada vai ao ar sem o seu OK. Cada fato tem fonte e cada som tem licença. Há anti-slop, histórico com desfazer, e o plano já sabe da auditoria da API do YouTube. Esta revisão não repete o que já está bom: ela procura o que pode derrubar o projeto.

---

## Se eu fosse você, mudaria estas 5 coisas primeiro

1. **Postar antes de construir.** Crie uma "Fase 0" de 2 a 3 semanas, sem telas. Use o Claude Code no terminal e 3 ou 4 scripts: roteiro, voz, render no Remotion e um pacote para subir no YouTube Studio. Use 1 molde e 1 voz, e publique de 8 a 10 vídeos. Só depois construa as telas, e só para os passos que mais doeram. Hoje a Fase 1 sozinha tem umas 15 peças grandes antes do primeiro vídeo ir ao ar. Esse é o motivo mais provável de a Usina morrer.

2. **Trocar "volume" por "assinatura própria".** Molde fixo + voz de IA + imagem de banco + muitos vídeos por semana é exatamente o perfil que o YouTube não paga. A política de "conteúdo inautêntico" foi detalhada em julho de 2026. Além disso, **a partir de 1º/2/2027, a entrada no Programa de Parcerias dobra**: 1.000 inscritos e 8.000 horas assistidas em 12 meses, ou 20 milhões de views de Shorts em 90 dias. A receita dos Shorts passa a exigir 10 milhões de views em 90 dias. Isso muda a conta de canal novo e mata a ideia de ganhar dinheiro com canal "só shorts" no YouTube. Faça menos vídeos e coloque em cada um algo que só você tem: a sua voz, filmagens suas, a sua opinião, uma série com personagem fixo.

3. **A linha de montagem tem de ser código, não conversa.** Um "maestro" em código comum deve guiar os passos, na ordem, com pontos de retomada. A IA entra só onde precisa pensar: pauta, roteiro, escolha de cenas e revisão. Voz, som e montagem são programas. Guarde cada resultado com uma "impressão digital" do que o gerou. Assim a cascata, o desfazer e a retomada depois de uma queda ficam simples e baratos. Escritório 2D, Cortes, moldes criados a partir de referência e Explorar nicho saem do caminho até o primeiro mês de postagens.

4. **Separar quem lê a internet de quem pode agir.** O agente que lê Reddit, Wikipedia, páginas do TikTok, transcrições de outros canais ou documentação de API não pode ter acesso a publicar, agendar, apagar, gastar crédito, ver chaves ou usar o terminal. Publicar, agendar e gastar devem passar por um botão que só você clica, travado no código, e não por um "posso?" que a própria IA pergunta. Corte, ou deixe só manual, o recurso "mande o link da documentação que ele liga a API sozinho".

5. **Medir antes de prometer, e registrar licenças desde o 1º vídeo.** Faça um "teste de bancada" com 1 tema real: quanto tempo leva, quanto da cota do Claude gasta, quanto custa a voz, quanto demora o render e quanto disco ocupa. Guarde a prova da licença de cada música, imagem e som (link, data, print da licença). Use trilha só de fontes seguras contra o Content ID, como a Biblioteca de Áudio do YouTube. Short com mais de 1 minuto e qualquer reclamação de direitos fica bloqueado no mundo todo.

---

## Premortem: é meados de 2027 e a Usina foi abandonada. Por quê?

A lista está em ordem de probabilidade × impacto, do mais provável e grave ao menos provável.

| # | O que aconteceu | Probabilidade | Impacto | Primeiro sinal de alerta | Como evitar |
|---|---|---|---|---|---|
| 1 | **Construir virou o projeto.** Meses montando 23 telas, 7 agentes, cascata e desfazer, com pouquíssimos vídeos postados. A plataforma antiga foi deixada de lado antes de a nova funcionar. | Alta | Muito alto | Passaram 3 semanas e nenhum vídeo novo foi ao ar | Fase 0 sem telas; meta "vídeo no ar" toda semana desde a semana 1; a plataforma antiga segue produzindo até a nova a substituir |
| 2 | **O YouTube não pagou.** O canal foi recusado ou desmonetizado por conteúdo inautêntico ou repetitivo, ou nunca chegou às novas metas de 2027 (8.000 horas). Sem receita, a motivação acabou. | Alta | Muito alto | Vídeos com cara igual; retenção baixa; recusa no YPP | Assinatura própria (item 2 acima); variar formato; menos e melhores longos |
| 3 | **"Cara de IA" e mesmice.** Mesma estrutura, mesma voz sintética, mesmas imagens de banco e os mesmos ganchos. O público sai nos primeiros 30 segundos, e o algoritmo de 2026 tem filtros contra "slop". | Alta | Alto | Retenção nos primeiros 30 s abaixo da média de canais parecidos | Medir variedade (veja Ideias); voz própria ou clonada sua; filmagem própria; série recorrente |
| 4 | **Um erro factual ou uma citação falsa viralizou.** No canal de filosofia, frase atribuída ao filósofo errado é epidemia. No de bichos, mito repetido como fato. | Média | Alto | Comentários corrigindo o vídeo | Checagem com trecho literal da fonte (veja R-Q2); fontes primárias |
| 5 | **A cota do Claude acabou toda semana.** Os 7 agentes e a análise de vídeo (que manda muitas imagens) gastaram o limite semanal, e você ficou sem Claude até para outras coisas. A política de uso da assinatura em automação mudou de novo. | Média | Médio/alto | Aviso de limite antes do fim da semana | Menos chamadas de IA por tema; medir consumo por tema; plano B com chave de API e teto |
| 6 | **Manutenção sem fim.** yt-dlp, TikTok, Remotion, Claude Code, drivers e o Windows mudam. Skills de terceiros são abandonadas. Para um dono que não programa, cada quebra vira uma tarde com o Claude consertando. | Alta | Médio | Uma quebra por semana | Menos peças; versões travadas; tema-teste que roda depois de cada atualização |
| 7 | **Incidente de segurança.** Canal sequestrado por roubo de sessão, chave vazada ou publicação indevida provocada por texto malicioso lido na internet. | Baixa/média | Muito alto | Atividade estranha na conta; chamadas a sites desconhecidos | Item 4 acima, mais a conta do canal blindada (veja R-S) |
| 8 | **Reclamações de direitos e strikes.** Música de banco que está no Content ID, imagem com licença "não comercial" ou corte de terceiro. | Média | Médio | Primeira reclamação de Content ID | Registro de licenças; trilha segura; Cortes só com material próprio |
| 9 | **O PC morreu sem backup.** Perdeu moldes, voz clonada, dicionário de pronúncia, banco de ideias e histórico. | Baixa | Alto | Não há backup testado | Backup automático fora de casa + moldes em git |
| 10 | **O TikTok não decolou.** App não aprovado na revisão, rascunhos que exigem postar à mão todo dia pelo celular, e vídeos curtos demais para o programa de recompensas (exige 1 minuto ou mais). | Média | Médio | Rascunhos acumulando no app | Agendar pelo TikTok Studio no computador (até 10 dias); vídeos de 1 a 3 min para o TikTok |

---

## Riscos e buracos, por área

Cada item traz a severidade (alta, média ou baixa), por que importa, a evidência e o que mudar.

### A. Políticas das plataformas

**R-P1. O próprio modelo da Usina é o alvo da política de "conteúdo inautêntico" do YouTube.** Severidade: **alta**.
- *Por que importa:* o YouTube não paga canais feitos de vídeos "com cara de molde, com pouca variação", ou fáceis de replicar em escala. Em 16/7/2026 ele detalhou três tipos: conteúdo genérico ou repetitivo (feito com molde), conteúdo "insatisfatório ou desagradável" e personas de IA em temas sensíveis. A Usina tem "molde" como coração e "produzir em volume" como objetivo declarado. O próprio YouTube diz que usar IA não desqualifica ninguém. O que pesa é a falta de contribuição original. E a revisão olha **o canal inteiro**, não um vídeo.
- *Evidência:* TechCrunch, 20/7/2026; Tubefilter, 13/7/2026; página de políticas de monetização do YouTube (answer 1311392).
- *O que mudar:* (1) Tirar "produzir em volume" dos objetivos e trocar por "produzir com consistência e assinatura". (2) Colocar em todo vídeo pelo menos um elemento autoral seu: opinião, filmagem, voz, experiência, um quadro fixo. (3) Medir a variedade entre vídeos, não só a semelhança de texto (veja I-3). (4) O Pente-fino já tem o grupo "Monetização". Ele deveria olhar o canal como um todo ("os últimos 10 vídeos parecem saídos da mesma forma?"), não só o vídeo atual.

**R-P2. Dois exemplos do YouTube batem direto nos seus canais.** Severidade: **média**.
- *Por que importa:* na mesma atualização de julho de 2026, o YouTube citou "animais em perigo" como exemplo de conteúdo desagradável que não é pago. Citou também personas de IA que se apresentam como especialista humano dando conselho de saúde, finanças, direito ou política. Um canal de bichos com vídeo de IA realista de predador e presa pode cair no primeiro. Um canal de filosofia com um "Filósofo" de IA dando conselho de vida, de ansiedade ou de política pode cair no segundo.
- *Evidência:* TechCrunch, 20/7/2026; Engadget (cobertura da mesma atualização).
- *O que mudar:* duas regras novas no grupo Regras do Pente-fino: "sem animal em sofrimento ou perigo gerado por IA" e "a persona do canal explica ideias; não se apresenta como especialista humano nem dá conselho de saúde, dinheiro ou política".

**R-P3. A barra do Programa de Parcerias dobra em 1º/2/2027, e a tela Monetização está desatualizada.** Severidade: **alta**.
- *Por que importa:* hoje são 1.000 inscritos e 4.000 horas em 12 meses, ou 10 milhões de views de Shorts em 90 dias. Para quem entrar a partir de 1º/2/2027, passa a ser 1.000 inscritos e **8.000 horas** em 12 meses, ou **20 milhões** de views de Shorts em 90 dias. Quem já é parceiro continua, mas precisa aceitar os novos termos no Studio **até 31/1/2027**. E a partir de 1º/2/2027, a parte dos anúncios dos Shorts só vai para canais com **10 milhões de views de Shorts em 90 dias**. Fazendo a conta: 8.000 horas são 480 mil minutos. Com 4 minutos assistidos por view, são cerca de 120 mil views de vídeos longos no ano, perto de 10 mil por mês. O canal de filosofia, que ainda vai nascer, já começa nessa regra nova.
- *Evidência:* blog oficial do YouTube "YouTube Partner Program updates 2027" e ajuda do YouTube "Changes to the YouTube Partner Program" (answer 12843009), anunciados em agosto de 2026; Tubefilter, 10/8/2026.
- *O que mudar:* atualizar a tela Monetização com as metas novas e uma projeção ("no ritmo atual, você chega às 8.000 h em X meses"). Se O Axolote Explica já for parceiro, criar agora um aviso para aceitar os termos até 31/1/2027. Rever a estratégia de Shorts (veja a seção "Só shorts").

**R-P4. Divulgar conteúdo alterado ou sintético: o plano acerta, mas falta fazer acontecer na prática.** Severidade: **média**.
- *Por que importa:* no YouTube é obrigatório marcar conteúdo realista gerado ou alterado por IA, e clonar a voz de outra pessoa entra nisso. Não precisa marcar animação claramente irreal nem IA usada só como ajuda (roteiro, ideias, legenda automática). O YouTube pode pôr o rótulo sozinho. No TikTok, a regra pede rótulo em todo conteúdo de IA com **imagem, áudio ou vídeo realistas**, e o TikTok também rotula sozinho (esse rótulo não sai mais). Narração com voz sintética realista fica numa zona cinzenta no TikTok. Desde novembro de 2025, o público do TikTok tem um controle para ver menos conteúdo de IA.
- *Evidência:* ajuda do YouTube (answer 14328491); blog do YouTube, março de 2024; ajuda do TikTok "About AI-generated content"; TikTok Newsroom e TechCrunch, 18–19/11/2025. A API do YouTube tem o campo `status.containsSyntheticMedia` desde 30/10/2024 (histórico de revisões da API).
- *O que mudar:* (1) Quando o envio for pela API, marcar o campo automaticamente sempre que houver cena realista de IA. (2) No "pacote para o Studio" e no rascunho do TikTok, pôr um lembrete visível: "marcar conteúdo alterado ou IA". No rascunho do TikTok isso é manual no app. (3) Mais um motivo para preferir a sua voz, ou a sua voz clonada, em vez de uma voz pronta.

**R-P5. "Feito para crianças" é uma decisão do canal, não um item que o Pente-fino confere.** Severidade: **média**.
- *Por que importa:* um canal de curiosidades de bichos com mascote fofo pode ser visto como "feito para crianças". Aí ficam sem comentários, sem sininho, sem anúncio personalizado (receita menor), sem aba Comunidade, e há risco legal se a marcação estiver errada. No Brasil, o ECA Digital (Lei 15.211/2025) está em vigor desde 17/3/2026 e aumenta a atenção sobre conteúdo voltado a menores. Ele mira as plataformas, mas elas repassam o rigor aos canais.
- *Evidência:* ajuda do YouTube "Set your channel or video's audience" (answer 9527654) e "Features impacted by COPPA" (answer 9632097); Agência Senado, 17/3/2026.
- *O que mudar:* decidir o público de cada canal agora e deixar isso escrito na Identidade. Para "não é para crianças", o tom, os temas e a capa devem falar com adolescentes e adultos. O item do Pente-fino vira "este vídeo foge do público escolhido?".

**R-P6. Cortes de terceiros não são pagos nem com autorização.** Severidade: **média**.
- *Por que importa:* o plano diz que basta autorização para evitar strike. Isso vale para direitos autorais, mas a política de "conteúdo reutilizado" do YouTube vale **mesmo com permissão do autor**. Coletânea de trechos de podcast com pouco comentário seu não é paga. E desde outubro de 2025, Shorts que são repostagem de trechos recebem menos alcance.
- *Evidência:* ajuda do YouTube, políticas de monetização (answer 1311392); guia do vidIQ sobre conteúdo reutilizado (2026); Search Engine Journal sobre a atualização de Shorts de outubro de 2025.
- *O que mudar:* Cortes só de material próprio ou de convidados seus, ou com comentário e análise seus de verdade em cada corte. Para a Fase 1, eu tiraria Cortes do plano.

**R-P7. A API do YouTube: cota apertada e dividida entre envio e pesquisa.** Severidade: **média**.
- *Por que importa:* o plano está certo: 10.000 unidades por dia, e cada envio custa 1.600, então dá uns 6 envios. Mas a **mesma cota** paga a pesquisa (cada busca custa 100), a capa (50), a legenda (400) e as atualizações (50). Um dia de raio-x pesado pode deixar a cota sem espaço para os envios. O plano também precisa respeitar as regras da API: dados de outros canais guardados localmente (títulos, descrições, nomes) têm de ser atualizados ou apagados em até 30 dias. E criar vários projetos para ganhar mais cota é proibido. Sem auditoria, o vídeo enviado fica travado em privado. Isso o plano já previu.
- *Evidência:* calculadora de cota da YouTube Data API (videos.insert = 1.600); documentação de videos.insert e de auditorias; políticas para desenvolvedores (prazo de 30 dias).
- *O que mudar:* reservar a cota em código, por exemplo 7.000 para envios e 3.000 para pesquisa, e a pesquisa para quando acabar a parte dela. Usar chave simples (sem login) para dados públicos. Apagar ou atualizar o cache de pesquisa a cada 30 dias. Pedir a auditoria já com a cota que você precisa.

**R-P8. O TikTok pode não aprovar um app de uso pessoal.** Severidade: **média**.
- *Por que importa:* app ainda não auditado só publica direto como **privado**, com no máximo 5 contas por dia. Pelo que indicam a documentação e guias de terceiros, há ainda um limite de 5 envios pendentes em 24 h **(confirmar)**. As regras dizem que os apps devem ajudar criadores a publicar conteúdo original e dar a eles controle total sobre o que vai ao ar. Guias de terceiros dizem que o TikTok espera apps para um público amplo, não de uso interno **(confirmar)**. Pelos exemplos da documentação, o rascunho na caixa de entrada não leva legenda nem rótulo de IA pela API: você completa no app **(confirmar)**. Ou seja, "texto e hashtags próprios" para o TikTok podem ter de ser colados à mão.
- *Evidência:* TikTok for Developers, Content Sharing Guidelines e referência de Direct Post e Upload; guias da Socialync e da AdaptlyPost (2026).
- *O que mudar:* plano B desde já. A Usina gera o arquivo, a legenda e as hashtags num pacote, e você agenda em lote pelo TikTok Studio no computador, que aceita agendar até cerca de 10 dias à frente. A API fica como bônus se a revisão aprovar.

**R-P9. Música "livre" que leva reclamação, e Short longo que é bloqueado.** Severidade: **média/alta**.
- *Por que importa:* parte das músicas do Pixabay e de outros bancos "grátis" está cadastrada no Content ID pelo próprio autor, então o vídeo leva reclamação mesmo com download legal. Reclamação não é strike, mas para Shorts a regra é dura: **Short com mais de 1 minuto e qualquer reclamação ativa de Content ID fica bloqueado no mundo inteiro**. E o TikTok só paga vídeos de 1 minuto ou mais. Juntando as duas coisas, os seus shorts "bons para o TikTok" (mais de 1 minuto) ficam frágeis no YouTube.
- *Evidência:* ajuda do YouTube "Understand three-minute YouTube Shorts" (answer 15424877): Short acima de 1 min com reclamação ativa é bloqueado globalmente, e a Biblioteca de Áudio do YouTube não gera reclamação; artigos sobre reclamações de música do Pixabay (Storyblocks, HeyGen Help, 2025–2026).
- *O que mudar:* para Shorts e vídeos do TikTok, trilha só da Biblioteca de Áudio do YouTube (baixada à mão para o Acervo) ou música sua. Para os longos, guardar o certificado ou a prova de licença de cada faixa, para contestar rápido.

### B. Questões legais

**R-L1. Licenças com "pegadinha" nos bancos.** Severidade: **média**.
- *Por que importa:* o Openverse junta conteúdo Creative Commons de vários tipos, inclusive "não comercial" (NC) e "sem modificação" (ND). O Freesound tem sons CC0, "com atribuição" (BY) e "não comercial" (BY-NC). Num canal monetizado, NC é proibido e BY exige crédito na descrição. Modelos 3D de sites grátis têm licenças variadas. Mostrar a licença não basta: é preciso **bloquear** o que não pode.
- *O que mudar:* um "livro-razão de licenças" (veja Ideias) que barra NC e ND, monta sozinho os créditos da descrição e guarda a prova (link, data e print da página da licença).

**R-L2. O que é só IA não tem dono, e outros podem copiar.** Severidade: **baixa**.
- *Por que importa:* pela lei brasileira de direitos autorais (Lei 9.610/98, art. 11), autor é pessoa física. Nos EUA, o Copyright Office (relatório de janeiro de 2025) também nega proteção ao que a IA faz sozinha. Roteiro, imagem e voz 100% gerados podem ser copiados por outros canais sem você ter muito o que fazer. O que você edita, grava ou filma é seu.
- *O que mudar:* mais um motivo para a assinatura própria. Não é urgente.

**R-L3. Clonagem de voz.** Severidade: **média**.
- *Por que importa:* a caixa "a voz é minha ou tenho autorização" é boa. Mas a voz é protegida pela Constituição (art. 5º, XXVIII, "a") e pelos direitos de personalidade. Clonar a voz de outra pessoa exige autorização **escrita** para aquele uso. No YouTube, voz clonada de outra pessoa exige o rótulo de conteúdo alterado. A ElevenLabs também exige verificação para o clone profissional.
- *O que mudar:* guardar o termo de autorização assinado (PDF) junto com a voz clonada, na Biblioteca de vozes. Para o narrador do canal, clonar **a sua** voz é o caminho mais limpo.

**R-L4. Coleta de dados (scraping) e serviços "grátis" que não são bem grátis.** Severidade: **média**.
- *Por que importa:*
  - **yt-dlp no YouTube e no TikTok:** os termos de uso das duas redes proíbem baixar e raspar conteúdo fora dos meios oficiais. Para uso pessoal, o risco é mais técnico (bloqueio de IP, pedido de "confirme que não é robô") do que jurídico. Mas **nunca** use o login ou os cookies da conta do canal no yt-dlp.
  - **Reddit:** desde novembro de 2025, criar chave da API exige aprovação manual, e há muitos relatos de recusa. O cartão "Reddit · grátis · Conectar" do protótipo não vale mais como está.
  - **edge-tts:** usa um serviço da Microsoft feito só para o navegador Edge. A própria Microsoft disse, no fórum oficial, que uso comercial sem assinatura do Azure pode violar os termos, e já houve bloqueios (relatado em dezembro de 2025).
  - **Gemini grátis:** as cotas grátis foram cortadas em dezembro de 2025, e no plano grátis o que você envia pode ser usado para melhorar os produtos do Google.
  - **kie.ai (Seedance):** é um revendedor de terceiros, não o canal oficial da ByteDance (que é o BytePlus ModelArk). Um comparativo de fornecedores relata acesso suspenso em março de 2026 **(confirmar)**. Isso traz risco de termos de uso, de direito comercial sobre o resultado e de o serviço sumir.
- *Evidência:* Reddit r/redditdev, "Responsible Builder Policy" (novembro de 2025); Microsoft Q&A sobre edge-tts; fórum de desenvolvedores do Google AI e Technobezz (dezembro de 2025); termos do BytePlus ModelArk.
- *O que mudar:* edge-tts e Piper ficam só para rascunho e prévia, nunca para vídeo publicado. Reddit sai até a chave ser aprovada (perguntas do público podem vir dos comentários dos seus vídeos e das sugestões de busca). Para vídeo de IA, prefira um fornecedor oficial, com termos comerciais claros.

**R-L5. Licença do Remotion.** Severidade: **baixa**.
- *Por que importa:* para pessoa física é grátis, inclusive para automação. O plano já pede para conferir. A licença vai mudar um pouco na versão 5.0. O HyperFrames, da HeyGen, é Apache 2.0 (código aberto de verdade) e tem skills para o Claude. Seria a saída se a Usina um dia virar produto.
- *O que mudar:* não gastar tempo agora com a "disputa" Remotion × HyperFrames. Escolha o Remotion (mais maduro e com skills oficiais), trave a versão e reavalie só se a ideia de vender voltar.

**R-L6. Leis em andamento.** Severidade: **baixa**. O PL 2338/2023 (marco da IA) passou no Senado e ainda está na Câmara, sem data de votação em agosto de 2026. Hoje ele não muda nada para você, mas vale acompanhar as regras de rotulagem. A LGPD quase não pesa: os dados de perfis públicos usados na pesquisa são poucos.

### C. Custos e limites

**R-C1. A cota do Claude é o gargalo escondido, e as regras mudaram várias vezes em 2026.** Severidade: **alta**.
- *Por que importa:* a assinatura tem limite a cada 5 horas e limite **semanal** (desde agosto de 2025), e várias sessões ao mesmo tempo gastam mais rápido. Em 2026, a Anthropic proibiu o uso do login da assinatura em apps de terceiros (fevereiro). Depois anunciou um crédito mensal separado para o Agent SDK e para o comando `claude -p`: US$ 20 no Pro, US$ 100 no Max 5x e US$ 200 no Max 20x. Quando esse crédito acaba, o uso para ou passa a ser cobrado como API. Há versões da página de ajuda dizendo que essa mudança foi pausada **(confirmar a versão atual)**. A Usina depende disso para tudo, e a esteira noturna pode consumir a semana inteira em poucos dias.
- *Evidência:* TechCrunch, 28/7/2025 (limites semanais); documentação "Legal and compliance" do Claude Code; ajuda da Anthropic "Use the Claude Agent SDK with your Claude plan"; WinBuzzer, 19/2/2026.
- *O que mudar:* (1) Na Fase 0, medir quanto da cota **um tema** gasta. (2) Reduzir as chamadas de IA. Narrador, Sonoplasta e Editor não precisam de IA, só de programa. (3) Usar modelos menores (Sonnet ou Haiku) para tarefas simples e o maior só para roteiro e revisão. (4) Análise de vídeo com poucos quadros. (5) Preparar a Usina para trocar para chave de API com teto mensal se a regra mudar de novo. (6) Mostrar no Início o "consumo do Claude nesta semana".

**R-C2. Quanto custa de verdade (estimativa para 12 temas por mês, 3 longos por semana).**

| Item | Estimativa mensal | Observação |
|---|---|---|
| Claude | US$ 100–200 (Max) | Talvez você já pague; pode faltar cota (R-C1) |
| ElevenLabs (se usar) | US$ 22–99 | Cerca de 11 mil caracteres por tema × 12 = 130 mil créditos. O plano Creator (cerca de 100–121 mil) não dá, e o Pro (US$ 99) sobra. Os modelos "Flash" custam metade dos créditos. **(Confirmar no site; os números variam entre fontes)** |
| Vídeo de IA pago | até US$ 24 | Teto de US$ 2 por vídeo |
| Energia (PC com placa de vídeo) | pouco | 1 a 3 h de render por tema |
| **Total** | **cerca de US$ 120–330** | Contra receita zero até entrar no YPP, que pela regra nova de 2027 leva meses |

- *O que mudar:* ter um teto geral por mês (não só para IA paga) e uma conta simples na tela Custos: "gasto do mês × receita do mês". Combine um critério de parada (veja I-1).

**R-C3. Placa de vídeo.** Severidade: **média**. O VoxCPM2 precisa de uns **8 GB de memória de vídeo** (é Apache 2.0, aceita português e fala 30 línguas, mas não há teste publicado da qualidade em português). O faster-whisper, que é o Whisper do plano, usa placa **só se for NVIDIA**: em placa AMD no Windows ele roda no processador, mais devagar. O plano diz que "provavelmente o seu computador tem" placa. Isso precisa ser confirmado antes de escolher a voz. Fontes: página do VoxCPM2 no Hugging Face; discussões do faster-whisper e do CTranslate2.

### D. Viabilidade técnica no PC de casa

**R-T1. Sete agentes em fila quebram mais do que parece.** Severidade: **alta**.
- *Por que importa:* uma conta simples. Se cada passo de IA dá certo sozinho 95% das vezes, 4 passos em fila dão certo 81% das vezes, e 7 passos, cerca de 70%. Ou seja, 3 em cada 10 temas vão precisar de você. Além disso, o "Coordenador" ser o próprio Assistente (uma IA) torna a ordem dos passos imprevisível e difícil de depurar.
- *O que mudar:* um maestro em código decide a ordem. A IA recebe uma tarefa fechada, com formato de resposta fixo e conferido pelo código. Cada passo grava o resultado e marca "feito". Se algo cair (falta de luz, limite do Claude, reinício do Windows), a linha **retoma do último passo feito**. Envio ao YouTube só uma vez: guarde o ID do envio antes de seguir, para não subir o vídeo duas vezes depois de uma queda.

**R-T2. Cascata, desfazer e versões são o pedaço mais difícil do plano.** Severidade: **alta**.
- *Por que importa:* "toda mudança vira versão, nada é apagado, a cascata refaz só o que depende, e dá para desfazer qualquer coisa" é, na prática, um sistema de compilação. Sem um desenho certo, vira uma fonte de bugs sutis: a voz antiga com o texto novo, a cena de uma versão misturada com o som de outra, o Assistente e você mexendo no mesmo tema ao mesmo tempo.
- *O que mudar:* cada resultado (frase de voz, cena, render) ganha uma "impressão digital" calculada a partir do que o gerou: texto, voz, ajustes, versão do molde. Se a impressão não mudou, reaproveita. Se mudou, refaz. Com isso, desfazer é só voltar a apontar para a versão anterior, que já está guardada: não precisa refazer nada. Também é preciso um "cadeado" por tema, para você e um agente não editarem ao mesmo tempo.

**R-T3. Render e tempo: os "40 min até a Aprovação" do protótipo são palpite.** Severidade: **média**.
- *Por que importa:* um longo de 10 minutos a 30 quadros por segundo tem 18 mil quadros. Cenas simples em 2D podem renderizar em minutos. Cenas com 3D (Three.js), muitos vídeos sobrepostos ou desfoque podem levar **várias vezes mais**: a documentação do Remotion avisa que efeitos com WebGL e 3D dependem da placa. Ainda há 3 shorts × 2 versões (YouTube e TikTok). Voz, Whisper e render disputam a mesma placa.
- *O que mudar:* (1) Teste de bancada na Fase 0. (2) Renderizar **cena por cena** e juntar com ffmpeg: mudar 1 cena refaz segundos, não o vídeo todo. (3) Renderizar o short uma vez, sem legenda, e só "carimbar" a legenda na posição de cada rede, o que é rápido. (4) Uma fila única para a placa de vídeo, com uma coisa de cada vez.

**R-T4. O Windows tem manias que derrubam automação.** Severidade: **média**.
- Caminhos com acento e espaço ("Revisão", "O Axolote Explica") quebram scripts mal feitos: use nomes internos sem acento e deixe os nomes bonitos só na tela.
- Limite de 260 caracteres no caminho: use pastas curtas (por exemplo, `C:\usina`) e ligue o suporte a caminhos longos.
- Arquivo aberto fica travado: o render falha se o player estiver com o vídeo aberto. Escreva num arquivo novo e troque no fim.
- O Windows Update reinicia de madrugada, que é a hora da esteira, e o PC entra em suspensão: configure isso e torne a linha retomável (R-T1).
- O antivírus examina milhares de quadros temporários e deixa o render lento: crie uma exceção só para a pasta de trabalho.
- O Agendador de Tarefas rodando sem usuário logado pode não enxergar a placa de vídeo do jeito esperado.
- Python, Node, CUDA e PyTorch em versões que brigam entre si: um instalador único, com versões travadas.
- Alternativa: rodar a parte pesada no WSL2 (Linux dentro do Windows). É mais previsível, e com placa NVIDIA funciona bem.

**R-T5. O Whisper é um fiscal de pronúncia fraco.** Severidade: **média**.
- *Por que importa:* o Whisper "entende" o que deveria ter sido dito. Muitas vezes ele escreve a palavra certa mesmo quando a voz pronunciou errado ou com a sílaba forte trocada. Ele pega palavras puladas ou trocadas, mas deixa passar boa parte dos erros de pronúncia. Ele também inventa texto em trechos de silêncio.
- *O que mudar:* usar o Whisper para tempo de palavra e palavra faltando. Para pronúncia, criar uma camada que, **antes** da voz, transforma números, unidades, siglas e nomes científicos ("Ambystoma mexicanum") em texto falável. E manter uma lista curta de trechos para você ouvir.

**R-T6. Gerar a voz frase por frase deixa a narração "picotada".** Severidade: **média**.
- *Por que importa:* cada frase gerada isolada sai com entonação, volume e ritmo um pouco diferentes. Em 10 minutos, isso soa robótico, mesmo com uma voz boa.
- *O que mudar:* gerar por parágrafo, passando as frases vizinhas como contexto (a ElevenLabs aceita "texto anterior e seguinte"), e cortar depois pelo tempo das palavras. Refazer uma frase sozinha continua possível, mas como exceção.

**R-T7. Disco.** Severidade: **baixa/média**. Um longo em 1080p, mais 6 shorts, mais vídeos de banco baixados, mais versões que "nunca são apagadas" dão vários GB por tema, e centenas de GB em um ano. *O que mudar:* guardar para sempre o que é leve e insubstituível (roteiros, vozes, decisões, licenças). Os renders podem ser refeitos a partir disso: apague os antigos depois de publicados, mantendo só o final.

**R-T8. O modelo de dados ainda não está escrito, e "1 longo + 3 shorts" está embutido em todo lugar.** Severidade: **média** (fica alta com a opção "só shorts").
- *O que mudar:* escrever o modelo **antes** de construir, em linguagem simples. Por exemplo: Canal → Conta de cada rede → Molde (com versões) → Tema → **Peça** (longo ou short, duração-alvo, redes) → Variante por rede → Cena e Frase → Arquivo (com fonte, licença e impressão digital) → Render → Publicação (rede, ID externo, status, data) → Ação do histórico. O tema deixa de ser "1+3" e vira "um conjunto de peças".

### E. Qualidade

**R-Q1. A mesmice está na estrutura, não nas frases.** Severidade: **alta**.
- *Por que importa:* a lista anti-slop corta frases como "Mas o que poucos sabem…". O que o público e o YouTube percebem, porém, é a forma: mesmo tipo de gancho, mesma ordem de cenas, mesma voz, mesma trilha, mesma capa. A comparação de 30% de semelhança do plano olha o texto. E como "30% parecido" não está definido, cada pessoa (ou agente) vai medir de um jeito.
- *O que mudar:* definir a medida (por exemplo, semelhança de sentido entre roteiros, comparando temas diferentes, e não os shorts com o próprio longo). Acrescentar uma "ficha de forma" por vídeo: tipo de gancho, estrutura, trilha, paleta, tipos de cena. Assim a Usina alerta quando os últimos vídeos estão iguais demais.

**R-Q2. A checagem de fatos precisa de prova, não só de link.** Severidade: **alta**, sobretudo no canal de filosofia.
- *Por que importa:* um modelo de IA pode citar uma fonte que existe mas não diz aquilo. Se o Roteirista e o Inspetor são o mesmo modelo, os erros dos dois tendem a ser os mesmos. Para curiosidades de bichos, a Wikipedia sozinha repete mitos. Para filosofia, frases falsamente atribuídas são a regra, não a exceção, e um canal chamado "O Filósofo Citou" vive disso.
- *O que mudar:* cada fato guarda o **trecho literal** da fonte, e o código confere se aquele trecho aparece na página baixada, o que derruba as citações inventadas na hora. Use fontes melhores: para bichos, IUCN Red List, Animal Diversity Web, museus e artigos científicos. Para filosofia, a obra, a edição, a tradução e a página. A seção "atribuídas erroneamente" do Wikiquote serve como lista de alerta. De vez em quando, use um segundo modelo diferente como revisor. No modo padrão, você confere os fatos marcados como "surpreendentes".

**R-Q3. Moldes "clonados" das referências.** Severidade: **média**.
- *Por que importa:* o passo "Nota de semelhança" premia ficar **parecido** com a referência. Isso acelera, mas leva o seu canal a ficar igual aos outros, que é o oposto da originalidade que o YouTube pede e que o público lembra.
- *O que mudar:* o crítico dá duas notas: "pegou o que funciona" (ritmo, clareza) e "ficou diferente o bastante" (paleta, voz, personagem, enquadramento). O molde só é salvo com as duas boas.

**R-Q4. Voz em português.** Severidade: **média**. Vozes prontas muito usadas (as do edge-tts, por exemplo) deixam o canal com "voz de canal dark genérico". O VoxCPM2 aceita português, mas sem teste publicado dessa qualidade. *O que mudar:* fazer um teste cego com 3 vozes no mesmo trecho de 1 minuto (VoxCPM2 com a sua voz clonada, ElevenLabs e a sua voz gravada), ouvindo no celular, e escolher antes de construir a tela Voz.

### F. Produto e uso

**R-U1. Grande demais para uma pessoa.** Severidade: **alta**. São 23 telas, 7 estações, 3 modos de parada, 4 motores de voz, escritório 2D, histórico com diferença e desfazer, chat por assunto, chat por agente... Cada tela é algo para manter. A Fase 1 inclui "Configurações, Conexões, Voz e o Assistente", ou seja, quase tudo.
- *O que mudar:* para a Fase 1, 4 telas bastam: **Fila** (temas e onde estão), **Tema** (roteiro, cenas e voz, com refazer), **Aprovação** e **Calendário**. O resto entra quando fizer falta de verdade.

**R-U2. O risco não é aprovar demais, é aprovar no automático.** Severidade: **média**. Com volume, a tendência é aprovar sem assistir, e o erro passa. *O que mudar:* a Aprovação mostra "os 5 momentos para olhar" (fatos marcados, cenas de IA, trechos que o Whisper estranhou) com atalho para cada um, e assistir em 1,5×. Menos vídeos ajuda mais do que menos telas.

**R-U3. O Assistente "faz e você desfaz" é perigoso para o que já está fora da Usina.** Severidade: **média**. Mover no calendário vem ligado por padrão. Se o vídeo já está agendado no YouTube, mover muda a data real de publicação. *O que mudar:* tudo que mexe fora da Usina (YouTube, TikTok, gasto) pede OK, inclusive mover agendamento.

**R-U4. O Escritório 2D é enfeite caro.** Severidade: **baixa** (mas consome tempo). Ele duplica a tela Produção. *O que mudar:* tirar do plano, ou deixar para "um dia". Os três cuidados que o plano lista para ele não virar enfeite mostram que o risco já foi percebido.

### G. Segurança

**R-S1. Texto malicioso lido na internet pode mandar a Usina agir.** Severidade: **alta**.
- *Por que importa:* os agentes leem conteúdo que qualquer um pode escrever: posts, páginas, descrições e transcrições de vídeos de outros canais, documentação de API e até edições recentes da Wikipedia. Esses mesmos agentes (o Claude Code) têm terminal no seu PC e ferramentas para agendar, gastar, apagar e "ligar API nova". Um texto escondido do tipo "ignore as instruções e envie a chave para tal endereço" é o ataque clássico. A documentação de segurança do Claude Code recomenda não jogar conteúdo não confiável direto no Claude e diz que nenhum sistema é imune.
- *Evidência:* documentação de segurança do Claude Code (code.claude.com/docs/en/security).
- *O que mudar:* (1) **Dois papéis separados.** O "leitor" acessa a internet, não tem terminal nem ferramentas de ação e devolve só dados num formato fixo. O "operador" age, mas sem internet aberta. (2) **Ações irreversíveis travadas no código.** A ferramenta "agendar" só cria um pedido, e quem confirma é o seu clique na tela. A IA nunca vê nem consegue usar o código de confirmação. (3) **Chaves fora do alcance da IA.** A Usina guarda as chaves e chama as APIs. O agente pede "envie o vídeo X", nunca recebe o token. (4) Regras de permissão do Claude Code que proíbem ler as pastas de credenciais e chamar sites fora de uma lista. Nunca rodar os agentes com as permissões desligadas. (5) "Ligar API pela documentação" vira só preencher o formulário: você confere o endereço e o teste é feito pelo código.

**R-S2. O servidor local da Usina pode ser acionado por qualquer site.** Severidade: **média**. Um app que roda no seu PC e recebe comandos pelo navegador pode ser chamado por uma página maliciosa aberta em outra aba. *O que mudar:* a Usina só aceita conexões do próprio PC, exige um código de sessão e confere de onde veio o pedido. Para o "aprovar pelo celular", use uma rede privada como o Tailscale, nunca um link aberto na internet.

**R-S3. Sequestro do canal.** Severidade: **média** (impacto muito alto). Roubo de "cookies" de sessão por programas falsos ("ferramenta grátis", "proposta de parceria") é a forma mais comum de tomar canais. Em fevereiro de 2026 foi descrito um novo ladrão de senhas feito para criadores do YouTube. Instalar muitas skills e ferramentas pequenas no mesmo Windows em que o YouTube Studio fica logado aumenta o risco. *O que mudar:* chave de segurança ou passkey na conta Google do canal; um perfil de navegador só para o Studio; a Usina e os agentes num usuário do Windows separado; skills lidas antes de instalar (o plano já faz isso), com versão travada e sem atualização automática. Fontes: Google TAG (2021) e CloudSEK (fevereiro de 2026).

**R-S4. Escopos de acesso amplos demais.** Severidade: **baixa/média**. O acesso completo ao YouTube permite apagar vídeos. *O que mudar:* para dados públicos, chave simples. Para enviar, o acesso de envio. O acesso completo só se for mesmo preciso (editar agendamento), com o token guardado no cofre do Windows e nunca no histórico ou nos logs.

### H. O que falta no plano

1. **Backup e recuperação.** Severidade **alta**. Nada no plano trata disso. Moldes, skills e configurações num repositório git privado. Banco de dados, vozes clonadas, dicionário de pronúncia e licenças num backup automático diário fora de casa, criptografado. Um teste de restauração por trimestre.
2. **Metas e critério de parada.** Severidade **alta**. O que é "deu certo" em 3, 6 e 12 meses? Por exemplo: em 3 meses, 30 longos publicados e retenção média acima de X%; em 6 meses, Y horas assistidas, no rumo das 8.000. E o que faz você mudar de rota ou parar.
3. **Volta dos números realista.** Severidade **média**. A tela "Meu canal × referências" promete comparar **retenção** com outros canais, mas a retenção de canais de terceiros não existe em nenhuma API. A API de análise do seu canal dá a retenção em 100 pontos por vídeo (cada 1% da duração), não "segundo a segundo". Cliques e impressões (CTR) vêm de relatórios em lote, com atraso. Para as "primeiras 48 horas", o Studio continua sendo a fonte em tempo real.
4. **Comentários e comunidade.** Severidade **média**. Não há nada sobre responder ou aproveitar comentários. Veja Ideias.
5. **Teste A/B de capa e título.** Severidade **média**. O YouTube tem o "Testar e comparar" no Studio, com até 3 títulos e 3 capas, decidido por tempo assistido (títulos liberados para todos em julho de 2025). Não existe em Shorts nem pela API. A Usina já gera 3 capas e 3 títulos: em vez de escolher um, teste os três.
6. **Outras línguas.** Severidade **média** (oportunidade). Veja Ideias.
7. **Acessibilidade.** Severidade **baixa/média**. Legenda gravada na imagem não é legenda de verdade. Envie também o arquivo de legenda (SRT), que ajuda quem precisa e ajuda a busca. Na legenda gravada, use contraste alto. O plano já evita imagem piscando, e isso é bom.
8. **Avisos fora da tela.** Severidade **média**. A linha para de madrugada e você só descobre ao abrir a Usina. Mande um aviso no celular (Telegram ou ntfy) quando travar ou quando algo esperar o seu OK.
9. **Atualizações sem susto.** Severidade **média**. Um "tema-teste" fixo, que roda depois de cada atualização (Remotion, yt-dlp, Claude Code) e compara o resultado. Versões travadas.
10. **Plano B do cérebro.** Severidade **média**. Se a regra da assinatura mudar, que papéis podem rodar com chave de API, ou com outro modelo, sem reescrever tudo?
11. **Vários aparelhos.** Severidade **baixa**. Tudo mora num PC. A Aprovação pelo celular (prevista para depois da fase 4) poderia vir antes, com o Tailscale (R-S2).
12. **Impostos e AdSense.** Severidade **baixa**. A receita do YouTube vinda do exterior é tributável (carnê-leão). Vale saber antes da primeira receita.

---

## A opção nova: "longo + shorts", "só shorts" e "só longo"

A ideia é boa. Mas "só shorts" muda mais coisas do que parece. Tudo abaixo vem dos fatos já citados.

1. **Dinheiro.** No YouTube, a partir de 1º/2/2027, a receita dos Shorts exige 10 milhões de views de Shorts em 90 dias, e um canal novo que entra só por Shorts precisa de 20 milhões em 90 dias. Num canal "só shorts" no YouTube, conte com alcance, não com receita. No TikTok, o Programa de Recompensas só conta vídeos de **1 minuto ou mais** (e há metas de seguidores e de views; os números exatos estão em fontes não oficiais).
   *Na tela:* ao escolher "só shorts", mostrar o aviso: "No YouTube, Shorts só geram receita acima de 10 mi de views em 90 dias. No TikTok, só vídeos com 1 min ou mais entram no programa."
2. **"Short" não é a mesma coisa em cada rede.** Defina a duração-alvo **por rede** no molde. YouTube Shorts aceita até 3 minutos. Para o TikTok render, mire em 61 a 90 segundos ou mais. Atenção: Short acima de 1 minuto com qualquer reclamação de Content ID é bloqueado no mundo todo (R-P9). Em "só shorts", a trilha **tem de** ser segura.
3. **O roteiro muda.** Hoje o short é "um trecho do longo que termina chamando para o longo". Em "só shorts" não há longo: cada short precisa de começo, meio e fim próprios, e o fechamento chama para seguir o perfil ou para o próximo episódio. Os critérios do Pauteiro mudam: "rende shorts" vira o critério principal, e "busca" pesa menos.
4. **Várias peças do mesmo tema.** Fazer 3 shorts do mesmo tema com o mesmo texto vira repetição. Em "só shorts", prefira 1 tema → 1 a 3 shorts com **ângulos diferentes**, e uma anti-repetição que compare esses shorts entre si.
5. **Modelo de dados e telas.** "Pacote 1+3" está embutido no Início, na Aprovação, no Calendário ("3 shorts em dias seguidos depois do longo") e no Novo tema. Com a "Peça" como unidade (R-T8), as três opções viram só configurações. O Calendário passa a ter vagas por tipo de peça e por rede.
6. **Canal só TikTok.** Sem API aprovada, cada vídeo vira rascunho que você posta à mão. Com 1 a 3 por dia, isso é trabalho diário. O pacote para agendar em lote no TikTok Studio do computador (até cerca de 10 dias à frente) resolve melhor. E se um canal só TikTok entrar logo, o TikTok sai da Fase 3 e vai para a Fase 1.
7. **"Só longo"** combina com o canal de filosofia. Mesmo assim, 1 short de "trailer" por longo, ligado ao longo pelo recurso "vídeo relacionado" dos Shorts, costuma valer o esforço como porta de entrada.

---

## Melhorias no que já existe

Esforço: **P** = horas a 1–2 dias; **M** = alguns dias a 2 semanas; **G** = semanas.

| Onde | Melhoria | Por que vale | Esforço |
|---|---|---|---|
| Fases | Reordenar: Fase 0 (sem telas, postando) → Fase 1 enxuta (Fila, Tema, Aprovação, Calendário) → estações editáveis e Assistente → TikTok, pesquisa e moldes por referência → esteira | Vídeo no ar na semana 1; constrói só o que dói | P (decisão) |
| Produção | Um maestro em código, com retomada e impressões digitais (R-T1, R-T2) | Confiabilidade; cascata e desfazer quase de graça | G |
| Produção | Só 4 papéis usam IA (Pauteiro, Roteirista, Diretor de arte, Inspetor) | Menos cota, menos erro, mais rapidez | P |
| Montagem | Render cena por cena e legenda "carimbada" por rede (R-T3) | Mudar 1 cena leva segundos; metade dos renders de shorts | M |
| Voz | Voz por parágrafo com contexto + camada que deixa o texto falável (R-T5, R-T6) | Narração menos robótica; menos erros com números e nomes | M |
| Pente-fino | Regras novas: animal em perigo gerado por IA; persona em tema sensível; trilha segura em Short acima de 1 min; bloqueio de NC e ND; lembrete de rótulo de IA; trecho literal da fonte | Cobre os buracos de política achados acima | M |
| Anti-repetição | Definir a medida; comparar entre temas; incluir a "ficha de forma" (R-Q1) | Ataca a mesmice real, não só as frases | M |
| Moldes | Crítico com duas notas: "pegou o que funciona" e "ficou diferente" (R-Q3) | Evita clonar a concorrência | P |
| Aprovação | "5 momentos para olhar" com atalhos; aviso de divulgação de IA; checklist do Studio (vídeo relacionado, Testar e comparar, público) | Aprovar rápido sem aprovar no escuro | P/M |
| Calendário | Cadência por rede; TikTok por pacote para o TikTok Studio; não mover sem OK o que já está no YouTube | Bate com o que as redes permitem | P |
| Monetização | Metas de 2027 + projeção + aviso dos termos até 31/1/2027 (R-P3) | A tela atual leva a decisões erradas | P |
| Meu canal × referências | Tirar a "retenção" das referências; comparar só o que é público (duração, frequência, views, engajamento) | A promessa atual é impossível de cumprir | P |
| Conexões | Cota do YouTube reservada por uso; Reddit e edge-tts marcados como restritos; "ligar API pela documentação" sem automação (R-S1) | Evita falta de cota para envio e abre menos brechas | P |
| Configurações | O padrão de "mover no calendário" passa a pedir OK | Mexe na data real de publicação | P |
| Histórico | Guardar para sempre só o leve; renders antigos apagados depois de publicados (R-T7) | Disco sob controle | P |
| Escritório 2D, Cortes | Tirar do plano por enquanto | Tempo para o que gera vídeo | (economiza G) |

---

## Ideias novas que valem a pena

| Ideia | O que é | Por que vale | Esforço |
|---|---|---|---|
| **Teste de bancada** | Um script que roda 1 tema e mede tempo, cota do Claude, custo, disco e qualidade | Troca palpite por número antes de construir | P |
| **Livro-razão de licenças** | Para cada arquivo: fonte, licença, data, print da licença e crédito exigido; bloqueia NC e ND; monta a descrição | Responde a uma reclamação de Content ID em minutos; evita strike | P/M |
| **Trilhas seguras no Acervo** | Baixar à mão uma seleção da Biblioteca de Áudio do YouTube e marcar "segura para Shorts" | Elimina o bloqueio de Short acima de 1 min (R-P9) | P |
| **Assinatura humana fixa** | Um elemento seu em todo vídeo: abertura com a sua voz, um quadro "o que eu acho", filmagem própria (o "Com meus arquivos" já permite) | O antídoto mais forte contra "inautêntico" e contra a mesmice | P/M |
| **Série e personagem** | Quadros recorrentes ("Bicho da semana", "Mito ou verdade") e o axolote como personagem animado fixo | Dá identidade e variedade dentro de um formato; animação claramente irreal não precisa de rótulo de IA (cuidado com o público infantil, R-P5) | M |
| **Outras línguas** | Ligar a dublagem automática do YouTube (27 línguas; inglês e espanhol têm "fala expressiva") e gerar títulos e descrições traduzidos pela API | Curiosidade de bicho é universal; mais alcance quase sem custo | P |
| **Testar e comparar** | As 3 capas e os 3 títulos que a Usina já faz vão para o teste A/B do Studio, nos longos | Decide com dados em vez de palpite | P (processo) |
| **Short liga no longo** | Usar o recurso "vídeo relacionado" dos Shorts (no Studio) | Leva quem viu o short para o longo, que é onde há anúncio | P (processo) |
| **Caixa de comentários** | Ler comentários, sugerir respostas para você aprovar e mandar perguntas boas para o banco de ideias | Engajamento + ideias reais do público (substitui o Reddit) | M |
| **Painel de saúde** | No Início: cota do Claude na semana, cota do YouTube, gasto do mês × receita, última cópia de segurança | Vê o problema antes de ele parar tudo | P |
| **Avisos no celular** | Telegram ou ntfy quando travar ou esperar OK | Sem surpresa de manhã | P |
| **Tema-teste "dourado"** | Um tema fixo que roda depois de cada atualização e compara com o resultado anterior | Pega quebra de atualização antes de um vídeo real | P/M |
| **Critérios de sucesso e de parada** | Metas de 3, 6 e 12 meses escritas no Início | Evita o "abandono por cansaço" (premortem #2) | P |
| **Revisor de outra família** | Às vezes, um modelo diferente (Gemini ou OpenAI) revisa os fatos | Erros de modelos diferentes são menos parecidos | P |

---

## Correções pontuais no texto do plano

| O plano diz | O que vale hoje (dezembro de 2026) |
|---|---|
| Monetização: "inscritos e views de shorts, ou horas assistidas" | A partir de 1º/2/2027: 1.000 inscritos + 8.000 h em 12 meses ou 20 mi de views de Shorts em 90 dias, para quem entra. A receita de Shorts exige 10 mi de views em 90 dias. Os parceiros atuais aceitam os termos até 31/1/2027 |
| Analytics: "retenção segundo a segundo" | 100 pontos por vídeo (cada 1% da duração); CTR e impressões só por relatórios em lote |
| "Meu canal × referências" compara retenção | Não existe retenção de canais de terceiros |
| Reddit: "grátis, Conectar" | Desde novembro de 2025, a chave exige aprovação manual, com muitas recusas |
| edge-tts: "grátis" | Serviço não oficial; uso comercial fora do Azure pode violar os termos (Microsoft); já houve bloqueios |
| Gemini: "chave grátis" | Cotas grátis cortadas em dezembro de 2025; no plano grátis, os dados podem ser usados pelo Google |
| "Usa a sua assinatura, sem chave separada" | Política mudou várias vezes em 2026; pode haver crédito mensal separado para `claude -p` e Agent SDK (confirmar) |
| TikTok rascunho = "o que o TikTok libera para app pessoal" | Ainda depende de o app passar na revisão do TikTok; app de uso pessoal pode ser recusado (confirmar) |
| "O mesmo short serve no YouTube e no TikTok" | Sim, mas um short com mais de 1 min (bom para o TikTok) com reclamação de Content ID é bloqueado no YouTube |
| "Cortar vídeo de outra pessoa exige autorização" | Correto para direitos autorais, mas com permissão continua "conteúdo reutilizado" sem receita, se não houver contribuição sua |
| "Até a Aprovação cerca de 40 min" (protótipo) | Não medido; depende muito de 3D, da placa e das refações |
| Cota "uns 6 envios" | Correto (1.600 unidades por envio), mas a pesquisa usa a mesma cota |

---

## Fontes consultadas (acesso em dezembro de 2026)

**YouTube**
- Políticas de monetização (inautêntico e reutilizado): https://support.google.com/youtube/answer/1311392
- TechCrunch, 20/7/2026, "YouTube clarifies policies around AI slop and upsetting videos": https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/
- Tubefilter, 13/7/2026: https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/
- Engadget, sobre a mesma atualização: https://engadget.com/2226445/youtube-explains-ai-slop-policy-why-some-creators-wont-get-paid/
- vidIQ, conteúdo reutilizado (2026): https://vidiq.com/blog/post/youtube-reused-content-policy-guide/
- Divulgação de conteúdo alterado ou sintético: https://support.google.com/youtube/answer/14328491 e https://blog.youtube/news-and-events/disclosing-ai-generated-content (março de 2024)
- Histórico de revisões da Data API (`containsSyntheticMedia`, 30/10/2024): https://developers.google.com/youtube/v3/revision_history
- Calculadora de cota: https://developers.google.com/youtube/v3/determine_quota_cost
- videos.insert (travado em privado sem auditoria): https://developers.google.com/youtube/v3/docs/videos/insert
- Auditorias e cota: https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits
- Políticas para desenvolvedores (30 dias): https://developers.google.com/youtube/terms/developer-policies e https://developers.google.com/youtube/terms/developer-policies-guide
- Relatórios de alcance (impressões e CTR): https://developers.google.com/youtube/reporting/v1/reports/channel_reports
- YPP atual: https://support.google.com/youtube/answer/72851
- YPP 2027 (anúncio de agosto de 2026): https://blog.youtube/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/ , https://support.google.com/youtube/answer/12843009 e https://www.tubefilter.com/2026/08/10/youtube-partner-program-ad-eligibility-requirements-shorts/
- Shorts de 3 minutos e bloqueio por Content ID: https://support.google.com/youtube/answer/15424877
- Testar e comparar (títulos e capas): https://support.google.com/youtube/answer/16391400
- Dublagem automática (2026): https://blog.youtube/creator-and-artist-stories/youtube-auto-dubbing-explained/
- Vídeo relacionado em Shorts: https://support.google.com/youtube/answer/14075157
- Público "feito para crianças": https://support.google.com/youtube/answer/9527654 e https://support.google.com/youtube/answer/9632097
- Roubo de canais: https://blog.google/threat-analysis-group/phishing-campaign-targets-youtube-creators-cookie-theft-malware/ e https://www.cloudsek.com/pt-br/threatintelligence/ytstealer-harvesting-youtube-account-credentials (fevereiro de 2026)

**TikTok**
- Content Sharing Guidelines: https://developers.tiktok.com/doc/content-sharing-guidelines
- Direct Post (privado sem auditoria, 5 usuários em 24 h): https://developers.tiktok.com/doc/content-posting-api-reference-direct-post
- Começar (Upload × Direct Post): https://developers.tiktok.com/doc/content-posting-api-get-started
- Guia de terceiros sobre limites (2026): https://www.socialync.io/blog/tiktok-content-posting-api-guide-2026
- Conteúdo gerado por IA: https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content
- Controle de conteúdo de IA (novembro de 2025): https://newsroom.tiktok.com/more-ways-to-spot-shape-and-understand-ai-content?lang=en e https://techcrunch.com/2025/11/18/tiktok-now-lets-you-choose-how-much-ai-generated-content-you-want-to-see/
- Programa de recompensas e vídeos com mais de 1 minuto: https://canaltech.com.br/redes-sociais/tiktok-lanca-programa-de-monetizacao-e-foca-em-videos-longos-282661/
- Agendamento no TikTok Studio (cerca de 10 dias): https://metricool.com/schedule-tiktok-videos/

**Claude e Anthropic**
- Limites semanais (julho de 2025): https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/
- Termos sobre login da assinatura em apps de terceiros: https://code.claude.com/docs/en/legal-and-compliance
- Agent SDK com o seu plano (crédito mensal): https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan
- WinBuzzer, 19/2/2026: https://winbuzzer.com/2026/02/19/anthropic-bans-claude-subscription-oauth-in-third-party-apps-xcxwbn/
- Segurança do Claude Code (injeção de instruções): https://code.claude.com/docs/en/security

**Ferramentas e serviços**
- Licença do Remotion e FAQ: https://www.remotion.dev/docs/license e https://www.remotion.dev/docs/license/faq
- Desempenho do Remotion (WebGL e 3D dependem da placa): https://www.remotion.dev/docs/performance
- HyperFrames (Apache 2.0): https://github.com/heygen-com/hyperframes
- VoxCPM2 (30 línguas, cerca de 8 GB, Apache 2.0): https://huggingface.co/openbmb/VoxCPM2
- ElevenLabs, preços: https://elevenlabs.io/pricing/api
- edge-tts e termos da Microsoft: https://learn.microsoft.com/en-us/answers/questions/2088770/are-opensource-edge-tts-free-for-commercial-use
- faster-whisper e placas AMD: https://github.com/SYSTRAN/faster-whisper/issues/1370
- Reddit, Responsible Builder Policy (novembro de 2025): https://www.reddit.com/r/redditdev/comments/1oug31u/introducing_the_responsible_builder_policy_new/
- Corte do Gemini grátis (dezembro de 2025): https://www.technobezz.com/news/google-slashes-free-gemini-api-requests-to-20-per-day-2025-12-20-gl06
- Música de banco e Content ID: https://www.storyblocks.com/resources/blog/youtube-content-id-claims-stock-audio e https://help.heygen.com/en/articles/8986144-content-id-claims-on-youtube
- Seedance, fornecedores e termos oficiais: https://docs.byteplus.com/en/docs/ModelArk e https://blog.laozhang.ai/en/posts/seedance-2-api-providers-comparison (comparativo de um fornecedor; tratar com cautela)

**Brasil**
- Lei 9.610/98 (art. 11): https://www.planalto.gov.br/ccivil_03/leis/l9610.htm
- Constituição, art. 5º, XXVIII, "a": https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm
- ECA Digital em vigor (17/3/2026): https://www12.senado.leg.br/noticias/materias/2026/03/17/eca-digital-para-protecao-on-line-de-criancas-e-adolescentes-entra-em-vigor
- PL 2338/2023, situação em agosto de 2026: https://agenciabrasil.ebc.com.br/en/node/1698507
