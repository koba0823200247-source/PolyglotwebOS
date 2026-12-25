/* ===== V30: course map, measures, daily log ===== */
(function(){
function pad(n){return(n<10?"0":"")+n}
td=function(o){var d=new Date();d.setDate(d.getDate()-(o||0));return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())};
if(!Array.isArray(S.dl))S.dl=[];if(typeof S.dlt!=="number")S.dlt=0;
var KINDS=["Vocabulary","Grammar","Reading","Listening","Speaking","Writing","Video","Other"];
function pd(s){var a=s.split("-");return new Date(+a[0],+a[1]-1,+a[2])}
function addMin(d,l,m){S.lm[d]=S.lm[d]||{};S.lm[d][l]=(S.lm[d][l]||0)+m;var e=S.log[d]||{min:0,ok:0,n:0};S.log[d]={min:e.min+m,ok:e.ok,n:e.n}}
function subMin(d,l,m){var x=S.lm[d];if(x&&x[l]!=null){x[l]=Math.max(0,x[l]-m);if(!x[l])delete x[l]}var e=S.log[d];if(e){e.min=Math.max(0,e.min-m);if(!e.min&&!e.n)delete S.log[d]}}
function fmt(s){s=Math.max(0,Math.floor(s));var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+":":"")+pad(m)+":"+pad(x)}
function mday(d){return Math.round(((S.log[d]||{}).min)||0)}
function ents(d){return S.dl.filter(function(e){return e.d===d})}
function manual(d){return ents(d).reduce(function(a,e){return a+e.m},0)}
document.addEventListener("input",function(e){var t=e.target;if(t&&t.dataset&&t.dataset.dl){U.dl=U.dl||{};U.dl[t.dataset.dl]=t.value}});
document.addEventListener("submit",function(e){var f=e.target;if(f&&f.id==="dlform"){e.preventDefault();A.dladd();save();render()}});
setInterval(function(){var el=document.getElementById("dltv");if(el&&S.dlt)el.textContent=fmt((Date.now()-S.dlt)/1000)},1000);
A.dladd=function(){var f=U.dl=U.dl||{},m=parseInt(f.m==null?15:f.m,10),d=f.d||td();
 if(!(m>=1&&m<=600)){U.dlmsg="Enter minutes from 1 to 600.";return}
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||d>td()||pd(d)<pd(td(120))){U.dlmsg="Pick today or a day within the last 120 days.";return}
 var l=LGS.indexOf(f.l)>=0?f.l:"de",k=KINDS.indexOf(f.k)>=0?f.k:"Vocabulary";
 S.dl.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),d:d,l:l,k:k,m:m,n:String(f.n||"").trim().slice(0,80)});
 addMin(d,l,m);U.dld=d;U.dlmsg="Added "+m+" min, "+LG[l].n+".";f.n="";f.m=15};
A.dldel=function(id){var i=S.dl.findIndex(function(e){return e.id===id});if(i<0)return;var e=S.dl.splice(i,1)[0];subMin(e.d,e.l,e.m);U.dlmsg="Entry removed."};
A.dlday=function(d){U.dld=d;U.dlmsg=""};
A.dltgl=function(){var f=U.dl=U.dl||{};if(S.dlt){var m=Math.max(1,Math.round((Date.now()-S.dlt)/60000));S.dlt=0;f.m=m;f.d=td();U.dlmsg="Timer stopped. "+m+" min filled in. Check it, then add."}else{S.dlt=Date.now();U.dlmsg="Timer running."}};
function weekMin(){var wk={},i,k;for(i=0;i<7;i++){var e=S.lm[td(i)]||{};for(k in e)wk[k]=(wk[k]||0)+e[k]}return wk}
function days28(){var n=0;for(var i=0;i<28;i++)if(S.log[td(i)])n++;return n}
function measures(){var w=0,i;for(i=0;i<7;i++)w+=mday(td(i));var t=mday(td());
 return'<div class="msr"><div><span class="k">Streak</span><b>'+streak()+'</b><small>'+(streak()===1?"day":"days")+' in a row</small></div><div><span class="k">Minutes today</span><b>'+t+'</b><small>logged + estimated</small></div><div><span class="k">Minutes, 7 days</span><b>'+w+'</b><small>'+days28()+' of the last 28 days used</small></div><div><span class="k">Answers correct</span><b>'+(function(){var o=0,n=0;LGS.forEach(function(l){var g=S.lg[l]||{ok:0,n:0};o+=g.ok;n+=g.n});return n?Math.round(o/n*100)+"%":"none yet"})()+'</b><small>over all time, all languages</small></div></div>'}
function courseMap(){var h='<div class="ey" style="margin:8px 0 6px">Course map</div><p class="mu" style="margin:0 0 14px">One tile per checklist item. Tap a tile that is in the site to open it. Tap a planned tile to mark it done when you studied it elsewhere.</p>';
 LGS.forEach(function(l){var items=0,done=0,sec="";ROAD[l].forEach(function(s){s[2].forEach(function(it){items++;if(S.rm[it[0]])done++})});
  h+='<div class="card" style="margin-bottom:16px"><div class="cmh"><i class="dotc" style="background:'+LGC[l]+';width:12px;height:12px"></i><b>'+esc(LG[l].n)+'</b><span class="sp"></span><span class="mu">'+done+' of '+items+' done</span></div><div class="bar" role="img" aria-label="'+esc(LG[l].n)+': '+done+' of '+items+' checklist items done"><i style="width:'+Math.round(done/Math.max(1,items)*100)+'%;background:'+LGC[l]+'"></i></div>';
  ROAD[l].forEach(function(s){h+='<div class="cms">'+esc(s[0])+'</div><div class="cmg">'+s[2].map(function(it){var on=!!S.rm[it[0]],rd=!!it[3],cl=on?"done":rd?"ready":"plan",st=on?"\u2713 Done"+(rd?" \u00b7 open":""):rd?"In site \u00b7 open":"Planned \u00b7 tap to mark done";
   var a=rd?'data-a="go" data-v="'+esc(it[3])+'"':'data-a="rm" data-v="'+esc(it[0])+'"';
   return'<button class="cmt '+cl+'" '+a+'><span class="t">'+esc(it[1])+'</span><span class="s">'+st+'</span></button>'}).join("")+'</div>'});
  h+='</div>'});return h}

/* ---- reason for every option in German quizzes ---- */
var GEN={der:"masculine nouns",die:"feminine nouns and all plurals",das:"neuter nouns"},GENN={der:"masculine",die:"feminine",das:"neuter"},SENT=null;
function sentMap(){if(SENT)return SENT;SENT={};try{DE4K.forEach(function(e){(e.ex||[]).forEach(function(x){if(x[1]&&!SENT[x[1]])SENT[x[1]]=x[0]})})}catch(e){}return SENT}
var MEAN=null;function meanMap(){if(MEAN)return MEAN;MEAN={};try{DEF.forEach(function(x){if(x[3]&&!MEAN[x[3]])MEAN[x[3]]=x[1]})}catch(e){}return MEAN}
function addWhy(items){items.forEach(function(it){if(!it||!it.o||it.l!=="de"||it.t==="build")return;var wh=[],art=it.o.length===3&&it.o.every(function(o){return GEN[o]}),mm=null,sm=null,n=(it.q.match(/___ (.+?)\s+\(/)||[])[1]||"this noun";
 it.o.forEach(function(o){var ok=o===it.a,r;
  if(art){r=ok?n+" is "+GENN[o]+", so it takes \u201c"+o+"\u201d.":"\u201c"+o+"\u201d goes with "+GEN[o]+". "+n+" is "+GENN[it.a]+"."}
  else{mm=mm||meanMap();sm=sm||sentMap();var g=sm[o]||mm[o];r=ok?"This is the correct meaning.":(g?"That is the meaning of \u201c"+g+"\u201d, a different "+(sm[o]?"sentence":"word")+".":"That is not what this word means.")}
  wh.push([o,r,ok])});it.wh=wh})}
var _sq=startQ;startQ=function(items,mis,l){_sq(items,mis,l);if(mis==="de")try{addWhy(items)}catch(e){}};
var _qh=quizHTML;quizHTML=function(){var h=_qh(),q=U.q;if(q&&q.sel!==null&&q.items&&q.items[q.i]&&q.items[q.i].wh){var k=h.lastIndexOf('<button class="btn" data-a="qnext"');
 if(k>=0){h=h.slice(0,k)+'<div class="ey" style="margin:14px 0 6px">Why each option</div><ul class="whl">'+q.items[q.i].wh.map(function(w,i){return'<li class="'+(w[2]?"ok":i===q.sel?"no sel":"no")+'"><b>'+(w[2]?"\u2713 ":"\u2717 ")+esc(w[0])+(i===q.sel?" (your answer)":"")+'</b><span>'+esc(w[1])+'</span></li>'}).join("")+'</ul>'+h.slice(k)}}return h};
var oh=P.home;
P.home=function(){var h=oh();
 var cta='<div class="row" style="margin:0 0 20px">'+btn("go","dlog","Log today\u2019s study")+btn("go","review","Review cards","g")+'</div>';
 h=h.replace('<div class="two">',cta+measures()+'<div class="two">');
 var mk='<div class="ey" style="margin-bottom:14px">Languages</div>';
 if(h.indexOf(mk)>=0)h=h.replace(mk,courseMap()+mk);else h+=courseMap();
 return h};
P.dlog=function(){var f=U.dl=U.dl||{},today=td(),sel=U.dld||today,i,k;
 var h='<div class="ey">Daily log</div><h1 style="font-size:clamp(34px,5vw,56px)">What you studied</h1><p class="sub">Log minutes by language and activity. The calendar and the streak use these minutes together with the minutes the site estimates from your exercises.</p>'+measures();
 var run=!!S.dlt,el=run?fmt((Date.now()-S.dlt)/1000):"00:00";
 h+='<div class="two" style="gap:28px"><div><div class="card"><h2>Add an entry</h2><form id="dlform" class="dlf" novalidate>'+
  '<div class="fld"><label for="dl-d">Day</label><input id="dl-d" type="date" data-dl="d" max="'+today+'" min="'+td(120)+'" value="'+esc(f.d||today)+'"></div>'+
  '<div class="fld"><label for="dl-l">Language</label><select id="dl-l" data-dl="l">'+LGS.map(function(l){return'<option value="'+l+'"'+((f.l||"de")===l?" selected":"")+'>'+esc(LG[l].n)+'</option>'}).join("")+'</select></div>'+
  '<div class="fld"><label for="dl-k">Activity</label><select id="dl-k" data-dl="k">'+KINDS.map(function(x){return'<option'+((f.k||"Vocabulary")===x?" selected":"")+'>'+x+'</option>'}).join("")+'</select></div>'+
  '<div class="fld"><label for="dl-m">Minutes</label><input id="dl-m" type="number" min="1" max="600" inputmode="numeric" data-dl="m" value="'+esc(f.m==null?15:f.m)+'"></div>'+
  '<div class="fld wide"><label for="dl-n">Note, optional</label><input id="dl-n" type="text" maxlength="80" data-dl="n" placeholder="e.g. dative prepositions, 20 words" value="'+esc(f.n||"")+'"></div>'+
  '<div class="wide"><button class="btn" type="submit">Add to '+(f.d&&f.d!==today?esc(f.d):"today")+'</button></div></form>'+
  '<p role="status" aria-live="polite" class="mu" style="min-height:22px;margin:10px 0 0">'+esc(U.dlmsg||"")+'</p>'+
  '<div class="tmr"><button class="btn g" type="button" data-a="dltgl">'+(run?"Stop timer":"Start timer")+'</button><span class="v" id="dltv" role="timer" aria-live="off">'+el+'</span><span class="mu">'+(run?"Running. It keeps counting if you leave this page.":"Stop it to fill in the minutes above.")+'</span></div></div>';
 var es=ents(sel),mn=manual(sel),tot=mday(sel),auto=Math.max(0,tot-mn),dc=S.dcount[sel]||null,lg=S.log[sel]||{n:0,ok:0};
 h+='<div class="card" style="margin-top:16px"><h2>'+(sel===today?"Today":esc(new Date(pd(sel)).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})))+'</h2>'+
  '<div class="row" style="margin:0 0 8px"><span class="tag">'+tot+' min total</span><span class="tag">'+mn+' min logged by you</span><span class="tag">'+auto+' min estimated by the site</span></div>'+
  (lg.n?'<p class="mu" style="margin:0 0 8px">Counted by the site: '+lg.n+' answers, '+lg.ok+' correct'+(dc?', '+dc.n+' new German words, '+dc.r+' German reviews':'')+'.</p>':(dc?'<p class="mu" style="margin:0 0 8px">Counted by the site: '+dc.n+' new German words, '+dc.r+' German reviews.</p>':''))+
  '<ul class="dle">'+(es.length?es.map(function(e){return'<li><span class="tag" style="background:'+TINT[e.l]+'">'+esc(LG[e.l].n)+'</span><span class="t">'+esc(e.k)+(e.n?" \u00b7 "+esc(e.n):"")+'</span><span class="mn">'+e.m+' min</span><button class="btn g" type="button" style="min-height:44px;padding:4px 14px" data-a="dldel" data-v="'+esc(e.id)+'" aria-label="Remove entry: '+esc(LG[e.l].n+" "+e.k+" "+e.m+" min")+'">Remove</button></li>'}).join(""):'<li>Nothing logged by you for this day.</li>')+'</ul></div></div>';
 var mon=pd(today);mon.setDate(mon.getDate()-((mon.getDay()+6)%7)-28);
 h+='<div><div class="card"><h2>Last 5 weeks</h2><div class="hmx">'+["Mo","Tu","We","Th","Fr","Sa","Su"].map(function(x){return'<div class="h">'+x+'</div>'}).join("");
 for(i=0;i<35;i++){var dt=new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+i),ds=dt.getFullYear()+"-"+pad(dt.getMonth()+1)+"-"+pad(dt.getDate()),fu=ds>today,m=fu?0:mday(ds),lv=m>=60?3:m>=30?2:m>0?1:0;
  h+=fu?'<div class="hmc fu" aria-hidden="true"><span>'+dt.getDate()+'</span></div>':'<button class="hmc l'+lv+(ds===today?" tdy":"")+(ds===sel?" sel":"")+'" data-a="dlday" data-v="'+ds+'" aria-label="'+ds+', '+m+' minutes"><span>'+dt.getDate()+'</span><b>'+m+'</b></button>'}
 h+='</div><p class="mu" style="margin:10px 0 0">Each cell shows the date and the minutes. Darker means more: under 30, 30 to 59, 60 or more. Tap a day to see its entries.</p></div>';
 var wk=weekMin(),pl=S.plan||PLAN0;
 h+='<div class="card" style="margin-top:16px"><h2>This week by language</h2>'+LGS.map(function(l){var tg=(+pl[l]||0)*60,m=Math.round(wk[l]||0),p=tg?Math.min(100,Math.round(m/tg*100)):0;return'<div class="wkr"><b>'+esc(LG[l].n)+'</b><div class="bar" role="img" aria-label="'+esc(LG[l].n)+' '+m+' of '+tg+' minutes"><i style="width:'+p+'%;background:'+LGC[l]+'"></i></div><span>'+m+' / '+tg+' min</span></div>'}).join("")+'<p class="mu" style="margin:6px 0 0">The target is the weekly plan you set on Today. A target is not a level and does not show how well you know a language.</p></div></div></div>';
 h+='<p class="mu" style="margin-top:20px">Saved in this browser only. Minutes the site estimates come from the exercises you finish here, not from a clock. Past entries can be removed but not edited yet.</p>';
 return h};
var on=navHTML;
navHTML=function(){var h=on(),k=h.indexOf('data-p="review"');if(k<0)return h;var b=h.lastIndexOf("<button",k);return h.slice(0,b)+navBtn("dlog","Daily log",pg==="dlog"?"on":"")+h.slice(b)};
})();
