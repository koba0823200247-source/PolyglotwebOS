/* ===== V13: Backup and restore of progress ===== */
/* All progress lives in S (localStorage key polyglot-os-v3). A backup is JSON: {app, format, exported, data:S}. */
var BKFMT=1;
function bkSum(d){var m=0,k;for(k in (d.log||{}))m+=(d.log[k]&&d.log[k].min)||0;
 return{days:Object.keys(d.log||{}).length,les:Object.keys(d.les||{}).length,cards:Object.keys(d.sr||{}).length,mist:Object.keys(d.mx||{}).length,min:Math.round(m)}}
function bkTxt(s){return s.days+" active days, "+s.les+" lessons, "+s.cards+" cards started, "+s.mist+" logged mistakes, about "+s.min+" min"}
function bkMake(){S.bkd=new Date().toISOString().slice(0,10);return JSON.stringify({app:"polyglot-os",format:BKFMT,exported:new Date().toISOString(),data:S})}
function bkKind(v){return Array.isArray(v)?"array":v===null?"null":typeof v}
function bkCheck(txt){
 txt=String(txt||"").trim();
 if(!txt)return{ok:false,msg:"Nothing to check. Choose a backup file or paste its text first."};
 if(txt.length>8000000)return{ok:false,msg:"The text is larger than 8 MB. This is not a POLYGLOT OS backup."};
 var o;try{o=JSON.parse(txt)}catch(e){return{ok:false,msg:"This is not valid JSON. The text may be cut off or edited."}}
 if(!o||typeof o!=="object"||o.app!=="polyglot-os")return{ok:false,msg:"This is not a POLYGLOT OS backup (the app marker is missing)."};
 if(o.format!==BKFMT)return{ok:false,msg:"Backup format "+esc(o.format)+" is not supported. This page reads format "+BKFMT+"."};
 var d=o.data;if(bkKind(d)!=="object")return{ok:false,msg:"The backup has no progress data."};
 for(var k in INIT){if(k in d&&bkKind(d[k])!==bkKind(INIT[k]))return{ok:false,msg:"The field “"+k+"” has the wrong type. The file may be damaged."}}
 return{ok:true,data:d,date:o.exported||"",sum:bkSum(d)}}
function bkApply(d){
 U.bkprev=JSON.stringify(S);
 var copy=JSON.parse(JSON.stringify(d)),k;
 for(k in S)delete S[k];
 for(k in copy){if(k==="__proto__"||k==="constructor"||k==="prototype")continue;S[k]=copy[k]}
 for(k in INIT)if(!(k in S))S[k]=JSON.parse(JSON.stringify(INIT[k]));
 U.q=null;U.open=null}
function bkCard(){
 var chk=U.bkchk,h='<div class="card" id="bkcard" style="margin-top:16px"><h2>Back up and restore your progress</h2>'+
 '<p class="mu">Your progress is saved only in this browser and only for this web address. A different address, a different browser, a private window or cleared site data starts empty. Make a backup before you move or clear anything.</p>'+
 '<p><b>Last backup made on this page:</b> '+esc(S.bkd||"never")+'</p>'+
 '<h3>Back up</h3><div class="row">'+btn("bkmake","","Create backup text")+(U.bkout?btn("bkcopy","","Copy")+btn("bkdl","","Download file"):"")+'</div>'+
 (U.bkout?'<textarea id="bkout" rows="4" readonly>'+esc(U.bkout)+'</textarea><p class="mu">'+esc(bkTxt(bkSum(S)))+'. Inside the claude.ai viewer, downloads are blocked: use Copy and save the text in a file called polyglot-backup.json.</p>':"")+
 '<h3 style="margin-top:18px">Restore</h3><p class="mu">Choose a backup file, or paste its text. Nothing changes until you press Replace.</p>'+
 '<input type="file" id="bkf" accept=".json,application/json,text/plain"><textarea data-u="bkin" id="bkin" rows="4" placeholder="Paste the backup text here">'+esc(U.bkin)+'</textarea>'+
 '<div class="row" style="margin:10px 0 0">'+btn("bkcheck","","Check backup")+'</div>';
 if(chk){
  if(!chk.ok)h+='<p style="color:#B3261E;margin-top:10px"><b>Not restored.</b> '+chk.msg+'</p>';
  else h+='<div class="card" style="margin-top:10px"><p><b>This backup is valid.</b> Made '+esc(chk.date?chk.date.slice(0,10):"on an unknown date")+'.</p><p class="mu">Backup: '+esc(bkTxt(chk.sum))+'.<br>This browser now: '+esc(bkTxt(bkSum(S)))+'.</p><p>Replace removes the progress in this browser and uses the backup instead. You can undo it until you reload the page.</p><div class="row">'+btn("bkapply","","Replace my progress with this backup")+'</div></div>'}
 if(U.bkmsg)h+='<p style="margin-top:10px"><b>'+esc(U.bkmsg)+'</b></p>';
 if(U.bkprev)h+='<div class="row" style="margin:10px 0 0">'+btn("bkundo","","Undo last restore")+'</div>';
 return h+'</div>'}
A.bkmake=function(){U.bkout=bkMake();U.bkmsg="Backup text created. Copy it or download it now."};
A.bkcopy=function(){var t=U.bkout||"";try{navigator.clipboard.writeText(t).then(function(){U.bkmsg="Copied.";render()},function(){U.bkmsg="Copy was blocked. Select the text in the box and copy it by hand.";render()})}catch(e){U.bkmsg="Copy was blocked. Select the text in the box and copy it by hand."}};
A.bkdl=function(){try{var b=new Blob([U.bkout||""],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="polyglot-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);U.bkmsg="Download started. If no file appears, use Copy instead."}catch(e){U.bkmsg="Download is not available here. Use Copy instead."}};
A.bkcheck=function(){U.bkchk=bkCheck(U.bkin);U.bkmsg=""};
A.bkapply=function(){var c=bkCheck(U.bkin);if(!c.ok){U.bkchk=c;return}bkApply(c.data);U.bkchk=null;U.bkin="";U.bkmsg="Progress restored from the backup."};
A.bkundo=function(){if(!U.bkprev)return;var d=JSON.parse(U.bkprev),k;for(k in S)delete S[k];for(k in d)S[k]=d[k];U.bkprev=null;U.bkmsg="Restore undone. Your earlier progress is back."};
document.addEventListener("change",function(e){var t=e.target;if(t&&t.id==="bkf"&&t.files&&t.files[0]){var f=t.files[0];
 if(f.size>8000000){U.bkchk={ok:false,msg:"The file is larger than 8 MB."};render();return}
 var r=new FileReader();r.onload=function(){U.bkin=String(r.result||"");U.bkchk=bkCheck(U.bkin);U.bkmsg="";render()};r.onerror=function(){U.bkchk={ok:false,msg:"The file could not be read."};render()};r.readAsText(f)}});
var __bkprog=P.prog;P.prog=function(){return __bkprog()+bkCard()};
