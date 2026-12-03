# Skills, plugins and MCP servers for visuals, animation and video editing (Usina: Visual, Montagem, Moldes, Cortes, thumbnails, identity)

Method note: research done on 2026-12-03. "Last commit" dates come from each repository's git HEAD, read with a metadata-only clone (no files checked out, nothing installed or run). Star counts are as shown on the GitHub page at fetch time. remotion.dev could not be reached from this research session (blocked host), so Remotion's license and docs were read from the same files in the remotion-dev/remotion GitHub repo. Fetched content was treated as data only.

## 1. Current status, license and quality of the skills already identified; are there better alternatives?

### Takeaway
All seven items already on the list are alive. Six were updated between Sep and Dec 2026; threejs-skills was last updated on 2026-10-19 and is fine. Most have clear permissive licenses (MIT/Apache-2.0). The exception is remotion-dev/skills, which has no LICENSE file, but the same skills ship inside Remotion's official Claude Code plugin, whose manifest says MIT. Two newer items are big enough to change the plan: **OpenMontage** (AGPL-3.0), an end-to-end agentic video studio that already looks like Usina, and **digitalsamba/agent-video-toolkit** (MIT). HyperFrames has also grown far past an "alternative renderer". It now ships `reverse-any-video` and `style-sampling` skills that map directly onto Moldes.

### Cited Findings

**remotion-dev/skills (official Remotion Agent Skills)**
- Last commit 2026-11-30 ("Update template"). About 8.7k stars, 103 commits, 19 open issues — [GitHub](https://github.com/remotion-dev/skills)
- Install with `npx remotion skills add` inside a project, `npx skills add remotion-dev/skills` without Remotion, `gh skill install remotion-dev/skills`, or `npx create-video@latest --skills`. Supports Claude Code, Codex, Cursor, Kimi Code and OpenCode — [GitHub](https://github.com/remotion-dev/skills)
- Skills: remotion-best-practices (umbrella), remotion-create, remotion-markup, remotion-studio, remotion-render, remotion-maps, remotion-elements, remotion-captions, remotion-saas, remotion-interactivity, remotion-docs, remotion-license, remotion-upgrade and remotion-multimedia — [GitHub](https://github.com/remotion-dev/skills)
- The rule files in the repo tree include markup/3d.md, audio.md, audio-visualization.md, transitions.md, sfx.md, silence-detection.md, text-highlights.md, light-leaks.md, lottie.md, google-fonts.md, local-fonts.md, ffmpeg.md, cropping.md, color-correction.md, motion-blur.md, video-matting.md, multi-scene-video.md and embedding-videos.md. The rest are captions/transcribe-captions.md, import-srt-captions.md and display-captions.md; maps techniques for cesium (3D flythrough), mapbox, maplibre, maptiler and static-map; and render/opentimeline.md and transparent-videos.md — [GitHub tree](https://github.com/remotion-dev/skills/tree/main/skills)
- **License: the repo has no LICENSE file, and package.json (`@remotion/skills` v4.0.548) has no license field** — [GitHub](https://github.com/remotion-dev/skills)
- The official Remotion Claude Code plugin is built from `packages/claude-code-plugin` plus `packages/skills` in the monorepo. Its plugin.json declares `"license": "MIT"`, version 4.0.548. It bundles the skills and a remote MCP server at `https://remotion.dev/mcp`. Example prompts include `/remotion-create Please add captions to my video` — [plugin.json](https://github.com/remotion-dev/remotion/blob/main/packages/claude-code-plugin/.claude-plugin/plugin.json); [plugin README](https://github.com/remotion-dev/remotion/blob/main/packages/claude-code-plugin/README.md)
- Verdict: **use as-is** (install the plugin or the skills), as the base layer for any Remotion station.

**HyperFrames (HeyGen) — heygen-com/hyperframes**
- License Apache-2.0. Last commit 2026-12-03 ("feat(cli): auto transcribes a clip on HeyGen's speech model"). About 95.1k stars and 8,504 commits shown — [GitHub](https://github.com/heygen-com/hyperframes)
- Install the skills with `npx skills add heygen-com/hyperframes` (choose "Core Skills") or `npx hyperframes skills update`. Install the Claude Code plugin with `claude plugin marketplace add heygen-com/hyperframes`, then `claude plugin install hyperframes@hyperframes`. The CLI is `npx hyperframes init my-video` — [GitHub](https://github.com/heygen-com/hyperframes)
- Skills in the repo: hyperframes, hyperframes-cli, hyperframes-registry, media-use, reverse-any-video, style-sampling, remotion-to-hyperframes, figma and slideshow — [skills dir](https://github.com/heygen-com/hyperframes/tree/main/skills)
  - `hyperframes-registry`: "About 450 ready-made HyperFrames blocks and components ... transitions, overlays, titles, kinetic type, captions, charts, map overlays, 3D, camera moves" — [SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes-registry/SKILL.md)
  - `reverse-any-video`: "Rebuild any video file as an editable HyperFrames project ... checked against the original frame by frame" — [SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/reverse-any-video/SKILL.md)
  - `style-sampling`: "Make a new episode in a proven video style - Collage Explainer, Finance Explainer, Animated Science Explainer, 3D Brand Explainer, 3D True Crime - on the person's topic" — [SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/style-sampling/SKILL.md)
  - `media-use`: get or make music, SFX, images, icons, voiceover, avatar, generated video, transcripts, cutouts and colour grades "with HeyGen or free local tools" — [SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/media-use/SKILL.md)
  - `remotion-to-hyperframes`: ports Remotion, Motion Canvas, Lottie, Three.js and other work and verifies it frame by frame — [SKILL.md](https://github.com/heygen-com/hyperframes/blob/main/skills/remotion-to-hyperframes/SKILL.md)
- Requirements: Node.js 22.19+, FFmpeg, and headless Chrome via Puppeteer. Animation adapters cover GSAP, CSS, Lottie, Three.js, Anime.js and WAAPI. The repo uses Git LFS (~240 MB of test baselines) — [GitHub](https://github.com/heygen-com/hyperframes)
- A free Studio app runs on Mac, Windows (including Windows on Arm) and Linux. Pro costs $25/month for premium models and credits. The docs do not explicitly document CLI rendering on Windows — [quickstart](https://github.com/heygen-com/hyperframes/blob/main/docs/quickstart.mdx); [GitHub](https://github.com/heygen-com/hyperframes)
- The registry catalog includes many caption components, for example caption-pill-karaoke, caption-highlight, caption-kinetic-slam, caption-emoji-pop and caption-neon-glow — [docs/catalog](https://github.com/heygen-com/hyperframes/tree/main/docs/catalog/components)
- Verdict: **bake-off candidate, and a strong source of parts for Moldes** (Apache-2.0, so its text can be compiled into Usina's own skills with attribution).

**bradautomates/claude-video ("Watch")**
- MIT. Last commit 2026-09-25 ("release 0.3.2"). About 22.5k stars, 33 commits — [GitHub](https://github.com/bradautomates/claude-video)
- Extracts frames in four modes: transcript, efficient (keyframes), balanced (scene changes) and token-burner. It removes near-duplicate frames. Transcripts come from native captions first, then local WhisperX, Groq or OpenAI. An optional Gemini engine sends the whole video to Google — [GitHub](https://github.com/bradautomates/claude-video)
- Requirements: Python 3.10+, FFmpeg, the latest yt-dlp, and Deno for YouTube. Keys are optional. WhisperX needs 8 GB RAM. **WhisperX on Windows is "documented but not verified"**, and cloud uploads are capped at 24,000,000 bytes — [GitHub](https://github.com/bradautomates/claude-video)
- Install via the plugin marketplace or `npx skills add bradautomates/claude-video -g --skill watch` — [GitHub](https://github.com/bradautomates/claude-video)
- Verdict: **use as-is** for Moldes step 1 ("watch the reference videos").

**JuneYaooo/rea-video**
- Apache-2.0. Last commit 2026-12-02. About 15.8k stars, 249 commits — [GitHub](https://github.com/JuneYaooo/rea-video)
- Splits a video into shots and separates voice, music and SFX. Classifies each shot (filmed, AI-generated, avatar, 3D/animation, code/template, screen recording). Outputs an HTML/PDF report, caption export (SRT/ASS) and a layered `VIDEO.md` package for agents. Remake plans include "code approaches for motion graphics (Remotion)" — [GitHub](https://github.com/JuneYaooo/rea-video)
- Requires ffmpeg and Python 3.10+; a video model (Gemini or Doubao) is optional. Reported shot-boundary scores are 95% recall and 94% precision on nine hand-labelled clips. It analyzes one video at a time and does not render — [GitHub](https://github.com/JuneYaooo/rea-video)
- Install: `claude plugin marketplace add JuneYaooo/rea-video`, then `claude plugin install rea-video@rea-video` — [GitHub](https://github.com/JuneYaooo/rea-video)
- Verdict: **use as-is** for Moldes step 2 (scene-by-scene breakdown).

**cloudai-x/threejs-skills**
- MIT. Last commit 2026-10-19. About 4.8k stars, 26 commits. Thirteen skills (fundamentals, geometry, materials, lighting, textures, animation, loaders, shaders, postprocessing, interaction, performance, react-three-fiber, asset-pipeline), pinned to three.js r186, R3F 9.8 and drei 10.7. **No mention of Remotion** — [GitHub](https://github.com/CloudAI-X/threejs-skills)
- Remotion's own `remotion-markup/3d.md` rule and the `@remotion/three` package ("Include React Three Fiber components in a Remotion video") cover the Remotion side — [skills tree](https://github.com/remotion-dev/skills/tree/main/skills/remotion-markup); [packages/three](https://github.com/remotion-dev/remotion/tree/main/packages/three)
- Verdict: **use parts** (mainly the react-three-fiber, materials and lighting skills), together with Remotion's 3d.md.

**AustinZ21/cinematic-skills**
- MIT. Last commit 2026-11-13 ("Add footage-as-light"). Small project: 85 stars. Two skills. **shot-director** (stable) covers 22 camera moves, prompt templates and a failure checklist, and is tool-agnostic (Sora, Veo, Kling, Runway, HyperFrames, Remotion). **still-to-film** (v0.1) does still-to-video with depth parallax and needs PyTorch, OpenCV, FFmpeg and HyperFrames — [GitHub](https://github.com/AustinZ21/cinematic-skills)
- Verdict: **use parts.** Use shot-director's camera vocabulary in prompts for the paid AI-video path (kie.ai/Seedance). still-to-film is an idea for "Ken Burns plus" treatment of stock stills.

**anthropics/skills**
- Last commit 2026-12-01. The relevant skills are frontend-design, brand-guidelines, canvas-design, theme-factory, algorithmic-art, slack-gif-creator, webapp-testing and skill-creator, and **each ships an Apache-2.0 LICENSE.txt** — [GitHub](https://github.com/anthropics/skills)
- brand-guidelines "Applies Anthropic's official brand colors and typography", so it is useful only as a pattern. theme-factory has "10 pre-set themes with colors/fonts" plus on-the-fly theme generation. canvas-design makes .png/.pdf static art — [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design); [brand-guidelines](https://github.com/anthropics/skills/tree/main/skills/brand-guidelines); [theme-factory](https://github.com/anthropics/skills/tree/main/skills/theme-factory); [canvas-design](https://github.com/anthropics/skills/tree/main/skills/canvas-design)
- Verdict: **compile** theme-factory and the brand-guidelines pattern into a "Identidade do canal" skill. Use skill-creator to author Usina's skills, and webapp-testing to screenshot previews.

**Better or broader alternatives found**
- **OpenMontage (calesthio/OpenMontage).** **AGPL-3.0**, last commit 2026-12-01, with a Portuguese (pt-BR) README. It calls itself "The first open-source, agentic video production system". Pipelines: animated-explainer, animation, avatar-spokesperson, character-animation, cinematic, clip-factory, documentary-montage, hybrid, localization-dub, podcast-repurpose, screen-demo and talking-head. A "paste a video you love" flow keeps pacing, hook, structure and tone. A "Backlot" storyboard approval gate shows per-asset cost. It uses both Remotion and HyperFrames, locked per project as `render_runtime`. Free stock comes from Archive.org, NASA, Wikimedia Commons, Pexels, Pixabay and Unsplash, in a CLIP-searchable corpus. Piper TTS is free. Providers include FAL, Atlas Cloud, Kling, Volcengine Ark (Seedance 2.0), Runway and HeyGen. Setup commands for Windows PowerShell are given. Skills include video-understand, remotion, threejs-*, manim, lottie and d3-viz — [GitHub](https://github.com/calesthio/OpenMontage)
- **digitalsamba/agent-video-toolkit (formerly claude-code-video-toolkit).** MIT, last commit 2026-12-03. Skills: video-toolkit, remotion, remotion-official, ffmpeg, elevenlabs, moviepy, ltx2, qwen-edit, ideogram4, acestep, blender, playwright-recording, runpod, video-design and youtube-stats. Python tools: captions.py writes word-level `@remotion/captions` JSON; cutdown.py and cutdown_tracking.py do vertical cut-downs with OpenCV subject tracking; highlights.py builds transcript-ranked highlights; contact_sheet.py makes one frame per scene for design critique; there are also qc.py, sync_check.py, youtube_upload.py and video_mcp.py. "Brands" carry colours, fonts and voice. It uses open models on your own cloud GPU (Qwen3-TTS, FLUX.2, ACE-Step) and reports a 90-second video costing $0.33. Needs Node 22+ — [GitHub](https://github.com/digitalsamba/claude-code-video-toolkit)
- **AgriciDaniel/claude-video.** MIT, last commit 2026-04-06. Sixteen skills (video-edit, -caption, -shorts, -generate, -promo, -analyze, -export and others) built on FFmpeg, Whisper and Remotion, plus a Pixabay/Pexels stock promo and Veo generation. On Windows the skills are copied by hand — [GitHub](https://github.com/AgriciDaniel/claude-video)
- wilwaldon/Claude-Code-Video-Toolkit is a curated list or toolkit that points to the Remotion skill and the digitalsamba toolkit. It has **no licence file** and its last commit was 2026-02-25 — [GitHub](https://github.com/wilwaldon/Claude-Code-Video-Toolkit)
- Other combined FFmpeg + Remotion editing skills: affaan-m/everything-claude-code `video-editing` (MIT, repo last commit 2026-11-19) and the benai-skills `video` skill — [claudeskills.info](https://claudeskills.info/skills/affaan-m/ecc/video-editing/); [GitHub](https://github.com/affaan-m/everything-claude-code); [skills.sh](https://skills.sh/prabha-oss/benai-skills-develop/video)

### Inferences
- Nothing on the original list needs to be dropped. The list is incomplete, though: OpenMontage and agent-video-toolkit should be studied as reference architectures, because both already chain research → script → TTS → stock/AI assets → Remotion → captions → QC.
- OpenMontage is AGPL-3.0. Usina is personal and not distributed or offered as a network service, so using it privately is very likely fine. But any text or code copied into Usina's own skills would make those skills AGPL. If Usina might ever be shared, read OpenMontage for ideas and compile from the MIT/Apache sources instead (agent-video-toolkit, HyperFrames, rea-video).
- The remotion-dev/skills repo has no LICENSE file, but the official plugin manifest declares MIT. Usina can install and use it either way. Quoting it inside Usina's skills is safest via the plugin's MIT declaration; confirming with Remotion is worth doing before copying large parts.

### Gaps
- I could not see per-skill quality evaluations or eval scores for any of these. Quality judgments rest on maintenance signals and documented scope, not on hands-on testing (installing and running was out of scope).
- Remotion's `skills-evals` package exists in the monorepo, but I did not read it.

## 2. Other skills/MCPs by function (inventory with install, license, last update, fit, verdict)

### Takeaway
Every Usina function now has at least one live, permissively licensed option. The best ones:
- **Captions:** Remotion's own captions stack (@remotion/captions, @remotion/install-whisper-cpp, template-tiktok).
- **ffmpeg operations:** Kinocut MCP (Apache-2.0).
- **Stock media:** the hanoak Pexels/Pixabay MCPs (MIT).
- **AI generation:** fal's official hosted MCP, Runway's official MCP, or `mediagen` (MIT, has a Kie AI provider). **kie.ai has no official MCP.**
- **Cortes:** OpenShorts (MIT) or podcli (AGPL-3.0).
- **Thumbnails:** small MIT skills.

Motion Canvas and Revideo are still alive but slowing, and have no agent skills of note.

### Cited Findings

**A. Remotion ecosystem / motion graphics (official building blocks)**
- Remotion monorepo HEAD is version 4.0.548, last commit 2026-12-03 — [packages/core/package.json](https://github.com/remotion-dev/remotion/blob/main/packages/core/package.json)
- Official packages relevant to Usina: `@remotion/captions` ("Primitives for dealing with captions"), `@remotion/install-whisper-cpp`, `@remotion/whisper-web` (WASM), `@remotion/openai-whisper`, `@remotion/elevenlabs`, `@remotion/sfx` ("Sound effect library"), `@remotion/effects`, `@remotion/gsap` ("Use GSAP timelines in Remotion"), `@remotion/three`, `@remotion/transitions`, `@remotion/maptiler`, `@remotion/layout-utils`, `@remotion/video-matting` and `@remotion/google-fonts`. Templates: `template-tiktok` ("TikTok-style captions"), `template-prompt-to-video` ("Create AI videos using remotion"), `template-prompt-to-motion-graphics` and `template-vibe-code` (a browser-based motion graphics editor) — [packages](https://github.com/remotion-dev/remotion/tree/main/packages)
- remotion-dev/template-tiktok: last commit 2026-11-24, no LICENSE file in the repo (it falls under Remotion's license as part of Remotion) — [GitHub](https://github.com/remotion-dev/template-tiktok)
- Verdict: **use as-is.** Build "big number, map, comparison, text + arrow" as Usina's own Remotion template library, using the maps skill, transitions, layout-utils and the 3d rule.

**B. Other programmatic video frameworks**
- **Revideo** (redotvideo/revideo): MIT, last commit 2026-07-15. A fork of Motion Canvas with audio and editing features — [GitHub](https://github.com/redotvideo/revideo); [docs](https://docs.re.video/designing-animations)
- **Motion Canvas** (motion-canvas/motion-canvas): MIT, last commit 2026-07-02. A forum user noted motioncanvas.io returning NXDOMAIN; that claim is unverified — [GitHub](https://github.com/motion-canvas/motion-canvas); [forum thread via search](https://web-tau-bice-50.vercel.app/item/40646741)
- One third-party 2026 comparison claims about 8K weekly npm downloads for @motion-canvas/core versus about 3K for @revideo/core. I could not verify this — [pkgpulse](https://www.pkgpulse.com/guides/remotion-vs-motion-canvas-vs-revideo-programmatic-video-2026)
- Verdict: **skip.** Both are slowing (no commits since July 2026), neither has a skill ecosystem, and Remotion plus HyperFrames already cover the need.

**C. FFmpeg editing (MCP/skills)**
- **Kinocut** (KyaniteLabs/mcp-video, formerly mcp-video): Apache-2.0, last commit 2026-11-24. "A local, guardrailed video-editing MCP server". Every edit is checked before FFmpeg runs and writes to a new file unless you allow an overwrite. Quality gates catch black frames, silence and bad loudness, and a "Video Receipt" records what ran. Install: `claude mcp add kinocut -- uvx --from kinocut==2.2.0 kino --mcp`. Needs FFmpeg on PATH (`winget install ffmpeg`) — [GitHub](https://github.com/KyaniteLabs/mcp-video). An earlier site lists 81 tools (v1.2.4) — [kinocut site](https://kyanitelabs.github.io/mcp-video/)
- Others: Video_Editor_MCP (Kush36Agrawal); vfx-mcp (conneroisu, MIT); video-creator/ffmpeg-mcp (clip, concat, info); ffmpeg-mcp-server (PedroMarianoAlmeida, MIT, remove_silence plus a raw command runner); video-dev/ffmpeg-mcp-comp, which is "EXPLORATION ONLY - NOT FOR PRODUCTION USE" — [search summary sources: Kush36Agrawal](https://github.com/Kush36Agrawal/Video_Editor_MCP), [vfx-mcp](https://mcpservers.org/servers/conneroisu/vfx-mcp), [ffmpeg-mcp-comp](https://www.github.com/video-dev/ffmpeg-mcp-comp), [ffmpeg-mcp-server npm](https://socket.dev/npm/package/ffmpeg-mcp-server)
- FFmpeg skills: the digitalsamba `ffmpeg` skill (MIT) covers conversion, resize, compression and concat/fade recipes, and preparing assets for Remotion — [skills.sh](https://skills.sh/digitalsamba/claude-code-video-toolkit/ffmpeg). Remotion's own `remotion-markup/ffmpeg.md` and `silence-detection.md` — [skills tree](https://github.com/remotion-dev/skills/tree/main/skills/remotion-markup)
- Verdict: **use Kinocut as-is** for the Editor's pre- and post-processing (loudness, trims, QC). Usina still needs Remotion for the main composition.

**D. Auto-captions / word-by-word / karaoke**
- **Remotion captions skill** (transcribe-captions.md, import-srt-captions.md, display-captions.md), plus `@remotion/install-whisper-cpp` and `template-tiktok` — [skills](https://github.com/remotion-dev/skills/tree/main/skills/remotion-captions); [packages](https://github.com/remotion-dev/remotion/tree/main/packages)
- **digitalsamba captions.py**: "Transcribes narration audio to word timestamps and writes a sibling `<name>.captions.json` ... in the @remotion/captions Caption" format (MIT) — [tools/captions.py](https://github.com/digitalsamba/claude-code-video-toolkit/blob/main/tools/captions.py)
- **HyperFrames captions**: word-timed caption "rail" plus "embed" (one big word matted behind the speaker), and registry components such as caption-pill-karaoke — [captions guide](https://github.com/heygen-com/hyperframes/blob/main/docs/guides/captions-and-recuts.mdx)
- **AgriciDaniel claude-video-caption**: word-by-word animated karaoke captions; SRT/ASS/VTT; burn-in via Whisper and FFmpeg. Install: `npx skills add https://github.com/agricidaniel/claude-video --skill claude-video-caption`. MIT, last commit 2026-04-06 — [skills.sh](https://www.skills.sh/agricidaniel/claude-video/claude-video-caption); [GitHub](https://github.com/AgriciDaniel/claude-video)
- **JosiahSiegel viral-video-animated-captions**: Whisper word timestamps → ASS animation styles → FFmpeg burn-in. MIT, repo last commit 2026-06-18 — [listing](https://claudeskills.info/skills/josiahsiegel/claude-plugin-marketplace/viral-video-animated-captions/); [GitHub](https://github.com/JosiahSiegel/claude-plugin-marketplace)
- **captions-cli** (jurczykpawel): a standalone CLI (not a skill) that burns word-level karaoke captions with local Whisper and ffmpeg/libass. MIT, last commit 2026-11-17 — [GitHub](https://github.com/jurczykpawel/captions-cli)
- **lattifai-skills `lai-karaoke`**: MIT, last commit 2026-11-09 — [listing](https://www.claudepluginhub.com/skills/lattifai-lattifai-skills/lai-karaoke); [GitHub](https://github.com/lattifai/lattifai-skills)
- A whisper.cpp subtitle-skill walkthrough reports Whisper mis-transcribing "Claude Code" as "Cloud Code" four times, which shows the need for custom-term correction — [blog](https://claudecodeformarketers.com/blog/subtitle-videos-with-claude-code/)
- Verdict: in Remotion, **use Remotion's captions stack as-is**. **Use parts** of digitalsamba captions.py (MIT) for the Whisper → @remotion/captions JSON step. ASS/ffmpeg skills are only for the "Cortes" path when it is outside Remotion.

**E. Stock media search (Pexels / Pixabay / Openverse)**
- **@hanoak/pexels-mcp-server**: MIT, last commit 2026-08-19. Nine tools covering every Pexels endpoint, including video search, popular and get. "License-aware by design": every result returns a courtesy `credit`. Retries, backoff and rate-limit handling. Run with `PEXELS_API_KEY=... npx -y @hanoak/pexels-mcp-server` — [GitHub](https://github.com/hanoak/pexels-mcp-server)
- **@hanoak/pixabay-mcp-server**: MIT, last commit 2026-08-19. Has pixabay_search_videos and pixabay_get_video, and is set up with one `claude mcp add` command. Unofficial — [GitHub](https://github.com/hanoak/pixabay-mcp-server); [socket.dev](https://socket.dev/npm/package/@hanoak/pixabay-mcp-server)
- garylab/pexels-mcp-server: **no license file**, last commit 2025-11-02 (stale) — [GitHub](https://github.com/garylab/pexels-mcp-server). developer-ishan/mcp-pexels (MIT per listing) — [GitHub](https://github.com/developer-ishan/mcp-pexels). Unlock-MCP/pixabay-mcp-server — [mcpservers.org](https://mcpservers.org/servers/Unlock-MCP/pixabay-mcp-server)
- Openverse: `@mcp/openverse` (neno-is-ooo; images only, attribution details); pipeworx-io Openverse (hosted, images **and audio**); "Free Image Library" (surendranb) has `find_audio` and needs no API key. Their licenses and maintenance are unverified — [glama](https://glama.ai/mcp/servers/@neno-is-ooo/mcp-openverse); [claudemarketplaces](https://claudemarketplaces.com/mcp/io.github.pipeworx-io/openverse); [glama integrations](https://images.glama.ai/mcp/servers/integrations/openverse)
- OpenMontage already wraps Pexels, Pixabay, Unsplash, Archive.org, NASA and Wikimedia Commons with a CLIP-searchable corpus (AGPL) — [GitHub](https://github.com/calesthio/OpenMontage)
- Verdict: **use the hanoak Pexels and Pixabay MCPs as-is.** For Openverse, **compile a small own tool** (the API is public and the existing servers are unverified), and keep CC license and attribution metadata per asset.

**F. AI image/video generation MCPs**
- **fal (official)**: a hosted MCP at `mcp.fal.ai/mcp` with a fal key as bearer, or a newer `mcp.fal.ai/mcp-relay` flow with browser auth (the docs are inconsistent). Over 1,000 models, with `search_models` and `recommend_model` — [fal docs](https://fal.ai/docs/documentation/setting-up/mcp); [fal blog](https://blog.fal.ai/connect-your-ai-to-1-000-models-with-the-fal-mcp-server)
- raveenb/fal-mcp-server (community): MIT, last commit 2026-05-04. Installs as a Claude Code plugin with 18 media tools (Kling, MiniMax, Hunyuan video) — [GitHub](https://github.com/raveenb/fal-mcp-server)
- **Google mcp-genmedia** (GoogleCloudPlatform/vertex-ai-creative-studio): Apache-2.0, last commit 2026-11-28. Separate Go servers: mcp-veo-go, mcp-nanobanana-go, mcp-imagen-go, mcp-lyria-go (music), mcp-chirp3-go (TTS), mcp-gemini-go, mcp-gemini-transcribe-go, mcp-omni-go and **mcp-avtool-go** (ffmpeg compositing). "Not an officially supported Google product". Needs Vertex AI / Google Cloud — [repo](https://github.com/GoogleCloudPlatform/vertex-ai-creative-studio/tree/main/experiments/mcp-genmedia); [docs](https://googlecloudplatform.github.io/vertex-ai-creative-studio/experiments/mcp-genmedia/)
- **Runway (official)**: runwayml/runway-api-mcp-server, MIT, last commit 2026-09-30. A hosted connector also exists whose FAQ says no API key is required and which exposes Seedance 2.0, GPT image 2, Kling, Nano Banana Pro and Gen-4.5 — [GitHub](https://github.com/runwayml/runway-api-mcp-server); [runwayml.com/mcp](https://runwayml.com/mcp)
- **kie.ai**: a third-party review says Kie has **no official MCP server** ("checked November 28, 2026: kie.ai/mcp answers 404 and the docs list none"). Its API docs are at docs.kie.ai — [bitdoze review](https://www.bitdoze.com/kie-ai-review/). Community servers:
  - felores/kie-ai-mcp-server: MIT, last commit 2026-11-01; the listing advertises 21 tools including Nano Banana, Veo3 and Seedance/Seedream — [GitHub](https://github.com/felores/kie-ai-mcp-server); [pkgstats](https://www.pkgstats.com/pkg:@felores/kie-ai-mcp-server)
  - andrewlwn77/kie-ai-mcp-server: MIT, **stale** (last commit 2025-09-02) — [GitHub](https://github.com/andrewlwn77/kie-ai-mcp-server)
- **mediagen** (cripacx/mediagen): MIT, last commit 2026-08-23, npm v0.3.0. One CLI and MCP server over Gemini (images and video), OpenAI (images) and **Kie AI (~30 third-party models)**. The provider priority is configurable (`mediagen config set provider-priority gemini,kie,openai`). Adds EU AI Act content marking — [GitHub](https://github.com/cripacx/mediagen); [socket.dev](https://socket.dev/npm/package/mediagen)
- Seedance via other gateways: AceDataCloud/SeedanceMCP (MIT, last commit 2026-11-30; hosted at `seedance.mcp.acedata.cloud/mcp` or local via pip or Docker) — [GitHub](https://github.com/AceDataCloud/SeedanceMCP). Kling: runapi-ai/kling-mcp (Apache-2.0, last commit 2026-11-30) and AceDataCloud KlingMCP; no official Kling MCP was found — [GitHub](https://github.com/runapi-ai/kling-mcp); [glama](https://images.glama.ai/mcp/servers/AceDataCloud/KlingMCP)
- Replicate: a third-party npm listing claims an official `replicate-mcp` hosted at mcp.replicate.com. **Unverified** against Replicate's own docs — [socket.dev](https://socket.dev/npm/package/replicate-mcp-server)
- Other skills: SamurAIGPT/Generative-Media-Skills (MIT, last commit 2026-09-29, muapi-based); guinacio/claude-image-gen (MIT, last commit 2026-11-08; Gemini/OpenAI image skill plus MCP) — [GitHub](https://github.com/SamurAIGPT/Generative-Media-Skills); [GitHub](https://github.com/guinacio/claude-image-gen)
- kie.ai prices differ between snapshots. Nano Banana 2 is quoted at about $0.04 per image at 1K, Seedance 1.5 Pro at about $0.04 for 4 s at 480p without audio, and Veo 3.1 at "roughly 25% of Google's direct pricing" (third-party) — [bitdoze](https://www.bitdoze.com/kie-ai-video-generation/); [kie.ai](https://kie.ai/)
- Verdict: for the paid path, **use mediagen as-is (Kie provider)** or felores/kie-ai-mcp-server. Wrap either in an Usina "pedir OK" gate, because no tool found enforces a per-call user approval with a cost estimate. OpenMontage's Backlot does have per-asset cost on its approval contact sheet, so it is a good idea source. fal's official MCP is the cleanest fallback if kie.ai is ever dropped.

**G. Thumbnail design**
- **aabrole/claude-video-thumbnail-skill**: MIT, last commit 2026-04-17. Generates **four concepts at once**, asks long-form (16:9) or short-form (9:16), applies Shorts/Reels/TikTok safe-zone rules, and uses Gemini Nano Banana Pro. Install by copying it into `~/.claude/skills/` — [GitHub](https://github.com/aabrole/claude-video-thumbnail-skill)
- **charlie947/social-media-skills `youtube-thumbnail`**: MIT, last commit 2026-10-18. Outputs a Gemini image prompt at 1280×720 from a reference photo. Install: `npx skills add charlie947/social-media-skills --skill youtube-thumbnail --agent claude-code` — [GitHub](https://github.com/charlie947/social-media-skills); [SKILL.md](https://raw.githubusercontent.com/charlie947/social-media-skills/main/skills/youtube-thumbnail/SKILL.md)
- **krusemediallc/arcads-claude-code `generate-youtube-thumbnail`**: MIT, last commit 2026-10-19. Calls the Arcads API (Nano Banana 2). A Tessl review flagged missing referenced paths — [tessl](https://tessl.io/registry/skills/github/krusemediallc/arcads-claude-code/generate-youtube-thumbnail); [GitHub](https://github.com/krusemediallc/arcads-claude-code)
- biggora youtube-thumbnail (11 styles; license and maintenance unverified) — [skills.sh](https://skills.sh/biggora/claude-plugins-registry/youtube-thumbnail)
- Verdict: **compile** an own "Miniaturas" skill. Take the 3-option and safe-zone logic from aabrole (MIT) and render the final text and layout with Remotion `renderStill` so channel fonts and colours are exact. Remotion stills no longer count as renders (see Q3).

**H. Vertical reframing / auto-clipping (Cortes)**
- **OpenShorts** (mutonby/openshorts): MIT, last commit 2026-12-02. TRACK mode (MediaPipe + YOLOv8 face tracking, stabilized crop) and GENERAL mode (blurred background). faster-whisper word-level captions. Gemini picks the clips. Self-hosted via Docker — [GitHub](https://github.com/mutonby/openshorts); [openalternative](https://openalternative.co/openshorts)
- **podcli** (nmbrthirteen/podcli): **AGPL-3.0**, last commit 2026-11-24.
  - Has a Windows x64 installer (`irm https://podcli.com/install.ps1 | iex`) that provisions Python, Node, FFmpeg, whisper.cpp and models.
  - Can be driven by an MCP server, and clip scoring uses Claude Code/Codex login.
  - Face tracking "follows the visible face". **Active-speaker following needs AssemblyAI, or a source install with openai-whisper and `HF_TOKEN`.**
  - Four caption styles (branded, hormozi, karaoke, subtle); split-screen and multicam.
  - Has a Pro cloud tier.
  - [GitHub](https://github.com/nmbrthirteen/podcli)
- **opensource-clipping** (NaufalRizqullah): MIT, last commit 2026-12-03. Pyannote diarization, top/bottom split screen for podcasts, MediaPipe BlazeFace. The backend runs on Colab or Kaggle — [GitHub](https://github.com/NaufalRizqullah/opensource-clipping)
- **AI-Youtube-Shorts-Generator** (Anil-matcha): MIT, last commit 2026-11-30 — [GitHub](https://github.com/Anil-matcha/AI-Youtube-Shorts-Generator)
- **ClipsAI** (ClipsAI/clipsai): MIT but **stale** (last commit 2024-01-17) — [GitHub](https://github.com/ClipsAI/clipsai)
- digitalsamba `cutdown.py --mode track` uses OpenCV subject tracking, and `highlights.py` assembles "transcript-ranked highlights with complete sentences and accurate FFmpeg cuts" (MIT) — [tools](https://github.com/digitalsamba/claude-code-video-toolkit/tree/main/tools)
- MediaPipe (google-ai-edge/mediapipe) is the common face-detection building block: Apache-2.0, last commit 2026-12-02 — [GitHub](https://github.com/google-ai-edge/mediapipe)
- Verdict: **use parts.** Take OpenShorts' (MIT) reframing logic, or podcli as-is if AGPL is acceptable for private use. Do the final render with the channel frame in Remotion. Kinocut can handle the cuts.

**I. Video understanding / analysis**
- claude-video "Watch" (MIT), rea-video (Apache-2.0) and HyperFrames reverse-any-video (Apache-2.0), all above. OpenMontage has a `video-understand` skill (AGPL) — [GitHub](https://github.com/calesthio/OpenMontage). Google mcp-genmedia has `mcp-gemini-transcribe-go` and `mcp-gemini-go` (Apache-2.0) — [repo](https://github.com/GoogleCloudPlatform/vertex-ai-creative-studio/tree/main/experiments/mcp-genmedia)
- AgriciDaniel video-analyze covers FFprobe metadata, VMAF/SSIM/PSNR and scene detection (MIT) — [GitHub](https://github.com/AgriciDaniel/claude-video)
- Verdict: Watch plus rea-video together cover analysis. No separate MCP is needed.

**J. Design / brand identity**
- Anthropic theme-factory, frontend-design, canvas-design and brand-guidelines (Apache-2.0) — [GitHub](https://github.com/anthropics/skills)
- Remotion has `@remotion/google-fonts` and the rules google-fonts.md, local-fonts.md and color-correction.md. The monorepo also has `design` ("Design system") and `brand` packages — [packages](https://github.com/remotion-dev/remotion/tree/main/packages)
- agent-video-toolkit "Brands" carry colours, fonts and voice into every video (MIT) — [GitHub](https://github.com/digitalsamba/claude-code-video-toolkit)
- OpenMontage has `visual-style` and `tailwind-design-system` skills (AGPL) — [GitHub](https://github.com/calesthio/OpenMontage)
- Verdict: **compile** a channel brand file (colours, fonts, caption style, frame) that every station reads. Use theme-factory as the generator pattern.

### Inferences
- The cheapest high-quality stack is entirely free and local apart from the optional paid AI path: Remotion (free for Usina) + official Remotion skills + whisper.cpp + Pexels/Pixabay MCPs + Kinocut + OpenShorts/MediaPipe.
- Captions: Remotion's TikTok template and captions skill already do word-by-word and karaoke-style highlighting, so a separate caption skill is unnecessary for Montagem.
- No AI-generation MCP enforces "only with the user's OK". The gate has to be an Usina rule: a hook or a station-level instruction, with a cost estimate shown before the call.

### Gaps
- Twelve Labs MCP (video understanding): the repo clone failed and the server is unverified.
- The Openverse MCP servers' licenses, maintenance and audio coverage were not verified on their repos.
- The Replicate official MCP is unverified.
- No skill for **automatic YouTube chapters** was found. It is a trivial own step: Whisper transcript → section titles → `00:00` list.
- No caption or Whisper skill specific to Brazilian Portuguese was found. Accuracy of whisper.cpp model sizes on pt-BR was not researched.
- Directory pages (skills.sh, mcpservers.org, glama, claudemarketplaces) were seen only through search results, not browsed exhaustively. awesome-claude-skills lists were not fetched directly.

## 3. Remotion licensing (now) and HyperFrames licensing

### Takeaway
**Remotion is free for Usina.** The Free License covers an individual, commercial use included, and companies with up to 3 people. It also covers automation and any number of local renders. Remotion 5.0 (not yet released) adds two changes: contractors count toward team size, and every render call must pass a license key (`"free-license"` for eligible users). **HyperFrames is Apache-2.0.** GSAP, its main animation library, is free for commercial use under Webflow's "Standard No Charge" license, with a restriction that does not affect Usina.

### Cited Findings
- Remotion Free License eligibility: "an individual", "a for-profit organization with up to 3 employees", "a non-profit or not-for-profit organization", or someone "evaluating whether Remotion is a good fit". Everyone else needs a Company License. Copyright © 2026 Remotion — [LICENSE.md](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md)
- FAQ: individuals qualify "whether for personal or commercial use". "Can single-person companies use the Free License? Yes ... as long as your total headcount is 3 or less". "Can I run an automation under the Free License? Yes ... you can automate any number of renders locally or in the cloud". "There is no difference in functionality between the Free License and Company License" — [license FAQ (repo docs)](https://github.com/remotion-dev/remotion/blob/main/packages/docs/docs/license/faq.mdx)
- Company License pricing: "Remotion for Creators" costs $25/month per person who makes videos, and AI agents need no seat. "Still renders don't count as renders (new as of November 2026)". Studio and Player previews do not count. The Enterprise minimum spend is $500, versus $100 for Company — [license FAQ](https://github.com/remotion-dev/remotion/blob/main/packages/docs/docs/license/faq.mdx)
- Remotion 5.0: "Remotion 5.0 is not yet released."
  - License changes: "**Contractors now also count towards team size**", and the license is tied to the new terms and conditions.
  - "Telemetry is now mandatory for Company License customers".
  - "**Required action**: Pass license key to rendering APIs and in the Remotion config file. If you are eligible for the free license, pass `\"free-license\"` as the license key."
  - The WebGL/WebGPU default during rendering becomes `angle` with fallback to `swangle`.
  - `@remotion/light-leaks` and `@remotion/starburst` are replaced by `@remotion/effects`, and `@remotion/media-parser` and `@remotion/webcodecs` by Mediabunny.
  - [5.0 migration doc](https://github.com/remotion-dev/remotion/blob/main/packages/docs/docs/5-0-migration.mdx); [PR #3750](https://github.com/remotion-dev/remotion/pull/3750)
- The Remotion 4.x line is current at 4.0.548 (2026-12-03) — [package.json](https://github.com/remotion-dev/remotion/blob/main/packages/core/package.json)
- HyperFrames: "completely open source under Apache 2.0". HyperFrames' README contrasts this with Remotion's source-available license — [GitHub](https://github.com/heygen-com/hyperframes); [LICENSE](https://github.com/heygen-com/hyperframes/blob/main/LICENSE)
- GSAP: "commercial usage is covered under the standard license", including the formerly paid plugins (SplitText, MorphSVG), effective April 30, 2025. The license is not OSI. It forbids use "in any product, tool, or service that enables users to create visual animations without code in a way that competes with Webflow". GSAP 3.15.0's README still says it is free for commercial use — [GSAP standard license](https://gsap.com/community/standard-license/); [Webflow blog](https://webflow.com/blog/gsap-becomes-free); [GSAP README](https://cdn.jsdelivr.net/npm/gsap@3.15.0/README.md)
- The HyperFrames Studio app is free; Pro ($25/month) adds premium models and credits. Free sharing covers 5 projects per workspace — [GitHub](https://github.com/heygen-com/hyperframes)

### Inferences
- Usina is a personal, not-for-sale platform run by one person, so it fits the Remotion Free License clearly, even with fully automated rendering. Usina should already add `"free-license"` in its Remotion config to be 5.0-ready.
- Usina is a private production tool, not a no-code animation product competing with Webflow, so the GSAP restriction does not apply. HyperFrames is therefore licence-free for Usina too.
- The licensing difference matters only if Usina is ever shared or sold. For that case HyperFrames (Apache-2.0) would be safer.

### Gaps
- I did not read the full text of the Remotion 5.0 license branch (`5-0-license`) or the full terms. There is no announced 5.0 release date.
- The exact Remotion definition of "employee"/"headcount" in the new terms (`/docs/terms#TeamSize`) was not read.

## 4. Best combinations per station and the remaining gaps

### Takeaway
**Remotion should stay the main renderer.** It is free for Usina, has the richest official skills and plugin (captions, maps, 3D, transitions, SFX), and Usina's plan already depends on it. Borrow HyperFrames' **workflow skills** (reverse-any-video, style-sampling, registry ideas) for Moldes, and run the planned bake-off on one Moldes style. Real gaps that need Usina's own skills:
- a similarity-scoring critic for Moldes;
- a per-call paid-AI approval gate with cost;
- automatic chapters;
- pt-BR-tuned captions;
- an "Diretor de arte" decision skill that applies the channel's preference order.

### Cited Findings
- OpenMontage shows the reference architecture: it chooses the renderer per project (Remotion for data-driven explainers, HyperFrames for motion-graphics-heavy briefs) and pauses asset generation on a scene-by-scene contact sheet with "takes, prompts, per-asset cost, quality scores" for approval — [GitHub](https://github.com/calesthio/OpenMontage)
- HyperFrames `reverse-any-video` rebuilds a reference "checked against the original frame by frame", and `style-sampling` makes "a new episode in a proven video style ... on the person's topic". The proven styles include "Animated Science Explainer" — [skills](https://github.com/heygen-com/hyperframes/tree/main/skills)
- agent-video-toolkit `contact_sheet.py`: "The design critique in the video-design skill looks at a video the way a juror looks at a page: every scene at once, at rest". It takes one settled frame per scene using ffmpeg scene detection — [tools/contact_sheet.py](https://github.com/digitalsamba/claude-code-video-toolkit/blob/main/tools/contact_sheet.py)
- rea-video outputs a layered VIDEO.md, so agents "read only what a question needs", plus remake plans with Remotion code approaches — [GitHub](https://github.com/JuneYaooo/rea-video)
- Kinocut's quality gates catch black frames, silence and bad loudness, and it writes a "Video Receipt" — [GitHub](https://github.com/KyaniteLabs/mcp-video)

### Inferences (recommended combinations)
- **Diretor de arte (Visual)**
  - Templates: official Remotion plugin/skills (markup, maps, 3d.md, transitions, text-highlights, light-leaks) plus threejs-skills (R3F parts) for 3D scenes.
  - Stock: hanoak Pexels and Pixabay MCPs, plus an own small Openverse tool that keeps license and attribution per asset.
  - Paid AI: mediagen (Kie provider) or felores kie MCP behind an own "pedir OK + custo" gate. shot-director's camera vocabulary goes into the Seedance prompts.
  - Preview: Remotion Studio or Player with the voice track and Whisper word timestamps (Remotion captions JSON) as the timing source for "when each animation appears".
  - The decision logic (channel preference order, licence checks, budget) is Usina-specific, so **compile into an own skill**.
- **Editor (Montagem)**
  - Composition: Remotion (multi-scene-video, audio, sfx, transitions) plus the Remotion captions stack (install-whisper-cpp → @remotion/captions → TikTok-style word highlight).
  - Pre- and post-processing and QC: Kinocut MCP, plus contact-sheet QC ideas from agent-video-toolkit (MIT).
  - Vertical reframing of 16:9 scenes: Remotion cropping.md plus a face/subject tracker (MediaPipe, or OpenShorts logic) for footage scenes. Template scenes should simply be authored responsively for 9:16.
  - Chapters: own step from the transcript (no existing skill found).
- **Moldes**
  - Watch (frames + transcript) → rea-video (shot list, VIDEO.md, captions/sound analysis) → own style-guide writer (modelled on HyperFrames style-sampling) → Remotion template + 15 s demo.
  - Critic: own skill that compares the reference and the demo with contact sheets (agent-video-toolkit pattern) and Watch frames, and scores pacing, palette, typography, motion and caption style.
  - Optional bake-off: run HyperFrames reverse-any-video on the same reference and compare effort and quality against the Remotion route.
- **Cortes**
  - OpenShorts (MIT) or podcli (AGPL; has a Windows installer, MCP, karaoke captions and multicam) for highlight picking and face tracking.
  - Final channel frame and captions in Remotion so the look matches the main channel. Kinocut for cuts.
  - Active-speaker following needs diarization: pyannote (via podcli's source install with HF_TOKEN, or opensource-clipping) or AssemblyAI.
- **Thumbnails**: own skill built from aabrole's 4-concepts and safe-zone logic (adjusted to 3 options) + Nano Banana via mediagen/kie for the background or subject + Remotion renderStill for exact typography and brand. canvas-design is a pattern source.
- **Identity**: own brand JSON (colours, fonts, caption style, frame, intro/outro) generated with a theme-factory-style skill and read by every station. Fonts via @remotion/google-fonts.
- **Licence hygiene**: copy text only from MIT/Apache sources (Remotion plugin, HyperFrames, rea-video, claude-video, threejs-skills, cinematic-skills, anthropics/skills, agent-video-toolkit, Kinocut, OpenShorts, hanoak MCPs, mediagen), with attribution. Read AGPL sources (OpenMontage, podcli) for ideas only, unless Usina accepts AGPL for those parts. Do not copy text from repos without a licence (garylab/pexels-mcp-server, wilwaldon/Claude-Code-Video-Toolkit, remotion-dev/skills repo itself).

### Gaps
- **Critic agent / similarity scoring**: no existing skill scores a demo's similarity to a reference. HyperFrames' frame-by-frame check is for rebuilding the same video, not for style similarity. This must be built.
- **Paid-AI approval gate**: none of the MCPs found enforces per-call user approval with a cost preview. OpenMontage's Backlot does this, but it is AGPL and tied to its own pipeline.
- **Windows specifics**:
  - HyperFrames CLI rendering on Windows is not documented (only the Studio app is).
  - claude-video's WhisperX on Windows is unverified.
  - OpenShorts is Docker-first.
  - Remotion's Windows compositor package exists (compositor-win32-x64-msvc), but Windows performance was not researched.
- **Quality comparison Remotion vs HyperFrames for Usina's styles**: no independent benchmark was found. This is what the planned bake-off is for.
- **Auto-chapters and pt-BR caption accuracy**: no dedicated tools found; these were not researched further.
