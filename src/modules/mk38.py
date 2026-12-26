import json,glob,re,sys
D={};bad=0
for f in sorted(glob.glob('/home/claude/de/deep/d*.txt')):
    for n,l in enumerate(open(f,encoding='utf-8').read().split('\n'),1):
        if not l.strip():continue
        p=l.split('|')
        if len(p) not in (10,11,12):print('FIELDS',f,n,len(p));bad+=1;continue
        r=int(p[0])
        if r in D:print('DUP',r);bad+=1
        for k in (3,5,7):
            if not re.search(r'[.?!]$',p[k]):print('PUNCT',r,p[k]);bad+=1
        for k in (4,6,8):
            if not re.search(r'[。?!?!]$',p[k]):print('JAPUNCT',r,p[k]);bad+=1
        D[r]={"u":[x for x in p[1].split('¶') if x],"c":[x for x in p[2].split(';') if x],"x":[[p[3],p[4]],[p[5],p[6]],[p[7],p[8]]],"h":p[9]}
        if len(p)>=11 and p[10].strip():D[r]["m"]=[x for x in p[10].split(";") if x]
        if len(p)==12 and p[11].strip():D[r]["p"]=[x for x in p[11].split("¶") if x]
if bad:sys.exit(1)
open('v38_data.js','w',encoding='utf-8').write('var DEEP='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(D),'entries')
