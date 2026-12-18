/* v16: personal conjugation tables for the 26 German verbs in VP (rule-generated, checked against the principal parts in fm) */
(function(){
var st=document.createElement("style");st.textContent=
'.cjb{margin:18px 0}.cjg{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin-top:8px}'
+'.cjc{border:1px solid #e6e8ec;border-radius:14px;padding:10px 12px;min-width:0}.cjc h4{margin:0 0 6px;font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:#5b6070}'
+'.cjr{display:flex;gap:8px;padding:3px 0;font-size:15px;min-width:0;flex-wrap:wrap}.cjp{width:58px;flex:none;color:#8a8f9c;font-size:13px;padding-top:1px}'
+'.cje{color:#1F5A9E;font-weight:700}.cjx{color:#B3363F;font-weight:700;background:#fde2e4;border-radius:4px;padding:0 2px}'
+'.cjn{font-size:12.5px;color:#5b6070;margin-top:8px;line-height:1.5}.cjk{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px}';
document.head.appendChild(st);
function sp(inf){return/(er|el)n$/.test(inf)?[inf.slice(0,-1),"n"]:[inf.slice(0,-2),"en"]}
/* inf = simple infinitive; sep = separable prefix; refl; ps = strong past stem; du/er = [base,end] with stem change; eln = ich drops e */
var CJ={
entscheiden:{inf:"entscheiden",ps:"entschied"},
vorschlagen:{inf:"schlagen",sep:"vor",ps:"schlug",du:["schläg","st"],er:["schläg","t"]},
erreichen:{inf:"erreichen"},
verbessern:{inf:"verbessern"},
berücksichtigen:{inf:"berücksichtigen"},
überzeugen:{inf:"überzeugen"},
"sich bewerben":{inf:"bewerben",refl:1,ps:"bewarb",du:["bewirb","st"],er:["bewirb","t"]},
zusammenarbeiten:{inf:"arbeiten",sep:"zusammen"},
bewältigen:{inf:"bewältigen"},
entwickeln:{inf:"entwickeln",eln:1},
erklären:{inf:"erklären"},
vereinbaren:{inf:"vereinbaren"},
abhängen:{inf:"hängen",sep:"ab",ps:"hing"},
beitragen:{inf:"tragen",sep:"bei",ps:"trug",du:["träg","st"],er:["träg","t"]},
erwarten:{inf:"erwarten"},
unterstützen:{inf:"unterstützen"},
auswirken:{inf:"wirken",sep:"aus",refl:1},
verändern:{inf:"verändern"},
nutzen:{inf:"nutzen"},
ersetzen:{inf:"ersetzen"},
fördern:{inf:"fördern"},
verlangen:{inf:"verlangen"},
betreffen:{inf:"betreffen",ps:"betraf",du:["betriff","st"],er:["betriff","t"]},
verzichten:{inf:"verzichten"},
"sich beschäftigen":{inf:"beschäftigen",refl:1},
erfordern:{inf:"erfordern"}};
var PR=["ich","du","er/sie/es","wir","ihr","sie/Sie"],RF=["mich","dich","sich","uns","euch","sich"],AUX=["habe","hast","hat","haben","habt","haben"];
function conj(e){var c=CJ[e.w];if(!c)return null;
 var sw=sp(c.inf),s=sw[0],te=/[td]$/.test(s),sz=/[sßzx]$/.test(s),P=[],T=[];
 var ichb=c.eln?s.slice(0,-2)+s.slice(-1):s;
 P.push([ichb,"e"]);P.push(c.du?c.du:[s,sz?"t":te?"est":"st"]);P.push(c.er?c.er:[s,te?"et":"t"]);P.push([s,sw[1]]);P.push([s,te?"et":"t"]);P.push([s,sw[1]]);
 var pc=!!c.du;
 for(var k=0;k<6;k++){P[k]={b:P[k][0],e:P[k][1],c:pc&&(k===1||k===2)}}
 if(c.ps){var d=/[td]$/.test(c.ps);var en=["","st","","en","t","en"];if(d){en[1]="est";en[4]="et"}
  for(k=0;k<6;k++)T.push({b:c.ps,e:["","st","","en","t","en"].map(function(x,j){return d&&j===1?"est":d&&j===4?"et":x})[k],c:1})}
 else{var te2=/[td]$/.test(s),ee=te2?["ete","etest","ete","eten","etet","eten"]:["te","test","te","ten","tet","ten"];for(k=0;k<6;k++)T.push({b:s,e:ee[k],c:0})}
 var pp=e.fm.split(" · ")[2].replace(/^hat /,"").replace(/^sich /,"");
 return{P:P,T:T,pp:pp,c:c}}
function tail(c,k){return(c.refl?" "+RF[k]:"")+(c.sep?" "+c.sep:"")}
function plain(f,c,k){return f.b+f.e+tail(c,k)}
function perf(c,pp,k){return AUX[k]+(c.refl?" "+RF[k]:"")+" "+pp}
window.cjForms=function(e){var r=conj(e);if(!r)return null;var o={P:[],T:[],F:[]};for(var k=0;k<6;k++){o.P.push(PR[k]+" "+plain(r.P[k],r.c,k));o.T.push(PR[k]+" "+plain(r.T[k],r.c,k));o.F.push(PR[k]+" "+perf(r.c,r.pp,k))}return o};
function cell(f,c,k){return'<span>'+(f.c?'<span class="cjx">'+esc(f.b)+'</span>':esc(f.b))+'<span class="cje">'+esc(f.e)+'</span>'+esc(tail(c,k))+'</span>'}
function block(i){var e=VP[i],r=conj(e);if(!r)return"";
 function col(t,fn){var h='<div class="cjc"><h4>'+t+'</h4>';for(var k=0;k<6;k++)h+='<div class="cjr"><span class="cjp">'+PR[k]+'</span>'+fn(k)+'</div>';return h+'</div>'}
 var note=r.c.du?"Stem change in du and er/sie/es (marked red).":"No stem change in the present.";
 if(r.c.ps)note+=" Strong verb: the past stem changes (marked red).";
 return'<div class="vh">Conjugation</div><div class="cjb"><div class="cjg">'
 +col("Präsens",function(k){return cell(r.P[k],r.c,k)})+col("Präteritum",function(k){return cell(r.T[k],r.c,k)})
 +col("Perfekt",function(k){return'<span>'+esc(perf(r.c,r.pp,k))+'</span>'})+'</div>'
 +'<div class="cjn"><span class="cjk" style="background:#1F5A9E"></span>ending &nbsp;<span class="cjk" style="background:#fde2e4;border:1px solid #B3363F"></span>stem change. '+note+' Forms are built from rules and checked against the three principal parts in the data. AI-written, not reviewed by a native speaker or teacher.</div>'
 +'<div class="row" style="margin-top:8px">'+btn("cjq",i,"Practice these forms (4 questions)","g")+'</div></div>'}
var __vpE16=vpEntry;vpEntry=function(i){var h=__vpE16(i),e=VP[i];if(e.t!=="v"||!CJ[e.w])return h;var b=block(i),m='<div class="vh">Examples (';var x=h.indexOf(m);return x>=0?h.slice(0,x)+b+h.slice(x):h+b};
function pick(c,pool,n){var u=[];pool.forEach(function(x){if(x!==c&&u.indexOf(x)<0)u.push(x)});return u.slice(0,n)}
A.cjq=function(v){var i=+v,e=VP[i],f=cjForms(e),r=conj(e),c=r.c,Q=[];
 function strip(s){return s.replace(/^\S+\s/,"")}
 function mk(q,right,pool,ex){var w=pick(right,pool,3);Q.push({q:q,o:shuf([right].concat(w)),a:right,e:ex,l:"de",say:right,sl:"de"})}
 var pst=function(k,t){return plain(r.P[k],c,k)};
 // du present
 var wrongDu=[plain({b:r.P[1].b,e:"st"},c,1),plain({b:r.P[1].b,e:"est"},c,1),plain({b:r.P[1].b,e:"t"},c,1),plain({b:r.P[0].b,e:"e"},c,1),plain({b:r.P[3].b,e:"en"},c,1),plain(r.P[2],c,1)];
 if(c.du)wrongDu.unshift(plain({b:r.P[0].b,e:"st"},c,1));
 mk("Präsens: du … ("+e.w+")",plain(r.P[1],c,1),wrongDu,"du-Form: "+plain(r.P[1],c,1)+(c.du?"。語幹の母音が変わる。":"。語幹+語尾。"));
 var wrongEr=[plain({b:r.P[0].b,e:"e"},c,2),plain({b:r.P[3].b,e:"en"},c,2),plain({b:r.P[1].b,e:"st"},c,2),plain({b:r.P[0].b,e:"st"},c,2)];
 mk("Präsens: er … ("+e.w+")",plain(r.P[2],c,2),wrongEr,"er/sie/es-Form: "+plain(r.P[2],c,2)+(c.du?"。語幹の母音が変わる。":"。"));
 var pt=r.T[0],wp=[plain({b:pt.b,e:"te"},c,0),plain({b:pt.b,e:"t"},c,0),plain({b:r.P[0].b,e:"e"},c,0),plain({b:pt.b,e:"en"},c,0),plain({b:r.P[0].b,e:"te"},c,0)];
 mk("Präteritum: ich … ("+e.w+")",plain(pt,c,0),wp,"Präteritum ich: "+plain(pt,c,0)+"。"+(c.ps?"不規則動詞なので過去幹が変わる。":"規則動詞は語幹+te。"));
 var pf=perf(c,r.pp,2),wf=["hat"+(c.refl?" sich":"")+" "+plain(pt,{},0).split(" ")[0]+(c.sep?" "+c.sep:""),"ist"+(c.refl?" sich":"")+" "+r.pp,"hat"+(c.refl?" sich":"")+" "+(c.sep?c.sep+c.inf:c.inf),"hat"+(c.refl?" sich":"")+" ge"+r.pp,"hat"+(c.refl?" sich":"")+" "+plain(r.P[2],{},2).split(" ")[0]];
 mk("Perfekt: er … ("+e.w+")",pf,wf,"Perfekt: "+pf+"。haben + Partizip II。");
 startQ(Q,"vplus","de")};
})();
