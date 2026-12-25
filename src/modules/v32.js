/* ===== v32: language hubs get next step, measures and course map ===== */
(function(){
"use strict";
function mins7(l){var m=0,i;for(i=0;i<7;i++){var d=(S.lm||{})[td(i)];if(d&&d[l])m+=+d[l]||0}return Math.round(m)}
function items(l){var a=[];ROAD[l].forEach(function(s){s[2].forEach(function(it){a.push(it)})});return a}
function tiles(l){var h="";ROAD[l].forEach(function(s){h+='<div class="cms">'+esc(s[0])+'</div><div class="cmg">'+s[2].map(function(it){var on=!!S.rm[it[0]],rd=!!it[3],cl=on?"done":rd?"ready":"plan",st=on?"\u2713 Done"+(rd?" \u00b7 open":""):rd?"In site \u00b7 open":"Planned \u00b7 tap to mark done";
 var a=rd?'data-a="go" data-v="'+esc(it[3])+'"':'data-a="rm" data-v="'+esc(it[0])+'"';return'<button class="cmt '+cl+'" '+a+'><span class="t">'+esc(it[1])+'</span><span class="s">'+st+'</span></button>'}).join("")+"</div>"});return h}
function add(l,h){var its=items(l),done=its.filter(function(i){return S.rm[i[0]]}).length,site=its.filter(function(i){return i[3]}).length,lg=S.lg[l]||{ok:0,n:0};
 var nx=its.filter(function(i){return!S.rm[i[0]]&&i[3]})[0]||its.filter(function(i){return!S.rm[i[0]]})[0];
 var top='<div class="card" style="margin:20px 0"><div class="ey">Next step</div>'+(nx?'<h2 style="margin:6px 0">'+esc(nx[1])+'</h2><p class="mu" style="margin:0 0 12px">'+esc(nx[2]).replace(/([^.!?])$/,"$1.")+" "+(nx[3]?"This item is in the site.":"This item is planned and not in the site yet. Mark it done when you studied it elsewhere.")+'</p><div class="row" style="margin:0">'+(nx[3]?btn("go",nx[3],"Open"):"")+btn("rm",nx[0],"Mark as done","g")+"</div>":'<p style="margin:0">Every checklist item is marked done.</p>')+"</div>";
 if(l==="de")top=top.replace('<div class="row" style="margin:0">','<div class="row" style="margin:0">'+btn("go","dk","German course","g"));
 var m='<div class="msr"><div><span class="k">Checklist done</span><b>'+done+" / "+its.length+'</b><small>you mark items yourself</small></div><div><span class="k">Items in the site</span><b>'+site+" / "+its.length+'</b><small>"+(site<its.length?"the rest is planned":"nothing is only planned")+"</small></div><div><span class="k">Answers correct</span><b>'+(lg.n?Math.round(lg.ok/lg.n*100)+"%":"\u2013")+'</b><small>'+(lg.n?lg.n+" answered":"no answers yet")+'</small></div><div><span class="k">Minutes, 7 days</span><b>'+mins7(l)+'</b><small>logged + estimated</small></div></div>';
 var map='<h2>Course map</h2><div class="card" style="margin-bottom:24px">'+tiles(l)+"</div>";
 var k=h.indexOf('<div class="card" style="margin-bottom:8px">');
 var k2=h.indexOf('<h2 style="margin-top:20px">',k);var k3=h.indexOf('<h2 style="margin-top:20px">Sources checked');
 if(k<0||k2<0||k3<0)return h;
 var pre=h.slice(0,k),prog=h.slice(k,k2),list=h.slice(k2,k3),rest=h.slice(k3);
 return pre+top+m+map+prog+'<details class="dksol"><summary><b>Checklist with descriptions</b></summary>'+list+"</details>"+rest}
LGS.forEach(function(l){var o=P["h_"+l];P["h_"+l]=function(){return add(l,o())}});
})();
