const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v25.html');await p.waitForTimeout(500);
const res=await p.evaluate(()=>{const out={bad:[],n:0,kinds:{},perTopic:{}};const C=DKC;
 function chk(q,t,lv,seed){const id=t+'/'+lv+'/'+seed;const bad=m=>out.bad.push(id+': '+m+' :: '+JSON.stringify(q).slice(0,260));
  if(!q||!q.k)return bad('no q');out.kinds[q.k]=(out.kinds[q.k]||0)+1;
  const txt=JSON.stringify(q);if(/undefined|NaN|\[object|null/.test(txt))bad('bad text');
  if(!q.q||q.q.length<4)bad('empty prompt');
  if(q.k==='mc'){if(q.o.length<3||q.o.length>4)bad('option count '+q.o.length);if(new Set(q.o).size!==q.o.length)bad('dup options');if(q.o.indexOf(q.a)<0)bad('answer missing');
   q.o.forEach(o=>{if(!q.r[o]||q.r[o].length<12)bad('no reason for '+o)});if(q.o.filter(o=>o===q.a).length!==1)bad('answer not unique');
   if(q.o.some(o=>o===''))bad('empty option');}
  if(q.k==='tf'){if(typeof q.a!=='boolean')bad('tf a');if(!q.e)bad('tf reason');if(!q.q)bad('tf q')}
  if(q.k==='ty'){if(!q.a||!q.a.length||!q.e)bad('ty')}
  if((q.q||'').indexOf('___')<0&&q.k==='ty')bad('ty without blank')}
 C.TOP.forEach(t=>{let c=0;for(let lv=1;lv<=4;lv++)for(let s=1;s<=60;s++){let q1,q2;try{q1=C.gen(t.id,lv,s);q2=C.gen(t.id,lv,s)}catch(e){out.bad.push(t.id+'/'+lv+'/'+s+' EXC '+e.message);continue}
   out.n++;c++;chk(q1,t.id,lv,s);if(JSON.stringify(q1.o)!==JSON.stringify(q2.o)||q1.q!==q2.q)out.bad.push(t.id+'/'+lv+'/'+s+' not deterministic')}out.perTopic[t.id]=c});
 return {n:out.n,kinds:out.kinds,nbad:out.bad.length,bad:out.bad.slice(0,25),topics:C.TOP.length}});
console.log(JSON.stringify(res,null,1));console.log('page errors',er.slice(0,3));await b.close()})()
