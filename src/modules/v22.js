/* v22: English "Sentence structure" page: colour-coded sentence analysis (8 roles), step by step, wrong/right table, role-labelling exercise.
   Same look as the German analysis in v15. AI-written, not checked against a grammar reference, not reviewed by a native speaker. */
(function(){
var ER={S:["#dbeafe","#1F5A9E","Subject 主語"],V:["#fde2e4","#B3363F","Finite verb 定動詞"],V2:["#e1f5e4","#2E7D3A","Other verb part 助動詞以外の動詞部分"],O:["#FFF1B8","#7A6200","Object 目的語"],IO:["#E6D9FA","#6B46B8","Indirect object 間接目的語"],C:["#CDEFEC","#16786F","Complement 補語"],A:["#e9ebf0","#5B6070","Adverbial 副詞語句"],CJ:["#ffe3c2","#A65A00","Conjunction / relative word 接続詞・関係詞"]};
var EC={main:["#5B6070","solid","#3D4150","Main clause 主節"],sub:["#7C6FD6","dashed","#4A3FAD","Subordinate clause 従属節"]};
function en(r){var n=ER[r][2];return n.slice(0,n.lastIndexOf(" "))}
var ES=[
 {t:"The committee approved the budget.",ja:"委員会は予算を承認した。S+V+O。英語は主語のすぐあとに動詞、そのあとに目的語です。",g:[{k:"main",w:[["The committee","S"],["approved","V"],["the budget.","O"]]}]},
 {t:"She gave her colleague a clear answer.",ja:"彼女は同僚にはっきりした答えを与えた。S+V+IO+O。「人」が先、「物」があとです。",g:[{k:"main",w:[["She","S"],["gave","V"],["her colleague","IO"],["a clear answer.","O"]]}]},
 {t:"The results seem surprising.",ja:"結果は意外に見える。S+V+C。seem や be のあとは、目的語ではなく補語です。",g:[{k:"main",w:[["The results","S"],["seem","V"],["surprising.","C"]]}]},
 {t:"The team moved the meeting to Friday.",ja:"チームは会議を金曜日に移した。目的語のあとに場所・時の語句を置きます。",g:[{k:"main",w:[["The team","S"],["moved","V"],["the meeting","O"],["to Friday.","A"]]}]},
 {t:"Unfortunately, the project has been delayed by the supplier.",ja:"残念ながら、計画は納入業者のせいで遅れている。受け身は be + 過去分詞です。定動詞は has だけです。",g:[{k:"main",w:[["Unfortunately,","A"],["the project","S"],["has","V"],["been delayed","V2"],["by the supplier.","A"]]}]},
 {t:"Although the plan was expensive, the board accepted it.",ja:"計画は高価だったが、取締役会はそれを受け入れた。従属節が先でも、各節の中は S+V の順です。",g:[{k:"sub",w:[["Although","CJ"],["the plan","S"],["was","V"],["expensive,","C"]]},{k:"main",w:[["the board","S"],["accepted","V"],["it.","O"]]}]},
 {t:"I think that he will arrive late.",ja:"彼は遅れて着くと思う。that の節の中でも S+V の順です。that は省略できます。",g:[{k:"main",w:[["I","S"],["think","V"]]},{k:"sub",w:[["that","CJ"],["he","S"],["will","V"],["arrive","V2"],["late.","A"]]}]},
 {t:"She wrote a report that changed our strategy.",ja:"彼女は私たちの戦略を変えた報告書を書いた。関係詞 that は、節の中で主語の役もします。",g:[{k:"main",w:[["She","S"],["wrote","V"],["a report","O"]]},{k:"sub",w:[["that","CJ"],["changed","V"],["our strategy.","O"]]}]},
 {t:"He explained why the figures had changed.",ja:"彼は数字がなぜ変わったかを説明した。間接疑問では why のあとが S+V の順で、疑問文の語順にしません。",g:[{k:"main",w:[["He","S"],["explained","V"]]},{k:"sub",w:[["why","CJ"],["the figures","S"],["had","V"],["changed.","V2"]]}]},
 {t:"If we had started earlier, we would have finished on time.",ja:"もっと早く始めていたら、時間通りに終わっていただろう。if 節は had + 過去分詞、主節は would have + 過去分詞です。",g:[{k:"sub",w:[["If","CJ"],["we","S"],["had","V"],["started","V2"],["earlier,","A"]]},{k:"main",w:[["we","S"],["would","V"],["have finished","V2"],["on time.","A"]]}]}
];
var EG={steps:[["1. 主語を先に置き、すぐあとに動詞を置く","英語は S+V が基本の骨組みです。日本語のように動詞を最後に置きません。主語は省略できません（命令文を除く）。It is raining. の It も同じです。"],
 ["2. 動詞のあとに、目的語や補語を置く","動作を受ける語は目的語（O）、be や seem のあとで主語を説明する語は補語（C）です。「人」と「物」が並ぶときは、人が先です。"],
 ["3. 副詞語句は、動詞と目的語の間に入れない","He eats quickly lunch. とは言えません。文頭、文末、または助動詞のあと（has already finished）に置きます。"],
 ["4. 従属節の中でも S+V の順を保つ","where the station is, why the figures had changed のように、疑問詞のあとは主語が先です。疑問文の語順（where is the station）は使いません。"]],
 pairs:[["She speaks fluently English.","She speaks English fluently.","動詞と目的語の間に副詞を入れません。"],["Yesterday went I to the office.","Yesterday I went to the office.","文頭に別の語があっても、語順は S+V のままです。"],["Is raining.","It is raining.","主語は省略できません。形式上の主語として It を置きます。"],["He has finished already his work.","He has already finished his work.","already は助動詞 has のあとに置きます。"],["I wonder where is the station.","I wonder where the station is.","間接疑問では、疑問詞のあとが S+V の順です。"]]};
function eWord(w){var r=w[1];if(!r)return'<div class="sa-t"><div class="sa-x">'+esc(w[0])+'</div><div class="sa-r">&nbsp;</div></div>';var c=ER[r];return'<div class="sa-t"><div class="sa-x" style="background:'+c[0]+';border-bottom-color:'+c[1]+'">'+esc(w[0])+'</div><div class="sa-r" style="color:'+c[1]+'">'+esc(en(r))+'</div></div>'}
function eClause(g){var c=EC[g.k];return'<div class="sa-c"><div class="sa-cl" style="border-top:4px '+c[1]+' '+c[0]+';color:'+c[2]+'">'+c[3]+'</div><div class="sa-w">'+g.w.map(eWord).join("")+'</div></div>'}
function eSent(s,i){return'<div class="sa-s"><div class="sa-n">'+(i+1)+'</div><div class="sa-b"><div class="sa-g">'+s.g.map(eClause).join("")+'</div><div class="mu" style="margin-top:6px">'+esc(s.ja)+' '+spk(s.t,"en")+'</div></div></div>'}
function eLegend(){return'<div class="sa-leg">'+Object.keys(ER).map(function(k){return'<span><i style="background:'+ER[k][0]+';border-bottom-color:'+ER[k][1]+'"></i>'+ER[k][2]+'</span>'}).join("")+'<span><i style="background:#fff;border:0;border-top:4px solid #5B6070;height:0;border-radius:0"></i>Main clause 主節（実線）</span><span><i style="background:#fff;border:0;border-top:4px dashed #7C6FD6;height:0;border-radius:0"></i>Subordinate clause 従属節（破線）</span></div>'}
function eToks(s){var t=[];s.g.forEach(function(g){g.w.forEach(function(w){t.push(w)})});return t}
function est(){if(!U.ea)U.ea={i:0,sel:{},pick:null,chk:false};return U.ea}
function eEx(){var st=est(),s=ES[st.i],T=eToks(s),ok=0;
 var toks=T.map(function(w,j){var a=st.sel[j],want=w[1]||"none",good=st.chk?((a||"none")===want):null;if(good)ok++;var bg=a&&a!=="none"?ER[a][0]:"#fff",bd=st.chk?(good?"#2E7D3A":"#B3363F"):(st.pick===j?"#16181D":"#C9CCD6");var lbl=a?(a==="none"?"other":en(a)):"?";if(st.chk&&!good)lbl+=" → "+(want==="none"?"other":en(want));
  return'<button class="sa-t" data-a="eapick" data-v="'+j+'" aria-pressed="'+(st.pick===j)+'" aria-label="Word '+esc(w[0])+'"><div class="sa-x" style="background:'+bg+';border:2px solid '+bd+';border-bottom-width:3px">'+esc(w[0])+'</div><div class="sa-r" style="color:'+(st.chk&&!good?"#B3363F":"#3D4150")+'">'+esc(lbl)+'</div></button>'}).join("");
 var pal=Object.keys(ER).map(function(r){return'<button data-a="eapal" data-v="'+r+'"><i style="background:'+ER[r][0]+';border-bottom:3px solid '+ER[r][1]+'"></i>'+esc(en(r))+'</button>'}).join("")+'<button data-a="eapal" data-v="none">other</button>';
 var res=st.chk?'<p><b>'+ok+' / '+T.length+'</b> words correct. '+(ok===T.length?"All roles are right.":"The wrong words show the correct role after the arrow.")+'</p><p class="mu">'+esc(s.ja)+'</p>':'<p class="mu">1) Tap a word. 2) Tap its role. 3) Press Check.</p>';
 return'<div class="card"><h2>Label the roles</h2><p class="mu">Sentence '+(st.i+1)+' of '+ES.length+': '+esc(s.t)+'</p><div class="sa-w" style="gap:6px">'+toks+'</div><div class="ra-pal">'+pal+'</div>'+res+'<div class="row">'+btn("eachk","","Check","y")+btn("earst","","Reset","g")+btn("eanext","","Next sentence","g")+'</div><p class="mu">This exercise is not scored and is not added to your mistake list.</p></div>'}
A.eapick=function(v){var st=est();if(!st.chk)st.pick=+v};
A.eapal=function(v){var st=est();if(!st.chk&&st.pick!=null)st.sel[st.pick]=v};
A.eachk=function(){est().chk=true};
A.earst=function(){var st=est();st.sel={};st.pick=null;st.chk=false};
A.eanext=function(){var st=est();st.i=(st.i+1)%ES.length;st.sel={};st.pick=null;st.chk=false};
P.esa=function(){return'<h1>English: sentence structure <span class="tag">Preview</span></h1><p class="sub">See the skeleton of a sentence in colour: who does what, and which words belong to which clause.</p>'
 +'<div class="card"><h2>Sentence analysis</h2><p class="mu">語に色と名前を付けて、文の骨組みを見ます。色だけでなく、語の下の文字でも役割が分かります。</p>'+ES.map(eSent).join("")+eLegend()+'</div>'
 +'<div class="card"><h2>Step by step</h2>'+EG.steps.map(function(d){return'<div class="ex"><b>'+esc(d[0])+'</b><br><span>'+esc(d[1])+'</span></div>'}).join("")+'</div>'
 +eEx()+'<div class="card"><h2>Wrong and right</h2>'+vtb(["Wrong","Right","理由"],EG.pairs)+'</div>'
 +'<p class="mu">Written by Claude. The role names are a simplified school-grammar set (for example, "that" in a relative clause is shown as a connecting word). Not checked against a grammar reference and not reviewed by a native speaker.</p>'};
window.E22={ER:ER,EC:EC,eSent:eSent,eLegend:eLegend};SUBN.en.push(["esa","Sentence structure"]);PAR.esa="h_en";
})();
