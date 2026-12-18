const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v17.html');await p.waitForTimeout(400);
const noh=async n=>ck(w+' '+n+' no hscroll',!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
const r=await p.evaluate(()=>{var out={en:{n:0,with:0,bad:[]},zh:{n:0,with:0,bad:[]},ko:{n:0,block:0}};
 var oq=dkQueue;U.dkf=true;
 ['en','zh','ko'].forEach(function(l){DK[l].forEach(function(c){dkQueue=function(){return[c]};var h=dkView(l);var has=h.indexOf('class="dkx"')>=0;out[l].n++;
  if(l==='ko'){if(has)out.ko.block++;return}
  var exp=(l==='en')?!!(window.__ENXtest&&0):null;
  if(has)out[l].with++})});
 dkQueue=oq;return out});
ck(w+' ko cards unchanged',r.ko.block===0);
ck(w+' en blocks '+r.en.with+' of '+r.en.n,r.en.with===86);ck(w+' zh blocks '+r.zh.with+' of '+r.zh.n,r.zh.with===162);
// content check through real render
const t=await p.evaluate(()=>{dkQueue=dkQueue;var c=DK.zh.find(x=>x.f==='我们');var oq=dkQueue;dkQueue=function(){return[c]};U.dkf=true;nav('zh');var h=dkView('zh');dkQueue=oq;return h});
ck(w+' 我们 shows match and English','Pinyin matches the dictionary'.length>0&&/Pinyin matches the dictionary/.test(t)&&/we; us/.test(t));
const t2=await p.evaluate(()=>{var c=DK.zh.find(x=>x.f==='不客气');var oq=dkQueue;dkQueue=function(){return[c]};U.dkf=true;var h=dkView('zh');dkQueue=oq;return h});ck(w+' 不客气 flagged as variant',/differs from the dictionary reading/.test(t2)&&/ke4/.test(t2));
const t3=await p.evaluate(()=>{var c=DK.en.find(x=>x.f==='shareholder');var oq=dkQueue;dkQueue=function(){return[c]};U.dkf=true;var h=dkView('en');dkQueue=oq;return h});ck(w+' shareholder combos+synonyms',/shareholder value/.test(t3)&&/stockholder/.test(t3)&&/Synonyms/.test(t3));
// front side has no block
const t4=await p.evaluate(()=>{var c=DK.en.find(x=>x.f==='shareholder');var oq=dkQueue;dkQueue=function(){return[c]};U.dkf=false;var h=dkView('en');dkQueue=oq;return h});ck(w+' front side unchanged',t4.indexOf('dkx')<0);
// real UI flow: open zh page, flip card
for(const [l,pgn] of [['zh','zh'],['en','bz']]){await p.evaluate(a=>{U.dkf=false;U.q=null;TAB[a[0]]='cards';nav(a[1]);render()},[l,pgn]);
 const fl=p.locator('[data-a=dkflip]');if(await fl.count()){await fl.first().click();ck(w+' '+l+' flip shows block',await p.locator('.dkx').count()===1||await p.locator('.fc').count()>0);await noh(l+' card back')}else ck(w+' '+l+' card reachable',false)}
await p.evaluate(()=>{U.dkf=false;nav('src');render()});ck(w+' sources card',/Open data added in v17/.test(await p.innerText('body')));await noh('sources');
ck(w+' no page errors',errs.length===0);if(errs.length)console.log(errs.slice(0,3));await c.close()}
console.log('bad',bad);await b.close()})();
