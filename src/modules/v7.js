/* ===== V7: Audio Lab, Claude voice engine (tts capability) ===== */
var TTSNS=null;
try{if(window.claude&&claude.use)claude.use("tts").then(function(t){TTSNS=t||null;if(pg==="audio")render()}).catch(function(){})}catch(e){}
S.set=S.set||{};
var __stopA=stopA;stopA=function(){AUD.tok=(AUD.tok||0)+1;__stopA();try{if(TTSNS)TTSNS.stop()}catch(e){}};
var __say=say;
function sayClaude(text,lang,o){o=o||{};stopA();var tok=AUD.tok,a=accOf(lang),times=o.times||(U.rep===1?3:U.rep===2?99:1),n=0,vc=S.set.cvoice||"buttery";U.pid=text;U.run=true;U.asrc="Claude voice (AI-generated): "+vc+", "+a;
function fin(){if(tok!==AUD.tok)return;U.run=false;U.pid=null;render()}
function go(){if(tok!==AUD.tok)return;TTSNS.speak(text,{voice:vc,rate:Math.min(1.5,Math.max(.7,U.sp||1)),language:a}).then(function(){if(tok!==AUD.tok)return;n++;if(n<times)setTimeout(go,600);else fin()}).catch(function(e){if(tok!==AUD.tok)return;var c=e&&e.code;if(n===0&&(c==="not_granted"||c==="rate_limited"||c==="busy")){U.run=false;U.pid=null;__say(text,lang,o);U.asrc+=" (Claude voice unavailable: "+c+". Browser voice used)";render()}else fin()})}
go();render()}
function sayWith(eng,text,lang,o){if(eng==="claude"&&TTSNS)return sayClaude(text,lang,o);return __say(text,lang,o)}
say=function(text,lang,o){return sayWith(S.set.engine==="claude"?"claude":"browser",text,lang,o)};
A.say2=function(v,t){if(U.pid===t.dataset.t&&U.run)stopA();else sayWith(t.dataset.e,t.dataset.t,t.dataset.l)};
A.aeng=function(v){S.set.engine=v;stopA()};
A.acv=function(v){S.set.cvoice=v};
A.alang=function(v){U.al=v;U.di=0;U.dt="";U.dr=null;stopA()};
A.atr=function(){U.atr=!U.atr};
A.dcheck=function(){var l=U.al||"de",it=AL[l].s[U.di||0],r=dictDiff(l,it.t,U.dt||"");U.dr=r;rec({lang:l,mis:"audio",ok:r.ok===r.n?1:0,n:1,min:.5})};
A.dnext=function(){U.di=((U.di||0)+1)%AL[U.al||"de"].s.length;U.dt="";U.dr=null;stopA()};
var AL={
de:{a:"de-DE",s:[["Ich möchte einen Kaffee, bitte.","I would like a coffee, please."],["Können Sie das bitte noch einmal wiederholen?","Could you please repeat that once more?"],["Am Wochenende fahren wir nach Hamburg.","At the weekend we are driving to Hamburg."],["Wenn ich mehr Zeit hätte, würde ich öfter Sport machen.","If I had more time, I would exercise more often."]],
 p:[["Short or long vowel",[["Bett","/bɛt/","bed"],["Beet","/beːt/","flower bed"]],[["Mitte","/ˈmɪtə/","middle"],["Miete","/ˈmiːtə/","rent"]],[["Stadt","/ʃtat/","city"],["Staat","/ʃtaːt/","state"]],[["offen","/ˈɔfn̩/","open"],["Ofen","/ˈoːfn̩/","oven"]]]]},
en:{a:"en-GB",s:[["Could you send me the report by Friday, please?","Request, polite, business"],["I'd like to schedule a meeting for next week.","Contains “schedule”: GB and US differ"],["The quarterly results were better than we expected.","Stress: QUARterly, reSULTS"],["She said she would call back as soon as she had finished.","Reported speech"]],
 p:[["Vowel length and quality",[["ship","/ʃɪp/","boat"],["sheep","/ʃiːp/","animal"]],[["bat","/bæt/","animal, club"],["bet","/bɛt/","wager"]],[["live (verb)","/lɪv/","to live"],["leave","/liːv/","to go away"]]],["Consonants",[["thin","/θɪn/","not thick"],["sin","/sɪn/","wrongdoing"]]],["British and American",[["schedule","GB /ˈʃɛdjuːl/ · US /ˈskɛdʒuːl/",""],["tomato","GB /təˈmɑːtəʊ/ · US /təˈmeɪtoʊ/",""],["can't","GB /kɑːnt/ · US /kænt/",""]]]]},
it:{a:"it-IT",s:[["Vorrei un caffè, per favore.","I would like a coffee, please."],["Dov'è la stazione?","Where is the station?"],["Mi piace molto la cucina italiana.","I like Italian cooking very much."],["Ieri sera abbiamo mangiato la pizza con i nostri amici.","Last night we ate pizza with our friends."]],
 p:[["Single and double consonants",[["pena","/ˈpena/","pity"],["penna","/ˈpenna/","pen"]],[["caro","/ˈkaro/","dear"],["carro","/ˈkarro/","cart"]],[["sete","/ˈsete/","thirst"],["sette","/ˈsette/","seven"]]]]},
zh:{a:"zh-CN",s:[["你好，我想喝一杯咖啡。","nǐ hǎo, wǒ xiǎng hē yì bēi kāfēi. Hello, I would like a cup of coffee. (你好 is spoken ní hǎo: two third tones in a row)"],["请问，地铁站在哪里？","qǐngwèn, dìtiězhàn zài nǎlǐ? Excuse me, where is the subway station?"],["我明天要去北京。","wǒ míngtiān yào qù Běijīng. I am going to Beijing tomorrow."],["今天天气很好，我们去公园吧。","jīntiān tiānqì hěn hǎo, wǒmen qù gōngyuán ba. The weather is nice today, let's go to the park."]],
 p:[["Four tones on “ma”",[["妈","mā","mother"],["麻","má","hemp"],["马","mǎ","horse"],["骂","mà","to scold"]]],["Tone pair",[["买","mǎi","to buy"],["卖","mài","to sell"]]]]},
ko:{a:"ko-KR",s:[["안녕하세요. 커피 한 잔 주세요.","annyeonghaseyo. keopi han jan juseyo. Hello. One coffee, please."],["화장실이 어디예요?","hwajangsiri eodiyeyo? Where is the restroom? (written 화장실이, spoken [화장시리])"],["한국어를 공부하고 있어요.","hangugeoreul gongbuhago isseoyo. I am studying Korean. (한국어 is spoken [한구거])"],["감사합니다.","gamsahamnida. Thank you. (written 합, spoken [함])"]],
 p:[["Sound changes: written and spoken",[["국물","[궁물] gungmul","soup: ㄱ becomes ㅇ before ㅁ"]],[["합니다","[함니다] hamnida","ㅂ becomes ㅁ before ㄴ"]],[["한국어","[한구거] hangugeo","final ㄱ moves to the next syllable"]],[["좋아요","[조아요] joayo","ㅎ is silent before a vowel"]],[["많이","[마니] mani","ㅎ drops, ㄴ moves on"]],[["읽어요","[일거요] ilgeoyo","ㄱ moves on, ㄹ stays"]]]]}
};
Object.keys(AL).forEach(function(k){AL[k].s=AL[k].s.map(function(x){return{t:x[0],g:x[1]}})});
function dictTok(l,s){s=String(s).toLowerCase().replace(/[.,!?;:"“”„‚'’«»¿¡，。？！、；：]/g," ").replace(/\s+/g," ").trim();return(l==="zh"||l==="ko")?s.replace(/ /g,"").split(""):s.split(" ").filter(Boolean)}
function dictDiff(l,target,typed){var a=dictTok(l,target),b=dictTok(l,typed),m=a.length,n=b.length,d=[],i,j;for(i=0;i<=m;i++){d[i]=[];for(j=0;j<=n;j++)d[i][j]=0}
for(i=m-1;i>=0;i--)for(j=n-1;j>=0;j--)d[i][j]=a[i]===b[j]?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);
var hit=[];i=0;j=0;while(i<m&&j<n){if(a[i]===b[j]){hit[i]=true;i++;j++}else if(d[i+1][j]>=d[i][j+1])i++;else j++}
return{a:a,hit:hit,ok:d[0][0],n:m,typedLen:n}}
function spk2(text,lang,eng,label){var on=U.pid===text&&U.run;return'<button class="btn g" data-a="say2" data-e="'+eng+'" data-t="'+esc(text)+'" data-l="'+lang+'" style="padding:4px 10px">'+(on?"■":"▶")+(label?" "+esc(label):"")+'</button>'}
function engBtns(t,l){var h=spk2(t,l,"browser","Browser");if(TTSNS)h+=" "+spk2(t,l,"claude","Claude");return h}
P.audio=function(){var l=U.al||"de",D=AL[l],a=l==="en"?accOf("en"):D.a,vs=vlist(a),cur=pickV(a),eng=S.set.engine==="claude"&&TTSNS?"claude":"browser";
var h='<h1>Audio Lab</h1><p class="sub">Listen, compare voices, read along, write what you hear. All speech here is generated by a computer voice. It is not a native speaker and it can mispronounce.</p>';
h+='<div class="row">'+LGS.map(function(x){return btn("alang",x,LG[x].n,l===x?"y":"g")}).join("")+'</div>';
h+='<div class="card"><h2>Voice</h2><div class="row"><span class="mu">Engine for all play buttons:</span>'+btn("aeng","browser","Browser voice",eng==="browser"?"y":"g")+(TTSNS?btn("aeng","claude","Claude voice",eng==="claude"?"y":"g"):'<span class="tag">Claude voice: not available in this view</span>')+'</div>';
if(TTSNS&&eng==="claude")h+='<div class="row">'+["buttery","airy","glassy","rounded"].map(function(v){return btn("acv",v,v,(S.set.cvoice||"buttery")===v?"y":"g")}).join("")+'</div><p class="mu">Claude voices are not tuned per language. The platform says a non-English voice may sound alike for all names. Compare with the browser voice in the rows below.</p>';
h+='<p class="mu">Browser voices for '+a+': '+(vs.length?vs.length+' found, active: <b>'+esc(cur?cur.name:"")+'</b> ('+(cur&&cur.localService?"on device":"online")+')':'<b>none installed</b>. The device will fall back to another language, which sounds wrong. Install a '+esc(LG[l].n)+' voice in your system settings.')+'</p>'+audioBar(l)+'</div>';
h+='<div class="card"><div class="row" style="margin:0 0 6px"><h2 class="sp" style="margin:0">Sentences</h2>'+btn("atr","",U.atr?"Hide transcript":"Show transcript","g")+'</div>'+D.s.map(function(x,i){return'<div class="chk"><div style="flex:none">'+engBtns(x.t,l)+'</div><div class="sp">'+(U.atr?'<div style="font-size:18px">'+esc(x.t)+'</div>'+(x.n?'<div class="mu">'+esc(x.n)+'</div>':'')+'<div class="mu">'+esc(x.g)+'</div>':'<div class="mu">Sentence '+(i+1)+' · transcript hidden</div>')+'</div></div>'}).join("")+'<p class="mu">Tip: listen once without the transcript, then show it and listen again at 0.75×.</p></div>';
D.p.forEach(function(g){h+='<div class="card"><h2>'+esc(g[0])+'</h2>';g.slice(1).forEach(function(set){h+='<div class="ex">'+set.map(function(it){return'<div class="row" style="margin:4px 0"><span style="min-width:90px;font-size:18px;font-weight:700">'+esc(it[0])+'</span><span class="mu sp">'+esc(it[1])+(it[2]?' · '+esc(it[2]):'')+'</span>'+engBtns(String(it[0]).replace(/ \(.*\)$/,""),l)+'</div>'}).join("")+'</div>'});h+='</div>'});
h+='<p class="mu">Notation (IPA, pinyin, romanisation) was written by Claude and not checked by a phonetics expert. Spoken forms of the Korean words follow the standard pronunciation rules.</p>';
var di=U.di||0,it=D.s[di],r=U.dr;
h+='<div class="card"><h2>Dictation</h2><p class="mu">Sentence '+(di+1)+' of '+D.s.length+'. Listen, then type exactly what you hear'+(l==="zh"?" in Chinese characters":l==="ko"?" in Hangul":"")+'. Punctuation and capital letters are ignored.</p><div class="row">'+engBtns(it.t,l)+'</div><textarea data-u="dt" rows="2" placeholder="Type here…">'+esc(U.dt||"")+'</textarea><div class="row" style="margin-top:10px">'+btn("dcheck","","Check","")+btn("dnext","","Next sentence","g")+'</div>';
if(r){h+='<div class="ex"><b>'+r.ok+' of '+r.n+' '+(l==="zh"||l==="ko"?"characters":"words")+' matched.</b><div style="font-size:19px;margin-top:6px">'+r.a.map(function(t,i){return'<span style="padding:1px 4px;border-radius:6px;margin-right:'+((l==="zh"||l==="ko")?0:6)+'px;background:'+(r.hit[i]?"#E4F6EF":"#FDE7F0")+'">'+esc(t)+'</span>'}).join("")+'</div><div class="mu" style="margin-top:6px">Green: found in your text, in order. Pink: missing or wrong. If the voice read something different from this text, the voice made the mistake. Then tell me which sentence.</div></div>'}
return h+'</div>'};
var __navHTML=navHTML;navHTML=function(){var s=__navHTML();return s.replace(/<button class="nav[^"]*" data-p="src">/,function(m){return navBtn("audio","Audio Lab",pg==="audio"?"on":"")+m})};
