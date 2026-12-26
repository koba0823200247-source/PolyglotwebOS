"""Build dist/polyglot-os.html from src/. Run from the repository root: python3 tools/build.py"""
import re, sys
base = open('src/base/polyglot-os-v6.html', encoding='utf-8').read()
order = ['v7.js','v8_fix.js','v8_listen.js','v8_visual.js','v9.js','v10_data.js','v10_data2.js','v10.js','v11.js','v12.js','v13.js','v14.js','v15.js','v16.js','v17.js','v18.js','v19.js','v20.js','v21.js','v22.js','v23.js','v24.js','v25_data.js','v26_data.js','v27_data.js','v25.js','v28.js','v29_data.js','v29.js','v30.js','v31.js','v31ui.js','v32.js','v33.js','v34.js','v35.js','v36.js','v37.js','v38_data.js','v38.js','v39.js']
js = "".join(open('src/modules/'+f, encoding='utf-8').read()+"\n" for f in order)
css = open('src/modules/v8.css', encoding='utf-8').read()+open('src/modules/v25.css', encoding='utf-8').read()+open('src/modules/v28.css', encoding='utf-8').read()+open('src/modules/v30.css', encoding='utf-8').read()+open('src/modules/v33.css', encoding='utf-8').read()+open('src/modules/v36.css', encoding='utf-8').read()+open('src/modules/v38.css', encoding='utf-8').read()
assert base.count("\nrender();\n</script>") == 1
s = base.replace("\nrender();\n</script>", "\n"+js+"\nrender();\n</script>")
i = s.rindex("</style>"); s = s[:i]+"\n"+css+s[i:]
meta = ('<meta name="claude:search" content="POLYGLOT OS is a quiet white workspace for learning five languages: German and English at advanced level, Italian, Mandarin and Korean from zero. It has curriculum checklists, word cards, exercises, reading lessons, an Audio Lab with listening, dictation and shadowing, a Visual Lab with diagrams, a review queue and a progress page. Progress is saved in the browser.">')
s = re.sub(r'<meta name="claude:search" content="[^"]*">', meta, s, count=1)
out = sys.argv[1] if len(sys.argv) > 1 else 'dist/polyglot-os.html'
open(out, 'w', encoding='utf-8').write(s)
print(out, len(s.encode('utf-8')), 'bytes')
