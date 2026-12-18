#!/usr/bin/env python3
"""Generate one MP3 per line of manifest.json. Run once on your own computer.
Usage:  python3 generate.py elevenlabs   (needs env ELEVENLABS_API_KEY)
        python3 generate.py google       (needs env GOOGLE_API_KEY, Cloud Text-to-Speech API enabled)
Fill VOICES with the winners from the Voice test kit before running.
Existing files are skipped, so a re-run costs nothing. Use --dry to only count characters."""
import os, sys, json, base64, urllib.request, pathlib
PROVIDER = sys.argv[1] if len(sys.argv) > 1 else ""
DRY = "--dry" in sys.argv
VOICES = {  # language -> voice id (ElevenLabs) or voice name (Google, e.g. "de-DE-Chirp3-HD-Aoede")
    "en": "", "de": "", "it": "", "zh": "", "ko": ""}
LOCALE = {"en": "en-GB", "de": "de-DE", "it": "it-IT", "zh": "cmn-CN", "ko": "ko-KR"}
OUT = pathlib.Path("audio"); OUT.mkdir(exist_ok=True)
items = json.load(open("manifest.json", encoding="utf-8"))
print(len(items), "lines,", sum(len(i["text"]) for i in items), "characters")
if DRY: sys.exit()
def post(url, body, headers):
    req = urllib.request.Request(url, json.dumps(body).encode(), headers)
    return urllib.request.urlopen(req, timeout=60).read()
for n, it in enumerate(items, 1):
    f = OUT / (it["id"] + ".mp3")
    if f.exists(): continue
    v = VOICES[it["lang"]]
    if not v: sys.exit("Set VOICES for " + it["lang"])
    if PROVIDER == "elevenlabs":
        data = post(f"https://api.elevenlabs.io/v1/text-to-speech/{v}?output_format=mp3_44100_128",
            {"text": it["text"], "model_id": "eleven_v4"},
            {"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
    elif PROVIDER == "google":
        r = json.loads(post("https://texttospeech.googleapis.com/v1/text:synthesize?key=" + os.environ["GOOGLE_API_KEY"],
            {"input": {"text": it["text"]}, "voice": {"languageCode": LOCALE[it["lang"]], "name": v},
             "audioConfig": {"audioEncoding": "MP3"}}, {"Content-Type": "application/json"}))
        data = base64.b64decode(r["audioContent"])
    else: sys.exit("provider: elevenlabs or google")
    f.write_bytes(data); print(n, f.name)
