const {chromium}=require('playwright');
const FILE='file:///tmp/claude-0/s/466527297364/scratchpad/site/polyglot-os-v5.html';
(async()=>{
const b=await chromium.launch();
const out={};const errs=[];
for(const vp of [{width:1280,height:900},{width:390,height:800}]){
const p=await b.newPage({viewport:vp});
p.on('pageerror',e=>errs.push(vp.width+': '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(vp.width+' console: '+m.text())});
await p.goto(FILE);
const tag=vp.width;
out[tag]={};
// each page renders non-empty without error
for(const pg of ["review",'home','h_de','h_en','h_it','h_zh','h_ko','de','pb','it','zh','ko','yt','learn','lab','src','prog']){
  await p.evaluate(x=>nav(x),pg);
  const len=await p.evaluate(()=>document.getElementById('main').innerText.length);
  out[tag][pg]=len;
}
if(vp.width===1280){
  // nav highlight for subpage
  await p.evaluate(()=>nav('it'));out.navOn=await p.evaluate(()=>document.querySelector('.nav.on').innerText.replace(/\s+/g,' '));
  // Italian flashcards
  await p.evaluate(()=>{TAB.it='cards';nav('it')});
  let n=0;while(await p.locator('button:has-text("Show answer")').count()){await p.click('button:has-text("Show answer")');await p.click('button:has-text("Got it")');n++;if(n>30)break}
  out.itCardsRatedFirstSession=n; // 10 new/day cap
  out.itMsg=await p.locator('#main .card h2').first().innerText();
  out.itSr=await p.evaluate(()=>Object.keys(S.sr).length);
  // Italian exercises: all 30 correct by API of UI
  await p.evaluate(()=>{TAB.it='ex';U.itu=0;render()});
  for(let u=0;u<2;u++){
    await p.evaluate(u=>{U.itu=u;render()},u);
    const ex=await p.evaluate(u=>IT[u].exercises,u);
    for(const e of ex){
      if(e.type==='mc'){const idx=await p.evaluate(e=>{U.sh[e.id]=U.sh[e.id]||shuf(e.options);return U.sh[e.id].indexOf(e.answer)},e);await p.evaluate(e=>render(),e);await p.click(`[data-a="ixmc"][data-v="${e.id}|${idx}"]`)}
      else if(e.type==='gap'){await p.fill(`input[data-x="${e.id}"]`,e.accepted[0]);await p.click(`[data-a="ixchk"][data-v="${e.id}"]`)}
      else if(e.type==='match'){for(const l of e.left){await p.selectOption(`select[data-x="${e.id}|${l}"]`,e.answer[l])}await p.click(`[data-a="ixchk"][data-v="${e.id}"]`)}
      else if(e.type==='order'){for(const k of e.answer)await p.click(`[data-a="ixo"][data-v="${e.id}|${k}"]`);await p.click(`[data-a="ixchk"][data-v="${e.id}"]`)}
      else if(e.type==='build'){const w=await p.evaluate(e=>{U.sh[e.id]=U.sh[e.id]||shuf(e.words);return U.sh[e.id]},e);await p.evaluate(()=>render());for(const x of e.answer.replace('.','').split(' ').slice(1)){const k=w.indexOf(x);await p.click(`[data-a="ixb"][data-v="${e.id}|${k}"]`)}await p.click(`[data-a="ixchk"][data-v="${e.id}"]`)}
    }
    out['exU'+u]=await p.evaluate(u=>IT[u].exercises.filter(e=>U.ex[e.id]&&U.ex[e.id].ok).length,u);
  }
  // re-render must keep state
  await p.evaluate(()=>render());out.stateKept=await p.evaluate(()=>Object.keys(U.ex).length);
  // wrong answer
  await p.evaluate(()=>{U.itu=0;delete U.ex['it.a1.u01.e01'];delete U.sh['it.a1.u01.e01'];render()});
  const e1=await p.evaluate(()=>IT[0].exercises[0]);const wi=await p.evaluate(e=>{U.sh[e.id]=U.sh[e.id]||shuf(e.options);return U.sh[e.id].findIndex(o=>o!==e.answer)},e1);await p.evaluate(()=>render());await p.click(`[data-a="ixmc"][data-v="${e1.id}|${wi}"]`);
  out.wrongOk=await p.evaluate(e=>U.ex[e.id].ok,e1);
  // zh tone quiz + deck
  await p.evaluate(()=>{TAB.zh='tone';nav('zh')});await p.click('[data-a="zhq"]');
  let zq=0;while(await p.locator('.opt').count()){const q=await p.evaluate(()=>U.q.items[U.q.i]);const k=q.o.indexOf(q.a);await p.click(`[data-a="qans"][data-v="${k}"]`);await p.click('[data-a="qnext"]');zq++;if(zq>12)break}
  out.zhQ=zq;out.zhScore=await p.locator('.big').first().innerText();
  await p.evaluate(()=>{TAB.zh='cards';nav('zh')});let zc=0;while(await p.locator('button:has-text("Show answer")').count()){await p.click('button:has-text("Show answer")');await p.click('button:has-text("Got it")');zc++;if(zc>12)break}out.zhCards=zc;
  // ko drill
  await p.evaluate(()=>{TAB.ko='read';nav('ko')});await p.click('[data-a="kosq"]');
  let kq=0;const kitems=await p.evaluate(()=>U.q.items.map(i=>({a:i.a,o:i.o})));while(await p.locator('.opt').count()){const q=await p.evaluate(()=>U.q.items[U.q.i]);await p.click(`[data-a="qans"][data-v="${q.o.indexOf(q.a)}"]`);await p.click('[data-a="qnext"]');kq++;if(kq>12)break}out.koQ=kq;
  out.koSample=kitems.slice(0,3);
  // pinyin marks
  out.pinyin=await p.evaluate(()=>['hao3','xue2','lü4','liu2','dui4','gou3','shu1'].map(s=>pyMark(s.slice(0,-1),+s.slice(-1))));
  out.hangul=await p.evaluate(()=>[syl(0,0),syl(11,0),syl(18,0),syl(0,8),syl(5,20)].join(' ')+' '+[sylRR(0,0),sylRR(11,0),sylRR(18,0),sylRR(0,8),sylRR(5,20)].join(' '));
  // plan edit + home
  await p.evaluate(()=>nav('home'));await p.fill('input[data-plan="zh"]','3');await p.press('input[data-plan="zh"]','Tab');
  out.plan=await p.evaluate(()=>JSON.stringify(S.plan));
  out.homeHasWeek=(await p.textContent('#main')).includes('against your plan');
  // roadmap toggle
  await p.evaluate(()=>nav('h_ko'));await p.click('button.dot >> nth=0');out.rm=await p.evaluate(()=>Object.keys(S.rm));
  // German core still works
  await p.evaluate(()=>{U.db=-1;U.dm='cards';nav('de')});out.deCard=await p.locator('.big').first().innerText();
  // progress page has 5 languages
  await p.evaluate(()=>nav('prog'));out.prog=(await p.textContent('#main')).match(/Italiano|Deutsch|English|中文|한국어/g);
  // persistence
  await p.reload();out.persist=await p.evaluate(()=>({sr:Object.keys(S.sr).length,rm:Object.keys(S.rm).length,plan:S.plan.zh}));
  for(const pg of ["review",'home','h_it','it','zh','ko']){await p.evaluate(x=>nav(x),pg);await p.screenshot({path:'v4_'+pg+'.png',fullPage:false})}
}
if(vp.width===390){for(const pg of ["review",'home','h_zh','ko']){await p.evaluate(x=>nav(x),pg);await p.screenshot({path:'m_'+pg+'.png'})}
 out.hscroll=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)}
await p.close();}
console.log(JSON.stringify(out,null,1));console.log('ERRS',errs);await b.close()})();
