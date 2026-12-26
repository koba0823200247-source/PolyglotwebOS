/* v39: German-only mode. Other languages stay in the code (and the repo tag v37-5lang) but are hidden. */
(function(){
"use strict";
S.set=S.set||{};
var KEEP=["de"];
for(var i=LGS.length-1;i>=0;i--){if(KEEP.indexOf(LGS[i])<0)LGS.splice(i,1)}
var cl0=curLang;curLang=function(){return cl0()||"de"};
if(/^(h_|)(en|it|zh|ko)$|^(pb|acad)$/.test(pg))pg="h_de";
["en","it","zh","ko"].forEach(function(l){if(U.l===l)U.l="de";if(U.al===l)U.al="de";if(U.vl===l)U.vl="de";if(U.yl===l)U.yl="de"});
dueAll=function(){return dueList().length};
var n0=navHTML;navHTML=function(){return n0().replace('<div class="nsec">Languages</div>','<div class="nsec">Deutsch</div>')};
})();
(function(){var or=P.review;P.review=function(){return or().replace(/<div class="chk"><i class="dotc"[^>]*><\/i><span class="sp"><b>(?:Italiano|中文 Mandarin|한국어 Korean|English)<\/b>[\s\S]*?<\/div>/g,"").replace("(grammar, German and English lessons, Mandarin tone quiz, Korean reading drill)","(grammar and lessons)")}})();
