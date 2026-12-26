/* v37: tools removed from the app (AI lesson, Vocabulary Plus, My words, Diagrams, Research library, Sources you added).
   The word-saving buttons that fed My words are removed from News lessons and Video. */
(function(){
var RX=/<button class="btn[^"]*" data-a="(?:nsave|vsave)"[^>]*>[^<]*<\/button>\s*/g,RS=/<span class="mu">Saved to My words<\/span>\s*/g;
["learn","yt"].forEach(function(p){var o=P[p];if(o)P[p]=function(){return o().replace(RX,"").replace(RS,"")}});
})();
