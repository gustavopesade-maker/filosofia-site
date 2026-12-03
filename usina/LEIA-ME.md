# Usina: material de trabalho

Plataforma pessoal para produzir vídeos faceless para YouTube e TikTok, com o Claude Code como cérebro, rodando no PC Windows do dono.

## Onde está cada coisa

- **Plano completo (Claude Docs):** https://claude.ai/artifact/CXA6CszoPwWPk1t5Udadsm
- **Protótipo navegável (app de uma página):** https://claude.ai/artifact/9KZCcJ6dPGuF6WrHifGRS9 (cópia local em `prototipo/app-uma-pagina.html`)
- **Canvas com as 23 telas:** https://claude.ai/artifact/FGNaaaxqkmy4zYCcp3CtUG
- `prototipo/src/`: o HTML de cada tela, o menu, o topo e o `base.css` (cores, fontes, componentes).
- `prototipo/scripts/`: os geradores de telas e o montador do app (`montar_app.py`, `app.js`, `app_extra.css`).
- `relatorios/`: "Skills para a Usina de vídeos" (o que usar em cada estação) e "Revisão crítica da Usina".
- `pesquisa/`: as notas das 5 pesquisas que viraram o relatório de skills.

Para remontar o app de uma página, rode a partir da pasta `prototipo`:

```
python scripts/montar_app.py . app-uma-pagina.html
```

## Decisões já tomadas

- **Ordem de construção (escolha do dono):** primeiro a interface inteira, com todas as abas visíveis e dados de exemplo. Depois, a função de cada aba, uma de cada vez: construir, testar enquanto constrói e só passar para a próxima quando a anterior estiver funcionando direito. A Produção vem primeiro, estação por estação.
- **Fases:**
  1. Interface inteira.
  2. Produção funcionando: Novo tema, Pauta, Roteiro, Voz, Visual, Som, Montagem e Pente-fino.
  3. Aprovação, Calendário com YouTube, Início, Configurações, Conexões, Voz e Assistente.
  4. Pesquisa e moldes.
  5. TikTok, Cortes, Identidade, 3D, Explorar nicho e Monetização.
- **Stack proposto:**
  - O app roda no PC, aberto no navegador em localhost.
  - Interface em React + Vite, porque o Player do Remotion é React.
  - Servidor local em TypeScript + SQLite.
  - Um "maestro" em código (sem IA) segura a lista de passos, chama cada agente na vez, guarda os resultados e retoma de onde parou se o PC desligar.
  - A IA (Claude Code, pela assinatura) faz o que exige pensar. O trabalho de máquina fica com programas: voz (VoxCPM2 ou Qwen3-TTS), transcrição (faster-whisper ou WhisperX), som (ffmpeg) e render (Remotion).
- **7 estações e seus agentes:**

  | Estação | Agente | Cor |
  |---|---|---|
  | Pauta | Pauteiro | #C9A2F2 |
  | Roteiro | Roteirista | #6AA6F8 |
  | Voz | Narrador | #F07167 |
  | Visual | Diretor de arte | #4CC38A |
  | Som | Sonoplasta | #55D6DE |
  | Montagem | Editor | #E8C547 |
  | Pente-fino | Inspetor | #FF8FB1 |

  O Coordenador, que é o Assistente, usa a cor #F2A93B.
- **Modos de parada:** "Revisar o principal" (padrão), "Automático" e "Controle total". Nada vai ao ar sem aprovação. **Não existe esteira automática**: ela saiu do plano por escolha do dono.
- **Formatos por canal e por tema:** Longo + shorts (padrão), Só shorts (soltos ou em série) e Só longo. Um canal só de TikTok começa em Só shorts.
- **Moldes:** a recomendação é ter 2 a 3 por canal e alternar entre eles, para o canal não ficar com cara de "conteúdo inautêntico".
- **Pente-fino:** é a revisão final. Ele olha tudo o que pode tirar a monetização, inclusive a licença de cada música, imagem e som. Sem origem registrada, o vídeo não passa. A anti-repetição compara texto, imagens, música e o jeito dos títulos, e também os últimos 10 vídeos entre si.
- **Pauteiro:** o outlier é calculado como views ÷ **mediana** do canal.
- **Segurança:**
  - O agente que lê a internet não pode publicar, agendar, gastar nem ver chaves.
  - Publicar, agendar e gastar passam sempre pela aprovação do dono.
  - Nunca pedir chaves de API no chat.
- **Licenças:** só copiar código e texto de projetos MIT, Apache ou BSD, com créditos. Projetos AGPL e projetos sem licença servem só como ideia.
- **Animação:** Remotion (gratuito para pessoa física ou equipe de até 3). HyperFrames fica como alternativa para um teste comparativo.

## Pendências

- Ver a placa de vídeo do PC. Ela decide o motor de voz: NVIDIA com 8 GB ou mais roda VoxCPM2 local; com AMD, o caminho é outro.
- Definir se o código novo fica num repositório privado próprio, chamado "usina".
- Regras de dinheiro, conferidas em dezembro de 2026:
  - A partir de 1º/2/2027, o Programa de Parcerias do YouTube pede 8.000 horas ou 20 milhões de views de Shorts.
  - O TikTok só paga vídeos com 1 minuto ou mais.
- Material da plataforma antiga: não copiar código protegido. Nunca abrir nem compartilhar `client_secret.json` e `token.json`.
