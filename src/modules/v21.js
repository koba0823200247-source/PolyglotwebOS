/* v21: save Video Hub words to My words; spaced review (Leitner boxes) for saved words; due count in nav badge. */
(function(){
var IV=[1,2,4,8,16,32];
function dd(n){var d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)}
function due(){var t=td();return(S.nw||[]).map(function(x,i){return[x,i]}).filter(function(p){var x=p[0];return x.w&&x.ja&&(x.n||t)<=t}).sort(function(a,b){return(a[0].ls||0)-(b[0].ls||0)})}
window.swDue=function(){return due().length};
/* new words are due today; x.n holds the next due date once reviewed */
var __sv=A.nsave;A.nsave=function(v){var n=(S.nw||[]).length;__sv(v);if((S.nw||[]).length>n){S.nw[0].n=td();S.nw[0].b=0}};
A.vsave=function(v){var vd=yv();if(!vd)return;var w=(vd.vocab||[])[+v];if(!w||!w.w||!w.ja)return;S.nw=S.nw||[];if(S.nw.some(function(x){return x.w===w.w&&x.l===vd.l}))return;
 S.nw.unshift({w:w.w,ja:w.ja,note:w.def||"",l:vd.l,src:vd.title||"Video",t:vd.title||"Video",u:"https://www.youtube.com/watch?v="+vd.id,d:td(),n:td(),b:0})};
A.swshow=function(){U.swr=true};
A.swgr=function(v){var L=due();if(!L.length)return;var x=L[0][0],good=v==="g";x.b=good?Math.min(5,(x.b||0)+1):0;x.n=dd(good?IV[x.b]:0);x.ls=Date.now();U.swr=false;
 try{rec({lang:x.l,min:0.2,ok:good?1:0,n:1,mis:"sw"})}catch(e){}};
var __yd=ytDetail;ytDetail=function(v){var h=__yd(v);if(U.yt!=="vo")return h;var i=0;
 return h.replace(/<div style="margin-top:6px">/g,function(m){var k=i++,w=(v.vocab||[])[k];if(!w)return m;var sv=(S.nw||[]).some(function(x){return x.w===w.w&&x.l===v.l});return m+(sv?'<span class="mu">Saved to My words</span> ':btn("vsave",k,"+ Save","g"))+" "})};
var __P=P.sw;P.sw=function(){var h=__P();if(U.q&&U.q.mis==="sw")return h;if(!(S.nw||[]).length)return h;var L=due(),c;
 if(!L.length)c='<div class="card"><h2>Review</h2><p class="mu">'+((S.nw||[]).length?"Nothing due today. Next review dates are set by how you answer: Good moves a word to a longer gap (1, 2, 4, 8, 16, 32 days), Again brings it back today.":"Save words first.")+'</p></div>';
 else{var x=L[0][0];c='<div class="card"><h2>Review · '+L.length+' due</h2><div style="font-size:26px;font-weight:700;margin:6px 0">'+esc(x.w)+' '+spk(x.w,x.l)+'</div>'+(U.swr?'<div style="font-size:18px">'+esc(x.ja)+'</div><div class="mu">'+esc(x.note||"")+'</div><div class="row" style="margin-top:10px">'+btn("swgr","a","Again","g")+btn("swgr","g","Good")+'</div>':'<div class="row">'+btn("swshow","","Show meaning")+'</div>')+'<p class="mu">Source: '+esc(x.src||"")+'</p></div>'}
 var k='<div class="card">';var i=h.indexOf('<div class="nl-w">');var at=i>=0?h.indexOf("</div>",i)+6:h.indexOf("</p>")+4;return h.slice(0,at)+c+h.slice(at)};
var __da=dueAll;dueAll=function(){return __da()+swDue()};
})();
