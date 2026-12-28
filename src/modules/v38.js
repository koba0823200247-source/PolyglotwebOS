/* v38: German Core word page in layers. Layer 1: picture, meaning, one example. Layer 2 (button): usage, collocations, graded examples, memory hook.
   Data: DEEP[rank] (v38_data.js), AI-written, not reviewed by a native speaker. */
(function(){
if(typeof P==="undefined"||typeof DEEP==="undefined"||!window.DE25||typeof spk!=="function")return;
var DM=DE25.DM,SEC=[["Usage","使い分け"],["Forms","よく一緒に使う形"],["Examples","例文(短い → 長い)"],["Hook","覚え方"]];
function sent(e,x,id){var h=window.GX?GX(x[0],e,id):DE25.hl(x[0],e),m=(DEEP[e.r]||{}).m;
 if(m&&h.indexOf("<mark")<0){var rx=new RegExp("(^|[^A-Za-z\\u00C0-\\u00FF])("+m.join("|")+")(?![A-Za-z\\u00C0-\\u00FF])","gi");h=h.split(/(<[^>]+>)/).map(function(s,i){return i%2?s:s.replace(rx,'$1<mark class="dh">$2</mark>')}).join("");if(h.indexOf("<mark")<0)h=esc(x[0]).replace(rx,'$1<mark class="dh">$2</mark>')}return h}
function exB(e,x,id){return'<div class="dex"><div class="dexb">'+spk(x[0],"de")+'</div><div class="dext"><div class="dexd">'+sent(e,x,id)+'</div>'+(U.dhj?'':'<div class="dexj">'+esc(x[1])+'</div>')+'</div></div>'}
function sec(t,b){return'<div class="dpsec"><div class="dpt">'+t+'</div>'+b+'</div>'}
var oP=P.de;P.de=function(){var h=oP(),r=U.dopen;
 if(U.dm!=="list"||!r||!DEEP[r]||!DM[r])return h;
 var e=DM[r],d=DEEP[r],M='<div class="ey" style="margin:6px 0">Example sentences</div>',iM=h.indexOf(M),iF=h.indexOf('<p class="mu" style="margin-top:20px">Word list');
 if(iM<0||iF<0)return h;
 var ab=typeof audioBar==="function"?audioBar("de"):"",iA=ab?h.indexOf(ab):-1;if(iA<0||iA>iM)iA=iM;
 var iR=h.indexOf('<div class="dfam">'),rel=iR>=0&&iR<iF?h.slice(iR,iF):"",open=U.dpo===+r;
 var head=h.slice(0,iA);
 if(d.p)head=head.replace(/<div class="dscene"([^>]*)>[\s\S]*?<\/div>/,function(m,a){var st=(a.match(/style="[^"]*"/)||[""])[0];return'<div class="dscene dpf" '+st+'><div class="dpft">'+d.p.map(function(x){return'<span>'+esc(x)+'</span>'}).join("")+'</div></div>'});
 head=head.replace(/<span class="dst"[^>]*>(?:<svg[\s\S]*?<\/svg>|<span class="twt">[^<]*<\/span>)<\/span>/g,"");
 var b='<div class="ey" style="margin:14px 0 6px">Example</div>'+exB(e,d.x[0],r+"-d0")+(window.VIDWORD?VIDWORD(e):"")+'<div class="row" style="margin-top:10px">'+btn("dpo",r,open?"閉じる ▴":"もっと詳しく ▾",open?"g":"")+'</div>';
 if(open){
  b+=sec("使い分け",d.u.map(function(x){return'<p class="dpp">'+esc(x)+'</p>'}).join(""));
  if(d.c.length)b+=sec("よく一緒に使う形",'<div class="dpc">'+d.c.map(function(x){return'<span class="dcc">'+esc(x)+'</span>'}).join("")+'</div>');
  b+=sec("例文 <small>もっと長く</small>",d.x.slice(1).map(function(x,i){return'<div class="dpl">'+["ふつう","長い"][i]+'</div>'+exB(e,x,r+"-d"+(i+1))}).join(""));
  b+=sec("覚え方",'<div class="dhook">'+esc(d.h)+'</div>');
  if(rel)b+=rel;
  b+=ab}
 return head+b+h.slice(iF)};
window.__sent=sent;
A.dpo=function(v){U.dpo=U.dpo===+v?null:+v};
})();
