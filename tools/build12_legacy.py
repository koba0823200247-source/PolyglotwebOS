import re
s=open('polyglot-os-v6.html',encoding='utf-8').read()
js="".join(open(f,encoding='utf-8').read()+"\n" for f in ['v7.js','v8_fix.js','v8_listen.js','v8_visual.js','v9.js','v10_data.js','v10_data2.js','v10.js','v11.js','v12.js'])
css=open('v8.css',encoding='utf-8').read()
assert s.count("\nrender();\n</script>")==1
s=s.replace("\nrender();\n</script>","\n"+js+"\nrender();\n</script>")
i=s.rindex("</style>");s=s[:i]+"\n"+css+s[i:]
s=re.sub(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="POLYGLOT OS is a quiet white workspace for learning five languages: German and English at advanced level, Italian, Mandarin and Korean from zero. It has curriculum checklists, word cards, exercises, reading lessons, an Audio Lab with listening, dictation and shadowing, a Visual Lab with diagrams, a review queue and a progress page. Progress is saved in the browser.">',s,count=1)
open('polyglot-os-v12.html','w',encoding='utf-8').write(s);print(len(s))
