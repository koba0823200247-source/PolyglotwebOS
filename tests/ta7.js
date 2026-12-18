const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=0;const err=[];const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}else console.log('ok',m)};
async function mk(vw,withTts,reject){
 const c=await b.newContext({viewport:{width:vw,height:800},reducedMotion:'reduce'});const p=await c.newPage();
 p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_|Failed to load/.test(m.text()))err.push(m.text())});
 await p.addInitScript(([w,rej])=>{window.__sp=[];window.__ct=[];
  const V=[['Samantha','en-US'],['Anna','de-DE'],['Google Deutsch','de-DE'],['Kyoko','ja-JP'],['Google UK English Female','en-GB']].map(x=>({name:x[0],lang:x[1],localService:true}));
  window.SpeechSynthesisUtterance=function(t){this.text=t};
  Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>V,cancel(){},speak(u){window.__sp.push({t:u.text,v:u.voice&&u.voice.name,l:u.lang,r:u.rate});setTimeout(()=>u.onend&&u.onend(),10)}}});
  const tts={speak(t,o){window.__ct.push({t,o});return rej?Promise.reject({code:rej}):new Promise(r=>setTimeout(r,20))},stop(){},onState(){},setRate(){}};
  window.claude={use:async n=>n==='tts'&&w?tts:null};
 },[withTts,reject]);
 await p.goto('file:///home/claude/poly/polyglot-os-v7.html#audio');await p.waitForTimeout(200);return [c,p]}
let [c,p]=await mk(1280,true);
let tx=await p.textContent('#main');
ok(tx.includes('Audio Lab')&&tx.includes('Claude voice'),'page renders with Claude voice option');
ok(tx.includes('2 found')&&tx.includes('Google Deutsch'),'de browser voices: 2 found, Google preferred');
// sentence play with browser
await p.click('[data-a=say2][data-e=browser]');await p.waitForTimeout(50);
let sp=await p.evaluate(()=>window.__sp);ok(sp.length===1&&sp[0].v==='Google Deutsch'&&sp[0].l==='de-DE'&&sp[0].t.startsWith('Ich möchte'),'browser play: '+JSON.stringify(sp[0]));
await p.click('[data-a=say2][data-e=claude]');await p.waitForTimeout(80);
let ct=await p.evaluate(()=>window.__ct);ok(ct.length===1&&ct[0].o.language==='de-DE'&&ct[0].o.voice==='buttery'&&ct[0].o.rate===1,'claude play: '+JSON.stringify(ct[0]));
tx=await p.textContent('#main');ok(tx.includes('Claude voice (AI-generated)'),'source label shows AI-generated');
// engine switch makes generic say use claude
await p.click('[data-a=aeng][data-v=claude]');await p.click('[data-a=acv][data-v=glassy]');
await p.evaluate(()=>say('Hallo','de'));await p.waitForTimeout(80);ct=await p.evaluate(()=>window.__ct);ok(ct.length===2&&ct[1].o.voice==='glassy','global say() uses claude engine, voice glassy');
// rate
await p.click('[data-a=rate][data-v="0.75"]').catch(()=>{});await p.evaluate(()=>{U.sp=.75;say('Hallo','de')});await p.waitForTimeout(60);ct=await p.evaluate(()=>window.__ct);ok(ct[2].o.rate===0.7||ct[2].o.rate===0.75,'rate passed '+ct[2].o.rate);
// transcript toggle
await p.click('[data-a=atr]');tx=await p.textContent('#main');ok(tx.includes('Ich möchte einen Kaffee, bitte.'),'transcript shown');
// dictation
const dict=async(txt)=>{await p.fill('textarea[data-u=dt]',txt);await p.click('[data-a=dcheck]');return p.textContent('#main')};
tx=await dict('ich möchte einen kaffee bitte');ok(tx.includes('5 of 5 words matched'),'dictation exact (case/punct ignored)');
tx=await dict('ich mochte einen kaffee');ok(tx.includes('3 of 5 words matched'),'dictation partial: '+(tx.match(/\d of \d words matched/)||[])[0]);
await p.click('[data-a=alang][data-v=zh]');tx=await p.textContent('#main');ok(tx.includes('mā')&&tx.includes('Four tones'),'zh tones shown');
tx=await dict('你好我想喝一杯咖啡');ok(tx.includes('9 of 9 characters matched'),'zh dictation: '+(tx.match(/\d+ of \d+ characters matched/)||[])[0]);
await p.click('[data-a=alang][data-v=ko]');tx=await p.textContent('#main');ok(tx.includes('[궁물]'),'ko sound changes shown');
tx=await dict('안녕하세요 커피 한 잔 주세요');ok(tx.includes('characters matched'),'ko dictation ok');
await p.click('[data-a=alang][data-v=en]');tx=await p.textContent('#main');ok(tx.includes('/ʃiːp/')&&tx.includes('schedule'),'en pairs + accents');
for(const l of ['de','en','it','zh','ko']){await p.click('[data-a=alang][data-v='+l+']');const w=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);ok(w<=0,'no hscroll 1280 '+l)}
await p.screenshot({path:'a7.png',fullPage:true});
// nav entry
ok((await p.textContent('#nav')).includes('Audio Lab'),'nav entry');
await c.close();
// 390px
[c,p]=await mk(390,true);for(const l of ['de','zh','ko','en','it']){await p.click('[data-a=alang][data-v='+l+']');const w=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);ok(w<=0,'no hscroll 390 '+l+' ('+w+')')}await p.screenshot({path:'a7m.png',fullPage:true});await c.close();
// no tts
[c,p]=await mk(1280,false);tx=await p.textContent('#main');ok(tx.includes('not available in this view')&&!tx.includes('>Claude<'),'no tts: option hidden');
await p.click('[data-a=say2]');await p.waitForTimeout(40);ok((await p.evaluate(()=>window.__sp.length))===1,'browser still plays');await c.close();
// tts rejects not_granted -> fallback
[c,p]=await mk(1280,true,'not_granted');await p.click('[data-a=say2][data-e=claude]');await p.waitForTimeout(120);
tx=await p.textContent('#main');ok((await p.evaluate(()=>window.__sp.length))===1&&tx.includes('Browser voice used'),'not_granted falls back to browser');await c.close();
// stop mid-play does not fallback
console.log('errors',err.slice(0,5),'bad',bad);await b.close()})();
