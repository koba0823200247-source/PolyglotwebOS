const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=0;const err=[];const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}else console.log('ok',m)};
async function mk(vw){const c=await b.newContext({viewport:{width:vw,height:800},reducedMotion:'reduce'});const p=await c.newPage();
 p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_|Failed to load/.test(m.text()))err.push(m.text())});
 await p.addInitScript(()=>{window.__sp=[];const V=[['Anna','de-DE'],['Alice','it-IT'],['Tingting','zh-CN'],['Yuna','ko-KR'],['Daniel','en-GB']].map(x=>({name:x[0],lang:x[1],localService:true}));
  window.SpeechSynthesisUtterance=function(t){this.text=t};
  Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>V,cancel(){},speak(u){window.__sp.push({t:u.text,l:u.lang});setTimeout(()=>u.onend&&u.onend(),10)}}});});
 await p.goto('file:///home/claude/poly/polyglot-os-v8.html#audio');await p.waitForTimeout(150);return [c,p]}
const hs=p=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
let [c,p]=await mk(1280);
// data
const d=await p.evaluate(()=>Object.keys(AL).map(l=>l+':'+AL[l].s.length+':'+AL[l].s.every(x=>x.t&&x.g)));console.log(d.join(' '));
ok(d.every(x=>x.startsWith)&&d.every(x=>/:8:true$/.test(x)),'8 sentences per language');
// listening quizzes
for(const l of ['de','en','it','zh','ko']){await p.click('[data-a=alang][data-v='+l+']');
 const kinds=['sent','mean','pair'];
 for(const k of kinds){const sel='[data-a=lsn][data-v="'+l+'|'+k+'"]';if(!(await p.$(sel))){console.log('  no',l,k);continue}
  await p.click(sel);let n=0,sc=0;
  while(true){const st=await p.evaluate(()=>{const q=U.q;return q&&q.i<q.items.length?{a:q.items[q.i].a,say:!!q.items[q.i].say,dups:new Set(q.items[q.i].o).size,no:q.items[q.i].o.length,inopts:q.items[q.i].o.includes(q.items[q.i].a)}:null});
   if(!st)break;if(st.dups!==st.no||!st.inopts||!st.say){bad++;console.log('FAIL item',l,k,JSON.stringify(st))}
   const idx=await p.evaluate(()=>{const q=U.q,it=q.items[q.i];return it.o.indexOf(it.a)});
   await p.click('[data-a=qans][data-v="'+idx+'"]');n++;await p.click('[data-a=qnext]')}
  const t=await p.textContent('#main');ok(t.includes(n+'/'+n),l+' '+k+' '+n+' questions all correct');await p.click('[data-a=qagain]');}}
// wrong answer -> mx with audio
await p.click('[data-a=alang][data-v=zh]');await p.click('[data-a=lsn][data-v="zh|pair"]');
let wrong=await p.evaluate(()=>{const q=U.q,it=q.items[q.i];return (it.o.indexOf(it.a)+1)%it.o.length});await p.click('[data-a=qans][data-v="'+wrong+'"]');
let mx=await p.evaluate(()=>Object.values(S.mx).map(m=>({say:m.say,sl:m.sl,l:m.l,mis:m.mis})));ok(mx.length===1&&mx[0].say&&mx[0].sl==='zh','wrong listening answer stored with audio: '+JSON.stringify(mx[0]));
await p.click('[data-a=qagain]');await p.evaluate(()=>nav('review'));await p.click('[data-a=mxgo][data-v=all]');
const hasPlay=await p.evaluate(()=>!!U.q.items[0].say);ok(hasPlay,'retry item keeps audio');
// shadowing
await p.evaluate(()=>nav('audio'));await p.click('[data-a=alang][data-v=de]');await p.click('[data-a=shstart]');await p.waitForTimeout(700);
let tx=await p.textContent('#main');ok(tx.includes('now repeat aloud')&&tx.includes('Sentence 1 of 8'),'shadowing reaches repeat phase');
await p.click('[data-a=shstop]');tx=await p.textContent('#main');ok(!tx.includes('now repeat aloud'),'shadowing stops');
// visual lab
await p.evaluate(()=>nav('visual'));
for(const l of ['zh','ko','it','de','en']){await p.click('[data-a=vlang][data-v='+l+']');const w=await hs(p);ok(w<=0,'visual '+l+' no hscroll 1280');}
await p.click('[data-a=vlang][data-v=ko]');
await p.click('[data-a=hb][data-v="i|ㅅ"]');await p.click('[data-a=hb][data-v="v|ㅗ"]');await p.click('[data-a=hb][data-v="f|ㄴ"]');
tx=await p.textContent('#main');ok(tx.includes('손')&&tx.includes('son'),'hangul builder ㅅ+ㅗ+ㄴ = 손');
await p.click('[data-a=hb][data-v="i|ㄱ"]');await p.click('[data-a=hb][data-v="v|ㅏ"]');await p.click('[data-a=hb][data-v="f|"]');tx=await p.textContent('#main');ok(tx.includes('가')&&tx.includes('ga'),'ㄱ+ㅏ = 가');
await p.click('[data-a=hb][data-v="i|ㅎ"]');await p.click('[data-a=hb][data-v="v|ㅏ"]');await p.click('[data-a=hb][data-v="f|ㄴ"]');tx=await p.textContent('#main');ok(tx.includes('한')&&tx.includes('han'),'ㅎ+ㅏ+ㄴ = 한');
await p.click('[data-a=vlang][data-v=zh]');await p.screenshot({path:'v_zh.png',fullPage:true});
await p.click('[data-a=vlang][data-v=en]');await p.screenshot({path:'v_en.png',fullPage:true});
await p.click('[data-a=vlang][data-v=ko]');await p.screenshot({path:'v_ko.png',fullPage:true});
await p.click('[data-a=vlang][data-v=de]');await p.screenshot({path:'v_de.png',fullPage:true});
// ko card fix
ok(await p.evaluate(()=>deck('ko').every(c=>c.ex&&c.eb)),'all ko cards have example');
// card mistake
await p.evaluate(()=>{TAB.zh='cards';nav('zh')});await p.click('[data-a=dkflip]');await p.click('[data-a=dkrate][data-v="zh|n"]');
mx=await p.evaluate(()=>Object.values(S.mx).filter(m=>m.mis==='card').map(m=>m.q+'|'+m.a+'|'+m.o.length));ok(mx.length===1&&mx[0].endsWith('|4'),'zh card miss in mistake log: '+mx[0]);
await p.evaluate(()=>nav('review'));await p.click('[data-a=mxgo][data-v=zh]');
const cardAns=await p.evaluate(()=>{const q=U.q,it=q.items.find(i=>/What does/.test(i.q));return {idx:q.items.indexOf(it),a:it.a}});
// answer all correctly
for(let i=0;i<await p.evaluate(()=>U.q.items.length);i++){const idx=await p.evaluate(()=>{const q=U.q,it=q.items[q.i];return it.o.indexOf(it.a)});await p.click('[data-a=qans][data-v="'+idx+'"]');await p.click('[data-a=qnext]')}
ok((await p.evaluate(()=>Object.values(S.mx).filter(m=>m.mis==='card').length))===0,'card mistake cleared after correct retry');
// german core
const de=await p.evaluate(()=>{nav('de');try{var w=dQueue()[0];A.derate('n');return Object.values(S.mx).filter(m=>m.l==='de').length}catch(e){return 'ERR '+e.message}});ok(de===1,'german core miss in log: '+de);
// nav
ok((await p.textContent('#nav')).includes('Visual Lab')&&(await p.textContent('#nav')).includes('Audio Lab'),'nav entries');
await c.close();
[c,p]=await mk(390);
for(const l of ['de','en','it','zh','ko']){await p.evaluate(()=>nav('audio'));await p.click('[data-a=alang][data-v='+l+']');ok((await hs(p))<=0,'audio 390 '+l);}
await p.evaluate(()=>nav('visual'));
for(const l of ['zh','ko','it','de','en']){await p.click('[data-a=vlang][data-v='+l+']');ok((await hs(p))<=0,'visual 390 '+l+' '+await hs(p));}
await p.click('[data-a=vlang][data-v=it]');await p.screenshot({path:'v_it_m.png',fullPage:true});
await p.click('[data-a=vlang][data-v=zh]');await p.screenshot({path:'v_zh_m.png',fullPage:true});
await p.evaluate(()=>nav('prog'));ok((await hs(p))<=0,'progress 390 no hscroll');const st=await p.evaluate(()=>document.querySelectorAll('table.tb.stk').length);ok(st>=1,'progress table stacked on phone');
await p.screenshot({path:'prog_m.png',fullPage:true});
await p.evaluate(()=>{nav('pb');});await p.evaluate(()=>{TAB&&0});
console.log('errors',err.slice(0,5),'bad',bad);await b.close()})();
