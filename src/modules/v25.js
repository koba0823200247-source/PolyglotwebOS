/* v25: German Core 4000. Replaces the 994-word German Core page with the full frequency list (4,034 words).
   Facts taken from A Frequency Dictionary of German (Jones & Tschirner, 2006): headword, part of speech, gender, rank.
   Japanese glosses, forms, categories and example sentences are written for this site (AI), not reviewed by a native speaker. */
(function(){
var BS=250,NB=Math.ceil(DE4K.length/BS);
var CATS={fn:["Function word","🔗","#EEF0F4"],ac:["Action","🏃","#FDEBE6"],ab:["Idea","💭","#EDE9FE"],tm:["Time","⏱️","#FEF3C7"],nu:["Number, amount","🔢","#E0F2FE"],co:["Speech, thought","💬","#E4F6EF"],pe:["People","🧑","#FDE7F0"],so:["Society","🏛️","#E8EEF9"],tr:["Travel, traffic","🚆","#E0F2FE"],em:["Feeling, quality","💛","#FFF1D6"],ec:["Work, money","💼","#E7F4E4"],he:["Body, health","🫀","#FDE2E2"],sc:["School, learning","🎓","#EDE9FE"],ho:["Home","🏠","#FDEBE6"],le:["Leisure, sport","🎮","#E4F6EF"],la:["Law","⚖️","#EEF0F4"],na:["Nature","🌿","#E4F6EF"],fd:["Food, drink","🍽️","#FFF1D6"],cu:["Culture, art","🎨","#FDE7F0"],po:["Politics","🗳️","#E8EEF9"],te:["Science, tech","🔬","#E0F2FE"],md:["Media","📰","#F1EEE6"],pl:["Place","📍","#E7F4E4"],ql:["Quality","✨","#FFF1D6"]};
var ART={der:["#DCEBFF","#1D4F91"],die:["#FDE0EC","#A61E55"],das:["#DDF5EA","#146C43"],"der/die":["#EFE4FA","#5B2E91"]};
var FNPOS=["art","prep","conj","pron","part","num","interj"];
var POSL={noun:"Noun",verb:"Verb",adj:"Adjective",adv:"Adverb",prep:"Preposition",conj:"Conjunction",pron:"Pronoun",art:"Article",part:"Particle",num:"Number",interj:"Interjection"};
var DM={};
function cl(w){return String(w).replace(/\s*\(.*?\)/g,"").trim()}
function disp(e){return(e.a?e.a+" ":"")+(e.sich?"sich ":"")+e.w}
function say1(e){return(e.a&&e.a!=="der/die"?e.a+" ":e.a?"der ":"")+(e.sich?"sich ":"")+cl(e.w)}
DE4K.forEach(function(e){DM[e.r]=e;e.ex=e.ex||[];e.alt=e.alt||[]});
DEF=DE4K.map(function(e){return[e.r,disp(e),e.p,e.ja]});
function cat(e){return CATS[e.cat]||CATS.fn}
function emo(e){return e.em||cat(e)[1]}
function tile(e,big){return'<span class="dtile'+(big?" big":"")+'" style="background:'+cat(e)[2]+'">'+emo(e)+'</span>'}
function arChip(e){return e.a?'<i class="dar" style="background:'+ART[e.a][0]+';color:'+ART[e.a][1]+'">'+esc(e.a)+'</i>':""}
function wordHTML(e){return arChip(e)+(e.sich?'<span class="dsi">sich</span> ':"")+'<span class="dwv">'+esc(e.w)+'</span>'}
function stat(e){var x=S.dec[e.r];return!x?0:x.b>=3?2:1}
function stDot(e){var s=stat(e);return'<i class="dsd s'+s+'" title="'+["New","Learning","Known"][s]+'"></i>'}
/* highlight the headword inside an example */
function hkeys(e){var b=cl(e.w).toLowerCase(),ks=[],ex={};if(/^[–-]/.test(b))ks.push({s:b.slice(1),c:1});else if(e.p==="verb"&&b.length>=5)ks.push({s:b.replace(/e?n$/,""),p:1,m:4});else if(b.length>=3&&e.p!=="verb"&&FNPOS.indexOf(e.p)<0)ks.push({s:b,p:1,m:5});else ks.push({s:b,p:0});
 e.alt.forEach(function(a){ks.push({s:cl(a).toLowerCase(),p:0})});
 if(e.p==="verb"&&e.fm){var f0=String(e.fm).split(" · ")[0].split(" ")[0].toLowerCase().replace(/(e?t|st)$/,"");if(f0.length>=3)ks.push({s:f0,p:1,m:3})}
 String(e.fm||"").split(/[\s·\/,]+/).forEach(function(t){t=t.toLowerCase();if(t.length>=3&&!/[()]/.test(t)&&["die","der","das","hat","ist","nur","singular","plural"].indexOf(t)<0&&!ex[t]){ex[t]=1;ks.push({s:t,p:0})}});return ks}
function hl(s,e){var ks=hkeys(e);return String(s).split(/([A-Za-zÄÖÜäöüß]+)/).map(function(t,i){if(i%2===0)return esc(t);var l=t.toLowerCase();for(var k=0;k<ks.length;k++){var K=ks[k];if(l===K.s||(K.p&&l.indexOf(K.s)===0&&(!K.m||l.length<=K.s.length+K.m))||(K.c&&l.indexOf(K.s)>=0))return'<mark class="dh">'+esc(t)+'</mark>'}return esc(t)}).join("")}
function rel(e){var b=cl(e.w).toLowerCase(),k=(e.p==="verb"&&b.length>=6)?b.replace(/e?n$/,""):b;if(k.length<4)return[];var out=[];for(var i=0;i<DE4K.length&&out.length<10;i++){var o=DE4K[i];if(o.r===e.r)continue;var ob=cl(o.w).toLowerCase(),ok=(o.p==="verb"&&ob.length>=6)?ob.replace(/e?n$/,""):ob;if(ok.length>=4&&(ob.indexOf(k)>=0||b.indexOf(ok)>=0))out.push(o)}return out}
/* filters */
function posOk(e){var f=U.dp||"all";if(f==="all")return true;if(f==="noun")return e.p==="noun";if(f==="der"||f==="die"||f==="das")return e.a===f;if(f==="fn")return FNPOS.indexOf(e.p)>=0;return e.p===f}
function stOk(e){var f=U.ds||"all";if(f==="all")return true;var s=stat(e);return f==="new"?s===0:f==="learn"?s===1:s===2}
function bandOk(e){return U.db==null||U.db<0||Math.floor((e.r-1)/BS)===U.db}
function catOk(e){return!U.dk||e.cat===U.dk}
function qOk(e){var q=(U.dq||"").trim().toLowerCase();if(!q)return true;if(/^\d+$/.test(q))return String(e.r)===q;return(disp(e)+" "+e.alt.join(" ")+" "+e.ja+" "+e.en).toLowerCase().indexOf(q)>=0}
function filt(e){return posOk(e)&&catOk(e)&&stOk(e)&&bandOk(e)&&qOk(e)}
dueList=function(){var t=td();return DEF.filter(function(w){var x=S.dec[w[0]];return x&&x.d<=t}).sort(function(a,b){return S.dec[a[0]].d<S.dec[b[0]].d?-1:a[0]-b[0]})};
dQueue=function(){if(U.dm==="rev")return dueList();var un=DEF.filter(function(w){var e=DM[w[0]];return!S.dec[w[0]]&&posOk(e)&&catOk(e)&&(U.db===-1||bandOk(e))});if(U.db===-1){var dc=S.dcount[td()]||{n:0};return un.slice(0,Math.max(0,10-dc.n))}return un};
bandPool=function(){return U.db<0?DEF.filter(function(w){return S.dec[w[0]]}):DEF.filter(function(w){return Math.floor((w[0]-1)/BS)===U.db})};
src1=function(){return'<p class="mu" style="margin-top:20px">Word list, parts of speech, gender and frequency ranks: <i>A Frequency Dictionary of German</i> (Jones &amp; Tschirner, Routledge, 2006). Japanese meanings, forms, topics and all example sentences were written for this site with AI. They are not copied from the book and have not been reviewed by a native speaker. Audio is the browser’s German voice.</p>'};
/* word face and detail */
function formsLine(e){if(!e.fm)return"";var lab=e.p==="noun"?"Plural":e.p==="verb"?"Forms":e.p==="adj"?"Comparison":"Forms";return'<div class="dfm"><span class="mu">'+lab+'</span> '+esc(e.fm)+'</div>'}
function exHTML(e,n){var h="";e.ex.slice(0,n||99).forEach(function(x){h+='<div class="dex"><div class="dexb">'+spk(x[0],"de")+'</div><div class="dext"><div class="dexd">'+hl(x[0],e)+'</div>'+(U.dhj?'':'<div class="dexj">'+esc(x[1])+'</div>')+'</div></div>'});return h}
function posLine(e){return'<span class="tag">#'+e.r+'</span><span class="tag">'+esc(POSL[e.p]||e.p)+'</span><span class="tag" style="background:'+cat(e)[2]+'">'+esc(cat(e)[0])+'</span>'+(e.alt.length?'<span class="tag">also: '+esc(e.alt.join(", "))+'</span>':"")}
function relHTML(e){var r=rel(e);if(!r.length)return"";return'<div class="dfam"><div class="ey" style="margin:14px 0 6px">Words that contain it</div>'+r.map(function(o){return'<button class="btn g dchip" data-a="dopen" data-v="'+o.r+'">'+esc(disp(o))+' <span class="mu">'+esc(o.ja.split("、")[0])+'</span></button>'}).join("")+'</div>'}
function detailHTML(e){var st=S.dec[e.r],i=DE4K.indexOf(e);
 var h='<div class="row"><button class="btn g" data-a="dclose">← List</button>'+btn("dnav",-1,"‹ Prev","g",i<=0?"disabled":"")+btn("dnav",1,"Next ›","g",i>=DE4K.length-1?"disabled":"")+'<span class="mu">'+(st?(["","Learning","Known"][stat(e)]+" · box "+st.b):"Not started")+'</span></div>';
 h+='<div class="card dhero">'+tile(e,1)+'<div class="dhm"><div>'+posLine(e)+'</div><div class="dbig">'+wordHTML(e)+' '+spk(say1(e),"de")+'</div>'+formsLine(e)+'<div class="djpb">'+esc(e.ja)+'</div><div class="mu">'+esc(e.en)+'</div></div></div>';
 h+='<div class="row" style="margin-top:14px">'+btn("dmark",e.r+"|a","Again","g")+btn("dmark",e.r+"|k","Know it")+btn("dhj","",U.dhj?"Show Japanese":"Hide Japanese","g")+'</div>';
 h+=audioBar("de")+'<div class="ey" style="margin:6px 0">Example sentences</div>'+exHTML(e)+relHTML(e);
 return h}
function rowHTML(e){return'<div class="dr" data-a="dopen" data-v="'+e.r+'">'+tile(e)+'<span class="dnm"><span class="dn">#'+e.r+'</span> '+wordHTML(e)+'</span><span class="djp">'+esc(e.ja)+'</span>'+stDot(e)+spk(say1(e),"de")+'</div>'}
var PG=40;
function listHTML(){var L=DE4K.filter(filt),n=L.length,pg=Math.min(U.dpg||0,Math.max(0,Math.ceil(n/PG)-1)),h='<div class="mu" style="margin:6px 0">'+n+' word'+(n===1?"":"s")+(n>PG?" · page "+(pg+1)+" / "+Math.ceil(n/PG):"")+'</div>';
 if(!n)return h+'<div class="card">No words match. Clear a filter or change the search.</div>';
 h+='<div class="dl">'+L.slice(pg*PG,pg*PG+PG).map(rowHTML).join("")+'</div>';
 if(n>PG)h+='<div class="row" style="margin-top:14px">'+btn("dpg",-1,"‹ Prev","g",pg<=0?"disabled":"")+btn("dpg",1,"Next ›","g",pg>=Math.ceil(n/PG)-1?"disabled":"")+'</div>';
 return h}
function cardHTML(e,left){var h='<div class="card fc dcard" data-a="dflip"><div>'+posLine(e)+'<span class="tag">'+left+' left</span></div>'+tile(e,1)+'<div class="dbig">'+wordHTML(e)+'</div><div>'+spk(say1(e),"de")+'</div>';
 if(U.dflip)h+='<div class="djpb">'+esc(e.ja)+'</div><div class="mu">'+esc(e.en)+'</div>'+formsLine(e)+'<div class="dcx" data-x="1">'+exHTML(e,2)+'</div>';else h+='<div class="mu">Tap to reveal</div>';
 h+='</div><div class="row" style="margin-top:14px">'+(U.dflip?btn("derate","a","Again","g")+btn("derate","k","Know it"):"")+'</div>';return h}
function chips(act,cur,items){return items.map(function(x){return btn(act,x[0],x[1],cur===x[0]?"y":"g")}).join("")}
P.de=function(){if(U.dm==null||U.dm==="")U.dm="list";if(U.db==null)U.db=-2;
 var e0=U.dopen&&DM[U.dopen];if(e0&&U.dm==="list")return detailHTMLwrap(e0);
 var started=Object.keys(S.dec).filter(function(k){return DM[k]}).length,known=DE4K.filter(function(e){return stat(e)===2}).length,due=dueList().length,dc=S.dcount[td()]||{n:0};
 var h='<h1>German Core</h1><p class="sub">The '+DE4K.length+' most frequent German words in rank order. Every word has a Japanese meaning, at least two example sentences and audio. Browse, learn new cards, review on a schedule, or take a quiz.</p>';
 h+='<div class="dstats"><div class="card"><div class="mu">Started</div><div class="big">'+started+' / '+DE4K.length+'</div></div><div class="card"><div class="mu">Known (box 3+)</div><div class="big">'+known+'</div></div><div class="card"><div class="mu">Due now</div><div class="big">'+due+'</div></div></div>';
 h+='<div class="bar" style="margin:4px 0 16px"><i style="width:'+(started/DE4K.length*100)+'%"></i></div>';
 h+='<div class="row">'+btn("dmode","list","Browse",U.dm==="list"?"":"g")+btn("dmode","cards","Learn",U.dm==="cards"?"":"g")+btn("dmode","rev","Review ("+due+")",U.dm==="rev"?"":"g")+btn("dmode","quiz","Quiz",U.dm==="quiz"?"":"g")+'</div>';
 if(U.dm!=="rev"){var bs=[btn("dband",-1,"Today"+(U.dm==="cards"?" "+Math.max(0,10-dc.n):""),U.db===-1?"y":"g"),btn("dband",-2,"All",U.db===-2?"y":"g")];for(var b=0;b<NB;b++){var lo=b*BS+1,hi=Math.min(DE4K.length,b*BS+BS),n=DE4K.filter(function(x){return Math.floor((x.r-1)/BS)===b&&S.dec[x.r]}).length;bs.push(btn("dband",b,lo+"–"+hi+' <span class="mu">'+n+'</span>',U.db===b?"y":"g"))}h+='<div class="row dbands">'+bs.join("")+'</div>'}
 if(U.dm==="list"||U.dm==="cards"){h+='<div class="row dfl">'+chips("dpos",U.dp||"all",[["all","All"],["der","der"],["die","die"],["das","das"],["verb","Verbs"],["adj","Adjectives"],["adv","Adverbs"],["fn","Function words"]])+'</div>';
  if(U.dm==="list"){var used={};DE4K.forEach(function(x){used[x.cat]=1});var cs=Object.keys(CATS).filter(function(k){return used[k]});h+='<div class="row dfl">'+btn("dcat","","All topics",!U.dk?"y":"g")+cs.map(function(k){return btn("dcat",k,CATS[k][1]+" "+CATS[k][0],U.dk===k?"y":"g")}).join("")+'</div>';
   h+='<div class="row dfl">'+chips("dst",U.ds||"all",[["all","Any status"],["new","New"],["learn","Learning"],["known","Known"]])+'<input id="dqi" class="dq" data-u="dq" placeholder="Search word, meaning or rank" value="'+esc(U.dq)+'" autocomplete="off"></div>'}}
 if(U.dm==="list")return h+'<div id="dlist">'+listHTML()+'</div>'+src1();
 if(U.dm==="quiz"){if(U.q&&U.q.mis==="de")return h+quizHTML()+src1();
  h+='<div class="card"><p>Ten questions from '+(U.db<0?"the words you have started":"this band")+'. Wrong answers return in Review. Pick a type:</p><div class="row">'+btn("deq","","Meaning")+btn("delq","","Listening","g")+btn("deaq","","Articles (der/die/das)","g")+btn("desq","","Sentences","g")+'</div><span class="mu">'+esc(U.dmsg)+'</span></div>';return h+src1()}
 var q=dQueue(),w=q[0];
 if(!w)return h+'<div class="card">'+(U.dm==="rev"?"Nothing is due. Come back later or learn new cards.":U.db===-1?"Today’s 10 new words are done. Pick a band or All for more.":"No unseen words with these filters.")+'</div>'+src1();
 h+=audioBar("de")+cardHTML(DM[w[0]],q.length);return h+src1()};
function detailHTMLwrap(e){return'<h1>German Core</h1>'+detailHTML(e)+src1()}
/* actions */
function reset(){U.dflip=false;U.q=null;U.dpg=0;U.dopen=null;U.dmsg=""}
A.dband=function(v){U.db=+v;reset()};
A.dmode=function(v){U.dm=v;reset();if(v==="cards"&&U.db===-2)U.db=-1;if(v==="quiz"&&U.db===-1)U.db=-2};
A.dpos=function(v){U.dp=v;reset()};A.dcat=function(v){U.dk=v;reset()};A.dst=function(v){U.ds=v;reset()};
A.dpg=function(v){U.dpg=(U.dpg||0)+(+v);window.scrollTo(0,0)};
A.dopen=function(v){U.dm="list";U.dopen=+v;window.scrollTo(0,0)};A.dclose=function(){U.dopen=null};
A.dnav=function(v){var i=DE4K.indexOf(DM[U.dopen])+(+v);if(DE4K[i])U.dopen=DE4K[i].r;window.scrollTo(0,0)};
A.dhj=function(){U.dhj=!U.dhj};
A.dmark=function(v){var p=v.split("|"),r=+p[0],k=p[1]==="k",old=S.dec[r],c=S.dcount[td()]||{n:0,r:0},b=old?old.b:0;b=k?Math.min(b+1,5):0;S.dec[r]={b:b,d:td(-[0,1,3,7,14,30][b])};if(old)c.r++;else c.n++;S.dcount[td()]=c;rec({lang:"de",mis:"de",ok:k?1:0,n:1,min:.3})};
function pool(){var p=bandPool();return p.length<4?null:p}
function names(a){return shuf(a)}
A.delq=function(){var p=pool();if(!p){U.dmsg="Start a few words first (Learn tab).";return}U.dmsg="";startQ(shuf(p).slice(0,10).map(function(w){var e=DM[w[0]],others=shuf(DEF.filter(function(x){return x[2]===w[2]&&x[3]!==w[3]})).slice(0,3).map(function(x){return x[3]});if(others.length<3)others=others.concat(shuf(DEF.filter(function(x){return x[3]!==w[3]})).slice(0,3-others.length));return{q:"Listen, then choose the meaning.",o:shuf([w[3]].concat(others)),a:w[3],e:disp(e)+" · "+e.en,l:"de",rk:w[0],say:say1(e),sl:"de"}}),"de","de")};
A.deaq=function(){var p=DE4K.filter(function(e){return(e.a==="der"||e.a==="die"||e.a==="das")&&(U.db<0?S.dec[e.r]:Math.floor((e.r-1)/BS)===U.db)});if(p.length<4){U.dmsg="Start a few nouns first (Learn tab), or pick a band.";return}U.dmsg="";startQ(shuf(p).slice(0,10).map(function(e){return{q:"Which article? ___ "+e.w+"  ("+e.ja+")",o:["der","die","das"],a:e.a,e:disp(e)+(e.fm?" · "+e.fm:"")+" · "+e.en,l:"de",rk:e.r,say:say1(e),sl:"de"}}),"de","de")};
A.desq=function(){var p=(U.db<0?DE4K.filter(function(e){return S.dec[e.r]&&e.ex.length}):DE4K.filter(function(e){return Math.floor((e.r-1)/BS)===U.db&&e.ex.length}));if(p.length<4){U.dmsg="Start a few words first (Learn tab).";return}U.dmsg="";var all=DE4K.filter(function(e){return e.ex.length});startQ(shuf(p).slice(0,10).map(function(e){var x=e.ex[Math.floor(Math.random()*e.ex.length)],o=shuf(all.filter(function(y){return y!==e})).slice(0,3).map(function(y){return y.ex[0][1]});return{q:"Listen. What does the sentence mean?",o:shuf([x[1]].concat(o)),a:x[1],e:x[0]+" · "+disp(e),l:"de",rk:e.r,say:x[0],sl:"de"}}),"de","de")};
document.addEventListener("input",function(ev){var t=ev.target;if(t&&t.dataset&&t.dataset.u==="dq"){U.dpg=0;var el=document.getElementById("dlist");if(el)el.innerHTML=listHTML()}});
if(typeof P!=="undefined"&&P.src){var __src25=P.src;P.src=function(){return __src25()+'<div class="card"><h2>German Core (v25)</h2><p class="mu">Words, parts of speech, gender and frequency ranks come from <i>A Frequency Dictionary of German</i> by Randall L. Jones and Erwin Tschirner (Routledge, 2006). The book’s sample sentences and English equivalents are not reproduced. Japanese meanings, word forms, topics and example sentences were written for this site with AI. A native speaker has not reviewed them. Emoji tiles are decoration, not photographs.</p></div>'}}
window.DE25={DM:DM,hl:hl,rel:rel,disp:disp,say1:say1,CATS:CATS};
})();

/* v25: roadmap title for the German Core item now covers the whole list */
(function(){try{ROAD.de.forEach(function(s){s[2].forEach(function(it){if(it[0]==="de.core")it[1]="German Core: 4034 words by frequency"})})}catch(e){}})();
