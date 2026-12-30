(function(){
var LESSONS=/*DATA*/;
function norm(t){return String(t||"").replace(/[\u00a0\u202f]/g," ").replace(/[’‘]/g,"'").replace(/\s+/g," ").trim().toLowerCase()}
var MAP={};LESSONS.forEach(function(l){MAP[l.k+"|"+norm(l.t)]=l});
var st=document.createElement("style");
st.textContent=".rich h3{margin:18px 0 6px;font-size:1.05rem}.rich ul{padding-left:20px;margin:6px 0}.rich li{margin:5px 0;line-height:1.5}.rich .rx{border:1px solid rgba(120,130,180,.35);border-radius:14px;padding:12px 14px;margin:10px 0;background:rgba(120,130,255,.07)}.rich .rx b.t{display:block;margin-bottom:4px}.rich .rx .sol{margin-top:6px}.rich details{margin:6px 0;padding:8px 12px;border:1px solid rgba(120,130,180,.35);border-radius:12px}.rich summary{cursor:pointer;font-weight:600}.rich .vie{padding:10px 14px;border-left:4px solid #f59e0b;border-radius:8px;background:rgba(245,158,11,.1);margin:10px 0}";
document.head.appendChild(st);
var busy=false;
function apply(){
 if(busy)return;
 var m=/^#fiche-([A-Za-z0-9]+)-(\d+)$/.exec(location.hash);
 var app=document.getElementById("app");
 if(!m||!app||app.querySelector(".rich"))return;
 var h1=app.querySelector("h1");if(!h1)return;
 var title=h1.textContent.replace(/^\S+\s+/,"");
 var L=MAP[m[1]+"|"+norm(title)]||MAP[m[1]+"|"+norm(h1.textContent)];
 if(!L)return;
 var keep=app.querySelector("p.keep");if(!keep)return;
 busy=true;
 var li=function(a){return "<ul>"+a.map(function(x){return "<li>"+x+"</li>"}).join("")+"</ul>"};
 var h='<div class="rich"><h3>🎯 Objectifs</h3><p>'+L.o+'</p><div class="vie"><b>Dans la vraie vie :</b> '+L.v+'</div>'
 +'<h3>📘 Définitions</h3>'+li(L.d)+'<h3>📌 À savoir</h3>'+li(L.r)
 +'<h3>✏️ Exemples résolus</h3>'+L.m.map(function(e){return '<div class="rx"><b class="t">'+e[0]+'</b>'+e[1]+'<div class="sol"><b>Réponse :</b> '+e[2]+'</div></div>'}).join("")
 +'<h3>⚠️ Erreurs fréquentes</h3>'+li(L.x)
 +'<p class="keep"><b>À retenir :</b> '+L.s+'</p>'
 +'<h3>🧠 Vérifie-toi</h3>'+L.c.map(function(e){return '<details><summary>'+e[0]+'</summary>'+e[1]+'</details>'}).join("")+'</div>';
 var h2=null,ul=null,hs=app.querySelectorAll("h2");
 for(var i=0;i<hs.length;i++){if(/Points cl/.test(hs[i].textContent)){h2=hs[i];ul=h2.nextElementSibling;break}}
 keep.insertAdjacentHTML("beforebegin",h);
 keep.remove();
 if(h2){if(ul&&ul.tagName==="UL")ul.remove();h2.remove()}
 busy=false;
}
function go(){try{apply()}catch(e){busy=false}}
window.addEventListener("hashchange",go);
var app0=document.getElementById("app");
if(app0)new MutationObserver(go).observe(app0,{childList:true});
go();
})();
