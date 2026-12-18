/* v23: English grammar topics: passive, conditionals, relative clauses. Form tables, colour-coded examples (same roles as v22), wrong/right pairs and a 8-question quiz each.
   AI-written, not checked against a grammar reference, not reviewed by a native speaker. */
(function(){
function X(t,ja,g){return{t:t,ja:ja,g:g}}
var T={
 pas:{n:"Passive voice 受け身",
  intro:"受け身は「動作を受ける側」を主語にする形です。形は be + 過去分詞。誰がしたかが分からない・重要でないとき、または結果に注目したいときに使います。行為者を言うときだけ by を付けます。",
  head:["Tense","Active","Passive"],
  rows:[["Present simple","The company produces the parts.","The parts are produced by the company."],["Past simple","Someone stole the laptop.","The laptop was stolen."],["Present perfect","They have delayed the launch.","The launch has been delayed."],["Progressive","They are repairing the road.","The road is being repaired."],["Future","The board will announce the results.","The results will be announced."],["Modal","You must submit the form.","The form must be submitted."]],
  ex:[X("The parts are produced in Poland.","部品はポーランドで作られている。be + 過去分詞。",[{k:"main",w:[["The parts","S"],["are","V"],["produced","V2"],["in Poland.","A"]]}]),
   X("The launch has been delayed.","発売は延期されている。完了形の受け身は have been + 過去分詞です。定動詞は has だけです。",[{k:"main",w:[["The launch","S"],["has","V"],["been delayed.","V2"]]}]),
   X("The form must be submitted by Friday.","書類は金曜日までに提出されなければならない。助動詞のあとは be + 過去分詞です。",[{k:"main",w:[["The form","S"],["must","V"],["be submitted","V2"],["by Friday.","A"]]}]),
   X("The road is being repaired.","道路は修理中だ。進行形の受け身は be being + 過去分詞です。",[{k:"main",w:[["The road","S"],["is","V"],["being repaired.","V2"]]}]),
   X("She was given a new contract.","彼女は新しい契約を与えられた。「人」を主語にした受け身では、「物」が目的語として残ります。",[{k:"main",w:[["She","S"],["was","V"],["given","V2"],["a new contract.","O"]]}])],
  pairs:[["The meeting was happened yesterday.","The meeting happened yesterday.","happen は目的語を取らない動詞なので、受け身にしません。"],["The report is writing by Ana.","The report is being written by Ana.","進行形の受け身は is being + 過去分詞です。"],["The window broke by the storm.","The window was broken by the storm.","「嵐によって割られた」は受け身です。was + 過去分詞を使います。"],["The results will announce next week.","The results will be announced next week.","will のあとは be + 過去分詞です。"]],
  q:[["The new bridge ____ last year.",["was opened","opened by","is opening","has open"],"was opened","過去の出来事で、行為者を言わない受け身です。"],
   ["The documents ____ by the manager at the moment.",["are being checked","are checking","were checked","check"],"are being checked","「今まさに」なので、進行形の受け身です。"],
   ["The decision ____ until next week.",["will be made","will make","is making","will be making"],"will be made","will のあとは be + 過去分詞です。"],
   ["Which sentence is correct?",["The accident was happened on Monday.","The accident happened on Monday.","The accident was happening on Monday by a car.","The accident is happened on Monday."],"The accident happened on Monday.","happen は自動詞で、受け身にできません。"],
   ["The contract ____ yet.",["has not been signed","did not signed","has not signed","is not signing"],"has not been signed","現在完了の受け身は has been + 過去分詞です。"],
   ["English ____ in many countries.",["is spoken","speaks","is speaking","spoken"],"is spoken","現在の一般的な事実で、行為者を言わない受け身です。"],
   ["The suspect ____ by the police for two hours.",["was questioned","questioned","has questioning","was question"],"was questioned","行為者 the police が by で示された受け身です。"],
   ["He ____ a prize at the ceremony.",["was given","gave","was gave","has give"],"was given","「彼は賞を与えられた」。give の過去分詞は given です。"]]},
 con:{n:"Conditionals 仮定の文",
  intro:"if を使う文は、「どのくらい本当らしいか」で形が変わります。if の節の中では、未来のことでも will を使わず、現在形にします。",
  head:["Type","Form","Example"],
  rows:[["Zero","if + present, present","If you heat ice, it melts."],["First (real future)","if + present, will + base","If it rains, we will stay at home."],["Second (unreal now)","if + past, would + base","If I had more time, I would learn Korean."],["Third (unreal past)","if + past perfect, would have + past participle","If she had asked, we would have helped her."],["Mixed","if + past perfect, would + base","If I had studied law, I would be a lawyer now."]],
  ex:[X("If it rains, we will stay at home.","雨が降ったら、家にいる。実際にありうることです。if の節は現在形です。",[{k:"sub",w:[["If","CJ"],["it","S"],["rains,","V"]]},{k:"main",w:[["we","S"],["will","V"],["stay","V2"],["at home.","A"]]}]),
   X("If I had more time, I would learn Korean.","もっと時間があれば、韓国語を学ぶのに。今は時間がない、という意味です。",[{k:"sub",w:[["If","CJ"],["I","S"],["had","V"],["more time,","O"]]},{k:"main",w:[["I","S"],["would","V"],["learn","V2"],["Korean.","O"]]}]),
   X("If she had asked, we would have helped her.","彼女が頼んでくれたら、助けたのに。過去に起こらなかったことです。",[{k:"sub",w:[["If","CJ"],["she","S"],["had","V"],["asked,","V2"]]},{k:"main",w:[["we","S"],["would","V"],["have helped","V2"],["her.","O"]]}]),
   X("I would accept the offer if the salary were higher.","給料がもっと高ければ、その申し出を受けるのに。主節が先でも、形は同じです。were は全ての人称に使えます。",[{k:"main",w:[["I","S"],["would","V"],["accept","V2"],["the offer","O"]]},{k:"sub",w:[["if","CJ"],["the salary","S"],["were","V"],["higher.","C"]]}]),
   X("If you heat ice, it melts.","氷を熱すれば溶ける。いつでも成り立つ事実は、両方の節が現在形です。",[{k:"sub",w:[["If","CJ"],["you","S"],["heat","V"],["ice,","O"]]},{k:"main",w:[["it","S"],["melts.","V"]]}])],
  pairs:[["If it will rain, we stay home.","If it rains, we will stay at home.","if の節では未来でも現在形を使います。will は主節に置きます。"],["If I would have time, I would help.","If I had time, I would help.","if の節に would は入れません。過去形を使います。"],["If she had known, she would told us.","If she had known, she would have told us.","第3条件の主節は would have + 過去分詞です。"],["Unless you don't hurry, we will miss it.","Unless you hurry, we will miss it.","unless は if … not の意味です。not を重ねません。"]],
  q:[["If it ____ tomorrow, we will cancel the trip.",["rains","will rain","would rain","rained"],"rains","if の節は、未来のことでも現在形です。"],
   ["If I ____ you, I would ask for help.",["were","am","will be","would be"],"were","現実とは違う仮定では、were を使います。"],
   ["If they had left earlier, they ____ the train.",["would have caught","would catch","will catch","had caught"],"would have caught","過去の仮定の主節は would have + 過去分詞です。"],
   ["Which sentence is correct?",["If I would know, I would tell you.","If I knew, I would tell you.","If I knew, I will tell you.","If I had knew, I would tell you."],"If I knew, I would tell you.","今の事実と違う仮定は、if + 過去形、would + 原形です。"],
   ["If you ____ water to 100 degrees Celsius, it boils.",["heat","will heat","would heat","heated"],"heat","いつでも成り立つ事実は、現在形と現在形です。"],
   ["I ____ the job if they had offered it.",["would have accepted","would accept","will accept","had accepted"],"would have accepted","if 節が had offered なので、主節は would have + 過去分詞です。"],
   ["____ you leave now, you will be on time.",["If","Unless","Although","Because of"],"If","「今出れば間に合う」は if です。unless は「出なければ」の意味になります。"],
   ["If she ____ harder, she would pass the exam.",["studied","studies","had studied","will study"],"studied","今の仮定で、would pass があるので、if の節は過去形です。"]]},
 rel:{n:"Relative clauses 関係節",
  intro:"関係節は、名詞のあとに置いて、その名詞を説明する節です。人には who、物には which か that、持ち主には whose、場所には where を使います。関係詞が節の中で目的語のときは、省略できます。",
  head:["Word","Used for","Example"],
  rows:[["who","people","I met the woman who runs the lab."],["which / that","things","She wrote a report that changed our strategy."],["whose","owner","She works for a company whose products are sold worldwide."],["where","places","That is the town where I grew up."],["(omitted)","object of the clause","This is the book I recommended."]],
  ex:[X("I met the woman who runs the lab.","私は研究室を運営している女性に会った。who は節の主語の役をします。",[{k:"main",w:[["I","S"],["met","V"],["the woman","O"]]},{k:"sub",w:[["who","CJ"],["runs","V"],["the lab.","O"]]}]),
   X("This is the book I recommended.","これは私が勧めた本だ。目的語の関係詞（that）が省略されています。節は S+V の順です。",[{k:"main",w:[["This","S"],["is","V"],["the book","C"]]},{k:"sub",w:[["I","S"],["recommended.","V"]]}]),
   X("She works for a company whose products are sold worldwide.","彼女は製品が世界中で売られている会社で働いている。whose は「その会社の」の意味です。",[{k:"main",w:[["She","S"],["works","V"],["for a company","A"]]},{k:"sub",w:[["whose","CJ"],["products","S"],["are","V"],["sold","V2"],["worldwide.","A"]]}]),
   X("That is the town where I grew up.","あれは私が育った町だ。where のあとは S+V の順です。",[{k:"main",w:[["That","S"],["is","V"],["the town","C"]]},{k:"sub",w:[["where","CJ"],["I","S"],["grew up.","V"]]}])],
  pairs:[["The man who he called me is Tom.","The man who called me is Tom.","who が主語なので、he を重ねません。"],["The book what I read was good.","The book that I read was good.","what は名詞を説明する関係詞としては使いません。that か which にします。"],["The company which its products are cheap grew.","The company whose products are cheap grew.","「その会社の製品」は whose products です。"],["I like the town which I grew up.","I like the town where I grew up.","場所には where を使います。which なら in which / which I grew up in です。"]],
  q:[["The woman ____ lives next door is a doctor.",["who","which","whose","where"],"who","人で、節の主語になる関係詞は who です。"],
   ["This is the house ____ my grandparents lived.",["where","who","whose","what"],"where","場所を説明するので where です。"],
   ["She is the author ____ book won the prize.",["whose","who","which","that"],"whose","「その著者の本」なので whose です。"],
   ["Which sentence is correct?",["The film that I saw it was boring.","The film that I saw was boring.","The film what I saw was boring.","The film who I saw was boring."],"The film that I saw was boring.","関係詞が目的語の役をするので、it を重ねません。"],
   ["Which word can be left out? The report ____ she wrote was long.",["that","who","whose","where"],"that","目的語の関係詞は省略できます。"],
   ["The students ____ passed the exam got a certificate.",["who","whose","where","which"],"who","人で、主語の役をします。"],
   ["He is the colleague ____ I share an office with.",["that","where","whose","what"],"that","人を説明し、節の中で目的語の役をします。省略もできます。"],
   ["The idea ____ she proposed was accepted.",["that","who","whose","where"],"that","物を説明し、目的語の役をする関係詞です。"]]} ,pre:{n:"Prepositions 前置詞（時・場所・期間）",
  intro:"日本語の「に」「で」は、英語では at / on / in などに分かれます。時と場所の前置詞は、どれも「点 → 面・日 → 広がり」の順に考えると整理できます。期間は for / since / during、期限は by / until を使い分けます。",
  head:["Use","Preposition","Example"],
  rows:[["Clock time, a point","at","The meeting starts at 9 o'clock."],["Day, date","on","We met on Monday."],["Month, year, season","in","She moved to Essen in 2024."],["Length of time","for","I have lived here for three years."],["Starting point","since","I have worked here since March."],["Deadline (not later than)","by","Please send it by Friday."],["Until (continues up to)","until","The shop is open until 8 p.m."],["Point place","at","He is waiting at the station."],["Inside, a city or country","in","The keys are in the drawer."],["Surface, transport","on","The poster is on the wall."]],
  ex:[X("The meeting starts at 9 o'clock on Monday.","会議は月曜日の9時に始まる。時刻は at、曜日は on です。小さい単位から大きい単位の順に並べるのが普通です。",[{k:"main",w:[["The meeting","S"],["starts","V"],["at 9 o'clock","A"],["on Monday.","A"]]}]),
   X("I have lived here for three years.","私はここに3年間住んでいる。期間の長さは for、完了形と使います。",[{k:"main",w:[["I","S"],["have","V"],["lived","V2"],["here","A"],["for three years.","A"]]}]),
   X("She has worked here since March.","彼女は3月からここで働いている。起点は since で、これも完了形と使います。",[{k:"main",w:[["She","S"],["has","V"],["worked","V2"],["here","A"],["since March.","A"]]}]),
   X("Please send the report by Friday.","金曜日までにレポートを送ってください。by は期限です。命令文では主語を省きます。",[{k:"main",w:[["Please",null],["send","V"],["the report","O"],["by Friday.","A"]]}]),
   X("We stayed at the hotel during the conference.","私たちは会議の間、そのホテルに泊まった。during のあとは出来事の名詞です。",[{k:"main",w:[["We","S"],["stayed","V"],["at the hotel","A"],["during the conference.","A"]]}])],
  pairs:[["I will see you in Monday.","I will see you on Monday.","曜日と日付は on です。"],["I live here since 2020.","I have lived here since 2020.","since は現在完了と使います。"],["I work here for three years.","I have worked here for three years.","今まで続く期間の for も、完了形と使います。"],["She arrived to the station at 8.","She arrived at the station at 8.","arrive のあとは at（場所の点）か in（都市・国）です。to は使いません。"],["The report is due until Friday.","The report is due by Friday.","期限（遅くとも）は by です。until は「その時まで続く」意味です。"],["I was waiting on the bus stop.","I was waiting at the bus stop.","地点は at です。"]],
  q:[["The train leaves ____ 7:45.",["at","on","in","by"],"at","時刻は at です。"],
   ["My birthday is ____ 14 July.",["on","in","at","by"],"on","日付は on です。"],
   ["I have studied German ____ two years.",["for","since","during","by"],"for","期間の長さは for です。"],
   ["I have studied German ____ 2024.",["since","for","during","until"],"since","起点（2024年）があるので since です。"],
   ["Please finish the task ____ Friday. (Friday is the deadline.)",["by","until","for","during"],"by","期限（遅くとも）は by です。"],
   ["The office is open ____ 6 p.m., then it closes.",["until","by","since","during"],"until","6時まで続く、という意味です。"],
   ["The poster is ____ the wall.",["on","at","in","by"],"on","壁などの面には on を使います。"],
   ["She arrived ____ the airport at noon.",["at","in","to","on"],"at","arrive のあとは at + 場所の点、in + 都市・国です。to は使いません。"]]}
 ,art:{n:"Articles 冠詞（a / the / なし）",
  intro:"日本語には冠詞がないので、選び方を決まりで覚えます。初めて出てくる数えられるものは a / an、話し手と聞き手が特定できるものは the、一般的な話や数えられない名詞は冠詞なしです。",
  head:["Case","Article","Example"],
  rows:[["First mention, one of many","a / an","I bought a laptop yesterday."],["Already known, or only one","the","The laptop is very fast. / The sun rises in the east."],["General: plural or uncountable","(none)","Prices are rising. / Water is essential."],["Job or kind after be","a / an","She is an engineer."],["Superlative, ordinal","the","He is the best player. / the first day"],["Fixed phrases","(none)","by bus, at home, go to work"]],
  ex:[X("I bought a laptop yesterday.","昨日、ノートパソコンを買った。初めて出てくる、数えられる名詞は a です。",[{k:"main",w:[["I","S"],["bought","V"],["a laptop","O"],["yesterday.","A"]]}]),
   X("The laptop is very fast.","そのノートパソコンはとても速い。すでに話に出たものは the です。",[{k:"main",w:[["The laptop","S"],["is","V"],["very fast.","C"]]}]),
   X("Prices are rising.","物価が上がっている。一般的な複数形は、冠詞なしです。",[{k:"main",w:[["Prices","S"],["are","V"],["rising.","V2"]]}]),
   X("She is an engineer.","彼女は技術者だ。職業は a / an を付けます。母音の音の前では an です。",[{k:"main",w:[["She","S"],["is","V"],["an engineer.","C"]]}]),
   X("He is the best player in the team.","彼はチームで一番の選手だ。最上級には the を付けます。",[{k:"main",w:[["He","S"],["is","V"],["the best player","C"],["in the team.","A"]]}])],
  pairs:[["I am student.","I am a student.","数えられる名詞の単数形には、a か the が必要です。"],["The life is short.","Life is short.","一般的な話で、数えられない名詞は冠詞なしです。"],["She plays the football.","She plays football.","スポーツ名には the を付けません。"],["I have a luggage.","I have some luggage. / I have a bag.","luggage は数えられない名詞です。a は付けません。"],["He is best player.","He is the best player.","最上級には the を付けます。"],["I go to the work by the bus.","I go to work by bus.","go to work と by bus は、冠詞なしの決まった形です。"]],
  q:[["I saw ____ interesting film yesterday.",["an","a","the","(no article)"],"an","interesting は母音の音で始まるので an です。"],
   ["I saw a film yesterday. ____ film was about space.",["The","A","An","(no article)"],"The","すでに話に出た film なので the です。"],
   ["____ water boils at 100 degrees Celsius.",["(no article)","A","An","The"],"(no article)","一般的な事実で、数えられない名詞なので、冠詞なしです。"],
   ["She works as ____ translator.",["a","an","the","(no article)"],"a","職業は a を付けます。translator は子音の音で始まります。"],
   ["He is ____ tallest student in the class.",["the","a","an","(no article)"],"the","最上級には the を付けます。"],
   ["We usually go to work ____.",["by bus","by the bus","by a bus","in bus"],"by bus","by + 交通手段は、冠詞なしです。"],
   ["I need ____ advice.",["some","an","a","many"],"some","advice は数えられない名詞です。a / an は付けられません。"],
   ["____ sun rises in the east.",["The","A","An","(no article)"],"The","世界に1つしかないものは the です。"]]}

};
var TL=["pas","con","rel","pre","art"];
function qs(k){return T[k].q.map(function(x){return{q:x[0],o:shuf(x[1]),a:x[2],e:x[3],l:"en"}})}
A.egt=function(v){if(T[v]){U.eg=v;U.q=null}};
A.egq=function(v){startQ(shuf(qs(v)),"esg","en")};
P.esg=function(){if(U.q&&U.q.mis==="esg")return'<h1>English grammar</h1><div class="row">'+btn("qagain","","← Back","g")+'</div>'+quizHTML();
 var k=U.eg&&T[U.eg]?U.eg:"pas",d=T[k];
 return'<h1>English grammar <span class="tag">Preview</span></h1><p class="sub">Five topics for upper-intermediate learners. Form, colour-coded examples, common mistakes and a short quiz.</p>'
 +'<div class="row">'+TL.map(function(x){return btn("egt",x,T[x].n,k===x?"y":"g")}).join("")+'</div>'
 +'<div class="card"><h2>'+esc(d.n)+'</h2><p>'+esc(d.intro)+'</p>'+vtb(d.head,d.rows)+'</div>'
 +'<div class="card"><h2>Sentence analysis</h2><p class="mu">色と語の下の文字で、役割が分かります。</p>'+d.ex.map(E22.eSent).join("")+E22.eLegend()+'</div>'
 +'<div class="card"><h2>Wrong and right</h2>'+vtb(["Wrong","Right","理由"],d.pairs)+'</div>'
 +'<div class="card"><h2>Quiz</h2><p class="mu">8 questions. Answers and results are saved in your progress and mistake log.</p><div class="row">'+btn("egq",k,"Start the quiz")+'</div></div>'
 +'<p class="mu">Written by Claude. Not checked against a grammar reference and not reviewed by a native speaker. Role names are a simplified school-grammar set.</p>'};
SUBN.en.push(["esg","Grammar topics"]);PAR.esg="h_en";
})();
