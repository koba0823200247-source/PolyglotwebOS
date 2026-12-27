import re
def stmt_end(s,i):
    """return index after the statement starting at i (ends at ; at depth0 or after block)"""
    n=len(s);d=0;j=i;last=''
    while j<n:
        c=s[j]
        if c in '"\'':
            q=c;j+=1
            while j<n and s[j]!=q:
                j+=2 if s[j]=='\\' else 1
            j+=1;last='s';continue
        if c=='`':
            j+=1
            while j<n and s[j]!='`':
                j+=2 if s[j]=='\\' else 1
            j+=1;last='s';continue
        if c=='/' and j+1<n and s[j+1]=='/':
            while j<n and s[j]!='\n': j+=1
            continue
        if c=='/' and j+1<n and s[j+1]=='*':
            j=s.index('*/',j+2)+2;continue
        if c=='/' and last in '(,=:[!&|?{};' or (c=='/' and last==''):
            j+=1
            incl=False
            while j<n and (s[j]!='/' or incl):
                if s[j]=='\\': j+=1
                elif s[j]=='[': incl=True
                elif s[j]==']': incl=False
                j+=1
            j+=1
            while j<n and s[j].isalpha(): j+=1
            last='r';continue
        if c in '([{': d+=1
        elif c in ')]}': d-=1
        elif c==';' and d==0:
            return j+1
        if not c.isspace(): last=c
        j+=1
    return n
