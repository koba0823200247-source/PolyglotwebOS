"""strip.py: remove English / Italian / Mandarin / Korean pages and data from the built page (German-only site)."""
import re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from jsscan import stmt_end
# statement starts to delete (every occurrence). Each is a literal prefix of a top-level statement.
PAGES=['P.it=function','P.zh=function','P.ko=function','P.pb=function','P.acad=function','P.esa=function','P.esg=function','P.bz=function']
DATA=['var ZH=','var KO=','var ZHX=','var PB=','var AC=','var ENX=','var BZ1=','(function(){var N=[{"schemaVersion":"1.0","language":"it"']
def cut(s,prefix):
    n=0
    while True:
        i=s.find(prefix)
        if i<0: return s,n
        j=stmt_end(s,i)
        # swallow trailing newline
        if j<len(s) and s[j]=='\n': j+=1
        s=s[:i]+s[j:];n+=1
STUBS='var IT=[],ZH=[],KO=[],ZHX={},PB=[],AC=[],ENX={},BZ1={};\n'
EDITS=[
 (',["en","Academic Phrasebank drill",!!(S.done[d]||{}).pb,btn("go","pb","Go","g"),15]',''),
 ('["it","zh","ko"].forEach(','[].forEach('),
 ('var LGS=["de","en","it","zh","ko"],SRCKEY={de:"German",en:"English",it:"Italian",zh:"Mandarin Chinese",ko:"Korean"};','var LGS=["de"],SRCKEY={de:"German"};'),
 ('var PLAN0={de:13,en:5,it:2,zh:0,ko:0};','var PLAN0={de:13};'),
]
def cut_range(s,a,b):
    i=s.index(a);j=s.index(b,i);return s[:i]+s[j:]

import json as _j
def regex_edit(s,pat,rep,flags=0,expect=1):
    new,n=re.subn(pat,rep,s,flags=flags)
    assert n>=expect,(pat[:40],n)
    return new,n
def more(s,log):
    L=lambda a,b:(s.replace(a,b),s.count(a))
    # literal edits
    lits=[
     ('var LGC={de:"#F26B4F",en:"#3B9BF0",it:"#2DB78A",zh:"#F2B91F",ko:"#8B7CF6"};','var LGC={de:"#F26B4F"};'),
     (',en:[["h_en","Overview"],["pb","Phrasebank"],["acad","Academic drill"]],it:[["h_it","Overview"],["it","Italiano A1"]],zh:[["h_zh","Overview"],["zh","Sounds and words"]],ko:[["h_ko","Overview"],["ko","Hangul and words"]]};','};'),
     ('var SHORTLV={de:"B1 → C1",en:"C1 business",it:"A1 → advanced",zh:"A1 → advanced",ko:"A1 → advanced"};var TINT={de:"#FDEBE6",en:"#E4F1FD",it:"#E1F6EE",zh:"#FDF3D2",ko:"#EEEBFD"};','var SHORTLV={de:"B1 → C1"};var TINT={de:"#FDEBE6"};'),
     ('["h_en","EN","English"],["h_it","IT","Italiano"],["h_zh","中","中文"],["h_ko","한","한국어"],',''),
     ('btn("lang","en","English",U.l==="en"?"":"g")+',''),
     ('btn("sfl","en","English",U.sfl==="en"?"y":"g")+',''),
     ('<option value="en">English</option><option value="de">Deutsch</option>','<option value="de">Deutsch</option>'),
     ('<option value="en"\'+(U.sl!=="de"?" selected":"")+\'>English</option>',''),
     ('<option value="en"\'+(U.yl!=="de"?" selected":"")+\'>English</option>',''),
     ('["英語",[["British Council LearnEnglish","A1〜C1の文法解説・語彙・テスト。無料","https://learnenglish.britishcouncil.org/"],["Oxford 3000 / 5000","CEFR別の基本語リスト(リンクのみ、コピーは不可)","https://www.oxfordlearnersdictionaries.com/wordlists/"],["BBC Learning English","ニュース・会話・発音","https://www.bbc.co.uk/learningenglish"]]],',''),
     ('bbc:{n:"BBC News",l:"en",u:"https://feeds.bbci.co.uk/news/rss.xml",h:"www.bbc.co.uk"},gua:{n:"The Guardian",l:"en",u:"https://www.theguardian.com/world/rss",h:"www.theguardian.com"}',''),
     ('U={l:"en",open:null','U={l:"de",open:null'),
     (' Spoken forms of the Korean words follow the standard pronunciation rules.',''),
     ('Notation (IPA, pinyin, romanisation)','Notation (IPA)'),
    ]
    for a,b in lits:
        n=s.count(a);log.append((a[:30],n));s=s.replace(a,b)
    # LG object: drop en/it/zh/ko
    s,n=regex_edit(s,r',\s*en:\{n:"English",c:"EN".*?ko:\{n:"한국어 Korean"[^}]*\}\};','};',re.S);log.append(('LG',n))
    # NSRC trailing comma
    s=s.replace('h:"www.dw.com"},}','h:"www.dw.com"}}')
    # English news lessons e1..e4
    a=s.index('\n{id:"e1",l:"en"');b=s.index('\n{id:"',s.index('{id:"e4"')+5);s=s[:a]+s[b:];log.append(('LS en',1))
    # AL: drop en/it/zh/ko
    i=s.index('var AL={');j=stmt_end(s,i);seg=s[i:j];k=seg.index('\nen:{')
    s=s[:i]+seg[:k].rstrip().rstrip(',')+'\n};'+s[j:];log.append(('AL',1))
    for p in ['AL.en.s=S8(','AL.it.s=S8(','AL.zh.s=S8(','AL.ko.s=S8(','P.home_old=P.home']:
        s,n=cut(s,p);log.append((p,n))
    a=',["it",dkDue("it"),function(){return btn("go","it","Start","g")}],["zh",dkDue("zh"),function(){return btn("go","zh","Start","g")}],["ko",dkDue("ko"),function(){return btn("go","ko","Start","g")}],["en",dkDue("en"),function(){return btn("goen","","Start","g")}]'
    log.append(('review rows',s.count(a)));s=s.replace(a,'')
    # home_old page
    s,n=cut(s,'P.home_old=function');log.append(('home_old',n))
    return s
def strip(s):
    s=cut_range(s,'/* v17: open-data additions','/* v18:')
    s=cut_range(s,'/* v22: English','/* v24:')
    s=cut_range(s,'var BZX={};\nBZX[2]=[','/* ===== V6: H&F direction')
    import json
    i=s.find('var IT=');j=stmt_end(s,i);seg=s[i:j];k=seg.index('],SRCS=')
    d=json.loads(seg[k+7:].rstrip(';'))
    s=s[:i]+'var SRCS='+json.dumps({'German':d['German']},ensure_ascii=False)+';\n'+s[j:]
    log=[]
    for a,b in EDITS:
        n=s.count(a);log.append((a[:30],n));s=s.replace(a,b)
    for p in PAGES+DATA:
        s,n=cut(s,p);log.append((p[:30],n))
    i=s.index('<script>')+8;s=s[:i]+'\n'+STUBS+s[i:]
    s=more(s,log)
    return s,log
if __name__=='__main__':
    s=open(sys.argv[1],encoding='utf-8').read()
    s,log=strip(s)
    print(log)
    open(sys.argv[2],'w',encoding='utf-8').write(s)
