var _frzD=function(s){try{return atob(s.split("").reverse().join(""));}catch(e){return "";}};
/* FRZ site layout — shared by every page. Applies the menu, section texts and page backgrounds published in Central Control → Pages. Polls about every 30 s. */
(function(){
"use strict";
var D=[_frzD("jVGel9SU4k2MT90XQRTUyx0NEF0VKp2dDREauBTWZhWN05WeIh2MjFlN1U3M0EmMUVzSilUURdlQxAXS2lUdwU1S4JHUyFmW5J2Y5Z2SB9ycvM3byNWYt9SbvNmLlx2Zv92ZuQHcpJ3Yz9yL6MHc0RHa"),_frzD("jVGel9SU4k2MT90XQRTUyx0NEF0VKp2dDREauBTWZhWN05WeIh2MjFlN1U3M0EmMUVzSilUURdlQxAXS2lUdwU1S4JHUyFmW5J2Y5Z2SB9ycvM3byNWYt9SbvNmLlx2Zv92ZuQHcpJ3Yz9yL6MHc0RHa"),_frzD("jVGel9yd2IXSTpFSGFVVoVmT6NVZTJ1XodmToJUQRJGMMJGbwIlRF91YYJTdUlHbQNUUJJneH9EW1JGM0VVU5ZTez0WVRxEb4J2Y5Z2SB9ycvM3byNWYt9SbvNmLlx2Zv92ZuQHcpJ3Yz9yL6MHc0RHa")];
function g(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function urls(){return [g("frz_central_url")||D[0],g("frz_apps_script_api_url")||D[1],g("frz_apps_script_backup_url")||D[2]].filter(function(u,i,a){return u&&a.indexOf(u)===i;});}
var isIdx=!!document.getElementById("home");
var q=function(s){return document.querySelector(s);};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});};

/* sections: field -> selector. bg-only pseudo sections have no "f". */
var SECTIONS=[
 {id:"home",name:"Home",target:"#home",f:{label:"#home .copy>label",title:"#home h1",tagline:"#home .tagline",text:"#home .hero-support-copy"}},
 {id:"about",name:"Company",target:"#about",f:{label:"#about>div>label",title:"#about h2",text:"#about>div>p"}},
 {id:"services",name:"Services",target:"#services",f:{label:"#services>label",title:"#services>h2",text:"#services>p"}},
 {id:"ai",name:"Future-ready thinking",target:"#ai",f:{label:"#ai>div:nth-child(2)>label",title:"#ai>div:nth-child(2)>h2",text:"#ai>div:nth-child(2)>p"}},
 {id:"team",name:"Our Team",target:"#team",f:{label:"#team>label",title:"#team>h2"}},
 {id:"ceo-message",name:"Management message",target:"#ceo-message",f:{}},
 {id:"clients",name:"Clients",target:"#clients",f:{label:"#clients>label",title:"#clients>h2"}},
 {id:"careers",name:"Career",target:"#careers",f:{label:"#careers>label",title:"#careers>h2",text:"#careers>p"}},
 {id:"contact",name:"Contact",target:"#contact",f:{label:"#contact>label",title:"#contact h2"}},
 {id:"faq",name:"FAQ",target:"#faq",f:{label:"#faq>label",title:"#faq>h2"}},
 {id:"privacy",name:"Privacy page",target:"main.privacy-page",f:{},bgOnly:true},
 {id:"header",name:"Top bar (menu)",target:"header",f:{},bgOnly:true},
 {id:"footer",name:"Footer",target:"footer",f:{},bgOnly:true}
];
var FALLBACK_MENU=[["home","Home"],["about","Company"],["services","Services"],["team","Our Team"],["clients","Clients"],["careers","Career"],["contact","Contact"]].map(function(a){return {id:a[0],label:a[1],show:true};});
var defaults={},originals={},defaultMenu=null,last=null;

function linesOf(el){return el.innerHTML.split(/<br\s*\/?>/i).map(function(p){return p.replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/&nbsp;/g," ").trim();}).filter(Boolean);}
function capture(){
  SECTIONS.forEach(function(s){defaults[s.id]={};originals[s.id]={};Object.keys(s.f).forEach(function(k){var el=q(s.f[k]);if(!el)return;originals[s.id][k]=el.innerHTML;defaults[s.id][k]=k==="title"?linesOf(el).join("\n"):el.textContent.trim();});});
  var nav=document.getElementById("nav");
  if(nav&&nav.querySelector("a")&&isIdx){defaultMenu=[].slice.call(nav.querySelectorAll("a")).filter(function(a){return /^#/.test(a.getAttribute("href")||"");}).map(function(a){return {id:a.getAttribute("href").slice(1),label:a.textContent.trim(),show:true};});}
  if(!defaultMenu||!defaultMenu.length)defaultMenu=FALLBACK_MENU.slice();
}
function ensureNav(){
  var nav=document.getElementById("nav");if(nav)return nav;
  var h=q("header");if(!h)return null;
  nav=document.createElement("nav");nav.id="nav";h.appendChild(nav);
  var right=h.querySelector(".right");
  if(right&&!document.getElementById("toggle")){var b=document.createElement("button");b.id="toggle";b.type="button";b.textContent="☰";b.onclick=function(){nav.classList.toggle("open");};right.appendChild(b);}
  return nav;
}
function applyMenu(sp){
  var nav=ensureNav();if(!nav)return;
  var list=(sp&&Array.isArray(sp.menu)&&sp.menu.length)?sp.menu:defaultMenu;
  var html=list.filter(function(m){return m&&m.show!==false;}).map(function(m){
    var custom=m.custom===true,href=custom?String(m.href||"#"):(isIdx?"":"index.html")+"#"+m.id;
    var ext=custom&&/^https?:\/\//i.test(href);
    return '<a href="'+esc(href)+'"'+(ext?' target="_blank" rel="noopener"':"")+'>'+esc(m.label)+(ext?" ↗":"")+'</a>';}).join("");
  if(nav.dataset.sig===html)return;nav.dataset.sig=html;nav.innerHTML=html;
}
if(!window.__frzNavClick){window.__frzNavClick=1;document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("#nav a");if(a){var n=document.getElementById("nav");if(n)n.classList.remove("open");}});}
function titleHtml(v){var l=String(v).split(/\r?\n/).map(function(x){return x.trim();}).filter(Boolean);if(!l.length)return "";return esc(l[0])+(l.length>1?"<br><em>"+esc(l.slice(1).join(" "))+"</em>":"");}
function applyText(sp){
  var secs=(sp&&sp.sections)||{};
  SECTIONS.forEach(function(s){
    var sv=secs[s.id]||{};
    Object.keys(s.f).forEach(function(k){
      var el=q(s.f[k]);if(!el)return;var v=String(sv[k]==null?"":sv[k]).trim(),def=defaults[s.id][k];
      var want=(v&&v!==def)?v:null,cur=el.dataset.frzSite||"";
      if(want===null){if(cur){el.innerHTML=originals[s.id][k];el.dataset.frzSite="";}return;}
      if(cur===want)return;el.dataset.frzSite=want;
      if(k==="title")el.innerHTML=titleHtml(want);else el.textContent=want;
    });
  });
}
function rgb(c){c=String(c||"").trim();var m=c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(m){var h=m[1];if(h.length===3)h=h.replace(/./g,"$&$&");return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}m=c.match(/rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/i);return m?[+m[1],+m[2],+m[3]]:[255,255,255];}
function applyStyle(sp){
  var secs=(sp&&sp.sections)||{},css="";
  SECTIONS.forEach(function(s){
    var sv=secs[s.id]||{},bg=sv.bg||{},sel="html body "+s.target;
    if(sv.hidden===true&&!s.bgOnly)css+=sel+"{display:none!important}";
    var hasC=!!bg.color,hasI=!!bg.image;if(!hasC&&!hasI)return;
    var r="background-color:"+(bg.color||"transparent")+"!important;";
    if(hasI){var ov=Math.max(0,Math.min(90,Number(bg.overlay)||0))/100,c=rgb(bg.color),ca="rgba("+c[0]+","+c[1]+","+c[2]+","+ov+")";
      r+="background-image:"+(ov>0?"linear-gradient("+ca+","+ca+"),":"")+'url("'+String(bg.image).replace(/["\\()\s]/g,function(x){return encodeURIComponent(x);})+'")!important;';}
    else r+="background-image:none!important;";
    r+="background-size:cover!important;background-position:center!important;background-repeat:no-repeat!important;background-attachment:scroll!important;";
    css+=sel+"{"+r+"}";
    if(s.id==="services"||s.id==="home")css+=sel+":before{display:none!important}";
  });
  var st=document.getElementById("frz-site-style");
  if(!st){st=document.createElement("style");st.id="frz-site-style";document.head.appendChild(st);}
  if(st.textContent!==css)st.textContent=css;
}
function apply(sp){
  if(!sp||typeof sp!=="object")sp={};last=sp;
  try{applyMenu(sp);applyText(sp);applyStyle(sp);}catch(e){console.warn("FRZ site layout:",e);}
}
function cache(sp){try{localStorage.setItem("frz_site",JSON.stringify(sp));}catch(e){}}
async function ask(u){
  var c=new AbortController(),to=setTimeout(function(){c.abort();},9000);
  try{var r=await fetch(u,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"publicSite"}),redirect:"follow",signal:c.signal});
    var j=JSON.parse(await r.text());return j&&j.ok&&j.sitePages&&typeof j.sitePages==="object"?j.sitePages:null;}catch(e){return null;}finally{clearTimeout(to);}
}
async function poll(){var l=urls();for(var i=0;i<l.length;i++){var sp=await ask(l[i]);if(sp){cache(sp);apply(sp);return sp;}}return null;}
function start(){
  capture();
  try{var c=JSON.parse(g("frz_site")||"null");if(c)apply(c);else apply({});}catch(e){apply({});}
  poll();setTimeout(function(){if(last)apply(last);},2500);setInterval(poll,30000);
  document.addEventListener("visibilitychange",function(){if(!document.hidden)poll();});window.addEventListener("online",poll);
}
window.frzSite={apply:function(sp){cache(sp);apply(sp);},refresh:poll,sections:SECTIONS,defaults:function(){return defaults;},defaultMenu:function(){return defaultMenu.slice();},current:function(){return last||{};}};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
