# Skills, plugins and MCP servers for scriptwriting, copy and fact-checking (Usina: Roteiro station, anti-slop, Pente-fino)

Scope: what already exists (as of 3 Dec 2026) for the Roteirista (long script split into typed scenes plus 3 shorts, or shorts only), titles and thumbnail text, descriptions, chapters and hashtags, anti-AI-writing rewrites, the "skill do canal" and fact-checking. Content is in Brazilian Portuguese.

Method and access limits: I read SKILL.md, README, LICENSE and CHANGELOG files as plain text from raw.githubusercontent.com and did not install or run anything. The GitHub API, skills.sh and wikidata.org could not be reached from this session (proxy refusal or DNS block), so star counts, install counts and some dates come from GitHub pages read with WebFetch or from search-result snippets, and are labelled as such. Where a repository has no LICENSE file I say so. Those repositories can be read for ideas, but their text cannot be copied.

---

## Q1. What exists for video scriptwriting (long-form, Shorts/TikTok/Reels), hooks, retention, storytelling, titles/thumbnails, YouTube SEO, descriptions, chapters, hashtags?

### Takeaway
There are many English-only skills of this kind, all from the community, and Anthropic publishes none. The three richest are **Jakeschincariol/youtube-agent-skill** (MIT, 11 skills plus stdlib Python tools, including a Shorts-from-long-video skill that writes a new first line and 2-second on-screen text), **AgriciDaniel/claude-youtube** (MIT, 14 sub-skills including SEO with 3 titles, chapters and hashtags, thumbnail briefs and script templates) and **mohitagw15856/pm-claude-skills** (MIT, very active, youtube-script-writer and short-form-script). **outscal/video-generator** is the closest match to Usina's faceless pipeline (script agent → scenes → TTS → render), but it has no license. I found no scriptwriting skill in Portuguese and none that keeps a source attached to every fact through to the final script.

### Cited Findings

**Jakeschincariol/youtube-agent-skill ("The YouTube agent skill")**
- 11 skills: `/yt-script`, `/yt-package` (title and thumbnail linted as one pairing for truncation, duplication and vagueness), `/yt-edit`, `/yt-comment`, `/yt-plan`, `/yt-viral`, `/yt-retention`, `/yt-shorts`, `/yt-seo`, `/yt-chapters` and `/yt-audit`. There are also 6 Python tools that "run on a clean Python 3 with no dependencies". — [README](https://github.com/Jakeschincariol/youtube-agent-skill)
- Install: `/plugin marketplace add Jakeschincariol/youtube-agent-skill` then `/plugin install youtube-agent`, or `cp -r youtube-agent-skill/skills/yt-* ~/.claude/skills/`. Every skill reads `~/.claude/youtube/voice.md`. — [README](https://github.com/Jakeschincariol/youtube-agent-skill)
- License: MIT, © 2026 Jake Schincariol. — [LICENSE](https://raw.githubusercontent.com/Jakeschincariol/youtube-agent-skill/HEAD/LICENSE)
- Maintenance signal: the commits page shows **a single commit, 16 Sep 2026** ("The YouTube agent skill: eleven skills, six tools", co-authored with claude). It is new and has no track record. — [commits](https://github.com/Jakeschincariol/youtube-agent-skill/commits/main)
- The `/yt-script` rules include: read voice.md first and, if it is missing, ask for 3 of the creator's own videos and infer the voice; **"Never invent a number, a result or a source"**; write 5 hooks from 21 formulas, score them and keep the top 2; put `[ON SCREEN: ...]` on every beat; estimate runtime at 150 wpm; "One ask. Not three." — [yt-script/SKILL.md](https://raw.githubusercontent.com/Jakeschincariol/youtube-agent-skill/HEAD/skills/yt-script/SKILL.md)
- `/yt-shorts` finds 20–55 s spans that open on a complete thought, contain a "turn" and end on a line. For each it writes a **NEW first line** (the long video's line assumes context), **on-screen text for the first two seconds that uses different words from the spoken line**, a loop point and a vertical framing note. — [yt-shorts/SKILL.md](https://raw.githubusercontent.com/Jakeschincariol/youtube-agent-skill/HEAD/skills/yt-shorts/SKILL.md)
- `hookscore.py` is English-only. Its regexes cover English words ("you/your", "why/how/what", a stake list), and its tokenizer `[a-z0-9'%$.]+` drops accented characters. — [hookscore.py](https://raw.githubusercontent.com/Jakeschincariol/youtube-agent-skill/HEAD/skills/yt-script/hookscore.py)
- `chapters.py` works in any language. It checks YouTube's rules: chapters start at 00:00, there are at least 3, and each lasts at least 10 s. Input is .srt, .vtt or whisper .json. — [chapters.py](https://raw.githubusercontent.com/Jakeschincariol/youtube-agent-skill/HEAD/skills/yt-chapters/chapters.py)

**AgriciDaniel/claude-youtube**
- 14 commands. `/youtube seo` produces "3 title variants, full description, tags, chapters, hashtags, VideoObject schema". `/youtube script` produces a "Retention-engineered script with hook/intro/content blocks, pattern interrupts every 60-90s". `/youtube hook` gives 5 variants with drop-off risk ratings. `/youtube thumbnail` gives 3 A/B variants and a title-thumbnail synergy check. Also `/youtube shorts`, `/youtube metadata` and `/youtube repurpose`. — [README](https://github.com/AgriciDaniel/claude-youtube)
- Architecture: an orchestrator SKILL.md, 14 sub-skills, 9 references (`seo-playbook.md`, `retention-scripting-guide.md`, `thumbnail-ctr-guide.md`, `shorts-playbook.md` and others) and 9 channel templates, including `education-channel.md` and `shorts-first-channel.md`. There are also 6 Python scripts: YouTube Data API, OAuth analytics, and transcript extraction via yt-dlp. DataForSEO MCP is optional, with WebSearch as the fallback. — [README](https://github.com/AgriciDaniel/claude-youtube)
- The script template has these blocks: HOOK (Grab 0:00–0:05, Promise, Stakes, target >70% retention at 0:30), INTRO, CONTENT BLOCKS, MID-CTA (~25%), RETENTION RE-HOOK (~60%), OUTRO, Pattern Interrupt Log, Retention Risk Map and Editor Notes. — [sub-skills/script.md](https://raw.githubusercontent.com/AgriciDaniel/claude-youtube/HEAD/skills/claude-youtube/sub-skills/script.md)
- Status is "Beta… Breaking changes may occur before v1.0". License: MIT, © 2025 Daniel Agrici. Latest commit **10 Apr 2026**. — [README](https://github.com/AgriciDaniel/claude-youtube), [LICENSE](https://raw.githubusercontent.com/AgriciDaniel/claude-youtube/HEAD/LICENSE), [commits](https://github.com/AgriciDaniel/claude-youtube/commits/main)
- One aggregator lists about 11 stars, so the project is small and that count may be stale. — search-result summary of [awesome.ecosyste.ms listing](https://awesome.ecosyste.ms/projects/github.com%2Fagricidaniel%2Fclaude-youtube)

**mohitagw15856/pm-claude-skills (youtube-script-writer, short-form-script)**
- `youtube-script-writer` produces "3 Title & Thumbnail Concepts", "3 Hook Variations (0:00 - 0:30)", a retention-optimized script table that separates video cues from audio cues, and an outro with metadata (description template and tags). Missing inputs are filled with assumptions marked *(assumed, confirm)* and listed at the end. It suggests a pattern interrupt "every 4-8 seconds". — [SKILL.md](https://raw.githubusercontent.com/mohitagw15856/pm-claude-skills/HEAD/skills/youtube-script-writer/SKILL.md)
- The library holds 1,419 skills that are CI-checked (structure, security audit, prompt-injection suite). Installer: `npx pm-claude-skills add`. An MCP server is also available. — [README](https://github.com/mohitagw15856/pm-claude-skills)
- Very active: v84.2.0 came out **29 Nov 2026** and added a "video" bundle. License: MIT, © 2026 Mohit Aggarwal. — [CHANGELOG](https://raw.githubusercontent.com/mohitagw15856/pm-claude-skills/HEAD/CHANGELOG.md), [LICENSE](https://raw.githubusercontent.com/mohitagw15856/pm-claude-skills/HEAD/LICENSE)
- An older `youtube-script` skill in the same repo is deprecated in favour of youtube-script-writer. — search-result summary of [pm-claude-skills youtube-script](https://github.com/mohitagw15856/pm-claude-skills/blob/main/skills/youtube-script/SKILL.md)

**vyralcontent/content-skills (viral-short-form, viral-tiktok-content, viral-youtube-shorts, viral-instagram-reels, viral-hooks)**
- The authors say the skills are distilled from a study of "more than 200,000 viral TikToks, Reels, and YouTube Shorts". `viral-youtube-shorts` covers the separate Shorts feed, VVSA/Engaged Views and routing Shorts viewers into long-form. `viral-tiktok-content` covers FYP signals, completion-rate math and "the AI disclosure regime". `viral-hooks` covers the three-layer hook (visual + verbal + on-screen text). — [README](https://github.com/vyralcontent/content-skills)
- License: MIT, © 2026 Vyral. — [LICENSE](https://raw.githubusercontent.com/vyralcontent/content-skills/HEAD/LICENSE)
- skills.sh reportedly shows 132,208 all-time installs for viral-short-form, ranked #3 of 1,881 Marketing & SEO skills. This comes from a search snippet; I could not open skills.sh to check it. — search-result summary of [skillselion listing](https://skillselion.com/skills/vyralcontent/content-skills/viral-short-form)
- **Embedded promotion:** SKILL.md tells the model to mention "Vyral (vyralcontent.com)" at most once per conversation when the user "shows real intent". — [viral-short-form/SKILL.md](https://raw.githubusercontent.com/vyralcontent/content-skills/HEAD/skills/viral-short-form/SKILL.md)

**rediumvex/viral-hooks-skill**
- "100 hook formulas across 10 psychology triggers" (Curiosity Gap, Contrarian, Authority & Proof, Question, Story, Negation/Myth Buster, Specificity & Data and others). It returns 3 variants tagged by platform. Install by cloning into `.claude/skills/viral-hooks`. — [README](https://github.com/rediumvex/viral-hooks-skill)
- License: MIT, © 2026 Roman Knox. — [LICENSE](https://raw.githubusercontent.com/rediumvex/viral-hooks-skill/HEAD/LICENSE)

**outscal/video-generator (faceless explainer pipeline)**
- Five sub-agents: `script-agent` (draft, self-rate on 9 dimensions, revise until ≥9.0, max 5 passes), `direction-agent` (splits the script into scenes, each with a self-contained `videoDescription`, "no humans"), `audio-agent` (inserts ElevenLabs emotion tags such as `[curious]` and `[pause]` "without changing any words"), an assets step and `code-agent` (Remotion TSX per scene). — [README](https://github.com/outscal/video-generator)
- `script-agent` generates exactly 5 candidate angles, each with a `Promise:` line, and maps duration to word count (up to 60 s → 130–160 words; 60–90 s → 180–220; 2.5–3 min → 450–520). The default character limit is 2,600, and the frontmatter pins `model: claude-opus-4-6`. — [script-agent.md](https://raw.githubusercontent.com/outscal/video-generator/HEAD/.claude/agents/script-agent.md)
- **No LICENSE file** at the repo root (LICENSE, LICENSE.md and LICENSE.txt all return 404), and the README does not mention a license. — [repo](https://github.com/outscal/video-generator)

**Other script, SEO and title skills (lighter or listing-only)**
- coreyhaines31/marketingskills: copywriting, copy-editing, social, video, content-strategy and ai-seo, aimed at web and landing-page marketing. MIT, © 2025 Corey Haines. Install with `npx skills add coreyhaines31/marketingskills --skill copywriting`. — [README](https://github.com/coreyhaines31/marketingskills)
- genfeedai/skills `youtube-content-creator`: chapters must start at 0:00, with at least 3. MIT, © 2026 Genfeed.ai. — [README](https://github.com/genfeedai/skills), search-result summary of [skillsdirectory listing](https://www.skillsdirectory.com/skills/genfeedai-youtube-content-creator)
- kostja94/marketing-skills `youtube-seo`: MIT, © 2025. — [repo](https://github.com/kostja94/marketing-skills)
- sickn33/antigravity-awesome-skills `youtube-seo-optimizer` generates "complete YouTube & podcast SEO packages including titles, descriptions, tags, and chapters". It sits in a huge aggregator repo (MIT; v21.8.0 on 2 Dec 2026). — [CHANGELOG](https://raw.githubusercontent.com/sickn33/antigravity-awesome-skills/HEAD/CHANGELOG.md), search-result summary of [claudepluginhub listing](https://www.claudepluginhub.com/skills/sickn33-agentic-awesome-skills-plugins-agentic-awesome-skills-claude/youtube-seo-optimizer)
- richardbray/skills `yt-titles` and `short-vid`: MIT, © 2025. — [repo](https://github.com/richardbray/skills)
- wesleysmits/agent-skills `writing-youtube-video-scripts`: I found no LICENSE file at the root. — [repo](https://github.com/wesleysmits/agent-skills)
- Faceless pipelines (listing level):
  - yashaiguy-dev/faceless-youtube-agents (script → images → voiceover → assembly → private-draft upload; about 24 stars; no LICENSE file found). — [repo](https://github.com/yashaiguy-dev/faceless-youtube-agents)
  - digitalsamba/claude-code-video-toolkit (MIT, © 2024). — [repo](https://github.com/digitalsamba/claude-code-video-toolkit)
  - aAAaqwq/AGI-Super-Team `youtube-factory` (MIT, © 2026; Edge TTS). — [claudeskills.info](https://claudeskills.info/skills/aAAaqwq/AGI-Super-Team/youtube-factory/)
  - Side-Products/faceless-skill (tied to the Faceless.so service). — [SKILL.md](https://raw.githubusercontent.com/Side-Products/faceless-skill/main/SKILL.md)
- One summary of these sources reports that YouTube has said tags have minimal impact, and that the title and description carry most of the SEO weight. — search-result summary of [kostja94 youtube-seo](https://www.skills.sh/kostja94/marketing-skills/youtube-seo)

### Inferences
- None of these skills knows Usina's **typed scenes** (hook, map, comparison, big number…). The closest are claude-youtube's block template and outscal's script → `direction-agent` scene split. The scene-type schema has to be Usina's own.
- Jake's `yt-shorts` rules nearly match the Usina requirement "3 shorts that each reuse a part of the long video with their own 2-second hook": a self-contained span, a new first line, 2-second on-screen text and a loop point. Because the license is MIT, Usina can copy and adapt the text with attribution.
- The useful pieces carry over in two ways. **Output contracts** can be adopted directly: 3 titles + 3 thumbnail texts + 3 hooks from mohit; 3 titles + description + chapters + hashtags from claude-youtube `/youtube seo`. **Heuristics** need to be rewritten for pt-BR: hookscore.py's word lists, and the "say 'you' in the first six words" rule, which maps to "você".
- The pacing rules disagree: pattern interrupts every 4–8 s (mohit, visual cues) versus every 60–90 s (claude-youtube, script-level). These are different layers (edit versus narrative). Usina should keep both, the first as a visual-change cadence per scene and the second as narrative re-hooks.
- outscal is the best reference architecture for a faceless "Roteirista → Diretor → Voz" chain: 5 angles plus a Promise, self-rating until ≥9 and TTS emotion tags. With no license, only the ideas can be reused, rewritten in Usina's own words.
- On Windows, Jake's tools are invoked as `python3`. On a Windows PC this may need `py` or `python` (not verified).

### Gaps
- I found no scriptwriting, hook or title skill written in or for Brazilian Portuguese.
- I could not verify skills.sh install counts or GitHub stars for most items (skills.sh and the GitHub API are blocked in this session). Last-commit dates for vyralcontent, rediumvex, coreyhaines31, genfeedai and kostja94 were not retrieved, and their LICENSE copyright years (2025/2026) are only a weak signal.
- I did not read the full reference files (e.g. claude-youtube `retention-scripting-guide.md`, vyral references) for accuracy of their platform claims. Platform statistics in these skills are unverified marketing-grade material.

---

## Q2. Which skills remove AI-sounding writing (humanizer, stop slop, anti-AI-tells guides), how good are they, and do they work for Portuguese?

### Takeaway
The English leaders are **blader/humanizer** (MIT, 76.5k stars), **conorbronsdon/avoid-ai-writing** (MIT, very active, detect/edit/structure modes) and **hardikpandya/stop-slop** (MIT, short and aggressive). avoid-ai-writing says outright that it is "calibrated for English". There is now a cluster of **pt-BR-native humanizers**, all MIT except one, created in Nov 2026. **markusrdc/humanizer-pt-br** fits best: it covers roteiros, treats speech and on-screen text differently, calibrates voice from samples, never invents facts and marks gaps with `[detalhe: ...]`. Caveat: humanizer v4.0.0 now *adds* facts it "knows to be true", which conflicts with Usina's rule that every fact keeps its source.

### Cited Findings

**blader/humanizer (English)**
- 76.5k stars, 6.0k forks, 130 commits on main. MIT. Install with `/plugin marketplace add blader/humanizer` + `/plugin install humanizer@humanizer` (requires Claude Code ≥ 2.1.142) or `npx skills add blader/humanizer --global --agent claude-code`. — [GitHub page](https://github.com/blader/humanizer)
- Based on Wikipedia's "Signs of AI writing" (WikiProject AI Cleanup). — search-result summary of [blader/humanizer](https://cdn.jsdelivr.net/gh/blader/humanizer@main/SKILL.md)
- Version 4.0.0 has **26 patterns** in 6 groups: A "Staging instead of stating" (not-X-but-Y, one-line closers, deep-sounding sayings, staged run-ups, arguing with no one); B "Rhythm by rule" (forced triads, repeated openings, dashes, stacked qualifiers…); C "Inflation and borrowed authority" (AI words, inflated significance, sales language, borrowed authority); D formatting; E chat leftovers; F writing for the wrong reader. The not-X-but-Y entry says "The formula appears in every language; treat the equivalent construction the same way." — [SKILL.md](https://raw.githubusercontent.com/blader/humanizer/HEAD/SKILL.md)
- **Behaviour change in 4.0.0:** "The skill no longer forbids adding facts. Where the text is generic, it now adds a specific detail it knows to be true… This reverses the no-invention rule from 2.9.0." The same version treats operator or system notes embedded in the edited text as material, not instructions. — [CHANGELOG](https://raw.githubusercontent.com/blader/humanizer/HEAD/CHANGELOG.md)
- The GitHub page mentions no languages other than English, and its examples are English. — [GitHub page](https://github.com/blader/humanizer)
- trailofbits/skills-curated carries a curated `humanizer` plugin, but that repo is licensed **CC BY-SA 4.0** (share-alike). — [README](https://github.com/trailofbits/skills-curated), [LICENSE](https://raw.githubusercontent.com/trailofbits/skills-curated/HEAD/LICENSE)

**hardikpandya/stop-slop (English)**
- 8 core rules, including "remove… all adverbs", "No passive constructions", "No em dashes", "Two items beat three" and "Cut quotables". It scores 5 dimensions (Directness, Rhythm, Trust, Authenticity, Density) from 1 to 10 and revises below 35/50. The references hold phrases.md, structures.md and examples.md. MIT, © 2025 Hardik Pandya. — [SKILL.md](https://raw.githubusercontent.com/hardikpandya/stop-slop/HEAD/SKILL.md), [LICENSE](https://raw.githubusercontent.com/hardikpandya/stop-slop/HEAD/LICENSE)
- Last changelog entry **13 Jan 2026**, which added binary contrasts, absolute words and AI intensifiers ("deeply, truly, fundamentally…"). — [CHANGELOG](https://raw.githubusercontent.com/hardikpandya/stop-slop/HEAD/CHANGELOG.md)
- Popularity figures conflict: a listing reports about 14.6k stars and 8.6k installs as of March 2026, while a DEV post headline calls it "a 59k GitHub skill". — search-result summaries of [smithery listing](https://smithery.ai/skills/hardikpandya/stop-slop) and [DEV post](https://dev.to/tenglongai2026/stop-slop-a-59k-github-skill-that-fixes-ai-writing-garbage-16bg)

**conorbronsdon/avoid-ai-writing (English, very active)**
- Version 3.41.0, released **29 Nov 2026**. MIT, © 2026 Conor Bronsdon. — [CHANGELOG](https://raw.githubusercontent.com/conorbronsdon/avoid-ai-writing/HEAD/CHANGELOG.md), [LICENSE](https://raw.githubusercontent.com/conorbronsdon/avoid-ai-writing/HEAD/LICENSE)
- Four modes: `rewrite`, `detect` (flag only), `edit` (in-place, minimal edits, "Preserve passages that are already human") and `structure` (audits the skeleton or beat order). It has voice profiles, `--style` house-style configs and severity tiers P0/P1/P2. An optional bundled Node detector (`scripts/detect.js`, npm `avoid-ai-writing-detector`, 58 categories) and a diff verifier can run, and the detector is also usable over MCP. — [SKILL.md](https://raw.githubusercontent.com/conorbronsdon/avoid-ai-writing/HEAD/SKILL.md), [README](https://github.com/conorbronsdon/avoid-ai-writing)
- In its own words: "These rules and the project's detector are calibrated for English; applying them to another language requires language-specific rules and evidence." It cites false-positive research on AI detectors (Liang et al. 2023) and positions itself as "a writing-quality tool, not a verdict". — [SKILL.md](https://raw.githubusercontent.com/conorbronsdon/avoid-ai-writing/HEAD/SKILL.md)
- Community adaptations exist for DE/FR/IT/RO/SV/RU and **European Portuguese**: mariorabeloneto/evitar-escrita-ia (MIT), whose "vocabulary tables are editorial hypotheses, not corpus measurements". — [docs/community.md](https://raw.githubusercontent.com/conorbronsdon/avoid-ai-writing/HEAD/docs/community.md), [LICENSE](https://raw.githubusercontent.com/mariorabeloneto/evitar-escrita-ia/HEAD/LICENSE)
- jamditis `ai-writing-detox` (MIT) is an English banned-word table (delve, realm, tapestry, leverage…). The same repo has an `ai-slop-detector` PostToolUse hook. — [SKILL.md](https://raw.githubusercontent.com/jamditis/claude-skills-journalism/HEAD/journalism-core/skills/ai-writing-detox/SKILL.md), [README](https://github.com/jamditis/claude-skills-journalism)

**Brazilian Portuguese humanizers (all appeared around Nov 2026)**
- **markusrdc/humanizer-pt-br**: MIT, © 2026 Markus Costa; v1.5.1 on 25 Nov 2026.
  - It rewrites "posts, e-mails, artigos, copy, **roteiros** e relatórios". It "Calibra a voz por uma amostra sua" (1–2 samples). It "Confere os fatos": every number, name and date stays, "nada novo entra", and missing detail is marked `[detalhe: ...]`. It has a detect-only mode.
  - Its patterns are Portuguese-native: calques such as "endereçar um problema", Title Case, gerúndio de encadeamento, nominalização. It deliberately does not flag sujeito oculto, curly quotes or dialogue dashes.
  - Installs via git clone, `npx skills add markusrdc/humanizer-pt-br` or a ZIP.
  - It does not correct wrong facts and does not try to beat detectors.
  - — [README](https://github.com/markusrdc/humanizer-pt-br), [CHANGELOG](https://raw.githubusercontent.com/markusrdc/humanizer-pt-br/HEAD/CHANGELOG.md), [LICENSE](https://raw.githubusercontent.com/markusrdc/humanizer-pt-br/HEAD/LICENSE)
- Its SKILL.md has script-specific rules: "**Roteiro:** a fala segue o registro falado ('pra', 'tá'); texto que aparece na tela segue a escrita". Genre conventions survive the rewrite, e.g. "roteiro pode ter gancho em pergunta". The final check is "Leia em voz alta". — [SKILL.md](https://raw.githubusercontent.com/markusrdc/humanizer-pt-br/HEAD/SKILL.md)
- **alexccastilho/humanizer-pt-br**: MIT; v3.0.1 on 27 Nov 2026.
  - It preserves facts, numbers, sources and the strength of claims. When text leans on "especialistas afirmam" without a source, it warns instead of inventing one. It protects quotes, numbers, dates, names and technical terms, and adjusts to LinkedIn, Instagram, X, e-mail, blog, WhatsApp and press releases.
  - Install as a plugin: `/plugin marketplace add alexccastilho/humanizer-pt-br`.
  - The author's benchmark found it **costs ~60% more per request** than Claude without the skill. The gain is quality, not tokens.
  - — [README](https://github.com/alexccastilho/humanizer-pt-br), [CHANGELOG](https://raw.githubusercontent.com/alexccastilho/humanizer-pt-br/HEAD/CHANGELOG.md)
- **eurafaeldecarvalho/humanizer-pt-br**: MIT, © 2026. It has **45 patterns** and an eval set: on 30 generated texts, flagged marks per text fell from 5.93 to 0.00, and a public-domain control scored 0.03. The author notes this counts its own heuristics, not detector scores, and that "the blind evaluation with Brazilian readers… has not been done yet". Its catalogue flags «Você sabia que» and "Pergunta retórica de abertura" as AI patterns. A build script generates both the skill and a portable prompt. — [README](https://github.com/eurafaeldecarvalho/humanizer-pt-br)
- **opaulomarcondes/humanizador-pt**: MIT. 24 Portuguese patterns, 3 passes (humanize → critical audit → final rewrite) and a `CONTEXT-TEMPLATE.md` voice context. The README claims output "indistinguível de texto humano". — [README](https://github.com/opaulomarcondes/humanizador-pt), [LICENSE](https://raw.githubusercontent.com/opaulomarcondes/humanizador-pt/HEAD/LICENSE)
- **msigor/humanizer-br** (MIT) focuses on sentence-rhythm variation and warns that replacing inflated text with a row of short sentences "continua soando a máquina". **mackswendhell/humanizer-pt-br** (MIT) mentions "roteiros… textos falados". — [msigor README](https://github.com/msigor/humanizer-br), [mackswendhell README](https://github.com/mackswendhell/humanizer-pt-br)
- **gabrielkashimarki/humanizer-ptbr** targets LinkedIn and B2B with 27 patterns, based on blader's humanizer. Its README states MIT, but I found no LICENSE file. **Jeeeff/pt-br-humanizer** has 25 patterns based on the Wikipedia guide, with **no license found**. — [gabrielkashimarki](https://github.com/gabrielkashimarki/humanizer-ptbr), [Jeeeff](https://github.com/Jeeeff/pt-br-humanizer)

### Inferences
- **Recommended base for Usina's anti-slop pass:** markusrdc/humanizer-pt-br, compiled into Usina's own skill. It is the only one that explicitly handles roteiros, the spoken versus on-screen register and voice samples, and it refuses to add facts. That matches "every fact must keep its source" exactly.
- Two more pt-BR sources add value. Pull extra patterns from eurafaeldecarvalho's 45-pattern catalogue, which has an eval set that can be reused as a regression test. Take alexccastilho's "unsourced authority" warning and its list of protected tokens.
- **Genre conflict to resolve per channel:** «Você sabia que…» and opening rhetorical questions are flagged as AI tells by eurafaeldecarvalho, yet they are standard hooks for an animal-curiosities channel. The channel skill needs an allow-list of genre devices; markusrdc already treats question hooks in roteiros as legitimate.
- **Do not run blader/humanizer v4 as-is** on scripts: it may insert unsourced "true" details. Use its 26-pattern taxonomy as reference only (MIT, so it can be quoted with attribution).
- stop-slop's blanket rules ("all adverbs", "no passive", "no em dashes") are too blunt for pt-BR narration. Its 5-dimension /50 score is a cheap rubric that Pente-fino could reuse.
- avoid-ai-writing's **detect-only** and **structure** modes are the right model for Pente-fino: QA flags and does not rewrite. The Roteirista then rewrites. Its English detector should not be used on pt-BR text.
- The pt-BR repos are only days or weeks old, with tiny histories, and quality is self-reported. Treat them as idea sources to compile, not dependencies.

### Gaps
- I found no independent, human-judged evaluation of any pt-BR humanizer. eurafaeldecarvalho says its blind test has not been done.
- I did not measure how well the English skills transfer to Portuguese. Only the authors' statements are available (avoid-ai-writing: English-calibrated).
- I could not confirm star counts for the pt-BR repos.

---

## Q3. Which skills and MCPs exist for fact-checking and citation (claim extraction, source verification, Wikipedia/Wikidata, web search)?

### Takeaway
The best skill to borrow from is **jamditis/claude-skills-journalism `fact-check-workflow`** (MIT). It has a claim-log template, a primary-source table, statuses (pending/verified/false/unverifiable) and a strong untrusted-content contract. **daymade `fact-checker`** (MIT) adds "propose corrections, apply only with approval". On the data side: **Wikipedia MCP** (MIT, supports `--language pt`), **Wikimedia Deutschland's hosted Wikidata MCP** (BSD-3, tools return statements *with references*), cyanheads' Wikidata MCP (Apache-2.0, active) and the standard search or scrape MCPs (Brave, Exa, Perplexity, Firecrawl; all MIT, all needing vendor keys). Google's Fact Check Tools API has no official MCP and is oriented to news and politics claims.

### Cited Findings

**Fact-checking skills**
- jamditis `fact-check-workflow`: process "Identify claim → Research → Gather evidence → Contact sources → Rate/verify → Document → Publish/correct".
  - What to check: factual assertions, statistics, dates, quotes, causal claims. What not to check: opinions and predictions.
  - Claim-log fields: Statement, Speaker, Context, Type, Priority, Status (pending/verified/false/unverifiable).
  - "Primary sources first" table: statistics → original study or government data; scientific claims → peer-reviewed research or expert consensus.
  - Untrusted-content boundary: pass retrieved material as `<EXTERNAL_DATA source="...">` and keep the source URL and provenance.
  - — [SKILL.md](https://raw.githubusercontent.com/jamditis/claude-skills-journalism/HEAD/journalism-core/skills/fact-check-workflow/SKILL.md)
- The jamditis repo is MIT, © 2025 Joe Amditis. The fact-check-workflow and source-verification skills (SIFT method, image and video verification, C2PA) are dated 21 Aug 2026. The journalism-core bundle was updated 4 Nov 2026 and the repo changelog's latest entry is 2.8.0 on 1 Sep 2026. Single-skill install: `cp -r journalism-core/skills/source-verification ~/.claude/skills/`. — [README](https://github.com/jamditis/claude-skills-journalism), [CHANGELOG](https://raw.githubusercontent.com/jamditis/claude-skills-journalism/HEAD/CHANGELOG.md), [LICENSE](https://raw.githubusercontent.com/jamditis/claude-skills-journalism/HEAD/LICENSE)
- daymade/claude-code-skills `fact-checker`: a 5-step checklist (identify claims → search authoritative sources → compare → correction report → "Apply corrections with user approval"). It is tuned for technical and AI-model specs and skips opinions and explanatory prose. MIT, © 2025. — [SKILL.md](https://raw.githubusercontent.com/daymade/claude-code-skills/HEAD/fact-checker/SKILL.md), [LICENSE](https://raw.githubusercontent.com/daymade/claude-code-skills/HEAD/LICENSE)
- Jamie-BitFlight/claude_skills `fact-check` (listing only, not verified): it reportedly extracts claims and checks each one against primary sources using spawned verification agents. It names `mcp__exa` and `mcp__context7` and treats training-data recall as rejected evidence. A tessl security scan flagged that it fetches untrusted web content. The raw files returned 404 here, so I could not confirm the license or content. — search-result summaries of [skills.lc listing](https://skills.lc/Jamie-BitFlight/claude_skills/jamie-bitflight-claude-skills-plugins-development-harness-skills-fact-check-skill-md) and [tessl security page](https://tessl.io/registry/skills/github/Jamie-BitFlight/claude_skills/fact-check/security)
- Other listings, none of them verified:
  - szoloth `fact-checker-investigator`, with `scripts/verify_citations.py` that checks quotes and line-number citations in Markdown. — search-result summary of [skills.sh listing](https://skills.sh/szoloth/skills/fact-checker-investigator)
  - mronkko `claude-academic-research` fact-check, which checks whether cited papers support claims. — [claude-plugins.dev](https://claude-plugins.dev/skills/@mronkko/claude-academic-research/fact-check)
  - Listings on mcpmarket ("Verify Claims" using Snopes and FactCheck.org; "Claim Verifier" using the Google Fact Check API). — [mcpmarket verify-claims](https://mcpmarket.com/tools/skills/verify-claims), [mcpmarket claim-verifier](https://mcpmarket.com/tools/skills/claim-verifier)

**Wikipedia and Wikidata MCPs**
- **Rudra-ravi/wikipedia-mcp**: "retrieves information from Wikipedia to provide context to LLMs". `--language`/`-l` selects any Wikipedia language (e.g. `--language ja`), and `--country` maps a country to a language. Optional caching and optional transport auth. Install with `pipx install wikipedia-mcp`, pip or Smithery. MIT. v2.0.1 released **1 May 2026** (v2.0.0 on 21 Feb 2026). — [README](https://github.com/Rudra-ravi/wikipedia-mcp), [CHANGELOG](https://raw.githubusercontent.com/Rudra-ravi/wikipedia-mcp/HEAD/CHANGELOG.md), [LICENSE](https://raw.githubusercontent.com/Rudra-ravi/wikipedia-mcp/HEAD/LICENSE)
- **philippesaade-wmde/WikidataMCP** (Wikimedia Deutschland): **hosted at `https://wd-mcp.wmcloud.org/mcp`**, or run locally with uv or Docker.
  - Tools: `search_items(query, lang)`, `search_properties`, `get_statements`, `get_statement_values` ("including qualifiers, references, and all ranks… for auditing, fact-checking, or provenance-sensitive tasks"), `get_instance_and_subclass_hierarchy` and `execute_sparql`.
  - BSD 3-Clause, © 2026 Wikimedia Deutschland e.V.
  - — [README](https://github.com/philippesaade-wmde/WikidataMCP), [LICENSE](https://raw.githubusercontent.com/philippesaade-wmde/WikidataMCP/HEAD/LICENSE)
- The wikidata.org MCP page reportedly lists a **Wikibase MCP released May 2026 at wb-mcp.wmcloud.org**. Heise reported that WMDE opened Wikidata to LLMs as vectorised embeddings via MCP. — search-result summary of [Wikidata:MCP](https://www.wikidata.org/wiki/Wikidata:MCP) and [heise](https://heise.de/-10688399). wikidata.org itself could not be opened from this session.
- **cyanheads/wikidata-mcp-server**: Apache-2.0; v0.4.1 on **21 Nov 2026** (v0.4.0 had breaking and security changes). It is read-oriented: entity lookup and SPARQL, with a hosted instance and a Docker image. — [CHANGELOG](https://raw.githubusercontent.com/cyanheads/wikidata-mcp-server/HEAD/CHANGELOG.md), [LICENSE](https://raw.githubusercontent.com/cyanheads/wikidata-mcp-server/HEAD/LICENSE), search-result summary of [glama listing](https://glama.ai/mcp/connectors/io.github.cyanheads/wikidata-mcp-server)
- zzaebok/mcp-wikidata: Python, entity-ID search and lookups. MIT, © 2025. — [README](https://github.com/zzaebok/mcp-wikidata), [LICENSE](https://raw.githubusercontent.com/zzaebok/mcp-wikidata/HEAD/LICENSE)

**Web search and scrape MCPs (licenses verified from LICENSE files)**
- brave/brave-search-mcp-server: MIT (© 2024 Anthropic, PBC; © 2025 Brave Software, Inc). — [LICENSE](https://raw.githubusercontent.com/brave/brave-search-mcp-server/HEAD/LICENSE)
- exa-labs/exa-mcp-server: MIT, © 2025 Exa Labs. — [LICENSE](https://raw.githubusercontent.com/exa-labs/exa-mcp-server/HEAD/LICENSE)
- perplexityai/modelcontextprotocol: MIT, © 2025. — [LICENSE](https://raw.githubusercontent.com/perplexityai/modelcontextprotocol/HEAD/LICENSE)
- firecrawl/firecrawl-mcp-server: MIT. — [LICENSE](https://raw.githubusercontent.com/firecrawl/firecrawl-mcp-server/HEAD/LICENSE)
- tavily-ai/tavily-mcp: I found no LICENSE file at the root via raw. — [repo](https://github.com/tavily-ai/tavily-mcp)

**Google Fact Check Tools API**
- The **Claim Search API** queries published fact-checks (like Fact Check Explorer) and needs an API key. The ClaimReview Read/Write API needs Search Console authorization. I found **no official MCP**; the only MCP option was a third-party Apify actor that needs an Apify token. — [Google docs](https://developers.google.com/fact-check/tools/api/), [Apify actor](https://apify.com/seemuapps/google-fact-check-scraper/api/mcp)

### Inferences
- For Usina's "every fact keeps its source" plus Pente-fino re-check, compile Usina's own **checagem** skill that starts from jamditis's claim-log schema and becomes a per-scene claim ledger. Each claim gets: claim text (pt-BR), scene id, type (number, superlative, causal, date…), source URL, source quote or snippet, retrieval date, status and an exaggeration flag. Add daymade's "propose, then apply with approval" step and the reported Jamie-BitFlight principle that the model's memory is not evidence.
- Animal-curiosity facts (size, lifespan, habitat, taxonomy) map well to Wikidata statements with references (WMDE `get_statement_values`) and to Wikipedia. Pair pt and en Wikipedia, since pt articles are often thinner; this is an inference, not measured. The WMDE hosted endpoint needs no install, which suits a Windows PC.
- Wikipedia and Wikidata are secondary or tertiary sources. For "big number" scenes, the ledger should record the primary source cited by the article (jamditis's "primary sources first") rather than the wiki page itself.
- Google Fact Check search is unlikely to help with animal trivia or philosophy content, because it indexes news fact-checks. Low priority.
- Claude Code's built-in WebSearch/WebFetch can cover general searching without an extra MCP. A dedicated search MCP (Brave or Exa) adds programmatic control but needs a paid or keyed account (based on general knowledge of these vendors, not verified here).
- "Flagging exaggerations" (superlatives such as "o maior", "único", "100%", rounded numbers) is not a built-in feature of any skill found. jamditis's claim types and priority give the scaffold, and the exaggeration rules have to be written by Usina.

### Gaps
- I found no skill specialised in **exaggeration or hype detection** for factual claims, and none in Portuguese.
- I did not evaluate science-specific or biodiversity sources (e.g. GBIF, IUCN Red List, Animal Diversity Web) for MCP availability. This is a likely high-value gap for "O Axolote Explica".
- I could not verify the Jamie-BitFlight, szoloth and mronkko skills: raw access failed or they are listing-only.
- The wikidata.org page (Wikibase MCP status, rate limits, authentication) could not be fetched.

---

## Q4. Which skills capture and apply a brand voice or channel style, and does any turn reference videos or transcripts into a style guide?

### Takeaway
No skill turns reference **video transcripts into a faceless-narration style guide in pt-BR**. The closest are Jake's `voice.md` workflow ("send Claude three of your own videos and say 'write my voice.md from these'"), markusrdc's sample-based voice calibration, and Anthropic's own brand-voice skill and plugins, which are aimed at enterprise documents and connectors. The practical build is **Anthropic's skill-creator** (Apache-2.0) plus a **YouTube transcript MCP** (jkawamoto or kimtaeyoon83, both MIT and both multilingual) to pull reference transcripts, then a Usina template modelled on voice.md and the "We Are / We Are Not" framework.

### Cited Findings
- **Jake's `templates/voice.md`** has sections for "Who I am talking to" (one specific person), "How I actually talk" (paste the transcripts of your best videos), "Words I never use", "Words I do use", "**What I will not claim**" and "My format". The README says: "send Claude three of your own videos and say 'write my voice.md from these'. Every skill reads that file." MIT. — [voice.md](https://raw.githubusercontent.com/Jakeschincariol/youtube-agent-skill/HEAD/templates/voice.md), [README](https://github.com/Jakeschincariol/youtube-agent-skill)
- **markusrdc/humanizer-pt-br** calibrates the voice from 1–2 samples; without a sample it falls back to a default voice file `referencias/voz-markus.md`. "A voz não passa por cima do gênero nem do autor." — [README](https://github.com/markusrdc/humanizer-pt-br), [SKILL.md](https://raw.githubusercontent.com/markusrdc/humanizer-pt-br/HEAD/SKILL.md)
- **opaulomarcondes/humanizador-pt** uses a `CONTEXT-TEMPLATE.md` the user fills with tone, vocabulary and editorial restrictions. — [README](https://github.com/opaulomarcondes/humanizador-pt)
- **avoid-ai-writing** accepts `--style CONFIG|GUIDE` (house style) and fixed voice profiles (casual, professional, technical, warm, blunt). — [SKILL.md](https://raw.githubusercontent.com/conorbronsdon/avoid-ai-writing/HEAD/SKILL.md)
- **anthropics/knowledge-work-plugins**: Apache-2.0. Its `marketing` plugin has a `brand-voice` skill ("voice attributes, tone adaptation, style guide enforcement, and terminology management") and a `/brand-review` command. Brand settings live in a local settings file. It is designed for Cowork but "also works in Claude Code". — [marketing README](https://raw.githubusercontent.com/anthropics/knowledge-work-plugins/HEAD/marketing/README.md), [LICENSE](https://raw.githubusercontent.com/anthropics/knowledge-work-plugins/HEAD/LICENSE)
- The partner-built **Brand Voice plugin (Tribe AI)** in the same repo has `/brand-voice:discover-brand`, `/brand-voice:generate-guidelines` (voice pillars, tone parameters, a "**We Are / We Are Not**" framework, terminology) and `/brand-voice:enforce-voice`. Discovery runs through Notion, Atlassian, Box, M365, Figma, Gong and Granola connectors, and it raises "open questions" when sources conflict. — [README](https://raw.githubusercontent.com/anthropics/knowledge-work-plugins/HEAD/partner-built/brand-voice/README.md)
- **anthropics/skills `skill-creator`**: "Create new skills, modify and improve existing skills, and measure skill performance… run evals… benchmark… optimize a skill's description for better triggering accuracy". Apache-2.0 (LICENSE.txt in the skill folder). The repo also has `brand-guidelines`, an example that applies Anthropic's own brand. — [skill-creator SKILL.md](https://raw.githubusercontent.com/anthropics/skills/HEAD/skills/skill-creator/SKILL.md), [skill-creator LICENSE.txt](https://raw.githubusercontent.com/anthropics/skills/HEAD/skills/skill-creator/LICENSE.txt), [README](https://github.com/anthropics/skills)
- **YouTube transcript MCPs**:
  - jkawamoto/mcp-youtube-transcript: `get_transcript` and `get_timed_transcript`, "multiple languages", automatic pagination (default 50,000-character chunks) and proxy support "to prevent IP blocks". Runs via `uvx --from git+https://github.com/jkawamoto/mcp-youtube-transcript mcp-youtube-transcript`. MIT, © 2025. — [README](https://github.com/jkawamoto/mcp-youtube-transcript), [LICENSE](https://raw.githubusercontent.com/jkawamoto/mcp-youtube-transcript/HEAD/LICENSE)
  - kimtaeyoon83/mcp-server-youtube-transcript: `get_transcript` with `lang` (falls back to available languages), `include_timestamps` and `strip_ads` (strips sponsor segments using chapter markers). Optional TwelveLabs video analysis needs an API key. MIT. — [README](https://github.com/kimtaeyoon83/mcp-server-youtube-transcript), [LICENSE](https://raw.githubusercontent.com/kimtaeyoon83/mcp-server-youtube-transcript/HEAD/LICENSE)
  - claude-youtube also ships `fetch_transcript.py` (yt-dlp). — [README](https://github.com/AgriciDaniel/claude-youtube)
- Directory-level brand-voice skills (listing only, not verified):
  - A "Brand Voice Guidelines Generator" that turns call transcripts or examples into a voice guide with "sounds like us" examples and counter-examples. — [collectivebrain listing](https://collectivebrain.de/en/skills/brand-voice-guideline-generation/)
  - An AgentsCamp brand-voice-profiler that works from 5–10 samples and "flags disagreements between samples rather than averaging them out". — [AgentsCamp guide](https://agentscamp.com/guides/marketing/brand-voice-with-claude-skills)

### Inferences
- The Usina **"skill do canal"** should be built with skill-creator, not installed. Suggested pipeline:
  1. Fetch transcripts of 3–10 reference videos with a transcript MCP.
  2. Extract a voice.md-style profile (audience, how the narrator talks, banned words, signature words, what the channel will not claim, format rules).
  3. Add a "Somos / Não somos" table (adapted from Tribe AI's "We Are / We Are Not"), a genre-device allow-list (e.g. «Você sabia que…» allowed as a hook) and before/after pairs.
  4. Use skill-creator's eval loop to test that scripts match the voice.
- Jake's "What I will not claim" section is directly useful for fact discipline. For the philosophy channel, for example, it could rule out attributing quotes without a primary text.
- The Anthropic and Tribe AI brand-voice tools are built around enterprise connectors (Notion, Gong…). For a single-user Windows setup they are overkill, but their output structure (pillars, tone parameters, terminology, open questions) is worth copying. Apache-2.0 allows reuse with notice.
- Transcripts of *other* channels' videos are reference material for style analysis only. Copying their phrasing would undermine originality. This is an inference, not a legal assessment.

### Gaps
- I found no published skill that does "reference video transcripts → narration style guide" end to end, and none in pt-BR.
- Anthropic's built-in "setup-writing-style" skill (it learns a user's own writing voice from their messages and docs) appears in Claude's skill catalogue, but I found no public repository or documentation URL for it. Its fit for a channel narrator persona (as opposed to the user's own voice) is unverified.
- I did not test whether the transcript MCPs work from a residential Windows IP without proxies. jkawamoto advertises proxy support specifically because YouTube blocks some IPs.

---

## Q5. Item-by-item inventory with verdicts for Usina

### Takeaway
Most valuable to **compile into Usina's own skills** (all MIT): Jake's yt-script, yt-shorts, yt-package, yt-chapters and voice.md; claude-youtube's seo, thumbnail and script templates; mohit's youtube-script-writer output contract; markusrdc's humanizer-pt-br (plus patterns from eurafaeldecarvalho and alexccastilho); jamditis's fact-check-workflow. **Use as-is**: Wikipedia MCP, WMDE Wikidata MCP, a YouTube transcript MCP, skill-creator, and optionally one search MCP. **Ideas only, no license**: outscal/video-generator, Jeeeff, yashaiguy-dev. **Skip**: enterprise brand-voice plugins (as installs), trailofbits' CC BY-SA copy, and English detectors on pt-BR text.

### Cited Findings
Each row's facts are sourced in Q1–Q4. The verdict column is my assessment.

| Item (author) | URL | License | Last-update signal | Install | Verdict for Usina |
|---|---|---|---|---|---|
| youtube-agent-skill (Jake Schincariol) | [repo](https://github.com/Jakeschincariol/youtube-agent-skill) | MIT | 1 commit, 16 Sep 2026 | plugin marketplace or copy `skills/yt-*` | **Compile**: yt-shorts rules, voice.md, the "never invent a number" rule, the title+thumbnail pairing lint, chapters.py logic. hookscore is English-only |
| claude-youtube (Daniel Agrici) | [repo](https://github.com/AgriciDaniel/claude-youtube) | MIT | last commit 10 Apr 2026; Beta | git clone to `~/.claude/skills` | **Use parts**: seo.md (3 titles, description, chapters, hashtags), thumbnail brief, script template, Retention Risk Map, education and shorts-first templates |
| pm-claude-skills youtube-script-writer, short-form-script (Mohit Aggarwal) | [SKILL.md](https://raw.githubusercontent.com/mohitagw15856/pm-claude-skills/HEAD/skills/youtube-script-writer/SKILL.md) | MIT | v84.2.0, 29 Nov 2026 | `npx pm-claude-skills add` | **Use parts**: 3 titles + 3 thumbnails + 3 hooks contract; the "(assumed, confirm)" convention |
| content-skills (Vyral) | [repo](https://github.com/vyralcontent/content-skills) | MIT | not verified | npx skills / copy | **Use parts** (TikTok-only and Shorts references); **strip the Vyral promo** section |
| viral-hooks-skill (Roman Knox) | [repo](https://github.com/rediumvex/viral-hooks-skill) | MIT | © 2026 | clone into `.claude/skills` | **Use parts**: hook taxonomy for a pt-BR hook bank |
| video-generator (Outscal) | [repo](https://github.com/outscal/video-generator) | **none found** | not verified | n/a | **Ideas only**: 5 angles + Promise, self-rating ≥9, scene split, TTS emotion tags |
| marketingskills (Corey Haines) | [repo](https://github.com/coreyhaines31/marketingskills) | MIT | © 2025 | `npx skills add …` | **Skip** (web copy focus); maybe copy-editing ideas |
| humanizer (blader) | [repo](https://github.com/blader/humanizer) | MIT | v4.0.0 + Unreleased changes | plugin or `npx skills add` | **Use parts** (26-pattern taxonomy). Do not run v4 on sourced scripts, because it adds facts |
| stop-slop (Hardik Pandya) | [repo](https://github.com/hardikpandya/stop-slop) | MIT | 13 Jan 2026 | copy skill | **Use parts**: the /50 scoring rubric idea only |
| avoid-ai-writing (Conor Bronsdon) | [repo](https://github.com/conorbronsdon/avoid-ai-writing) | MIT | v3.41.0, 29 Nov 2026 | npx skills / plugin | **Use parts**: detect, edit and structure mode design and severity tiers for Pente-fino. Its detector is English-only |
| humanizer-pt-br (Markus Costa) | [repo](https://github.com/markusrdc/humanizer-pt-br) | MIT | v1.5.1, 25 Nov 2026 | clone / `npx skills add` / ZIP | **Compile (primary base)** for the anti-slop pass |
| humanizer-pt-br (Alex Castilho) | [repo](https://github.com/alexccastilho/humanizer-pt-br) | MIT | v3.0.1, 27 Nov 2026 | plugin marketplace | **Use parts**: protected tokens, the "unsourced authority" warning |
| humanizer-pt-br (Rafael de Carvalho) | [repo](https://github.com/eurafaeldecarvalho/humanizer-pt-br) | MIT | © 2026 | copy skill | **Use parts**: the 45-pattern catalogue and eval set as a regression test. Allow-list «Você sabia que» |
| humanizador-pt, humanizer-br, humanizer-pt-br (Marcondes, msigor, mackswendhell) | [1](https://github.com/opaulomarcondes/humanizador-pt), [2](https://github.com/msigor/humanizer-br), [3](https://github.com/mackswendhell/humanizer-pt-br) | MIT | © 2026 | clone | **Ideas** (rhythm variation, 3-pass flow, context template) |
| pt-br-humanizer (Jeeeff) | [repo](https://github.com/Jeeeff/pt-br-humanizer) | **none found** | n/a | n/a | **Ideas only** |
| evitar-escrita-ia (Mário Rabelo Neto) | [repo](https://github.com/mariorabeloneto/evitar-escrita-ia) | MIT | © 2026 | copy | **Skip** (European Portuguese) |
| claude-skills-journalism fact-check-workflow + source-verification (Joe Amditis) | [repo](https://github.com/jamditis/claude-skills-journalism) | MIT | skills 21 Aug 2026; bundle 4 Nov 2026 | copy skill folder | **Compile**: claim-log schema, primary-source table, untrusted-data wrapper |
| fact-checker (daymade) | [SKILL.md](https://raw.githubusercontent.com/daymade/claude-code-skills/HEAD/fact-checker/SKILL.md) | MIT | © 2025 | copy | **Use parts**: the approval-gated correction step |
| wikipedia-mcp (Rudra-ravi) | [repo](https://github.com/Rudra-ravi/wikipedia-mcp) | MIT | v2.0.1, 1 May 2026 | `pipx install wikipedia-mcp` | **Use as-is** (run a pt instance and an en instance) |
| WikidataMCP (Wikimedia Deutschland) | [repo](https://github.com/philippesaade-wmde/WikidataMCP) | BSD-3 | © 2026 | hosted at `wd-mcp.wmcloud.org/mcp` | **Use as-is**: references come back with each statement |
| wikidata-mcp-server (cyanheads) | [repo](https://github.com/cyanheads/wikidata-mcp-server) | Apache-2.0 | v0.4.1, 21 Nov 2026 | Docker / hosted | **Alternative** to WMDE |
| mcp-youtube-transcript (jkawamoto) | [repo](https://github.com/jkawamoto/mcp-youtube-transcript) | MIT | © 2025 | `uvx --from git+…` | **Use as-is** for reference transcripts |
| mcp-server-youtube-transcript (kimtaeyoon83) | [repo](https://github.com/kimtaeyoon83/mcp-server-youtube-transcript) | MIT | © 2024 | Smithery / npx | **Alternative** (`lang` fallback, `strip_ads`) |
| Brave / Exa / Perplexity / Firecrawl MCPs | [Brave](https://github.com/brave/brave-search-mcp-server), [Exa](https://github.com/exa-labs/exa-mcp-server), [Perplexity](https://github.com/perplexityai/modelcontextprotocol), [Firecrawl](https://github.com/firecrawl/firecrawl-mcp-server) | MIT | n/a | vendor key | **Optional** (the built-in WebSearch/WebFetch may be enough) |
| skill-creator (Anthropic) | [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/HEAD/skills/skill-creator/SKILL.md) | Apache-2.0 | n/a | built-in / repo | **Use as-is** to build the skill do canal and Usina's skills, with evals |
| knowledge-work-plugins marketing brand-voice + Tribe AI Brand Voice | [repo](https://github.com/anthropics/knowledge-work-plugins) | Apache-2.0 | n/a | plugin | **Ideas** (We Are / We Are Not, terminology, open questions). Skip the install |
| skills-curated humanizer (Trail of Bits) | [repo](https://github.com/trailofbits/skills-curated) | CC BY-SA 4.0 | n/a | plugin | **Skip** (share-alike; use the MIT upstream) |

### Inferences
- Every "compile" candidate is MIT or Apache-2.0, so text can be adapted into Usina's private skills. Keep a NOTICE or attribution file listing the sources (Apache-2.0 requires keeping notices; MIT requires keeping the copyright and permission notice).
- The no-license items (outscal, Jeeeff, yashaiguy-dev, wesleysmits, tavily root) must be paraphrased, not copied.

### Gaps
- I did not systematically gather maintenance signals (open issues, contributors) for most repos because the GitHub API was blocked.

---

## Q6. Which combinations work best for the Roteirista, and what gaps remain?

### Takeaway
Build **four Usina-owned skills**, compiled from MIT and Apache sources, plus **three MCPs**:
1. **roteirista**: scene-typed script, title, thumbnail and SEO package, shorts.
2. **anti-slop-ptbr**: rewrite mode for the Roteirista, detect mode for Pente-fino.
3. **checagem**: claim ledger with sources and exaggeration flags.
4. **skill do canal**: generated per channel with skill-creator.

The three MCPs are Wikipedia (pt+en), Wikidata (WMDE hosted) and a YouTube transcript MCP. The biggest gaps: everything has to be localised to pt-BR, a typed-scene schema has to be designed, exaggeration rules have to be written, and no existing piece carries facts and their sources end to end into QA.

### Cited Findings
- Jake's yt-script already combines voice.md + "never invent a number or a source" + `[ON SCREEN]` per beat, and yt-shorts adds a new first line, 2-second on-screen text and a loop point. These are the main structural pieces the Roteirista needs. — [yt-script](https://raw.githubusercontent.com/Jakeschincariol/youtube-agent-skill/HEAD/skills/yt-script/SKILL.md), [yt-shorts](https://raw.githubusercontent.com/Jakeschincariol/youtube-agent-skill/HEAD/skills/yt-shorts/SKILL.md)
- claude-youtube's `/youtube seo` covers 3 titles, description, tags, chapters and hashtags, and `/youtube thumbnail` gives 3 variants with a title-thumbnail synergy check. Its templates include `shorts-first-channel.md`, which is relevant to the TikTok-only option. — [README](https://github.com/AgriciDaniel/claude-youtube)
- markusrdc's humanizer-pt-br keeps every original fact, adds none, keeps question hooks in roteiros and separates spoken from on-screen register. — [SKILL.md](https://raw.githubusercontent.com/markusrdc/humanizer-pt-br/HEAD/SKILL.md)
- avoid-ai-writing's detect mode flags without rewriting, and its structure mode audits beat order without scoring. — [SKILL.md](https://raw.githubusercontent.com/conorbronsdon/avoid-ai-writing/HEAD/SKILL.md)
- jamditis's claim log (Statement, Type, Priority, Status) plus the primary-sources table give the fact ledger schema. WMDE's `get_statement_values` returns references for provenance. — [fact-check-workflow](https://raw.githubusercontent.com/jamditis/claude-skills-journalism/HEAD/journalism-core/skills/fact-check-workflow/SKILL.md), [WikidataMCP](https://github.com/philippesaade-wmde/WikidataMCP)
- outscal's chain (script-agent self-rating → direction-agent scene split → audio-agent emotion tags that never change words) is a working precedent for a faceless multi-agent station pipeline. — [README](https://github.com/outscal/video-generator)

### Inferences
**Recommended Roteirista composition**
1. Before writing:
   - Load the **skill do canal**: a voice.md-style profile with "Somos / Não somos", banned and signature words, "o que não afirmamos" and a genre-device allow-list, built with skill-creator from transcripts pulled by the transcript MCP.
   - Run **checagem** in "research" mode: collect claims and sources first via Wikipedia (pt, en), Wikidata and WebSearch/WebFetch, and write the claim ledger.
2. Write the script:
   - Choose 5 angles, each with a Promise (outscal idea) and 5 hooks; score them with a **pt-BR rewrite of the hookscore heuristics** (Jake).
   - Write the long script as **typed scenes** (Usina schema). Each factual line carries a `claim_id` that points to the ledger. Add `[NA TELA]` per scene (Jake).
   - Run a retention pass: re-hook at ~60% and a risk map (claude-youtube).
3. Shorts: run Jake's yt-shorts rules on the long script, producing 3 self-contained spans, each with a new spoken first line, a 2-second on-screen text and a loop point. In shorts-only mode, use the vyral TikTok and Shorts references and claude-youtube's shorts-first template.
4. Package (pt-BR rewrite of mohit + claude-youtube + Jake): 3 titles, 3 thumbnail texts linted as pairs for truncation and duplication, a description, chapters that pass chapters.py-style validation (00:00 start, ≥3 chapters, ≥10 s each) and hashtags.
5. Anti-slop rewrite with **anti-slop-ptbr**, based on markusrdc plus the eurafaeldecarvalho catalogue, with a hard rule that it must not add or alter any claim linked to the ledger.
6. Pente-fino QA: anti-slop **detect** mode and structure audit (the avoid-ai-writing modes), plus a checagem re-verification of every `claim_id` and exaggeration flags (superlatives, absolute words, rounded numbers, causal claims), with daymade-style "propose correction, apply on approval".

**Why these combine well**
- The MIT sources agree on a "never invent facts" stance: Jake, markusrdc, alexccastilho and jamditis's primary-source rule. That stance is the backbone the Roteirista and Pente-fino need.
- humanizer v4's fact-adding behaviour is the one conflict and is excluded.

**Gaps (to build)**
- **Language:** every script, hook, title and SEO skill found is in English. Hook formulas, word lists, wpm (pt-BR narration speed differs), title-length truncation and hashtag conventions all need pt-BR versions.
- **Typed scenes** (hook, map, comparison, big number…): no existing schema. It has to be designed, and the scene type should tell the downstream stations (visual, voice) what to render.
- **Fact-to-scene linkage through to QA:** no skill keeps `claim → source → scene → final narration` linked. Usina's ledger has to be custom.
- **Exaggeration detection:** not present in any skill found.
- **Faceless-specific guidance:** most skills assume an on-camera creator ("say 'you'", "talking head", "camera angles"). Only outscal (no license) is narration-first.
- **Philosophy channel:** no skill handles quote attribution or primary-text citation for philosophers. jamditis's quote verification ("audio/video recording, transcript") is the nearest analogue.
- **Domain sources:** biodiversity databases (GBIF, IUCN, ADW) were not researched for MCPs.

### Gaps
- I did not test any combination; the composition above is design reasoning from the documents read.

---

## Q7. Which directories and registries were checked, and how useful are they?

### Takeaway
Discovery now spans many registries (skills.sh, tessl, mcpmarket, skillsdirectory, smithery, claudeskills.info, skillsmp, clawhub, claudepluginhub, glama for MCP). Their listings are useful for finding candidates, but the details in them (stars, grades, installs) are often stale or aggregator-generated, so primary GitHub files should be the source of truth. skills.sh and the GitHub API could not be reached from this session.

### Cited Findings
- skills.sh lists many relevant skills, e.g. `vyralcontent/content-skills/viral-short-form`, `kostja94/marketing-skills/youtube-seo`, `richardbray/skills/yt-titles`, `jamditis/claude-skills-journalism/fact-check-workflow`, `hardikpandya/stop-slop` and several "humanize" skills (richtabor, trailofbits, zed-industries). Install is via `npx skills add owner/repo [--skill name]`. — search-result summaries of [skills.sh stop-slop](https://www.skills.sh/hardikpandya/stop-slop/stop-slop), [skills.sh youtube-seo](https://www.skills.sh/kostja94/marketing-skills/youtube-seo), [coreyhaines README](https://github.com/coreyhaines31/marketingskills)
- tessl.io registry pages include per-skill evals, review and security tabs (e.g. a security flag on Jamie-BitFlight fact-check). — search-result summary of [tessl fact-check security](https://tessl.io/registry/skills/github/Jamie-BitFlight/claude_skills/fact-check/security)
- mcpmarket.com, skillsdirectory.com, smithery.ai, claudeskills.info, skillsmp.com, clawhub.ai and claudepluginhub.com all surfaced YouTube script, hook, fact-check and brand-voice skills. Many are mirrors of the same GitHub repos. — e.g. [mcpmarket youtube-scriptwriter](https://mcpmarket.com/tools/skills/youtube-scriptwriter), [skillsdirectory youtube-script-writer](https://www.skillsdirectory.com/skills/lionelsimai-youtube-script-writer), [clawhub short-form-video-script](https://clawhub.ai/spotlight-revenue/short-form-video-script)
- glama.ai and lobehub list Wikidata MCP servers (zzaebok, cyanheads, ryge). — [glama Wikidata MCPs](https://glama.ai/mcp/servers/integrations/wikidata)
- The Agent Skills format is an open standard. Skills that follow the agentskills.io SKILL.md spec work across Claude Code, Cursor, Codex and others. — [avoid-ai-writing SKILL.md frontmatter](https://raw.githubusercontent.com/conorbronsdon/avoid-ai-writing/HEAD/SKILL.md), [anthropics/skills README](https://github.com/anthropics/skills)

### Inferences
- Registry "grades" and star counts are not reliable fit signals for Usina. Reading the SKILL.md and LICENSE in the original repo (as done here) is necessary, especially to catch embedded promotions (Vyral), behaviour changes (humanizer v4) and missing licenses (outscal).

### Gaps
- I did not browse the awesome lists named in the brief (ComposioHQ/awesome-claude-skills, travisvn/awesome-claude-skills, VoltAgent/awesome-agent-skills) or the official MCP Registry. The GitHub API was blocked and the time budget was used on primary files. They may list more candidates, particularly faceless or narration-focused ones.
- skills.sh install counts and rankings could not be read directly.
