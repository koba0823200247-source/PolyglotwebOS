/* v33: remove the two preview pages from the menu (News Lab preview, Skills Lab preview). News lessons, AI Lab and Video Hub cover their use. */
(function(){var n=navHTML;navHTML=function(){var h=n();["skl","news"].forEach(function(p){h=h.replace(new RegExp('<button class="nav[^"]*" data-p="'+p+'"[^>]*>[\\s\\S]*?</button>'),"")});return h}})();
