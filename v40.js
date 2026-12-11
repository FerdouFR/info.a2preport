/* FRZ v40 add-ons: reset-mail chooser, locked Central URL, menu/click tracking, map + LinkedIn, copyright, A4 letterhead */
(function(){
const $=id=>document.getElementById(id),esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MAIN=_d("t92YuwWah12ZANnbvlGd1x2bzRXa6JnZ"),val=id=>($(id)&&$(id).value||"").trim();
const user=()=>val("p-username")||val("username")||"frz";

/* 1. Forgot password: code goes ONLY after the full registered email (main or optional) is typed; email never pre-filled or shown */
const okMail=v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
function need(id,msgId){const v=($(id)&&$(id).value||"").trim();if(!okMail(v)){msg(msgId,"✕ Type your full registered email (main or optional) first.",true);$(id)&&$(id).focus();return "";}return v;}
function forgot(){if(window.__v40f||!$("gate-forgot")||typeof sendRecovery!=="function")return;window.__v40f=1;
 ["pw-rec-email","recovery-email","gate-email"].forEach(i=>{if($(i))$(i).value="";});
 const gu=()=>$("gate-user-wrap")&&!$("gate-user-wrap").classList.contains("hide")?$("gate-user").value.trim():"";
 $("gate-forgot").onclick=e=>{e.preventDefault();$("gate-mail-box").classList.remove("hide");$("gate-forgot-box").classList.add("hide");$("gate-email").value="";msg("gate-msg","");status(true);setTimeout(()=>$("gate-email").focus(),60);};
 $("gate-send").onclick=()=>{const v=need("gate-email","gate-msg");if(v)sendRecovery(gu(),v,"gate-msg",()=>$("gate-forgot-box").classList.remove("hide"));};
 $("forgot-request").onclick=()=>{const v=need("recovery-email","forgot-msg");if(v)sendRecovery(($("username").value||"").trim(),v,"forgot-msg",()=>$("forgot-step2").classList.remove("hide"));};
 $("pw-rec-send").onclick=()=>{const v=need("pw-rec-email","pw-rec-msg");if(v)sendRecovery(user(),v,"pw-rec-msg",()=>$("pw-rec-step2").classList.remove("hide"));};
 const cg=typeof closeGate==="function"&&closeGate;if($("gate-cancel"))$("gate-cancel").addEventListener("click",()=>{$("gate-mail-box").classList.add("hide");$("gate-email").value="";});}

/* Server status (Central / Main / Backup) inside both Forgot boxes */
async function status(force){const boxes=[...document.querySelectorAll("[data-status]")].filter(b=>force||!b.dataset.done);if(!boxes.length||typeof pingAll!=="function")return;
 boxes.forEach(b=>{b.dataset.done=1;b.innerHTML="◌ Checking servers…";});
 const r=await pingAll(),one=(n,t)=>'<span class="'+(t.ok?"ok":"bad")+'">'+(t.ok?"● ":"○ ")+n+": "+(t.ok?"ONLINE "+(t.r.ms||"")+" ms · "+(t.r.apiVersion||"?"):t.text==="not configured"?"not set":"OFFLINE")+"</span>";
 const html='<b>API server status</b>'+one("Central",r.central)+one("Main",r.primary)+one("Backup",r.backup)+'<button type="button" class="btn ghost" data-recheck>↻ Recheck</button>';
 boxes.forEach(b=>{b.innerHTML=html;b.querySelector("[data-recheck]").onclick=()=>status(true);});}
document.addEventListener("toggle",e=>{if(e.target.classList&&e.target.classList.contains("forgot-details")&&e.target.open)status(true);},true);
document.addEventListener("click",e=>{if(e.target.closest("#pw-forgot"))setTimeout(()=>status(true),50);},true);

/* 3. Menu + click tracking (public site only, batched) */
let q=[];const vid=()=>{try{return localStorage.getItem("frz_anon_visitor")||JSON.parse(localStorage.getItem("frz_anon_visitor")||"null");}catch(e){return null;}};
const push=(type,label)=>{label=String(label||"").replace(/\s+/g," ").trim().slice(0,100);if(label)q.push({type,label,page:location.pathname+location.hash});};
const flush=()=>{const id=vid();if(!q.length||!id)return;const events=q.splice(0,40);api("trackEvent",{visitorId:String(id).replace(/"/g,""),events}).catch(()=>{});};
window.addEventListener("hashchange",()=>{if(!/central/.test(location.hash))push("menu",location.hash.slice(1)||"home");});
document.addEventListener("click",e=>{const t=e.target.closest("a,button");if(!t||t.closest("#dash,#login,.login,#central-panel"))return;
 const lb=t.getAttribute("aria-label")||t.textContent||t.getAttribute("href");if(t.closest("#nav"))push("menu",lb);else push("click",lb);},true);
setInterval(flush,15000);addEventListener("pagehide",flush);

/* Admin view of the stats inside Visitor History */
function stats(){const pane=$("visitor-history");if(!pane||$("v38-stats"))return;const d=document.createElement("div");d.id="v38-stats";d.className="v38-box";
 d.innerHTML='<h3>Most active IPs · menus · clicks</h3><button class="btn" type="button" id="v38-load">Load menu & click stats</button><p id="v38-msg"></p><div class="v38-grid" id="v38-out"></div>';pane.prepend(d);
 const tb=(t,h,rows)=>'<div><b>'+t+'</b><div style="overflow-x:auto"><table class="v38-tbl"><tr>'+h.map(x=>"<th>"+x+"</th>").join("")+"</tr>"+rows.map(r=>"<tr>"+r.map(c=>"<td>"+esc(c)+"</td>").join("")+"</tr>").join("")+"</table></div></div>";
 $("v38-load").onclick=async()=>{$("v38-msg").textContent="Loading…";try{const r=await admin("eventStats",{});$("v38-msg").textContent="✓ Loaded";
  $("v38-out").innerHTML=tb("Top IP / visitors",["IP","Visits","Clicks"],r.topIps.map(x=>[x.ip,x.visits,x.clicks]))+tb("Most viewed menus",["Menu","Views"],r.topMenus.map(x=>[x.label,x.count]))+tb("Most clicked",["Button / link","Clicks"],r.topClicks.map(x=>[x.label,x.count]))+tb("Latest activity",["Time","IP","Type","What"],r.recent.slice(0,40).map(x=>[new Date(x.time).toLocaleString("en-GB",{timeZone:"Asia/Dhaka"}),x.ip,x.type,x.label]));
 }catch(e){$("v38-msg").textContent="✕ "+(friendly(e)||e.message)+" — paste Code.gs FRZ-SHEET-v38 and deploy a New version.";}};}

/* 4. Contact: Google Map + LinkedIn buttons, editable copyright */
if(typeof applyContact==="function"){const old=applyContact;applyContact=function(p){old(p);if(!p)return;window.__frzP=p;const c=$("contact");
 if(c){let d=$("v38-links");if(!d){d=document.createElement("div");d.id="v38-links";d.className="v38-links";(c.querySelector(".container,.wrap,.inner")||c).appendChild(d);}
  d.innerHTML=(p.companyMap?'<a target="_blank" rel="noopener" href="'+esc(p.companyMap)+'">📍 Google Map location</a>':"")+(p.companyLinkedin?'<a target="_blank" rel="noopener" href="'+esc(p.companyLinkedin)+'">in LinkedIn</a>':"");}
 if(p.copyrightText)document.querySelectorAll(".copyright").forEach(el=>el.innerHTML='<span class="cp-txt">'+esc(p.copyrightText)+"</span>");};}

/* 5. A4 letterhead pad generator (Company tab) */
function pad(){const pane=$("company");if(!pane||$("v38-pad"))return;const d=document.createElement("div");d.id="v38-pad";d.className="v38-box";
 const t=new Date(),dd=String(t.getDate()).padStart(2,"0")+"."+String(t.getMonth()+1).padStart(2,"0")+"."+t.getFullYear();
 d.innerHTML='<h3>📄 Company letterhead (A4) — write & print / Save as PDF</h3><label>Date<input id="lp-date" value="'+dd+'"></label><label>Letter text (leave empty for a blank pad)<textarea id="lp-body" placeholder="Dear Sir/Madam,\n\n…"></textarea></label><div class="edit-row"><label>Signer name<input id="lp-name" value="Md. Ferdous Rahman"></label><label>Designation<input id="lp-role" value="FRZ IT Solutions"></label></div><button class="btn" type="button" id="lp-print">🖨 Print / Save PDF (A4)</button>';
 pane.appendChild(d);$("lp-print").onclick=()=>{const w=window.open("","_blank");if(!w)return alert("Allow pop-ups to print the pad.");w.document.write(letter());w.document.close();};}
function letter(){const P=window.__frzP||{},g=(id,k,f)=>val(id)||P[k]||f,logo=(document.querySelector(".brand img")||{}).src||"assets/frz-logo.png";
 const web=g("s-website","companyWebsite","www.frzitsolutions.com").replace(/^https?:\/\//,"").replace(/\/$/,""),body=val("lp-body");
 const row=(t,i)=>'<div class="r"><span>'+esc(t)+'</span><i>'+i+'</i></div>';
 return '<!doctype html><html><head><meta charset="utf-8"><title>FRZ Letterhead</title><style>@page{size:A4;margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font:15px/1.7 "Segoe UI",Arial,sans-serif;color:#1d2b44}.pg{width:210mm;height:297mm;position:relative;overflow:hidden;padding:12mm 16mm 0}.hd{display:flex;justify-content:space-between;align-items:center}.hd img{height:24mm}.ad{text-align:right;font-size:12px;line-height:1.55}.r{display:flex;justify-content:flex-end;gap:8px;align-items:center}.r i{font-style:normal;width:20px;height:20px;border-radius:50%;background:#004aad;color:#fff;display:grid;place-items:center;font-size:10px}.ln{height:4px;margin:4mm 0 0;background:linear-gradient(90deg,#004aad,#00b4d8 60%,transparent)}.ln2{height:1.5px;margin:1.2mm 0 0;background:linear-gradient(90deg,#00b4d8,#004aad 50%,transparent)}.wm{position:absolute;left:50%;top:52%;width:120mm;transform:translate(-50%,-50%);opacity:.05}.bd{margin-top:12mm;white-space:pre-wrap;position:relative;min-height:170mm}.sg{position:absolute;bottom:34mm;left:16mm}.ft{position:absolute;left:0;right:0;bottom:0;height:20mm}.ft .bar{position:absolute;inset:7mm 0 0;background:linear-gradient(90deg,#004aad,#0a6fd6,#004aad);clip-path:polygon(6% 0,94% 0,100% 100%,0 100%);color:#fff;text-align:center;font-weight:700;padding-top:2.6mm;letter-spacing:.5px}.ft .tl{position:absolute;inset:3mm 0 auto;height:2px;background:linear-gradient(90deg,transparent,#00b4d8,transparent)}</style></head><body><div class="pg"><img class="wm" src="'+logo+'"><div class="hd"><img src="'+logo+'"><div class="ad">'+row(g("s-location","companyLocation","Char-Betkandi, Shahjadpur, Sirajganj"),"📍")+row(g("s-phone","companyPhone","+8809678800809"),"☎")+row(g("s-email","companyEmail",MAIN),"✉")+row(web,"🌐")+'</div></div><div class="ln"></div><div class="ln2"></div><div class="bd">'+(body?"<p>Date: "+esc(val("lp-date"))+"</p>"+esc(body):"")+'</div>'+(body?'<div class="sg">Sincerely,<br><br><b>'+esc(val("lp-name"))+"</b><br>"+esc(val("lp-role"))+"</div>":"")+'<div class="ft"><div class="tl"></div><div class="bar">Your Requirements, Our Responsibility...</div></div></div><script>onload=()=>setTimeout(()=>print(),400)<\/script></body></html>';}

const boot=()=>{forgot();stats();pad();};
boot();new MutationObserver(boot).observe(document.body,{childList:true,subtree:true});
})();
