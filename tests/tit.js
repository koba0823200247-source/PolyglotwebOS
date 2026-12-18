const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/claude-0/s/466527297364/scratchpad/site/polyglot-os-v6.html');
const r=await p.evaluate(()=>{const o={units:IT.length,issues:[]};
IT.forEach(u=>{if(u.vocabulary.length!==25)o.issues.push('v'+u.unit.order);if(u.exercises.length!==15)o.issues.push('e'+u.unit.order);
u.exercises.forEach(e=>{if(e.type==='mc'){if(new Set(e.options).size!==e.options.length)o.issues.push('dup '+e.id);if(e.options.indexOf(e.answer)<0)o.issues.push('noans '+e.id);if(e.options.length<3)o.issues.push('few '+e.id)}});
const ids=new Set();u.vocabulary.forEach(v=>{if(ids.has(v.id))o.issues.push('dupid');ids.add(v.id);if(!v.example.it||!v.ipa||!v.ja)o.issues.push('empty '+v.id)});
const gaps=u.exercises.filter(e=>e.type==='gap').length;(o.gaps=o.gaps||[]).push(gaps)});
o.road=ROAD.it[0][2].length;o.deck=deck('it').length;return o});
console.log(JSON.stringify(r));
// UI: answer all exercises for units 3..12
const res=[];
for(let i=2;i<12;i++){
 await p.evaluate(i=>{S.sr=S.sr;U.itu=i;TAB.it='ex';nav('it');render()},i);
 const n=await p.evaluate(()=>{const u=IT[U.itu];let ok=0;u.exercises.forEach(e=>{
   if(e.type==='mc'){const o=U.sh[e.id]||[];}});return u.exercises.length});
 // answer via actions directly through DOM clicks
 const ex=await p.evaluate(i=>IT[i].exercises.map(e=>({id:e.id,type:e.type,ans:e.type==='mc'?e.answer:e.accepted[0]})),i);
 for(const e of ex){
  if(e.type==='mc'){const idx=await p.evaluate(e=>{const o=U.sh[e.id]||[];return o.indexOf(e.ans)},e);
    const sel=await p.$$(`[data-a="ixmc"][data-v^="${e.id}|"]`);
    // find button with matching text
    let done=false;for(const bt of sel){const t=await bt.innerText();if(t===e.ans){await bt.click();done=true;break}}
    if(!done)res.push('nomc '+e.id);
  }else{await p.fill(`input[data-x="${e.id}"]`,e.ans);await p.click(`[data-a="ixchk"][data-v="${e.id}"]`)}
 }
 const st=await p.evaluate(i=>IT[i].exercises.filter(e=>U.ex[e.id]&&U.ex[e.id].ok).length,i);
 res.push('u'+(i+1)+':'+st+'/15');
}
console.log(res.join(' '));
// other tabs
const tabsOk=await p.evaluate(()=>{const o=[];for(let i=0;i<12;i++){U.itu=i;['cards','dia','info'].forEach(t=>{TAB.it=t;try{render();o.push(document.querySelector('main').innerText.length>200)}catch(e){o.push('ERR '+e.message)}})}return o.every(x=>x===true)});
console.log('tabsOk',tabsOk);
await p.evaluate(()=>{U.itu=9;TAB.it='info';render()});await p.waitForTimeout(500);await p.screenshot({path:'it_info10.png'});
await p.evaluate(()=>{TAB.it='cards';U.dku={it:5};render()});await p.waitForTimeout(500);await p.screenshot({path:'it_cards.png'});
console.log('unit buttons',await p.evaluate(()=>document.querySelectorAll('[data-a="dku"][data-v^="it|"]').length));
const m=await b.newPage({viewport:{width:390,height:800}});await m.goto('file:///tmp/claude-0/s/466527297364/scratchpad/site/polyglot-os-v6.html');
const hs=[];for(const t of ['cards','ex','dia','info']){await m.evaluate(t=>{TAB.it=t;U.itu=7;nav('it');render()},t);hs.push(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}
console.log('mobile noHscroll',hs.join(','),'errs',errs);
await b.close()})();
