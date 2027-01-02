# Presets de foto

Página única: abrir a foto, tocar num preset, comparar, ajustar a força e salvar. Sem IA, sem ajuste automático e sem rede: a foto não sai do aparelho.

- `receitas.js`: os 30 presets. São números fixos; para mudar um preset, mude a linha dele.
- `motor.js`: um passe de WebGL 2 (exposição, sombras, realces, clareza, contraste, cores por família, tons, brilho, grão, vinheta). O filtro guiado separa luz geral de detalhe para clarear sombras sem auréola.
- `filmes/`: as tabelas de cor dos quatro presets de Filme clássico (`filmes.png`), o conversor e a licença.
- `app.js` e `index.html`: a tela.

Precisa de um servidor local para abrir (`python3 -m http.server`). Limites: a foto é salva em JPEG com até 4096 px no lado maior; HEIC depende do navegador.

Créditos: tabelas de Filme clássico convertidas do [Redlamp](https://github.com/pdcgomes/redlamp), MPL-2.0 (`filmes/LICENSE-MPL-2.0.txt`); foto de exemplo do Unsplash (licença Unsplash); fonte Archivo (OFL, `OFL-archivo.txt`).
