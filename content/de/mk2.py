import glob,json,re,sys
d=json.load(open('de4k.json')); N=len(d); BS=250
L={}
for f in sorted(glob.glob('long/*.txt')):
    for ln,l in enumerate(open(f,encoding='utf-8'),1):
        l=l.rstrip('\n')
        if not l.strip(): continue
        p=l.split('|')
        if len(p)!=3 or not p[0].isdigit() or not p[1].strip() or not p[2].strip(): print('BAD long',f,ln,l[:60]); continue
        L[int(p[0])]=[p[1].strip(),p[2].strip()]
T={}
for f in sorted(glob.glob('txt/b*.txt')):
    b=int(re.search(r'b(\d+)',f).group(1))
    blocks=[x for x in open(f,encoding='utf-8').read().split('\n\n') if x.strip()]
    out=[]
    for bl in blocks:
        ls=[x for x in bl.strip().split('\n') if x.strip()]
        if len(ls)!=3 or not ls[0].startswith('#'): print('BAD block',f,ls[0][:40]); continue
        t,tj=(ls[0][1:].strip().split('|')+[''])[:2]
        out.append({'t':t.strip(),'tj':tj.strip(),'de':ls[1].strip(),'ja':ls[2].strip()})
    T[b]=out
bad=0
for b,out in T.items():
    seen={}
    for x in out:
        for r in re.findall(r'\{(\d+)\}',x['de']): seen[int(r)]=seen.get(int(r),0)+1
    want=set(range(b*BS+1,min(N,b*BS+BS)+1))
    miss=sorted(want-set(seen)); extra=sorted(set(seen)-want); dup=sorted(k for k,v in seen.items() if v>1)
    if miss or extra or dup: bad+=1; print('band',b,'missing',miss[:40],len(miss),'extra',extra[:20],'dup',dup[:20])
print('long',len(L),'of',N,'bands with texts',sorted(T),'bad',bad)
open('/home/claude/poly/v27_data.js','w',encoding='utf-8').write('var DELONG='+json.dumps(L,ensure_ascii=False)+';\nvar DETXT='+json.dumps({str(k):v for k,v in T.items()},ensure_ascii=False).replace('"DETXTEND"','')+';\n')
