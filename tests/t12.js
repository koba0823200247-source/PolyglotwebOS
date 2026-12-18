const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/poly/polyglot-os-v12.html');await p.waitForTimeout(400);
for(const k of ['g10','g2','g6','g7','g8','g1','g5','g9','g11','g12','g13']){
 await p.evaluate(x=>{U.gt=x;nav('gr')},k);await p.waitForTimeout(100);
 const t=await p.innerText('main, #main');
 ck(w+' '+k+' has diagram/steps/pairs',/Diagram/.test(t)&&/Step by step/.test(t)&&/Wrong and right/.test(t));
 const n=await p.evaluate(x=>GRT[x].q.length,k);ck(w+' '+k+' questions '+n,n>=18);
 const hs=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);ck(w+' '+k+' no hscroll',!hs);
 if(w==390&&k=='g6')await p.screenshot({path:'g12_m.png',fullPage:true});
 if(w==1280&&k=='g10')await p.screenshot({path:'g12_d.png',fullPage:true});
 await p.click('[data-a=grqg]');let cnt=0;
 for(let i=0;i<60;i++){const q=await p.evaluate(()=>U.q&&U.q.items&&U.q.items[U.q.i]);if(!q)break;
  if(q.t==='build'){const ws=q.ans.split(' ');const used=new Set();for(const wd of ws){const k=q.w.findIndex((x,j)=>x===wd&&!used.has(j));used.add(k);await p.click('[data-a=bpk][data-v="'+k+'"]')}await p.click('[data-a=bchk2]')}
  else{const idx=q.o.indexOf(q.a);await p.click('[data-a=qans][data-v="'+idx+'"]')}
  cnt++;await p.click('[data-a=qnext]').catch(()=>{})}
 const sc=await p.evaluate(()=>U.q&&U.q.sc+'/'+U.q.items.length);console.log(k,'answered',cnt,sc);
 await p.click('[data-a=qagain]').catch(()=>{});
 // data checks
 const bad2=await p.evaluate(x=>GRT[x].q.filter(q=>q[0]!=='B'&&(q[2].split('|').length<3||q[2].split('|').indexOf(q[1])>=0||new Set(q[2].split('|')).size!==q[2].split('|').length)).length,k);ck(w+' '+k+' option data ok',bad2===0);
}
const real=errs.filter(e=>!/font/i.test(e));ck(w+' no errors '+JSON.stringify(real),real.length===0);await c.close()}
console.log('bad',bad);await b.close()})();
