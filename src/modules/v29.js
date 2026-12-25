/* v29: words from outside videos, shown inside the existing German Core screens (Reading band card and word detail). */
(function(){
if(typeof P==="undefined"||typeof DEVID==="undefined"||!window.DE25)return;
var DM=DE25.DM,BS=250;
function mmss(s){var m=Math.floor(s/60),x=s%60;return m+":"+(x<10?"0":"")+x}
function lk(v,s){return"https://youtu.be/"+v.id+"?t="+s}
function aTime(v,s){return'<a class="vlk" target="_blank" rel="noopener" href="'+lk(v,s)+'">▶ '+mmss(s)+"</a>"}
window.VIDWORD=function(e){var h="";DEVID.forEach(function(v){var o=v.w[e.r];if(o)h+='<div class="vrow">'+aTime(v,o[1])+' <span class="mu">'+esc(v.ch)+" · "+esc(v.t)+" · "+o[0]+"×</span></div>"});
 return h?'<div class="ey" style="margin:14px 0 6px">In videos</div><div class="vbox">'+h+'<p class="mu" style="margin:6px 0 0;font-size:12px">時刻リンクで YouTube が別タブで開きます(動画の最初に出てくる場面)。単語の照合は自動で、活用形や同形の別語で外れることがあります。</p></div>':""};
window.VIDHTML=function(b){var lo=b*BS+1,hi=b*BS+BS,h="";
 DEVID.forEach(function(v,vi){var L=[];Object.keys(v.w).forEach(function(k){k=+k;if(k>=lo&&k<=hi&&DM[k])L.push([k,v.w[k][0],v.w[k][1]])});L.sort(function(a,c){return a[2]-c[2]});
  var all=U.vall&&U.vall[vi+"-"+b],show=all?L:L.slice(0,30);
  h+='<div class="card vcard"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="ey" style="margin:0 0 2px">Video</div><b>'+esc(v.t)+'</b><div class="mu">'+esc(v.ch)+" · "+v.min+" min"+(v.nocap?"":" · タイトルは初級者向け(Beginners)と表示")+"</div></div><a class=\"btn g\" target=\"_blank\" rel=\"noopener\" href=\"https://youtu.be/"+v.id+'">▶ 開く</a></div>';
  if(v.nocap)h+='<p class="mu" style="margin:8px 0 0">日本語の音声のあとにドイツ語が流れる聞き流し動画(約1000フレーズ)です。YouTube の自動字幕が、ドイツ語の部分を日本語の文字で誤認識していたため、単語の照合はしていません。リンクで開いて聞く用です。</p>';
  else if(!L.length)h+='<p class="mu" style="margin:8px 0 0">この帯('+lo+"–"+hi+")の単語は、この動画の字幕から見つかりませんでした。</p>";
  else{h+='<p class="mu" style="margin:8px 0 6px">この帯の単語のうち <b>'+L.length+"語</b> がこの動画に出てきます(出てくる順)。語をタップで単語詳細、▶ の時刻で動画の該当場面へ。</p><div class=\"vchips\">";
   show.forEach(function(x){var e=DM[x[0]];h+='<span class="vchip"><button class="btn g dchip" data-a="dtk" data-v="'+e.r+'">'+esc(DE25.disp(e))+'</button>'+aTime(v,x[2])+(x[1]>1?'<small class="mu">'+x[1]+"×</small>":"")+"</span>"});
   h+="</div>";if(L.length>show.length)h+='<div class="row" style="margin-top:8px"><button class="btn g" data-a="vall" data-v="'+vi+"-"+b+'">全部見る ('+L.length+")</button></div>"}
  if(!v.nocap)h+='<p class="mu" style="margin:8px 0 0;font-size:12px">字幕は YouTube の自動字幕から取得し、単語の一致は自動判定です。字幕の本文はこのサイトには保存していません。</p></div>'});
 return h};
A.vall=function(v){U.vall=U.vall||{};U.vall[v]=true};
})();
