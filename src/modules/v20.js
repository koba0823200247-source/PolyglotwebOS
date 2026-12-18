/* v20: "My words": words saved from News Lab lessons, with a quiz. */
(function(){
var LN={de:"German",en:"English"};
A.swdel=function(v){S.nw=(S.nw||[]).filter(function(x,i){return String(i)!==String(v)})};
A.swq=function(v){var L=(S.nw||[]).filter(function(x){return x.l===v&&x.w&&x.ja});var ja=[];L.forEach(function(x){if(ja.indexOf(x.ja)<0)ja.push(x.ja)});
 if(L.length<4||ja.length<4){U.swmsg="Save at least 4 words with different meanings in "+(LN[v]||v)+" first.";return}U.swmsg="";
 var it=shuf(L).slice(0,10).map(function(x){var wr=shuf(ja.filter(function(j){return j!==x.ja})).slice(0,3);return{q:x.w,o:shuf(wr.concat([x.ja])),a:x.ja,e:x.w+" = "+x.ja+(x.note?" ("+x.note+")":""),l:v,say:x.w,sl:v}});startQ(it,"sw",v)};
P.sw=function(){if(U.q&&U.q.mis==="sw")return'<h1>My words</h1><div class="row">'+btn("qagain","","← Back","g")+'</div>'+quizHTML();
 var L=S.nw||[],h='<h1>My words <span class="tag">Preview</span></h1><p class="sub">Words you saved from News Lab lessons. They are AI-written glosses, not checked by a teacher.</p>';
 if(U.swmsg)h+='<div class="nl-w">'+esc(U.swmsg)+'</div>';
 if(!L.length)return h+'<div class="card"><p class="mu">Nothing saved yet. Open a News Lab lesson and press "+ Save" next to a word.</p><div class="row">'+btn("go","news","Open News Lab")+'</div></div>';
 ["de","en"].forEach(function(l){var Ls=[];L.forEach(function(x,i){if(x.l===l)Ls.push([x,i])});if(!Ls.length)return;
  h+='<div class="card"><h2>'+LN[l]+' ('+Ls.length+')</h2><div class="row">'+btn("swq",l,"Quiz","",Ls.length<4?"disabled":"")+'</div>'+Ls.map(function(p){var x=p[0];return'<div class="nl-v"><b>'+esc(x.w)+'</b><span>'+esc(x.ja)+'</span><span class="mu">'+esc(x.note||"")+'</span>'+spk(x.w,l)+'<a class="mu" target="_blank" rel="noopener" href="'+esc(x.u)+'">'+esc(x.src||"source")+' ↗</a>'+btn("swdel",p[1],"Remove","g")+'</div>'}).join("")+'</div>'});
 return h};
var __n20=navHTML;navHTML=function(){var s=__n20(),n=(S.nw||[]).length;return s.replace(/<button class="nav[^"]*" data-p="src">/,function(m){return navBtn("sw","My words (preview)",pg==="sw"?"on":"",null,n||"")+m})};
var __Pn=P.news;P.news=function(){var h=__Pn();var n=(S.nw||[]).length;return n?h.replace("</p><div class=\"row\">","</p><div class=\"row\">"+btn("go","sw","My words ("+n+")","g")+"</div><div class=\"row\">"):h};
})();
