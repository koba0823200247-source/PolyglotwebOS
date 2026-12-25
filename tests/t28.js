const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=0;
for(const [w,h] of [[1280,900],[390,800]]){
 const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});const p=await c.newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|Failed to load|ERR_|audio\/index/.test(m.text()))errs.push(m.text())});
 await p.goto('file:///home/claude/poly/polyglot-os-v25.html');await p.waitForTimeout(300);
 await p.evaluate(()=>{window.__nav&&0});
 // navigate to German page
 await p.evaluate(()=>{pg='de';render()});
 await p.waitForTimeout(300);
 const has=await p.evaluate(()=>!!document.querySelector('[data-a="dmode"]'));
 if(!has){console.log(w,'no de page');bad++;}
 // open word 502 detail (Gefühl)
 await p.click('.dr >> nth=0');await p.waitForTimeout(200);
 const n=await p.evaluate(()=>document.querySelectorAll('.gw').length);console.log(w,'tappable words in detail',n);if(n<1)bad++;
 // test analyses on set sentences
 const out=await p.evaluate(()=>{const S=["Ich sehe den Hund.","Der Mann gibt der Frau ein Buch.","Wir arbeiten in einem alten Gebäude.","Er fährt mit dem Bus in die Stadt.","Das Wetter ist heute schön.","Die Katze schläft im Haus.","Ich habe ein gutes Gefühl.","Sie zeigt ihre Gefühle nicht.","Das Futter des Hundes ist teuer.","Der Hund schläft, und die Katze spielt."];
  return S.map(s=>{const R=GANALYZE(s);return s+' => '+Object.keys(R).map(k=>R[k].title+':'+R[k].sub).join(' | ')})});
 if(w===1280)out.forEach(x=>console.log(x));
 // click a gw and view panel
 await p.evaluate(()=>{const e=document.querySelector('.gw');e.click()});await p.waitForTimeout(200);
 const pan=await p.evaluate(()=>!!document.querySelector('.gp'));console.log(w,'panel',pan);if(!pan)bad++;
 await p.screenshot({path:'/home/claude/poly/g28_'+w+'.png'});
 // go to grammar page via link
 await p.evaluate(()=>{const b=document.querySelector('.gpk');b&&b.click()});await p.waitForTimeout(300);
 const g=await p.evaluate(()=>({tbl:document.querySelectorAll('table.gt').length,on:document.querySelectorAll('.gon').length,sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth}));console.log(w,JSON.stringify(g));
 if(g.tbl<5||g.sw>g.cw+2)bad++;
 await p.screenshot({path:'/home/claude/poly/g28t_'+w+'.png'});
 await p.evaluate(()=>{const b=document.querySelector('[data-a="gback"]');b&&b.click()});await p.waitForTimeout(300);
 const back=await p.evaluate(()=>!!document.querySelector('.gw'));console.log(w,'back',back);if(!back)bad++;
 if(errs.length){console.log(w,'ERR',errs.slice(0,5));bad++}
 await c.close()}
console.log('bad',bad);await b.close()})()
