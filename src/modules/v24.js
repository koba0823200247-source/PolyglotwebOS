/* v24: sentence analysis (9 colour roles) and the role-labelling exercise for three more German grammar topics: g1 tenses and mood, g2 passive, g5 infinitive constructions.
   Uses the v15 engine. AI-written, not checked against Duden or grammis, not reviewed by a native speaker. */
(function(){
function W(){return Array.prototype.slice.call(arguments)}
RSET.g1=[
 {de:"Gestern habe ich lange gearbeitet.",ja:"昨日は長く働いた。Perfekt は haben + 過去分詞。定動詞 habe は2番目、過去分詞は文末です。",g:[{k:"main",w:[["Gestern",null],["habe","FV"],["ich","S"],["lange",null],["gearbeitet.","V"]]}]},
 {de:"Er ist nach Berlin gefahren.",ja:"彼はベルリンへ行った。移動を表す動詞は sein + 過去分詞です。",g:[{k:"main",w:[["Er","S"],["ist","FV"],["nach Berlin",null],["gefahren.","V"]]}]},
 {de:"Wenn ich Zeit hätte, würde ich mehr reisen.",ja:"時間があれば、もっと旅行するのに。非現実の条件は、副文も主文も Konjunktiv II です。副文のあと、主文は動詞から始まります。",g:[{k:"sub",w:[["Wenn","KONJ"],["ich","S"],["Zeit",null],["hätte,","FV"]]},{k:"main",w:[["würde","FV"],["ich","S"],["mehr",null],["reisen.","INF"]]}]},
 {de:"Wenn ich das gewusst hätte, wäre ich nicht gekommen.",ja:"それを知っていたら、来なかったのに。実現しなかった過去は hätte / wäre + 過去分詞です。",g:[{k:"sub",w:[["Wenn","KONJ"],["ich","S"],["das",null],["gewusst","V"],["hätte,","FV"]]},{k:"main",w:[["wäre","FV"],["ich","S"],["nicht",null],["gekommen.","V"]]}]},
 {de:"Als ich ankam, war der Zug schon abgefahren.",ja:"着いたとき、列車はすでに出たあとだった。Plusquamperfekt は hatte / war + 過去分詞です。分離動詞 ankommen は副文の中で1語になります。",g:[{k:"sub",w:[["Als","KONJ"],["ich","S"],["ankam,","FV"]]},{k:"main",w:[["war","FV"],["der Zug","S"],["schon",null],["abgefahren.","V"]]}]},
 {de:"Der Minister sagte, die Lage sei stabil.",ja:"大臣は、状況は安定していると述べた。間接話法は Konjunktiv I（sei）です。dass がなくても、動詞の位置は副文と違い2番目です。",g:[{k:"main",w:[["Der Minister","S"],["sagte,","FV"]]},{k:"sub",w:[["die Lage","S"],["sei","FV"],["stabil.",null]]}]}
];
RSET.g2=[
 {de:"Das Auto wird repariert.",ja:"車は修理される。Vorgangspassiv は werden + 過去分詞です。werden が定動詞、過去分詞は文末です。",g:[{k:"main",w:[["Das Auto","S"],["wird","FV"],["repariert.","V"]]}]},
 {de:"Der Vertrag wurde gestern unterschrieben.",ja:"契約は昨日署名された。Präteritum の受け身は wurde + 過去分詞です。",g:[{k:"main",w:[["Der Vertrag","S"],["wurde","FV"],["gestern",null],["unterschrieben.","V"]]}]},
 {de:"Der Brief ist schon geschrieben worden.",ja:"手紙はもう書かれた。Perfekt の受け身は ist + 過去分詞 + worden です（geworden ではありません）。",g:[{k:"main",w:[["Der Brief","S"],["ist","FV"],["schon",null],["geschrieben worden.","V"]]}]},
 {de:"Das Dokument muss bis Freitag unterschrieben werden.",ja:"書類は金曜日までに署名されなければならない。話法助動詞のときは、過去分詞 + werden が文末です。",g:[{k:"main",w:[["Das Dokument","S"],["muss","FV"],["bis Freitag",null],["unterschrieben","V"],["werden.","INF"]]}]},
 {de:"Dem Kollegen wird ein neuer Laptop gegeben.",ja:"同僚に新しいノートパソコンが与えられる。能動文の4格（対格）が、受け身では主語になります。3格（与格）はそのまま残ります。",g:[{k:"main",w:[["Dem Kollegen","DAT"],["wird","FV"],["ein neuer Laptop","S"],["gegeben.","V"]]}]},
 {de:"Er sagt, dass das Haus verkauft wird.",ja:"彼は、その家は売られると言っている。副文では定動詞 wird が最後です。",g:[{k:"main",w:[["Er","S"],["sagt,","FV"]]},{k:"sub",w:[["dass","KONJ"],["das Haus","S"],["verkauft","V"],["wird.","FV"]]}]}
];
RSET.g5=[
 {de:"Ich habe vor, nächstes Jahr nach Japan zu reisen.",ja:"来年日本へ旅行するつもりだ。zu + 不定詞は文末、コンマで区切ります。",g:[{k:"main",w:[["Ich","S"],["habe","FV"],["vor,","V"]]},{k:"inf",w:[["nächstes Jahr",null],["nach Japan",null],["zu reisen.","INF"]]}]},
 {de:"Er lernt Deutsch, um in Deutschland zu arbeiten.",ja:"彼はドイツで働くためにドイツ語を学ぶ。um … zu は目的です。",g:[{k:"main",w:[["Er","S"],["lernt","FV"],["Deutsch,","AKK"]]},{k:"inf",w:[["um","KONJ"],["in Deutschland",null],["zu arbeiten.","INF"]]}]},
 {de:"Sie ging weg, ohne ein Wort zu sagen.",ja:"彼女は一言も言わずに立ち去った。ohne … zu は「〜しないで」です。",g:[{k:"main",w:[["Sie","S"],["ging","FV"],["weg,","V"]]},{k:"inf",w:[["ohne","KONJ"],["ein Wort","AKK"],["zu sagen.","INF"]]}]},
 {de:"Es ist wichtig, pünktlich zu sein.",ja:"時間を守ることが大切だ。形式主語 es のあとに、内容を zu + 不定詞で言います。",g:[{k:"main",w:[["Es","S"],["ist","FV"],["wichtig,",null]]},{k:"inf",w:[["pünktlich",null],["zu sein.","INF"]]}]},
 {de:"Ich kann dir morgen helfen.",ja:"明日、手伝えるよ。話法助動詞のあとは zu なしの不定詞を文末に置きます。",g:[{k:"main",w:[["Ich","S"],["kann","FV"],["dir","DAT"],["morgen",null],["helfen.","INF"]]}]},
 {de:"Statt zu lernen, schaut er fern.",ja:"勉強する代わりに、彼はテレビを見ている。(an)statt … zu が先に来ると、主文は動詞から始まります。",g:[{k:"inf",w:[["Statt","KONJ"],["zu lernen,","INF"]]},{k:"main",w:[["schaut","FV"],["er","S"],["fern.","V"]]}]}
];
var cm='<div class="card"><h2>Common mistakes</h2>';
var __gg=grPageG;grPageG=function(k){var h=__gg(k);if(!RSET[k]||k==="g3"||k==="g4")return h;if(U.q&&U.q.mis==="gr."+k)return h;
 if(h.indexOf(cm)<0)return h;return h.replace(cm,saBlock(k)+raHTML(k)+'<p class="mu">Sentence analysis and labelling exercise added in v24. Written by Claude, not checked against Duden or grammis, not reviewed by a native speaker.</p>'+cm)};
})();
