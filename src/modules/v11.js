/* v11: deeper material for three grammar topics: g10 (B1), g2 (B2), g6 (C1). AI-written, not reviewed by a native speaker. */
var VC={k:"#ffe3c2",s:"#dbeafe",v:"#fde2e4",o:"#eef0f3",p:"#e1f5e4"};
function vdg(rows,nl){return'<div style="display:grid;gap:10px">'+rows.map(function(r){return'<div><div class="mu" style="margin-bottom:4px">'+esc(r[0])+'</div><div style="display:flex;flex-wrap:wrap;gap:6px">'+r[1].map(function(c){return'<span style="padding:6px 10px;border-radius:10px;color:#1a1a1a;background:'+VC[c[1]]+';font-size:.95em">'+esc(c[0])+(c[2]?'<small style="display:block;opacity:.75;font-size:.72em">'+esc(c[2])+'</small>':'')+'</span>'}).join('')+'</div></div>'}).join('')+(nl?'':'<div class="mu" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:2px"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:'+VC.k+'"></i> 接続語</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:'+VC.s+'"></i> 主語</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:'+VC.v+'"></i> 定動詞</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:'+VC.p+'"></i> 過去分詞・名詞化</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:'+VC.o+'"></i> その他</span></div>')+'</div>'}
function vtb(head,rows){return'<div style="overflow-x:auto"><table class="tb" style="min-width:480px"><thead><tr>'+head.map(function(x){return'<th>'+esc(x)+'</th>'}).join("")+'</tr></thead><tbody>'+rows.map(function(r){return'<tr>'+r.map(function(x){return'<td>'+esc(x)+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table></div>'}
var GRX={
g10:{
diag:vdg([["① 位置0の接続詞(und, aber, denn, oder, sondern): 語順は変わらない",[["Ich bleibe zu Hause","o"],[", denn","k","位置0"],["ich","s"],["bin","v","2番目"],["krank","o"]]],
["② 接続副詞(deshalb, trotzdem, außerdem): 1番目の要素になり、動詞が2番目",[["Ich bin krank","o"],[", deshalb","k","1番目"],["bleibe","v","2番目"],["ich","s"],["zu Hause","o"]]],
["③ 従属接続詞(weil, dass, obwohl, wenn): 動詞が文末",[["Ich bleibe zu Hause","o"],[", weil","k"],["ich","s"],["krank","o"],["bin","v","文末"]]],
["④ 副文が先に来ると、主文は動詞から始まる",[["Weil ich krank bin","o"],[",","o"],["bleibe","v","主文の先頭"],["ich","s"],["zu Hause","o"]]]]),
deep:[["語順を決める3つの手順","1. 接続語がどの種類かを見ます。und / aber / denn / oder / sondern は位置0なので、あとの語順は普通の文と同じです。<br>2. deshalb / trotzdem / außerdem は副詞です。文の1番目に置くので、動詞は2番目、主語はそのあとに来ます。<br>3. weil / dass / obwohl / wenn / als / damit / ob は副文を作ります。定動詞を文末に置きます。副文を文頭に出したときは、主文が動詞から始まります。"],
["同じ「理由」でも語順が違う","weil と denn はどちらも理由ですが、weil は副文(動詞が文末)、denn は位置0(動詞は2番目)です。会話では weil のあとに普通の語順を続ける人もいますが、書き言葉や試験では動詞を文末に置いてください。"]],
pairs:[["Ich bleibe zu Hause, weil ich bin krank.","Ich bleibe zu Hause, weil ich krank bin.","weil の副文は動詞が文末です。"],["Ich bin krank, deshalb ich bleibe zu Hause.","Ich bin krank, deshalb bleibe ich zu Hause.","deshalb は1番目の要素なので、すぐ後ろに動詞が来ます。"],["Obwohl es regnet, wir gehen spazieren.","Obwohl es regnet, gehen wir spazieren.","副文を先に置くと、主文は動詞から始まります。"],["Er ist nicht dumm, aber faul.(意図が「〜ではなく」の場合)","Er ist nicht dumm, sondern faul.","前の部分を打ち消して言い直すときは sondern です。"]],
q:[["Ich bleibe zu Hause, ___ ich krank bin.","weil","denn|deshalb|trotzdem","動詞 bin が文末にあるので、副文を作る weil です。"],
["Welcher Satz ist richtig?","Ich bleibe zu Hause, weil ich krank bin.","Ich bleibe zu Hause, weil ich bin krank.|Ich bleibe zu Hause, weil bin ich krank.|Ich bleibe zu Hause, weil krank ich bin.","weil の副文では、定動詞が文末です。"],
["Welcher Satz ist richtig?","Ich bin krank, deshalb bleibe ich zu Hause.","Ich bin krank, deshalb ich bleibe zu Hause.|Ich bin krank, deshalb zu Hause bleibe ich.|Ich bin krank, deshalb bleibe zu Hause ich.","deshalb は1番目の要素で、動詞が2番目、主語はそのあとです。"],
["Welcher Satz ist richtig?","Obwohl es regnet, gehen wir spazieren.","Obwohl es regnet, wir gehen spazieren.|Obwohl es regnet, wir spazieren gehen.|Obwohl es regnet gehen spazieren wir.","副文を文頭に置くと、主文は動詞から始まります。"],
["Er kommt nicht, ___ er ist krank.","denn","weil|obwohl|dass","動詞 ist が2番目にあるので、位置0の denn です。"],
["Ich weiß, ___ er morgen kommt.","dass","denn|deshalb|sondern","「〜ということ」の副文は dass で、動詞が文末に来ます。"],
["Er ist nicht dumm, ___ faul.","sondern","aber|denn|trotzdem","否定のあとで「〜ではなく…だ」は sondern です。"],
["Ich habe keine Zeit. ___ komme ich nicht mit.","Deshalb","Weil|Obwohl|Denn","結果を表す接続副詞は deshalb です。あとに動詞 komme が来ます。"],
["Welcher Satz ist richtig?","Wenn du Zeit hast, ruf mich an.","Wenn du hast Zeit, ruf mich an.|Wenn du Zeit hast, du rufst mich an.|Wenn hast du Zeit, ruf mich an.","wenn の副文は動詞が文末です。主文は命令形なので動詞から始まります。"],
["B","「雨が降っているが、私たちは散歩する」","Obwohl es regnet, gehen wir spazieren."],
["B","「私は病気なので、家にいる」","Ich bleibe zu Hause, weil ich krank bin."]]},
g2:{
diag:vdg([["能動文",[["Der Student","s","主語"],["liest","v"],["das Buch","o","4格目的語"]]],
["受動文(Vorgangspassiv): 4格目的語が主語になる",[["Das Buch","s","新しい主語"],["wird","v","werden"],["von dem Studenten","o","動作主(省略可)"],["gelesen","p","過去分詞"]]],
["Präteritum",[["Das Buch","s"],["wurde","v"],["gelesen","p"]]],
["Perfekt: worden を使う(geworden ではない)",[["Das Buch","s"],["ist","v"],["gelesen","p"],["worden","p"]]],
["話法助動詞 + 受動",[["Das Buch","s"],["muss","v"],["gelesen","p"],["werden","p"]]],
["状態受動(Zustandspassiv): 結果の状態",[["Die Tür","s"],["ist","v","sein"],["geschlossen","p"]]]]),
deep:[["能動文から受動文を作る手順","1. 能動文の4格目的語(das Buch)を、受動文の主語にします。<br>2. 動詞を werden + 過去分詞に変えます。werden は新しい主語に合わせて活用します。<br>3. 能動文の主語は、必要なときだけ von + 3格で残します。人が行為者なら von、手段・原因なら durch + 4格です。<br>4. 行為者が不明・不要なら省きます。受動文はこのときに最も便利です(Das Buch wurde gestohlen.)。"],
["Vorgangspassiv と Zustandspassiv","Die Tür wird geschlossen. は閉める動作が進んでいることを表します。Die Tür ist geschlossen. は、閉める動作が終わったあとの状態です。日本語の「閉められる」と「閉まっている」の違いに近いです。"],
["主語のない受動","4格目的語がない動詞(feiern, tanzen, rauchen など)も、行為そのものを言うために受動にできます。主語は立てず、動詞は3人称単数です(Hier wird nicht geraucht.)。"]],
pairs:[["Der Brief ist geschrieben geworden.","Der Brief ist geschrieben worden.","Perfekt の受動は worden を使います。geworden は「〜になった」の完了形です。"],["Das Buch wird gelesen von der Student.","Das Buch wird von dem Studenten gelesen.","von は3格を取ります。Student は n 変化で、3格は dem Studenten です。"],["Hier darf nicht rauchen werden.","Hier darf nicht geraucht werden.","話法助動詞の受動は 過去分詞 + werden です。"],["Die Tür wird geschlossen.(閉まっている状態を言いたい)","Die Tür ist geschlossen.","状態は sein + 過去分詞で言います。"]],
q:[["Die Tests ___ vom Lehrer korrigiert. (現在)","werden","wird|wurde|sind","主語 die Tests は複数なので、werden を使います。"],
["Der Fehler ___ sofort korrigiert. (Präteritum)","wurde","wird|worden|ist","Präteritum の受動は wurde + 過去分詞です。"],
["Die Rechnung ___ schon bezahlt worden.","ist","wird|wurde|hat","Perfekt の受動は sein + 過去分詞 + worden です。"],
["Das Fenster ist geöffnet. は何を表しますか?","窓が開いている状態","窓が今開けられている最中|窓が開けられるだろう|窓を開けなさい","sein + 過去分詞は、結果の状態を表します。"],
["Das Medikament darf nicht ___ werden.","eingenommen","einnehmen|einnimmt|zu einnehmen","話法助動詞 + 過去分詞 + werden です。einnehmen の過去分詞は eingenommen です。"],
["Welcher Satz ist richtig?","Hier darf nicht geraucht werden.","Hier darf nicht rauchen werden.|Hier darf nicht geraucht worden.|Hier nicht darf geraucht werden.","話法助動詞の受動は、過去分詞 + werden(不定詞)です。"],
["Das lässt sich leicht erklären. に最も近いのは?","Das kann leicht erklärt werden.","Das muss leicht erklärt werden.|Das hat leicht erklärt.|Das wird leicht erklären.","sich lassen + 不定詞は「〜されうる」の意味で、können + 受動に近いです。"],
["Am Wochenende ___ in der Stadt getanzt.","wird","ist|wurden|hat","目的語のない動詞でも、主語なしの受動は werden を使います。"],
["B","「この問題はすぐに解決されなければならない」","Dieses Problem muss sofort gelöst werden."],
["B","「その家は去年建てられた」","Das Haus wurde letztes Jahr gebaut."]]},
g6:{
diag:vdg([["副文 → 前置詞 + 名詞句(主語は2格の付加語になる)",[["Weil","k"],["die Preise","s"],["steigen","v"],["→","o"],["Wegen","k","+ 2格"],["der steigenden Preise","p"]]],
["時間の副文",[["Nachdem","k"],["der Zug","s"],["angekommen war","v"],["→","o"],["Nach","k","+ 3格"],["der Ankunft des Zuges","p"]]],
["動詞 → 名詞",[["entscheiden","v"],["→","o"],["die Entscheidung","p","-ung · 女性"]]],
["形容詞 → 名詞",[["schwierig","o"],["→","o"],["die Schwierigkeit","p","-keit · 女性"]]]]),
deep:[["副文を前置詞句に言い換える",vtb(['副文の接続詞','前置詞句','格','例'],[['weil','wegen','2格','Wegen des Regens bleiben wir zu Hause.'],['obwohl','trotz','2格','Trotz des Regens gehen wir spazieren.'],['nachdem','nach','3格','Nach dem Essen gehen wir los.'],['bevor','vor','3格','Vor dem Essen waschen wir die Hände.'],['während','während','2格','Während der Pause trinken wir Kaffee.'],['wenn (状況)','bei','3格','Bei Regen bleiben wir zu Hause.']])],
["機能動詞結合(C1)","名詞と動詞が決まった組み合わせで、一つの動詞に近い意味を作ります。動詞を別の語に替えると不自然になります。<br>"+vtb(['表現','意味'],[['eine Entscheidung treffen','決定する'],['in Frage stellen','疑問視する'],['zur Verfügung stellen','提供する'],['in Betracht ziehen','考慮する'],['Kritik üben (an + Dat.)','批判する'],['Einfluss nehmen (auf + Akk.)','影響を及ぼす'],['in Kraft treten','施行される'],['zum Ausdruck bringen','表明する']])],
["使いすぎに注意","名詞化は情報が密になり、報告や論文では好まれます。ただ、1文に名詞化を3つ以上重ねると読みにくくなります。会話や説明文では、動詞を使った文のほうが自然です。"]],
pairs:[["Trotz der Regen gehen wir spazieren.","Trotz des Regens gehen wir spazieren.","trotz は2格を取ります。男性名詞 Regen の2格は des Regens です。"],["Er hat eine Entscheidung gemacht.","Er hat eine Entscheidung getroffen.","Entscheidung は treffen と組み合わせます。"],["Wegen dass er krank ist, kommt er nicht.","Weil er krank ist, kommt er nicht. / Wegen seiner Krankheit kommt er nicht.","wegen のあとに dass の副文は置けません。副文なら weil、名詞なら wegen + 2格です。"],["das lesen von Büchern","das Lesen von Büchern","名詞化した不定詞は大文字で書きます。"]],
q:[["Bevor er abreiste, ... → ___ seiner Abreise","Vor","Nach|Wegen|Trotz","bevor は vor + 3格で言い換えます。"],
["während + ___ (格)","2格","3格|4格|1格","während は2格を取ります。"],
["Wenn man das Gerät benutzt, ... → ___ der Benutzung des Geräts","Bei","Trotz|Statt|Mit","状況の wenn は bei + 3格で言い換えます。"],
["Nachdem der Vertrag unterschrieben worden war, ... → ___ der Unterzeichnung des Vertrags","Nach","Vor|Trotz|Wegen","nachdem は nach + 3格で言い換えます。"],
["Wir können Ihnen einen Raum zur ___ stellen.","Verfügung","Verfügen|Verfügt|Verfügbar","zur Verfügung stellen は「提供する」の決まった形です。"],
["Das Angebot wurde in ___ gestellt.","Frage","Fragen|Fragung|Fragte","in Frage stellen は「疑問視する」の決まった形です。"],
["Der Politiker hat scharfe Kritik an dem Plan ___.","geübt","gemacht|getan|gegeben","Kritik üben が決まった組み合わせです。"],
["Er nimmt Einfluss ___ die Entscheidung.","auf","für|zu|über","Einfluss nehmen auf + 4格 です。"],
["Die Regelung tritt am 1. Januar ___ Kraft.","in","zu|auf|mit","in Kraft treten は「施行される」の意味です。"],
["Welcher Satz ist richtig?","Wegen des schlechten Wetters fiel das Fest aus.","Wegen das schlechte Wetter fiel das Fest aus.|Wegen des schlechten Wetter fiel das Fest aus.|Wegen der schlechtes Wetter fiel das Fest aus.","wegen は2格を取ります。中性名詞の2格は des ... Wetters です。"],
["B","「悪天候のため、祭りは中止になった」","Wegen des schlechten Wetters fiel das Fest aus."],
["B","「契約書の署名後に、支払いが始まる」","Nach der Unterzeichnung des Vertrags beginnt die Zahlung."]]}
};
(function(){
 Object.keys(GRX).forEach(function(k){if(GRT[k])GRT[k].q=GRT[k].q.concat(GRX[k].q)});
 var __gp=grPageG;
 grPageG=function(k){var h=__gp(k),X=GRX[k];if(!X||(U.q&&U.q.mis==="gr."+k))return h;
  var ins='<div class="card"><h2>Diagram</h2>'+X.diag+'</div>'
   +'<div class="card"><h2>Step by step</h2>'+X.deep.map(function(d){return'<div class="ex"><b>'+esc(d[0])+'</b><br><span>'+d[1]+'</span></div>'}).join("")+'</div>'
   +'<div class="card"><h2>Wrong and right</h2>'+vtb(["Falsch","Richtig","理由"],X.pairs)+'</div>'
   +'<p class="mu">Diagram, steps, comparison table and the extra exercises were added in v11. Written by Claude, not checked against Duden or grammis, not reviewed by a native speaker.</p>';
  return h.replace('<div class="card"><h2>Common mistakes</h2>',ins+'<div class="card"><h2>Common mistakes</h2>')};
})();
