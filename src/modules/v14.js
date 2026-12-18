/* ===== V14: Visual learning prototype (phase 3) =====
   1. Word network + missing-field markers + 3 original SVG illustrations in the Vocabulary Plus entry.
   2. Skills Lab page (preview): reading structure map, conversation flowchart, writing structure + exercises.
   All example sentences are AI-written and not reviewed by a native speaker. */
(function(){var st=document.createElement("style");st.textContent=
".vnw{margin:14px 0;padding:14px;border:1px solid var(--bd,#E3E5EA);border-radius:16px;background:#fff}"
+".nw{display:flex;flex-direction:column;align-items:center}.nw-row{display:flex;align-items:center;justify-content:center;width:100%}"
+".nw-stem{background:#9AA0AE;flex:none}.nw-stem.v{width:2px;height:16px}.nw-stem.h{height:2px;width:22px}"
+".nw-g{flex:1 1 0;min-width:0;padding:10px 12px;border-radius:14px;box-sizing:border-box;max-width:100%}.nw-co{width:100%;background:#D4F0D8}.nw-sy{background:#D6E8FF}.nw-an{background:#FFD9D9}.nw-re{width:100%;background:#EEF0F3}"
+".nw-l{font-size:12px;font-weight:600;letter-spacing:.04em;color:#3D4150;margin-bottom:6px}.nw-c{flex:none;max-width:40%;padding:12px 16px;border-radius:14px;background:#E4F1FD;border:2px solid #2F6FB8;text-align:center;line-height:1.3}"
+".nw-n{display:inline-block;margin:3px 4px 3px 0;padding:4px 10px;border-radius:999px;background:#fff;border:1px solid #C9CCD6;font:inherit;font-size:14px;color:#16181D}button.nw-n{cursor:pointer;border-color:#2F6FB8;text-decoration:underline;text-decoration-color:#9CBDE3}.nw-empty{border-style:dashed;color:#5B6070;background:transparent}"
+".nw-leg{margin-top:10px;font-size:12px;color:#5B6070}"
+"@media(max-width:640px){.nw-row{flex-direction:column}.nw-row .nw-g{width:100%;flex:none}.nw-stem.h{width:2px;height:16px}.nw-c{max-width:100%}}"
+".vs:has(>.vs-t){display:block;padding:0;font-size:inherit;line-height:inherit;border-radius:0}"
+".vmiss{display:flow-root;margin:8px 0;padding:10px 12px;border:1.5px dashed #C9CCD6;border-radius:10px;font-size:13px;color:#5B6070}"
+".vill{float:right;margin:0 0 8px 12px;width:150px;max-width:36%}.vill svg{width:100%;height:auto;display:block}"
+".sk-map{display:flex;flex-direction:column;align-items:center;margin:10px 0}.sk-top{max-width:100%;padding:12px 16px;border-radius:14px;background:#E4F1FD;border:1px solid #2F6FB8;text-align:center}"
+".sk-kids{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%;border-top:2px solid #9AA0AE;padding-top:14px;margin-top:0}"
+".sk-kid{flex:1 1 150px;min-width:0;max-width:240px;text-align:left;padding:10px 12px;border-radius:12px;border:2px solid transparent;font:inherit;font-size:13px;line-height:1.35;color:#16181D;cursor:pointer}.sk-kid.on{border-color:#16181D}.sk-kid b{display:block;font-size:12px}"
+".sk-sent{display:flex;gap:10px;align-items:flex-start;padding:6px 0;border-top:1px solid #E3E5EA}.sk-no{flex:none;min-width:34px;text-align:center;padding:2px 0;border-radius:8px;font-size:12px;font-weight:600}"
+".sk-flow{display:flex;flex-wrap:wrap;align-items:flex-start;gap:8px;margin:10px 0}.sk-st{flex:1 1 150px;min-width:0;padding:10px 12px;border-radius:12px;background:#fff;border:1px solid #C9CCD6;font-size:13px;line-height:1.35}.sk-st b{display:block;font-size:12px;color:#5B6070}"
+".sk-st.dec{background:#FBE6A8;border-color:#8A6A00}.sk-st.on{border:2px solid #16181D}.sk-ar{align-self:flex-start;margin-top:12px;color:#5B6070}"
+".sk-line{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid #E3E5EA}.sk-who{flex:none;width:58px;font-size:11px;font-weight:600;color:#5B6070;padding-top:6px}"
+".sk-wr{display:flex;flex-wrap:wrap;gap:8px;align-items:stretch;margin:10px 0}.sk-wr>div{flex:1 1 180px;min-width:0;padding:12px;border-radius:12px;font-size:13px;line-height:1.4}.sk-wr b{display:block;font-size:14px;margin-bottom:4px}"
+".sk-fix{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.sk-fix>div{flex:1 1 220px;min-width:0;padding:10px 12px;border-radius:10px;background:#fff}"
;document.head.appendChild(st)})();

/* ---------- 1. Word network ---------- */
var VPIL={
 Fortschritt:'<svg role="img" aria-label="Fortschritt: ansteigende Stufen mit Fahne" viewBox="0 0 300 220"><rect width="300" height="220" rx="16" fill="#E4F1FD"/><path d="M30 190 H90 V150 H130 V110 H170 V70 H210 V190 Z" fill="#fff" stroke="#2F6FB8" stroke-width="3" stroke-linejoin="round"/><path d="M210 70 V30" stroke="#2F6FB8" stroke-width="3" stroke-linecap="round"/><path d="M210 30 L250 42 L210 54 Z" fill="#C2551F"/><path d="M60 168 L110 128 L150 88 L190 48" fill="none" stroke="#C2551F" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/><rect x="14" y="190" width="272" height="4" rx="2" fill="#2F6FB8"/></svg>',
 Entscheidung:'<svg role="img" aria-label="Entscheidung: ein Weg teilt sich in zwei Richtungen" viewBox="0 0 300 220"><rect width="300" height="220" rx="16" fill="#FBE6A8"/><path d="M150 200 V120 M150 120 L80 50 M150 120 L220 50" fill="none" stroke="#8A6A00" stroke-width="10" stroke-linecap="round"/><path d="M150 200 V120 M150 120 L80 50 M150 120 L220 50" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 12"/><path d="M80 50 l-4 14 M80 50 l14 -4 M220 50 l4 14 M220 50 l-14 -4" stroke="#16181D" stroke-width="4" stroke-linecap="round"/><circle cx="150" cy="120" r="8" fill="#C2551F"/></svg>',
 Herausforderung:'<svg role="img" aria-label="Herausforderung: ein Berg mit Fahne am Gipfel" viewBox="0 0 300 220"><rect width="300" height="220" rx="16" fill="#E1F5E4"/><path d="M20 190 L110 70 L150 120 L200 40 L285 190 Z" fill="#fff" stroke="#2E7D3A" stroke-width="3" stroke-linejoin="round"/><path d="M200 40 V12" stroke="#2E7D3A" stroke-width="3" stroke-linecap="round"/><path d="M200 12 L232 22 L200 32 Z" fill="#C2551F"/><path d="M200 40 L180 70 L195 78 L175 105" fill="none" stroke="#2E7D3A" stroke-width="2" stroke-dasharray="4 5"/></svg>'
};
function vpFind(name){var n=String(name).replace(/^(der|die|das)\s+/i,"").toLowerCase();for(var k=0;k<VP.length;k++)if(VP[k].w.toLowerCase()===n)return k;return -1}
function nwNodes(list,cur,empty){if(!list.length)return'<span class="nw-n nw-empty">'+empty+'</span>';
 return list.map(function(t){var k=vpFind(t);return k>=0&&k!==cur?'<button class="nw-n" data-a="vopen" data-v="'+k+'" aria-label="Open entry '+esc(t)+'">'+esc(t)+'</button>':'<span class="nw-n">'+esc(t)+'</span>'}).join("")}
function vpNet(i){var e=VP[i];
 return'<div class="vnw"><div class="vh">Word network</div><div class="nw">'
 +'<div class="nw-g nw-co" role="group" aria-label="Collocations"><div class="nw-l">Collocations</div>'+nwNodes(e.co,i,"none in the data")+'</div><div class="nw-stem v"></div>'
 +'<div class="nw-row"><div class="nw-g nw-sy" role="group" aria-label="Synonyms"><div class="nw-l">≈ Synonyms</div>'+nwNodes(e.sy,i,"none in the data")+'</div><div class="nw-stem h"></div>'
 +'<div class="nw-c"><b>'+esc(e.d)+'</b><br><span class="mu">'+esc(e.ja.split("、")[0])+'</span></div><div class="nw-stem h"></div>'
 +'<div class="nw-g nw-an" role="group" aria-label="Opposites"><div class="nw-l">≠ Opposites</div>'+nwNodes(e.an,i,"none in the data")+'</div></div><div class="nw-stem v"></div>'
 +'<div class="nw-g nw-re" role="group" aria-label="Related words"><div class="nw-l">Related</div>'+nwNodes(e.rel,i,"none in the data")+'</div></div>'
 +'<div class="nw-leg">Built from the entry fields. Underlined words open their own entry. Words not in the 69 entries are shown without a link. AI-written, not reviewed by a native speaker.</div></div>'}
A.vopen=function(v){U.vk=+v};
var __vpEntry14=vpEntry;
vpEntry=function(i){var e=VP[i],h=__vpEntry14(i),jl='<p><b>'+esc(e.ja)+'</b> · '+esc(e.en)+'</p>';
 var miss='<div class="vmiss"><b>German definition:</b> not yet added. It will be shown after it has been checked against a dictionary.</div>';
 var il=VPIL[e.w]?'<div class="vill">'+VPIL[e.w]+'</div>':"";
 if(h.indexOf(jl)>=0)h=h.replace(jl,il+jl+miss);
 var eh='<div class="vh">Examples (AI-written, not from a corpus)</div>';
 var gi=h.indexOf('<div class="vgrid">'),ei=h.indexOf(eh);
 if(ei>=0){var net=vpNet(i),exh='<div class="vh">Examples (AI-written, not from a corpus) · '+e.ex.length+' of the planned 5 to 10</div>';
  h=(gi>=0&&gi<ei)?h.slice(0,gi)+net+exh+h.slice(ei+eh.length):h.replace(eh,net+exh)}
 return h};

/* ---------- 2. Skills Lab ---------- */
var SKC=[["#D6E8FF","#2F6FB8"],["#D4F0D8","#2E7D3A"],["#FBE6A8","#8A6A00"],["#FFCFE3","#B02A67"],["#CDEFEC","#16786F"],["#FFD9C7","#C2551F"],["#E6D9FA","#6B46B8"],["#EEF0F3","#3D4150"]];
var SKR=[
 {r:[1,6],de:"Einleitung",t:"Introduction",s:"AI is one of the biggest changes of our time. It touches the whole society. People ask how it will affect their jobs. Views differ. Past technology has changed work before, but the speed is new.",ja:"導入。AIは社会全体に及ぶ。職場への影響が問い。過去との違いは速度。"},
 {r:[7,12],de:"Was Programme können",t:"What the programs can do",s:"Programs take over routine tasks and save time. Work that needs creativity, responsibility and social skills stays human. Decisions should not be left to the technology alone.",ja:"プログラムは定型業務を担う。創造性・責任・対人能力は人間に残る。判断は技術任せにしない。"},
 {r:[13,19],de:"Folgen für Unternehmen",t:"Consequences for companies",s:"Companies must redefine requirements and offer training. Flexible people with new skills have better long-term chances. Some firms invest in training, others do not. Well-trained staff work more reliably.",ja:"企業は要件を見直し研修を行う。柔軟で学ぶ人に長期的な利点。研修は企業ごとに差がある。"},
 {r:[20,32],de:"Beispiel: Versicherung in Köln",t:"Example: an insurance company in Cologne",s:"A program pre-sorts customer requests. Staff first feared job losses; management said tasks would shift. Waiting times fell and satisfaction rose, but the work became more demanding. Two employees see it differently. Regular talks build trust.",ja:"事例。問い合わせの仕分けプログラム。待ち時間は短縮、仕事は高度化。意見は割れ、対話の場で信頼を築く。"},
 {r:[33,40],de:"Bildung",t:"Education",s:"Students let programs write texts, which makes grading hard. Some universities use oral exams; others teach the use of the tools. Students should check results critically and know the limits.",ja:"教育。学生がプログラムで文章を作り、評価が難しい。口頭試験や、使い方を教える対応。"},
 {r:[41,44],de:"Politik",t:"Politics and administration",s:"Measures are being examined to make the change socially acceptable. There is no complete solution yet. Education and employment stay closely linked.",ja:"政治・行政。対策を検討中で、包括的な解決策はまだない。教育と雇用は密接。"},
 {r:[45,48],de:"Verstehen und Ziel",t:"Understanding and the goal",s:"Understanding the tools takes time, patience and the willingness to make mistakes. The goal is not to stop the technology but to improve the conditions under which people and machines work together.",ja:"理解には時間と失敗する覚悟が要る。目標は技術を止めることではなく、協働の条件を良くすること。"},
 {r:[49,51],de:"Fazit",t:"Conclusion",s:"The changes are neither only an opportunity nor only a danger. Those who learn to understand the technology gain room to decide about their own work, and need their own judgement.",ja:"結論。変化は好機でも脅威でもない。技術を理解し、自分の判断を持つことが要点。"}];
function skReading(){var sel=U.skn==null?0:U.skn,sec=SKR[sel],c=SKC[sel];
 var kids=SKR.map(function(s,i){return'<button class="sk-kid'+(i===sel?" on":"")+'" style="background:'+SKC[i][0]+'" data-a="skn" data-v="'+i+'" aria-pressed="'+(i===sel)+'"><b style="color:'+SKC[i][1]+'">S'+s.r[0]+'–'+s.r[1]+'</b>'+esc(s.de)+'</button>'}).join("");
 var sents=VP_LONG.slice(sec.r[0]-1,sec.r[1]).map(function(t,k){var n=sec.r[0]+k;return'<div class="sk-sent"><span class="sk-no" style="background:'+c[0]+';color:'+c[1]+'">S'+n+'</span><button class="btn g sm" data-a="say2" data-e="'+vpEng()+'" data-t="'+esc(t)+'" data-l="de" aria-label="Play sentence '+n+'">▶</button><span>'+esc(t)+'</span></div>'}).join("");
 return'<div class="card"><h2 style="margin-top:0">Reading: structure map</h2><p class="mu">Text: “Künstliche Intelligenz am Arbeitsplatz” (the long text in Vocabulary Plus, 51 sentences). Tap a part to see its sentences. The grouping and the summaries were made by Claude from the text. They have not been checked by a teacher.</p>'
 +'<div class="sk-map"><div class="sk-top"><b>Künstliche Intelligenz am Arbeitsplatz</b><br><span class="mu">51 sentences · 8 parts</span></div><div class="nw-stem v"></div><div class="sk-kids">'+kids+'</div></div>'
 +'<div class="card" style="background:'+c[0]+'"><div class="row"><h3 style="margin:0">'+esc(sec.de)+'</h3><span class="tag">S'+sec.r[0]+'–S'+sec.r[1]+'</span></div><p>'+esc(sec.s)+'</p><p class="mu">'+esc(sec.ja)+'</p></div>'
 +'<div>'+sents+'</div><p class="mu" style="margin-top:10px">Questions about the text are in Vocabulary Plus, tab Practice.</p><div class="row">'+btn("skgo","vplus","Open Vocabulary Plus","g")+'</div></div>'}
A.skn=function(v){U.skn=+v};
A.skgo=function(v){nav(v)};

var SKD={
 free:[["Clerk","Guten Tag, was kann ich für Sie tun?","こんにちは、ご用件は何でしょうか。"],["You","Ich möchte einen Termin vereinbaren.","予約を取りたいのですが。"],["Clerk","Am Dienstag um 10 Uhr ist noch etwas frei. Passt Ihnen das?","火曜の10時なら空いています。ご都合はいかがですか。"],["You","Ja, das passt gut.","はい、大丈夫です。"],["Clerk","Dann bis Dienstag!","では火曜日に。"]],
 busy:[["Clerk","Guten Tag, was kann ich für Sie tun?","こんにちは、ご用件は何でしょうか。"],["You","Ich möchte einen Termin vereinbaren.","予約を取りたいのですが。"],["Clerk","Leider ist nichts frei. Wie wäre es am Mittwoch?","あいにく空きがありません。水曜日はいかがですか。"],["You","Mittwoch geht auch.","水曜でも大丈夫です。"],["Clerk","Dann bis Mittwoch!","では水曜日に。"]]};
function skConv(){var p=U.skp||"free",L=SKD[p];
 var steps=[["1 Greeting","挨拶"],["2 Request","用件"],["3 Is a slot free?","空きは？"],["4 Confirm","確認"],["5 Close","結び"]];
 var fl=steps.map(function(s,i){return(i?'<span class="sk-ar" aria-hidden="true">→</span>':"")+'<div class="sk-st'+(i===2?" dec":"")+'"><b>'+s[0]+'</b>'+s[1]+'<div style="margin-top:4px">„'+esc(L[i][1])+'“</div>'+(i===2?'<div class="row" style="margin-top:6px">'+btn("skp","free","yes","free"===p?"y":"g")+btn("skp","busy","no","busy"===p?"y":"g")+'</div>':"")+'</div>'}).join("");
 var lines=L.map(function(x){return'<div class="sk-line"><span class="sk-who">'+x[0]+'</span><button class="btn g sm" data-a="say2" data-e="'+vpEng()+'" data-t="'+esc(x[1])+'" data-l="de" aria-label="Play">▶</button><div><div>'+esc(x[1])+'</div><div class="mu">'+esc(x[2])+'</div></div></div>'}).join("");
 var alt=[["Formal","Hätten Sie einen Termin frei?"],["Informal","Hast du Zeit am Dienstag?"],["Declining","Leider geht das bei mir nicht."]].map(function(a){return'<span class="nw-n"><span class="mu">'+a[0]+':</span> '+esc(a[1])+'</span>'}).join("");
 return'<div class="card"><h2 style="margin-top:0">Conversation: making an appointment</h2><p class="mu">The flow shows who says what, and where the talk can branch. Choose “yes” or “no” at step 3 to see each path. The dialogue is AI-written and has not been reviewed by a native speaker.</p>'
 +'<div class="sk-flow">'+fl+'</div><div>'+lines+'</div><div class="vh">Other ways to say step 2 and step 3</div><div>'+alt+'</div><div class="row" style="margin-top:12px">'+btn("skq","conv","Practice: choose the reply","y")+'</div></div>'}
A.skp=function(v){U.skp=v};

function skWriting(){var st=[["1 Introduction","Name the topic and your position.","Heutzutage … · Immer mehr Menschen …","#D6E8FF"],["2 Argument","Claim, evidence, example.","Einerseits … · Ein Beispiel dafür ist …","#D4F0D8"],["3 Counter-argument","Name the other side and answer it.","Zwar …, aber … · Dagegen spricht …","#FBE6A8"],["4 Conclusion","Sum up and look ahead.","Zusammenfassend lässt sich sagen, dass …","#FFCFE3"]];
 var fl=st.map(function(s,i){return(i?'<span class="sk-ar" aria-hidden="true">→</span>':"")+'<div style="background:'+s[3]+'"><b>'+s[0]+'</b>'+s[1]+'<div class="mu" style="margin-top:6px">'+esc(s[2])+'</div></div>'}).join("");
 return'<div class="card"><h2 style="margin-top:0">Writing: opinion essay (Erörterung)</h2><p class="mu">Four parts, in this order. The phrases are common set expressions, not copied from a textbook. Example and exercises are AI-written and have not been reviewed by a native speaker.</p>'
 +'<div class="sk-wr">'+fl+'</div><div class="vh">Correcting a sentence</div><div class="sk-fix"><div style="border:1.5px solid #C2551F"><div class="mu">Error</div>Ich glaube, dass er <u>kommt</u> morgen.</div><span aria-hidden="true">→</span><div style="border:1.5px solid #2E7D3A"><div class="mu">Correct</div>Ich glaube, dass er morgen <b>kommt</b>.</div></div><p class="mu">In a dass-clause the finite verb goes to the end.</p>'
 +'<div class="row" style="margin-top:12px">'+btn("skq","wr","Practice: word order and phrases","y")+'</div></div>'}
var SKQ={
 conv:[["Guten Tag, was kann ich für Sie tun?","Ich möchte einen Termin vereinbaren.","Danke, bis Dienstag!|Das passt gut.|Leider nicht.","The clerk opens the talk, so you state your request."],
  ["Leider ist nichts frei. Wie wäre es am Mittwoch?","Mittwoch geht auch.","Ich möchte einen Termin vereinbaren.|Guten Tag, was kann ich für Sie tun?|Dann bis Dienstag!","The clerk offers an alternative, so you accept or decline it."],
  ["Am Dienstag um 10 Uhr ist noch etwas frei. Passt Ihnen das?","Ja, das passt gut.","Guten Tag!|Ich möchte einen Termin vereinbaren.|Leider ist nichts frei.","This is a yes/no question about the offered slot."],
  ["Which sentence is formal?","Hätten Sie einen Termin frei?","Hast du Zeit am Dienstag?|Hast du einen Termin frei?|Hast du heute Zeit?","Sie and the subjunctive hätten make it formal; du is informal."]],
 wr:[["dass-clause: which sentence is correct?","Ich glaube, dass er morgen kommt.","Ich glaube, dass er kommt morgen.|Ich glaube, dass kommt er morgen.|Ich glaube, er dass morgen kommt.","In a dass-clause the finite verb goes to the end."],
  ["weil-clause: which sentence is correct?","Ich bleibe zu Hause, weil ich krank bin.","Ich bleibe zu Hause, weil ich bin krank.|Ich bleibe zu Hause, weil bin ich krank.|Ich bleibe zu Hause, weil krank ich bin.","weil sends the finite verb to the end."],
  ["Zwar … aber: which sentence is correct?","Zwar ist das Programm schnell, aber es macht Fehler.","Zwar das Programm ist schnell, aber es macht Fehler.|Zwar ist das Programm schnell, aber macht es Fehler.|Zwar das Programm schnell ist, aber es macht Fehler.","After Zwar the verb is in second place; aber does not change the word order of its clause."],
  ["Which sentence fits the start of the conclusion?","Zusammenfassend lässt sich sagen, dass die Technik Chancen und Risiken hat.","Einerseits ist die Technik schnell.|Ein Beispiel dafür ist eine Versicherung.|Heutzutage nutzen viele Menschen Programme.","Zusammenfassend … announces a summary. The other phrases belong to the introduction, argument or example."]]};
A.skq=function(v){startQ(SKQ[v].map(function(x){return{q:x[0],o:shuf([x[1]].concat(x[2].split("|"))),a:x[1],e:x[3],l:"de",say:x[1],sl:"de"}}),"skl","de")};
A.skt=function(v){U.sk=v};
P.skl=function(){if(U.q&&U.q.mis==="skl")return'<h1>Skills Lab</h1><div class="row">'+btn("qagain","","← Back","g")+'</div>'+quizHTML();
 var t=U.sk||"read";
 return'<h1>Skills Lab <span class="tag">Preview</span></h1><p class="sub">A prototype of visual lessons for reading, conversation and writing, in German. It is a test of the layout. More lessons will follow if the format works for you.</p>'
 +'<div class="row">'+btn("skt","read","Reading","read"===t?"y":"g")+btn("skt","conv","Conversation","conv"===t?"y":"g")+btn("skt","wr","Writing","wr"===t?"y":"g")+'</div>'
 +(t==="read"?skReading():t==="conv"?skConv():skWriting())};
var __navHTML14=navHTML;navHTML=function(){var s=__navHTML14();return s.replace(/<button class="nav[^"]*" data-p="src">/,function(m){return navBtn("skl","Skills Lab (preview)",pg==="skl"?"on":"")+m})};
