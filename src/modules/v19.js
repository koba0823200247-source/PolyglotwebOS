/* v19: (1) Video Hub: import the output of a Gemini Gem (link in, structured transcript out). (2) News Lab: headlines from RSS feeds read through the Parallel Search connector, lessons written by Claude. */
(function(){
var st=document.createElement("style");st.textContent='.gmx{width:100%;box-sizing:border-box;font:13px/1.5 ui-monospace,Menlo,monospace}.nl-i{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid #e6e8ec;min-width:0}.nl-i:first-child{border-top:0}.nl-i b{display:block;font-weight:600;line-height:1.35}.nl-d{font-size:12px;color:#6b7080}.nl-w{padding:8px 12px;border-radius:12px;background:#fff4d6;color:#6a4b00;font-size:13px;margin:8px 0}.nl-v{display:flex;gap:8px;flex-wrap:wrap;padding:5px 0;border-top:1px solid #eef0f3;min-width:0}.nl-v:first-child{border-top:0}.nl-v b{min-width:110px}.nl-q{margin:6px 0}.nl-ok{background:#e1f5e4}';
document.head.appendChild(st);

/* ---------- 1. Gemini import ---------- */
var GEMINSTR=["You get one YouTube link. Watch the video and write down what is said.","Answer ONLY in this exact format, nothing before or after it, no markdown:","","URL: <the link you were given>","TITLE: <video title>","CHANNEL: <channel name>","LANGUAGE: <de or en, the main spoken language>","TRANSCRIPT:","[m:ss] <what is said, in the original language, as close to word for word as you can>","[m:ss] <next sentence>","","Rules: Do not translate. Do not summarise. Do not add comments. Write a time tag at the start of every sentence. Cover the whole video. If you cannot hear or access the video, answer only: ERROR: <short reason>."].join("\n");
window.gemParse=function(tx){var t=String(tx||"").replace(/```[a-z]*\n?/gi,"").replace(/\r/g,"").trim();if(!t)return{err:"Paste the answer from Gemini first."};
 var er=t.match(/^\s*ERROR:\s*(.+)$/im);if(er&&t.length<400)return{err:"Gemini could not read the video: "+er[1].trim()};
 function f(k){var m=t.match(new RegExp("^\\s*"+k+":[ \\t]*(.+)$","im"));return m?m[1].trim():""}
 var i=t.search(/^\s*TRANSCRIPT:\s*$/im),body;if(i>=0){body=t.slice(i).replace(/^\s*TRANSCRIPT:\s*/i,"")}else{var j=t.search(/^\s*TRANSCRIPT:/im);body=j>=0?t.slice(j).replace(/^\s*TRANSCRIPT:/i,""):t.replace(/^\s*(URL|TITLE|CHANNEL|LANGUAGE):.*$/gim,"")}
 body=body.trim();var lang=f("LANGUAGE").toLowerCase().slice(0,2);
 if(body.length<150)return{err:"The transcript part is too short ("+body.length+" characters). Ask Gemini again, or check that the format was followed."};
 return{url:f("URL"),title:f("TITLE"),channel:f("CHANNEL"),lang:lang==="de"||lang==="en"?lang:"",tx:body}};
A.gemcopy=function(){var ok=false;try{navigator.clipboard.writeText(GEMINSTR).then(function(){U.gmsg="Copied.";render()},function(){U.gmsg="Copy was refused. Select the text in the box and copy it by hand.";render()});ok=true}catch(e){}if(!ok)U.gmsg="Copy was refused. Select the text in the box and copy it by hand."};
A.gemimp=function(){var r=gemParse(U.gem);if(r.err){U.gmsg=r.err;return}
 if(r.url)U.yu=r.url;if(r.title)U.yti=r.title;if(r.channel)U.ych=r.channel;if(r.lang)U.yl=r.lang;U.ytx=r.tx;U.fn="";
 if(!vidId(U.yu||"")){U.gmsg="Imported the text, but the answer has no YouTube link. Paste the link in the URL field of the box below, then press Generate.";return}
 U.gmsg="Imported "+r.tx.length+" characters. Generating…";A.ygen()};
var __Pyt19=P.yt;P.yt=function(){var h=__Pyt19();if(U.yv&&yv())return h;
 var key='<div class="card" style="margin-bottom:16px"><h2>Import a video</h2>';if(h.indexOf(key)<0)return h;
 var c='<div class="card" style="margin-bottom:16px"><h2>With Gemini: paste the link, get a lesson</h2><p class="mu">Gemini can watch a YouTube video. This page cannot. Set up a Gem once, then give it only the link. Copy its answer back here.</p>'
 +'<ol class="mu" style="padding-left:18px;margin:6px 0"><li>In Gemini, create a Gem and paste the instructions below.</li><li>Open the Gem, paste a YouTube link, send.</li><li>Copy the whole answer and paste it into the box below, then press the button.</li></ol>'
 +'<textarea class="gmx" rows="6" readonly onclick="this.select()">'+esc(GEMINSTR)+'</textarea><div class="row" style="margin:8px 0">'+btn("gemcopy","","Copy Gem instructions","g")+'</div>'
 +'<textarea class="gmx" data-u="gem" rows="5" placeholder="Paste the answer from Gemini here">'+esc(U.gem)+'</textarea>'
 +'<div class="row" style="margin:10px 0 0">'+btn("gemimp","","Import and generate","",U.busy?"disabled":"")+'<span class="mu">'+esc(U.gmsg||"")+'</span></div>'
 +'<p class="mu" style="margin-top:8px">The transcript comes from Gemini and can contain mistakes in words or time tags. The lesson is only as good as that text. The site cannot check it against the video.</p></div>';
 return h.replace(key,c+key)};

/* ---------- 2. News Lab ---------- */
var NSRC={tag:{n:"tagesschau",l:"de",u:"https://www.tagesschau.de/index~rss2.xml",h:"www.tagesschau.de"},dw:{n:"Deutsche Welle",l:"de",u:"https://rss.dw.com/rdf/rss-de-top",h:"www.dw.com"},bbc:{n:"BBC News",l:"en",u:"https://feeds.bbci.co.uk/news/rss.xml",h:"www.bbc.co.uk"},gua:{n:"The Guardian",l:"en",u:"https://www.theguardian.com/world/rss",h:"www.theguardian.com"}};
var NK="polyglot-news-v1";
function nld(){try{return JSON.parse(localStorage.getItem(NK)||"{}")}catch(e){return{}}}
function nls(o){try{localStorage.setItem(NK,JSON.stringify(o))}catch(e){}}
window.nlParse=function(txt){var out=[],seen={};
 var t=String(txt||"");var blocks=t.split(/\n(?=## )/);
 blocks.forEach(function(b){var h=b.match(/^## (.+)/);var p=b.match(/Published: (.+?)\s+·/);var l=b.match(/Link: (\S+)/);if(!h||!p||!l)return;var d=Date.parse(p[1]);var u=l[1];if(u.indexOf("https://")!==0||seen[u]||/\/(video|multimedia|wetter|tagesthemen|tagesschau_20_uhr|tagesschau_in_|tagesschau_mit_|podcast)|\/ts-\d|\/video-\d|\/live\//.test(u))return;seen[u]=1;out.push({t:h[1].trim(),u:u,d:isFinite(d)?d:null})});return out};
function nlHostOK(u,h){try{var x=new URL(u);return x.protocol==="https:"&&(x.hostname===h||x.hostname.endsWith("."+h.replace(/^www\./,"")))}catch(e){return false}}
function nlMcp(){if(!(window.claude&&claude.use))return Promise.reject({code:"none"});return claude.use("mcp").then(function(m){if(!m)throw{code:"none"};return m})}
function nlFetch(url,obj){return nlMcp().then(function(m){return m.callTool("Parallel Search","web_fetch",{urls:[url],objective:obj})}).then(function(r){var p=r&&r.payload;if(typeof p==="string"){try{p=JSON.parse(p)}catch(e){}}
 var res=p&&p.results&&p.results[0];if(!res||!res.excerpts||!res.excerpts.length)throw{code:"empty"};return res.excerpts.join("\n")})}
function nlSample(prompt,opts){return claude.use("sample").then(function(sm){if(!sm)throw{code:"none"};return sm.json(prompt,opts||{})})}
function nlErr(e){var c=e&&e.code;return c==="none"?"This needs the claude.ai viewer with the Parallel Search connector connected.":c==="not_granted"||c==="consent_required"?"Permission was declined.":c==="empty"?"The connector returned nothing for this address.":c==="rate_limited"?"Rate limit reached. Try again later.":"Failed. Try again later."}
var NL=window.NLs={src:"tag",items:null,msg:"",busy:false,art:null,mat:null};
function nlDay(ms){try{return new Date(ms).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"})}catch(e){return""}}
A.nsrc=function(v){NL.src=v;var c=nld();var e=c.feeds&&c.feeds[v];NL.items=e&&e.day===new Date().toDateString()?e.items:null;NL.msg=NL.items?"Loaded from today's saved list.":"";NL.art=null;NL.mat=null};
A.nload=function(){if(NL.busy)return;var s=NSRC[NL.src];NL.busy=true;NL.msg="Reading the feed…";NL.items=null;NL.art=null;NL.mat=null;render();
 nlFetch(s.u,"List every item with title, link and publication date").then(function(t){var it=nlParse(t);if(!it.length)throw{code:"empty"};it.sort(function(a,b){return(b.d||0)-(a.d||0)});NL.items=it.slice(0,20);var c=nld();c.feeds=c.feeds||{};c.feeds[NL.src]={day:new Date().toDateString(),items:NL.items};nls(c);NL.msg=""}).catch(function(e){NL.msg=nlErr(e)}).then(function(){NL.busy=false;render()})};
A.nsearch=function(){if(NL.busy)return;var s=NSRC[NL.src];NL.busy=true;NL.msg="Searching…";NL.items=null;render();
 nlSample('List up to 10 of the newest news articles published by '+s.n+' ('+s.h+') in the last two days. Return ONLY JSON: {"items":[{"title":"","url":"https://...","date":"YYYY-MM-DD"}]}. Use real article URLs on '+s.h+' only. If you are not sure of a URL, leave that item out.',{webSearch:true}).then(function(r){var it=(r&&r.items||[]).filter(function(x){return x&&x.title&&nlHostOK(String(x.url||""),s.h)}).map(function(x){var d=Date.parse(x.date);return{t:String(x.title),u:String(x.url),d:isFinite(d)?d:null}});if(!it.length)throw{code:"empty"};NL.items=it.slice(0,10);NL.msg="From web search: dates are as reported by the search and may be wrong."}).catch(function(e){NL.msg=nlErr(e)}).then(function(){NL.busy=false;render()})};
A.npick=function(v){var it=(NL.items||[])[+v];if(!it)return;NL.art=it;NL.mat=null;var c=nld();var m=c.mats&&c.mats[it.u];if(m){NL.mat=m;NL.msg="Opened from your saved lessons."}else NL.msg=""};
A.nmake=function(){if(NL.busy||!NL.art)return;var it=NL.art,s=NSRC[NL.src],lg=s.l==="de"?"German":"English";NL.busy=true;NL.msg="Reading the article…";render();
 nlFetch(it.u,"The full main text of the news article, without navigation or ads").then(function(t){t=String(t).replace(/\s+/g," ").trim();if(t.length<400)throw{code:"empty"};NL.msg="Writing the lesson…";render();
  return nlSample('You are a language teacher. Below is a news article in '+lg+'. Create a lesson for an advanced learner (B2 to C1) whose first language is Japanese. Write everything in your own words. Never copy more than 8 words in a row from the article. Return ONLY JSON: {"level":"B2-C1","summary":"3 sentences in '+lg+', own words","summary_ja":"Japanese","vocab":[{"w":"word or phrase as used","ja":"Japanese","note":"short note in English"}] x8,"questions":[{"q":"question in '+lg+' about the content","o":["4 options in '+lg+'"],"a":"the correct option, identical to one of o","e":"one-line explanation in English"}] x4}.\n\nTITLE: '+it.t+'\n\nARTICLE:\n'+t.slice(0,9000))}).then(function(r){
  if(!r||!r.summary||!r.vocab||!r.vocab.length||!r.questions||!r.questions.length)throw{code:"bad"};var q=r.questions.filter(function(x){return x&&x.q&&x.o&&x.o.length===4&&x.o.indexOf(x.a)>=0&&new Set(x.o).size===4});if(!q.length)throw{code:"bad"};
  NL.mat={t:it.t,u:it.u,l:s.l,n:s.n,lvl:String(r.level||""),sum:String(r.summary),ja:String(r.summary_ja||""),vocab:r.vocab.slice(0,10).map(function(v){return{w:String(v.w||""),ja:String(v.ja||""),note:String(v.note||"")}}),q:q.slice(0,6).map(function(x){return{q:String(x.q),o:x.o.map(String),a:String(x.a),e:String(x.e||"")}}),day:Date.now()};
  var c=nld();c.mats=c.mats||{};c.mats[it.u]=NL.mat;var ks=Object.keys(c.mats);if(ks.length>30)delete c.mats[ks[0]];nls(c);NL.msg=""}).catch(function(e){NL.msg=e&&e.code==="bad"?"The lesson came back in the wrong format. Try again.":nlErr(e)}).then(function(){NL.busy=false;render()})};
A.nsave=function(v){var m=NL.mat,w=m&&m.vocab[+v];if(!w||!w.w)return;S.nw=S.nw||[];if(S.nw.some(function(x){return x.w===w.w&&x.l===m.l}))return;S.nw.unshift({w:w.w,ja:w.ja,note:w.note,l:m.l,src:m.n,t:m.t,u:m.u,d:td()})};
A.nquiz=function(){var m=NL.mat;if(!m)return;startQ(m.q.map(function(x){return{q:x.q,o:shuf(x.o),a:x.a,e:x.e,l:m.l}}),"news",m.l)};
P.news=function(){if(U.q&&U.q.mis==="news")return'<h1>News Lab</h1><div class="row">'+btn("qagain","","← Back","g")+'</div>'+quizHTML();
 var s=NSRC[NL.src],h='<h1>News Lab <span class="tag">Preview</span></h1><p class="sub">Real headlines from news sites. Claude reads an article you pick and writes a lesson in its own words. The article text is not copied here. Open the original through the link.</p>'
 +'<div class="row">'+Object.keys(NSRC).map(function(k){return btn("nsrc",k,NSRC[k].n,NL.src===k?"y":"g")}).join("")+'</div>'
 +'<div class="row">'+btn("nload","","Load latest headlines","",NL.busy?"disabled":"")+btn("nsearch","","Find by web search instead","g",NL.busy?"disabled":"")+'</div>';
 if(NL.msg)h+='<div class="nl-w">'+esc(NL.msg)+'</div>';
 if(NL.items){var newest=Math.max.apply(null,NL.items.map(function(x){return x.d||0}));var old=newest&&Date.now()-newest>2*864e5;
  h+='<div class="card"><h2>'+esc(s.n)+'</h2><p class="mu">Newest item: '+(newest?esc(nlDay(newest)):"date unknown")+'. Today is '+esc(nlDay(Date.now()))+'.</p>'+(old?'<div class="nl-w">The newest item is older than two days. The connector may serve a saved copy of this feed. Try the web search button.</div>':"");
  NL.items.forEach(function(x,i){h+='<div class="nl-i"><div style="flex:1;min-width:0"><b>'+esc(x.t)+'</b><span class="nl-d">'+(x.d?esc(nlDay(x.d)):"")+'</span></div>'+btn("npick",i,"Open","g")+'</div>'});h+='</div>'}
 if(NL.art){var a=NL.art;h+='<div class="card"><h2>'+esc(a.t)+'</h2><p class="mu"><a target="_blank" rel="noopener" href="'+esc(a.u)+'" style="color:var(--v);font-weight:800">Read the original at '+esc(s.n)+' ↗</a></p>';
  if(!NL.mat)h+='<div class="row">'+btn("nmake","","Create lesson from this article","",NL.busy?"disabled":"")+'</div><p class="mu">Uses your Claude allowance for one article. Written by AI, not reviewed by a teacher.</p>';
  else{var m=NL.mat;h+='<span class="tag">'+esc(m.lvl||"")+'</span><h3>Summary</h3><p>'+esc(m.sum)+'</p><p class="mu">'+esc(m.ja)+'</p><h3>Vocabulary</h3>'+m.vocab.map(function(v,i){var sv=(S.nw||[]).some(function(x){return x.w===v.w&&x.l===m.l});return'<div class="nl-v"><b>'+esc(v.w)+'</b><span>'+esc(v.ja)+'</span><span class="mu">'+esc(v.note)+'</span>'+spk(v.w,m.l)+(sv?'<span class="mu">Saved</span>':btn("nsave",i,"+ Save","g"))+'</div>'}).join("")
   +'<div class="row" style="margin-top:12px">'+btn("nquiz","","Start the questions ("+m.q.length+")")+'</div><p class="mu">AI-written lesson, not reviewed by a native speaker or teacher. Check facts at the original.</p>'}
  h+='</div>'}
 if(!NL.items&&!NL.busy&&!NL.msg)h+='<div class="card"><p class="mu">Choose a site and press Load latest headlines. This works inside claude.ai with the Parallel Search connector connected. Without it, nothing loads.</p></div>';
 return h};
var __nav19=navHTML;navHTML=function(){var s=__nav19();return s.replace(/<button class="nav[^"]*" data-p="src">/,function(m){return navBtn("news","News Lab (preview)",pg==="news"?"on":"")+m})};
})();
