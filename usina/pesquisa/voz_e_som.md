# Voice, transcription and audio for Usina: existing skills, Claude Code plugins and MCP servers (Narrador + Sonoplasta stations)

Research date: 2026-12-03. Method: web search plus reading GitHub READMEs and SKILL.md files. Nothing was installed or run. Note on sources: elevenlabs.io, huggingface.co, freesound.org and glama.ai could not be reached from this session (network allowlist). Facts about those sites come from GitHub READMEs, raw SKILL.md files and search-result summaries, and are marked as such where it matters. Star counts were captured from GitHub pages on 2026-12-03. Most GitHub pages showed no release date ("Releases" empty), so a maintenance signal is given only where one was found.

## 1. Which TTS skills, MCP servers and engines exist? Which handle Brazilian Portuguese, support voice cloning, and allow monetized YouTube use? Hardware and Windows?

### Takeaway
For a local Brazilian Portuguese (PT-BR) narrator with voice cloning that can be used on a monetized channel, three engines have permissive licenses: VoxCPM2 (Apache-2.0, 2B parameters, about 8 GB VRAM), Qwen3-TTS (Apache-2.0, 0.6B or 1.7B, Portuguese among 10 languages) and Chatterbox Multilingual V3 (MIT, with a dedicated pt-br finetune, but retired in August 2026). Kokoro has Apache-2.0 PT-BR voices but cannot clone. F5-TTS, XTTS-v2 and the Fish Audio open weights are non-commercial and should be skipped. ElevenLabs offers the most complete ready-made agent tooling: an official MIT skills repo with 13 skills, and a hosted MCP that replaces the deprecated local one. It requires a paid plan for monetized use. No existing skill or MCP does sentence-by-sentence narration with a per-channel pronunciation dictionary, so the Narrador has to be our own skill.

### Cited Findings

**Local open-weight engines**
- **VoxCPM2 (OpenBMB)**
  - License: "VoxCPM model weights and code are open-sourced under the Apache-2.0 license", free for commercial use. The README states: "It is strictly forbidden to use VoxCPM for impersonation, fraud, or disinformation" and recommends labelling AI content. — [GitHub OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM)
  - Releases: VoxCPM2 was announced in the "[2026.04]" news entry (the arXiv number 2606.06928 suggests a later date, so the page is inconsistent). VoxCPM1.5 was released 2025.12 and VoxCPM-0.5B 2025.09. The repo has 43.5k stars. — [GitHub OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM)
  - Model and languages: 2B parameters, 30 languages including Portuguese. No Brazilian variant is listed, and the output is 48 kHz. — [GitHub OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM); [HF openbmb/VoxCPM2, via search summary](https://huggingface.co/openbmb/VoxCPM2)
  - Voice modes: "controllable cloning" (a reference clip plus optional style instructions), "ultimate cloning" (a reference clip plus its exact transcript, continuing from the reference) and "voice design" (a voice from a text description). — [GitHub OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM)
  - Hardware: about 8 GB VRAM, Python 3.10–3.12, PyTorch ≥2.5, CUDA ≥12. Devices are cpu, mps and cuda. Windows is not mentioned, and AMD/ROCm appears only in the vLLM-Omni install guide. RTF is about 0.30 on an RTX 4090 with PyTorch and about 0.13 with Nano-vLLM. — [GitHub OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM)
  - Fine-tuning and streaming: full SFT and LoRA, with "5 to 10 minutes of audio" suggested to adapt to a speaker. A training WebUI is included, and streaming uses `generate_streaming`. — [GitHub OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM)
  - Integrations: ComfyUI-VoxCPM, ComfyUI_RH_VoxCPM, ComfyUI-VoxCPMTTS, Nano-vLLM, vLLM-Omni, llama.cpp-omni, VoxCPM.cpp, VoxCPM-ONNX and TTS WebUI. These are community projects, not maintained by OpenBMB. No MCP server or Claude skill was found. — [GitHub OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM)
- **Qwen3-TTS (Alibaba Qwen)**
  - License and release: Apache-2.0, released 2026-01-22. The repo has 14.8k stars. — [GitHub QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS); [arXiv 2601.15621](https://arxiv.org/html/2601.15621)
  - Variants: 1.7B-VoiceDesign, 1.7B and 0.6B CustomVoice (9 preset timbres), and 1.7B and 0.6B Base (cloning and fine-tuning).
  - Languages: Chinese, English, Japanese, Korean, German, French, Russian, Portuguese, Spanish and Italian.
  - Cloning: a "3-second rapid voice clone". `ref_text` (a transcript) is needed by default, and `x_vector_only_mode=True` drops it at some quality cost.
  - Other: streaming, fine-tuning scripts, and FlashAttention 2 recommended. No official VRAM figure and no Windows notes. — [GitHub QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS)
  - VRAM estimates from third-party guides conflict: 4–6 GB for 0.6B and 6–8 GB for 1.7B. — [dev.to guide](https://dev.to/gary_yan_86eb77d35e0070f5/qwen3-tts-complete-guide-to-open-source-text-to-speech-model-9oe); [clore.ai](https://docs.clore.ai/guides/audio-and-voice/qwen3-tts)
- **Chatterbox (Resemble AI)**
  - Status: MIT. "As of August 2026, Chatterbox is retired research and is no longer maintained", and the code stays public as an archive. The repo has 28.4k stars. — [GitHub resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox)
  - Models and languages: the latest is Multilingual V3 (0.5B, 23 languages including pt). A Single Language Pack includes `ResembleAI/Chatterbox-Multilingual-pt-br` and a pt-pt finetune.
  - Features: zero-shot cloning from a reference clip, and an imperceptible PerTh watermark on every output. Paralinguistic tags (`[laugh]`, `[cough]`) are native to Turbo and Nano, which are English only. It was tested on Python 3.11 / Debian, with no Windows notes. — [GitHub resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox)
  - Licensing nuance: NVIDIA's packaging of Chatterbox adds the NVIDIA Open Model Agreement on top of MIT. — [NVIDIA build model card](https://build.nvidia.com/resembleai/chatterbox-multilingual-tts/modelcard)
- **Kokoro-82M (hexgrad)**
  - License and languages: Apache-2.0 code and "Apache-licensed weights". Lang code `'p'` = Brazilian Portuguese (pt-br).
  - Windows: espeak-ng via an `.msi` installer.
  - Cloning: no cloning workflow is shown (voices are fixed `.pt` tensors). The repo has 10.5k stars. — [GitHub hexgrad/kokoro](https://github.com/hexgrad/kokoro)
  - PT-BR voices: three, pf_dora (female), pm_alex and pm_santa (male). Third-party sites grade them "C", which is marketing-grade evidence and not a benchmark. — [search summary: offlinetts / soniqo guides](https://soniqo.audio/pt/guides/kokoro)
- **Piper (now OHF-Voice/piper1-gpl)**
  - License and status: GPL-3.0 with 6.5k stars. The Open Home Foundation is "looking for maintainers". — [GitHub OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)
  - Voice license note: "Piper is intended for personal use and text to speech research only; we do not impose any additional restrictions on voice models… Some voices may have restrictive licenses", so check each voice's MODEL_CARD. — [VOICES.md](https://raw.githubusercontent.com/OHF-Voice/piper1-gpl/main/docs/VOICES.md)
  - pt_BR "faber" voice: medium quality, 22,050 Hz, finetuned from the US-English lessac voice, dataset CC0. The piper-voices repo is MIT. — [HF rhasspy/piper-voices faber MODEL_CARD, via search summary](https://huggingface.co/rhasspy/piper-voices/blob/refs%2Fpr%2F11/pt/pt_BR/faber/medium/MODEL_CARD)
  - The other pt_BR voices (e.g., "cadu", "jeff") could not be confirmed.
- **edge-tts (rany2)**
  - What it is: a "Python library and CLI for Microsoft Edge's online text-to-speech" with 12.7k stars.
  - Limits and options: "Custom SSML isn't supported, because the service only accepts the SSML that Microsoft Edge itself generates." Rate, volume and pitch are adjustable. `--write-subtitles` writes SRT.
  - License: the repo ships `LICENSE` and `gpl-3.0.txt`, so it is likely GPL-3.0 (inferred). The README does not discuss terms of service or commercial use. — [GitHub rany2/edge-tts](https://github.com/rany2/edge-tts)
  - Related skill: an "edge-tts" skill built on the node-edge-tts npm package (voices, speed, pitch, subtitles) is listed in the OpenClaw skill collections. — [claudeskills.info edge-tts](https://claudeskills.info/skills/sundial-org/awesome-openclaw-skills/edge-tts/)

**Non-commercial engines (skip for monetized channels)**
- **F5-TTS-pt-br (firstpixel)**: cc-by-nc-4.0, inherited from base F5-TTS, whose pretraining data (Emilia) is non-commercial. — [HF firstpixel/F5-TTS-pt-br, via search summary](https://huggingface.co/firstpixel/F5-TTS-pt-br)
- **XTTS-v2 (Coqui)**: the Coqui Public Model License allows only non-commercial use of the model and its outputs, and "revenue-generating activity" is excluded. Coqui shut down, and no official relicensing was found. — [HF coqui/XTTS-v2 LICENSE, via search summary](https://huggingface.co/coqui/XTTS-v2/commits/v2.0.3/LICENSE.txt); [coqui-ai/TTS discussion #4145](https://github.com/coqui-ai/TTS/discussions/4145)
- **Fish Audio**
  - Weights: OpenAudio S1-mini weights are CC-BY-NC-SA-4.0, and the fish-speech code is Apache. The full S1 (4B) is described as proprietary, and sources conflict. Newer material puts S2-Pro weights under a "Fish Audio Research License". The Fish changelog says S1 is deprecated and retires on 2026-12-31. — [search summary: HF fishaudio/openaudio-s1-mini](https://huggingface.co/fishaudio/openaudio-s1-mini/blob/main/README.md); [docs.fish.audio changelog](https://docs.fish.audio/changelog)
  - MCP: `mcp-fish-audio-server` (da-okazaki, MIT) wraps the paid Fish Audio API with an API key and ships no weights. — [GitHub da-okazaki/mcp-fish-audio-server](https://github.com/da-okazaki/mcp-fish-audio-server)

**Cloud TTS: ElevenLabs official tooling**
- **Skills repo** — [GitHub elevenlabs/skills](https://github.com/elevenlabs/skills)
  - MIT, 603 stars, 265 commits. Install with `npx skills add elevenlabs/skills`.
  - 13 skills: text-to-speech, speech-to-text, speech-engine, realtime, migration, agents, sound-effects, music, voice-changer, voice-isolator, dubbing, onboarding, setup-api-key.
- **Text-to-speech skill** — [raw text-to-speech/SKILL.md](https://raw.githubusercontent.com/elevenlabs/skills/main/text-to-speech/SKILL.md)
  - Frontmatter `license: MIT`.
  - Models: `eleven_v4` (default, 90+ languages, audio tags), `eleven_v4_turbo`, `eleven_flash_v2_5` (32 languages, lowest cost), `eleven_multilingual_v2` ("most stable for very long generations") and `eleven_v3`.
  - Request stitching: the `previous_text` / `next_text` parameters reduce pops and tone shifts when audio is generated piece by piece.
  - Not covered: the skill does NOT cover timestamps or alignment, pronunciation dictionaries, or cloning workflows.
- **Local MCP is deprecated** — [GitHub elevenlabs/elevenlabs-mcp](https://github.com/elevenlabs/elevenlabs-mcp)
  - "This local MCP server is deprecated in favor of the ElevenLabs hosted MCP server… This repository is no longer actively maintained." The repo is archived (MIT, 1.6k stars).
  - Hosted MCP: `https://api.elevenlabs.io/v1/mcp` with OAuth.
  - Tools named on the page: speech_to_text, isolate_audio, speech_to_speech, video_to_music and upload_music_for_inpainting, plus TTS, voice design, cloning and sound effects (implied by the examples).
  - Free tier: 10k credits per month.
- **Commercial terms**: the free plan "does not include a commercial license", and free-plan content is usable "non-commercially with attribution". Content made during a paid subscription can be used commercially indefinitely. — [ElevenLabs help center (search summary)](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform); [ElevenLabs billing docs (search summary)](https://elevenlabs.io/docs/overview/administration/billing.md)
- **Community ElevenLabs skills on skills.sh** (jakerains/agentskills, glebis/claude-skills `elevenlabs-tts`, terminalskills, openclaw, agents-inc, clawlink-hq): these duplicate the official skill. Their licenses were not verified. — [skills.sh glebis elevenlabs-tts](https://skills.sh/glebis/claude-skills/elevenlabs-tts); [skills.sh jakerains](https://skills.sh/jakerains/agentskills/elevenlabs)

**Cloud TTS: OpenAI**
- **mcp-server-whisper (arcaputo3)**
  - MIT with 61 stars. The README says "This project has moved" to TJC-LP/sanzaru and the repo will be archived.
  - Tools: `create_audio` (gpt-4o-mini-tts; voices alloy, ash, ballad, coral, echo, sage, shimmer, verse, marin, cedar; speed and instructions; long text split and joined) and `transcribe_audio` (whisper-1, gpt-4o-transcribe and gpt-4o-mini-transcribe, with optional word- and segment-level timestamp granularities).
  - Requirements: an OpenAI API key. — [GitHub arcaputo3/mcp-server-whisper](https://github.com/arcaputo3/mcp-server-whisper)

**Kokoro MCP servers** — [mcpservers.org ross-sec](https://mcpservers.org/servers/ross-sec/kokoro_mcp_server); [glama scottschram (search summary)](https://glama.ai/mcp/servers/scottschram/kokoro-tts-mcp); [enterprisedna mberg](https://enterprisedna.co/directories/mcp/mberg-kokoro-tts-mcp)
- scottschram/kokoro-tts-mcp: registered with `claude mcp add`.
- `mcp-kokoro-tts` (PyPI): runs via uvx with Python 3.12 and a ~312 MB weight download.
- mberg/kokoro-tts-mcp: about 78 stars, last update 2025-09-12 (possibly stale).
- ross-sec `@ross_tchnologies/kokoro-tts-mcp-server`: npm, described as "no Python required".
- None of them was checked for licenses or PT-BR voice exposure.

**End-to-end Claude Code video toolkit: digitalsamba/claude-code-video-toolkit** — [GitHub digitalsamba/claude-code-video-toolkit](https://github.com/digitalsamba/claude-code-video-toolkit); [skills.sh listing](https://www.skills.sh/digitalsamba/claude-code-video-toolkit/video_toolkit)
- MIT, 2.9k stars, 779 commits.
- Slash commands include `/setup`, `/video` and `/generate-voiceover`. Skills cover Remotion, voice, music, image and video models, and design.
- Voice: Qwen3-TTS is the default voiceover model, with ElevenLabs and 60db as alternatives. The docs include a page on fixing "a cloned voice that is flat or rushed".
- Music: ACE-Step.
- Audio: "ducking under speech", loudness checks in QC, word captions and SRT/VTT.
- Compute: Modal (recommended) or RunPod cloud GPU, with local GPU optional.
- Install: `npx -y skills add digitalsamba/claude-code-video-toolkit --skill video_toolkit --agent claude-code`.

**Other TTS skills seen in directories (licenses not verified)**
- biggora `text-to-speech` (espeak-ng, 131+ languages; robotic quality). — [skills.sh biggora](https://skills.sh/biggora/claude-plugins-registry/text-to-speech)
- sanjay3290/ai-skills (ElevenLabs, two-host podcast). — [search summary of elevenlabs agent-tooling docs](https://elevenlabs.io/docs/eleven-api/resources/agent-tooling)
- "daymade audio" Claude Code plugin (ASR, transcript correction, TTS). — [claudepluginhub](https://www.claudepluginhub.com/plugins/majuniores-daymade-audio-daymade-audio)
- anthropics/skills: the page names no audio, voice or TTS skill. "Music" appears only as a creative-category example. — [GitHub anthropics/skills](https://github.com/anthropics/skills)

### Inferences
- **Verdicts (TTS):**
  - **VoxCPM2: compile into our own Narrador skill** as the main local engine, if the GPU is NVIDIA with ≥8 GB. It has the best combination of license (Apache weights), cloning modes and LoRA fine-tuning on 5–10 minutes of the user's own voice. "Ultimate cloning" (reference plus transcript) suits a fixed channel voice. The PT-BR accent quality is untested: there is no Brazilian-specific variant, so a short listening test is needed.
  - **Qwen3-TTS: compile into our own skill** as the second local engine, or as an alternative if VoxCPM2's PT accent drifts towards European Portuguese. The 0.6B model fits smaller GPUs. The digitalsamba toolkit already uses it as its default, which is a useful reference implementation.
  - **Chatterbox Multilingual pt-br: use parts / fallback only.** It is the only engine with an explicit pt-BR finetune and an MIT license, but it has been unmaintained since August 2026. The PerTh watermark is not a problem and may even help with AI disclosure.
  - **Kokoro: use as a fast "draft voice"** (CPU-capable, Apache) for previews and timing before the final engine renders. No MCP is needed; a 20-line Python call inside our skill is enough. The existing Kokoro MCPs can be skipped.
  - **Piper: skip**, or at most use it as an offline preview. Quality is lower, voices are "intended for personal use and research", and the project needs maintainers.
  - **edge-tts: prototype only.** It depends on an undocumented Microsoft consumer service, does not support custom SSML (so no phoneme tags for the pronunciation dictionary), and its terms of service for monetized output are unclear.
  - **F5-TTS (incl. pt-br finetunes), XTTS-v2 and Fish S1-mini/S2 weights: skip.** They are non-commercial and the channel is meant to be monetized.
  - **ElevenLabs: use the official text-to-speech skill as-is**, or copy its MIT text into our skill, as the premium or cloud path. Use the hosted MCP for ad-hoc tasks (voice design, cloning setup). `previous_text`/`next_text` stitching directly supports Usina's "redo a single sentence" requirement without seams. A paid plan is mandatory for monetized videos.
  - **OpenAI TTS (mcp-server-whisper → sanzaru): skip.** It has no cloning and is a moving/archived project.
  - **digitalsamba/claude-code-video-toolkit: use parts.** It is the closest existing analogue to Usina (Claude Code + Qwen3-TTS + ElevenLabs + music + ducking + loudness QC + word captions). Its MIT tools and skills can be read and adapted. It assumes cloud GPU (Modal/RunPod) and English-first workflows.
- On an AMD GPU under Windows, VoxCPM2, Qwen3-TTS and Chatterbox (all PyTorch + CUDA) are likely painful. Options are WSL2+ROCm (where supported), the ONNX/llama.cpp/VoxCPM.cpp ports, CPU (slow), or cloud (ElevenLabs, or Modal like digitalsamba). Confirming the GPU vendor is the single biggest decision input for the Narrador.
- The pronunciation dictionary will have to be our own layer (text pre-substitution, e.g. respelling "axolote" or acronyms, before TTS). Open engines like VoxCPM2 and Qwen3-TTS take plain text, and edge-tts blocks custom SSML. Only ElevenLabs offers server-side dictionaries, which is unverified here (see Gaps).
- Voice cloning of the user's own voice for a monetized channel fits the licenses (Apache, MIT), as long as it is the user's own voice. VoxCPM's usage policy forbids impersonation, which does not apply to self-cloning.

### Gaps
- The Hugging Face model cards (VoxCPM2, Kokoro voices, Chatterbox pt-br, Piper pt_BR voices) could not be read directly because huggingface.co was blocked. Licenses were taken from the GitHub READMEs and search summaries.
- No PT-BR quality benchmark or blind test was found for VoxCPM2, Qwen3-TTS, Chatterbox pt-br or Kokoro. Whether VoxCPM2 and Qwen3-TTS Portuguese sound Brazilian or European is unknown.
- ElevenLabs pronunciation dictionaries (PLS / alias / phoneme rules) and the "TTS with timestamps" (character alignment) endpoint could not be verified, because elevenlabs.io was blocked and the official skill does not cover them.
- No Windows or AMD support statements exist for VoxCPM2, Qwen3-TTS or Chatterbox. The licenses of the Kokoro MCP servers and of most community skills on skills.sh were not verified.
- edge-tts terms of service for commercial output were not found.

## 2. Which transcription skills/MCPs exist, and which give reliable word-level timestamps in Portuguese (for caption sync and script-vs-audio QA)?

### Takeaway
The best path for word-level timing in PT-BR is local faster-whisper (MIT, `word_timestamps=True`) plus WhisperX forced alignment (BSD-2), using the Portuguese wav2vec2 model `jonatasgrosman/wav2vec2-large-xlsr-53-portuguese`. Both need NVIDIA CUDA. whisper.cpp (MIT, Vulkan/HIP) is the AMD-on-Windows fallback, but its word timestamps are "experimental". The existing MCP servers for Whisper are thin and none clearly exposes word timestamps from local models. The best ready-made agent artifact is a WhisperX SKILL.md (theplasmak), which has no license, so it is ideas only. Cloud options with word timestamps are ElevenLabs Scribe (official MIT skill), AssemblyAI (hosted MCP, `include_words`) and Deepgram (`language=pt`, filler-word detection). Nothing existing compares a transcript against the script; that has to be our own skill.

### Cited Findings
- **faster-whisper (SYSTRAN)**
  - Basics: MIT, 27.2k stars. `word_timestamps=True` exposes per-word start, end and text through `segment.words`.
  - VAD: Silero VAD via `vad_filter=True`, which by default removes only silence longer than 2 s.
  - Requirements: CUDA 12 + cuDNN 9. AMD/ROCm is not mentioned.
  - Windows: Purfview's whisper-standalone-win provides NVIDIA libraries and standalone executables for Windows.
  - Models: large-v3, turbo, distil-large-v3. — [GitHub SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper)
- **WhisperX (m-bain)**
  - Basics: BSD-2-Clause, 26.4k stars. Whisper's native timestamps "can be off by several seconds", and WhisperX adds wav2vec2 forced alignment for word-level timing.
  - Limitations: words with characters missing from the alignment dictionary (e.g. "2014.", "£13.60") get no timing, and overlapping speech is handled poorly.
  - Requirements: under 8 GB of GPU memory for large-v2. Windows GPU users must install CUDA toolkit 12.8 first. Diarization needs an HF token and a gated pyannote model agreement. — [GitHub m-bain/whisperX](https://github.com/m-bain/whisperX)
  - Portuguese alignment model: in `DEFAULT_ALIGN_MODELS_HF`, `"pt": "jonatasgrosman/wav2vec2-large-xlsr-53-portuguese"`. Only en, fr, de, es and it have torchaudio defaults. — [whisperx/alignment.py](https://raw.githubusercontent.com/m-bain/whisperX/main/whisperx/alignment.py)
- **WhisperX skill (theplasmak/whisperx SKILL.md, author "Sarah Mak", v1.0.0)**
  - Capabilities: word-level timestamps via wav2vec2 alignment, pyannote diarization, SRT (including word-level), VTT, JSON and TSV output, plus hotwords and initial prompts. It uses a wrapper script with a PyTorch 2.6+ compatibility patch.
  - Platforms: linux, macos, wsl2 (no native Windows). An NVIDIA GPU is strongly recommended.
  - No license is stated. — [raw SKILL.md](https://raw.githubusercontent.com/theplasmak/whisperx/main/SKILL.md)
  - The same author has a faster-whisper SKILL.md. — [jsDelivr theplasmak/faster-whisper SKILL.md](https://cdn.jsdelivr.net/gh/theplasmak/faster-whisper@master/SKILL.md)
- **whisper.cpp (ggml-org)**
  - Basics: MIT, 55.8k stars. Backends: CUDA, Vulkan (cross-vendor), AMD HIP/ROCm, OpenVINO and others. Windows is supported (MSVC and MinGW).
  - Word timestamps: "The `--max-len` argument can be used to obtain word-level timestamps" (`-ml 1`, experimental).
  - Other: `-owts` karaoke video, and VAD via `--vad` with Silero. — [GitHub ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp)
- **Local MCP servers wrapping Whisper (word-timestamp support unconfirmed)**
  - `whisper-transcribe-mcp` (PyPI, ZahiriNatZuke): faster-whisper locally or the OpenAI API; Claude Code; macOS, Windows and Linux.
  - Fast-Whisper-MCP-Server (BigUncle).
  - whisper-windows-mcp (eviscerations).
  - whisper-mcp-server (Tapiocapioca): needs a separate Whisper server on localhost:9102.
  - Speech MCP (kvadratni): faster-whisper with a timestamps option. — [PyPI whisper-transcribe-mcp](https://pypi.org/project/whisper-transcribe-mcp); [jsDelivr BigUncle README](https://cdn.jsdelivr.net/gh/BigUncle/Fast-Whisper-MCP-Server@main/README.md); [mcpservers whisper-windows-mcp](https://mcpservers.org/th/servers/eviscerations/whisper-windows-mcp); [GitHub Tapiocapioca](https://github.com/Tapiocapioca/whisper-mcp-server)
- **OpenAI API transcription via MCP**: `mcp-server-whisper` offers `transcribe_audio` with optional word and segment granularities, and auto-compresses files over 25 MB. The project has moved to TJC-LP/sanzaru. — [GitHub arcaputo3/mcp-server-whisper](https://github.com/arcaputo3/mcp-server-whisper)
- **ElevenLabs Scribe (official speech-to-text skill, MIT)**
  - Models: `scribe_v3`, `scribe_v2`, and realtime variants.
  - Output: per-word start and end times, word/spacing/audio-event types, and speaker IDs.
  - Languages and keyterms: 90+ languages, and up to 100 keyterms (useful for channel jargon). — [raw speech-to-text/SKILL.md](https://raw.githubusercontent.com/elevenlabs/skills/main/speech-to-text/SKILL.md)
- **AssemblyAI hosted MCP** (`https://mcp.assemblyai.com/mcp`): `get_transcript` returns per-word timestamps only with `include_words: true`. — [mcpservers.org assemblyai-mcp (search summary)](https://mcpservers.org/pt-BR/servers/assemblyai/assemblyai-mcp)
- **Deepgram**: the MCP server ships in the `dg` CLI (`dg mcp`) or as `deepgram-mcp`, and its tool list is fetched at runtime. The API supports `language=pt`, timestamps, diarization, numeral formatting and filler-word detection. — [Deepgram MCP docs](https://developers.deepgram.com/cli/mcp-server); [Deepgram Portuguese STT](https://deepgram.com/product/speech-to-text/portuguese)
- **Other transcription skills (licenses not verified)**
  - sickn33 `audio-transcriber`: produces meeting-minutes style output, which is not timing-oriented.
  - OpenClaw `audio-processing`: Whisper plus gTTS.
  - lifeiteng/awesome-audio-skills.
  - zxkane audio-transcriber (FunASR). — [claudemarketplaces audio-transcriber](https://claudemarketplaces.com/skills/sickn33/antigravity-awesome-skills/audio-transcriber); [skills.sh openclaw audio-processing](https://skills.sh/openclaw/skills/audio-processing); [agent-skills.cc lifeiteng](https://agent-skills.cc/skills/lifeiteng-awesome-audio-skills)
- **whisper-timestamped (linto-ai)**: word timestamps with "more accurate estimation of speech segments". It is built on openai-whisper rather than faster-whisper. — [GitHub linto-ai/whisper-timestamped](https://github.com/linto-ai/whisper-timestamped)

### Inferences
- **Verdicts (transcription):**
  - **faster-whisper + WhisperX: compile into our own "Transcritor/Sincronizador" skill.** WhisperX's alignment step can be run directly on the known script text, which is forced alignment of the script rather than relying on ASR text. That gives timings for the exact words the captions will show, while a separate faster-whisper ASR pass is diffed against the script to catch mispronounced or skipped words.
  - **theplasmak whisperx SKILL.md: read for ideas only.** It has no license, so its text cannot be copied, and it is WSL2/Linux-oriented.
  - **whisper.cpp: use as-is if the GPU is AMD** (Vulkan or HIP on Windows). Word timing is less precise than WhisperX alignment.
  - **Existing Whisper MCPs: skip.** They add little over a direct CLI/Python call from a skill, and their word-timestamp support is unclear.
  - **ElevenLabs Scribe or AssemblyAI: optional cloud fallback.** Useful for the user's own recordings when local GPU transcription is unavailable.
  - **Deepgram: worth considering specifically for "edit my files"**, because of its filler-word detection.
- Numbers and symbols ("2014", "%", "R$") will lose timing in WhisperX alignment. The Narrador's normalization step should therefore spell numbers out in the script before both TTS and alignment, which also helps pronunciation.
- Verbatim fillers ("é…", "tipo") matter for editing the user's own recordings. Whisper-family ASR is commonly reported to drop fillers (from general knowledge; not verified in this research). That favours Deepgram filler detection or wav2vec2-based alignment and gap analysis for the "remove mistakes" feature.

### Gaps
- No published measurement of WhisperX or faster-whisper word-timing accuracy on Brazilian Portuguese was found.
- Not confirmed: whether whisper-transcribe-mcp, Speech MCP or Fast-Whisper-MCP-Server expose word timestamps.
- No existing skill or MCP was found that diffs a TTS render against its source script (a "QA de narração" function).
- The license of the jonatasgrosman Portuguese wav2vec2 model (HF card) could not be read because huggingface.co was blocked.

## 3. Which skills/MCPs exist for sound-effect and music sourcing with license tracking (Freesound, Pixabay, ElevenLabs SFX/music, YouTube Audio Library)?

### Takeaway
Ready-made sourcing tooling is thin. One small MIT Freesound MCP (johnkimdw, 12 stars) returns per-sound license and uploader, but offers only search. The Freesound API is free only for non-commercial use, and commercial use must be negotiated with UPF/MTG. No Pixabay audio API and no YouTube Audio Library API was found. ElevenLabs has official MIT `sound-effects` and `music` skills, which need a paid plan for monetized output. The Sonoplasta needs its own sourcing and license-ledger skill, most likely built on a locally curated library (manually downloaded Pixabay / YouTube Audio Library tracks plus CC0/CC-BY Freesound sounds) with a JSON license register.

### Cited Findings
- **johnkimdw/freesound-mcp-server**
  - Basics: MIT, 12 stars, 9 commits, Python/uv, Docker recommended.
  - Tool: only `search_sounds` (query, max_results 1–30). It returns license and uploader information for each result.
  - Requirements: a `FREESOUND_API_KEY`. Original-quality downloads (OAuth) are not mentioned. — [GitHub johnkimdw/freesound-mcp-server](https://github.com/johnkimdw/freesound-mcp-server)
- **mushan-bit/freesound-mcp** (Node.js) describes Freesound content as "copyright-free", which is inaccurate wording for per-file Creative Commons licenses. — [mcpservers.org mushan-bit](https://mcpservers.org/id/servers/mushan-bit/freesound-mcp)
- **Freesound API terms**
  - Commercial use: the API is free only for non-commercial purposes. For commercial use, "contact mtg at upf.edu", with terms "negotiated on a case by case basis", and "We may charge for this service in the future". There is one access key per application. — [Freesound API terms (search summary)](https://freesound.org/docs/api/terms_of_use.html)
  - Example: a forum answer classed a mobile app offering search and download as commercial. — [freesound-api Google Group](https://groups.google.com/g/freesound-api/c/R_shemawHsE)
- **Freesound sound licenses**: CC0 and CC BY allow commercial use (CC BY requires attribution). CC BY-NC does not allow commercial use. — [Wikipedia: Freesound](https://en.wikipedia.org/wiki/Freesound)
- **Pixabay**: the FAQ says its music and sound effects are free for commercial and non-commercial use. The API docs found document images and videos, and no audio endpoint was found. — [Pixabay FAQ](https://pixabay.com/service/faq/); [Pixabay API docs](https://pixabay.com/api/docs/)
- **ElevenLabs official skills**: `sound-effects` ("Generate sound effects from text descriptions") and `music` ("Generate music tracks using AI composition"), both MIT. — [GitHub elevenlabs/skills](https://github.com/elevenlabs/skills)
- **ElevenLabs commercial terms**: commercial use requires a paid plan. — [ElevenLabs help (search summary)](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform)
- **digitalsamba toolkit**: uses ACE-Step for music and "stock sound effects" placed on movement. It does not name its SFX sources. — [GitHub digitalsamba/claude-code-video-toolkit](https://github.com/digitalsamba/claude-code-video-toolkit)
- **Commercial SFX APIs**: Epidemic Sound offers a documented sound-effects API (paid), as do others such as Magnific. — [Epidemic Sound developer docs](https://developers.epidemicsound.com/docs/Endpoints/sound-effects)

### Inferences
- **Verdicts (sourcing):**
  - **johnkimdw Freesound MCP: use parts.** It is useful as a reference for the search call and license fields, but we need download, license filtering (CC0/CC-BY only), attribution text generation and a ledger, so it is better compiled into our own skill.
  - **ElevenLabs sound-effects skill: use as-is** (paid plan) when no library sound fits. Generated SFX avoid per-file attribution.
  - **ElevenLabs music skill: postpone**, since music generation is out of scope for now.
- Freesound API licensing is ambiguous for Usina. The app itself is personal and not sold, but the output feeds a monetized channel. Two options: email MTG, or download CC0/CC-BY sounds manually through the website (website downloads fall under the sound's CC license, not the API terms) and only index them locally.
- For music, a curated local folder fed by manual downloads (YouTube Audio Library "no attribution required" tracks, Pixabay Music), with a sidecar JSON per file (source URL, license, attribution string, download date), is more robust than any API. The Sonoplasta skill would query that index.
- License tracking should write the attribution lines automatically into the video description template (a CC-BY requirement).

### Gaps
- No YouTube Audio Library API or MCP was found. It appears to be a manual, Studio-only library (unverified).
- No Pixabay MCP for audio was found, and it was not confirmed whether the Pixabay API exposes audio at all.
- The Freesound terms page could not be fetched directly because freesound.org was blocked, so the clauses above come from search snippets.

## 4. Which skills/MCPs exist for audio processing with ffmpeg: ducking/sidechain, loudness normalization (EBU R128, −14 LUFS), silence removal and filler-word or mistake removal?

### Takeaway
Several small ffmpeg MCP servers already cover the Sonoplasta's needs: audio-mastering-mcp (2-pass loudnorm to a LUFS/true-peak target plus sidechain ducking), kinocut (`video_duck_audio`), loudcheck-mcp (measurement) and a security-hardened ffmpeg-mcp-server. Their maturity and licenses could not be verified, and they are best used as recipes. auto-editor (Unlicense/public domain) is the mature tool for silence removal, but it does not remove filler words or mistakes. Transcript-driven editing of the user's own recordings is a gap; it can be built from WhisperX word timings plus ffmpeg cuts.

### Cited Findings
- **audio-mastering-mcp** (npm `@ope-olatunji/audio-mastering-mcp`): a full ffmpeg mastering chain with 2-pass loudnorm to an exact LUFS and true-peak target. `mix_vocal_over_beat` layers vocal over an instrumental with sidechain ducking, and an analysis tool reports integrated loudness, true peak and LRA. — [socket.dev listing (search summary)](https://socket.dev/npm/package/@ope-olatunji/audio-mastering-mcp); [glama listing (search summary)](https://glama.ai/mcp/servers/ope-olatunji/audio-mastering-mcp)
- **kinocut (KyaniteLabs)**: `video_duck_audio` uses the video's own voice track to drive FFmpeg's sidechain compressor, with threshold, ratio and attack settings. — [glama kinocut tool (search summary)](https://glama.ai/mcp/servers/KyaniteLabs/kinocut/tools/video_duck_audio)
- **loudcheck-mcp**: measures loudness against broadcast standards and gives the delta for an ffmpeg loudnorm correction. — [glama loudcheck (search summary)](https://glama.ai/mcp/servers/chaoz23/loudcheck)
- **ffmpeg-mcp-server**: a "security-hardened" general ffmpeg server for Claude Code and other agents, with `dry_run=True` on mutating tools. — [socket.dev ffmpeg-mcp-server (search summary)](https://socket.dev/npm/package/ffmpeg-mcp-server)
- **matthensleyio/ffmpeg-mcp**: another general ffmpeg MCP. — [lobehub](https://lobehub.com/mcp/matthensleyio-ffmpeg-mcp)
- **auto-editor (WyattBlue)**
  - Basics: Unlicense ("Everything in this repository is under the Public Domain"), 6.3k stars, written in Nim.
  - Cutting: by audio threshold (default `--edit audio:threshold=0.04`), with motion-based cutting also available. `--margin` defaults to 0.2 s.
  - Export: Premiere XML, DaVinci Resolve, Final Cut Pro, Shotcut, Kdenlive, CMX 3600 EDL or clips.
  - Not offered: filler-word or transcript-based editing. — [GitHub WyattBlue/auto-editor](https://github.com/WyattBlue/auto-editor)
- **Video-specific ducking and loudness inside a Claude Code toolkit**: digitalsamba lists "ducking under speech" and "loudness checks (via QC)". — [GitHub digitalsamba/claude-code-video-toolkit](https://github.com/digitalsamba/claude-code-video-toolkit)
- **ElevenLabs `voice-isolator` skill**: removes background noise and isolates speech (MIT, paid API). This is useful for cleaning the user's own recordings. — [GitHub elevenlabs/skills](https://github.com/elevenlabs/skills)
- **Deepgram API**: lists filler-word detection among its features (cloud). — [Deepgram Portuguese STT](https://deepgram.com/product/speech-to-text/portuguese)
- **curiositech `voice-audio-engineer`**: a skill listed on skills.sh (contents and license not reviewed). — [skills.sh](https://www.skills.sh/curiositech/some_claude_skills/voice-audio-engineer)

### Inferences
- **Verdicts (processing):**
  - **auto-editor: use as-is** (public domain, mature) for pause removal on the user's recordings. It can also tighten TTS output if any engine leaves long gaps.
  - **audio-mastering-mcp, kinocut and loudcheck: use parts.** Lift the ffmpeg filter recipes (2-pass `loudnorm` I=-14:TP=-1, `sidechaincompress` for ducking) into our own Sonoplasta skill as plain ffmpeg commands. Running unvetted MCP servers is less transparent than a skill that composes known ffmpeg filters, and the logic is small.
  - **ffmpeg-mcp-server: skip** unless the user wants Claude to run ffmpeg only through a sandboxed tool. Its dry-run feature is attractive for safety.
- Filler-word and mistake removal for "edit my files" is best built as: transcribe with word timings (WhisperX; or Deepgram for filler tagging), have Claude mark the words or sentences to cut (repeated takes, "é…", false starts, by comparing against the intended script), then render with ffmpeg `aselect`/concat or by exporting an EDL to the editor. No existing skill does this in Portuguese.
- −14 LUFS integrated with a ≈−1 dBTP ceiling is the widely used YouTube target, and TikTok tolerates similar values (general knowledge, not verified in this research).

### Gaps
- The licenses, repository URLs and last-update dates of audio-mastering-mcp, kinocut, loudcheck-mcp and ffmpeg-mcp-server could not be verified because glama.ai was blocked. The claims above rest on directory summaries.
- No official YouTube or TikTok loudness-normalization documentation was retrieved.
- auto-editor's Windows binary availability was not confirmed; it is on a separate install page that was not fetched.

## 5. Which combinations complement each other best for the Narrador and the Sonoplasta, what platform and licensing constraints apply, and what gaps remain?

### Takeaway
Recommended stack:
- **Narrador** (our own skill):
  - text normalization and the pronunciation dictionary
  - per-sentence TTS: VoxCPM2 or Qwen3-TTS locally with the user's cloned voice, Kokoro for drafts, and ElevenLabs (official skill, paid) as the cloud or premium option
  - faster-whisper ASR for QA against the script
  - WhisperX forced alignment of the script for word timestamps
- **Sonoplasta** (our own skill):
  - a local licensed library with a JSON ledger (CC0/CC-BY Freesound, Pixabay, YouTube Audio Library)
  - optional ElevenLabs SFX
  - ffmpeg sidechain ducking and 2-pass loudnorm to −14 LUFS
  - auto-editor for pauses in the user's own recordings

digitalsamba's MIT toolkit is the best existing reference to mine. YouTube's 2026 "inauthentic content" rules make original scripting and visible value more important than the choice of voice engine.

### Cited Findings
- **digitalsamba/claude-code-video-toolkit** already combines Qwen3-TTS (default), ElevenLabs, ACE-Step music, ducking, loudness QC and word captions inside Claude Code (MIT). — [GitHub digitalsamba/claude-code-video-toolkit](https://github.com/digitalsamba/claude-code-video-toolkit)
- **ElevenLabs request stitching** (`previous_text`/`next_text`) is designed for audio generated piece by piece. — [elevenlabs/skills text-to-speech SKILL.md](https://raw.githubusercontent.com/elevenlabs/skills/main/text-to-speech/SKILL.md)
- **Monetized YouTube use** requires a paid ElevenLabs plan. — [ElevenLabs help (search summary)](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform)
- **Non-commercial engines**: XTTS-v2 and F5-TTS are non-commercial. — [HF coqui/XTTS-v2 LICENSE (search summary)](https://huggingface.co/coqui/XTTS-v2/commits/v2.0.3/LICENSE.txt); [HF firstpixel/F5-TTS-pt-br (search summary)](https://huggingface.co/firstpixel/F5-TTS-pt-br)
- **YouTube "inauthentic content" (July 2026)**
  - The policy change: YouTube renamed "repetitious content" to "inauthentic content", with three non-monetizable categories: generic or repetitive content, off-putting or distressing content, and AI personas discussing sensitive topics. Using AI tools "does not automatically disqualify content from monetization". — [TechCrunch 2026-07-20](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/); [Tubefilter 2026-07-13](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/)
  - Commentary (not official policy): faceless creators who do not use AI are also being caught by the crackdown. — [The Next Web](https://thenextweb.com/news/youtube-ai-slop-crackdown-faceless-creators-collateral-damage)
  - Enforcement: one report says YouTube terminated 16 channels with 35M subscribers in total in January 2026 under this policy. — [search summary: Tubefilter/TechRepublic coverage](https://techrepublic.com/article/news-youtube-ai-video-monetization-rules)
- **Hardware dependence**
  - VoxCPM2 needs CUDA ≥12 and about 8 GB. — [GitHub OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM)
  - faster-whisper needs CUDA 12 + cuDNN 9. — [GitHub SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper)
  - whisper.cpp supports Vulkan and HIP on Windows. — [GitHub ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp)

### Inferences
- **Narrador pipeline (best combination):**
  1. Script normalizer: numbers spelled out, per-channel `pronuncias.json` respellings. This is our own work; nothing reusable exists.
  2. Sentence splitter that writes `frase_001.wav…` and a manifest. The manifest lets "redo sentence 17" regenerate a single file. With ElevenLabs, pass neighbouring sentences as `previous_text`/`next_text`; with local engines, keep a fixed reference clip and seed per channel for consistency.
  3. Engine adapters: VoxCPM2 (main, cloned voice via LoRA or ultimate cloning), Qwen3-TTS (alternative), Kokoro (draft), ElevenLabs (cloud).
  4. Assemble the sentences with controlled pauses.
  5. QA: run faster-whisper ASR on each sentence and diff it against the script (word error rate threshold leads to automatic regeneration).
  6. Timing: WhisperX `align()` the script text against the final narration, producing a word-timestamps JSON for captions and animation.
- **Sonoplasta pipeline (best combination):**
  1. Library index with license ledger: Freesound CC0/CC-BY via website or API (pending MTG answer), Pixabay and YouTube Audio Library downloaded manually.
  2. Claude picks music and SFX per scene using the word-timestamps JSON.
  3. ffmpeg `sidechaincompress` (voice as the key) or volume automation for ducking.
  4. 2-pass `loudnorm` to −14 LUFS / −1 dBTP, then verify with `ebur128`.
  5. Attribution block generated from the ledger.
- **"Edit my files" pipeline:**
  1. Optional voice isolation (ElevenLabs voice-isolator, or a local alternative).
  2. auto-editor for silences.
  3. WhisperX words plus Claude marking of mistakes and repeats.
  4. ffmpeg cut list or EDL export.
- **What to reuse as-is:**
  - ElevenLabs official skills (MIT; optional, paid)
  - auto-editor (public domain)
  - faster-whisper, WhisperX and whisper.cpp as libraries or CLIs
- **What to mine:**
  - digitalsamba toolkit (MIT)
  - audio-mastering-mcp and kinocut ffmpeg recipes
  - johnkimdw Freesound MCP (MIT)
- **Ideas only (no license):** theplasmak whisperx SKILL.md.
- **Skip:**
  - F5-TTS, XTTS-v2, Fish open weights (non-commercial)
  - Piper and edge-tts for final output
  - the deprecated local elevenlabs-mcp
  - mcp-server-whisper (moved)
  - the thin Whisper MCPs
  - the Kokoro MCPs (a direct library call suffices)
- **Gaps that need our own skills:**
  - PT-BR pronunciation dictionary and number normalization
  - per-sentence manifest with regeneration
  - script-vs-ASR QA diff
  - word-timestamp JSON format shared with the animation and caption stations
  - license ledger and attribution generator
  - filler and mistake removal in Portuguese
  - Windows/AMD packaging (if the GPU is AMD, plan on whisper.cpp with Vulkan plus a cloud or ONNX TTS path, or WSL2)
- **AI disclosure**: the PerTh watermark (Chatterbox) and VoxCPM's labelling recommendation fit YouTube's synthetic-content disclosure practice. Using the user's own cloned voice avoids the likeness and impersonation issues raised in YouTube policy coverage.

### Gaps
- The user's GPU vendor and VRAM are unknown, and they decide between local VoxCPM2/Qwen3-TTS/faster-whisper (NVIDIA) and whisper.cpp plus cloud or ONNX paths (AMD).
- No source was found on whether YouTube treats a creator's own cloned voice differently from stock AI voices for monetization. YouTube's official policy pages were not retrieved, only press coverage.
- No existing Claude skill or MCP in skills.sh, anthropics/skills or the MCP directories was found for PT-BR narration end to end. The digitalsamba toolkit's handling of non-English voices was not examined.
- The current pricing of ElevenLabs paid tiers was not verified, because elevenlabs.io was blocked and third-party sites disagree ($5 vs $6 Starter).
