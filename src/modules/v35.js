/* v35: the Claude voice is the default again. v9 picks it when it is available and nothing was chosen.
   This undoes the browser default that an earlier v35 saved for people who never chose an engine. */
(function(){S.set=S.set||{};if(!S.set.engineChosen&&S.set.engine==="browser"){delete S.set.engine;save()}})();
