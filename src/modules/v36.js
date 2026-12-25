/* v36: lesson tracker. Records each study session per lesson, counts them, and schedules the next review
   with an expanding interval (1, 3, 7, 14, 30, 60, 120 days). State: S.lt[id]={n,s,last,due,h:[dates],u:[undo]}. */
(function(){
if(typeof P==="undefined"||typeof DKC==="undefined")return;
var STEPS=[1,3,7,14,30,60,120],MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function T(){var t=S.lt;if(!t||typeof t!=="object"||Array.isArray(t))t=S.lt={};return t}
function pd(s){var p=String(s).split("-");return new Date(+p[0],+p[1]-1,+p[2])}
function fdate(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+"-"+(m<10?"0":"")+m+"-"+(x<10?"0":"")+x}
function addD(s,n){var d=pd(s);d.setDate(d.getDate()+n);return fdate(d)}
function diff(a,b){return Math.round((pd(a)-pd(b))/864e5)}
function nice(s){var d=pd(s);return d.getDate()+" "+MON[d.getMonth()]}
/* the list of lessons: German course topics first, then every in-site roadmap item that is a lesson (not a tool) */
function reg(){var out=[],CHM={},dk=[];
 DKC.CH.forEach(function(c){CHM[c.id]=c});
 DKC.TOP.forEach(function(t){dk.push({id:"dk."+t.id,l:"de",g:"German course \u00b7 "+(CHM[t.ch]?CHM[t.ch].t:""),t:t.title,o:["dkopen",t.id]})});
 LGS.forEach(function(l){if(l==="de")out=out.concat(dk);
  ROAD[l].forEach(function(sec){sec[2].forEach(function(it){var id=it[0];if(!it[3]||/\.(core|news|video)$/.test(id))return;out.push({id:id,l:l,g:sec[0],t:it[1],o:["go",it[3]]})})})});
 return out}
function stat(e){if(!e||!e.n)return{k:"new",b:"New",t:"Not studied yet",d:9999};
 var d=diff(e.due,td());
 if(d<0)return{k:"due",b:"Due",t:"Overdue by "+(-d)+(d===-1?" day":" days"),d:d};
 if(d===0)return{k:"due",b:"Due",t:"Due today",d:0};
 return{k:d<=3?"soon":"ok",b:d<=3?"Soon":"Later",t:"Next review "+nice(e.due)+" (in "+d+(d===1?" day":" days")+")",d:d}}
/* g: 0 hard, 1 ok, 2 easy. The step index s is the interval used after the last session. */
function record(id,g){var t=T(),e=t[id]||(t[id]={n:0,s:-1,h:[]}),today=td(),was=e.due&&e.due>today;
 e.u=[e.n,e.s,e.due||"",e.last||""];
 e.n++;e.last=today;e.h.push(today);if(e.h.length>40)e.h=e.h.slice(-40);
 if(g===0)e.s=Math.max(0,e.s-1);
 else if(was)return setDue(e,e.s<0?0:e.s,true);
 else e.s=Math.min(STEPS.length-1,e.s+(g===2?2:1));
 setDue(e,e.s)}
function setDue(e,s,keep){if(!keep){e.s=s;e.due=addD(td(),STEPS[s])}else if(!e.due)e.due=addD(td(),STEPS[Math.max(0,s)])}
function undo(id){var e=T()[id];if(!e||!e.u)return;e.h.pop();e.n=e.u[0];e.s=e.u[1];if(e.u[2])e.due=e.u[2];else delete e.due;if(e.u[3])e.last=e.u[3];else delete e.last;e.u=null;if(!e.n)delete T()[id]}
function rows(){var t=T();return reg().map(function(x){var e=t[x.id];return{x:x,e:e&&e.n?e:null,s:stat(e)}})}
function dueRows(rs){return(rs||rows()).filter(function(r){return r.s.k==="due"}).sort(function(a,b){return a.s.d-b.s.d})}
function ctl(r){var x=r.x,ask=U.lsa===x.id,h='<div class="les-a">'+btn(x.o[0],x.o[1],"Open","g");
 if(ask)h+='</div><div class="les-ask"><span class="mu">How did it go?</span>'+btn("lsrec",x.id+"|0","Hard","g")+btn("lsrec",x.id+"|1","OK")+btn("lsrec",x.id+"|2","Easy","g")+btn("lsask","","Cancel","g")+'</div>';
 else h+=btn("lsask",x.id,r.e?"Studied again":"Studied")+(r.e&&r.e.u?btn("lsundo",x.id,"Undo","g"):"")+'</div>';
 return h}
function line(r){var e=r.e,m=e?"Studied "+e.n+"\u00d7 \u00b7 last "+nice(e.last)+" \u00b7 "+r.s.t:r.x.g;
 return'<div class="chk les-r"><i class="dotc" style="background:'+LGC[r.x.l]+'"></i><div class="sp"><b>'+esc(r.x.t)+'</b> <span class="tag ls-'+r.s.k+'" style="margin-left:6px">'+r.s.b+'</span><div class="mu">'+esc(m)+'</div></div>'+ctl(r)+'</div>'}
function nowDue(){return dueRows().length}
P.les=function(){var rs=rows(),du=dueRows(rs),st=rs.filter(function(r){return r.e}),w0=td(6),wk=0,tot=0,v=U.lsv||(du.length?"due":"all"),fl=U.lsl||"";
 st.forEach(function(r){tot+=r.e.n;r.e.h.forEach(function(d){if(d>=w0)wk++})});
 var h='<div class="ey">Lessons</div><h1 style="font-size:clamp(34px,5vw,56px)">Lesson tracker</h1><p class="sub">Tap Studied after a lesson. The site counts your sessions and brings the lesson back after 1, 3, 7, 14, 30, 60 and 120 days.</p>'+
  '<div class="msr"><div><span class="k">Lessons started</span><b>'+st.length+'</b><small>of '+rs.length+' in the site</small></div><div><span class="k">Due now</span><b>'+du.length+'</b><small>review today</small></div><div><span class="k">Sessions, 7 days</span><b>'+wk+'</b><small>recorded by you</small></div><div><span class="k">Sessions, total</span><b>'+tot+'</b><small>all lessons</small></div></div>';
 if(U.lsm)h+='<div class="card les-msg" role="status">'+esc(U.lsm)+'</div>';
 h+='<div class="row" style="margin:18px 0 10px">'+btn("lsv","due","Due ("+du.length+")",v==="due"?"":"g")+btn("lsv","studied","Studied ("+st.length+")",v==="studied"?"":"g")+btn("lsv","all","All ("+rs.length+")",v==="all"?"":"g")+'</div>';
 h+='<div class="les-flt">'+btn("lsl","","All languages",fl?"g":"")+LGS.map(function(l){return btn("lsl",l,'<i class="dotc" style="background:'+LGC[l]+';display:inline-block;margin-right:6px"></i>'+esc(LG[l].n),fl===l?"":"g")}).join("")+'</div>';
 var list=v==="due"?du:v==="studied"?st.slice().sort(function(a,b){return a.s.d-b.s.d}):rs;
 if(fl)list=list.filter(function(r){return r.x.l===fl});
 if(!list.length){var nx=st.filter(function(r){return r.s.k!=="due"&&(!fl||r.x.l===fl)}).sort(function(a,b){return a.s.d-b.s.d})[0];
  h+='<div class="card"><b>'+(v==="due"?"Nothing is due.":v==="studied"?"No lessons recorded yet.":"No lessons.")+'</b><p class="mu" style="margin:6px 0 0">'+(v==="due"&&nx?"Next review: "+esc(nx.x.t)+" on "+nice(nx.e.due)+".":"Open a lesson, then tap Studied. It appears here when its review date comes.")+'</p></div>'}
 else if(v==="all"){var last="";list.forEach(function(r){var k=r.x.l+"|"+r.x.g;if(k!==last){if(last)h+='</div>';h+='<div class="ey" style="margin:20px 0 8px"><i class="dotc" style="background:'+LGC[r.x.l]+';display:inline-block;margin-right:8px"></i>'+esc(LG[r.x.l].n)+' \u00b7 '+esc(r.x.g)+'</div><div class="card">';last=k}h+=line(r)});if(last)h+='</div>'}
 else{h+='<div class="card">'+list.map(line).join("")+'</div>'}
 h+='<h2 style="margin-top:28px">How the schedule works</h2><div class="card"><ul class="mu" style="margin:0;padding-left:18px;line-height:1.7">'+
  '<li>Gaps grow with each session: 1, 3, 7, 14, 30, 60, 120 days. This is the usual expanding schedule from spaced-repetition research. It is not fitted to you.</li>'+
  '<li>OK moves one step forward. Easy moves two steps. Hard moves one step back.</li>'+
  '<li>If you study before the review date, the count goes up and the date stays. Only a session on or after the date moves it forward, so extra taps do not skip reviews.</li>'+
  '<li>Recording is manual. Marking a German course topic as read also records one session.</li>'+
  '<li>Reminders appear here, on Today and as a number in the menu when you open the site. The page cannot send notifications to your phone.</li>'+
  '<li>Records are part of your backup (Progress).</li></ul></div>';
 h+='<div class="row" style="margin-top:18px">'+(U.lscl?'<span class="mu">Delete every lesson record?</span>'+btn("lsclr","1","Delete","g")+btn("lsclr","0","Keep","g"):btn("lsclr","ask","Clear lesson records","g"))+'</div>';
 return h};
A.lsask=function(v){U.lsa=v||null;U.lsm=""};
A.lsrec=function(v){var p=v.split("|"),r=rows().filter(function(q){return q.x.id===p[0]})[0];record(p[0],+p[1]);U.lsa=null;var e=T()[p[0]];U.lsm=(r?r.x.t:"Lesson")+": session "+e.n+" recorded. Next review "+nice(e.due)+"."};
A.lsundo=function(v){undo(v);U.lsm="Last session removed.";U.lsa=null};
A.lsv=function(v){U.lsv=v};
A.lsl=function(v){U.lsl=v};
A.lsclr=function(v){if(v==="ask"){U.lscl=true;return}if(v==="1"){S.lt={};U.lsm="Lesson records cleared."}U.lscl=false};
/* German course: marking a topic as read records a session once per day */
var dr=A.dkread;if(dr)A.dkread=function(v,t){var was=!!(S.dk&&S.dk.read&&S.dk.read[v]);dr(v,t);var now=!!(S.dk&&S.dk.read&&S.dk.read[v]);
 if(!was&&now){var e=T()["dk."+v];if(!e||e.last!==td())record("dk."+v,1)}};
/* Today */
var oh=P.home;P.home=function(){var h=oh(),rs=rows(),du=dueRows(rs),st=rs.filter(function(r){return r.e}),c;
 if(du.length){c='<div class="card"><div class="row" style="margin:0 0 8px"><b class="sp">Lessons to review</b><span class="mu">'+du.length+' due</span></div>'+du.slice(0,3).map(function(r){return'<div class="chk les-r"><i class="dotc" style="background:'+LGC[r.x.l]+'"></i><div class="sp"><b>'+esc(r.x.t)+'</b><div class="mu">'+esc(r.s.t)+' \u00b7 studied '+r.e.n+'\u00d7</div></div><div class="les-a">'+btn(r.x.o[0],r.x.o[1],"Open","g")+'</div></div>'}).join("")+'<div class="row" style="margin:10px 0 0">'+btn("lsopen","due","See all "+du.length,"g")+'</div></div>'}
 else if(st.length){var nx=st.slice().sort(function(a,b){return a.s.d-b.s.d})[0];c='<div class="card"><div class="row" style="margin:0"><span class="sp"><b>No lessons due.</b> <span class="mu">Next: '+esc(nx.x.t)+' on '+nice(nx.e.due)+'.</span></span>'+btn("lsopen","all","Lessons","g")+'</div></div>'}
 else c='<div class="card"><div class="row" style="margin:0"><span class="sp"><b>Track your lessons.</b> <span class="mu">After a lesson, tap Studied. It comes back on a review schedule.</span></span>'+btn("lsopen","all","Lessons","g")+'</div></div>';
 var k=h.indexOf('<div class="two">');return k<0?h+c:h.slice(0,k)+c+h.slice(k)};
A.lsopen=function(v){U.lsv=v;U.lsl="";U.lsm="";nav("les")};
/* Review page */
var orv=P.review;P.review=function(){var n=nowDue();return orv()+'<div class="card" style="margin-top:12px"><div class="chk"><i class="dotc" style="background:var(--ink)"></i><span class="sp"><b>Lessons</b> <span class="mu">'+n+' due</span></span>'+btn("lsopen",n?"due":"all","Open","g")+'</div></div>'};
/* German topic page: a strip at the end */
var odk=P.dkt;if(odk)P.dkt=function(){var h=odk(),id="dk."+(U.dkt||""),r=rows().filter(function(q){return q.x.id===id})[0];
 if(!r)return h;return h+'<h2 style="margin-top:24px">Lesson tracker</h2><div class="card">'+line(r)+'</div>'};
/* menu badge */
var on=navHTML;navHTML=function(){var h=on(),k=h.indexOf('data-p="review"');if(k<0)return h;var b=h.lastIndexOf("<button",k),n=nowDue();return h.slice(0,b)+navBtn("les","Lessons",pg==="les"?"on":"","",n||"")+h.slice(b)};
window.LTK={rec:record,undo:undo,reg:reg,rows:rows,dueRows:dueRows,STEPS:STEPS,due:nowDue};
})();
