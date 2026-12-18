const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,h,t] of [[1280,900,'d'],[390,800,'m']]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file:///tmp/claude-0/s/466527297364/scratchpad/site/polyglot-os-v6.html');
await p.evaluate(()=>{S.log[td(1)]={min:35,ok:5,n:6};S.log[td()]={min:62,ok:8,n:9};render()});
const ok=[];for(const pg of ['h_de','h_it','prog','gr']){await p.evaluate(x=>nav(x),pg);await p.waitForTimeout(400);ok.push(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(t==='d')await p.screenshot({path:`f_${pg}.png`})}
console.log(t,ok.join(','))}
console.log('errs',errs);await b.close()})();
