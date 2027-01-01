# Clarão

Editor de fotos em português que roda inteiro no navegador. Sem conta, sem assinatura, sem servidor.

Abra `editor/` em qualquer servidor estático (GitHub Pages serve). Não há etapa de build.

```sh
python3 -m http.server 8000        # na raiz do repositório
# http://localhost:8000/editor/
node --test editor/tests/*.test.mjs
```

## O que faz

| Aba | O que faz | Onde roda |
|---|---|---|
| Prontos | 28 correções de luz, contraste e cor com um toque (foto escura, contra a luz, cor natural, rosto iluminado, luz de janela, estúdio, selfie, comida…), calculadas a partir das medidas da foto | aparelho (13 MB para separar a pessoa, 19 MB para as luzes com relevo) |
| Montagem | 27 artes com a foto dentro (capa de revista, instantânea, tira de filme, story, figurinha, oferta, aniversário…), com textos, cores e várias fotos | aparelho (13 MB para recortar pessoa, 14 MB para produto) |
| Looks | 17 looks (digicam, flash, filme, hora dourada, P&B…), intensidade e looks próprios | aparelho |
| Luz | Flash, janela, sol, vela e duas cores; arraste a luz sobre a foto | aparelho (19 MB) |
| Apagar | Toque seleciona o objeto inteiro (14 MB); apagar Rápido (28 MB) ou Caprichado (103 MB) | aparelho |
| Apagar, Criar | Descreva o que colocar na área selecionada | Google Gemini, com a chave do usuário |
| Fundo | Desfoque de lente, cor, degradê, imagem, transparente, P&B | aparelho (13 MB) |
| Ajustes | 21 controles, pedido por texto, data e moldura | aparelho |
| Cortar | Proporções, nivelar, girar, espelhar | aparelho |
| Animar | Vídeo de 4 s com paralaxe, em MP4 ou WebM | aparelho |

Também: câmera com look ao vivo, melhor clique a partir de várias fotos ou de um vídeo, comparação antes/depois, histórico e retomada da última edição.

Os tamanhos são o download na primeira vez que o recurso é usado, mais 15 MB do motor de IA. Depois ficam guardados no navegador.

## Como funcionam os Prontos

`medidas()` em `js/imagem.js` mede a foto (pontos de preto e branco, meio-tom, luz da pessoa e do fundo, cor da luz). `diagnostico()` em `js/prontos.js` transforma isso em uma lista de problemas e em uma correção automática; cada item de `PRONTOS` soma o seu caráter a ela. Por isso a mesma opção mexe muito em uma foto ruim e quase nada em uma boa. Para criar outro, acrescente um item à lista. Dois cuidados que valem manter: o rosto só é clareado quando está bem mais escuro que o fundo, nunca para alcançar um tom fixo de pele, e o branco da foto não vira cinza ao escurecer.

## Criar uma montagem nova

Cada modelo é um item da lista `MODELOS` em `js/modelos.js`: nome, categoria, proporção, look, textos editáveis, paletas e uma função `d(x, H, k)` que desenha numa folha de 1080 de largura. `k.foto(i, x, y, w, h)` coloca a foto, `k.sujeito` e `k.sobre` colocam a pessoa ou o produto recortado. A miniatura, os campos e o arquivo final saem daí. Modelos com `ia` precisam de um desenho alternativo para quando `k.rec` for nulo.

## Decisões que valem conhecer

- **O rosto não muda.** Looks e luz são cálculo de cor e relevo, não imagem gerada. Apagar e Criar são colados só dentro da seleção; fora dela os pixels são idênticos.
- **Variantes dos modelos.** `js/config.js` explica por que profundidade usa `q4f16` e recorte usa `fp16`: as versões `uint8` criam textura falsa na pele e buracos no recorte.
- **Gemini sem `Api-Revision`.** O cabeçalho dos exemplos oficiais é recusado no CORS do navegador. `js/gemini.js` lê os dois formatos de resposta.
- **Hospedagem dos modelos de IA.** Alguns serviços recusam extensões pouco comuns: o visualizador de artefatos do Claude responde 415 para `.bin` e `.onnx`. Lá os arquivos vão como `.wasm`.
- **Chave do usuário.** Fica na memória, ou no `localStorage` se ele marcar "Lembrar". Para oferecer Criar sem pedir chave é preciso um servidor próprio, com a sua chave e controle de gastos. Nunca coloque uma chave sua neste código: ele é público.
- **Modelos de terceiros.** São baixados do Hugging Face, fixados por commit. Se um repositório sair do ar, o recurso para. Para garantir, hospede cópias e troque as URLs em `js/config.js` (`partes: [...]` aceita arquivos divididos).
- **Última edição.** A foto em uso fica no IndexedDB do navegador para ser retomada. Em aparelho compartilhado, limpe os dados do site.

Ao publicar mudanças, troque a versão `V` em `sw.js`.

## Código

`js/app.js` estado, gestos e painéis · `js/render.js` e `js/shaders.js` motor WebGL2 · `js/prontos.js` correções de um toque · `js/modelos.js` montagens · `js/looks.js` looks e luzes · `js/ia.js` e `js/ia-worker.js` modelos · `js/gemini.js` criação · `js/frases.js` pedidos por texto · `js/geo.js` recorte · `js/saida.js` arquivo final

## Licenças de terceiros

- ONNX Runtime Web 1.31.1 (MIT), em `vendor/`
- Depth Anything V2 Small, MODNet, SlimSAM, LaMa (Apache-2.0); MI-GAN (MIT)
- Fontes Archivo, Anton, Bodoni Moda, Caveat e Space Mono (SIL OFL 1.1), em `fontes/`
- Fotos de exemplo: *A Philosopher* (1969.121) e *Still Life with Cantaloupe* (1969.20), The Cleveland Museum of Art, CC0
