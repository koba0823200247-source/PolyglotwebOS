import glob,re,json,sys
d=json.load(open('de4k.json'));bad=0;seen={}
for f in sorted(glob.glob('marked/*.txt')):
    for n,l in enumerate(open(f,encoding='utf-8'),1):
        l=l.rstrip('\n')
        if not l.strip(): continue
        p=l.split('|')
        if len(p)!=3 or not p[0].isdigit(): print('BAD',f,n,l[:50]);bad+=1;continue
        r=int(p[0]);m=re.findall(r'\{([^{}]+)\}',p[1])
        if len(m)!=1: print('markers',r,len(m));bad+=1
        if r in seen: print('dup',r);bad+=1
        seen[r]=1
        if len(p[1].split())<7: print('short',r)
        if not p[2].strip().endswith(('。','」','）','?','？')): print('ja end',r,p[2][-6:])
print('count',len(seen),'bad',bad)
