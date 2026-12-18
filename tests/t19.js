const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,c)=>{if(!c){bad++;console.log('FAIL',n)}else console.log('ok',n)};
const TAG='# tagesschau.de\n## Bundesrat beschliesst Spritpreisdeckel\nPublished: Fri, 18 Dec 2026 11:23:08 +0100  ·  Link: https://www.tagesschau.de/inland/a-100.html\n\n...\n\n## Zweite Meldung\nPublished: Fri, 18 Dec 2026 10:00:00 +0100  ·  Author: X Y  ·  Link: https://www.tagesschau.de/inland/b-100.html\n\n## Ohne Link\nPublished: Fri, 18 Dec 2026 09:00:00 +0100  ·  Link: http://evil.example/x';
const OLD='# DW\n## Alte Meldung\nPublished: 2026-08-26T10:04:00Z  ·  Link: https://www.dw.com/de/a/a-1';
const ART='Der Bundesrat hat am Freitag einen Spritpreisdeckel gebilligt. '.repeat(15);
const GEM='```\nURL: https://www.youtube.com/watch?v=m9rk87XbqhY\nTITLE: Test Video\nCHANNEL: Test Kanal\nLANGUAGE: de\nTRANSCRIPT:\n'+'[0:01] Das ist ein langer Testsatz über den Alltag in Berlin. '.repeat(6)+'\n```';
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(a=>{window.__calls=[];window.claude={use:async n=>{if(n==='mcp')return{callTool:async(s,t,i)=>{window.__calls.push([s,t,i]);var u=i.urls[0];var tx=u.indexOf('rss.dw.com')>=0?a.OLD:u.indexOf('tagesschau.de/index')>=0?a.TAG:u.indexOf('/a-100')>=0?a.ART:'';if(!tx)throw{code:'upstream_error'};return{payload:{results:[{url:u,excerpts:[tx]}]}}}};
 if(n==='sample'){var f=async(pr,o)=>{window.__calls.push(['sample',pr.slice(0,40),o]);if(/ARTICLE:/.test(pr))return{level:'B2',summary:'Eine Zusammenfassung in drei Sätzen. Zweiter Satz. Dritter Satz.',summary_ja:'要約。',vocab:Array.from({length:8},(_,i)=>({w:'Wort'+i,ja:'語'+i,note:'note'})),questions:Array.from({length:4},(_,i)=>({q:'Frage '+i,o:['A'+i,'B'+i,'C'+i,'D'+i],a:'B'+i,e:'weil'}))};if(/Return ONLY JSON: \{"items"/.test(pr))return{items:[{title:'Web Treffer',url:'https://www.dw.com/de/x/a-5',date:'2026-12-18'},{title:'Fremd',url:'https://evil.example/a',date:'2026-12-18'}]};return{title:'t',summary:'s',vocab:[],ex:null}};f.json=f;return f}return null}}},{OLD,TAG,ART});
await p.goto('file:///home/claude/poly/polyglot-os-v19.html');await p.waitForTimeout(400);
const noh=async n=>ck(w+' '+n+' no hscroll',!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
// --- gemini parse
const g=await p.evaluate(a=>gemParse(a),GEM);ck(w+' gemParse ok',g.title==='Test Video'&&g.channel==='Test Kanal'&&g.lang==='de'&&/watch\?v=m9rk87XbqhY/.test(g.url)&&g.tx.length>300&&g.tx.indexOf('```')<0);
ck(w+' gemParse error line',(await p.evaluate(()=>gemParse('ERROR: video is private').err))==='Gemini could not read the video: video is private');
ck(w+' gemParse short',/too short/.test(await p.evaluate(()=>gemParse('TITLE: a\nTRANSCRIPT:\n[0:01] kurz').err)));
ck(w+' gemParse empty',/Paste/.test(await p.evaluate(()=>gemParse('').err)));
await p.evaluate(()=>{nav('yt');U.yv=null;render()});ck(w+' Gemini card shown',/With Gemini: paste the link/.test(await p.innerText('body')));ck(w+' old import card still shown',/Import a video/.test(await p.innerText('body')));await noh('video hub');
await p.evaluate(a=>{U.gem=a;A.gemimp();render()},GEM);const y=await p.evaluate(()=>({yu:U.yu,yti:U.yti,ych:U.ych,yl:U.yl,len:(U.ytx||'').length,busy:U.busy,msg:U.gmsg}));
ck(w+' import fills fields and starts generation',/m9rk87XbqhY/.test(y.yu)&&y.yti==='Test Video'&&y.ych==='Test Kanal'&&y.yl==='de'&&y.len>300&&/Generating/.test(y.msg));
// --- news
await p.evaluate(()=>{U.q=null;nav('news');render()});ck(w+' News Lab page',/News Lab/.test(await p.innerText('body')));await noh('news empty');
ck(w+' nav button',await p.locator('.nav[data-p=news], [data-p=news]').count()>0);
const pr=await p.evaluate(a=>nlParse(a),TAG);ck(w+' nlParse keeps 2 https items, drops http',pr.length===2&&pr[0].u.indexOf('https://')===0&&pr[1].t==='Zweite Meldung');
await p.click('[data-a=nload]');await p.waitForTimeout(300);const items=await p.locator('.nl-i').count();ck(w+' headlines listed ('+items+')',items===2);
const call=await p.evaluate(()=>window.__calls.filter(c=>c[0]==='Parallel Search')[0]);ck(w+' connector call shape',call[0]==='Parallel Search'&&call[1]==='web_fetch'&&call[2].urls[0].indexOf('tagesschau.de/index')>0&&typeof call[2].objective==='string');
await noh('news list');
await p.click('[data-a=npick][data-v="0"]');ck(w+' original link is https',await p.evaluate(()=>/href="https:\/\/www\.tagesschau\.de\/inland\/a-100\.html"/.test(document.body.innerHTML)));
await p.click('[data-a=nmake]');await p.waitForTimeout(400);const mat=await p.evaluate(()=>NLs.mat);ck(w+' lesson created',mat&&mat.vocab.length===8&&mat.q.length===4&&mat.l==='de');
ck(w+' lesson shown, no article text',/Zusammenfassung/.test(await p.innerText('body'))&&!/Spritpreisdeckel gebilligt/.test(await p.innerText('body')));await noh('lesson');
ck(w+' saved to localStorage',await p.evaluate(()=>!!JSON.parse(localStorage.getItem('polyglot-news-v1')).mats['https://www.tagesschau.de/inland/a-100.html']));
await p.click('[data-a=nquiz]');ck(w+' quiz starts',await p.evaluate(()=>U.q&&U.q.mis==='news'&&U.q.items.length===4));
for(let k=0;k<4;k++){const ans=await p.evaluate(()=>U.q.items[U.q.i].a);const o=p.locator('button',{hasText:ans}).first();if(!(await o.count())){ck(w+' opt '+k,false);break}await o.click();const nx=p.locator('[data-a=qnext]');if(await nx.count())await nx.first().click();else break}
await noh('news quiz');await p.evaluate(()=>{U.q=null;render()});
// stale feed warning
await p.evaluate(()=>{A.nsrc('dw')});await p.click('[data-a=nload]');await p.waitForTimeout(300);ck(w+' stale feed warning',/older than two days/.test(await p.innerText('body')));
// search fallback filters foreign hosts
await p.click('[data-a=nsearch]');await p.waitForTimeout(300);const sc=await p.locator('.nl-i').count();ck(w+' search keeps only own-site urls ('+sc+')',sc===1);
ck(w+' search used webSearch option',await p.evaluate(()=>window.__calls.some(c=>c[0]==='sample'&&c[2]&&c[2].webSearch===true)));
// no claude -> message
await p.evaluate(()=>{window.claude=undefined;NLs.items=null;NLs.msg='';A.nsrc('tag')});await p.click('[data-a=nload]');await p.waitForTimeout(200);ck(w+' no-viewer message',/claude\.ai viewer/.test(await p.innerText('body')));
ck(w+' no page errors',errs.length===0);if(errs.length)console.log(errs.slice(0,3));await c.close()}
console.log('bad',bad);await b.close()})();
