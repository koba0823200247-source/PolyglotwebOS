/* v34: simpler menu. The workspace tools move into the language pages. */
(function(){
"use strict";
var TOOLS=[["audio","Listening","Sentences with audio, dictation, shadowing","de en it zh ko"],
["visual","Diagrams","Drawn explanations with audio","de en it zh ko"],
["learn","News lessons","Short lessons from real headlines","de en"],
["yt","Video","Turn a transcript into words and exercises","de en"],
["lab","AI lesson","Paste a text, get a lesson","de en"],
["vplus","Vocabulary Plus","Word networks and pictures","de"],
["sw","My words","Words you saved from lessons","de en"]];
var TP={};TOOLS.forEach(function(t){TP[t[0]]=1});
var ONE=false;
function tl(){return U.tl&&LG[U.tl]?U.tl:"de"}
A.tool=function(v){var p=v.split("|"),pgid=p[0],l=p[1];U.tl=l;U.al=l;U.vl=l;U.l=l;if(l==="de"||l==="en")U.yl=l;U.open=null;nav(pgid)};
/* back link on tool pages */
Object.keys(TP).forEach(function(k){var o=P[k];if(!o)return;P[k]=function(){var h=o(),l=tl();return'<div class="row" style="margin-bottom:14px">'+btn("go","h_"+l,"\u2190 "+LG[l].n,"g")+"</div>"+h}});
/* keep the language menu open on tool pages */
var cl0=curLang;curLang=function(){var r=cl0();return r||(TP[pg]?tl():"")};
/* tools block on each hub */
LGS.forEach(function(l){var o=P["h_"+l];P["h_"+l]=function(){var h=o(),ts=TOOLS.filter(function(t){return t[3].split(" ").indexOf(l)>=0});
 var blk='<h2>Tools</h2><div class="card" style="margin-bottom:24px"><div class="cmg">'+ts.map(function(t){var n=t[0]==="sw"?(S.nw||[]).length:0;return'<button class="cmt ready" data-a="tool" data-v="'+t[0]+"|"+l+'"><span class="t">'+esc(t[1]+(n?" ("+n+")":""))+'</span><span class="s">'+esc(t[2])+"</span></button>"}).join("")+"</div></div>";
 var k=h.indexOf('<div class="card" style="margin-bottom:8px">');return k<0?h+blk:h.slice(0,k)+blk+h.slice(k)}});
/* menu */
navHTML=function(){var cl=curLang(),h='<div class="logo">POLYGLOT<b>OS</b></div>'+navBtn("home","Today",pg==="home"?"on":"")+navBtn("dlog","Daily log",pg==="dlog"?"on":"")+navBtn("review","Review",pg==="review"?"on":"","",dueAll()||"")+navBtn("prog","Progress",pg==="prog"?"on":"")+'<div class="nsec">Languages</div>';
 LGS.forEach(function(l){h+=navBtn("h_"+l,LG[l].n,cl===l?"open":"",LGC[l]);if(cl===l)SUBN[l].forEach(function(s){h+=navBtn(s[0],s[1],"s"+(pg===s[0]?" on":""))})});return h};
/* sources and library move to Progress */
var po=P.prog;P.prog=function(){return po()+'<h2 style="margin-top:24px">Sources</h2><div class="card"><div class="row" style="margin:0">'+btn("go","src","Sources you added","g")+btn("go","lib","Research library","g")+"</div></div>"};
})();
