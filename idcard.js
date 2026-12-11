/* FRZ Employee ID Card generator (Central Control → Employees). Draws front + back on a canvas and writes a print-ready PDF. No external library. */
(function(){
"use strict";
var W=590,H=1004,SC=2,BLUE="#004aad",DARK="#004aad",GRAY="#e6e6e6";
var SIG_DEFAULT="data:image/png;base64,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";
var DEF={addressLine1:"Char-Betkandi, Khakdear,",addressLine2:"Shreefaltala-6770, Shahjadpur, Sirajganj,",addressLine3:"Bangladesh",website:"frz.itsolutions.cc.cd",email:_d("t92YuwWah12ZANnbvlGd1x2bzRXa6JnZ"),facebook:"facebook.com/frzitsolutions",phone:"+8809678800809",signerName:"Md Omar Faruq",signerTitle:"Chief Executive Officer",propertyName:"FRZ IT Solutions"};
var cfg=Object.assign({},DEF,{signature:SIG_DEFAULT}),cards={},loaded=false,warn="";
var $=function(id){return document.getElementById(id);};
var SERIF='"Times New Roman",Times,"Liberation Serif",serif';
var FONT=function(px,bold){return (bold?"bold ":"")+px+"px "+SERIF+',"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji"';};

/* ---------- helpers ---------- */
function fixSite(){if(/frzitsolutions\.com/i.test(String(cfg.website||"")))cfg.website="frz.itsolutions.cc.cd";}
var LS="frz_idcard_cfg_v37";
function localSave(rows){try{localStorage.setItem(LS,JSON.stringify({cfg:cfg,cards:cards,rows:rows}));}catch(e){}}
function localLoad(){try{var o=JSON.parse(localStorage.getItem(LS)||"null");if(o&&o.cfg){Object.keys(o.cfg).forEach(function(k){if(o.cfg[k])cfg[k]=o.cfg[k];});}if(o&&o.cards)Object.keys(o.cards).forEach(function(k){cards[k]=o.cards[k];});}catch(e){}fixSite();}
function key(e){return String(e.name||"").trim().toLowerCase()+"|"+String(e.employeeId||"").trim();}
function employees(){try{return readRows("employee-editors");}catch(e){return [];}}
function pad(id){var s=String(id||"").trim();return /^\d+$/.test(s)?s.padStart(3,"0"):s;}
function blood(v){var s=String(v||"").trim().toUpperCase().replace(/\s+/g,"");var m=s.match(/^(AB|A|B|O)\(?([+\-])\)?$/);return m?m[1]+" ("+m[2]+")":String(v||"").trim();}
function img(src){return new Promise(function(res){if(!src)return res(null);var i=new Image();if(!/^data:/.test(src))i.crossOrigin="anonymous";i.onload=function(){res(i);};i.onerror=function(){res(null);};i.src=src;});}
function rng(seed){return function(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
var texture=null;
function bgTexture(){
  if(texture)return texture;var c=document.createElement("canvas");c.width=W;c.height=H;var x=c.getContext("2d");
  var g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#f1f1f1");g.addColorStop(.5,"#ebebeb");g.addColorStop(1,"#efefef");x.fillStyle=g;x.fillRect(0,0,W,H);
  var r=rng(7);for(var i=0;i<9000;i++){var px=r()*W,py=r()*H,s=r()*2.4+.6;x.fillStyle=r()<.5?"rgba(255,255,255,"+(r()*.5)+")":"rgba(120,120,120,"+(r()*.13)+")";x.beginPath();x.arc(px,py,s,0,6.283);x.fill();}
  texture=c;return c;}
function poly(x,pts,fill){x.beginPath();pts.forEach(function(p,i){i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]);});x.closePath();x.fillStyle=fill;x.fill();}
function fit(x,text,font,maxW,startPx,bold){var px=startPx;do{x.font=FONT(px,bold);if(x.measureText(text).width<=maxW||px<=12)break;px-=1;}while(px>12);return px;}
function spaced(x,text,cx,y,sp){var w=0,i;for(i=0;i<text.length;i++)w+=x.measureText(text[i]).width+sp;w-=sp;var px=cx-w/2;for(i=0;i<text.length;i++){x.fillText(text[i],px,y);px+=x.measureText(text[i]).width+sp;}}
function spacedWidth(x,text,sp){var w=0;for(var i=0;i<text.length;i++)w+=x.measureText(text[i]).width+sp;return w-sp;}
function strip(x,h){x.fillStyle=DARK;x.fillRect(0,0,W,h||8);}
function bottom(x){
  /* exact bottom design of the approved card (colours #004aad blue / #e6e6e6 grey) — do not change */
  poly(x,[[0,866],[367,932],[367,948],[0,884]],"rgba(255,255,255,.3)");
  poly(x,[[0,884],[590,987],[590,1004],[0,1004]],GRAY);
  poly(x,[[590,828],[366,948],[590,987]],BLUE);
  poly(x,[[354,953],[590,995.5],[555,996],[347,958.5]],BLUE);
  poly(x,[[0,979],[180,959],[270,996],[0,996]],BLUE);
  x.fillStyle=BLUE;x.fillRect(0,995.5,W,H-995.5);
}
function emptyPhoto(x,name,initials){
  x.fillStyle="#d4dbe6";x.fillRect(182,250,231,305);x.fillStyle="#9aa8bf";x.beginPath();x.arc(297,375,52,0,6.283);x.fill();x.beginPath();x.ellipse(297,520,95,80,0,Math.PI,0);x.fill();
  x.fillStyle="#fff";x.font=FONT(46,true);x.textAlign="center";x.fillText(initials||String(name||"?").slice(0,2).toUpperCase(),297,392);x.textAlign="left";}

/* ---------- drawing ---------- */
async function drawFront(c,e,d){
  var x=c.getContext("2d");c.width=W*SC;c.height=H*SC;x.setTransform(SC,0,0,SC,0,0);x.textBaseline="alphabetic";
  x.drawImage(bgTexture(),0,0);strip(x);
  var logo=await img(logoSrc());if(logo)x.drawImage(logo,28,52,262,Math.round(262*logo.naturalHeight/logo.naturalWidth));
  poly(x,[[408,61],[33,411],[104,373],[366,127]],BLUE);
  var photo=await img(e.photoUrl);
  if(photo){var tw=231,th=305,sr=photo.naturalWidth/photo.naturalHeight,dr=tw/th,sx=0,sy=0,sw=photo.naturalWidth,sh=photo.naturalHeight;if(sr>dr){sw=sh*dr;sx=(photo.naturalWidth-sw)/2;}else{sh=sw/dr;sy=0;}x.drawImage(photo,sx,sy,sw,sh,182,250,tw,th);}
  else{emptyPhoto(x,e.name,e.initials);if(e.photoUrl)warn="Photo of "+e.name+" could not be loaded for the card (an external link that blocks use). Upload the photo from the computer in the employee row.";}
  x.fillStyle="#111";x.textAlign="left";
  var nm=String(e.name||"").toUpperCase(),px=fit(x,nm,"",420,44.4,true);x.font=FONT(px,true);var nw=x.measureText(nm).width,total=54+nw,sx0=(W-total)/2-14;
  x.font=FONT(44,false);x.fillText("👤",sx0,610);x.font=FONT(px,true);x.fillText(nm,sx0+58,608);
  var role=String(e.role||"").toUpperCase(),rpx=22,sp=5,rw;x.font=FONT(rpx,true);rw=spacedWidth(x,role,sp)+38;
  while(rw>W-40&&rpx>12){rpx--;sp=Math.max(1,sp-.3);x.font=FONT(rpx,true);rw=spacedWidth(x,role,sp)+38;}
  var rx=(W-rw)/2;x.font=FONT(28,false);x.fillText("💼",rx,654);x.font=FONT(rpx,true);var px2=rx+38;for(var i=0;i<role.length;i++){x.fillText(role[i],px2,653);px2+=x.measureText(role[i]).width+sp;}
  var rows=[["🪪","ID No: "+pad(e.employeeId)],["📧","Email: "+(d.email||"")],["📞","Phone: "+(d.phone||"")],["🩸","Blood Group: "+blood(d.bloodGroup)]],ys=[715,759,803,847];
  rows.forEach(function(r,i){x.font=FONT(34,false);x.fillStyle="#000";x.fillText(r[0],54,ys[i]);var p=fit(x,r[1],"",W-112-20,33.3,false);x.font=FONT(p,false);x.fillText(r[1],106,ys[i]-1);});
  bottom(x);
}
async function drawBack(c){
  var x=c.getContext("2d");c.width=W*SC;c.height=H*SC;x.setTransform(SC,0,0,SC,0,0);x.textBaseline="alphabetic";
  x.drawImage(bgTexture(),0,0);poly(x,[[0,8],[590,8],[590,45],[538,80],[52,80],[0,45]],GRAY);strip(x,7.5);
  x.fillStyle="#111";x.textAlign="center";
  x.font=FONT(33,true);x.fillText("If Found Please Return To",W/2,50);
  var logo=await img(logoSrc());if(logo){var lw=252;x.drawImage(logo,(W-lw)/2,86,lw,Math.round(lw*logo.naturalHeight/logo.naturalWidth));}
  x.font=FONT(33,false);x.fillText("The card is property of",W/2,246);
  x.font=FONT(34,true);x.fillText("🏢 "+(cfg.propertyName||"FRZ IT Solutions"),W/2,290);
  function line(t,y,px,bold){if(!t)return;var p=fit(x,t,"",W-28,px,bold);x.font=FONT(p,bold);x.fillText(t,W/2,y);}
  line("📍 "+(cfg.addressLine1||""),378,33);line(cfg.addressLine2,422,33.4);line(cfg.addressLine3,466,33);
  line("🌐 Website: "+(cfg.website||""),511,33);line("📧 Email: "+(cfg.email||""),555,33);line("📘 FB: "+(cfg.facebook||""),599,33);line("📞 Phone: "+(cfg.phone||""),643,31);
  var sig=await img(cfg.signature);if(sig){var sw=Math.min(280,sig.naturalWidth),sh=sw*sig.naturalHeight/sig.naturalWidth;if(sh>86){sh=86;sw=sh*sig.naturalWidth/sig.naturalHeight;}x.drawImage(sig,(W-sw)/2+8,780-sh,sw,sh);}
  x.fillStyle="#111";line("✍ Authorized Signature",806,32);line(cfg.signerName,850,32);line(cfg.signerTitle,894,32);
  bottom(x);
}
function logoSrc(){var i=document.querySelector("header .brand img");return i?i.src:"assets/frz-logo.png";}

/* ---------- PDF (JPEG pages, 54 mm wide) ---------- */
function toJpeg(c){return new Promise(function(res,rej){c.toBlob(function(b){b?b.arrayBuffer().then(function(a){res(new Uint8Array(a));}):rej(Error("Could not render card."));},"image/jpeg",.93);});}
async function makePdf(canvases){
  var enc=new TextEncoder(),chunks=[],pos=0,offs=[];
  function put(d){var u=typeof d==="string"?enc.encode(d):d;chunks.push(u);pos+=u.length;}
  var pw=153.07,ph=+(pw*H/W).toFixed(2),n=canvases.length,kids=[];
  put("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  function obj(id,body){offs[id]=pos;put(id+" 0 obj\n"+body+"\nendobj\n");}
  for(var i=0;i<n;i++)kids.push((3+i*3)+" 0 R");
  obj(1,"<< /Type /Catalog /Pages 2 0 R >>");obj(2,"<< /Type /Pages /Count "+n+" /Kids ["+kids.join(" ")+"] >>");
  for(var k=0;k<n;k++){
    var jpg=await toJpeg(canvases[k]),pid=3+k*3,cid=pid+1,iid=pid+2,content="q "+pw+" 0 0 "+ph+" 0 0 cm /Im0 Do Q";
    obj(pid,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+pw+" "+ph+"] /Resources << /XObject << /Im0 "+iid+" 0 R >> >> /Contents "+cid+" 0 R >>");
    obj(cid,"<< /Length "+content.length+" >>\nstream\n"+content+"\nendstream");
    offs[iid]=pos;put(iid+" 0 obj\n<< /Type /XObject /Subtype /Image /Width "+canvases[k].width+" /Height "+canvases[k].height+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+jpg.length+" >>\nstream\n");put(jpg);put("\nendstream\nendobj\n");
  }
  var total=2+n*3,xref=pos,t="xref\n0 "+(total+1)+"\n0000000000 65535 f \n";
  for(var j=1;j<=total;j++)t+=String(offs[j]).padStart(10,"0")+" 00000 n \n";
  put(t+"trailer\n<< /Size "+(total+1)+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF");
  return new Blob(chunks,{type:"application/pdf"});
}
function save(blob,name){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);}
function fname(s){return String(s||"Employee").replace(/[^A-Za-z0-9 ._-]/g,"").trim().replace(/\s+/g,"_")||"Employee";}

/* ---------- UI ---------- */
function say(t,bad){var m=$("idc-msg");if(!m)return;m.textContent=t||"";m.className="sync-feedback"+(bad?" bad":"");}
function current(){var s=$("idc-emp"),list=employees();return list[+s.value]||null;}
function details(){return {email:$("idc-email").value.trim(),phone:$("idc-phone").value.trim(),bloodGroup:$("idc-blood").value.trim()};}
function remember(e,d){if(e)cards[key(e)]=Object.assign({},cards[key(e)]||{},d);}
function fillSelect(keep){
  var s=$("idc-emp"),list=employees(),old=keep?s.value:"0";s.innerHTML="";
  list.forEach(function(e,i){var o=document.createElement("option");o.value=i;o.textContent=e.name+(e.employeeId?" · ID "+e.employeeId:"");s.appendChild(o);});
  if(+old<list.length)s.value=old;fillFields();
}
function fillFields(){var e=current(),d=e&&cards[key(e)]||{};$("idc-email").value=d.email||"";$("idc-phone").value=d.phone||"";$("idc-blood").value=d.bloodGroup||"";render();}
function fillCfg(){["addressLine1","addressLine2","addressLine3","website","email","facebook","phone","signerName","signerTitle","propertyName"].forEach(function(k){var el=$("idc-cfg-"+k);if(el)el.value=cfg[k]||"";});var p=$("idc-sig-prev");if(p)p.src=cfg.signature||"";}
function readCfg(){["addressLine1","addressLine2","addressLine3","website","email","facebook","phone","signerName","signerTitle","propertyName"].forEach(function(k){var el=$("idc-cfg-"+k);if(el)cfg[k]=el.value.trim();});}
var timer=0;
async function render(){
  clearTimeout(timer);timer=setTimeout(async function(){
    var e=current();if(!e){say("Add and save at least one employee first.",true);return;}
    warn="";var d=details();remember(e,d);await drawFront($("idc-front"),e,d);await drawBack($("idc-back"));if(warn)say(warn,true);
  },120);
}
async function load(){
  if(typeof admin!=="function")return;
  try{var r=await admin("getIdCards");cards={};(r.cards||[]).forEach(function(c){cards[key(c)]=c;});if(r.config){["addressLine1","addressLine2","addressLine3","website","email","facebook","phone","signerName","signerTitle","propertyName"].forEach(function(k){if(r.config[k])cfg[k]=r.config[k];});if(r.config.signature)cfg.signature=r.config.signature;}fixSite();loaded=true;}
  catch(e){localLoad();say("Saved card details could not be loaded from the server — "+e.message+" Showing the copy kept in this browser; cards can still be generated.",true);}
  fillCfg();fillSelect(true);
}
async function saveAll(){
  try{
    readCfg();var e=current();if(e)remember(e,details());
    var list=employees(),rows=list.map(function(p){var c=cards[key(p)]||{};return {name:p.name,employeeId:p.employeeId||"",email:c.email||"",phone:c.phone||"",bloodGroup:c.bloodGroup||""};}).filter(function(r){return r.email||r.phone||r.bloodGroup;});
    say("Saving card details to the Google Sheet…");
    fixSite();localSave(rows);await admin("saveIdCards",{cards:rows,config:cfg});say("✓ Card details and settings saved (admin-only sheet tab Employee_Cards).");render();
  }catch(err){say("Not saved to the server: "+err.message+" · Your settings are kept in this browser and the cards still download correctly.",true);}
}
async function one(){var e=current();if(!e)return say("Select an employee.",true);try{readCfg();var d=details();remember(e,d);say("Generating PDF…");var f=document.createElement("canvas"),b=document.createElement("canvas");await drawFront(f,e,d);await drawBack(b);var nm="ID_Card_"+fname(e.name),jb=function(c){return new Promise(function(r){c.toBlob(r,"image/jpeg",.95);});};save(await makePdf([f,b]),nm+"_CR80_54x86mm.pdf");save(await jb(f),nm+"_front.jpg");setTimeout(async function(){save(await jb(b),nm+"_back.jpg");},600);say(warn||"✓ Downloaded: PDF (CR80 card size 54×85.6 mm, front + back) + front.jpg + back.jpg.",!!warn);}catch(err){say("PDF failed: "+err.message,true);}}
async function all(){
  var list=employees();if(!list.length)return say("No employees.",true);
  try{readCfg();var cs=[];for(var i=0;i<list.length;i++){say("Generating "+(i+1)+" / "+list.length+"…");var f=document.createElement("canvas"),b=document.createElement("canvas");await drawFront(f,list[i],cards[key(list[i])]||{});await drawBack(b);cs.push(f,b);}
    save(await makePdf(cs),"FRZ_ID_Cards_All_Employees.pdf");say("✓ PDF with "+list.length+" employee card(s) downloaded (front + back each).");}
  catch(err){say("PDF failed: "+err.message,true);}
}
function sigFile(f){
  if(!f)return;var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){
    var rm=$("idc-sig-clean").checked,sc=Math.min(1,360/im.width,140/im.height),w,h,out="";
    for(var t=0;t<6;t++){w=Math.max(40,Math.round(im.width*sc));h=Math.max(20,Math.round(im.height*sc));var c=document.createElement("canvas");c.width=w;c.height=h;var x=c.getContext("2d");x.drawImage(im,0,0,w,h);
      if(rm){var id=x.getImageData(0,0,w,h),p=id.data;for(var i=0;i<p.length;i+=4){var l=(p[i]+p[i+1]+p[i+2])/3;if(l>225)p[i+3]=0;else if(l>150)p[i+3]=Math.round((225-l)/75*255);}x.putImageData(id,0,0);}
      out=c.toDataURL("image/png");if(out.length<=44000)break;sc*=.75;}
    if(out.length>44000)return say("Signature image is too detailed. Use a smaller image.",true);cfg.signature=out;fillCfg();render();say("Signature updated — press Save to keep it.");};im.src=fr.result;};fr.readAsDataURL(f);
}
function init(){
  if(!$("idc-front"))return;
  ["idc-email","idc-phone","idc-blood"].forEach(function(id){$(id).addEventListener("input",render);});
  $("idc-emp").addEventListener("change",fillFields);
  document.querySelectorAll("#idc-cfg input").forEach(function(el){el.addEventListener("input",function(){readCfg();render();});});
  $("idc-sig").addEventListener("change",function(){sigFile(this.files[0]);this.value="";});
  $("idc-sig-reset").onclick=function(){cfg.signature=SIG_DEFAULT;fillCfg();render();};
  $("idc-save").onclick=saveAll;$("idc-pdf").onclick=one;$("idc-pdf-all").onclick=all;
  $("idc-refresh").onclick=function(){fillSelect(true);};
  document.querySelectorAll('#dash .tabs button[data-tab="employees"]').forEach(function(b){b.addEventListener("click",function(){setTimeout(function(){loaded?fillSelect(true):load();},60);});});
  fillCfg();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
window.frzIdCard={render:render,makePdf:makePdf,drawFront:drawFront,drawBack:drawBack};
})();
