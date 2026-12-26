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

## v14 (visual learning prototype)
- Vocabulary Plus entries: word network (from co/sy/an/rel), "not yet added" marker for the German definition, example count, 3 original SVG illustrations (Fortschritt, Entscheidung, Herausforderung).
- Skills Lab (preview): reading structure map of the 51-sentence text, conversation flowchart, writing structure and exercises.
- Fix: German Visual Lab overflowed sideways at 390 px (class `.vs` collision).

## v15
- German grammar g3 (word order) and g4 (subordinate clauses): colour sentence analysis (7 word roles + main/subordinate clause bars), step by step, wrong/right table, and a role-labelling exercise. Colours match the existing grammar pages.

## v16
- 26 German verbs: personal conjugation tables (Präsens, Präteritum, Perfekt) built from rules, checked against the principal parts in the data, plus a 4-question practice per verb.

## v17
- English and Mandarin word cards: open-data additions (Open English WordNet, wncc-en, CC-CEDICT). Data attribution is listed on the Sources page. Derived CC-CEDICT data stays under CC BY-SA 3.0.

## v18
- 69 detailed German words: 5 AI-written example sentences each (was 3). Highlight patterns extended for separable verbs.

## v19: Gemini import and News Lab
- Video Hub: a card explains a Gemini Gem (instructions with copy button). The pasted Gemini answer (URL/TITLE/CHANNEL/LANGUAGE/TRANSCRIPT) is parsed and fed to the existing generator. Transcript accuracy depends on Gemini; there is no automatic Gemini-to-site transfer.
- News Lab (preview): headlines from RSS feeds (tagesschau, DW, BBC, Guardian) read through the Parallel Search connector (`web_fetch`); lessons written by Claude from the article, never showing article text; web-search fallback; stale-feed warning. Needs claude.ai viewer capabilities `sample(webSearch)` and `mcp(Parallel Search/web_fetch)`.
- Tested only with a mocked `claude.use` (tests/t19.js), not in the real viewer.

## v20: My words
- News Lab lessons: "+ Save" next to each vocabulary item. New page "My words" (nav): list per language, remove, 10-question meaning quiz (needs 4+ words with different meanings). Stored in `S.nw` (included in backup export). Tested with mocks (tests/t20.js).

## v21: video words and spaced review
- Video Hub vocabulary: "+ Save" to My words.
- My words: review card (Show meaning, Again / Good). Leitner boxes with gaps 1, 2, 4, 8, 16, 32 days; Again returns the word today. Due saved words are added to the due count (`dueAll`). Own scheduler, separate from the deck SRS. Tests: tests/t21.js (mock).

## v22: English sentence structure
- New page English > Sentence structure: 10 colour-coded analysed sentences (8 roles, main/subordinate clauses), 4 steps, 5 wrong/right pairs, role-labelling exercise (not scored). AI-written, not checked against a grammar reference. Tests: tests/t22.js (mock).

## v23: English grammar topics
- English > Grammar topics: passive voice, conditionals, relative clauses. Each: form table, colour-coded examples (v22 roles), wrong/right pairs, 8-question quiz (saved to progress and mistake log). AI-written, not checked against a grammar reference. Tests: tests/t23.js (mock).

## v24
- German grammar g1 (tenses and mood), g2 (passive), g5 (infinitive constructions): colour-coded sentence analysis (6 sentences each) and role-labelling exercise, inserted before "Common mistakes". tests/t24.js; tests/t15.js now expects the exercise on g1 and g5.
- English grammar topics extended with Prepositions (time, place, duration, deadline) and Articles (a / the / none): form table, 5 analysed examples, 6 wrong/right pairs, 8-question quiz each (tests/t23.js, 5 topics). AI-written, not reviewed by a native speaker.

## v25: German Core, 4034 words
- German > Core words replaced by the full frequency list of 4034 words (rank, part of speech and gender follow *A Frequency Dictionary of German*, Jones and Tschirner, Routledge 2006; all Japanese meanings, forms, topics and example sentences are original AI-written text, not from the book). Every word has at least 2 example sentences with Japanese translation and browser text-to-speech buttons (words and sentences, speed 0.75/1/1.25, repeat).
- Modes: Browse (filters by band of 250, gender, part of speech, topic, status; search), Learn, Review (Leitner boxes, existing progress by rank is kept), Quiz (4 types). Detail view with topic tile (emoji, no photos), highlighted headword, related words.
- Data: `src/modules/v25_data.js` (generated). Tests: `tests/t25.js` (functional, 390 and 1280 px). Not reviewed by a native speaker; audio never listened to; about 76 example sentences are reused across different words.

## v26–v31 (sync of December 2026)
- v26/v27 data: German Core data extensions (long examples, per-band reading texts). v28: German grammar tap-for-reason engine and reference tables. v29: video word index (video 1) and a link card (video 2). v30: new look (outline style), Daily log page, reasons for every German quiz option. v31: German course (32 topics in three layers, practice levels 1–4 with a reason for every option, timed exam that survives a reload, notes page). Pages `dk`, `dkt`, `dkp`, `dkx`, `dkn`; state `S.dk`.
- `python3 tools/build.py dist/polyglot-os-v31.html` reproduces the published build byte for byte. `dist/polyglot-os.html` is the same build.
- Tests: `tests/t26 t28 t29 t30 t30q t31g t31s t31u` (paths inside point to the old working folder; run from a copy that has `playwright` installed).
- All content is AI-written and not reviewed by a native speaker or teacher. Not tested in the real claude.ai viewer. Core words 3251–4034 now have long examples and reading texts (written Dec 25, 2026; source lines with `{form}` markers in `content/de/marked/`, one sentence per word). The reading texts for these four bands are lists of single sentences, not connected stories.

## v35–v36
- v35: the Claude voice is the default again (the earlier browser default was a mistake).
- v36: lesson tracker (`S.lt`). Records sessions per lesson, counts them, and schedules reviews after 1, 3, 7, 14, 30, 60 and 120 days. Hard goes one step back, OK one step forward, Easy two. Studying before the date adds to the count and keeps the date. Reminders show on Today, Review and as a menu badge. No push notifications. Test: `tests/t36.js`.

- v37: removed from the app: AI lesson, Vocabulary Plus, My words, Diagrams, Research library, Sources you added. Code for them stays in the repo (tag v36-before-cut has the full menu).

- v38: German Core word page in layers (picture, meaning, one example; button opens usage, collocations, graded examples, memory hook). Deep content for words 1-100 in content/de/deep (format: rank|usage|collocations|3 examples with Japanese|hook|highlight forms|picture text). mk38.py builds v38_data.js.
- v38 content: Core words 1-250 have layered pages (content/de/deep/d001-d006).
- v39: German-only mode (other languages hidden, code kept; tag v38-5lang is the 5-language state). Core words 1-500 have layered pages.
