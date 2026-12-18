const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
const X=JSON.parse(fs.readFileSync('../data-ex18.json'));
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v18.html');await p.waitForTimeout(400);
const noh=async n=>ck(w+' '+n+' no hscroll',!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
const r=await p.evaluate(()=>{var o={n:VP.length,five:VP.filter(e=>e.ex.length===5).length,dup:0,nomatch:0,empty:0};VP.forEach(e=>{var s=new Set(e.ex.map(x=>x[0]));if(s.size!==e.ex.length)o.dup++;e.ex.forEach(x=>{if(!x[0]||!x[1])o.empty++;if(!e.fo.some(f=>new RegExp(f,'i').test(x[0])))o.nomatch++})});return o});
ck(w+' all 69 have 5 examples ('+r.five+')',r.five===69&&r.n===69);ck(w+' no duplicates',r.dup===0);ck(w+' no empty fields',r.empty===0);ck(w+' every sentence matches the word pattern',r.nomatch===0);
await p.evaluate(()=>{nav('vplus');U.vt='list';U.vk=null;render()});let hdr=0,shown=0;
for(let i=0;i<69;i++){await p.evaluate(i=>{U.vk=i;render()},i);const t=await p.evaluate(()=>document.body.innerText);if(/5 of the planned 5 to 10/i.test(t))hdr++;
 const last=await p.evaluate(i=>VP[i].ex[4][0],i);if(t.indexOf(last)>=0)shown++}
ck(w+' heading says 5 of the planned ('+hdr+')',hdr===69);ck(w+' 5th example visible on every entry ('+shown+')',shown===69);
await p.evaluate(()=>{U.vk=0;render()});await noh('entry');await p.evaluate(()=>{U.vk=VP.findIndex(v=>v.w==='sich bewerben');render()});await noh('verb entry');
ck(w+' no page errors',errs.length===0);if(errs.length)console.log(errs.slice(0,3));await c.close()}
console.log('bad',bad);await b.close()})();
