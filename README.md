# PolyglotwebOS (POLYGLOT OS)

Single-file language-learning site (German, English, Italian, Mandarin, Korean). Vanilla JS, no server. Progress is stored in the browser (localStorage key `polyglot-os-v3`).

## Layout
- `src/base/polyglot-os-v6.html` base page and engine
- `src/modules/` JS modules v7–v12 and `v8.css`, concatenated in the order given in `tools/build.py`
- `tools/build.py` builds `dist/polyglot-os.html` (`python3 tools/build.py`)
- `dist/polyglot-os-v13.html` current build (v12 plus progress backup/restore, Artifact version 1797613001-590b); `dist/polyglot-os-v12.html` is the previous build. `tools/build.py` reproduces v13 byte for byte.
- `tests/` Playwright scripts (mock environment, `file://` copy). Paths inside them still point to the old working folder.
- `audio/` manifest and generator for pre-recorded audio (no voices generated yet; no API key in this repo)

## Status and limits
- All example sentences and explanations are AI-written and not reviewed by a native speaker. Only 21 of 69 vocabulary entries were spot-checked against dictionaries (article, plural, forms, IPA).
- Audio was never listened to. Claude voices (`claude.use("tts")`) and AI Lab (`claude.use("sample")`) work only inside the claude.ai Artifact viewer.
- Never commit API keys.
