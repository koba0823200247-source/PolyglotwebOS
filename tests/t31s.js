const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file:///home/claude/poly/polyglot-os-v25.html');await p.waitForTimeout(400);
const out=await p.evaluate(()=>{const o=[];['1.1','1.2','1.3','2.1','2.2','2.3','2.4','3.1','3.2','3.3','4.1','4.2','4.3','5.1','5.2','6.2'].forEach(t=>{for(const lv of [2,3]){const q=DKC.gen(t,lv,5+lv);let s=t+' L'+lv+' ['+q.k+'] '+q.q+(q.n?'  ('+q.n+')':'');
 if(q.k==='mc')s+='\n   A='+q.a+' | '+q.o.map(x=>x+(x===q.a?'*':'')).join(', ')+'\n   '+q.o.filter(x=>x!==q.a).slice(0,2).map(x=>x+': '+q.r[x]).join('\n   ');else s+='\n   a='+JSON.stringify(q.a)+' :: '+q.e;o.push(s)}});return o.join('\n')});
console.log(out);await b.close()})()
