/* ===== V15: g3 (word order) and g4 (subordinate clauses) get the same blocks as the other German grammar topics:
   sentence analysis in colour (9 roles), step by step, wrong/right table, and a role-labelling exercise.
   Colours follow the existing grammar pages (subject blue, finite verb pink, conjunction orange, participle green).
   AI-written, not checked against Duden or grammis, not reviewed by a native speaker. */
(function(){var st=document.createElement("style");st.textContent=
".sa-s{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--bd,#E3E5EA)}.sa-s:first-child{border-top:0}"
+".sa-n{flex:none;width:26px;height:26px;border-radius:13px;background:#16181D;color:#fff;font-size:12px;font-weight:600;line-height:26px;text-align:center}"
+".sa-b{min-width:0;flex:1}.sa-g{display:flex;flex-wrap:wrap;gap:14px 14px}.sa-c{display:flex;flex-direction:column;gap:6px;min-width:0}"
+".sa-cl{padding-top:4px;font-size:11px;line-height:14px;font-weight:600}.sa-w{display:flex;flex-wrap:wrap;gap:4px;align-items:flex-start}"
+".sa-t{display:flex;flex-direction:column;align-items:center;gap:3px;font:inherit;border:2px solid transparent;border-radius:8px;padding:0;background:none;color:#16181D}"
+"button.sa-t{cursor:pointer}.sa-x{padding:5px 9px;border-radius:6px 6px 0 0;font-size:16px;line-height:22px;border-bottom:3px solid transparent}"
+".sa-r{font-size:11px;line-height:14px;font-weight:600;min-height:14px}.sa-leg{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px;font-size:12px;color:#3D4150}.sa-leg i{display:inline-block;width:18px;height:12px;border-radius:3px 3px 0 0;vertical-align:-1px;margin-right:6px;border-bottom:3px solid transparent}"
+".ra-pal{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.ra-pal button{font:inherit;font-size:13px;padding:6px 12px;border-radius:999px;border:1px solid #C9CCD6;background:#fff;color:#16181D;cursor:pointer}.ra-pal button i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px}"
;document.head.appendChild(st)})();

var R15={S:["#dbeafe","#1F5A9E","Subjekt 主語"],FV:["#fde2e4","#B3363F","finites Verb 定動詞"],V:["#e1f5e4","#2E7D3A","weiteres Verb 分詞"],INF:["#CDEFEC","#16786F","Infinitiv 不定詞"],AKK:["#FFF1B8","#7A6200","Akkusativ 直接目的語"],DAT:["#E6D9FA","#6B46B8","Dativ 間接目的語"],KONJ:["#ffe3c2","#A65A00","Konjunktion 接続詞"]};
var CL15={main:["#5B6070","solid","#3D4150","Hauptsatz 主文"],sub:["#7C6FD6","dashed","#4A3FAD","Nebensatz 従属節"],inf:["#16786F","dotted","#16786F","Infinitivgruppe 不定詞句"]};
function r15n(r){var n=R15[r][2];return n.slice(0,n.lastIndexOf(" "))}
/* sentences: g = clause groups; w = [text, role|null] */
var RSET={
 g3:[
  {de:"Heute gehe ich ins Kino.",ja:"今日は映画に行く。1番目が主語以外のとき、動詞は2番目で主語はそのあと。",g:[{k:"main",w:[["Heute",null],["gehe","FV"],["ich","S"],["ins Kino.",null]]}]},
  {de:"Ich habe gestern meinem Bruder ein Buch gegeben.",ja:"私は昨日、弟に本をあげた。定動詞 habe は2番目、過去分詞 gegeben は文末（枠構造）。",g:[{k:"main",w:[["Ich","S"],["habe","FV"],["gestern",null],["meinem Bruder","DAT"],["ein Buch","AKK"],["gegeben.","V"]]}]},
  {de:"Kannst du mir das Salz geben?",ja:"塩を取ってくれる？ Ja/Nein-疑問文は動詞が1番目、不定詞は文末。",g:[{k:"main",w:[["Kannst","FV"],["du","S"],["mir","DAT"],["das Salz","AKK"],["geben?","INF"]]}]}],
 g4:[
  {de:"Ich glaube, dass er morgen kommt.",ja:"彼は明日来ると思う。副文では定動詞 kommt が文末。",g:[{k:"main",w:[["Ich","S"],["glaube,","FV"]]},{k:"sub",w:[["dass","KONJ"],["er","S"],["morgen",null],["kommt.","FV"]]}]},
  {de:"Weil es regnet, bleibe ich zu Hause.",ja:"雨が降っているので、私は家にいる。副文が先に来ると、主文は動詞 bleibe から始まる。",g:[{k:"sub",w:[["Weil","KONJ"],["es","S"],["regnet,","FV"]]},{k:"main",w:[["bleibe","FV"],["ich","S"],["zu Hause.",null]]}]},
  {de:"Ich weiß nicht, ob sie das Buch gelesen hat.",ja:"彼女がその本を読んだか分からない。分詞 gelesen のあと、助動詞 hat が最後。",g:[{k:"main",w:[["Ich","S"],["weiß","FV"],["nicht,",null]]},{k:"sub",w:[["ob","KONJ"],["sie","S"],["das Buch","AKK"],["gelesen","V"],["hat.","FV"]]}]},
  {de:"Wenn du mir das Buch gibst, lese ich es heute.",ja:"その本をくれたら、今日それを読む。副文のあと、主文は動詞 lese から始まる。",g:[{k:"sub",w:[["Wenn","KONJ"],["du","S"],["mir","DAT"],["das Buch","AKK"],["gibst,","FV"]]},{k:"main",w:[["lese","FV"],["ich","S"],["es","AKK"],["heute.",null]]}]}]};

function saWord(w){var r=w[1];if(!r)return'<div class="sa-t"><div class="sa-x">'+esc(w[0])+'</div><div class="sa-r">&nbsp;</div></div>';
 var c=R15[r];return'<div class="sa-t"><div class="sa-x" style="background:'+c[0]+';border-bottom-color:'+c[1]+'">'+esc(w[0])+'</div><div class="sa-r" style="color:'+c[1]+'">'+esc(r15n(r))+'</div></div>'}
function saClause(g){var c=CL15[g.k];return'<div class="sa-c"><div class="sa-cl" style="border-top:4px '+c[1]+' '+c[0]+';color:'+c[2]+'">'+c[3]+'</div><div class="sa-w">'+g.w.map(saWord).join("")+'</div></div>'}
function saSent(s,i){return'<div class="sa-s"><div class="sa-n">'+(i+1)+'</div><div class="sa-b"><div class="sa-g">'+s.g.map(saClause).join("")+'</div><div class="mu" style="margin-top:6px">'+esc(s.ja)+' '+spk(s.de,"de")+'</div></div></div>'}
function saLegend(){return'<div class="sa-leg">'+Object.keys(R15).map(function(k){return'<span><i style="background:'+R15[k][0]+';border-bottom-color:'+R15[k][1]+'"></i>'+R15[k][2]+'</span>'}).join("")
 +'<span><i style="background:#fff;border:0;border-top:4px solid #5B6070;height:0;border-radius:0"></i>Hauptsatz 主文（実線）</span><span><i style="background:#fff;border:0;border-top:4px dashed #7C6FD6;height:0;border-radius:0"></i>Nebensatz 従属節（破線）</span></div>'}
function saBlock(k){return'<div class="card"><h2>Sentence analysis</h2><p class="mu">語に色と名前を付けて、文の骨組みを見ます。色だけでなく、語の下の文字でも役割が分かります。</p>'+RSET[k].map(saSent).join("")+saLegend()+'</div>'}

/* role-labelling exercise */
function raState(k){if(!U.ra||U.ra.k!==k)U.ra={k:k,i:0,sel:{},pick:null,chk:false};return U.ra}
function raToks(s){var t=[];s.g.forEach(function(g){g.w.forEach(function(w){t.push(w)})});return t}
function raHTML(k){var L=RSET[k],st=raState(k),s=L[st.i],T=raToks(s),ok=0;
 var toks=T.map(function(w,j){var a=st.sel[j],want=w[1]||"none",good=st.chk?((a||"none")===want):null;if(good)ok++;
  var bg=a&&a!=="none"?R15[a][0]:"#fff",bd=st.chk?(good?"#2E7D3A":"#B3363F"):(st.pick===j?"#16181D":"#C9CCD6");
  var lbl=a?(a==="none"?"other":r15n(a)):"?";if(st.chk&&!good)lbl+=" → "+(want==="none"?"other":r15n(want));
  return'<button class="sa-t" data-a="rapick" data-v="'+j+'" aria-pressed="'+(st.pick===j)+'" aria-label="Word '+esc(w[0])+'"><div class="sa-x" style="background:'+bg+';border:2px solid '+bd+';border-bottom-width:3px">'+esc(w[0])+'</div><div class="sa-r" style="color:'+(st.chk&&!good?"#B3363F":"#3D4150")+'">'+esc(lbl)+'</div></button>'}).join("");
 var pal=Object.keys(R15).map(function(r){return'<button data-a="rapal" data-v="'+r+'"><i style="background:'+R15[r][0]+';border-bottom:3px solid '+R15[r][1]+'"></i>'+esc(r15n(r))+'</button>'}).join("")+'<button data-a="rapal" data-v="none">other</button>';
 var res=st.chk?'<p><b>'+ok+' / '+T.length+'</b> words correct. '+(ok===T.length?"All roles are right.":"The wrong words show the correct role after the arrow.")+'</p><p class="mu">'+esc(s.ja)+'</p>':'<p class="mu">1) Tap a word. 2) Tap its role. 3) Press Check.</p>';
 return'<div class="card"><h2>Label the roles</h2><p class="mu">Sentence '+(st.i+1)+' of '+L.length+': '+esc(s.de)+'</p><div class="sa-w" style="gap:6px">'+toks+'</div><div class="ra-pal">'+pal+'</div>'+res
 +'<div class="row">'+btn("rachk","","Check","y")+btn("rarst","","Reset","g")+btn("ranext","","Next sentence","g")+'</div><p class="mu">This exercise is not scored and is not added to your mistake list.</p></div>'}
A.rapick=function(v){var st=raState(U.ra&&U.ra.k||"g3");if(!st.chk)st.pick=+v};
A.rapal=function(v){var st=U.ra;if(st&&!st.chk&&st.pick!=null)st.sel[st.pick]=v};
A.rachk=function(){if(U.ra)U.ra.chk=true};
A.rarst=function(){if(U.ra){U.ra.sel={};U.ra.pick=null;U.ra.chk=false}};
A.ranext=function(){var st=U.ra;if(st){st.i=(st.i+1)%RSET[st.k].length;st.sel={};st.pick=null;st.chk=false}};

/* steps and pairs */
var G15={
 g3:{steps:[["1. 文のタイプで、定動詞の位置を決める","平叙文とW-疑問文では2番目、Ja/Nein-疑問文と命令文では1番目です。1番目に何を置いても、定動詞の位置は変わりません。"],
  ["2. 1番目が主語でないときは、主語を動詞のあとに置く","Heute gehe ich … のように、動詞が2番目、主語は3番目です。日本語に引きずられて Heute ich gehe … と言わないでください。"],
  ["3. 動詞が複数あるときは、残りを文末に置く","助動詞・完了形・不定詞では、定動詞が2番目（または1番目）、過去分詞や不定詞が文末です。間に入る語は、その枠の中に入ります。"],
  ["4. 枠の中は「時 → 理由 → 方法 → 場所」が基本","これは傾向で、強調したい語は前に出せます。名詞の与格と対格が並ぶときは、普通は与格が先です。"]],
  pairs:[["Heute ich gehe ins Kino.","Heute gehe ich ins Kino.","1番目が主語以外なら、動詞が2番目、主語は3番目です。"],["Ich gestern habe ein Buch gelesen.","Ich habe gestern ein Buch gelesen.","定動詞 habe は2番目です。gestern はそのあとに置きます。"],["Ich habe gelesen ein Buch.","Ich habe ein Buch gelesen.","過去分詞は文末です。"],["Kannst du geben mir das Salz?","Kannst du mir das Salz geben?","不定詞は文末です。Ja/Nein-疑問文では、定動詞 Kannst が1番目です。"]]},
 g4:{steps:[["1. 副文の接続詞を見つける","weil, dass, obwohl, wenn, als, ob などが目印です。接続詞のところから副文が始まり、コンマで区切ります。"],
  ["2. 副文の中では、定動詞を一番最後に置く","接続詞のあとは「主語 → そのほかの語 → 定動詞」の順です。Ich glaube, dass er morgen kommt."],
  ["3. 動詞が2つのときは、助動詞が最後","完了形や受動では、分詞や不定詞が先で、定動詞（haben, sein, werden, 助動詞）が最後です。…, ob sie das Buch gelesen hat."],
  ["4. 副文が先に来たら、主文は動詞から始める","副文全体が1番目の要素なので、主文の定動詞は2番目の位置に来ます。Weil es regnet, bleibe ich zu Hause."]],
  pairs:[["Ich weiß, dass er kommt morgen.","Ich weiß, dass er morgen kommt.","副文では定動詞 kommt が最後です。"],["Weil ich bin müde, schlafe ich.","Weil ich müde bin, schlafe ich.","weil のあとは、定動詞 bin を文末に置きます。"],["Wenn es regnet, wir bleiben zu Hause.","Wenn es regnet, bleiben wir zu Hause.","副文が先に来ると、主文は動詞から始まります。"],["Ich weiß nicht, ob sie hat das Buch gelesen.","Ich weiß nicht, ob sie das Buch gelesen hat.","分詞 gelesen のあと、定動詞 hat が最後です。"]]}};
function g15ins(k){var X=G15[k];
 return saBlock(k)+'<div class="card"><h2>Step by step</h2>'+X.steps.map(function(d){return'<div class="ex"><b>'+esc(d[0])+'</b><br><span>'+esc(d[1])+'</span></div>'}).join("")+'</div>'
 +raHTML(k)+'<div class="card"><h2>Wrong and right</h2>'+vtb(["Falsch","Richtig","理由"],X.pairs)+'</div>'
 +'<p class="mu">The sentence analysis, steps, comparison table and the labelling exercise were added in v15. Written by Claude, not checked against Duden or grammis, not reviewed by a native speaker.</p>'}
(function(){var cm='<div class="card"><h2>Common mistakes</h2>';
 var __g3=grPage3;grPage3=function(){var h=__g3();if(U.q&&U.q.mis==="gr.g3")return h;return h.replace(cm,g15ins("g3")+cm)};
 var __g4=gr4Page;gr4Page=function(){var h=__g4();if(U.q&&U.q.mis==="gr.g4")return h;return h.replace(cm,g15ins("g4")+cm)}})();
