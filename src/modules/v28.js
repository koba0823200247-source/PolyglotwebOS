/* v28: German grammar "why" help + reference tables.
   Tap an article, noun, pronoun, preposition, verb form or adjective ending inside an example sentence to see why the form is what it is.
   The explanations come from fixed grammar rules applied to the sentence (rule-based, no AI at run time). They are estimates:
   case and subject detection can be wrong for unusual word order. All texts were written for this site. */
(function(){
if(typeof P==="undefined"||!window.DE25||typeof DE4K==="undefined")return;
var hl=DE25.hl;
var CO=["nom","akk","dat","gen"];
var CN={nom:"1格",akk:"4格",dat:"3格",gen:"2格"};
var CL={nom:"主格 Nominativ",akk:"対格 Akkusativ",dat:"与格 Dativ",gen:"属格 Genitiv"};
var CQ={nom:"Wer/Was? 誰が・何が",akk:"Wen/Was? 誰を・何を",dat:"Wem? 誰に",gen:"Wessen? 誰の"};
var GN={m:"男性",f:"女性",n:"中性",pl:"複数"};
var GA={m:"der",f:"die",n:"das",pl:"die"};
var DEFT={m:{nom:"der",akk:"den",dat:"dem",gen:"des"},f:{nom:"die",akk:"die",dat:"der",gen:"der"},n:{nom:"das",akk:"das",dat:"dem",gen:"des"},pl:{nom:"die",akk:"die",dat:"den",gen:"der"}};
var EINT={m:{nom:"ein",akk:"einen",dat:"einem",gen:"eines"},f:{nom:"eine",akk:"eine",dat:"einer",gen:"einer"},n:{nom:"ein",akk:"ein",dat:"einem",gen:"eines"},pl:{nom:"keine",akk:"keine",dat:"keinen",gen:"keiner"}};
var DEF_F={der:[["m","nom"],["f","dat"],["f","gen"],["pl","gen"]],die:[["f","nom"],["f","akk"],["pl","nom"],["pl","akk"]],das:[["n","nom"],["n","akk"]],den:[["m","akk"],["pl","dat"]],dem:[["m","dat"],["n","dat"]],des:[["m","gen"],["n","gen"]]};
var EIN_E={"":[["m","nom"],["n","nom"],["n","akk"]],e:[["f","nom"],["f","akk"],["pl","nom"],["pl","akk"]],en:[["m","akk"],["pl","dat"]],em:[["m","dat"],["n","dat"]],er:[["f","dat"],["f","gen"],["pl","gen"]],es:[["m","gen"],["n","gen"]]};
var DIES_E={er:DEF_F.der,e:DEF_F.die,es:DEF_F.das.concat(DEF_F.des),em:DEF_F.dem,en:DEF_F.den};
/* adjective endings: [case][gender] */
var ADJ={weak:{nom:{m:"e",f:"e",n:"e",pl:"en"},akk:{m:"en",f:"e",n:"e",pl:"en"},dat:{m:"en",f:"en",n:"en",pl:"en"},gen:{m:"en",f:"en",n:"en",pl:"en"}},
 mixed:{nom:{m:"er",f:"e",n:"es",pl:"en"},akk:{m:"en",f:"e",n:"es",pl:"en"},dat:{m:"en",f:"en",n:"en",pl:"en"},gen:{m:"en",f:"en",n:"en",pl:"en"}},
 strong:{nom:{m:"er",f:"e",n:"es",pl:"e"},akk:{m:"en",f:"e",n:"es",pl:"e"},dat:{m:"em",f:"er",n:"em",pl:"en"},gen:{m:"en",f:"er",n:"en",pl:"er"}}};
var PREP={akk:["durch","für","gegen","ohne","um","bis","entlang"],dat:["aus","bei","mit","nach","seit","von","zu","gegenüber","ab","außer"],wech:["an","auf","hinter","in","neben","über","unter","vor","zwischen"],gen:["wegen","während","trotz","statt","anstatt","innerhalb","außerhalb"]};
var PC={};Object.keys(PREP).forEach(function(c){PREP[c].forEach(function(p){PC[p]=c})});
var CONTR={im:["in","dem","dat"],am:["an","dem","dat"],zum:["zu","dem","dat"],zur:["zu","der","dat"],vom:["von","dem","dat"],beim:["bei","dem","dat"],ins:["in","das","akk"],ans:["an","das","akk"],aufs:["auf","das","akk"],fürs:["für","das","akk"],ums:["um","das","akk"],durchs:["durch","das","akk"],übers:["über","das","akk"]};
var PRON={ich:[["nom","1sg"]],mich:[["akk","1sg"]],mir:[["dat","1sg"]],du:[["nom","2sg"]],dich:[["akk","2sg"]],dir:[["dat","2sg"]],er:[["nom","3sg"]],ihn:[["akk","3sg"]],ihm:[["dat","3sg"]],sie:[["nom","3sg"],["akk","3sg"],["nom","3pl"],["akk","3pl"]],es:[["nom","3sg"],["akk","3sg"]],wir:[["nom","1pl"]],uns:[["akk","1pl"],["dat","1pl"]],ihr:[["nom","2pl"],["dat","3sg"]],euch:[["akk","2pl"],["dat","2pl"]],ihnen:[["dat","3pl"]],man:[["nom","3sg"]],sich:[["akk","refl"],["dat","refl"]]};
var PPER={"1sg":"ich","2sg":"du","3sg":"er","1pl":"wir","2pl":"ihr","3pl":"sie","refl":""};
var PNAME={"1sg":"1人称単数 ich","2sg":"2人称単数 du","3sg":"3人称単数 er/sie/es","1pl":"1人称複数 wir","2pl":"2人称複数 ihr","3pl":"3人称複数 sie/Sie","refl":"再帰代名詞 sich"};
var PERS=["ich","du","er","wir","ihr","sie"];
var DATV=["helfen","danken","gehören","gefallen","folgen","antworten","glauben","passen","schmecken","fehlen","gratulieren","zuhören","begegnen","gelingen","dienen","raten","drohen","vertrauen","nützen","schaden","ähneln","widersprechen","zustimmen"];
var DITR=["geben","zeigen","schenken","schicken","bringen","sagen","erklären","schreiben","empfehlen","leihen","verkaufen","anbieten","senden","reichen","erzählen","beantworten","mitteilen","kaufen","liefern","wünschen"];
var COP=["sein","werden","bleiben","heißen","scheinen"];
var MOT=["gehen","fahren","kommen","laufen","fliegen","reisen","ziehen","steigen","springen","fallen","legen","stellen","setzen","hängen","bringen","tragen","werfen","schicken","senden","stecken","führen","treten","rennen","schwimmen","eilen","gelangen","stürzen","fliehen","wandern","reiten","schieben","stoßen","zurückkehren","umziehen","einsteigen","aussteigen"];
var SUBJ=["dass","weil","wenn","ob","obwohl","damit","als","während","bevor","nachdem","bis","sodass","falls","seit","sobald","indem"];
var STOP={};PREP.akk.concat(PREP.dat,PREP.wech,PREP.gen,SUBJ,["aber","denn","oder"]).forEach(function(w){STOP[w]=1});

/* ---------- lexicon built once ---------- */
var NG=null,PL=null,VX=null,ADJS=null,INFS=null;
function cl(w){return String(w).replace(/\s*\(.*?\)/g,"").trim()}
var IRR={sein:{p:["bin","bist","ist","sind","seid","sind"],t:["war","warst","war","waren","wart","waren"],pp:"gewesen",aux:"ist"},
 haben:{p:["habe","hast","hat","haben","habt","haben"],t:["hatte","hattest","hatte","hatten","hattet","hatten"],pp:"gehabt",aux:"hat"},
 werden:{p:["werde","wirst","wird","werden","werdet","werden"],t:["wurde","wurdest","wurde","wurden","wurdet","wurden"],pp:"geworden",aux:"ist"},
 können:{p:["kann","kannst","kann","können","könnt","können"],t:["konnte","konntest","konnte","konnten","konntet","konnten"],pp:"gekonnt",aux:"hat",mod:1},
 müssen:{p:["muss","musst","muss","müssen","müsst","müssen"],t:["musste","musstest","musste","mussten","musstet","mussten"],pp:"gemusst",aux:"hat",mod:1},
 wollen:{p:["will","willst","will","wollen","wollt","wollen"],t:["wollte","wolltest","wollte","wollten","wolltet","wollten"],pp:"gewollt",aux:"hat",mod:1},
 sollen:{p:["soll","sollst","soll","sollen","sollt","sollen"],t:["sollte","solltest","sollte","sollten","solltet","sollten"],pp:"gesollt",aux:"hat",mod:1},
 dürfen:{p:["darf","darfst","darf","dürfen","dürft","dürfen"],t:["durfte","durftest","durfte","durften","durftet","durften"],pp:"gedurft",aux:"hat",mod:1},
 mögen:{p:["mag","magst","mag","mögen","mögt","mögen"],t:["mochte","mochtest","mochte","mochten","mochtet","mochten"],pp:"gemocht",aux:"hat",mod:1},
 wissen:{p:["weiß","weißt","weiß","wissen","wisst","wissen"],t:["wusste","wusstest","wusste","wussten","wusstet","wussten"],pp:"gewusst",aux:"hat"}};
var KII={würde:"werden",hätte:"haben",wäre:"sein",könnte:"können",müsste:"müssen",sollte:"sollen",möchte:"mögen",wollte:"wollen",dürfte:"dürfen"};
function addV(f,o){f=f.toLowerCase();(VX[f]=VX[f]||[]).push(o)}
function build(){if(NG)return;NG={};PL={};VX={};ADJS={};INFS={};
 DE4K.forEach(function(e){
  var w=cl(e.w);
  if(e.p==="noun"&&(e.a==="der"||e.a==="die"||e.a==="das"||e.a==="der/die")){var b=w.toLowerCase();if(!NG[b])NG[b]=e;
   var m,re=/die\s+([A-Za-zÄÖÜäöüßéÉ]+)/g;while((m=re.exec(e.fm||""))){var pl=m[1].toLowerCase();if(!PL[pl])PL[pl]=e}}
  else if(e.p==="adj"){ADJS[w.toLowerCase()]=e}
  else if(e.p==="verb"){
   var inf=w.toLowerCase();if(INFS[inf])return;INFS[inf]=e;
   if(IRR[inf])return;
   var fm=String(e.fm||"").replace(/\bsich\b/g,"").split("·").map(function(x){return x.trim().replace(/\s+/g," ")});
   if(fm.length<3||!fm[0])return;
   var er=fm[0].split(" "),sep=er.length>1?er[1]:"",erF=er[0].toLowerCase();
   var pt=fm[1].split(" ")[0].toLowerCase(),ppw=fm[2].split(" "),pp=ppw[ppw.length-1].toLowerCase(),aux=ppw.length>1?ppw[0]:"hat";
   var bare=sep&&inf.indexOf(sep)===0?inf.slice(sep.length):inf;
   var st=/(er|el)n$/.test(bare)?bare.slice(0,-1):/en$/.test(bare)?bare.slice(0,-2):bare.slice(0,-1);
   var base=/et$/.test(erF)?erF.slice(0,-2):/t$/.test(erF)?erF.slice(0,-1):erF;
   var ext=/[dt]$|[^aeiouäöülrh][nm]$/.test(st);
   var du=[base+(/[sßxz]$/.test(base)?"t":/[dt]$/.test(base)?"est":"st"),erF+"st"];
   var pr=[st+"e",du[0],erF,bare,st+(ext?"et":"t"),bare];
   var o={inf:inf,e:e,sep:sep,pp:pp,aux:aux,pt:pt,chg:erF!==(ext?st+"et":st+"t")&&erF!==st+"t"};
   pr.forEach(function(f,i){addV(f,{o:o,tn:"pres",pi:[i]})});addV(du[1],{o:o,tn:"pres",pi:[1]});
   var ptb=pt,pf=[ptb,ptb+(/[sßxzdt]$/.test(ptb)?"est":"st"),ptb,ptb+(/e$/.test(ptb)?"n":"en"),ptb+(/[dt]$/.test(ptb)?"et":"t"),ptb+(/e$/.test(ptb)?"n":"en")];
   pf.forEach(function(f,i){addV(f,{o:o,tn:"pret",pi:[i]})});
   addV(pp,{o:o,tn:"pp",pi:[]});}
 });
 Object.keys(IRR).forEach(function(inf){var t=IRR[inf],o={inf:inf,e:INFS[inf]||null,sep:"",pp:t.pp,aux:t.aux,pt:t.t[2],irr:1,mod:t.mod};
  t.p.forEach(function(f,i){addV(f,{o:o,tn:"pres",pi:[i]})});t.t.forEach(function(f,i){addV(f,{o:o,tn:"pret",pi:[i]})});addV(t.pp,{o:o,tn:"pp",pi:[]})});
 Object.keys(KII).forEach(function(f){var o={inf:KII[f],e:null,sep:"",irr:1,kii:1,pt:f},b=f;
  [b,b+"st",b,b+"n",b+"t",b+"n"].forEach(function(x,i){addV(x,{o:o,tn:"kii",pi:[i]})})});
}
function vh(W,k){var h=vhits(W[k].lo);if(!h)return null;if(W[k].vh)return W[k].vh;var out=h;if(h.some(function(x){return x.o.sep})){var sepOk=h.filter(function(x){if(!x.o.sep)return false;var last=k;for(var j=k+1;j<W.length&&W[j].sg===W[k].sg;j++)last=j;return last>k&&W[last].lo===x.o.sep});if(sepOk.length)out=sepOk.concat(h.filter(function(x){return sepOk.indexOf(x)<0}))}W[k].vh=out;return out}
function vhits(lo){var h=VX[lo];if(!h)return null;if(h.length>1&&!h._s){var sc=function(x){return(x.o.irr?2:0)+(x.o.sep?0:1)};h.sort(function(a,b){return sc(b)-sc(a)});h._s=1}return h}
function nounInfo(t){build();var lo=t.toLowerCase(),r;
 if(NG[lo]){r={e:NG[lo],g:NG[lo].a==="der/die"?["m","f"]:[({der:"m",die:"f",das:"n"})[NG[lo].a]],pl:!!PL[lo]&&PL[lo]!==NG[lo]?false:false}}
 if(PL[lo]){var g2=PL[lo];if(!r){var wk=[lo.replace(/e?n$/,""),lo.replace(/n$/,"")].filter(function(b){return b&&b!==lo&&NG[b]&&NG[b]===g2});if(wk.length)r={e:g2,g:[({der:"m",die:"f",das:"n"})[g2.a]||"m"],weak:1};else r={e:g2,g:[],plonly:1}}r.pl=true;r.e=r.e||g2}
 if(!r){var c=[lo.replace(/(e?s|e?n|e)$/,"")];for(var i=0;i<c.length;i++){if(c[i]&&c[i]!==lo&&NG[c[i]]){var e=NG[c[i]];r={e:e,g:[({der:"m",die:"f",das:"n"})[e.a]||"m"],infl:1};break}}}
 return r||null}
function nounAllow(ni){if(!ni)return null;var a=[];if(ni.g.length&&!ni.plonly)a=a.concat(ni.g);if(ni.pl)a.push("pl");return a.length?a:null}
function gOf(e){return e.a==="der"?"m":e.a==="die"?"f":e.a==="das"?"n":null}

/* ---------- gender hints ---------- */
var SUF=[["ung","die","die Zeitung, die Wohnung"],["heit","die","die Freiheit"],["keit","die","die Möglichkeit"],["schaft","die","die Gesellschaft"],["tion","die","die Information"],["sion","die","die Version"],["tät","die","die Universität"],["ur","die","die Kultur"],["ik","die","die Musik"],["ie","die","die Familie"],["ei","die","die Bäckerei"],["in","die","die Lehrerin(女性を表す)"],["chen","das","das Mädchen"],["lein","das","das Fräulein"],["ment","das","das Dokument"],["tum","das","das Eigentum"],["um","das","das Zentrum"],["ling","der","der Frühling"],["ismus","der","der Tourismus"],["ist","der","der Tourist"],["or","der","der Motor"],["er","der","der Lehrer(人・道具を表す語に多い)"]];
function sufHint(w,g){var lo=w.toLowerCase();for(var i=0;i<SUF.length;i++){var s=SUF[i];if(lo.length>s[0].length+1&&lo.slice(-s[0].length)===s[0]&&s[1]===({m:"der",f:"die",n:"das"})[g])return"語尾 -"+s[0]+" は "+s[1]+" の語に多い ("+s[2]+")。例外もあります。"}
 if(g==="n"&&/^ge/i.test(w)&&w.length>5)return"Ge- で始まる集合・結果を表す語は das に多い (das Gebäude)。例外もあります。";return""}

/* ---------- analysis ---------- */
var CACHE={};
function toks(s){var parts=s.split(/([A-Za-zÄÖÜäöüßéÉ]+)/),W=[];for(var i=1;i<parts.length;i+=2)W.push({t:parts[i],lo:parts[i].toLowerCase(),cap:/^[A-ZÄÖÜ]/.test(parts[i]),comma:/,/.test(parts[i-1]||"")});return W}
function detOf(w){var lo=w.lo,m;
 if(DEF_F[lo])return{ty:"def",st:"",en:lo,f:DEF_F[lo].slice()};
 if(lo==="euer")return{ty:"ein",st:"euer",en:"",f:EIN_E[""].slice()};
 if((m=/^(ein|kein|mein|dein|sein|ihr|unser|eur)(e|en|em|er|es)?$/.exec(lo))){if(m[1]==="eur"&&!m[2])return null;var en=m[2]||"";var f=EIN_E[en].filter(function(x){return!(m[1]==="ein"&&x[0]==="pl")});return{ty:"ein",st:m[1],en:en,f:f.slice()}}
 if((m=/^(dies|jed|welch)(e|en|em|er|es)$/.exec(lo))){var f2=DIES_E[m[2]].filter(function(x){return!(m[1]==="jed"&&x[0]==="pl")});return{ty:"def",st:m[1],en:m[2],f:f2.slice(),dw:1}}
 return null}
function nounAfter(W,k){for(var j=k+1;j<W.length&&j<=k+4;j++){if(W[j].comma)return-1;if(W[j].cap)return j;var lo=W[j].lo;if(STOP[lo]||detOf(W[j])||PRON[lo])return-1;if(vhits(lo)){var m=/^(.+?)(e|en|em|er|es)$/.exec(lo);if(!(m&&ADJS[m[1]]))return-1}}return-1}
function uniq(a){var o={},r=[];a.forEach(function(x){if(!o[x]){o[x]=1;r.push(x)}});return r}
function phrase(det,g,c){var T=det.ty==="def"?DEFT:EINT;if(det.ty==="ein"&&det.st!=="ein"&&det.st!=="kein"){var en=({m:{nom:"",akk:"en",dat:"em",gen:"es"},f:{nom:"e",akk:"e",dat:"er",gen:"er"},n:{nom:"",akk:"",dat:"em",gen:"es"},pl:{nom:"e",akk:"e",dat:"en",gen:"er"}})[g][c];return det.st+en}
 if(det.ty==="ein"&&det.st==="kein"){var k2=EINT[g][c];return g==="pl"?k2:"k"+k2}
 if(det.dw){var d=T[g][c];return det.st+({der:"er",die:"e",das:"es",den:"en",dem:"em",des:"es"})[d]}return T[g][c]}
function analyze(s){if(CACHE[s])return CACHE[s];build();var W=toks(s),R={};CACHE[s]=R;if(!W.length)return R;
 var sg=0;W.forEach(function(w,k){if(k>0&&w.comma)sg++;w.sg=sg});
 var hasMot=false;W.forEach(function(w){var h=vhits(w.lo);if(h&&h.some(function(x){return MOT.indexOf(x.o.inf)>=0}))hasMot=true});
 /* clause info */
 var segs={};W.forEach(function(w,k){var S=segs[w.sg]=segs[w.sg]||{ks:[],sub:false,vs:[]};S.ks.push(k);if(k===S.ks[0]&&SUBJ.indexOf(w.lo)>=0)S.sub=true;var h=(!w.cap||k===0)&&vhits(w.lo);if(h&&!DEF_F[w.lo]&&!PRON[w.lo]&&!(w.lo==="sein"&&k+1<W.length&&W[k+1].cap)&&!STOP[w.lo])S.vs.push(k)});
 /* items: determiners with a noun, pronouns */
 var items=[],byK={};
 W.forEach(function(w,k){var det=detOf(w);
  if(det){var n=nounAfter(W,k);if(n<0)return;
   var ni=nounInfo(W[n].t),al=nounAllow(ni);var f=det.f.filter(function(x){return!al||al.indexOf(x[0])>=0});if(!f.length)f=det.f.slice();
   var it={k:k,n:n,det:det,ni:ni,f:f,cs:uniq(f.map(function(x){return x[1]})),sg:w.sg};
   var pw=k>0?W[k-1].lo:"";if(PC[pw]&&W[k-1].sg===w.sg){it.prep=pw;var pc=PC[pw];it.pcase=pc==="wech"?(hasMot?"akk":"dat"):pc;it.pw=pc==="wech"}
   else if(/^(des|eines|keines|meines|deines|seines|ihres|unseres|eures)$/.test(w.lo)||(k>0&&W[k-1].cap&&!W[k-1].comma&&(w.lo==="der"||w.lo==="des")&&f.some(function(x){return x[1]==="gen"}))){it.gen=1}
   items.push(it);byK[k]=it}
  else if(PRON[w.lo]&&!(w.lo==="ihr"&&k+1<W.length&&W[k+1].cap)&&!(w.cap&&k>0&&w.lo!=="sie")&&!CONTR[w.lo]){
   var it2={k:k,pron:1,f:PRON[w.lo].map(function(x){return[x[1],x[0]]}),cs:uniq(PRON[w.lo].map(function(x){return x[0]})),sg:w.sg};
   var pw2=k>0?W[k-1].lo:"";if(PC[pw2]&&W[k-1].sg===w.sg){it2.prep=pw2;var pc2=PC[pw2];it2.pcase=pc2==="wech"?(hasMot?"akk":"dat"):pc2;it2.pw=pc2==="wech"}
   items.push(it2);byK[k]=it2}});
 /* roles per clause */
 Object.keys(segs).forEach(function(si){var S=segs[si],its=items.filter(function(x){return x.sg==+si});var fv=-1;
  if(S.vs.length)fv=S.sub?S.vs[S.vs.length-1]:S.vs[0];S.fv=fv;
  var fvo=fv>=0?vh(W,fv)[0].o:null;
  var free=its.filter(function(x){return!x.prep&&!x.gen});
  var subj=null;for(var i=0;i<free.length;i++){if(free[i].cs.indexOf("nom")>=0){subj=free[i];break}}
  if(subj){subj.role="nom";subj.why="subj";if(fvo&&COP.indexOf(fvo.inf)>=0&&fv>=0&&subj.k>fv)subj.why="cop"}
  var rest=free.filter(function(x){return x!==subj});
  var inf=fvo?(fvo.inf):"";
  rest.forEach(function(x,i){var pred;
   if(COP.indexOf(inf)>=0){pred="nom";x.why="cop"}
   else if(DITR.indexOf(inf)>=0&&rest.length>=2){pred=i===0?"dat":"akk";x.why=i===0?"ditr1":"ditr2"}
   else if(DATV.indexOf(inf)>=0){pred="dat";x.why="datv"}
   else{pred="akk";x.why="trans"}
   if(x.cs.indexOf(pred)>=0){x.role=pred}
   else{var alt=x.cs.filter(function(c){return c==="akk"||c==="dat"});if(alt.length===1){x.role=alt[0];x.why="form"}else if(x.cs.length===1){x.role=x.cs[0];x.why="form"}else{x.role=null;x.why="unk"}}});
  its.forEach(function(x){if(x.prep){if(x.cs.indexOf(x.pcase)>=0)x.role=x.pcase;else if(x.pw){var al=x.pcase==="akk"?"dat":"akk";if(x.cs.indexOf(al)>=0){x.role=al;x.flip=1}else x.role=null}else x.role=null}
   if(x.gen){x.role=x.cs.indexOf("gen")>=0?"gen":null;x.why="gen"}});
  /* subject person for verbs */
  S.subj=subj});
 /* explanations */
 items.forEach(function(it){var w=W[it.k],r;
  if(it.pron)r=expPron(W,it);else r=expDet(W,it,s);if(r)R[it.k]=r});
 W.forEach(function(w,k){if(R[k])return;var r=null,seg=segs[w.sg];
  var S0=segs[w.sg],fo0=S0&&S0.fv>=0&&S0.fv<k&&!S0.sub?vh(W,S0.fv)[0].o:null;
  if(fo0&&fo0.sep===w.lo&&S0.ks[S0.ks.length-1]===k)r={k:k,cls:"v",title:w.t,sub:"分離動詞の前つづり · "+fo0.inf,lines:["この文の動詞は分離動詞 "+B(fo0.inf)+"。辞書形では "+B(fo0.sep)+" が頭にくっついていますが、主文では前つづり "+B(w.t)+" が文の最後に離れます(例: "+W[S0.fv].t+" ... "+w.t+")。","副文や不定詞では くっついた形に戻ります(例: dass er "+fo0.inf+")。前置詞 "+w.t+" ではありません。"],links:[]};
  else if(CONTR[w.lo]&&k+1<W.length)r=expContr(W,k,hasMot);
  else if(PC[w.lo]&&!detAfterPrep(W,k)&&PC[w.lo])r=expPrep(W,k,items,hasMot);
  else if(PC[w.lo])r=expPrep(W,k,items,hasMot);
  if(!r&&(!w.cap||k===0)&&vhits(w.lo)&&!DEF_F[w.lo]&&!PRON[w.lo]&&!(w.lo==="sein"&&k+1<W.length&&W[k+1].cap))r=expVerb(W,k,seg,segs);
  if(r)R[k]=r});
 /* adjectives between determiner and noun */
 items.forEach(function(it){if(it.pron||it.n==null)return;for(var j=it.k+1;j<it.n;j++){if(R[j])continue;var r=expAdj(W,j,it);if(r)R[j]=r}});
 /* nouns */
 W.forEach(function(w,k){if(R[k]||!w.cap)return;var ni=nounInfo(w.t);if(!ni)return;var it=null;items.forEach(function(x){if(x.n===k)it=x});var r=expNoun(W,k,ni,it);if(r)R[k]=r});
 return R}
function detAfterPrep(W,k){return false}

/* ---------- explanation builders ---------- */
function B(x){return"<b>"+x+"</b>"}
function lab(g,c){return GN[g]+"・"+CN[c]}
function expDet(W,it,s){var w=W[it.k],det=it.det,lo=w.lo,L=[],links=[];var noun=W[it.n].t;
 var kind=det.ty==="def"?(det.dw?"der型語尾の語 "+det.st+"-":"定冠詞 der / die / das"):(det.st==="ein"?"不定冠詞 ein":det.st==="kein"?"否定冠詞 kein":"所有冠詞 "+det.st);
 var allf=det.f.map(function(x){return lab(x[0],x[1])}).join(" / ");
 L.push("形: "+B(lo)+" は"+kind+"の変化形。この形になりうるのは "+allf+"。");
 var ni=it.ni,gs=it.f.map(function(x){return x[0]});gs=uniq(gs);
 if(ni&&ni.g.length&&!ni.plonly)L.push("名詞 "+B(noun)+" は "+B(ni.e.a+" "+cl(ni.e.w))+"("+ni.g.map(function(g){return GN[g]}).join("/")+")"+(ni.pl?"。ここでは複数形の可能性もあります":"")+" → 性が決まるので候補が絞れます。");
 else if(ni&&ni.plonly)L.push("名詞 "+B(noun)+" は "+cl(ni.e.w)+" の複数形 → 複数の行を使います。");
 else L.push("名詞 "+B(noun)+" の性はこのサイトの語彙表に無いため、形だけから候補を示します。");
 var cs=it.cs,role=it.role,final=null;
 if(it.prep){var pcname=it.pw?"位置(どこで)→3格 / 方向(どこへ)→4格 の前置詞":"";
  L.push("直前の前置詞 "+B(it.prep)+" は"+(it.pw?"2通りの格を取る前置詞("+pcname+")。"+(it.flip?"形から "+B(CN[role])+" と判断できます(この名詞句は"+CN[it.pcase]+"の形になれないため)。":"この文では"+(it.pcase==="akk"?"移動を表す動詞があるので4格":"状態・位置なので3格")+"と推定。"):CN[it.pcase]+"を支配する前置詞。"));
  links.push(["前置詞と格の表","prep:prep|"+(it.pw?"wech":PC[it.prep])])}
 else if(it.gen){L.push("名詞のあとに付いて「〜の」と所有・所属を表す → "+B("2格")+"。(des/eines は2格専用の形)")}
 else if(role){var wh={subj:"この文の主語(誰が・何が)なので1格。",cop:"sein / werden / bleiben のあとの名詞は主語と同じ1格(述語名詞)。",datv:"動詞 "+B(vlab(W,it.sg))+" は3格を取る動詞(helfen, danken, gefallen など)なので3格。",ditr1:"「人に」を表す間接目的語なので3格(geben などは 人3格 + 物4格)。",ditr2:"「物を」を表す直接目的語なので4格。",trans:"動詞の直接目的語(何を・誰を)なので4格。",form:"形からは "+CN[role]+" と判断(他の格だと形が合わない)。",unk:""}[it.why]||"";if(wh)L.push("役割(推定): "+wh)}
 else if(cs.length)L.push("役割から1つに決めきれませんでした。候補: "+cs.map(function(c){return CN[c]}).join(" / ")+"。動詞が何を取るか(誰が・誰に・何を)で決まります。");
 var g=null;if(role){var cand=it.f.filter(function(x){return x[1]===role});if(cand.length===1)g=cand[0][0];else if(cand.length>1&&ni&&ni.g.length===1)g=ni.g[0]}
 if(g&&role){final=lab(g,role);L.push("結論: "+B(lo)+" = "+kind.split(" ")[0]+" の"+B(final)+"。");
  var row=CO.map(function(c){return phrase(det,g,c)+" "+(g==="pl"?(ni?cl(ni.e.fm||"").replace(/^die\s+/,"")||noun:noun):noun.replace(/(e?s)$/,""))}).join(" → ");
  L.push("この名詞句の格変化: "+row.replace(/ → /g," / "));
  links.unshift([det.ty==="def"&&!det.dw?"冠詞の表":det.ty==="ein"?"ein の表":"冠詞の表",(det.ty==="def"?"art:art|":"ein:ein|")+g+"|"+role])}
 else if(!links.length)links.push([det.ty==="def"?"冠詞の表":"ein の表",(det.ty==="def"?"art:":"ein:")+"all"]);
 links.push(["格の見分け方","case:case|"+(role||"all")]);
 var cls=role||"n";
 return{k:it.k,cls:cls,title:lo,sub:kind+(final?" · "+final:role?" · "+CN[role]:""),lines:L,links:links}}
function vlab(W,sg){for(var k=0;k<W.length;k++){if(W[k].sg===sg&&(!W[k].cap||k===0)&&vhits(W[k].lo)&&!DEF_F[W[k].lo]&&!PRON[W[k].lo])return vh(W,k)[0].o.inf}return""}
function expPron(W,it){var w=W[it.k],lo=w.lo,L=[],links=[];var F=PRON[lo];
 var poss=F.map(function(x){return CN[x[0]]+"("+(PNAME[x[1]]||x[1])+")"}).join(" / ");
 L.push("形: "+B(lo)+" は人称代名詞"+(lo==="sich"?"(再帰)":"")+"。可能な意味: "+poss+"。");
 var role=it.role,cls="n";
 if(it.prep){L.push("前置詞 "+B(it.prep)+" のあとなので"+CN[it.pcase]+"の形になります。")}
 else if(role){var why={subj:"主語なので1格。",trans:"動詞の目的語なので4格の形を使う。",datv:"3格を取る動詞なので3格の形。",ditr1:"「人に」なので3格。",ditr2:"「物を」なので4格。",cop:"述語名詞なので1格。",form:"形から判断。"}[it.why]||"";if(why)L.push("役割(推定): "+why)}
 if(role){cls=role;var per=F.filter(function(x){return x[0]===role}).map(function(x){return x[1]});per=uniq(per);L.push("結論: "+B(lo)+" = "+CN[role]+(per.length===1?"("+PNAME[per[0]]+")":"")+"。");
  var pk=per[0]||"3sg";links.push(["人称代名詞の表","pron:pron|"+pk+"|"+role])}
 else links.push(["人称代名詞の表","pron:pron|all"]);
 links.push(["格の見分け方","case:case|"+(role||"all")]);
 return{k:it.k,cls:cls,title:lo,sub:"人称代名詞"+(role?" · "+CN[role]:""),lines:L,links:links}}
function expContr(W,k,mot){var w=W[k],c=CONTR[w.lo],L=[];
 if(w.lo==="am"&&k+1<W.length&&/sten$/.test(W[k+1].lo))return{k:k,cls:"n",title:"am",sub:"am + 最上級",lines:[B("am "+W[k+1].t)+" は副詞・述語の最上級の形(am + -sten)。ここでは前置詞 an + dem ではありません。",'比較級は -er、最上級は am ...-sten: schnell → schneller → am schnellsten。'],links:[]};
 L.push(B(w.lo)+" は 前置詞 "+B(c[0])+" + 冠詞 "+B(c[1])+" の短縮形("+c[0]+" "+c[1]+")。");
 L.push("中の冠詞 "+c[1]+" が "+CN[c[2]]+(c[2]==="dat"?"(男性・中性 dem、女性 der)":"(中性 das)")+" なので、"+c[0]+" のあとの格が "+B(CN[c[2]])+" になる。");
 var pc=PC[c[0]];if(pc==="wech")L.push(c[0]+" は位置(どこで)なら3格、方向(どこへ)なら4格。"+(c[2]==="dat"?"im / am は位置、":"ins / ans は方向、")+"と覚えると楽です。");
 return{k:k,cls:c[2],title:w.lo,sub:"前置詞と冠詞の短縮形 · "+CN[c[2]],lines:L,links:[["前置詞と格の表","prep:prep|"+(pc==="wech"?"wech":pc)]]}}
function expPrep(W,k,items,mot){var w=W[k],pc=PC[w.lo],L=[];
 L.push(B(w.lo)+" は"+(pc==="wech"?"3格・4格のどちらも取る前置詞(Wechselpräposition)。":B(CN[pc])+"を支配する前置詞。")+"このあとの名詞句の格は、前置詞が決めます。");
 if(pc==="wech")L.push("見分け方: 「どこで?(位置・状態)」→3格 / 「どこへ?(方向・移動)」→4格。"+(mot?"この文には移動を表す動詞があるので4格が多いです。":"この文には移動動詞が見当たらないので3格が多いです。")+"(推定)");
 if(pc==="gen")L.push("2格支配の前置詞は書き言葉に多く、話し言葉では3格に置き換わることがあります。");
 return{k:k,cls:pc==="wech"?"n":pc,title:w.lo,sub:"前置詞 · "+(pc==="wech"?"3格/4格":CN[pc]),lines:L,links:[["前置詞と格の表","prep:prep|"+pc]]}}
function expVerb(W,k,seg,segs){var w=W[k],hs=vh(W,k);if(!hs)return null;var L=[],links=[];var S=segs[w.sg];
 var isFv=S&&S.fv===k;var h0=hs[0],o=h0.o;
 var tnames={pres:"現在形",pret:"過去形(Präteritum)",pp:"過去分詞(Partizip II)",kii:"接続法II"};
 var pp=hs.filter(function(x){return x.tn==="pp"});var fin=hs.filter(function(x){return x.tn!=="pp"});
 var infForm=fin.some(function(x){return x.tn==="pres"&&(x.pi[0]===3||x.pi[0]===5)&&w.lo===x.o.inf||w.lo===x.o.inf});
 if(!isFv&&infForm&&S&&S.fv>=0){var f2=vh(W,S.fv)[0].o;L.push(B(w.lo)+" は不定詞(辞書形)。話法動詞("+(f2.mod?W[S.fv].lo:"können, müssen など")+")や werden と一緒に使うときは、不定詞が文(節)の最後に来ます。");
  return{k:k,cls:"v",title:w.lo,sub:"不定詞",lines:L,links:[["時制の作り方","tense:tense|inf"]]}}
 if(!isFv&&pp.length){var o2=pp[0].o;L.push(B(w.lo)+" は "+B(o2.inf)+" の過去分詞。完了形は "+B(o2.aux+"/haben・sein + 過去分詞")+"。助動詞が2番目、過去分詞は文末(枠構造)。");
  L.push("haben と sein の使い分け: 場所の移動(gehen, fahren, kommen)や状態の変化(werden, einschlafen)、sein, bleiben は "+B("sein")+"、それ以外の多くは "+B("haben")+"。この動詞は "+B(o2.aux)+"(= "+(o2.aux==="ist"?"sein":"haben")+")を使います。");
  return{k:k,cls:"v",title:w.lo,sub:"過去分詞 · "+o2.inf,lines:L,links:[["時制の作り方","tense:tense|perf"]]}}
 if(!isFv&&!fin.some(function(x){return x.tn!=="pp"}))return null;
 var m=fin.filter(function(x){return x.tn==="kii"}).concat(fin)[0];if(!m)return null;
 var subj=S&&S.subj,pk=null,sname="";
 if(subj){if(subj.pron){var pl=PRON[W[subj.k].lo].filter(function(x){return x[0]==="nom"});pk=pl.length?pl[0][1]:null;sname=W[subj.k].t;if(pl.length>1){var pm=["1sg","2sg","3sg","1pl","2pl","3pl"];pk=null;var allp=hs.filter(function(x){return x.tn!=="pp"}).map(function(x){return x.pi[0]});for(var z=0;z<pl.length;z++){if(allp.indexOf(pm.indexOf(pl[z][1]))>=0){pk=pl[z][1];break}}}}
  else{var g=null;var cand=subj.f.filter(function(x){return x[1]==="nom"});if(cand.length)g=cand[0][0];if(cand.length>1)g=null;if(g==="pl")pk="3pl";else if(g)pk="3sg";sname=W[subj.k].t+" "+W[subj.n].t}}
 var pers=m.pi.length?m.pi[0]:-1;var pmap=["1sg","2sg","3sg","1pl","2pl","3pl"];
 var all=fin.filter(function(x){return x.tn===m.tn&&x.o===m.o}).map(function(x){return x.pi[0]});all=uniq(all);
 var desc=all.map(function(i){return["ich","du","er/sie/es","wir","ihr","sie/Sie"][i]}).join(" または ");
 L.push("形: "+B(w.lo)+" は "+B(m.o.inf)+" の"+tnames[m.tn]+"。"+(m.tn==="kii"?"(丁寧な依頼・仮定。würde + 不定詞 もよく使う)":"")+"この形は "+desc+" に対応。");
 var picked=null;
 if(subj&&pk){var want=pmap.indexOf(pk);if(all.indexOf(want)>=0)picked=want;else if(pk==="3sg"&&all.indexOf(2)>=0)picked=2;}
 if(subj&&pk&&picked!=null){L.push("主語 "+B(sname)+" は "+PNAME[pk]+" 扱いなので、動詞はこの形になります。")}
 else if(subj&&pk&&all.indexOf(5)>=0&&all.indexOf(3)>=0){var und=false;for(var j=subj.k+1;j<k;j++)if(W[j].lo==="und")und=true;if(und)L.push("主語が und で結ばれて複数なので "+B("sie")+" の形(-en)。");}
 if(m.tn==="pres"&&!m.o.irr){L.push("規則: 現在形の語尾は ich -e / du -st / er,sie,es -t / wir -en / ihr -t / sie,Sie -en。"+(m.o.chg?" この動詞は "+B("幹母音が変わる動詞")+"で、du と er/sie/es の形だけ母音が変わります(例 fahren → fährst, fährt / geben → gibst, gibt)。":""))}
 if(m.tn==="pres"&&m.o.irr)L.push(B(m.o.inf)+" は不規則動詞。活用は表で丸ごと覚えるのが近道です。");
 if(m.tn==="pret"&&!m.o.irr)L.push("過去形は 弱変化: 幹 + te(wirkte)/ 強変化: 幹母音が変わる(gehen → ging)。語尾: ich - / du -st / er,sie,es - / wir -(e)n / ihr -t / sie -(e)n。");
 if(m.o.sep&&m.tn==="pres"&&isFv&&!S.sub)L.push("分離動詞: 前つづり "+B(m.o.sep)+" は文の最後に置かれます(例: "+w.lo+" ... "+m.o.sep+")。");
 if(isFv){var idx=S.ks.indexOf(k)+1;L.push(S.sub?"副文(dass, weil, wenn など)では定動詞は文末に来ます。":idx===2?"語順: 平叙文では定動詞は2番目 ✓。":idx===1?"語順: 文頭の動詞は疑問文・命令文などの形。":"語順: 定動詞は文の2番目が基本(この文では前に複数の要素が1つの塊として並んでいます)。")}
 links.push(["動詞活用の表","verb:verb|"+(picked!=null?PERS[picked]:(all.length?PERS[all[0]]:"all"))]);
 if(m.tn!=="pres")links.push(["時制の作り方","tense:tense|"+(m.tn==="pret"?"pret":"kii")]);
 return{k:k,cls:"v",title:w.lo,sub:m.o.inf+" · "+tnames[m.tn]+(picked!=null?" · "+PERS[picked]:""),lines:L,links:links}}
function expAdj(W,j,it){var w=W[j],lo=w.lo;if(w.cap||DEF_F[lo]||PRON[lo]||PC[lo]||vhits(lo)&&!ADJS[lo.replace(/(e|en|em|er|es)$/,"")])return null;
 var m=/^(.+?)(e|en|em|er|es)$/.exec(lo);if(!m||!ADJS[m[1]])return null;var base=m[1],en=m[2];
 var det=it.det,tab=det.ty==="def"?"weak":"mixed";var tn={weak:"定冠詞の後(弱変化)",mixed:"ein / kein / 所有冠詞の後(混合変化)"}[tab];
 var cand=it.f;var role=it.role,g=null;if(role){var cc=cand.filter(function(x){return x[1]===role});if(cc.length===1)g=cc[0][0]}
 var L=["形: "+B(lo)+" = 形容詞 "+B(base)+" + 語尾 "+B("-"+en)+"。"];
 L.push("冠詞は "+B(W[it.k].lo)+" なので "+tn+" の表を使う。"+(tab==="weak"?"冠詞が格と性をはっきり示す分、形容詞の語尾は -e か -en だけ。":"ein / kein などは男性1格・中性1格/4格で語尾が無いため、そこだけ形容詞が er / es を付けて性を示す。"));
 var links=[];
 if(g&&role){var exp=ADJ[tab][role][g];L.push("この名詞句は "+B(lab(g,role))+" → 表の語尾は "+B("-"+exp)+(exp===en?" ✓ 一致。":" (ここでは "+en+" と書かれているので、判定が違う可能性があります)。"));links.push(["形容詞語尾の表","adj:adj|"+tab+"|"+g+"|"+role])}
 else{var ends=uniq(cand.map(function(x){return ADJ[tab][x[1]][x[0]]}));L.push("格が決めきれないため、候補ごとの語尾: "+cand.map(function(x){return lab(x[0],x[1])+" → -"+ADJ[tab][x[1]][x[0]]}).join(" / ")+"。");links.push(["形容詞語尾の表","adj:adj|"+tab+"|all"])}
 return{k:j,cls:role||"n",title:lo,sub:"形容詞の語尾 -"+en,lines:L,links:links}}
function expNoun(W,k,ni,it){var w=W[k],L=[],links=[];var e=ni.e,pl=ni.pl&&!ni.g.length;
 if(!ni.g.length&&!ni.plonly)return null;
 if(ni.plonly){L.push(B(w.t)+" は "+B(cl(e.w))+" の複数形(複数は常に "+B("die")+")。");return{k:k,cls:"n",title:w.t,sub:"名詞 · 複数形",lines:L,links:[["冠詞の表","art:art|pl|nom"]]}}
 var g=ni.g[0];var art={m:"der",f:"die",n:"das"}[g];
 if(ni.g.length===1){L.push(B(cl(e.w))+" は "+B(art+" "+cl(e.w))+"("+GN[g]+"名詞)。"+(ni.infl?" ここでは語尾が付いた形です。":""));
  var sh=sufHint(cl(e.w),g);if(sh)L.push(sh);else L.push("この語は語尾から性を当てられない語です。名詞は冠詞(der/die/das)と一緒に覚えるのが確実です。");
  if(e.fm&&/^die\s/.test(e.fm))L.push("複数形: "+B(e.fm)+"。");else if(e.fm)L.push("メモ: "+esc(e.fm));
  L.push("格変化(定冠詞): "+CO.map(function(c){return DEFT[g][c]}).join(" / ")+"(1格 / 4格 / 3格 / 2格)。")}
 links.push(["名詞の性のヒント","gender:gender|"+art]);links.push(["冠詞の表","art:art|"+g+"|nom"]);
 return{k:k,cls:"n",title:w.t,sub:"名詞 · "+GN[g]+"("+art+")",lines:L,links:links}}

/* ---------- rendering ---------- */
function panelHTML(r){var h='<div class="gp gp-'+r.cls+'"><div class="gph"><span class="gpw">'+esc(r.title)+'</span><span class="gpt">'+esc(r.sub)+'</span><button class="gpx" data-a="gx" aria-label="close">×</button></div><ul class="gpl">';
 r.lines.forEach(function(l){h+="<li>"+l+"</li>"});h+='</ul><div class="gpb">';
 r.links.forEach(function(l){h+='<button class="btn g gpk" data-a="gtab" data-v="'+esc(l[1])+'">'+esc(l[0])+' →</button>'});
 return h+'</div><div class="gpn">ルールによる推定です。例外・倒置・特殊な用法では外れることがあります。AI が書いた説明で、ドイツ語の先生や母語話者の確認は受けていません。</div></div>'}
function gx(s,e,id){var R=analyze(s),parts=String(s).split(/([A-Za-zÄÖÜäöüßéÉ]+)/),k=0,sel=U.gsel?String(U.gsel).split("|"):null,open=sel&&sel[0]===id?+sel[1]:-1,h="",panel="";
 for(var i=0;i<parts.length;i++){if(i%2===0){h+=esc(parts[i]);continue}
  var inner=hl(parts[i],e),r=R[k];
  if(r){var on=k===open;h+='<span class="gw g-'+r.cls+(on?" on":"")+'" data-a="gw" data-v="'+id+"|"+k+'">'+inner+"</span>";if(on)panel=panelHTML(r)}else h+=inner;k++}
 return h+panel}
window.GX=gx;window.GANALYZE=analyze;
A.gw=function(v){U.gsel=U.gsel===v?null:v};
A.gx=function(){U.gsel=null};
A.gtab=function(v){var i=String(v).indexOf(":"),tab=v.slice(0,i),key=v.slice(i+1);U.gret={dm:U.dm,dopen:U.dopen,db:U.db,y:window.scrollY||0};U.dm="gram";U.dopen=null;U.gt=key;U.gtb=tab;U.gsel=null;
 setTimeout(function(){var el=document.getElementById("gt-"+tab);if(el)el.scrollIntoView({block:"start"})},80)};
A.gback=function(){var g=U.gret;U.gret=null;if(g){U.dm=g.dm;U.dopen=g.dopen;U.db=g.db;setTimeout(function(){window.scrollTo(0,g.y)},80)}else{U.dm="list"}};

/* ---------- reference tables ---------- */
function on(keys){var t=U.gt;if(!t||t==="all")return false;return(" "+keys+" ").indexOf(" "+t+" ")>=0}
function td(keys,txt,cls){return'<td class="'+(cls||"")+(on(keys)?" gon":"")+'">'+esc(txt)+"</td>"}
function tabHead(id,t,sub){var o=U.gtb===id&&U.gt&&U.gt!=="all"?" gtop":"";return'<div class="card gcard'+o+'" id="gt-'+id+'"><div class="gct">'+esc(t)+"</div>"+(sub?'<p class="mu" style="margin:4px 0 10px">'+sub+"</p>":"")}
function caseTable(id,T,pref,cols,heads,notes){var h='<div class="gscroll"><table class="gt"><thead><tr><th></th>'+heads.map(function(x,i){return"<th class='gh-"+cols[i]+"'>"+x+"</th>"}).join("")+"</tr></thead><tbody>";
 CO.forEach(function(c){h+='<tr><th class="gc gc-'+c+'">'+CN[c]+'<small>'+c.replace(/^./,function(x){return x.toUpperCase()})+"</small></th>"+cols.map(function(g){return td(pref+"|"+g+"|"+c+" "+pref+"|*|"+c+" "+pref+"|"+g+"|*",T[g][c],"gc-"+c)}).join("")+"</tr>"});
 return h+"</tbody></table></div>"+(notes?'<p class="gnote">'+notes+"</p>":"")}
function pronTable(){var R=[["1sg","1人称単数","ich","mich","mir"],["2sg","2人称単数","du","dich","dir"],["3sg","3人称単数 男","er","ihn","ihm"],["3sg","3人称単数 女","sie","sie","ihr"],["3sg","3人称単数 中","es","es","ihm"],["1pl","1人称複数","wir","uns","uns"],["2pl","2人称複数","ihr","euch","euch"],["3pl","3人称複数・敬称","sie / Sie","sie / Sie","ihnen / Ihnen"]];
 var h='<div class="gscroll"><table class="gt"><thead><tr><th></th><th class="gh-nom">1格</th><th class="gh-akk">4格</th><th class="gh-dat">3格</th></tr></thead><tbody>';
 R.forEach(function(r){h+="<tr><th>"+r[1]+"</th>"+["nom","akk","dat"].map(function(c,i){return td("pron|"+r[0]+"|"+c+" pron|*|"+c,r[2+i],"gc-"+c)}).join("")+"</tr>"});
 return h+"</tbody></table></div>"}
function verbTable(){var P=[["ich",0],["du",1],["er / sie / es",2],["wir",3],["ihr",4],["sie / Sie",5]];
 var R=[["reg","規則(lernen)",["lerne","lernst","lernt","lernen","lernt","lernen"]],["t","語幹が t/d で終わる(arbeiten)",["arbeite","arbeitest","arbeitet","arbeiten","arbeitet","arbeiten"]],["e","幹母音 e→i/ie(geben, lesen)",["gebe","gibst","gibt","geben","gebt","geben"]],["a","幹母音 a→ä(fahren)",["fahre","fährst","fährt","fahren","fahrt","fahren"]],["sein","sein",["bin","bist","ist","sind","seid","sind"]],["haben","haben",["habe","hast","hat","haben","habt","haben"]],["werden","werden",["werde","wirst","wird","werden","werdet","werden"]],["wissen","wissen",["weiß","weißt","weiß","wissen","wisst","wissen"]],["können","können(話法)",["kann","kannst","kann","können","könnt","können"]],["müssen","müssen(話法)",["muss","musst","muss","müssen","müsst","müssen"]],["wollen","wollen(話法)",["will","willst","will","wollen","wollt","wollen"]]];
 var h='<div class="gscroll"><table class="gt gt-v"><thead><tr><th></th>'+P.map(function(p){return"<th>"+p[0]+"</th>"}).join("")+"</tr></thead><tbody>";
 R.forEach(function(r){h+="<tr><th>"+r[1]+"</th>"+r[2].map(function(f,i){return td("verb|"+PERS[i]+" verb|"+r[0]+"|"+PERS[i],f,"")}).join("")+"</tr>"});return h+"</tbody></table></div>"}
function caseChips(){var C=[["Der Mann","nom","誰が","1格"],["gibt","v","動詞 2番目",""],["dem Kind","dat","誰に","3格"],["den Ball","akk","何を","4格"]];
 return'<div class="gchips">'+C.map(function(c){return'<div class="gchip gcc-'+c[1]+'"><b>'+c[0]+"</b><small>"+c[2]+(c[3]?" · "+c[3]:"")+"</small></div>"}).join("")+'</div><p class="gnote" style="margin:0 0 12px">Der Mann gibt dem Kind den Ball.(男の人が・子どもに・ボールを・あげる)</p>'}
function caseCards(){var C={nom:["主語(する人・もの)","Der Hund schläft.","sein / werden / bleiben のあとの名詞"],akk:["動詞の直接目的語","Ich sehe den Hund.","für, durch, gegen, ohne, um のあと"],dat:["「〜に」を表す間接目的語","Ich gebe dem Hund Wasser.","mit, bei, nach, von, zu, aus のあと"],gen:["「〜の」(所有・所属)","Das Futter des Hundes.","wegen, während, trotz のあと"]};
 var h='<div class="gcases">';CO.forEach(function(c){h+='<div class="gcc gcc-'+c+(on("case|"+c)?" gon":"")+'"><div class="gcn">'+CN[c]+'<small>'+CL[c].split(" ")[1]+'</small></div><div class="gcq">'+CQ[c]+'</div><div>'+C[c][0]+'</div><div class="gex">'+C[c][1]+'</div><div class="mu" style="font-size:12px">'+C[c][2]+"</div></div>"});return h+"</div>"}
function preps(){var rows=[["akk","4格を取る","durch den Park(公園を通って) · für meinen Vater(父のために) · gegen die Wand(壁に対して) · ohne dich(君なしで) · um die Ecke(角を曲がって)"],["dat","3格を取る","aus dem Haus(家から) · bei meiner Mutter(母のところで) · mit dem Bus(バスで) · nach dem Essen(食後に) · seit einem Jahr(1年前から) · von der Arbeit(仕事から) · zu dem Arzt = zum Arzt(医者のところへ)"],["wech","3格(どこで) / 4格(どこへ)","Das Bild hängt an der Wand.(3格・壁に掛かっている) / Ich hänge das Bild an die Wand.(4格・壁に掛ける)\nSie wohnt in der Stadt.(3格) / Sie fährt in die Stadt.(4格)"],["gen","2格を取る","wegen des Regens(雨のせいで) · während der Ferien(休暇中) · trotz des Wetters(天気にもかかわらず) · statt des Buches(本の代わりに)"]];
 var h="";rows.forEach(function(r){var ls=PREP[r[0]].join(", ");h+='<div class="gpr gpr-'+(r[0]==="wech"?"wech":r[0])+(on("prep|"+r[0])?" gon":"")+'"><div class="gprh">'+r[1]+'</div><div class="gprl">'+ls+'</div><div class="gprx">'+esc(r[2]).replace(/\n/g,"<br>")+"</div></div>"});
 return h+'<p class="gnote">短縮形: im = in dem / am = an dem / zum = zu dem / zur = zu der / vom = von dem / beim = bei dem / ins = in das / ans = an das。</p>'}
function genderTable(){var R=[["die","-ung -heit -keit -schaft -tion -tät -ur -ik -ie -ei -in","die Zeitung, die Freiheit, die Möglichkeit, die Gesellschaft, die Information, die Universität, die Kultur, die Musik, die Familie, die Bäckerei, die Lehrerin"],["der","-er(人・道具) -ling -ismus -ist -or、曜日・月・季節・天気","der Lehrer, der Frühling, der Tourismus, der Tourist, der Motor, der Montag, der Sommer, der Regen"],["das","-chen -lein -ment -tum -um、Ge-、動詞の名詞化、金属・色","das Mädchen, das Dokument, das Eigentum, das Zentrum, das Gebäude, das Essen, das Gold, das Blau"]];
 var h='<div class="gscroll"><table class="gt gt-g"><thead><tr><th>冠詞</th><th>目印</th><th>例</th></tr></thead><tbody>';R.forEach(function(r){h+='<tr class="'+(on("gender|"+r[0])?"gon":"")+'"><th class="gg-'+r[0]+'">'+r[0]+"</th><td>"+r[1]+"</td><td>"+r[2]+"</td></tr>"});return h+"</tbody></table></div>"+'<p class="gnote">これは傾向で、例外があります(der Mann ではなく die Frau のように、意味から決まる語も多い)。確実なのは、名詞を冠詞付きで覚えることです。</p>'}
function tenseTable(){var R=[["pres","現在形 Präsens","Er lernt Deutsch.","動詞を主語に合わせて活用(2番目)"],["pret","過去形 Präteritum","Er lernte Deutsch.","物語・書き言葉に多い。sein, haben, 話法動詞は会話でも使う"],["perf","完了形 Perfekt","Er hat Deutsch gelernt. / Er ist nach Essen gefahren.","haben または sein(現在形・2番目)+ 過去分詞(文末)。移動・状態変化・sein・bleiben は sein"],["fut","未来 Futur I","Er wird Deutsch lernen.","werden(2番目)+ 不定詞(文末)。予定は現在形 + 時間語でも言う"],["kii","接続法II","Ich würde gern kommen. / Ich hätte Zeit. / Es wäre schön.","würde + 不定詞、または hätte / wäre / könnte など。丁寧・仮定"],["pass","受動 Vorgangspassiv","Das Haus wird gebaut.","werden + 過去分詞(文末)"],["inf","話法動詞 + 不定詞","Er will Deutsch lernen.","話法動詞(2番目)+ 不定詞(文末)"]];
 var h='<div class="gscroll"><table class="gt gt-g"><thead><tr><th>時制・形</th><th>例</th><th>作り方</th></tr></thead><tbody>';R.forEach(function(r){h+='<tr class="'+(on("tense|"+r[0])?"gon":"")+'"><th>'+r[1]+"</th><td>"+r[2]+"</td><td>"+r[3]+"</td></tr>"});return h+"</tbody></table></div>"}
function orderCard(){return'<div class="gord"><div><b>平叙文</b>: 定動詞は2番目。<br><span class="gex">Der Mann liest heute ein Buch.</span><br><span class="gex">Heute liest der Mann ein Buch.</span><br><small class="mu">先頭に何が来ても、動詞は2番目。主語は動詞のあとに回る。</small></div><div><b>疑問文</b>: 動詞が先頭 / 疑問詞のあとに動詞。<br><span class="gex">Liest der Mann ein Buch?</span><br><span class="gex">Was liest der Mann?</span></div><div><b>副文</b>(dass, weil, wenn...): 動詞は最後。<br><span class="gex">Ich weiß, dass der Mann ein Buch liest.</span></div><div><b>枠構造</b>: 助動詞は2番目、過去分詞・不定詞は最後。<br><span class="gex">Der Mann hat ein Buch gelesen.</span><br><span class="gex">Der Mann will ein Buch lesen.</span></div></div>'}
function resHTML(){var L=[["ドイツ語",[["DW Nicos Weg","A1〜B1の動画コース。無料、修了証あり","https://learngerman.dw.com/"],["Goethe-Institut 無料練習","A1〜C2の練習問題・ゲーム","https://www.goethe.de/ins/jp/ja/spr/ueb.html"],["Deutsch im Blick(テキサス大)","オープンアクセスの教科書","https://coerll.utexas.edu/dib/"],["Internet Handbook of German Grammar","形容詞語尾などの練習","https://german.lsa.umich.edu/"],["Wiktionary(ドイツ語)","格変化表・活用表。CC BY-SA(引用時は出典表示と同条件の公開が必要)","https://de.wiktionary.org/"]]],["英語",[["British Council LearnEnglish","A1〜C1の文法解説・語彙・テスト。無料","https://learnenglish.britishcouncil.org/"],["Oxford 3000 / 5000","CEFR別の基本語リスト(リンクのみ、コピーは不可)","https://www.oxfordlearnersdictionaries.com/wordlists/"],["BBC Learning English","ニュース・会話・発音","https://www.bbc.co.uk/learningenglish"]]],["例文データ",[["Tatoeba","多言語の例文。CC BY(出典表示が条件)。誤りが混ざる","https://tatoeba.org/"]]]];
 var h='<div class="card"><div class="gct">さらに学べる無料教材</div><p class="mu" style="margin:4px 0 10px">リンク先は外部サイトです。内容・ライセンスは各サイトの最新の記載を確認してください。このサイトには、これらの本文は取り込んでいません。</p>';
 L.forEach(function(g){h+='<div class="ey" style="margin:10px 0 4px">'+g[0]+"</div><ul class=\"gres\">";g[1].forEach(function(x){h+='<li><a href="'+x[2]+'" target="_blank" rel="noopener">'+esc(x[0])+"</a> <span class=\"mu\">"+esc(x[1])+"</span></li>"});h+="</ul>"});return h+"</div>"}
if(P.src){var __s28=P.src;P.src=function(){return __s28()+resHTML()}}
window.GRAMHTML=function(){var h='<div class="row" style="margin-top:12px">'+(U.gret?'<button class="btn g" data-a="gback">← 例文にもどる</button>':"")+'<span class="mu">'+(U.gt&&U.gt!=="all"?"光っているセルが、さきほどの例文の形です。":"ドイツ語の文法一覧表です。例文の青・赤・緑・紫の下線の語をタップすると、ここにつながります。")+"</span></div>";
 h+='<div class="glegend"><span class="gl gl-nom">1格 誰が</span><span class="gl gl-akk">4格 誰を</span><span class="gl gl-dat">3格 誰に</span><span class="gl gl-gen">2格 誰の</span><span class="gl gl-v">動詞</span></div>';
 h+=tabHead("case","格の見分け方","4つの格は「質問」で見分けます。")+caseChips()+caseCards()+"</div>";
 h+=tabHead("art","定冠詞 der / die / das の格変化","名詞の性(男・女・中・複数)と文中の役割(格)で形が決まります。")+caseTable("art",DEFT,"art",["m","f","n","pl"],["男 der","女 die","中 das","複数 die"],"der は 男性1格・女性3格・女性2格・複数2格 の4通りに使われます。形だけでは決まらず、名詞の性と役割で判断します。")+"</div>";
 h+=tabHead("ein","不定冠詞 ein と kein・mein などの格変化","kein- と mein-, dein-, sein-, ihr-, unser-, euer- も同じ語尾です。複数は kein- 系だけ(ein には複数形がありません)。")+caseTable("ein",EINT,"ein",["m","f","n","pl"],["男 ein","女 eine","中 ein","複数(kein-)"],"男性1格と中性1格・4格は ein(語尾なし)。ここだけ der 系と形が違います(der / das ↔ ein)。")+"</div>";
 h+=tabHead("adj","形容詞の語尾","冠詞の種類で3つの表があります。冠詞が性と格を示しきれないところだけ、形容詞が代わりに示します。")+
  ["weak","mixed","strong"].map(function(t){var T={weak:["定冠詞のあと(der gute Mann)","弱変化"],mixed:["ein / kein / 所有冠詞のあと(ein guter Mann)","混合変化"],strong:["冠詞なし(guter Wein)","強変化"]}[t];var A2={};CO.forEach(function(c){A2[c]={};["m","f","n","pl"].forEach(function(g){A2[c][g]="-"+ADJ[t][c][g]})});var o2={};["m","f","n","pl"].forEach(function(g){o2[g]={};CO.forEach(function(c){o2[g][c]=A2[c][g]})});return'<div class="ey" style="margin:12px 0 4px">'+T[0]+" · "+T[1]+"</div>"+caseTable("adj"+t,o2,"adj|"+t,["m","f","n","pl"],["男","女","中","複数"],"")}).join("")+"</div>";
 h+=tabHead("pron","人称代名詞","")+pronTable()+"</div>";
 h+=tabHead("verb","現在形の活用","語尾は ich -e / du -st / er -t / wir -en / ihr -t / sie -en。幹母音が変わる動詞は du と er だけ変わります。")+verbTable()+"</div>";
 h+=tabHead("tense","時制の作り方","")+tenseTable()+"</div>";
 h+=tabHead("prep","前置詞と格","前置詞のあとの格は、前置詞が決めます。")+preps()+"</div>";
 h+=tabHead("order","語順","")+orderCard()+"</div>";
 h+=tabHead("gender","名詞の性のヒント","")+genderTable()+"</div>";
 h+=resHTML();
 h+='<p class="mu" style="margin-top:14px">表と説明はこのサイト用に書いた原文(AI作成)で、教科書や他サイトの本文は使っていません。母語話者・教員の確認は受けていません。</p>';return h};

/* surface form -> frequency rank (used to index words that occur in outside videos) */
var WB=null;
function wbuild(){if(WB)return;WB={};DE4K.forEach(function(e){if(e.p==="verb"||e.p==="noun"||e.p==="adj")return;cl(e.w).split(/[,\/]\s*/).forEach(function(x){x=x.toLowerCase().trim();if(x&&!WB[x])WB[x]=e.r})})}
window.DEFIND=function(t){build();wbuild();var lo=String(t).toLowerCase();if(WB[lo])return WB[lo];
 var h=vhits(lo);if(h){for(var i=0;i<h.length;i++){var e=h[i].o.e||INFS[h[i].o.inf];if(e)return e.r}}
 var ni=nounInfo(lo);if(ni&&ni.e)return ni.e.r;
 if(ADJS[lo])return ADJS[lo].r;var m=/^(.+?)(e|en|em|er|es)$/.exec(lo);if(m&&ADJS[m[1]])return ADJS[m[1]].r;
 m=/^(.+?)(er|ere|eren|erem|erer|eres|st|ste|sten|stem|ster|stes)$/.exec(lo);if(m&&ADJS[m[1]])return ADJS[m[1]].r;return 0};
})();
