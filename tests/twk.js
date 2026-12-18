const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/claude-0/s/466527297364/scratchpad/site/polyglot-os-v6.html');
const r=await p.evaluate(()=>{const o={};['zh','ko'].forEach(l=>{const d=deck(l);o[l]=d.length;const ids={};let bad=0;d.forEach(c=>{if(ids[c.id])bad++;ids[c.id]=1;if(!c.f||!c.r||!c.b||!c.ex||!c.eb)bad++;});o[l+'bad']=bad;
// example contains headword?
let nm=0;d.filter(c=>c.u>1).forEach(c=>{const core=c.f.replace(/[(),/ ]/g,'');if(c.ex.replace(/\s/g,'').indexOf(core.slice(0,1))<0)nm++});o[l+'exNoChar']=nm;
o[l+'units']=Object.keys(d.reduce((a,c)=>(a[c.u]=1,a),{})).length});return o});
console.log(JSON.stringify(r));
const out=[];
for(const l of ['zh','ko']){await p.evaluate(l=>{TAB[l]='quiz';U.wq={};U.q=null;nav(l);render()},l);
 for(const mode of ['m','r']){await p.evaluate(([l,m])=>{A.wqs(l+'|'+m);render()},[l,mode]);
  let n=0;for(let i=0;i<10;i++){const a=await p.evaluate(()=>U.q&&U.q.items[U.q.i]&&U.q.items[U.q.i].a);if(!a)break;
   const btns=await p.$$('main .opt');let hit=false;for(const bt of btns){if((await bt.innerText()).trim()===a.trim()){await bt.click();hit=true;break}}
   if(!hit){out.push('nohit '+l+mode+i);break}n++;
   const nx=await p.$('[data-a="qnext"]');if(nx)await nx.click();else{ // find next button text
     const bs=await p.$$('main .btn');for(const x of bs){const t=await x.innerText();if(/Next|Finish|See/i.test(t)){await x.click();break}}}}
  out.push(l+mode+':'+n+' sc='+await p.evaluate(()=>U.q?U.q.sc+'/'+U.q.i:'done'))}}
console.log(out.join(' '));
const tabsOk=await p.evaluate(()=>{const o=[];['zh','ko'].forEach(l=>{[1,2,5,10].forEach(u=>{U.dku={};U.dku[l]=u;TAB[l]='cards';nav(l);render();o.push(document.querySelectorAll('main .btn').length>3)})});return o.every(Boolean)});
console.log('cardsOk',tabsOk, 'roadzh',await p.evaluate(()=>ROAD.zh.map(s=>s[0]+':'+s[2].length).join('|')),await p.evaluate(()=>ROAD.ko.map(s=>s[0]+':'+s[2].length).join('|')));
await p.evaluate(()=>{TAB.zh='quiz';nav('zh');render()});await p.waitForTimeout(400);await p.screenshot({path:'wk_zh.png'});
const m=await b.newPage({viewport:{width:390,height:800}});await m.goto('file:///tmp/claude-0/s/466527297364/scratchpad/site/polyglot-os-v6.html');const hs=[];
for(const l of ['zh','ko']){for(const t of ['quiz','cards']){await m.evaluate(([l,t])=>{TAB[l]=t;nav(l);render()},[l,t]);hs.push(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}}
console.log('mobile',hs.join(','),'errs',errs);await b.close()})();
