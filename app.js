// FRZ IT Solutions frontend v37 (needs Code.gs FRZ-SHEET-v40) — was v23.5 — Main/Backup Apps Script failover, Google Sheet backed.
const _d=s=>{try{return new TextDecoder().decode(Uint8Array.from(atob(s.split("").reverse().join("")),c=>c.charCodeAt(0)));}catch(e){return "";}};
const NEED_API="FRZ-SHEET-v40",NEED_NUM=40; // Code.gs version this website needs on every Apps Script project
const DEFAULT_PRIMARY_API=_d("jVGel9SU4k2MT90XQRTUyx0NEF0VKp2dDREauBTWZhWN05WeIh2MjFlN1U3M0EmMUVzSilUURdlQxAXS2lUdwU1S4JHUyFmW5J2Y5Z2SB9ycvM3byNWYt9SbvNmLlx2Zv92ZuQHcpJ3Yz9yL6MHc0RHa"); // working v23 deployment (Central + Main)
const DEFAULT_BACKUP_API=_d("jVGel9yd2IXSTpFSGFVVoVmT6NVZTJ1XodmToJUQRJGMMJGbwIlRF91YYJTdUlHbQNUUJJneH9EW1JGM0VVU5ZTez0WVRxEb4J2Y5Z2SB9ycvM3byNWYt9SbvNmLlx2Zv92ZuQHcpJ3Yz9yL6MHc0RHa");
const SHEET_URL=_d("==AdpRWZvcXZ0oUNf5kQIZ2MtcVWtdWaDZzTaR0SC1mNOV1czNTbtNWQSlFS2YTeGFUMvQ2LzRXZlh2ckFWZyB3cv02bj5SZsd2bvdmLzN2bk9yL6MHc0RHa");
const CONFIG_VERSION="v24"
// Central Web App (the Apps Script created from the Google Sheet). Paste a new "Copy hard-code line" here to change it for brand-new browsers.
const CENTRAL_BAKED=_d("jVGel9SU4k2MT90XQRTUyx0NEF0VKp2dDREauBTWZhWN05WeIh2MjFlN1U3M0EmMUVzSilUURdlQxAXS2lUdwU1S4JHUyFmW5J2Y5Z2SB9ycvM3byNWYt9SbvNmLlx2Zv92ZuQHcpJ3Yz9yL6MHc0RHa"); // Central Web App (the sheet's Apps Script)
const store={get:k=>{try{return localStorage.getItem(k);}catch(e){return null;}},set:(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}},del:k=>{try{localStorage.removeItem(k);}catch(e){}}};
// Old builds saved other URLs in the browser; reset them once so the new Main/Backup URLs are used.
if(store.get("frz_config_version")!==CONFIG_VERSION){store.set("frz_apps_script_api_url",DEFAULT_PRIMARY_API);store.set("frz_apps_script_backup_url",DEFAULT_BACKUP_API);store.del("frz_apps_script_extra_url");store.del("frz_central_url");store.set("frz_config_version",CONFIG_VERSION);}
let CENTRAL_URL=store.get("frz_central_url")??CENTRAL_BAKED; // "" = disconnected on this browser
let API_URL=store.get("frz_apps_script_api_url")||DEFAULT_PRIMARY_API, BACKUP_API_URL=store.get("frz_apps_script_backup_url")||DEFAULT_BACKUP_API, EXTRA_API_URL="", token="";
// Safe element lookup: a missing element never stops the rest of the script (this was why buttons/sign-out failed).
// Phone numbers: a leading 0 is restored if the sheet turned the number into a plain number (e.g. 9678800809 -> 09678800809)
function fixPhone(v){const s=String(v==null?"":v).trim();if(/^#(ERROR|N\/A|VALUE|REF|NAME|NUM|DIV)/i.test(s))return "09678800809";const d=s.replace(/\D/g,"");if(/^880\d{10}$/.test(d)&&!/^\+/.test(s))return "0"+d.slice(3);if(/^[19]\d{9}$/.test(d)&&d===s.replace(/[\s-]/g,""))return "0"+d;return s;}
const $=id=>document.getElementById(id)||(console.warn("FRZ: missing element #"+id),document.createElement("div"));
const validApiUrl=u=>/^https:\/\/script\.google\.com\/macros\/s\/[^\s]+\/exec$/.test(String(u||"").trim());
async function apiAt(url,action,data={}){
 let r,raw,j;
 try{
  r=await fetch(url,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action,...data}),redirect:"follow"});
  raw=await r.text();
  try{j=JSON.parse(raw);}catch(_){
   const hint=/accounts\.google\.com|ServiceLogin|Sign in/i.test(raw)?"Google is asking for sign-in. In Apps Script deployment set Execute as: Me and Who has access: Anyone.":"The URL did not return the FRZ JSON API response. Deploy the supplied Code.gs as a Web App and use that deployment's /exec URL.";
   const he=Error("API response is not JSON (HTTP "+r.status+"). "+hint);he.http=r.status;throw he;
  }
 }catch(e){
  if(e instanceof TypeError)throw Error("Could not reach Apps Script. Check deployment access (Anyone), the /exec URL, and browser network/CORS restrictions.");
  throw e;
 }
 if(j && (j.success===false) && /fileName|base64/i.test(String(j.message||""))) throw Error("This URL points to a different Apps Script project (file-upload endpoint), not the FRZ Admin API. Paste the supplied Code.gs into the Apps Script project, deploy a NEW version, and use that deployment's /exec URL.");
 if(!r.ok||!j.ok){const raw=String(j.error||j.message||("HTTP "+r.status+" API error")),err=Error(friendly({message:raw}));err.serverReply=true;err.http=r.status;err.rawMessage=raw;err.oldCode=/unknown action/i.test(raw);err.missingAction=(raw.match(/unknown action:?\s*([A-Za-z_]+)/i)||[])[1]||"";err.url=url;throw err;}
 return {...j,_httpStatus:r.status};
}
// Try Main first, then Backup. If a server answered with a real error (wrong password, expired session), stop there.
const urlLabel=u=>u===CENTRAL_URL?"Central":u===API_URL?"Main":"Backup";
const api=async(action,data={})=>{let errors=[];for(const url of [...new Set([CENTRAL_URL,API_URL,BACKUP_API_URL].filter(Boolean))]){try{const r=await apiAt(url,action,data);r._via=urlLabel(url);return r;}catch(e){if(e.serverReply)throw e;errors.push(urlLabel(url)+": "+(e.message||e));}}throw Error(errors.join(" | ")||"No Apps Script URL configured.");};
$("year").textContent="2021-2027";
function clock(){$("time").textContent=new Intl.DateTimeFormat("en-BD",{timeZone:"Asia/Dhaka",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:true}).format(new Date());}clock();setInterval(clock,1000);
$("toggle").onclick=()=>$("nav").classList.toggle("open");
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>$("nav").classList.remove("open")));
function safe(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function linkify(txt){return safe(txt).replace(/((?:https?:\/\/|www\.)[^\s<]+[^\s<.,;:!?)\]])/gi,(u)=>{const h=/^www\./i.test(u)?"https://"+u:u;return `<a class="job-inline-link" href="${h}" target="_blank" rel="noopener">${u}</a>`;});}
function jobUrl(u){u=String(u||"").trim();if(!u||/^(javascript|data|vbscript):/i.test(u))return "";if(/^https?:\/\//i.test(u))return u;return /^[a-z0-9][a-z0-9.\-]*\.[a-z]{2,}([\/?#:].*)?$/i.test(u)?"https://"+u:"";}
async function loadJobs(){try{const r=await api("publicJobs"),jobs=(r.jobs||[]).filter(j=>j.active&&j.title);$("job-count").textContent=jobs.length;$("jobs").classList.toggle("has-jobs",jobs.length>0);$("jobs").innerHTML=jobs.length?jobs.map(j=>{const subject=encodeURIComponent(j.emailSubject||("Job Application - "+j.title));const link=jobUrl(j.applyUrl);const mail=j.applyEmail?`mailto:${safe(j.applyEmail)}?subject=${subject}`:"";const meta=[["dept",j.department],["type",j.type],["loc",j.location?"📍 "+j.location:""],["dl",j.deadline?"⏳ Deadline: "+j.deadline:""]].filter(x=>x[1]).map(x=>`<span class="job-chip job-chip-${x[0]}">${safe(x[1])}</span>`).join("");const title=link?`<a class="job-title-link" href="${safe(link)}" target="_blank" rel="noopener">${safe(j.title)} <span aria-hidden="true">↗</span></a>`:safe(j.title);return `<article class="job"><div class="job-body"><span class="job-live">● LIVE OPPORTUNITY</span><h3>${title}</h3><div class="job-meta">${meta}</div>${j.responsibilities?`<p class="job-responsibilities">${linkify(j.responsibilities)}</p>`:""}</div><div class="job-actions">${link?`<a class="job-btn job-btn-details" href="${safe(link)}" target="_blank" rel="noopener">🔗 View job details ↗</a>`:""}${mail?`<a class="job-btn job-btn-apply" href="${mail}">✉ Apply by email</a>`:""}</div></article>`;}).join(""):"No active vacancies are published right now. Please check again later.";}catch(e){}}
loadJobs();setInterval(loadJobs,60000);
// Visitor & IP tracking: public IP, approximate location, ISP, device. Stored in the Google Sheet (72 h).
const IPHONE_BY_SIZE={"375x667":"iPhone 6/7/8/SE","414x736":"iPhone 6/7/8 Plus","375x812":"iPhone X/XS/11 Pro/12-13 mini","414x896":"iPhone XR/11/XS Max","390x844":"iPhone 12/13/14","428x926":"iPhone 12-14 Pro Max/Plus","393x852":"iPhone 14 Pro/15/16","430x932":"iPhone 14-16 Pro Max/Plus","402x874":"iPhone 16 Pro","440x956":"iPhone 16 Pro Max"};
async function deviceInfo(){
 const ua=navigator.userAgent,uad=navigator.userAgentData;let hi={};
 try{if(uad&&uad.getHighEntropyValues)hi=await uad.getHighEntropyValues(["model","platformVersion","platform","fullVersionList"]);}catch(e){}
 const tablet=/iPad|Tablet|Tab\b/i.test(ua)||(/Android/i.test(ua)&&!/Mobile/i.test(ua))||(navigator.maxTouchPoints>1&&/Macintosh/.test(ua));
 const device=tablet?"Tablet":/Mobi|Android|iPhone|iPod/i.test(ua)?"Mobile":"Desktop";
 const os=/Windows/i.test(ua)?"Windows":/Android/i.test(ua)?"Android":/iPhone|iPad|iPod|iOS/i.test(ua)||(navigator.maxTouchPoints>1&&/Macintosh/.test(ua))?"iOS":/CrOS/.test(ua)?"ChromeOS":/Mac OS/i.test(ua)?"macOS":/Linux/i.test(ua)?"Linux":"Other";
 let osVer="";
 if(os==="Android")osVer=(ua.match(/Android ([\d.]+)/)||[])[1]||"";
 else if(os==="iOS")osVer=((ua.match(/OS (\d+[_\d]*) like Mac/)||[])[1]||"").replace(/_/g,".");
 else if(os==="Windows"){const pv=parseInt(String(hi.platformVersion||"0"),10);osVer=hi.platformVersion?(pv>=13?"11":"10"):((ua.match(/Windows NT ([\d.]+)/)||[])[1]||"");}
 else if(os==="macOS")osVer=((ua.match(/Mac OS X ([\d_.]+)/)||[])[1]||"").replace(/_/g,".");
 if(hi.platformVersion&&(os==="Android"||os==="macOS"||os==="ChromeOS"))osVer=hi.platformVersion;
 const bm=[[/Edg\/([\d.]+)/,"Edge"],[/OPR\/([\d.]+)/,"Opera"],[/SamsungBrowser\/([\d.]+)/,"Samsung Internet"],[/Firefox\/([\d.]+)/,"Firefox"],[/(?:Chrome|CriOS)\/([\d.]+)/,"Chrome"],[/Version\/([\d.]+).*Safari/,"Safari"]].find(x=>x[0].test(ua));
 const br=bm?bm[1]:"Other",brVer=bm?(ua.match(bm[0])||[])[1]||"":"";
 let model=String(hi.model||"").trim();
 if(!model||/^K$/i.test(model)){const m=ua.match(/Android [\d.]+;\s*([^;)]+?)(?:\s+Build|\)|;)/);model=m&&!/^(K|Mobile|Linux)$/i.test(m[1].trim())?m[1].trim():"";}
 if(!model){
  if(/iPhone/.test(ua)){const w=Math.min(screen.width,screen.height),h=Math.max(screen.width,screen.height);model=(IPHONE_BY_SIZE[w+"x"+h]||"iPhone")+(IPHONE_BY_SIZE[w+"x"+h]?" (approx.)":"");}
  else if(/iPad/.test(ua)||(os==="iOS"&&tablet))model="iPad";
  else if(os==="Windows")model="Windows PC";else if(os==="macOS")model="Mac";else if(os==="ChromeOS")model="Chromebook";else if(os==="Linux")model="Linux PC";
 }
 const c=navigator.connection||{};let net="";try{net=[c.effectiveType,c.downlink?c.downlink+" Mbps":"",c.saveData?"data-saver":""].filter(Boolean).join(" · ");}catch(e){}
 let tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"";}catch(e){}
 return {device,deviceModel:model,browser:br+" / "+os,browserVersion:brVer,osVersion:os+(osVer?" "+osVer:""),screen:screen.width+"x"+screen.height+(window.devicePixelRatio>1?" @"+window.devicePixelRatio+"x":""),language:navigator.language||"",timezone:tz,network:net,referrer:document.referrer?new URL(document.referrer).hostname:""};}
async function ipInfo(){
 try{const r=await fetch("https://ipwho.is/",{cache:"no-store"});const j=await r.json();if(j&&j.success!==false&&j.ip)return {ip:j.ip,ipType:j.type||(j.ip.includes(":")?"IPv6":"IPv4"),city:j.city||"",region:j.region||"",country:j.country||"",isp:(j.connection&&(j.connection.isp||j.connection.org))||""};}catch(e){}
 try{const r=await fetch("https://api.ipify.org?format=json");const j=await r.json();return {ip:j.ip,ipType:j.ip.includes(":")?"IPv6":"IPv4"};}catch(e){}
 return {};
}
async function countVisitor(){
 try{let id=store.get("frz_anon_visitor");if(!id){id=(crypto.randomUUID?crypto.randomUUID():"frz-"+Date.now()+Math.random().toString(36).slice(2));store.set("frz_anon_visitor",id);}
 const track={...await deviceInfo(),...await ipInfo()};
 const r=await api("recordVisit",{visitorId:id,page:location.pathname,track});$("visitors").textContent=r.uniqueVisitors??"—";
 }catch(e){$("visitors").textContent="—";}
}
countVisitor();

const defaultEmployees=[
 {name:"Md Omar Faruq",photoUrl:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwMDAgQDAwMEBAQFBgoGBgUFBgwICQcKDgwPDg4MDQ0PERYTDxAVEQ0NExoTFRcYGRkZDxIbHRsYHRYYGRj/2wBDAQQEBAYFBgsGBgsYEA0QGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBj/wAARCADIAKADASIAAhEBAxEB/8QAHAABAAAHAQAAAAAAAAAAAAAAAAECAwQFBgcI/8QARRAAAgEDAQQGBQkHAwIHAAAAAQIDAAQRBQYSITEHEyJBUYEUYXGRsSMyQlJiocHR8QgVM0Ny4fAkc4IWohc0U1RjksL/xAAcAQABBQEBAQAAAAAAAAAAAAAAAQIGBwgFBAP/xAA3EQABAgQDBQYDBwUAAAAAAAABAAIDBAURITHwBhJBYZEHIlFxobETgcEjMkJSctHhFBUzgpL/2gAMAwEAAhEDEQA/AMbSlK00sqpSlKEJSlKEJSp4YZri4SC3ieWV2CoiDJYnuArq+zHQreXbRT7SXJtlbB9FgIL+xm5L5ZrmVOsSlNZvzT7XyHE+QXVpVFnKpE3JVl7ZnIDzOiuTKCzBVBYnkAMk1X9AviMiyuSP9pvyr11sr0f7M6HEDp+lQRyleLk77+bHjWWe1t4C8cBRc5JwPfUFmO0dgdaBAJb4k2PQA+6n8t2ZPLLx5gB3gG3HUkey8WSW1xEu9LbyoPFkIFUq9tNaWc6mOdI3iZe2sihwT51rmt9E2w+uQtcPpcVtKf5tqeq4+wcK+kr2jQXG0xBLR4gg+9kya7Mo7W3l44cfAgj1F15IpXW9q+hO70yJ59n7uS83eIt5gAzDwVhwJ9RxXJ5oZre4eCeJ4pUO6yOMFT4EVNqZWJSpM35V97ZjIjzBUDqtEnKW8Mm2WvkcwfIjD6qSlKV01ykpSlCEpSlCEpSlCEpSlCEpSs3shojbRbb6dpGOxNMOsPgg4t9wNfKPGbAhuivODQSfIL7S8B8xFbBhi7nEAeZwXa+hnYa10zQV2p1OEHULpc2quP4MXiPtN4+FdQjtxvZJ4+qp7SGOIKkSBI0UKiryAHAVdRW+7cb7EdWORPAfpWcatU4tRmXzMU4nIeA4D5LTVIpcKmSrJWCMBmfE8T8/4VzZWSjDNkAjgM1b3Vq9rKFYZQ/Nfl/hrJwOvDtB+ODgb3wqpLLFJG0cqkg81III8q5+8LLpWN1i47cyMFRc8KnubKaKxKxMSR2mC8eFXqyxJFiNlRe8sCMn21ReVjIGUEnwDUAhFisAVZgQ5DDnyrTdtOjrSdrrWSVlW11JFxFdoOZ7g4+kPvFb5dIi3YEQ4Scd3lunv8qtZgUjZS3aHHjXrk5yNKRRGgO3XDiNei805JQJ2CYEw0OaeB1gea8c6rpl5o2s3GmX8XV3EDlHX8R6jVnXX+m/QRFc2O0MSfxc28xA5kcVPuyPKuQVoKh1IVKShzPEjHzGB14LN9fpRpc/ElcwDh5HEfzzSlKV1lxkpSlCEpSlCEpSlCErrfQLpPpG1Gpawy8LS3EaE/Wc/kp99ckqrtZ04Dof6E20zZ6aH/qrXrpjG78RaQKN3rCPEnIXPDgT3VFNtZkwKTEDc3Wb1OPpdS/YWUExWIROTbu6DD1svSnSZ04bC9E+ms2u3z3Wp7m/FpFiBLcyDjgleSLwPacgeGa4Av7SXSV0hMZtn0tdldPckR9VGLq53TyJkkG6rf0pXjzZ5No9p9rpp9Uurm+kvJusnmmkJeZ245bPFvHjXrjYrZiOx0+GIIMhQDWeZyL8MbozWmafKiId9+SuRabWavG7a9t9tVqXWLu7s2oSIqj1KhUD3VbQbAWC3omaW7kXeLNv3Mhcnx3t7NdJttFzGDwxVyNKCj5tch0Z/iu2IMIZNC51BpW0mj6h6ZpG2+09ky46tI9RlKKByypJUj1Y499Zj/xP6ZdGuknttodM1lFYEwapZhS448N+LdI9vHkK2mbSQ44LWIv9DAiL4Hsp8OZiA5pjpWC/AtW0bJftI6Nq0n7v270ObZe8B3TcSSiezc55iYANH/zUD7VdgW4imt0ZJRNCyhkkGDwPLlzHrHCvHut6UhLBk9Rx31z7QOnDa7oR20Nr6VLf7IswM2kyne6rJ525P8Nu8j5p7wOddWVmTFNjmuRPSDYI32ZL2T0tW8UnRPqAkG80TxSI3gd8D4GvNdd62p2u0Lbj9nebabZu+jvNPuxEUkThunfGVI+iQeBXuNcFq9ez0k019/zn2as8dpQAqjP0D3clKUqdqvUpSlCEpSlCEpSlCErzh0zXn7020uSkbCKzK2gYciw+P0v8NekB84e2vPlzpcW0HTTFs+xQdfqs0sigcerBI4555wfGq77RY7ocpCbwJJPyH8qzezCWbFnoruIaAPmf4W39EGgG5Md08LFR2meTiR4D769IaUFiKqCOFaZfQT7O6LFFomkNczyfJxxpwAwOZPh8ao6dY9IRjN88ZU8SI1U93nwqgorzFcXHBaShMbBaGBdns5yFAwav98MBwrkeg9KF5Z6oml7R6OISW3RJhlJHjiuwaTeWGrWC3MHZBGcHmONeZzCMLp4dxsqT4C5xWK1CTMDAA1sFw9pb2zSzOFVeZrkm1/SfaWl2dK0TSbm7vHB3d7Az4cBk0NYSbBKXgYqTVgrSMCQDXEulvZ0XOz0uopCWaAbzMi5YL3nyreLqx6QNWtHvZrB7EHipyRg9x41dbP6frd5pU9ttFax9fGSnWIvYmUjnjuPcRXphn4ZDmnEIcBGaWuGBXM/2ettb2PR9rNjJbl302/gjuraORvmTQyKCQMY7SNxx9QV1GuJbNW7bJdOc2hKI0i9OaJQwPCORMqAfuwfCu21oPs8iNfT3gfmv1AWY+06C6HU2X/Jbo5yUpSp8q4SlKUISlKUISlKUIVW1j66+hixnecD7649sPs/cxftSyPfQN1jtJcxu2P4fHB8ya6/DK0NzHMvNGDDyq2i0Zrf9ovZvVwqm3udOntEI4ElWL49eBIKqTtQMYGXt/jIeP9sPpdXV2RNl3CZJ/wAgLD/r3r+tl02R2s9FluhZifdzugjka1eaw2n1Loq1/beXaRYm0+WNE02xhM7W6GRVaadRxVFUlsIrMR31u8FtI/yO8QueVXFvsXaSXhu1mltZyMdbAxVseGRVGQotn94XV/RGAs7psVzTo30XavbTo3m2q1XTleG3nEBuUhlTDYJYtHIO0q9kM8Z4b2cEA46ZstILFmtrqPqnHAgEHHmOdXCbOWWl2vVNcXWoIqlUhuXLIgPPA7vKqNraN6RvnvPL8PZT47mkhzRZJBa7dLXG4VfaK6Q2rRRnO94VoO1OxWr6Z0Z6ttfpNsOttWVZLkW7T7ucgskSYZ0Q4BcnGTwGATW66zbFd0NkZq3t9NsL7T44LhZrdRkM9q5Tezz3sc89/jRBe0G7hdLEhu3bMNly7Zew1bV+g+bbWfaS70fV7e6WGCK7t9231EdWjOiIwDhldnj3hvKSueAratPvLm/0aOS6hSOZQFcJyJ8RWy3exmjtLFLBJPctGoRDMxbcUcgPAVaT6d6MerVQue4CmzEbefZgt5JYEMNZ3iT5rzfrWiXt3+1BNLbJmKEQXUrdyAJzro1Wx02ROm7a7WSu7BHaQWa5+k+5xx7MirmtB9mbT/QxXH8wHRoP1Wbe1tzf7hBaPyk9XEfRKUpVlKqEpSlCEpSlCEpSlCErNBJVj0PVA2Utb+OQYGSMqY2HuwawtZ7TbnTZdEa0unlS5jbeh3fmt6jUC7RKdGnKa10Bhc5jgbDO1iD7qxuzGqQJGqubMPDGxGFtzle4Ix4ZLpMBAuSefHNbXYossC8BWm2rdmM5zkCtq0y5VEAJ5VnIs3YhWnmuuwKtqsEUFqXlIC45DmawOnq9xehBERx5YrN6wVntgwI3l5ZrCafNqXpD3bXy9epBSB40RTx+i448vrDzpj2EmwX0Y8AElVtp9Pmj08TGMjHCrPZhYbyARSZSTPzWq813Vr+8tAsu+qrk7rMoZm8BnIHtqw2eeaJlN/Ks0qHIcAA4ySAcAAkZ5gCkDN13JKX3YthltY7LeY4OBWpXMq3GpgcMZrYtY1FJIiEatLnm6oyTcyATjyp4h70QAJhfZhJWiXd0bqfVblDlJb2Q8uQDbvPv+aKx9XjXx/cdvpaQoiREu747UjMSxJ8yas60/sXTI9OpghTLQHEk4Y4HK/Oyybt9V5aq1Z0eVcXMDWtxwxAxtyv4pSlKlihaUpShCUpShCUpShCVFWKuGHMHIqFKCLpQbLpuk3y3Gj28yNkhQprMQ37JxD1z/ZS9AlfT5ZAqOcoTyz4VtW+Y+DH1Vl3a6jGmVGJBA7t7jyOXTL5LXOxlbFWpcKOT3rWd+oYHrn81l7vXoUVYJbqJJXGQHbFW1o1nIzNLf3S54iWILgHzz+FEs4riyBWOF33t7tLnPnzq6g2guNFXqptDa8jP/p7uPvIqNMs44qWNAGaoXgtJosvqt5esOAEUKxgDuJ3Qaw5uorG5ETaiY5W+bDKpBNbFFtnfXunMLPZK7RJWYZcou768EnhWGuI7hrz0m5QRyHhvc2A8Ae6nvaG4pxDSLXVJ76SU438+usfqM5jtZpi2AkZ954VcK0XpXVock8cVr2095GzrZwPvBT2yDzP9qkWydINSqMKERhe58hieuXzUT2yrTaTSo0cHvWs39RwHTP5LXSSzEnmTmoUpWogshpSlKEJSlKEJSlKEJSlKEJSlXWm6deavq0GnWELTXE7BEQd5/KmvcGNLnGwCcxjojgxouSrvZ61F3rccLrmNwytn2E/hnyqO0e1Uuztz6PqD7y5AEh4ZHrNZW80tNG6ebXZZH7OgaclxcuB/GuLlW48+QRcez21adJWzkWrbJ3c6xNLOqbqov0skDj7OdZ320rcKpVEPh/cA3fPEm/qtSbCbPRqPS/hxT33neI8LgC3pjzV3sp0j6LdwYluVjYfQc4NZ7VOkjZi2tt5rpMfNz6zXjPaPT9e2YaSN1uoXicIQ45A8iMePd41ql5tHfySuXlnYMMRoWOQMAcB4ZJ91RllPa47zHYKTRKi5nde3Fe2YemPQUvUXrYtxTxJbhj1VQ2h6XNlZLUTR3yb3coPE/nXh+xv7l7iSFi25untuxO5x5DPLjWz6ZbiS4CmaSU4UlsE4Y8fhj7q+jqc3MlfNtTcTZrcV6i0naMa3OJbCRgXPZY8CM94qtrlmbLUlgwcCNeJOcnmeNWfRZpkb2aXJYPudjKpugMBxHlXSotAj1/bU7Puw3tU0qU2xx/CubZg6nPg0cjKf6RUj2NrMKmVPeiDukbvlcjH0Uc27oMasUkw4R77TvDnYHD1XLqVXvLS4sL+ayu4minhco6NzBFUK0Q1wcLjJZbc0tJa4YhKUpSpEpSlCEpSrvTtL1HV75LLS7Ge7uHOFjhQsT7qa57WAucbBOYxz3BrRclWlTRxySyiOJGd25KoyT5V1jZ7oM1i7WO42guVs0JJa2gIeUKOZJ5DiMd9dj2d6Odndn7k6ZptigldUWS5cb0nEEtgnlwGKiVT2zkpS7YP2juWXX9rqc0jYCoztnzH2TOef/P72XAdmeiTabXuruLqP922j8pJh2m4Z7K12nYDo40TZeWe7ijkuLsmS3W5l5jdUEkDuzx8hW/rYlks1ThHEM4/qcAfcKrWtsLeG5Zl3Sl5v+0YAOPKq/qe087UAWPdusP4Rl8+J9laNH2Pp1LIiQ270Qfidib8hkPfmvMvTbs/dbL9OOl9IHZGm68i6NfTKMJBcx9u1Zj3B1Z48+IFRaA3UTRN2T8DXpLWNA0vXdButC1mxt7+znHVzW1wm9HJjkDnxBHHu4Ecq5XqXRBqehRltkdRbULLnb6dqj/KrjnEk/iOQEgOfrcKgFSknud8WFirEkZ6GWCHENiOK4ZtD0aLrl1NJdWzyGbAabPAYGA3qwOXd4iuZaj+zrcQFnV42PgiHtL4bw5nh4V6h0O/stYhlWISw3Vu5huLSddyWBwcFWXuINZX0JTwxXJhzcWHg0rpRJeG777brxFqXQTqo+Rs7eSUNklkXDY5cvV4d9Xem9DuqWbL6Rcz3EmcneHPhwwvce7BPdXsxrBVY4AGatJtJtnBZ4lwBxJ4ACvR/cYpFiV5/6GCDvALRNiNLOl7LRQy5BQnBK4J9ZrfuizT5tb6XLrWlBNloUHojSDkbmcqzID4rEoLeHWKKn0fYvVdrr9LHTZ5NL0pe3dasEG+IxzW3DcC55dYRurxI3jXatndnNG2Y2cg0bRtPS1soiXWFcksT9JyeLO2csx4ktxr2U6We6J8Z+A915qhNMYwwm4k+i0Dbjou0DafUkvpI2tLyZd17iDmTu5BYcjwFcV2l6JNqNBSS6toRqNkjEdbAO0MeK16wntzPqqoAu4El7+RCqo/H31ItnCLM2s678chhmwfBsKwqwaZtTPSFmNdvM8Dj0OY9uSrer7G06p3e5u48/ibh1GR9+a8LPHJFI0ciMjqcMrDBHtFS17E2l6ONmNopZYtY05FYAwxX0XYcOMFd4jnkHHHwrje1HQFr2nr6Xs3cLqls0XXCJiFkUd48DjNWBTNs5Gbs2Kfhu55df3sqvq+wNRkrvgD4rOWf/P7XXH6VcXthe6bdta39pNbTKcFJVKmrepa1wcN5puFCHscwlrhYhdr2N6Bry6eG82tmNvCVZ/Q4DlyF+s3IeVdq0TZvT9n9NitdI0+GzRLcynqVwxJ5Fm5nvrZYogsKEAZ9Db78Gp5IwkM4A5Wyj41QlTrk5Unfbvw8BgOn73WlqPs9IUltpZne4uOLj8/oLBWgsorO1ukAzuxRrnzOarxInpwuCuHaWRm9QVd0D76rzKWvHBHYMkYPr5n8qkdW6oyLzPXHPhx/tXIC7YN9clThR47Rw/zg0XuyDU24sjFHAwbxh/2mq0w/8xjkRGw9/wDapcESnuxdg+9f70l0XvjrgqMZJhiMpAZl3XI48iQrfgfbUzoGDxSICDgSITj2HPcfBvI8qlWEydXExwC8ycPbkfCowytNdpJg9W6BsHHAHIYeRAPnSoI4rgXSdo9xsz04aftPanetNYQRXGBg9agCtvDuJUoc9+DW1jTxKivHgAjNdI1bR9L1vT4INYtIp4o5sgPk7jjI4HnxHAeVaFtTImzmlzataR3gsYYuulS6TBjTuYHnjkCDxFR6fkHhzorctXUgkqg17WQXfeGHn4LHvpjkchWG2d0+62g6ZIrCe3WXR9Lha5nR+ETSYxH1n1hvHOPs1uOwMF1tHpT6zfcbOXsWyKcb7HiTnwH51uWibNaXoV5d3GnpI0l/KJJJJZC57K4GPAfnTJKnvcWRXfdzROz7YQfCH3slkIoY4IyADu53nYjBc+JHh4LU5OJogwz8oN8Z+aSMgeXP21TYs0DAnAMbv7cnC+eKnYYmf1XEY/7RUjUe44qnboEEJYdvdmyTzJ3qlliBt8jGVtFI8jn8KrooeSMHh8rKPjUiMfRCGHH0YD24JFKlvjrxU0oDPPkZAmifB/41RS2MFwrQEhBO0fVn5oVhnh51dSqMz8OfV/Gjjtt6rhT9wpAmg4a8Ate1nZPQtqNPitNW06CbKOmWTirKeBzzHI1xfar9nzsPebL324DGJha3JyMd4Dc+Hrr0QihZoz4XDj3g1BIwwijI4FJIz7M/2rq0+tzlPN5d5A8Mx0XHqlBkKmLTUME+IwPUfXBRC4THhbYqMoyJl72jVfeSPxqbHA+uDFQk4CXxAQ+Wa5K7HFD/ABCc/wA8fCpUUb4Q8m61fvzVRxhpPVKrfCoY3ZFPhOfvH96Ak4Kn86IA/Tt/vH60ZuzM/wDty/D8qqKuGiHg7p78/lUiLvqq/XgKeY/WhO1rooN8nI5B+ZcK3kwA/E1KiKvZbkJHh8m4j8Ki/wApG/jJAGHtH6ikpz17L3oky+X6ClRy1rNSxxk2jR4JO4rg8+2vA/eBVhtBo9nrWx+saNMn+nvrN1I54DqQSPZzrKEiObsngHD/APFuHxqWQFIQozlXMXDjwbl8RRYOwKVriHAjWsFh9ktGGzuwWi6HI4kaw09EkYcA77oDHzO9WbkO51jKMdXDwA7if0FHALSgciUjH+edQkw4l+3KqeQx/eka0CwCHOL3b7sz9VJIgBMeOQijHvyajuhpc/Wuc+5f7VOp35EP1pyf/qCPwqEJyYD4tI/x/OlKbfWvJQjA6yFvGSRvjVMr/oxnmbdviKqR8EiJ7omf34qDj5HHhbgf57qAl465qZ/nzg+MfxqYjLyf76/AUcZkmP24x94qI4ufXN+FIm69lBfnL/vn4GooO3ER9Zz8aig7UfDnI5+NE5xnwVj99IUhOuqiq5CDvKFakxvoT9eH4frVQcGX7LkVCMY3Ae5mWlukupX7SyEfSQMPKoSH+IR3Mjj/ADyqMY7Ma9+6ye6hG8MfWi+H60JRghGGb1Sq3vxUqjdaL7MrL78/2qLnIkYd6K/3mkuB1p+q6v8AD8qAlHgoRjdaDPIM8Z/zyqWJRiAN3q8LeX6Gpn7Jk+xKr+/H96gw3S/H5kyt78Z+Jo1rqlz1rxUiKZI4g3AvEYifWP0NVFfeniJ/mgH2Fef+eqoN2C+P5c4YeeM/E1Mh3Z5E7kLEeYB/E0uteiCb61yRMM8f2pGfyGR+VSIcvbg97PMfZ/hFWGnfvYdY2pGNd2FinUgbm6Sd3nxzgDPrzV62Fnl/+O2A9+fypUDG+tZqMPBYCeOEeT3/AK1FeyqZ+hblvfj8qSDcSX7Fvj4/lUZBu9cAOUSp8aRLnrXijDdicDmtuB8fyqMvATDwRV+P51GUcZ+Hcq/576i4y8o8XQfCk17JuvZGHbf1yr8BUVHyq/7rH7jUebnh/NHwqKDip8HY/Gk4JpOChH/L/wCR++oAERZ7+rxVVVwq55gYqbA8KQuSF2KpPw3iO4q1CMM3qkB99KUIUMYYEd0hHv8A1oBh4x/UtKUqLqVRlUB74itSuMxS+uEH40pShPGuqTYK3H9Cn40nGBc+xT/nupSlGvRKOGvBQm4ek/1IfhU2P9ZN7PwFKUDLXJHDXJQODAc/+3qjKvy91xIJtl//AFSlOGvRK3Xoqs2StxnviX8anlHam9e58aUpo16Jo16I/FpeH8xPwqcKWZ8cPlAfcBSlNOWuSactclOEAOefHeqbGKUpi+aUpShC/9k=",role:"Chief Executive Officer(CEO)",department:"Ex. Govt. Officer",employeeId:"020",initials:"MO"},
 {name:"Abdullah Al Mahbub",role:"Senior Engineer",department:"Software Department",employeeId:"07",initials:"AM"},
 {name:"Sharmin Zemi",photoUrl:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwMDAgQDAwMEBAQFBgoGBgUFBgwICQcKDgwPDg4MDQ0PERYTDxAVEQ0NExoTFRcYGRkZDxIbHRsYHRYYGRj/2wBDAQQEBAYFBgsGBgsYEA0QGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBj/wAARCADIAKADASIAAhEBAxEB/8QAHQAAAQUBAQEBAAAAAAAAAAAAAAUGBwgJBAMBAv/EAEEQAAIBAwIEAwUFBgQFBQEAAAECAwAEEQUhBhIxQQcTUQgiYXGBFJGhsfAVIzJCwdEWUmJyJDNDgpIXorLh8TT/xAAaAQACAwEBAAAAAAAAAAAAAAACBAABAwUG/8QAKhEAAgIBBAEDAwQDAAAAAAAAAAECAxEEEiExQQUTUTIzYRUiQnFSodH/2gAMAwEAAhEDEQA/AL/UUUVCBRRRUIFFFFQgUE4qHfG72iOEfBqzjsrqN9W4guU5rfSrdwrAdnlb+RfoSew71QfxO9o3xV8QpWGq8SXWlWLnmj0vSGa1jUdsnPM3fdifkK0jW5clNmjnHHjV4Y+HdtI/FHGGnW06D/8AjikE1wfgI0y334qHr727vBi2lMdrZcT3pBI5orKNB9OaQZrN5rhpHZhFGzuN2fLnPqSe9fgDl3mmiQdeUY+4YrVVIByZp1wz7angjxBqQs7u/wBW0EkZE2q2fLET6cyFsH5gVOehcT8O8T6ct/w5rmn6rbMAwlsp1mXB9eUnH1rFaG9tYrgMQSR35ScfhTj0Lii70PV4tQ0TVrnTrlR/z7K4eCTGemVIzUdCfTK9xo2coqjngx7ZOoWF5baD4qTfb9Ndlji11EAmt+379Rs69MuMEbkhqu7aXdrf2EN7ZXEVxbTIJIpomDpIpGQykbEEd6xnBweGHGSl0e1FFFAEFFFFQgUUUVCBRRRUIFFFFQgVA3tI+0JbeD/DsWkaGIbzizUYy1tC/vJaR9POkHffIVe5B7Cpp13WdP4d4av9d1WcQ2VjA9zPIT/CiqSfyrIjxF431HxB8UNW4o1CZjPe3DzKGJPlp0RB6BVCqB8PiaOEc8spiPxDxJqmta1d6xrOozX+pXTmS4vJ2JZmO5I/XbttTVaYTSgEuy595icljXddKGGVICRrgn8644THGwBQnOy46n9eta7ysHoLUbB03zkrknb02rylZwcQ28SqD/FyY/E0rfZpGRQkeOfZVzv9TR+zJp/3aZDZC4I3/HYfiatTKwIP2uSE8wkzv0UHH0J/oK5nvObIKY3zu5/tTztODJ7piQrbH3n6bf2r2j4Bkm8xIJJHkiXLbAD6b5NDK+MO2EqpS6QzYdRliPuMRjcb/nV6fYh8cFVv/SrXryJLeZmm0iSWQ8yykjmtxnblIyy9N8juKpBqtnFaERibnI6jy8GvnD2qXuj6xDd6fcPDNFIssciHdWU5BHowIyDWm5WRwA4uLNyaKjTwG8TY/FfwP0niiR4zqIU2uoxoMclwmzbdubZh/uqS6Vaw8GieQoooqiBRRRUIFFFFQgUUUHpUIVY9uPj06B4O6fwZZ3DJd69c80wRsf8ADRYZgfgXKD6Gs4nmfnY83K0jZLbZA/RAqwvte8cLxb7SWsWqTF7TRVXS4FztlMtKR/3lvuqucL5vTK5yxPMM9NumfxNarhYKFK6aIRLaqfeGMgenXP1/LFeMMCm7NzMhwMcqDr8Pwr9aXZz6hf8ALFFJcSuwWKMLlncnYYqy3h57PoZYtQ4mP70jmaHIyM/LvWF18KVmbN6dPO14iiGeGtK1/WrlBpmkSXDgkZce6oPf5D1NT5wn4KvJbQzarBEXx0x677n5+lTdofBuj6JpottMsIYYx1IUAt86cdvZrHEByD4ACuPd6hOfEOEdarQRhzLlkY6f4SadAGM0Eaqd1RFHL9abvGXCMWln7ZYWqRSdiF67bg1PYgKg4FM/i6wkms2XB5BvkdvT6UmrJN5bNpwSWEij3FvDnLq0snlQqhYjGM99voR+VMaXTltpmfywqjflzViPECzls7SUXtpHHPADJHOvRxzbYI+e9QNqDQylmGDlztv7jdwa9JpLFOOUcLUx2yLIexl4mpwf4yf4Zv3KabxMqWmSdo7pQfKb/uyyE/6l9K0grEfRNevuFeK7HWbJg8llcRXMauRglGDAMPTIxtWyvAXGOl+IHhvo/GOjvm01O2WdV7ox2ZD8VYMp+VMWryLw+Bx0UUViGFFFFQgUUUVCBSVxNrUPDnBmra/cuFh0+zlunJ9EQt/SlWoX9q3WbrRfZO4qks1Jluo4rLm/yrJKqsf/AByPrVohlhxJqV3qOqXGo3kjS3VzI9xI7dSzsWOfvNIlsHlzg7seTfvSrfxvNPK5XODygdO1dnCmhPqGvW1uQwRnySNzgHfAopPHJIrPBMngTocFlctr0mkXl9cR/u4jHESsfZmz/m3x99Wp4f4j4flHlXonsJQN0uEK4pn8A6pYcOcI6VYi3KzSjlSGJOZ5HJ6ADcnelK58WOE7riR+Hb23uzqMcxtjA9qzMsmccpONjnavO2Sd83Pa2eihBUQUNyRMNhDpF7As1nPHMOXAZT2+Vdq6dCRuAKj7h+7sYWM2np5anYqCcD4Y7U+0vsWJl5ui5rBSXlByUl5P1PBp9vAz3FxHEijJZ2AApl61xNwgivGmsQzMDykR5b8q89d1LTrph9sia4XmysQBbJHflG5pr6N4o+Gt3dNZaWqSTBW/hs3UEL1w3L0HX4da0hFTWdrM55j3Ib/GmnaJxbwpcwWL282EIaNhgqenQ7j51Ry7jmsdXvdNuEKPFIUcYwQVODv9Kv8Aa1YaLrkI1HTSFuEBaKeE/wDtOOo+BqnHjDoc+k+LF3dpGOS5RJgD0JIww+pBp30q1Kx157EfUK3hSI3uSJByyInnKckg48xf71oj7AXGTav4N61wfM4c6JfCWBj1MU4LYx8HVv8AyrO+8hMsQ8hSQCTg9Vq0fsJcT/sLx5l0SeXlTXbN7flbIy8Y8xSB9GH1rvYzFo5HTyaUUUDcZopY0CiiioQKKKKhAqsPtwcR2+n+BWn8O8ym51TUo2Ck4PlxAsx/8ig+tWeqivt96lji7g7TQuDDZXFyzf75FUf/AANFHshTW9kXz5o1IOWJOBnb9Cpd8JdFjveLYWjj5kMaqAR/Edsn781B2puY9RZAxI25sbHON6tF7MGnNqK3OqyLzJbuIlJH82P6DH3Cl9dPZS2N6KvfakT7bcJGB7O8sJHhu7f3kmj2Zc+nw+FeUXh5aW3iRHxqIZZdQjlM6xEfuPNJ5i5QEDPOA+OnMAcVJFhYBrdTzb13m3I90AfOuFTOcOmdu1Rn2hmfZbganc3l26vNc4LKsaqFbucKOtLTtjRjADuRReRKlyemwoeFjYlsbgZoZtybYUYpRwIccF3a6iL7T5Ghm5eXIVWBHcEEHrTb4f8ADW14e4luuItHuL2HUJ1cBnbmWLmXlPlqdlPKAueoXapAsVWZSuACBtmlGFCsXKwHwooWzjHCZlKEZPLRHul8KQ6PBLyIRzuXYdiTVU/adtTb8R2ssK/xW7kjH+Vwf61ePUIEETEHAxvVKvalk8nWI8Oo/dBAuM8xYkn7gM0fp+VqU2Ya3mplYZ76VyGUkfDOf186k3wS1644V8XuGeJHYqLHUIpm5tspzgMMf7WNR6mnRwWb3MzFpUwyIB9eY/ClPh68ZtRXc83Njm7r2Br1KlycCSyjb5GVkDKQVIyCO4r7TN8J+IBxT4JcL67zczXOnQ+Yf9aryP8A+5TTypdrDwGgoooqiBRRRUIFZqe3BxBFf+0rLpySS406wtrZg/QMeaU8vww4+ua0qPSsd/aG164172keMtRuHWRjq08SFG5l5I28tQPogoo/JCM53lu9XcKp5y2T2xmrc+yjdGLQNVsXYZW9EwHqGQAf/GqfQOPtALNliT0q2Hs3XkMOoXdkrASGCOQgd8bdPqPvpT1Dmhjugli5F1tM5Wt1Nd0ygRHGM9qbej3jCBQTStJO0iYDYNcOMsI7U48iFqEircEOrtIdgoG330ox3lgNMEDQStMybx9CDXFeeXC3mXMqqM594gZr43Elp9n5MxnblLc+3y9aiz4QexyX7UfjTV82bni5gwyGDDAFOMxqFGD9abljcQO4eC4iAYkAK+c0ri5K5UsCcUCk49mb4eDl1Zx5Db9sVRTx+1TT7zxPltbyZZvs/KqW4bGNssx+ZwPlV09fvOS2cA74rOfxb1NdV8WNdu1dPLFwUQruWC+7+YNO+mLfc5fCEddLbBL5GZrV4s19cPEoSNxyhU6Dt/SuXSpDFeqpJVm3U5wPlXrcRIUI6HmOcCuKGM+YoDHIOQTtXoMHHZqR7EvFY132eJtGkk5ptF1KW35c5IjkAlX8Wf7qspVDPYC18jjjirQXkC/a9PhvOTszRSFCfniQfSr50Euyl0FFFFCWFFFFQhyapfR6Xol5qUylo7WB53A7hVLH8qxL4knfWeKtS1SQkm4lkuSSc4LsW3++tg/GrVRovs8caaif+no9yo+bIUH4tWOF7cBbt1H8h+80a+krycccUdsxkcglVA/7jUleE3HP+GPFLTdQupStjITbznOyo+AGPyIU/fUZyr50oXOXO7n0PQ/dXQrKLg2oHvFcYI7+lBOCnFxfk1rk4SUl4NS9Bv4Z4lZGyGGRvShqYubi0khs7preRhtIvUVWb2efEO81DhCKx1GYzPZ4iSUnLcuNg39D8Ksha3sd7EGjYE9xXmLIOubi/B6SFisipIaS6Zq735OoXtwpG4kPvA/I11SaYZIvLGpNk/zKoz+VO9bBJ4/eJHyNfDoVsIwykA/DrW0buOh2GsUI42jEtuGtRm1FWe9uIIVziQnlb6Y3p+QN5Vupd2flTHM/U4FD2ccEeT2FJOp6kkVo0aEBgN8dhS103N8ittrse6RHPivxvHwdwNqmqPctLMFYW6uclpGOEUfDJH0Bqg15JJO05lclzgyPj+Jtyflksanj2idTvNV16x08s4toyzKn+Zv8x+XQfWoQu7eP7I7IAihwACN22GPn3ruemU+3VufbOBrbN08fBwLI0ruC4LKBgY6gdq53iwVYAg85UE/T+9dthYyXMzYyGOAMdye1dl/p4S3MjN7wmJOB0rpJibZYX2KtV/ZftRaTbyOwF9aXVm2emTGJAPvjH31pxWTXs4XS2ntIcE3Ak8vGrxQ8+eobKkH55rWRdlAqp+CkfaKKKAsKKKKhCHPapvWsPZF40mXq1pHF0zkNMgP4ZrIK4l5pWfJLEkn61qF7bvHVlo3gR/giOZTqPEMyIYxuVgjcM7H0ywVc/P0rMi8tyk3kyLiQMQd+mDvtRroiP3aBVtpJCuyrzE/kPvpPgmf9ppJkE55smu2VxHpSxI2DNlmx1wDjFJcD+VexsCRjbf0qmWTt4GcRDT+NTaIoRZ0Cun8p3q4lhJcQxrc2DFgOsZ2I+FZ6cJaudK43sZy2Faby3weoP6BrQvhQrqPDdneqffeNSW9du9ef9Ti4WKS8nb9Pnurw/AvWfFkYlEdxDIhHXAJ/DrXf/ifTi2UaVm7gIa4JbGHIa8tVYdmZeZT/AFFeiadpRiytjAD2Idsfdmuf7g7/AEeF7xE07GONGTPru30FJrW0ssLTXS8qdRH6/P8AtSqI7SIFII15j1Ea4/GuTUf3WnSu7bhT7o7UDlkzf5KkeNzJJxbbyMQ3JzE49P7VEv2YXpIIHMTk/Abj+lSv4rFLniIFnGEIyewycf1zUT6ndR6Us+dpCpAweu+P7V6rR/ZicTV/dYo2h02zuLeOORXjaPnGeoIwRk9tx+FckqJeaWURjkKz4x1wSf60y0v5JJ/3bkjOMegpz2EznTsKzZUZOOvUZ/CmkJsf3gw7ab468JlzyL+3LZmYnb/nL0/XetdxWNnDWqroXGela1NE8kVlfR3jImObCSK5UfQVr9w5xHo3FfDVpr2g38N7Y3UayRyROGxkA8pwdmGdx2q59IqIq0UUVmGGcVEPib486FwXa3NhocP7b1lAQY4smC3bH/Ucdf8AauT8qZHjD4wahqOvz8IcF3WbS3JivbqAk+dLj/lBh0UbAkdSfQGonbmn0Z/PeSM+VzBCnIeU/lv1reNWFukZOznCK0eJ/iBxFx14oS6txZqD3dy7FMEkJChO0aL0VR2A9d8mmBqcSNqcoD+8JinxOen59a9uNLrPF106ONnMYK4xscUhXFzJM73K7qxBbfcGgkahqKtEqxEAFBjPfpvSaGL3gGQM7ClG6lM/LK7cxOxz2PbNcMduxmU+poGQWFhdbqylCHm84D8R+vvq7Phl4n6dZ8N29nqCxxKnuqZJPLY79CG2/Gqf2UYa2jM6c/lspIHXY7fr0qwfBuucPXthDateXNtIIihimRRlsjGOb7s0M9HXqVizwa1aidP0FmrLj7QZYleO5PIRnYCQen8pNdk3GXDXlF3khxgnmMRXOOvUCoYWyt3eVbTmWNogsjnrk7e7ykAA5APrX7NrHb3ALzP5xTHmOQxYgbcwA+gpf9Fo/wAn/r/ht+pW/CJFvOO9N3SwtLiduUMI0QJzZ6AE9+/ypsa5xNrd3A1vbWlvaRO3J50pL5wNxvgA5+dN1ZLNliitr4hg+xR9lO2Tnsd647x75efk5ZeXIUyMBzdd89zW1fpOkg8uOX+TGetvl5x/RC/G5ks7l5L7UjdSSkkqUwqucgdBjOBtioZ4ivZbsx8+cqMb/fUseKks7X5hZ4lQTBB5eW6D3mzk987A1El0PtTEPnmPvYz1ON/qcfjTLglxFYRnub5k8iPbRk3CDBwe/wBKfukRf8LMsmThuQn/AHAEEfOmxBpU8U6uYmVWOCH7A07LLKW8/MOV0VQ2TjBX/wDMfWhBZ4LM6MA7lSFwSw9NvyxUy+CnixxJ4ba4mpcP3bNDIVF5ps7f8PdoNhkfysB0cbjvttUGzXA88MI+mQR3AzmndwrcKuqpHzAByE90YXJOMfDIxRwfPJnPPg1c8OPE7hrxN4ZGqaHOY54/durCbAmtn6EMO4z0YbH8KelZ48EXfFHB2qR6/wAM6hFZzx4jKlhiQbZWRTsVO3f06VcXwv8AF/RvEK1NjMsena7CnNNYmQMHA6vGf5l9R1Hf1qWUtfuj0VC3dw+yuzW10IF57h1I5ZEWLCiNh1GOhBHQfSm/r2oXWm6Lqk4nlV0R54wc+84GwJ+Z3+opeV9UGmokb3BjZvLjXnB3H0+H4Uy+LYdVbQbicSyoHkMLKWG593I6fA1l7832axpgnlFQeKPOuNTmEmGdCSTjrvv+OT9aRLRmE3K4Hlv/ABH07Zp+azpNwdRle4DFmmYHI5veIzimZJE1tcOpTvgq35UXZo0KMulk2/MgDIQNx2+n9KS5IpLafLL8fkKUra6EQxCx5epiLe8vrj1r2lWW9tzNGyS5ODnAOf6VTBwKOiTWlxGkJbldyEORsD2O9T3oejR6lw3aS2+nxBhH5XlhzhpAP4snt+s1W7TPMtdQQSQmLmOQT0z86tJ4Za5p6cKWMjwvJMFyWEYcF+ncj7viTRVySfJTi2uBVGgXENs1xHZPOISD5fLhm2z7uPy/+q7dMN7A0cMtlH5Ccy87XGXz/lGRkjtk/HtTps9WtUKyKJmHKAP3Ywu3z33P411fadNluwxl5AASGkgJAO+Nt/Q4+fwNbKdecGbhYlkavl6XeX8kd4lnao5fmKnm5SBzBQMZOxHyr5No3DEhEqXH77BDt9ob3X9R1zuO4708wmgTyopmsoinNJ5jWzKCSuCCeXuMHPbak2c8L2wPnT24ZWLSW8X8QJJ2J77Yx8SSelEpxaygXXLO0rt4yWK+7PB5RgBVG8teXJ5WJJHY7/rFQe4KZkIBOc71ZfxIisNR037Pp5llCIxaRpA3NkZJA9fXYVXvWbZbe2Rfd5ic59etYzazwapNLDOY69GNNSF4iJRnDFu3YY+Rr5b62jagzvzeXOgRwOx9fj2pAu4WWUDJ3GR/avOAsGAPrt8KyCHFeMyy/wAJVSCDv9x+tLmiyskaXcZHMNsEZOR/9b020k8y3y4DMBgE0u6DcmLCn31fGG22bt9+SKJcANFjOBb0XU6XV3dQLGsShwxGGH8W+TjBLbj/AE9qcFlq66Xxrba/w/e20F3bSc8EkbqCMdjnGQd9u+cVEPClzEmpPayzSwxzR4LqvQHfP16U8IPs2RG1xMrLGWKkKRzZyoHwIz8qYrnJPOQoaaMottFs5PCPSks+X9rXxYAb8ib9N8Y+FMjjPwstotNMa6rcyKzqcNEihfjnPpip4jkE1tzDuMfjTK45Vm4YunDsPLePOR/rH/7XB92afLHVBJlQdW8NmiWBIp5HaS+BDGMAquWUHY75x8MVAnGGinSOKr/Ty5Kwyleflxn027VdbiqCGx0+WflObcxSZ6jqf7g1VnjfT5L3ii9vpI+YyylpAv8AKSKc09kpLkCxJEVtGyQlwfeU7/CuhXDwCaAFLhW97lwMjHX060qXmmtaC5hdlYcqupHX1G1JdrDyzFCAMhQcfQ/2++mBc64NRuVDRzIJFP8AJgDNSX4fcRvbSfZf2YZoWPKoyf3TttvsfTp8DUYTW0yKXkXlLMSAdts+lP7hKaXTdYttTt5iI3IjmXGeVgRjI9DsQfWqctodaTfJY/SY+fS0lOl3RHlbqQ4Yv6/w/E/efSlERzL5Ql0zUFAU+cVibLH/AE7dOv3in34bcUS6jpotp5ffAyp5+YONun31Jdu8gGfNLqxHeslqPwNqpLsrlyTM6D7NqnMWxIRG3KF+G3Xp+Jrpk4U1/WopbmPh3VJhJgJJKREPL6b5I3wNvkPSrIwxJJI5dSwUFioO5xX2dUazRYgVBZmCncjp37jarepfhFKHPBUbivww1rTdGuNTOjWUEa/wxveGWUr0IAAx39arTxVpXlec6nHkzvERjYAHYj6Z+6tIOMtNS+4cngO3OjYydgcbZ+oqi/HGlmPVb9xCGWZPPAYbZAII/D8KkLXN8md9KUdyIa1ex8p7ZB/Gy830PSuF7YG+8qMYJAPzON6V9clLX6PK4DKAuMYwMUhSNI0zEEq495cdiK1wKimkEscbwyKVyNmPQV26C8b3RhnbkJ6Njp+tq8LTXI5rPy72JfPUY58bP/Y180pB+2w8LgrzZGfxB/GrRTLB+E1tB/jG1WezimjeLZZUEgVtwRg/Mn61aTStCsZ9QjgXT7Eo6ElGt09/A/h6dc1U/wAJLkR8VLzuxkjnUBh05SO/0q4Gn+6tqeYL5YAB+fQ/dS9zaY3RzHBIVnciKHJPujGfhTf4qk+2cPXojZTGELOcE4wQa9LOSSe3d/Mk5TtzBQeXtjHb50oXUNtccPygMvlvCwdPiAR9cjpSs4fyRtLhlfPEl2gsbq2VyUlCxdOqIcnHxOAM/Gq8a9fRSXLSSkCTzPf3yC2OtWE445bvUrbn6TRSyspGSgVQT/TPyqqXEd7cxTTxu24cgb5+A/I1vp+EL3CLqdz5v2iQHJZlUY9BtgffSLMixSyuScYKggfrvtXZGyT3EUOxjRgWOev9+5r86oA3l8o5Edvdz3waZF2GoXGbCC7cDJ5Qfljv8aV9J1PyrhZIzlJAFZR0OD8abOoyx/Y4xzAryAYz1JzXhpmoSxMFcnG+47fGpjJcXgtj4VcSiCRIVuiVZvdAbIOew+P5/OrP8P62lzbASzBiMYYbc49az+4O4iS1vYWaVowSPfHQ+v69RVjuEeMWFxDZXjqAVBSZG92Rc/xA9/n3Gx3FJ2razp0tTWGWTWd/tgMQPXPMO23wrqllYzrJIdygO3Qbb4+FNXR9VVYYkdQTv7zNvj9Yp2WsyXduEZVZOR+Viu4IBbY/rrQqal0W63DliHrjq1gwIOOUjfoc1SHxIhuYOI7mz5toZZM52CqDnv65FXn4ga2/Z2VBOV2qmXjki2Wv6gqLyyXDoGHUfw5Y5+QFHQ3kC77ZWm/JmmL5Y4Jy2e5JJpOjj52Lnt39KVL9cEgLuzEjl6VyxBVVXkGQcnb0p45zPCO3UTNke7KhIA7EUrcOWMkmqy2wjIYKSC23bNfnTII5jl9xCJDyk9DyZH0yKcmi2LQ6naz8gbzVHOS2DjmA+7B61RTH34aG4t+P47Llzl9tsHCjYn/yq4+jv5ml2k+QyNErYOc1UTguzkh8XpF3/dw7HO27Acw+oq2WigW8lvCcNEDzPD0D4PTPYdaVv7HNP0PuzdQ0oi5MjBfJxjbIrydDIr4kKsseCmCTsd+vwzvRRQpLGDSb5IA44uWttRjTmXCrNb84H8IYDBH3j7qqdxm5XiK7VAQomdgD6ZOKKKuh5Mr1hDWt3k81m7nbb7q6Qsl3qKxqcLFj3j6DbFFFMoVE3WCDdmBcFE90FfXvj8vpX2xhZ2AZWO/bvRRVlodFhBPZXaFXLwkhinXI27fWpx4GyrQ2U6HLkmKVj/yzucD/AEt6fKiil7+hqjsn3gDWjNGLNyFmglEckcnYHoR8PjU1wXKmGa5WQeRylY4SMkMRgDHbAJOe/wBTRRS8OBqXKWRua1LyQLFzIDyfzdKp14zRte8aak4XKI3ISNwBygbD9dqKK0p+oC/7ZAerwRRSJGAQQp93HQ79vWk65gK28GB1Rf1+FFFPHNFbhPTTqd7qUeygW5ZS3TmByB+dOryoE8P4L73mnWUo2Njy7/hkCiiqfZZKPANvHd8fNe86K0kMaAlcgE8p+hOKsVYRSRalncvGiAYO+/6/Giik7fqGtP8ASf/Z",role:"Business Executive",department:"Business Development Dept.",employeeId:"04",initials:"SZ"},
 {name:"Md Enayet Hossain",role:"Engineer",department:"Architecture Dept.",employeeId:"09",initials:"ME"},
 {name:"Ferdous Rahman",photoUrl:"data:image/jpeg;base64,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",role:"Engineer",department:"IT Dept.",employeeId:"065",initials:"FR"}
];
const defaultClients=[{name:"VetGreen Integrated Livestock & Bioenergy Farm",category:"Integrated Livestock & Bioenergy Farm",description:"",address:"Shahjadpur, Sirajganj, Bangladesh",website:"",imageUrl:"https://www.agaminews.com/media/imgAll/2022January/12-20220620143431.jpg"}];
let employeeData=defaultEmployees,clientData=defaultClients;
// ===== v23.5: Services (editable in Central Control, synced from the Google Sheet) =====
const defaultServices=[{"icon": "✉", "name": "Complete SMS Solutions", "description": "Masking and non-masking SMS, bulk campaigns, SMS marketing, OTPs, transactional messages, customer notifications and service alerts—subject to sender approval, operator availability and applicable regulations."}, {"icon": "▣", "name": "Payment Gateway Integration", "description": "Payment gateway connectivity and integration support for digital transactions."}, {"icon": "⌘", "name": "Website & Web Application Development", "description": "Responsive business websites, landing pages and custom web-based systems designed around practical business workflows."}, {"icon": "⚙", "name": "Custom Software Solutions", "description": "Purpose-built business software, POS and inventory management solutions."}, {"icon": "◎", "name": "CRM & ERP Solutions", "description": "Customer, operations and resource management tools for growing teams."}, {"icon": "⇄", "name": "API Integration", "description": "System connectivity, API integration and workflow automation support."}, {"icon": "🌐", "name": "Domain & Web Hosting", "description": "Domain registration guidance, hosting setup and website deployment support."}, {"icon": "✎", "name": "Graphics & Product Design", "description": "Brand visuals, promotional creatives and product-focused design assets."}, {"icon": "▶", "name": "Animation & Motion Graphics", "description": "2D animation, explainer videos, motion graphics and cartoon animation."}, {"icon": "▧", "name": "Social Media Management", "description": "Page setup, post boosting, page growth support and content planning."}, {"icon": "✍", "name": "Content Writing", "description": "Business copy, promotional content and clear customer-facing communication."}, {"icon": "✧", "name": "AI-Ready Digital Workflows", "description": "Practical AI-assisted automation, data-informed processes and integration readiness."}, {"icon": "🛠", "name": "IT Consultancy & Support", "description": "Technology planning, troubleshooting guidance and requirement-focused IT consultancy."}];
let serviceData=(()=>{try{const c=JSON.parse(store.get("frz_services")||"null");return Array.isArray(c)&&c.length?c:defaultServices;}catch(e){return defaultServices;}})();
const iconSrc=x=>/^(data:image\/|https:\/\/)/.test(String(x.iconData||""))?x.iconData:"";
function renderServices(items){const l=(items&&items.length)?items:defaultServices;
 $("service-list").innerHTML=l.map(x=>`<article>${iconSrc(x)?`<i class="svc-img"><img src="${safe(iconSrc(x))}" alt="" loading="lazy" onerror="this.parentNode.textContent='✦'"></i>`:`<i>${safe(x.icon||"✦")}</i>`}<h3>${safe(x.name)}</h3><p>${safe(x.description)}</p></article>`).join("");}
renderServices(serviceData);

// Public FAQ defaults are taken from the authored FAQ markup so an empty sheet never blanks the page.
const defaultFaqItems=(()=>{const g=document.getElementById("faq-grid");return g?[...g.querySelectorAll("details")].map(d=>({question:d.querySelector("summary")?.textContent.trim()||"",answer:d.querySelector("p")?.textContent.trim()||""})).filter(x=>x.question&&x.answer):[];})();
let publicContentCache={faqItems:defaultFaqItems,privacyText:""};
function faqAnswerHtml(value){const text=String(value||""),re=/(https?:\/\/[^\s]+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/ig;let out="",last=0,m;while((m=re.exec(text))){out+=safe(text.slice(last,m.index));const raw=m[0],url=raw.replace(/[.,;]+$/g,"");const href=url.includes("@")?"mailto:"+url:url;if(/^https:\/\//i.test(url)||url.includes("@"))out+=`<a href="${safe(href)}"${url.includes("@")?"":" target=\"_blank\" rel=\"noopener\""}>${safe(url)}</a>`;else out+=safe(url);out+=safe(raw.slice(url.length));last=re.lastIndex;}return out+safe(text.slice(last));}
function renderFaq(items){const g=$("faq-grid"),list=Array.isArray(items)?items:defaultFaqItems;g.innerHTML=list.map(x=>`<details><summary>${safe(x.question||"")}</summary><p>${faqAnswerHtml(x.answer||"")}</p></details>`).join("");g.querySelectorAll("details").forEach(d=>d.addEventListener("click",()=>{d.classList.remove("faq-clicked");void d.offsetWidth;d.classList.add("faq-clicked");setTimeout(()=>d.classList.remove("faq-clicked"),420);}));}
function applyPublicContent(c){if(!c)return;publicContentCache={faqItems:Array.isArray(c.faqItems)?c.faqItems:defaultFaqItems,privacyText:String(c.privacyText||""),updatedAt:String(c.updatedAt||"")};if(c.faqConfigured===true||Array.isArray(c.faqItems)&&c.faqItems.length)renderFaq(c.faqItems||[]);}
renderFaq(defaultFaqItems);

function setServices(list){if(Array.isArray(list)&&list.length){serviceData=list;try{store.set("frz_services",JSON.stringify(list));}catch(e){}}else{serviceData=defaultServices;store.del("frz_services");}renderServices(serviceData);}

function renderEmployees(items){
 const groups=[{title:"Management Team",match:x=>/ceo|chief executive|director|manager/i.test(String(x.role||""))},{title:"Technical Team",match:x=>/engineer|technical|developer|it dept|software/i.test(String(x.role||"")+" "+String(x.department||""))},{title:"Business Development Team",match:x=>/business/i.test(String(x.role||"")+" "+String(x.department||""))}];
 const used=new Set();const card=x=>`<article class="person ${/ceo|chief executive/i.test(String(x.role||""))?"ceo":""}"><small>EMPLOYEE ID / ${safe(x.employeeId||"—")}</small>${x.photoUrl?`<img class="employee-photo" src="${safe(x.photoUrl)}" alt="${safe(x.name)}" loading="lazy" onerror="this.style.display='none'">`:`<div class="initial">${safe(x.initials||((x.name||"FRZ").split(/\s+/).map(z=>z[0]).join("").slice(0,2).toUpperCase()))}</div>`}<h3>${safe(x.name)}</h3><b>${safe(x.role)}</b><p>${safe(x.department)}</p></article>`;
 const html=groups.map(g=>{const arr=(items||[]).filter(x=>!used.has(x)&&g.match(x));arr.forEach(x=>used.add(x));return arr.length?`<div class="people-group"><h3>${g.title}</h3><div class="people-grid">${arr.map(card).join("")}</div></div>`:"";}).join("");
 const other=(items||[]).filter(x=>!used.has(x));$("people-list").innerHTML=html+(other.length?`<div class="people-group"><h3>Our Team</h3><div class="people-grid">${other.map(card).join("")}</div></div>`:"")||"<p>No employee profiles published.</p>";
}
function renderClients(items){$("client-list").innerHTML=(items||[]).map((x,i)=>`<article class="client-card">${x.imageUrl?`<img src="${safe(x.imageUrl)}" alt="Livestock farm" loading="lazy" onerror="this.style.display='none'">`:`<div class="client-mark">${safe((x.name||"FRZ").slice(0,2).toUpperCase())}</div>`}<div><small>CLIENT ${String(i+1).padStart(3,"0")}</small><h3>${jobUrl(x.website)?`<a class="client-link" href="${safe(jobUrl(x.website))}" target="_blank" rel="noopener">${safe(x.name)} <span aria-hidden="true">↗</span></a>`:safe(x.name)}</h3>${x.address?`<p class="client-address">${safe(x.address)}</p>`:""}${x.description?`<p>${safe(x.description)}</p>`:""}${jobUrl(x.website)?`<a class="client-visit" href="${safe(jobUrl(x.website))}" target="_blank" rel="noopener">🔗 Visit client website ↗</a>`:""}</div></article>`).join("")||"<p>No client profiles published.</p>";}
function editorRow(kind,item={}){
 let d=document.createElement("div");d.className="slot directory-row";
 const imageField=kind==="employee"?"photoUrl":"imageUrl";
 const imageValue=item[imageField]||"";
 d.innerHTML=`<div class="slotgrid">
 <label>Name<input data-f="name" value="${safe(item.name)}"></label>
 <label>${kind==="employee"?"Employee ID":"Client category / ID"}<input data-f="${kind==="employee"?"employeeId":"category"}" value="${safe(item[kind==="employee"?"employeeId":"category"])}"></label>
 <label>${kind==="employee"?"Designation":"Description"}<input data-f="${kind==="employee"?"role":"description"}" value="${safe(item[kind==="employee"?"role":"description"])}"></label>
 <label>${kind==="employee"?"Department":"Client website link (http:// or https:// — visitors click it to open the client site)"}<input data-f="${kind==="employee"?"department":"website"}" ${kind==="employee"?"":`type="text" inputmode="url" placeholder="https://client-website.com"`} value="${safe(item[kind==="employee"?"department":"website"])}"></label>
 ${kind==="employee"?`<label>Profile initials<input data-f="initials" maxlength="4" value="${safe(item.initials||"")}"></label>`:`<label>Client address<input data-f="address" value="${safe(item.address)}"></label>`}
 <label>Photo / Logo URL<input data-f="${imageField}" value="${safe(imageValue)}" placeholder="Uploaded image URL will appear here"></label>
 <label>Upload photo from computer<input type="file" accept="image/*" data-directory-image="${imageField}"></label>
 <div class="image-preview-wrap"><img class="admin-image-preview ${imageValue?"show":""}" data-directory-preview="${imageField}" alt="Image preview" ${imageValue?`src="${safe(imageValue)}"`:""}></div>
 </div><button type="button" class="remove-row">Remove</button>`;
 d.querySelector(".remove-row").onclick=()=>d.remove();return d;
}
async function uploadDirectoryImage(file,input){
 if(!file)return;
 if(!file.type.startsWith("image/"))throw Error("Please choose an image file.");
 if(file.size>5000000)throw Error("Image must be 5 MB or smaller.");
 const reader=new FileReader();
 const data=await new Promise((resolve,reject)=>{reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error("Could not read selected image."));reader.readAsDataURL(file);});
 const row=input.closest(".directory-row"),field=input.dataset.directoryImage;
 const urlField=row.querySelector(`[data-f="${field}"]`),preview=row.querySelector(`[data-directory-preview="${field}"]`);
 const button=input;button.disabled=true;
 try{
  const r=await admin("uploadImage",{fileName:file.name,mimeType:file.type,base64:String(data).split(",")[1]});
  urlField.value=r.url;preview.src=r.url;preview.classList.add("show");
  let status=row.querySelector(".directory-upload-status");
  if(!status){status=document.createElement("small");status.className="directory-upload-status";row.querySelector(".slotgrid").appendChild(status);}
  status.textContent="Image uploaded successfully.";
 }finally{button.disabled=false;}
}
["employee-editors","client-editors"].forEach(id=>$(id).addEventListener("change",async e=>{
 const input=e.target.closest("input[data-directory-image]");if(!input)return;
 try{await uploadDirectoryImage(input.files[0],input);}catch(err){alert(err.message);}
}));
function fillDirectoryEditors(){ $("employee-editors").innerHTML="";employeeData.forEach(x=>$("employee-editors").appendChild(editorRow("employee",x)));$("client-editors").innerHTML="";clientData.forEach(x=>$("client-editors").appendChild(editorRow("client",x))); }
async function loadDirectories(){try{const r=await api("publicDirectory");employeeData=withDefaultTeam(r.employees);if(r.profile){applyContact(r.profile);renderCEO(r.profile);}if(r.publicContent)applyPublicContent(r.publicContent);setServices(r.services);clientData=(r.clients&&r.clients.length)?r.clients:defaultClients;if(r.profile){document.querySelectorAll("[data-company-name]").forEach(x=>x.textContent=r.profile.companyName||"FRZ IT Solutions");document.querySelectorAll("[data-company-location]").forEach(x=>x.textContent=r.profile.companyLocation||"");}}catch(e){employeeData=defaultEmployees;clientData=defaultClients;}renderEmployees(employeeData);renderClients(clientData);}
loadDirectories();
// Refresh centrally published FAQ data for already-open browser tabs.
async function refreshPublicFaq(){try{const r=await api("publicContent");if(r.publicContent&&r.publicContent.updatedAt!==publicContentCache.updatedAt){applyPublicContent(r.publicContent);publicContentCache.updatedAt=r.publicContent.updatedAt||"";}}catch(e){}}
setInterval(refreshPublicFaq,60000);



/* ================= Central Control (admin) ================= */
function msg(id,s,err=false){const el=$(id);
 el.innerHTML=String(s==null?"":s).split("\n").map(l=>{let c="";
  if(/OFFLINE|^\s*(✕|○)|failed|not reachable|NOT |does NOT|error/i.test(l))c="c-bad";
  else if(/^\s*◔/.test(l))c="c-wait";
   else if(/^\s*(✓|●)|ONLINE|MATCHES|saved|synced/i.test(l))c="c-ok";
  else if(err)c="c-bad";
  return `<span class="ln ${c}">${safe(l)}</span>`;}).join("");
 el.classList.toggle("err",!!err);}
async function admin(action,data={}){try{return await api(action,{token,...data});}catch(e){if(/session expired/i.test(e.message))forceLogout("Session expired. Please sign in again.");throw e;}}
const initials=n=>String(n||"F").trim().split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase()||"F";
function setAvatar(el,name,url){el.innerHTML=url?`<img src="${safe(url)}" alt="" onerror="this.remove()">`:"";if(!url)el.textContent="";}
function setStatus(id,state,text){const b=$(id);b.classList.remove("online","offline");if(state)b.classList.add(state);const t=b.querySelector("b");if(t)t.textContent=text;}

// Open / close panel
function panelMode(){$("panel").classList.toggle("login-only",!token);}
$("central").onclick=e=>{e.preventDefault();panelMode();$("panel").classList.add("open");setTimeout(()=>{if(!token)$("password").focus();},60);};
// × closes the panel instantly (the password is asked again when Central Control is reopened). Use "Sign out" to end the session.
function closePanel(){$("panel").classList.remove("open");try{$("nav").classList.remove("open");}catch(e){}}
["click","touchend"].forEach(ev=>document.addEventListener(ev,e=>{if(e.target.closest&&e.target.closest("#close")){e.preventDefault();e.stopPropagation();closePanel();}},true));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("panel").classList.contains("open"))closePanel();});
$("panel").onclick=e=>{if(e.target===$("panel"))$("panel").classList.remove("open");};

// Tabs
function showTab(name){document.querySelectorAll("#dash .pane").forEach(p=>p.classList.toggle("hide",p.id!==name));document.querySelectorAll("#dash .tabs button").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));if(name==="visitor-history")loadVisitorHistory();if(name==="content-admin"){admin("getPublicContent").then(r=>fillContentEditors(r.publicContent||{})).catch(e=>msg("content-result",e.message,true));}if(name==="sync"){fillUrlFields();renderSyncState();initCodeEditor();}}
document.querySelectorAll("#dash .tabs button").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));

// Ping tests (live, coloured: green = OK, amber = pending / old code, red = failed)
async function pingOne(url){const t0=performance.now();const r=await apiAt(url,"ping",{token});return {...r,ms:Math.round(performance.now()-t0)};}
const verNum=r=>{const m=String(r&&r.apiVersion||"").match(/v(\d+)/i);return m?+m[1]:0;};
function oldBackend(r){return !!(r&&(!r.apiVersion||verNum(r)<NEED_NUM||(Array.isArray(r.actions)&&["getIdCards","saveIdCards","saveSitePages","savePublicContent"].some(x=>!r.actions.includes(x)))));}
function tooOldBackend(r){return !!(r&&verNum(r)<18);}
const HTTP_TXT={200:"OK",201:"Created",204:"No Content",301:"Moved",302:"Found",400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",429:"Too Many Requests",500:"Server Error",502:"Bad Gateway",503:"Service Unavailable"};
const httpLine=c=>c?"HTTP "+c+" "+(HTTP_TXT[c]||""):"HTTP — no response (network / CORS / wrong URL)";
async function pingUrl(url){
 if(!url)return {ok:false,state:"bad",text:"not configured"};
 try{const r=await pingOne(url),old=oldBackend(r);
  const text=["ONLINE",r.ms+" ms",httpLine(r._httpStatus||200).trim(),r.apiVersion||"?",r.mailFrom?"server account "+r.mailFrom:"",r.adminInitialized?"admin ready":"admin setup needed",r.sheetConnected?"sheet connected ("+(r.sheetName||"OK")+")":"sheet unlinked"].filter(Boolean).join(" · ")+(old?" · ⚠ runs "+(r.apiVersion||"old code")+" — paste Code.gs "+NEED_API+" and deploy a New version":"");
  return {ok:true,r,old,state:(old||!r.sheetConnected)?"wait":"ok",text};}
 catch(e){return {ok:false,state:"bad",text:"OFFLINE · "+httpLine(e.http).trim()+" · "+e.message};}
}
async function pingAll(){const [c,m,b]=await Promise.all([pingUrl(CENTRAL_URL),pingUrl(API_URL),pingUrl(BACKUP_API_URL)]);return {central:c,primary:m,backup:b};}
const ICON={ok:"✓",wait:"⚠",bad:"✕"};
const pingText=res=>[["Central",res.central],["Main",res.primary],["Backup",res.backup]].map(x=>ICON[x[1].state]+" "+x[0]+": "+x[1].text).join("\n");
// Friendly text for old server code (no raw "Unknown action" shown).
function friendly(e){const m=String(e&&e.message||e);if(/admin not set up|admin password is not set/i.test(m))return "Admin password is not set yet. Tap “Forgot password?” below, send the recovery code to your email, then choose your password (first-time setup).";
 if(/unknown action/i.test(m)){const a=(m.match(/unknown action:?\s*([A-Za-z_]+)/i)||[])[1];return "This Apps Script deployment is OLD"+(a?" — it does not know the action “"+a+"”":"")+". Copy the latest Code.gs ("+NEED_API+") into that Apps Script project, Save, then Deploy → Manage deployments → ✏ Edit → Version: New version → Deploy.";}
 return m;}
async function loginPing(which){
 const url=which==="Backup"?BACKUP_API_URL:which==="Central"?CENTRAL_URL:API_URL;
 setStatus("login-api-status","",which+": testing…");
 const res=await pingUrl(url);
 setStatus("login-api-status",res.ok?"online":"offline",which+": "+(res.ok?"ONLINE":"OFFLINE"));
 msg("login-msg",ICON[res.state]+" "+which+" URL — "+res.text,!res.ok);
}
$("login-ping").onclick=()=>loginPing("Main");
$("login-ping-backup").onclick=()=>loginPing("Backup");
$("login-ping-central").onclick=()=>loginPing("Central");
let lastPing={};
const LBL={central:"Central (Sheet) URL",primary:"Main URL",backup:"Backup URL"},BUSY={busy:true,ok:false,state:"wait",text:"checking…"};
function pill(id,label,state,text){const el=$(id);el.textContent=(state==="ok"?"● ":state==="wait"?"◔ ":"○ ")+label+": "+text;el.className=state;}
function sheetState(){
 const v=Object.values(lastPing);
 if(!v.length||v.some(p=>p.busy))return {s:"wait",t:"checking…"};
 const up=["central","primary","backup"].filter(k=>lastPing[k]&&lastPing[k].ok);
 if(!up.length)return {s:"bad",t:"unknown — all servers offline"};
 const c=up.find(k=>lastPing[k].r.sheetConnected);
 return c?{s:"ok",t:"connected ("+(lastPing[c].r.sheetName||"OK")+")"}:{s:"bad",t:"not connected"};
}
function mailStatus(){const ks=[["central","Central"],["primary","Main"],["backup","Backup"]],seen={};
 const parts=ks.map(([k,l])=>{const p=lastPing[k];if(!p||p.busy)return {t:l+" ◔ checking",s:l+" ◔",bad:0};if(!p.ok)return {t:l+" ✕ offline",s:l+" ✕",bad:2};
  if(!p.r.mailFrom&&p.r.mailQuota==null)return {t:l+" ⚠ old Code.gs (deploy v37)",s:l+" ⚠",bad:1};
  return {t:l+" ✓ "+(p.r.mailFrom||"ready")+(p.r.mailQuota!=null?" · "+p.r.mailQuota+" mails left today":""),s:l+" ✓",bad:0};});
 const w=Math.max(...parts.map(x=>x.bad));return {t:parts.map(x=>x.t).join("  |  "),short:parts.map(x=>x.s).join(" "),c:w===2?"bad":w===1?"wait":"ok"};}
function renderPings(){
 const ids={central:"st-central",primary:"st-primary",backup:"st-backup"},keys=["central","primary","backup"];
 keys.forEach(k=>{const p=lastPing[k];
  if(!p){pill(ids[k],LBL[k],"wait","checking…");return;}
  pill(ids[k],LBL[k],p.state,p.busy?"checking…":p.ok?(p.old?"online · old Code.gs":"online"):"offline");
  const l=$("live-"+k);l.className="live-line "+p.state;l.textContent=ICON[p.state]+" "+(k==="central"?"Central":k==="primary"?"Main":"Backup")+": "+p.text;});
 const sh=sheetState();pill("st-sheet","Google Sheet",sh.s,sh.t);const ms=mailStatus();pill("st-mail","Email",ms.c,ms.short);
 $("ping-result").innerHTML=keys.filter(k=>lastPing[k]).map(k=>`<div class="live-line ${lastPing[k].state}">${ICON[lastPing[k].state]} ${LBL[k]} — ${safe(lastPing[k].text)}</div>`).join("")+`<div class="live-line ${sh.s}">${ICON[sh.s]} Google Sheet — ${safe(sh.t)}</div>${keys.some(k=>lastPing[k])?`<small class="live-stamp"><i class="live-dot"></i>LIVE · updated ${bdtTime(Date.now())}</small>`:""}`;
}
function showPing(k,res){lastPing[k]=res;renderPings();}
function setAll(res){lastPing={central:res.central,primary:res.primary,backup:res.backup};renderPings();updateTopStatus(res.central.ok||res.primary.ok||res.backup.ok);}
$("sync-ping").onclick=async()=>{lastPing={central:BUSY,primary:BUSY,backup:BUSY};renderPings();setAll(await pingAll());};
$("sync-ping-central").onclick=async()=>{showPing("central",BUSY);showPing("central",await pingUrl(CENTRAL_URL));};
$("sync-ping-main").onclick=async()=>{showPing("primary",BUSY);showPing("primary",await pingUrl(API_URL));};
$("sync-ping-backup").onclick=async()=>{showPing("backup",BUSY);showPing("backup",await pingUrl(BACKUP_API_URL));};
$("sync-failover").onclick=async()=>{msg("url-msg","Testing failover…");try{const r=await api("ping");msg("url-msg",`✓ Failover works. Answered by: ${r._via} URL (${r.apiVersion}). Order: Central → Main → Backup.`);}catch(e){msg("url-msg","Both servers failed: "+e.message,true);}};
function updateTopStatus(ok){setStatus("api-status-top",ok?"online":"offline",ok?"API STATUS: CONNECTED":"API STATUS: OFFLINE");}

// URL settings: editable here, saved in this browser AND pushed to the central sheet so every device uses them
function fillUrlFields(){$("url-primary").value=API_URL;$("url-backup").value=BACKUP_API_URL;}
async function pushUrls(){if(!token)return "Saved in this browser. Sign in to sync it to every device.";try{await admin("setUrls",{main:API_URL,backup:BACKUP_API_URL});return "Saved and synced to every device.";}catch(e){return "Saved in this browser only: "+friendly(e);}}
$("url-save").onclick=async()=>{const p=$("url-primary").value.trim(),b=$("url-backup").value.trim();
 if(!validApiUrl(p))return msg("url-msg","Main URL must be a valid …/exec Apps Script URL.",true);
 if(b&&!validApiUrl(b))return msg("url-msg","Backup URL must be a valid …/exec Apps Script URL.",true);
 API_URL=p;BACKUP_API_URL=b;store.set("frz_apps_script_api_url",p);b?store.set("frz_apps_script_backup_url",b):store.del("frz_apps_script_backup_url");
 msg("url-msg","Testing the URLs…");showPing("primary",BUSY);showPing("backup",BUSY);
 const [m,bk]=await Promise.all([pingUrl(API_URL),pingUrl(BACKUP_API_URL)]);showPing("primary",m);showPing("backup",bk);
 msg("url-msg","✓ "+await pushUrls());};
$("url-reset").onclick=async()=>{API_URL=DEFAULT_PRIMARY_API;BACKUP_API_URL=DEFAULT_BACKUP_API;store.set("frz_apps_script_api_url",API_URL);store.set("frz_apps_script_backup_url",BACKUP_API_URL);fillUrlFields();msg("url-msg","Default URLs restored. "+await pushUrls());autoStatus();};

// Login / logout
$("sign-in").onclick=async()=>{
 const u=$("username").value.trim(),pw=$("password").value;
 if(!pw)return msg("login-msg","Enter the Administrator password.",true);
 const btn=$("sign-in");btn.disabled=true;btn.textContent="Signing in…";msg("login-msg","");
 try{const r=await api("login",{username:u,password:pw});token=r.token;try{sessionStorage.setItem("frz_token",token);}catch(e){}$("password").value="";await enterDashboard(r._via);}
 catch(e){token="";msg("login-msg",friendly(e)||"Sign in failed.",true);if(/not set yet/i.test(e.message)){const d=document.querySelector(".forgot-details");if(d)d.open=true;}}
 finally{btn.disabled=false;btn.textContent="Sign in";}
};
$("password").addEventListener("keydown",e=>{if(e.key==="Enter")$("sign-in").click();});
async function enterDashboard(via){
 $("login").classList.add("hide");$("head-user").classList.remove("hide");panelMode();
 $("dash").classList.add("loading");$("dash").classList.remove("hide"); // fields stay invisible until the sheet data is in
 showTab("profile");updateTopStatus(true);
 if(via)setStatus("api-status-top","online","API STATUS: CONNECTED ("+via+")");
 try{await loadAdmin();}finally{$("dash").classList.remove("loading");}
 renderSyncState();flushQueue();
}
function forceLogout(text){
 token="";try{sessionStorage.removeItem("frz_token");}catch(e){}
 $("dash").classList.add("hide");$("head-user").classList.add("hide");$("login").classList.remove("hide");panelMode();
 ["password","old-pass","new-pass","confirm-pass"].forEach(id=>$(id).value="");
 msg("login-msg",text||"Signed out.");try{pwLock();lockUrls();}catch(e){}renderSyncState();$("panel").classList.remove("open");if(/expired|ended|changed/i.test(text||""))setTimeout(()=>openGate(text),80);
}
$("logout").onclick=()=>{const t=token;forceLogout("Signed out successfully.");if(t)api("logoutAll",{token:t}).catch(()=>api("logout",{token:t}).catch(()=>{}));};


// FAQ + Privacy central editor. Values are stored in the Public_Content Google Sheet tab.
function faqEditorRow(item={}){const d=document.createElement("div");d.className="slot faq-editor-row";d.innerHTML=`<label>Question<input data-faq="question" maxlength="180" value="${safe(item.question||"")}" placeholder="Question"></label><label>Answer<textarea data-faq="answer" rows="3" maxlength="1800" placeholder="Answer">${safe(item.answer||"")}</textarea></label><button class="btn ghost faq-remove" type="button">Remove</button>`;d.querySelector(".faq-remove").onclick=()=>d.remove();return d;}
function readFaqEditors(){return [...$("faq-editors").querySelectorAll(".faq-editor-row")].map(d=>({question:d.querySelector('[data-faq="question"]').value.trim(),answer:d.querySelector('[data-faq="answer"]').value.trim()})).filter(x=>x.question&&x.answer);}
async function hydrateBundledPrivacy(){if($("privacy-editor").value.trim())return;try{const r=await fetch("privacy.html",{cache:"no-store"});if(!r.ok)return;const doc=new DOMParser().parseFromString(await r.text(),"text/html"),main=doc.querySelector("main.privacy-page");if(!main)return;const lines=[];[...main.children].forEach(el=>{if(el.matches("label,.updated,a.btn"))return;if(el.tagName==="H2")lines.push(el.textContent.trim());else if(el.tagName==="P")lines.push(el.textContent.trim());});$("privacy-editor").value=lines.join("\n\n");}catch(e){console.warn("Could not load bundled Privacy Notice",e);}}
function fillContentEditors(c={}){const list=c.faqConfigured===true&&Array.isArray(c.faqItems)?c.faqItems:(Array.isArray(c.faqItems)&&c.faqItems.length?c.faqItems:defaultFaqItems);$("faq-editors").innerHTML="";list.forEach(x=>$ ("faq-editors").appendChild(faqEditorRow(x)));$("privacy-editor").value=String(c.privacyText||"");publicContentCache={faqItems:list,privacyText:String(c.privacyText||"")};$("content-live").className="live-line "+(c.updatedAt?"ok":"wait");$("content-live").textContent=c.updatedAt?"✓ FAQ & Privacy content loaded from the central sheet · "+bdt(c.updatedAt):"◔ No central content draft yet · current website FAQ defaults are loaded.";}
contentStatus("faq-sync-live","connecting","FAQ sync: connecting…");
contentStatus("privacy-sync-live","connecting","Privacy Notice sync: connecting…");
setTimeout(checkContentDeploymentStatus,1200);
$("faq-add").onclick=()=>$("faq-editors").appendChild(faqEditorRow());
$("faq-reset").onclick=()=>{fillContentEditors({faqItems:defaultFaqItems,privacyText:$("privacy-editor").value});msg("content-result","Website FAQ defaults restored in the editor. Click Save & publish to apply.");};
function contentStatus(id,state,label){
 const el=$(id);if(!el)return;
 const cls=state==="connected"?"ok":state==="failed"?"bad":"wait";
 const symbol=state==="connected"?"✓":state==="failed"?"✕":state==="connecting"?"◔":"⚠";
 el.className="live-line "+cls;el.textContent=symbol+" "+label;
}
async function checkContentDeploymentStatus(){
 contentStatus("content-deploy-live","connecting","Apps Script deployment: connecting…");
 try{
  const res=await pingAll();
  const all=[res.central,res.primary,res.backup];
  const healthy=all.filter(x=>x&&x.ok&&x.r&&x.r.sheetConnected&&!x.old);
  const reachable=all.filter(x=>x&&x.ok);
  if(healthy.length){
   const names=all.map((x,i)=>x&&x.ok&&x.r&&x.r.sheetConnected&&!x.old?["Central","Main","Backup"][i]:null).filter(Boolean);
   contentStatus("content-deploy-live","connected","Apps Script deployment: CONNECTED · "+names.join(" + ")+" · Google Sheet reachable");
  }else if(reachable.length){
   contentStatus("content-deploy-live","pending","Apps Script reachable, but Sheet / deployed version needs attention");
  }else{
   contentStatus("content-deploy-live","failed","Apps Script deployment: FAILED · no API endpoint responded");
  }
 }catch(e){contentStatus("content-deploy-live","failed","Apps Script deployment: FAILED · "+e.message);}
}
$("content-deploy-test").onclick=checkContentDeploymentStatus;
$("content-load").onclick=async()=>{contentStatus("content-live","connecting","FAQ & Privacy: connecting to Central…");try{const r=await admin("getPublicContent");const c=r.publicContent||{};fillContentEditors(c);if(!c.privacyText)await hydrateBundledPrivacy();const state=c.updatedAt?"connected":"pending";contentStatus("content-live",state,c.updatedAt?"FAQ & Privacy loaded from Central · "+bdt(c.updatedAt):"No central content saved yet · website defaults loaded");contentStatus("faq-sync-live",state,"FAQ sync: "+(c.updatedAt?"CONNECTED":"PENDING"));contentStatus("privacy-sync-live",state,"Privacy Notice sync: "+(c.updatedAt?"CONNECTED":"PENDING"));msg("content-result","✓ Loaded FAQ & Privacy from the central Google Sheet.");}catch(e){contentStatus("content-live","failed","FAQ & Privacy: FAILED · central read error");contentStatus("faq-sync-live","failed","FAQ sync: FAILED");contentStatus("privacy-sync-live","failed","Privacy Notice sync: FAILED");msg("content-result",e.message,true);}};
$("content-save").onclick=async()=>{const payload={faqItems:readFaqEditors(),privacyText:$("privacy-editor").value};contentStatus("content-live","connecting","FAQ & Privacy: CONNECTING · saving to central sheet…");contentStatus("faq-sync-live","connecting","FAQ sync: CONNECTING");contentStatus("privacy-sync-live","connecting","Privacy Notice sync: CONNECTING");try{const r=await admin("savePublicContent",{publicContent:payload});const verify=await admin("getPublicContent");const saved=verify.publicContent||{};const verified=!!(saved.updatedAt&&saved.updatedAt===r.updatedAt&&Array.isArray(saved.faqItems)&&saved.faqItems.length===payload.faqItems.length&&String(saved.privacyText||"")===payload.privacyText);if(!verified)throw Error("Save returned, but central read-back did not match. Status is pending; please reload and retry.");applyPublicContent(saved);fillContentEditors(saved);contentStatus("content-live","connected","FAQ & Privacy: CONNECTED · central save + read-back verified · "+bdt(saved.updatedAt));contentStatus("faq-sync-live","connected","FAQ sync: CONNECTED · "+saved.faqItems.length+" item(s)");contentStatus("privacy-sync-live","connected","Privacy Notice sync: CONNECTED · "+String(saved.privacyText||"").length+" characters");msg("content-result",`✓ Central save and read-back verified. Published ${saved.faqItems.length} FAQ item(s) and ${String(saved.privacyText||"").length} Privacy Notice characters. Other browsers/devices fetch the latest published version on refresh (open tabs poll about every 60 seconds).`);checkContentDeploymentStatus();}catch(e){contentStatus("content-live","failed","FAQ & Privacy sync: FAILED");contentStatus("faq-sync-live","failed","FAQ sync: FAILED");contentStatus("privacy-sync-live","failed","Privacy Notice sync: FAILED");msg("content-result",e.message,true);}};
$("content-test").onclick=async()=>{contentStatus("content-live","connecting","Public_Content table: CONNECTING · write/read test…");try{const r=await admin("testPublicContent");if(r.ok){contentStatus("content-live","connected","Public_Content table: CONNECTED · write/read verified");contentStatus("faq-sync-live","connected","FAQ sync: CONNECTED · central table reachable");contentStatus("privacy-sync-live","connected","Privacy Notice sync: CONNECTED · central table reachable");msg("content-result",`✓ Public_Content table write/read passed · FAQ: ${r.faqCount} · Privacy characters: ${r.privacyCharacters}.`);checkContentDeploymentStatus();}else{contentStatus("content-live","failed","Public_Content table: FAILED");contentStatus("faq-sync-live","failed","FAQ sync: FAILED");contentStatus("privacy-sync-live","failed","Privacy Notice sync: FAILED");msg("content-result","✕ Test table mismatch: "+r.readBack,true);}}catch(e){contentStatus("content-live","failed","Public_Content table: FAILED");contentStatus("faq-sync-live","failed","FAQ sync: FAILED");contentStatus("privacy-sync-live","failed","Privacy Notice sync: FAILED");msg("content-result","✕ Public_Content test failed: "+e.message,true);}};

// Load everything from the Google Sheet
let adminData={};
async function loadAdmin(){
 try{
  const r=await admin("getAdminData");adminData=r;
  fillProfile(r.profile||{});
  const s=r.settings||{};$("s-company").value=s.companyName||"";$("s-location").value=s.companyLocation||"";$("s-phone").value=fixPhone(s.companyPhone);$("s-email").value=s.companyEmail||"";$("s-website").value=s.companyWebsite||"https://frz.itsolutions.cc.cd/";$("s-facebook").value=s.companyFacebook||"https://facebook.com/frzitsolutions/";$("s-map").value=s.companyMap||"";$("s-linkedin").value=s.companyLinkedin||"";$("s-copyright").value=s.copyrightText||"Copyright © 2021-2027 FRZ IT Solutions. All Rights Reserved.";$("s-license-no").value=s.licenseNo||"000185";$("s-license-authority").value=s.licenseAuthority||"As provided by the 8 No. Beltail Union Parishad";$("s-license-address").value=s.licenseAddress||s.companyLocation||"Shahjadpur-6770, Sirajganj, Rajshahi, Bangladesh";
  $("s-ceo-name").value=s.ceoName||"";$("s-ceo-title").value=s.ceoTitle||"A message from our leadership";$("s-ceo-bio").value=s.ceoBio||"";$("s-ceo-message").value=s.ceoMessage||"";$("s-company-future").value=s.companyFuture||"";$("s-ceo-published").checked=!!s.ceoPublished;updateCEOPreview();
  fillJobs(r.jobs||[]);fillMaint(r.maintenance);fillContentEditors(r.publicContent||{});if(!r.publicContent||!r.publicContent.privacyText)await hydrateBundledPrivacy();
  employeeData=withDefaultTeam(r.employees);clientData=r.clients||[];fillDirectoryEditors();if(r.services){setServices(r.services);}fillServiceEditors();
  const su=r.sheetUrl||SHEET_URL;$("sheet-open").href=su;$("track-open").href=su;$("sheet-link").value=su;markSynced();dashDirty=false;Object.keys(paneDirty).forEach(k=>paneDirty[k]=false);
  msg("sheet-result","Loaded from Google Sheet"+(r.sheetName?" “"+r.sheetName+"”":"")+" at "+new Date().toLocaleTimeString("en-BD",{timeZone:"Asia/Dhaka"})+".");
  return true;
 }catch(e){msg("p-msg","Could not load data: "+e.message,true);msg("sheet-result","Load failed: "+e.message,true);return false;}
}
function fillProfile(p){savedUser=p.username||"";if(p.email)store.set("frz_rec_mail",p.email);if(p.username)store.set("frz_admin_user",p.username);$("p-name").value=p.name||"";$("p-username").value=p.username||"";$("p-email").value=p.email||"";$("p-optional-email").value=p.optionalEmail||_d("t92YuwWah12ZARXauoncm5yc19GZyVmZ");$("p-phone").value=fixPhone(p.phone);$("p-photo").value=p.photoUrl||"";setAvatar($("p-avatar"),p.name,p.photoUrl);setAvatar($("head-avatar"),p.name,p.photoUrl);$("head-name").textContent=p.name||p.username||"Admin";}

// Profile
$("p-save").onclick=async()=>{try{msg("p-msg","Saving to Google Sheet…");const r=await syncedSave("saveProfile",{profile:{name:$("p-name").value,username:$("p-username").value,email:$("p-email").value,phone:$("p-phone").value,photoUrl:$("p-photo").value,optionalEmail:$("p-optional-email").value}});fillProfile(r.profile);msg("p-msg","Profile saved to Google Sheet ✓");}catch(e){msg("p-msg",e.message,true);}};
$("change-pass").onclick=async()=>{const o=$("old-pass").value,n=$("new-pass").value,c=$("confirm-pass").value;if(n.length<12)return msg("pass-msg","New password must be at least 12 characters.",true);if(n!==c)return msg("pass-msg","Passwords do not match.",true);try{await admin("changePassword",{currentPassword:o,newPassword:n});forceLogout("✓ Password changed on every URL, browser and device. Every browser is signed out; unlock with the new password.");}catch(e){msg("pass-msg",e.message,true);}};

// CEO / management message preview and public rendering
function updateCEOPreview(){const v=(id)=>$(id).value.trim();$("ceo-admin-preview").innerHTML=`<b>${safe(v("s-ceo-title")||"A message from our leadership")}</b><p>${safe(v("s-ceo-name"))}</p><p>${safe(v("s-ceo-bio"))}</p><blockquote>${safe(v("s-ceo-message"))}</blockquote><small>OUR FUTURE DIRECTION</small><p>${safe(v("s-company-future"))}</p>`;}
["s-ceo-name","s-ceo-title","s-ceo-bio","s-ceo-message","s-company-future","s-ceo-published"].forEach(id=>$(id).addEventListener("input",updateCEOPreview));
function renderCEO(p){const box=$("ceo-message");if(!p||!(p.ceoPublished===true||String(p.ceoPublished).toLowerCase()==="true")||!(p.ceoBio||p.ceoMessage||p.companyFuture)){box.classList.add("hide");return;}$("ceo-public-title").textContent=p.ceoTitle||"A message from our leadership";$("ceo-public-name").textContent=p.ceoName||"Management Team · FRZ IT Solutions";$("ceo-public-bio").textContent=p.ceoBio||"";$("ceo-public-message").textContent=p.ceoMessage||"";$("ceo-public-future").textContent=p.companyFuture||"";box.classList.remove("hide");}
// Company
// v36: save to every configured server one after another, then read each one back and compare with what the server itself reported it saved.
function endpointList(){return [...new Set([CENTRAL_URL,API_URL,BACKUP_API_URL].filter(Boolean))];}
async function publishEverywhere(saveAction,saveData,readAction,pickSaved,pickRead,fields){
 if(!token)throw Error("Administrator session expired. Sign in again before publishing.");
 const rows=endpointList().map(url=>({url,label:urlLabel(url)}));
 for(const r of rows){try{r.saved=await apiAt(r.url,saveAction,{...saveData,token});}catch(e){r.error=e.oldCode?"old Code.gs"+(e.missingAction?" (missing “"+e.missingAction+"”)":"")+" — paste "+NEED_API+" and deploy a New version on this server":"save failed — "+e.message;}}
 for(const r of rows){if(r.error)continue;try{r.read=pickRead(await apiAt(r.url,readAction));}catch(e){r.error="read-back failed — "+e.message;}}
 const ref=rows.find(r=>!r.error&&r.saved);const expected=ref?pickSaved(ref.saved):null;
 const same=(a,b)=>String(a==null?"":a).replace(/\r\n?/g,"\n").trim()===String(b==null?"":b).replace(/\r\n?/g,"\n").trim();
 rows.forEach(r=>{if(r.error||!expected)return;const bad=fields.filter(k=>!same((r.read||{})[k],expected[k]));if(bad.length){const old=bad.every(k=>(r.read||{})[k]===undefined);r.error=old?"old Code.gs — paste "+NEED_API+" and deploy a New version on this server":"read different data — this deployment is using a different Google Sheet or an old copy ("+bad.slice(0,4).join(", ")+(bad.length>4?"…":"")+")";}});
 const ok=rows.filter(r=>!r.error),bad=rows.filter(r=>r.error);
 const summary=rows.map(r=>r.label+(r.error?" ✕ "+r.error:" ✓")).join(" · ");
 const status=!bad.length?"ok":(rows[0]&&!rows[0].error)?"warn":"fail";
 return {rows,ok,bad,status,summary,expected};
}
$("save-company").onclick=async()=>{
 const settings={companyName:$("s-company").value,companyLocation:$("s-location").value,companyPhone:$("s-phone").value,companyEmail:$("s-email").value,companyWebsite:$("s-website").value,companyFacebook:$("s-facebook").value,companyMap:$("s-map").value,companyLinkedin:$("s-linkedin").value,copyrightText:$("s-copyright").value,licenseNo:$("s-license-no").value,licenseAuthority:$("s-license-authority").value,licenseAddress:$("s-license-address").value,ceoName:$("s-ceo-name").value,ceoTitle:$("s-ceo-title").value,ceoBio:$("s-ceo-bio").value,ceoMessage:$("s-ceo-message").value,companyFuture:$("s-company-future").value,ceoPublished:$("s-ceo-published").checked};
 const fields=["companyName","companyLocation","companyPhone","companyEmail","companyWebsite","companyFacebook","companyMap","companyLinkedin","copyrightText","licenseNo","licenseAuthority","licenseAddress","ceoName","ceoTitle","ceoBio","ceoMessage","companyFuture","ceoPublished"];
 const live=$("company-live");live.className="live-line wait";live.textContent="◔ Saving and verifying Central / Main / Backup one by one…";
 try{
   const res=await publishEverywhere("saveSettings",{settings},"publicDirectory",x=>x.settings||{},x=>x.profile||{},fields);
   if(res.status==="fail")throw Error(res.summary);
   const e=res.expected||{};$("s-company").value=e.companyName||"";$("s-location").value=e.companyLocation||"";$("s-phone").value=fixPhone(e.companyPhone);$("s-email").value=e.companyEmail||"";$("s-website").value=e.companyWebsite||"";$("s-facebook").value=e.companyFacebook||"";$("s-map").value=e.companyMap||"";$("s-linkedin").value=e.companyLinkedin||"";$("s-copyright").value=e.copyrightText||"Copyright © 2021-2027 FRZ IT Solutions. All Rights Reserved.";
   if(res.status==="ok"){live.className="live-line ok";live.textContent="✓ PUBLISHED · every server saved and read back correctly";msg("company-msg","✓ Company details published. "+res.summary+". Every browser, device and location reads the same Google Sheet.");}
   else{live.className="live-line wait";live.textContent="✓ PUBLISHED on "+res.ok.map(r=>r.label).join(" + ")+" · ⚠ check "+res.bad.map(r=>r.label).join(" + ");msg("company-msg","Published and verified on "+res.ok.map(r=>r.label).join(", ")+" — visitors already see it. But: "+res.summary,true);}
   await loadDirectories();
 }catch(e){live.className="live-line bad";live.textContent="✕ NOT PUBLISHED · "+e.message.slice(0,160);msg("company-msg","Publish failed: "+e.message,true);}
};

// Career
function fillJobs(jobs){$("editors").innerHTML="";for(let i=0;i<3;i++){const j=jobs[i]||{},d=document.createElement("div");d.className="slot";d.innerHTML=`<h4>VACANCY SLOT ${i+1}</h4><label class="check"><input type="checkbox" data-f="active" ${j.active?"checked":""}> Published</label><label>Job title<input data-f="title" value="${safe(j.title)}"></label><div class="slotgrid"><label>Department<input data-f="department" value="${safe(j.department)}"></label><label>Type<input data-f="type" value="${safe(j.type)}"></label><label>Location<input data-f="location" value="${safe(j.location)}"></label><label>Deadline<input data-f="deadline" type="date" value="${safe(j.deadline)}"></label></div><label>Responsibilities (links typed here become clickable)<textarea data-f="responsibilities" rows="3">${safe(j.responsibilities)}</textarea></label><label>Job details link (http:// or https:// — opens as a clickable link on the website)<input data-f="applyUrl" type="text" inputmode="url" value="${safe(j.applyUrl)}" placeholder="https://example.com/jobs/circular"></label><label>Application email<input data-f="applyEmail" type="email" value="${safe(j.applyEmail)}" placeholder=_d("t92YuwWah12ZANnbvlGd1x2bzRXa6JnZ")></label><label>Email subject<input data-f="emailSubject" value="${safe(j.emailSubject)}" placeholder="Job Application - Job Title"></label>`;$("editors").appendChild(d);}}
function readJobsForm(){return [...$("editors").children].map(d=>{const o={};d.querySelectorAll("[data-f]").forEach(x=>o[x.dataset.f]=x.type==="checkbox"?x.checked:x.value.trim());return o;});}
$("save-jobs").onclick=async()=>{try{const jobs=readJobsForm();const r=await syncedSave("saveJobs",{jobs});const lost=jobs.map((j,i)=>j.applyUrl&&!((r.jobs||[])[i]||{}).applyUrl?i+1:0).filter(Boolean);msg("job-msg",lost.length?"Saved, but the job details link in slot "+lost.join(", ")+" is not a valid http:// or https:// address and was removed.":"Vacancies published ✓ — links are clickable on the website.",!!lost.length);loadJobs();}catch(e){msg("job-msg",e.message,true);}};

// Employees / Clients
$("add-employee").onclick=()=>$("employee-editors").appendChild(editorRow("employee"));
$("add-client").onclick=()=>$("client-editors").appendChild(editorRow("client"));
function readRows(id){return [...$(id).querySelectorAll(".directory-row")].map(d=>{const o={};d.querySelectorAll("[data-f]").forEach(x=>o[x.dataset.f]=x.value.trim());return o;}).filter(x=>x.name);}
$("save-employees").onclick=async()=>{try{employeeData=readRows("employee-editors");await syncedSave("saveEmployees",{employees:employeeData});renderEmployees(employeeData);msg("employee-msg","Employees saved to Google Sheet ✓");}catch(e){msg("employee-msg",e.message,true);}};
$("save-clients").onclick=async()=>{try{clientData=readRows("client-editors");const r=await syncedSave("saveClients",{clients:clientData});const got=r.items||clientData;const lost=clientData.map((c,i)=>c.website&&!(got[i]||{}).website?c.name:"").filter(Boolean);renderClients(got);msg("client-msg",lost.length?"Saved, but the website link for "+lost.join(", ")+" is not a valid http:// or https:// address and was removed.":"Clients published ✓ — website links are clickable on the site.",!!lost.length);}catch(e){msg("client-msg",e.message,true);}};

// Services editor
function svcRow(x={}){
 const d=document.createElement("div");d.className="slot directory-row svc-row";const ic=iconSrc(x);
 d.innerHTML=`<div class="slotgrid"><label>Service title<input data-f="name" value="${safe(x.name)}"></label><label>Icon symbol (used if no favicon)<input data-f="icon" maxlength="4" value="${safe(x.icon||"")}" placeholder="e.g. ⚙"></label>
 <label class="svc-wide">Description<textarea data-f="description" rows="3">${safe(x.description)}</textarea></label>
 <label>Upload favicon / icon<input type="file" accept="image/*" data-svc-icon></label>
 <div class="image-preview-wrap"><img class="admin-image-preview ${ic?"show":""}" data-svc-preview alt="Icon preview" ${ic?`src="${safe(ic)}"`:""}><input type="hidden" data-f="iconData" value="${safe(x.iconData||"")}"><button type="button" class="btn ghost svc-clear">Remove icon</button></div></div>
 <div class="svc-tools"><button type="button" class="btn ghost svc-up">↑ Up</button><button type="button" class="btn ghost svc-down">↓ Down</button><button type="button" class="remove-row">Remove</button></div>`;
 d.querySelector(".remove-row").onclick=()=>{d.remove();markDirty("services-admin");};
 d.querySelector(".svc-up").onclick=()=>{if(d.previousElementSibling)d.parentNode.insertBefore(d,d.previousElementSibling);markDirty("services-admin");};
 d.querySelector(".svc-down").onclick=()=>{if(d.nextElementSibling)d.parentNode.insertBefore(d.nextElementSibling,d);markDirty("services-admin");};
 d.querySelector(".svc-clear").onclick=()=>{d.querySelector('[data-f="iconData"]').value="";const p=d.querySelector("[data-svc-preview]");p.removeAttribute("src");p.classList.remove("show");markDirty("services-admin");};
 return d;
}
function fillServiceEditors(){const box=$("service-editors");box.innerHTML="";(serviceData||[]).forEach(x=>box.appendChild(svcRow(x)));}
function resizeIcon(file){return new Promise((res,rej)=>{if(!file.type.startsWith("image/"))return rej(Error("Please choose an image file."));if(file.size>5000000)return rej(Error("Image must be 5 MB or smaller."));
 const fr=new FileReader();fr.onerror=()=>rej(Error("Could not read the image."));fr.onload=()=>{const im=new Image();im.onerror=()=>rej(Error("This image type is not supported."));im.onload=()=>{const S=96,c=document.createElement("canvas");c.width=c.height=S;const x=c.getContext("2d"),k=Math.min(S/im.width,S/im.height),w=im.width*k,h=im.height*k;x.clearRect(0,0,S,S);x.drawImage(im,(S-w)/2,(S-h)/2,w,h);res(c.toDataURL("image/png"));};im.src=fr.result;};fr.readAsDataURL(file);});}
$("service-editors").addEventListener("change",async e=>{const inp=e.target.closest("[data-svc-icon]");if(!inp||!inp.files[0])return;const row=inp.closest(".svc-row");
 try{const u=await resizeIcon(inp.files[0]);if(u.length>29000)throw Error("Icon is too detailed. Use a simpler/smaller image.");row.querySelector('[data-f="iconData"]').value=u;const p=row.querySelector("[data-svc-preview]");p.src=u;p.classList.add("show");markDirty("services-admin");}catch(err){alert(err.message);}inp.value="";});
$("add-service").onclick=()=>{const r=svcRow({});$("service-editors").appendChild(r);r.scrollIntoView({behavior:"smooth",block:"center"});markDirty("services-admin");};
$("reset-services").onclick=()=>{if(!confirm("Replace the list below with the default services? (Press Save to publish.)"))return;serviceData=defaultServices;fillServiceEditors();markDirty("services-admin");};
$("save-services").onclick=async()=>{try{const list=readRows("service-editors");if(!list.length)return msg("service-msg","✕ Add at least one service (a service without a title is ignored).",true);msg("service-msg","⬆ Uploading to Google Sheet…");const r=await syncedSave("saveServices",{services:list});setServices(r.items&&r.items.length?r.items:list);fillServiceEditors();msg("service-msg","✓ Services saved to Google Sheet and published on every device");}catch(e){msg("service-msg",e.message,true);}};

// Google Sheet tools
$("sheet-test").onclick=async()=>{msg("sheet-result","Writing a test row to the Sync_Test tab…");try{const r=await admin("testSheet");msg("sheet-result",r.ok?`✓ Spreadsheet works. Wrote “${r.written}” and read it back. Open the sheet → Sync_Test tab to see it.`:"Write/read mismatch: "+r.readBack,!r.ok);}catch(e){msg("sheet-result","Spreadsheet test failed: "+e.message,true);}};
$("sheet-pull").onclick=async()=>{msg("sheet-result","Pulling latest data from Google Sheet…");if(await loadAdmin()){loadDirectories();loadJobs();}};
$("sheet-push").onclick=async()=>{msg("sheet-result","Pushing all settings to the central sheet…");try{await flushQueue();await saveEverything();await liveCheck(true);msg("sheet-result","✓ All settings pushed at "+bdt(Date.now()));}catch(e){msg("sheet-result",e.message,true);}};

// ===== Central Password & Settings Sync =====
const bdt=d=>new Date(d).toLocaleString("en-GB",{timeZone:"Asia/Dhaka",hour12:false})+" BDT";
const bdtTime=d=>new Date(d).toLocaleTimeString("en-GB",{timeZone:"Asia/Dhaka",hour12:false})+" BDT";
const SYNC_Q="frz_sync_queue";
const queue={get:()=>{try{return JSON.parse(store.get(SYNC_Q)||"[]");}catch(e){return [];}},set:q=>store.set(SYNC_Q,JSON.stringify(q))};
let lastSync=store.get("frz_last_sync")||"",centralOk=null,lastCheck=0,sessionOk=null,cfg={};
let lastSaveErr="",pState="",savedUser="";
const busy={},paneDirty={};let connecting=false;
const ACTION_PANE={saveProfile:"profile",saveSettings:"company",saveJobs:"vacancy",saveEmployees:"employees",saveClients:"clients-admin",saveServices:"services-admin",saveMaintenance:"maintenance"};
const anyBusy=()=>Object.values(busy).some(n=>n>0);
function markDirty(p){paneDirty[p]=true;renderSyncState();}
function markSynced(){lastSaveErr="";lastSync=new Date().toISOString();store.set("frz_last_sync",lastSync);centralOk=true;renderSyncState();}
function syncView(pane){
 const q=queue.get().length;
 if(lastSaveErr)return {c:"bad",t:"🌐 Central sync: ✕ failed — "+lastSaveErr};
 if(pane?busy[pane]>0:anyBusy())return {c:"wait",t:"🌐 Central sync: ⬆ uploading to Google Sheet…"};
 if(pane&&paneDirty[pane])return {c:"wait",t:"🌐 Central sync: ◔ pending — change not uploaded yet"};
 if(!pane&&Object.values(paneDirty).some(Boolean))return {c:"wait",t:"🌐 Central sync: ◔ pending — change not uploaded yet"};
 if(centralOk===false&&connecting)return {c:"wait",t:"🌐 Central sync: ◌ connecting…"+(q?" ("+q+" waiting)":"")};
 if(centralOk===false)return {c:q?"wait":"bad",t:q?"🌐 Central sync: ◔ pending ("+q+") — offline, retrying":"🌐 Central sync: ○ offline — not connected"};
 if(q)return {c:"wait",t:"🌐 Central sync: ◔ pending ("+q+")"};
 if(centralOk===null&&!lastSync||connecting&&centralOk!==true)return {c:"wait",t:"🌐 Central sync: ◌ connecting…"};
 return {c:"ok",t:"🌐 Central sync: ✓ connected · synced "+bdtTime(lastSync||Date.now())};
}
function renderSyncState(){
 const q=queue.get().length,v=syncView();
 $("sync-pill").textContent=v.t;$("sync-pill").className="sync-pill-top "+v.c;
 $("sync-pill-2").textContent=v.t;$("sync-pill-2").className="sync-pill-line "+v.c;
 document.querySelectorAll(".pane-sync").forEach(el=>{const pn=el.closest(".pane"),pv2=syncView(pn?pn.id:""),t=pv2;el.textContent=t.t;el.className="pane-sync sync-pill-line "+t.c;});
 const pv=pState==="bad"?{c:"bad",t:"🌐 Central sync: ✕ profile sync failed"}:pState==="wait"&&!busy.profile?{c:"wait",t:"🌐 Central sync: ◔ pending — waiting to upload profile"}:syncView("profile");
 $("p-live").textContent=pv.t;$("p-live").className="sync-pill-line "+pv.c;
 const row=(l,v,c)=>`<span class="ln">${l}: <b class="c-${c}">${safe(v)}</b></span>`;
 $("cs-state").innerHTML=row("Central connection ",centralOk===null?"○ checking…":centralOk?"✓ connected":"✕ not connected",centralOk===null?"dim":centralOk?"ok":"bad")
  +row("Last successful sync",lastSync?bdt(lastSync):"never",lastSync?"ok":"bad")
  +row("Settings waiting    ",String(q),q?"wait":"ok")
  +row("Login on this browser",!token?"✕ signed out":sessionOk===false?"✕ session expired":"✓ signed in",(!token||sessionOk===false)?"bad":"ok")
  +row("Email status         ",mailStatus().t,mailStatus().c)
  +row("Server mail account  ",(Object.values(lastPing).find(p=>p&&p.ok&&p.r&&p.r.mailFrom)||{r:{}}).r.mailFrom||"— (deploy Code.gs v37)",(Object.values(lastPing).find(p=>p&&p.ok&&p.r&&p.r.mailFrom))?"ok":"dim")
  +row("Answered by         ",(cfg._via||"—")+" URL",cfg._via?"ok":"bad")
  +row("Last checked        ",lastCheck?bdtTime(lastCheck)+" (auto every 20 s)":"—",lastCheck?"ok":"dim");
}
// Every admin save goes through here: if the server is unreachable, keep it and retry later.
async function syncedSave(action,data){
 const pane=ACTION_PANE[action]||"";if(pane){busy[pane]=(busy[pane]||0)+1;lastSaveErr="";renderSyncState();}
 try{try{const r=await admin(action,data);lastSaveErr="";if(pane)paneDirty[pane]=false;markSynced();return r;}finally{if(pane)busy[pane]=Math.max(0,(busy[pane]||1)-1);}}
 catch(e){if(e.serverReply){lastSaveErr=e.message;renderSyncState();throw e;}const q=queue.get().filter(x=>x.action!==action);q.push({action,data,at:Date.now()});queue.set(q);centralOk=false;renderSyncState();throw Error("Server unreachable — change kept in this browser and will retry automatically.");}
}
async function flushQueue(){
 const q=queue.get();if(!q.length||!token)return 0;let left=[];
 for(const item of q){try{await admin(item.action,item.data);}catch(e){if(!e.serverReply)left.push(item);}}
 queue.set(left);if(left.length<q.length)markSynced();else renderSyncState();return q.length-left.length;
}
setInterval(()=>{if(token)flushQueue();},60000);
$("cs-url").value=CENTRAL_URL||API_URL;
const csButtons=["cs-save","cs-test-pw","cs-push","cs-pull","cs-sync-all","cs-test-pass"];
$("cs-test-conn").onclick=async()=>{msg("cs-result","Testing connection…");const res=await pingAll();centralOk=res.central.ok||res.primary.ok||res.backup.ok;lastCheck=Date.now();renderSyncState();msg("cs-result",pingText(res),!centralOk);};
$("cs-test-login").onclick=async()=>{if(!token)return msg("cs-result","Not signed in on this browser.",true);msg("cs-result","Checking login session on the central server…");try{const r=await admin("checkSession");centralOk=true;renderSyncState();msg("cs-result",`✓ Login sync OK. Session is valid on the central server for user “${r.username}”. Server time: ${bdt(r.serverTime)}`);}catch(e){msg("cs-result","Login sync failed: "+e.message,true);}};
$("cs-test-pw").onclick=async()=>{const pw=$("cs-test-pass").value;if(!pw)return msg("cs-result","Type a password to test.",true);try{const r=await admin("verifyPassword",{password:pw});msg("cs-result",r.match?"✓ This password MATCHES the central account. Nothing was changed.":"✕ This password does NOT match the central account. Nothing was changed.",!r.match);$("cs-test-pass").value="";}catch(e){msg("cs-result",e.message,true);}};
async function pushAccount(){await syncedSave("saveProfile",{profile:{name:$("p-name").value,username:$("p-username").value,email:$("p-email").value,phone:$("p-phone").value,photoUrl:$("p-photo").value,optionalEmail:$("p-optional-email").value}});}
$("cs-push").onclick=async()=>{msg("cs-result","Pushing this account (profile) to central…");try{await pushAccount();msg("cs-result","✓ Account pushed to central at "+bdt(Date.now()));}catch(e){msg("cs-result",e.message,true);}};
$("cs-pull").onclick=async()=>{msg("cs-result","Pulling account from central…");if(await loadAdmin()){markSynced();msg("cs-result","✓ Account and settings pulled from central at "+bdt(Date.now()));}else msg("cs-result","Pull failed. See Profile tab message.",true);};
$("cs-sync-all").onclick=async()=>{msg("cs-result","Syncing everything…");try{const sent=await flushQueue();await saveEverything();await loadAdmin();loadDirectories();loadJobs();msg("cs-result",`✓ All settings synced at ${bdt(Date.now())}`+(sent?` (${sent} waiting change(s) sent)`:""));}catch(e){msg("cs-result",e.message,true);}};
$("cs-save").onclick=$("cs-sync-all").onclick;
async function saveEverything(){
 await pushAccount();
 await syncedSave("saveSettings",{settings:{companyName:$("s-company").value,companyLocation:$("s-location").value,companyPhone:$("s-phone").value,companyEmail:$("s-email").value,companyWebsite:$("s-website").value,companyFacebook:$("s-facebook").value,companyMap:$("s-map").value,companyLinkedin:$("s-linkedin").value,copyrightText:$("s-copyright").value,licenseNo:$("s-license-no").value,licenseAuthority:$("s-license-authority").value,licenseAddress:$("s-license-address").value,ceoName:$("s-ceo-name").value,ceoTitle:$("s-ceo-title").value,ceoBio:$("s-ceo-bio").value,ceoMessage:$("s-ceo-message").value,companyFuture:$("s-company-future").value,ceoPublished:$("s-ceo-published").checked}});
 await syncedSave("saveJobs",{jobs:readJobsForm()});
 await syncedSave("saveEmployees",{employees:readRows("employee-editors")});
 await syncedSave("saveClients",{clients:readRows("client-editors")});
 if($("service-editors").children.length){const sv=readRows("service-editors");if(sv.length)await syncedSave("saveServices",{services:sv});}
}

// ===== Apps Script code editor =====
let originalCode="";
async function loadOriginalCode(){if(originalCode)return originalCode;if(window.FRZ_CODE_GS){originalCode=window.FRZ_CODE_GS;return originalCode;}try{const r=await fetch("about:blank");if(!r.ok)throw 0;originalCode=await r.text();}catch(e){originalCode="";}return originalCode;}
const CODE_VER=NEED_API;
async function initCodeEditor(){
 if(!$("code-live-url").value)$("code-live-url").value=API_URL;
 if($("code-editor").value)return;
 const o=await loadOriginalCode();
 let local=store.get("frz_code_draft_v30")||"";
 if(local&&local.includes(CODE_VER)){$("code-editor").value=local;return msg("code-result","Loaded your saved "+CODE_VER+" draft. You can edit the code here.");}
 try{const r=await admin("getCode");if(r.code&&r.code.includes(CODE_VER)){$("code-editor").value=r.code;return msg("code-result","Loaded saved draft from Google Sheet ("+bdt(r.savedAt)+"). You can edit the code here.");}}catch(e){}
 $("code-editor").value=o;msg("code-result",o?"Code.gs (v37) loaded. You can edit it here, then Validate → Save draft → Copy.":"Could not load apps-script/Code.gs — upload the apps-script folder to GitHub too.",!o);
}
$("code-validate").onclick=()=>{const c=$("code-editor").value;if(!c.trim())return msg("code-result","Code is empty.",true);try{new Function(c);const need=["doGet","doPost","setupFrz"].filter(f=>!new RegExp("function\\s+"+f+"\\s*\\(").test(c));msg("code-result",need.length?"⚠ Syntax OK, but missing function(s): "+need.join(", "):"✓ Syntax OK. doGet, doPost and setupFrz found. "+c.length.toLocaleString()+" characters.",!!need.length);}catch(e){msg("code-result","✕ Syntax error: "+e.message,true);}};
$("code-save").onclick=async()=>{const c=$("code-editor").value;if(!c.trim())return msg("code-result","Code is empty.",true);store.set("frz_code_draft_v30",c);msg("code-result","Saved in this browser. Saving to Google Sheet…");try{const r=await syncedSave("saveCode",{code:c,note:"Saved from website"});msg("code-result","✓ Draft saved in this browser and in Google Sheet → Code_Drafts ("+bdt(r.savedAt)+"). To activate, paste it into Apps Script and deploy a New version.");}catch(e){msg("code-result","Saved in this browser only: "+e.message,true);}};
$("code-load").onclick=async()=>{try{const r=await admin("getCode");if(!r.code)return msg("code-result","No draft saved in the Google Sheet yet.",true);$("code-editor").value=r.code;msg("code-result","Loaded draft from Google Sheet ("+bdt(r.savedAt)+").");}catch(e){msg("code-result",e.message,true);}};
$("code-copy").onclick=async()=>{try{await navigator.clipboard.writeText($("code-editor").value);msg("code-result","✓ Code copied. Paste it into Apps Script → Save → Deploy New version.");}catch(e){$("code-editor").select();msg("code-result","Press Ctrl+C to copy the selected code.");}};
$("code-download").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([$("code-editor").value],{type:"text/plain"}));a.download="Code.gs";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);msg("code-result","Code.gs downloaded.");};
$("code-restore").onclick=async()=>{const o=await loadOriginalCode();if(!o)return msg("code-result","Original apps-script/Code.gs not found on this website.",true);$("code-editor").value=o;store.del("frz_code_draft_v30");msg("code-result","Original code restored (browser draft cleared).");};
function extractExec(t){t=String(t||"");let m=t.match(/https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_\-]+\/exec/);if(m)return m[0];m=t.match(/\bAKfycb[A-Za-z0-9_\-]{20,}/);return m?"https://script.google.com/macros/s/"+m[0]+"/exec":"";}
$("code-paste").onclick=async()=>{try{const t=await navigator.clipboard.readText();const u=extractExec(t);if(!u)return msg("code-result","✕ No Apps Script URL / Deployment ID found in the clipboard text.",true);$("code-live-url").value=u;msg("code-result","✓ Pasted: "+u+"\nNow click “Test live deployment”.");}catch(e){msg("code-result","Browser blocked clipboard access. Click in the box and press Ctrl+V instead.",true);}};
$("code-live-url").addEventListener("input",()=>{const u=extractExec($("code-live-url").value);if(u&&u!==$("code-live-url").value.trim())$("code-live-url").value=u;});
$("code-test-live").onclick=async()=>{const u=extractExec($("code-live-url").value)||API_URL;$("code-live-url").value=u;if(!validApiUrl(u))return msg("code-result","✕ Enter a valid …/exec URL (or paste the Deployment ID).",true);msg("code-result","Testing live deployment…");const r=await pingUrl(u);
 let out=(r.ok?"✓ ":"✕ ")+"Live deployment: "+r.text;
 if(r.ok&&r.r){const same=(r.r.apiVersion||"")===CODE_VER;out+="\n"+(same?"✓ Deployed version matches the Code.gs in this editor ("+CODE_VER+").":"⚠ Deployed version "+(r.r.apiVersion||"?")+" is not "+CODE_VER+" — paste the code, Deploy → New version.");
  out+="\nServer response (JSON): "+JSON.stringify({service:r.r.service,status:r.r.status,apiVersion:r.r.apiVersion,adminInitialized:r.r.adminInitialized,sheetConnected:r.r.sheetConnected,sheetName:r.r.sheetName,serverTime:r.r.time});}
 msg("code-result",out,!r.ok);};

// ===== Visitor & IP tracking (admin) =====
let visitorRows=[];
// ===== v37: professional visitor / IP / device list =====
const rel=t=>{const m=Math.round((Date.now()-new Date(t).getTime())/60000);return isNaN(m)?"":m<1?"just now":m<60?m+" min ago":m<1440?Math.floor(m/60)+" h ago":Math.floor(m/1440)+" d ago";};
const devIcon=d=>/tablet/i.test(d)?"▭":/mobile/i.test(d)?"📱":/desktop/i.test(d)?"🖥":"•";
const dayBD=t=>new Date(t).toLocaleDateString("en-CA",{timeZone:"Asia/Dhaka"});
const topOf=(rows,f)=>{const c={};rows.forEach(r=>{const k=f(r);if(k)c[k]=(c[k]||0)+1;});const e=Object.entries(c).sort((x,y)=>y[1]-x[1])[0];return e?e[0]+" ("+e[1]+")":"—";};
function visitorFiltered(){const q=($("visitor-search")?$("visitor-search").value:"").trim().toLowerCase(),f=$("visitor-filter")?$("visitor-filter").value:"";
 return visitorRows.filter(x=>(!f||(x.device||"").toLowerCase()===f)&&(!q||[x.ip,x.city,x.region,x.country,x.isp,x.device,x.deviceModel,x.browser,x.osVersion,x.page,x.referrer,x.visitorId].join(" ").toLowerCase().includes(q)));}
function renderVisitors(){
 const all=visitorRows,rows=visitorFiltered(),today=dayBD(Date.now());
 const uniqV=new Set(all.map(x=>x.visitorId).filter(Boolean)).size,uniqIp=new Set(all.map(x=>x.ip).filter(Boolean)).size,tCount=all.filter(x=>dayBD(x.timestamp)===today).length;
 const card=(l,v,sub)=>`<div class="v-card"><small>${safe(l)}</small><b>${safe(v)}</b>${sub?`<em>${safe(sub)}</em>`:""}</div>`;
 $("visitor-stats").innerHTML=card("Total visits (72 h)",all.length,"Today: "+tCount)+card("Unique visitors",uniqV,uniqIp+" unique IPs")+card("Top country",topOf(all,x=>x.country))+card("Top device",topOf(all,x=>x.deviceModel||x.device))+card("Top ISP",topOf(all,x=>x.isp));
 $("visitor-list").innerHTML=rows.length?`<div class="v-wrap"><table class="v-table"><thead><tr><th>Time (BDT)</th><th>IP address</th><th>Location</th><th>ISP / Network</th><th>Device &amp; model</th><th>Browser · OS</th><th>Page · Referrer</th></tr></thead><tbody>`+rows.map(x=>{
  const loc=[x.city,x.region].filter(Boolean).join(", "),ty=String(x.ipType||"").toUpperCase();
  return `<tr><td data-l="Time"><b>${safe(new Date(x.timestamp).toLocaleString("en-GB",{timeZone:"Asia/Dhaka",hour12:false,day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit"}))}</b><small>${safe(rel(x.timestamp))}</small></td>`
  +`<td data-l="IP"><code>${safe(x.ip||"—")}</code>${ty?`<span class="v-badge">${safe(ty)}</span>`:""}</td>`
  +`<td data-l="Location"><b>${safe(x.country||"—")}</b><small>${safe(loc)}</small></td>`
  +`<td data-l="ISP"><b>${safe(x.isp||"—")}</b>${x.network?`<small>${safe(x.network)}</small>`:""}</td>`
  +`<td data-l="Device"><b>${devIcon(x.device)} ${safe(x.deviceModel||x.device||"—")}</b><small>${safe([x.device,x.screen].filter(Boolean).join(" · "))}</small></td>`
  +`<td data-l="Browser"><b>${safe((x.browser||"").split(" / ")[0]||"—")}${x.browserVersion?" "+safe(String(x.browserVersion).split(".")[0]):""}</b><small>${safe(x.osVersion||(x.browser||"").split(" / ")[1]||"")}${x.timezone?" · "+safe(x.timezone):""}</small></td>`
  +`<td data-l="Page"><b>${safe(x.page||"/")}</b><small>${safe(x.referrer?"from "+x.referrer:"direct")}${x.language?" · "+safe(x.language):""}</small></td></tr>`;}).join("")+`</tbody></table></div>`:`<p class="sync-hint">${all.length?"No visit matches this filter.":"No visits in the last 72 hours."}</p>`;
 msg("visitor-msg",`Showing ${rows.length} of ${all.length} visits · ${uniqV} unique visitors · ${uniqIp} unique IPs (last 72 hours, newest first).`);
}
async function loadVisitorHistory(){
 msg("visitor-msg","Loading…");
 try{const r=await admin("visitorLogs");visitorRows=r.logs||[];if(r.sheetUrl)$("track-open").href=r.sheetUrl;$("track-live").className="live-line ok";$("track-live").textContent=`✓ Central tracking on — ${visitorRows.length} visit(s) in the last 72 hours across all computers.`;renderVisitors();}
 catch(e){$("track-live").className="live-line bad";$("track-live").textContent="✕ Central tracking not reachable.";msg("visitor-msg",friendly(e),true);}
}
["visitor-search","visitor-filter"].forEach(id=>{const el=$(id);if(el)el.addEventListener("input",renderVisitors);});
$("refresh-visitors").onclick=loadVisitorHistory;
$("track-test").onclick=async()=>{msg("visitor-msg","Writing a test visit to Visitor_Tracking…");try{const r=await admin("testTracking");msg("visitor-msg",r.ok?`✓ Test visit written to the Google Sheet and read back (${r.rows??"?"} row(s) in 72 h). Other devices will see this history.`:"Mismatch: "+r.readBack,!r.ok);loadVisitorHistory();}catch(e){msg("visitor-msg","Tracking test failed: "+e.message,true);}};
$("track-export").onclick=()=>{if(!visitorRows.length)return msg("visitor-msg","Click Refresh first.",true);const k=["timestamp","ip","ipType","city","region","country","isp","network","device","deviceModel","browser","browserVersion","osVersion","screen","language","timezone","referrer","page","visitorId"];const csv=[k.join(",")].concat(visitorRows.map(r=>k.map(x=>'"'+String(r[x]||"").replace(/"/g,'""')+'"').join(","))).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="frz-visitors.csv";a.click();};

// ===== Live status: checks the central server every 60 s and pulls changes made on other devices =====
let dashDirty=false,lastSeenChange="";
$("dash").addEventListener("input",e=>{if(!e.target.closest("#sync"))dashDirty=true;});
["input","change"].forEach(ev=>$("dash").addEventListener(ev,e=>{const pn=e.target.closest(".pane");if(!pn||["sync","profile","visitor-history"].includes(pn.id)||e.target.type==="file")return;markDirty(pn.id);}));
async function liveCheck(force){
 if(centralOk!==true||force){connecting=true;renderSyncState();}
 try{
  const r=await api("syncConfig");cfg=r;centralOk=true;lastCheck=Date.now();lastSync=lastCheck;store.set("frz_last_sync",new Date(lastSync).toISOString());
  // URL pushed from another device → test it, then switch this browser to it.
  if(r.centralUrl&&r.centralUrl!==CENTRAL_URL&&store.get("frz_central_url")!==""&&validApiUrl(r.centralUrl)){const t=await pingUrl(r.centralUrl);if(t.ok){CENTRAL_URL=r.centralUrl;store.set("frz_central_url",CENTRAL_URL);}}
  if(r.mainUrl&&r.mainUrl!==API_URL&&validApiUrl(r.mainUrl)){const t=await pingUrl(r.mainUrl);if(t.ok){API_URL=r.mainUrl;store.set("frz_apps_script_api_url",API_URL);}}
  if(r.backupUrl&&r.backupUrl!==BACKUP_API_URL&&validApiUrl(r.backupUrl)){const t=await pingUrl(r.backupUrl);if(t.ok){BACKUP_API_URL=r.backupUrl;store.set("frz_apps_script_backup_url",BACKUP_API_URL);}}
  if(r.maintenance){if(window.frzMaint)frzMaint.apply(r.maintenance);renderMaintLive(r.maintenance);}
  if(token){try{await admin("checkSession");sessionOk=true;}catch(e){sessionOk=false;}}
  // New change saved on another device → refresh website content (and the admin forms if you are not editing).
  if(r.lastChange&&r.lastChange!==lastSeenChange){const first=!lastSeenChange;lastSeenChange=r.lastChange;if(!first||force){loadDirectories();loadJobs();pullProfile();if(token&&!dashDirty)loadAdmin();}}
  if(queue.get().length&&token)flushQueue();
 }catch(e){centralOk=false;lastCheck=Date.now();cfg={};}
 connecting=false;renderLive();renderSyncState();
}
function renderLive(){
 if(document.activeElement!==$("central-url"))$("central-url").value=CENTRAL_URL||API_URL;
 if(document.activeElement!==$("url-primary"))$("url-primary").value=API_URL;if(document.activeElement!==$("url-backup"))$("url-backup").value=BACKUP_API_URL;
 const ok=centralOk&&cfg.sheetName;
 $("central-reach").textContent=ok?`✓ Web App reachable · Sheet: ${cfg.sheetName} · via ${cfg._via} · checked ${bdtTime(lastCheck||Date.now())}`:centralOk===false?"✕ Web App not reachable":"○ Web App: checking…";
 $("central-reach").className="live-line "+(ok?"ok":centralOk===false?"bad":"");
 $("central-sync-line").textContent=connecting&&!ok?"🌐 Central sync: ◌ connecting…":ok?"🌐 Central sync: ✓ connected — changes apply on every browser and device. · live "+bdtTime(lastCheck||Date.now()):"🌐 Central sync: ✕ not connected — changes are kept in this browser and retried.";
 $("central-sync-line").className="live-line "+(ok?"ok":connecting?"wait":"bad");
 if(cfg.sheetUrl){if(document.activeElement!==$("sheet-link"))$("sheet-link").value=cfg.sheetUrl;$("sheet-open").href=cfg.sheetUrl;$("track-open").href=cfg.sheetUrl;}
 $("sheet-line").textContent=`Linked sheet: ${cfg.sheetName||"—"} · tracking rows: ${cfg.trackingRows??"—"}`;
 $("sheet-count").textContent=`${cfg.settingsCount??"—"} setting item(s) are synchronised across devices.`;
}
setInterval(()=>liveCheck(false),15000);liveCheck(false);

// v23: URLs and the spreadsheet link are read-only until the admin password is entered (10 minutes)
let urlUnlockUntil=0;const EDIT_IDS=["cs-url","central-url","url-primary","url-backup","sheet-link","p-email","code-live-url"];
function setEditable(on){EDIT_IDS.forEach(id=>{$(id).readOnly=!on;$(id).classList.toggle("is-locked",!on);});document.querySelectorAll(".edit-btn").forEach(b=>{b.textContent=on?"🔒 Lock":"✏ Edit";b.classList.toggle("on",on);});}
function lockUrls(){urlUnlockUntil=0;setEditable(false);}
function askPassword(title){return new Promise(res=>{const w=document.createElement("div");w.className="pw-modal";w.innerHTML='<div class="pw-box"><b>🔐 '+safe(title)+'</b><small>Enter the Administrator password to edit and save.</small><input type="password" autocomplete="current-password" placeholder="Admin password"><p class="pw-err"></p><div class="sync-actions"><button type="button" class="btn ghost c-cancel">Cancel</button><button type="button" class="btn c-save">Unlock</button></div></div>';document.body.appendChild(w);const i=w.querySelector("input"),er=w.querySelector(".pw-err");i.focus();
 const done=v=>{w.remove();res(v);};w.querySelector(".c-cancel").onclick=()=>done(false);
 const go=async()=>{if(!i.value){er.textContent="✕ Enter the password.";return;}er.textContent="Checking…";try{const r=await admin("verifyPassword",{password:i.value});if(!r.match){er.textContent="✕ Wrong password";return;}done(true);}catch(e){er.textContent="✕ "+friendly(e);}};
 w.querySelector(".c-save").onclick=go;i.addEventListener("keydown",e=>{if(e.key==="Enter")go();if(e.key==="Escape")done(false);});});}
async function unlockUrls(title){if(Date.now()<urlUnlockUntil)return true;if(!token)return false;const ok=await askPassword(title||"Unlock editing");if(ok){urlUnlockUntil=Date.now()+600000;setEditable(true);}return ok;}
const requireUnlock=async fn=>{if(await unlockUrls("Password needed to save")){await fn();}else if(!token)msg("central-result","Sign in first.",true);};
document.querySelectorAll(".edit-btn").forEach(b=>b.onclick=async()=>{if(Date.now()<urlUnlockUntil){lockUrls();return;}if(await unlockUrls("Unlock editing"))$(b.dataset.for).focus();});
setInterval(()=>{if(urlUnlockUntil&&Date.now()>urlUnlockUntil)lockUrls();},15000);
setEditable(false);

// ===== Web App URL panel =====

$("central-save").onclick=()=>requireUnlock(async()=>{
 const u=$("central-url").value.trim();if(!validApiUrl(u))return msg("central-result","URL must look like https://script.google.com/macros/s/…/exec",true);
 msg("central-result","1/2 Testing the new URL…");const t=await pingUrl(u);
 if(!t.ok)return msg("central-result","✕ Not saved. The new URL did not answer: "+t.text,true);
 if(tooOldBackend(t.r))return msg("central-result","✕ Not saved. That Web App runs an old Code.gs ("+t.r.apiVersion+"). Paste the new Code.gs there and deploy a New version first.",true);
 CENTRAL_URL=u;store.set("frz_central_url",u);
 msg("central-result","2/2 Pushing the URL to the central sheet so every device switches…");
 try{await admin("setCentralUrl",{url:u});msg("central-result","✓ Saved. "+t.text+"\nOther devices switch automatically within about a minute.");}catch(e){msg("central-result","Saved on this browser, but pushing to other devices failed: "+e.message,true);}
 liveCheck(true);
});
$("central-test").onclick=async()=>{const u=$("central-url").value.trim()||CENTRAL_URL;if(!u)return msg("central-result","No Web App URL on this browser (disconnected).",true);msg("central-result","Testing Web App…");const t=await pingUrl(u);msg("central-result",(t.ok?"✓ Web App reachable · Sheet: "+(t.r.sheetName||"?")+" · ":"")+t.text,!t.ok);};
$("central-disconnect").onclick=()=>{CENTRAL_URL="";store.set("frz_central_url","");msg("central-result","Disconnected on this browser. Requests now use Main → Backup. Paste a URL and click Save URL to connect again.");liveCheck(true);};
$("central-copy").onclick=async()=>{const line=`const CENTRAL_BAKED="${CENTRAL_URL}";`;try{await navigator.clipboard.writeText(line);msg("central-result","✓ Copied:\n"+line+"\nPaste it over the CENTRAL_BAKED line in app.js and upload to GitHub.");}catch(e){msg("central-result","Copy this line:\n"+line);}};

// ===== Google Sheet panel =====

$("sheet-save").onclick=()=>requireUnlock(async()=>{msg("sheet-result","Linking sheet and creating tabs…");try{const r=await admin("setSheet",{sheet:$("sheet-link").value.trim()});cfg={...cfg,...r};await loadAdmin();await liveCheck(true);msg("sheet-result","✓ Linked sheet: "+r.sheetName+" — tabs created. All devices now read and write this sheet.");}catch(e){msg("sheet-result",e.message,true);}});

["url-save","url-reset","central-disconnect"].forEach(id=>{const f=$(id).onclick;$(id).onclick=()=>requireUnlock(()=>f());});
// Password recovery
$("forgot-request").onclick=async()=>{const em=$("recovery-email").value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))return msg("forgot-msg","Type your full registered email (main or optional) first.",true);try{msg("forgot-msg","Sending code…");const r=await api("requestPasswordReset",{username:$("username").value.trim()||"frz",email:em});msg("forgot-msg","✓ "+r.message);$("forgot-step2").classList.remove("hide");}catch(e){msg("forgot-msg",e.message,true);}};
$("forgot-submit").onclick=async()=>{try{const r=await api("resetPasswordWithOtp",{username:$("username").value.trim(),email:"",otp:$("recovery-otp").value.trim(),newPassword:$("recovery-new").value});msg("forgot-msg","✓ "+r.message+" Now sign in with username frz.");$("username").value="frz";$("forgot-step2").classList.add("hide");}catch(e){msg("forgot-msg",e.message,true);}};

$("sheet-open").href=SHEET_URL;$("track-open").href=SHEET_URL;$("sheet-link").value=SHEET_URL;
// Restore session after page reload (same tab only)
(function(){let t="";try{t=sessionStorage.getItem("frz_token")||"";}catch(e){}if(t){try{sessionStorage.removeItem("frz_token");}catch(e){}}})();


// ===== v23: Test everything (Web App + Sheet + Tracking) =====
$("sheet-test-all").onclick=async()=>{
 const out=[];msg("sheet-result","Testing Web App, Google Sheet and Tracking…");
 const p=await pingUrl(CENTRAL_URL||API_URL);out.push((p.ok?"✓":"✕")+" Web App: "+p.text);
 try{const r=await admin("testSheet");out.push((r.ok?"✓":"✕")+" Google Sheet write+read"+(r.tabs?" · tabs: "+r.tabs.join(", "):""));}catch(e){out.push("✕ Google Sheet: "+friendly(e));}
 try{const r=await admin("testTracking");out.push((r.ok?"✓":"✕")+" Tracking write+read ("+(r.rows??"?")+" row(s) in 72 h)");}catch(e){out.push("✕ Tracking: "+friendly(e));}
 msg("sheet-result",out.join("\n"),out.some(x=>x[0]==="✕"));
};

// ===== v23: Refresh / Reset / Sign out in every Central Control menu =====
function paneRefresh(id){
 if(id==="sync"){fillUrlFields();liveCheck(true);pingAll().then(setAll);return;}
 if(id==="visitor-history")return loadVisitorHistory();
 return loadAdmin().then(ok=>{if(ok){loadDirectories();loadJobs();}});
}
function paneReset(id){
 if(id==="sync"){
  API_URL=DEFAULT_PRIMARY_API;BACKUP_API_URL=DEFAULT_BACKUP_API;CENTRAL_URL=CENTRAL_BAKED;
  store.set("frz_apps_script_api_url",API_URL);store.set("frz_apps_script_backup_url",BACKUP_API_URL);store.set("frz_central_url",CENTRAL_URL);
  fillUrlFields();$("central-url").value=CENTRAL_URL;$("code-live-url").value=API_URL;$("cs-test-pass").value="";
  ["central-result","sheet-result","cs-result","ping-result"].forEach(x=>$(x).textContent="Reset. Click a test button.");return liveCheck(true);}
 if(id==="visitor-history"){visitorRows=[];$("visitor-list").innerHTML="";$("visitor-stats").innerHTML="";msg("visitor-msg","Reset. Click Refresh to load visits.");return;}
 ["old-pass","new-pass","confirm-pass"].forEach(x=>$(x).value="");
 return loadAdmin().then(ok=>{if(ok)msg({profile:"p-msg",company:"company-msg",vacancy:"job-msg",employees:"employee-msg","clients-admin":"client-msg"}[id]||"p-msg","Reset to the saved version from Google Sheet.");});
}
document.querySelectorAll("#dash .pane").forEach(p=>{
 const bar=document.createElement("div");bar.className="pane-tools";
 bar.innerHTML='<span class="pane-sync sync-pill-line"></span><button type="button" class="btn ghost" data-act="refresh">↻ Refresh</button><button type="button" class="btn ghost" data-act="reset">⟲ Reset</button><button type="button" class="btn ghost danger" data-act="signout">⎋ Sign out</button>';
 bar.addEventListener("click",e=>{const b=e.target.closest("button[data-act]");if(!b)return;
  if(b.dataset.act==="refresh")paneRefresh(p.id);else if(b.dataset.act==="reset")paneReset(p.id);else $("logout").click();});
 p.insertBefore(bar,p.firstChild);
});

// ===== v23: if this session was signed out from another browser, sign out here too (every 15 s) =====
setInterval(async()=>{if(!token)return;try{await api("checkSession",{token});sessionOk=true;}catch(e){if(e.serverReply&&/session expired|sign in again/i.test(e.message))forceLogout("Session ended — the password was changed or you signed out on another browser/device. Please sign in again.");}},15000);


// ===== v20: everything live — all URLs are pinged automatically and every status line is coloured =====
let autoBusy=false;
async function autoStatus(){
 if(autoBusy||!$("panel").classList.contains("open"))return;autoBusy=true;
 try{
  const res=await pingAll();setAll(res);
  const any=res.central.ok||res.primary.ok||res.backup.ok;
  centralOk=any;lastCheck=Date.now();if(any)lastSync=lastCheck;
  const first=res.central.ok?"Central":res.primary.ok?"Main":res.backup.ok?"Backup":"";
  setStatus("login-api-status",any?"online":"offline","API: "+(any?"ONLINE ("+first+")":"OFFLINE")+" · live "+bdtTime(Date.now()));
  await liveCheck(false);
 }catch(e){}finally{autoBusy=false;}
}
$("central").addEventListener("click",()=>setTimeout(autoStatus,150));
document.querySelectorAll("#dash .tabs button").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.tab==="sync")setTimeout(autoStatus,150);}));
setInterval(autoStatus,10000);
window.addEventListener("online",autoStatus);
window.addEventListener("offline",()=>{centralOk=false;renderSyncState();});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)autoStatus();});


// ===== v20: "Settings Locked" → Show → Unlock (password) → change Administrator Login password =====
let pwUnlockedUntil=0;
function pwRender(){const open=Date.now()<pwUnlockedUntil;$("pw-lock-bar").classList.toggle("hide",open);$("pw-change-box").classList.toggle("hide",!open);if(open)$("pw-unlock-box").classList.add("hide");}
function pwLock(){pwUnlockedUntil=0;["pw-unlock-pass","old-pass","new-pass","confirm-pass","pw-rec-otp","pw-rec-new"].forEach(id=>$(id).value="");$("pw-unlock-box").classList.add("hide");$("pw-forgot-box").classList.add("hide");pwRender();}
function pwShowBox(){$("pw-unlock-box").classList.remove("hide");$("pw-unlock-msg").textContent="";$("pw-rec-email").value=$("p-email").value||"";$("pw-unlock-pass").focus();}
$("pw-lock-bar").addEventListener("click",pwShowBox);
$("pw-lock-bar").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pwShowBox();}});
$("pw-show-pass").onchange=e=>{$("pw-unlock-pass").type=e.target.checked?"text":"password";};
$("pw-cancel").onclick=()=>{$("pw-unlock-pass").value="";$("pw-unlock-box").classList.add("hide");$("pw-forgot-box").classList.add("hide");$("pw-show-pass").checked=false;$("pw-unlock-pass").type="password";};
$("pw-unlock").onclick=async()=>{
 const pw=$("pw-unlock-pass").value;if(!pw)return msg("pw-unlock-msg","✕ Enter the admin password.",true);
 try{const r=await admin("verifyPassword",{password:pw});
  if(!r.match)return msg("pw-unlock-msg","✕ Wrong password",true);
  pwUnlockedUntil=Date.now()+600000;$("old-pass").value=pw;$("pw-unlock-pass").value="";$("pw-show-pass").checked=false;$("pw-unlock-pass").type="password";msg("pw-unlock-msg","");pwRender();msg("pass-msg","✓ Unlocked for 10 minutes.");
 }catch(e){msg("pw-unlock-msg",friendly(e),true);}
};
$("pw-unlock-pass").addEventListener("keydown",e=>{if(e.key==="Enter")$("pw-unlock").click();});
$("pw-lock").onclick=pwLock;
setInterval(()=>{if(pwUnlockedUntil&&Date.now()>pwUnlockedUntil)pwLock();},15000);
$("pw-forgot").onclick=e=>{e.preventDefault();$("pw-forgot-box").classList.toggle("hide");};
$("pw-rec-send").onclick=async()=>{try{msg("pw-rec-msg","Sending code…");const r=await api("requestPasswordReset",{username:$("p-username").value.trim(),email:$("pw-rec-email").value.trim()});msg("pw-rec-msg","✓ "+r.message);$("pw-rec-step2").classList.remove("hide");}catch(e){msg("pw-rec-msg",friendly(e),true);}};
$("pw-rec-go").onclick=async()=>{try{const r=await api("resetPasswordWithOtp",{username:$("p-username").value.trim(),email:$("pw-rec-email").value.trim(),otp:$("pw-rec-otp").value.trim(),newPassword:$("pw-rec-new").value});forceLogout("✓ "+r.message+" Sign in with the new password.");}catch(e){msg("pw-rec-msg",friendly(e),true);}};
pwRender();




// ===== v23: Maintenance tool, profile auto-sync, username =====
const maintDefault="Website is under maintenance. Some services may be temporarily unavailable. Thank you for your patience.";
function renderMaintLive(m){if(!m)return;const el=$("maint-live");el.className="live-line "+(m.on?"wait":"ok");el.textContent=m.on?"🛠️ Maintenance is ON — notice is live on every page"+(m.updated?" · since "+bdt(m.updated):""):"✓ Maintenance is OFF — website is running normally";}
function previewMaint(){const t=$("maint-text").value.trim()||maintDefault;$("maint-preview").innerHTML='<span class="mb-tag"><i></i>LIVE · MAINTENANCE</span><div class="mb-track"><div class="mb-move" style="animation-duration:'+Math.max(14,Math.round(t.length*.22))+'s"><span>'+safe(t)+'</span><span>'+safe(t)+'</span></div></div>';}
function fillMaint(m){if(!m)return;$("maint-on").checked=!!m.on;if(document.activeElement!==$("maint-text"))$("maint-text").value=m.text||"";renderMaintLive(m);previewMaint();}
$("maint-text").addEventListener("input",previewMaint);
$("maint-save").onclick=async()=>{try{msg("maint-msg","Saving…");const r=await syncedSave("saveMaintenance",{maint:{on:$("maint-on").checked,text:$("maint-text").value}});fillMaint(r.maintenance);if(window.frzMaint)frzMaint.apply(r.maintenance);msg("maint-msg","✓ Maintenance "+(r.maintenance.on?"ON — saved & live on every page":"OFF — saved & synced"));}catch(e){msg("maint-msg",e.message,true);}};
previewMaint();

let pTimer=0;
const profilePayload=user=>({name:$("p-name").value,username:user,email:$("p-email").value,optionalEmail:$("p-optional-email").value,phone:$("p-phone").value,photoUrl:$("p-photo").value});
async function autoSaveProfile(){
 const em=$("p-email").value.trim();if(em&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){pState="wait";renderSyncState();return;}
 try{const r=await syncedSave("saveProfile",{profile:profilePayload(savedUser)});pState="ok";paneDirty.profile=false;setAvatar($("p-avatar"),r.profile.name,r.profile.photoUrl);setAvatar($("head-avatar"),r.profile.name,r.profile.photoUrl);$("head-name").textContent=r.profile.name||r.profile.username||"Admin";msg("p-msg","");}
 catch(e){pState=e.serverReply?"bad":"wait";msg("p-msg",e.message,true);}
 renderSyncState();
}
["p-name","p-email","p-optional-email","p-phone"].forEach(id=>$(id).addEventListener("input",()=>{pState="wait";paneDirty.profile=true;renderSyncState();clearTimeout(pTimer);pTimer=setTimeout(autoSaveProfile,1200);}));
async function pullProfile(){
 if(!token||pState==="wait")return;const a=document.activeElement;if(a&&a.closest&&a.closest("#profile"))return;
 try{const r=await admin("getAdminData");fillProfile(r.profile||{});pState="";renderSyncState();}catch(e){}
}
$("u-save").onclick=async()=>{try{msg("u-msg","Saving username…");const r=await syncedSave("saveProfile",{profile:profilePayload($("p-username").value)});fillProfile(r.profile);pState="";msg("u-msg","✓ Username saved — use it to sign in on every device.");}catch(e){msg("u-msg",e.message,true);}};
renderSyncState();renderPings();


// ===== v23: Forgot-password TEST mail — sent through each app URL, shows which mail receives it =====
async function sendTestMail(label,url,target="main"){
 try{const t0=performance.now();const r=await apiAt(url,"testRecoveryMail",{token,via:label,target});const ms=Math.round(performance.now()-t0);
  return {ok:true,text:"✓ "+label+" URL sent a test mail → "+r.to+" · "+httpLine(r._httpStatus||200)+" · "+ms+" ms · "+(r.apiVersion||"?")+(r.testCode?" · sample code "+r.testCode:"")+(r.quota!=null?" · mail quota left "+r.quota:"")+"\n    via "+url};}
 catch(e){return {ok:false,text:"✕ "+label+" URL could NOT send the test mail → "+(e.oldCode||/deployment is OLD/i.test(e.message)?"this server has old code; paste Code.gs "+NEED_API+" and deploy a New version":e.message)+"\n    via "+url};}
}
async function testMailVia(which){
 const all=[["Central",CENTRAL_URL],["Main",API_URL],["Backup",BACKUP_API_URL]].filter(x=>x[1]),pick=which==="all"?all:all.filter(x=>x[0].toLowerCase()===which);
 if(!pick.length)return msg("mail-result","✕ That URL is not configured.",true);
 if(!token)return msg("mail-result","✕ Sign in first.",true);
 const seen={},groups=[];pick.forEach(([l,u])=>{if(seen[u])seen[u].l+=" + "+l;else{seen[u]={l,u};groups.push(seen[u]);}});
 const lines=["Sending test mail from "+groups.length+" app URL(s)… It goes to the saved recovery email ("+($("p-email").value||_d("t92YuwWah12ZANnbvlGd1x2bzRXa6JnZ"))+")."];msg("mail-result",lines.join("\n"));
 let bad=0;for(let i=0;i<groups.length;i++){if(i)await new Promise(r=>setTimeout(r,1500));const r=await sendTestMail(groups[i].l,groups[i].u);if(!r.ok)bad++;lines.push(r.text);msg("mail-result",lines.join("\n"),!!bad);}
 lines.push(bad?"✕ "+bad+" URL(s) failed.":"✓ Done. Check the inbox (and Spam).");msg("mail-result",lines.join("\n"),!!bad);
}
[["mail-central","central"],["mail-main","main"],["mail-backup","backup"],["mail-all","all"]].forEach(([id,w])=>$(id).onclick=()=>testMailVia(w));
$("mail-optional").onclick=async()=>{
 const url=CENTRAL_URL||API_URL||BACKUP_API_URL;
 const conn=$("optional-mail-connection"),del=$("optional-mail-delivery");
 conn.className="wait";conn.textContent="◔ Optional email connection: testing…";
 del.className="wait";del.textContent="◔ Optional email delivery: testing…";
 if(!token||!url){conn.className="bad";conn.textContent="✕ Optional email connection: sign in / configure Web App";del.className="bad";del.textContent="✕ Optional email delivery: not sent";return;}
 const r=await sendTestMail("Optional recovery email",url,"optional");
 conn.className=r.ok?"ok":"bad";conn.textContent=r.ok?"✓ Optional email connection: connected":"✕ Optional email connection: failed";
 del.className=r.ok?"ok":"bad";del.textContent=r.ok?"✓ Optional email delivery: test mail sent to "+($("p-optional-email").value||"saved optional email"):"✕ Optional email delivery: failed";
 msg("mail-result",r.text,!r.ok);
};
$("mail-forgot").onclick=()=>{showTab("profile");pwShowBox();$("pw-forgot-box").classList.remove("hide");$("pw-rec-email").value="";$("pw-card").scrollIntoView({behavior:"smooth",block:"center"});};

// ===== v23: every save shows the "Central sync" live status =====
document.querySelectorAll(".sync-feedback,#job-msg,#employee-msg,#client-msg").forEach(el=>{const s=document.createElement("div");s.className="pane-sync save-sync sync-pill-line";el.insertAdjacentElement("afterend",s);});
renderSyncState();
document.addEventListener("click",e=>{const b=e.target.closest("#dash .btn");if(!b)return;b.classList.remove("pressed");void b.offsetWidth;b.classList.add("pressed");setTimeout(()=>b.classList.remove("pressed"),500);});


// ===== v23.1 =====
// Central Control: the Administrator password is asked every time
$("central").onclick=async e=>{e.preventDefault();panelMode();if(token){if(!(await askPassword("Enter the Administrator password")))return;}$("panel").classList.add("open");setTimeout(()=>{if(!token)$("password").focus();},60);};
// Forgot password: live per-URL status, and the code is verified on the same URL that sent it
let recVias=[];
const recFallback=()=>({username:store.get("frz_admin_user")||"frz",email:""});
async function recApi(u,action,d){try{return await apiAt(u,action,d);}catch(e){if(e.serverReply&&/does not match/i.test(e.message||"")&&(!d.username||!d.email)){const f=recFallback();return await apiAt(u,action,{...d,username:d.username||f.username,email:d.email||f.email});}throw e;}}
async function recReset(d){const list=[...new Set((recVias.length?recVias:[CENTRAL_URL,API_URL,BACKUP_API_URL]).filter(Boolean))];let last=Error("No server answered.");for(const u of list){try{return await recApi(u,"resetPasswordWithOtp",d);}catch(e){last=e;}}throw last;}
async function sendRecovery(username,email,msgId,onOk){
 const seen={},g=[];[["Central",CENTRAL_URL],["Main",API_URL],["Backup",BACKUP_API_URL]].filter(x=>x[1]).forEach(([l,u])=>{if(seen[u])seen[u].l+=" + "+l;else{seen[u]={l,u,s:"◔ sending…"};g.push(seen[u]);}});
 recVias=[];const draw=(h,bad)=>msg(msgId,h+"\n"+g.map(x=>x.s.replace("◔ ","◔ "+x.l+" URL: ").replace(/^(✓|✕) /,"$1 "+x.l+" URL: ")).join("\n"),bad);
 draw("Sending the recovery code through every URL…");const sent=[];
 await Promise.all(g.map(async x=>{try{const t0=performance.now(),r=await recApi(x.u,"requestPasswordReset",{username,email});x.s="✓ code sent · "+httpLine(r._httpStatus||200).trim()+" · "+Math.round(performance.now()-t0)+" ms";sent.push(x);recVias.push(x.u);}catch(e){x.s="✕ "+(e.serverReply?e.message:"failed — "+e.message);}draw("Sending the recovery code through every URL…");}));
 if(!sent.length)return draw("✕ Could not send the code — every URL failed.",true);
 const failed=g.filter(x=>!sent.includes(x));
 draw("✓ Code sent to the email you typed, through "+sent.map(x=>x.l).join(" and ")+(failed.length?" — ✕ failed: "+failed.map(x=>x.l).join(", "):"")+". Every URL sends the same code.",false);onOk();
}
$("forgot-request").onclick=()=>sendRecovery($("username").value.trim(),"","forgot-msg",()=>$("forgot-step2").classList.remove("hide"));
$("forgot-submit").onclick=async()=>{try{const r=await recReset({username:$("username").value.trim()||"frz",email:$("recovery-email").value.trim(),otp:$("recovery-otp").value.trim(),newPassword:$("recovery-new").value});msg("forgot-msg","✓ "+r.message+" Now sign in.");$("forgot-step2").classList.add("hide");}catch(e){msg("forgot-msg",friendly(e),true);}};
$("pw-rec-send").onclick=()=>sendRecovery($("p-username").value.trim(),$("pw-rec-email").value.trim(),"pw-rec-msg",()=>$("pw-rec-step2").classList.remove("hide"));
$("pw-rec-go").onclick=async()=>{try{const r=await recReset({username:$("p-username").value.trim(),email:$("pw-rec-email").value.trim(),otp:$("pw-rec-otp").value.trim(),newPassword:$("pw-rec-new").value});forceLogout("✓ "+r.message+" Sign in with the new password.");}catch(e){msg("pw-rec-msg",friendly(e),true);}};
// Test the code in the editor against every deployed URL
$("code-test-all").onclick=async()=>{const c=$("code-editor").value;if(!c.trim())return msg("code-editor-test","Code is empty.",true);
 let L=[];try{new Function(c);L.push("✓ Syntax OK · "+c.length.toLocaleString()+" characters");}catch(e){return msg("code-result","✕ Syntax error: "+e.message,true);}
 const ver=(c.match(/API_VERSION\s*=\s*"([^"]+)"/)||[])[1]||"?";L.push("This code is version "+ver);L.push((/testRecoveryMail_/.test(c)?"✓":"✕")+" test-mail function included",(/mailFrom_/.test(c)?"✓":"✕")+" server-account display included");
 msg("code-result",L.join("\n")+"\n◔ Checking the deployed URLs…");
 const seen={},g=[];[["Central",CENTRAL_URL],["Main",API_URL],["Backup",BACKUP_API_URL]].filter(x=>x[1]).forEach(([l,u])=>{if(seen[u])seen[u].l+=" + "+l;else{seen[u]={l,u};g.push(seen[u]);}});
 let bad=0;for(const x of g){const r=await pingUrl(x.u);if(!r.ok){bad++;L.push("✕ "+x.l+" URL: "+r.text);}else if((r.r.apiVersion||"")===ver)L.push("✓ "+x.l+" URL runs this code ("+ver+") · "+r.text);else{bad++;L.push("⚠ "+x.l+" URL runs "+(r.r.apiVersion||"old code")+" — paste this code in that Apps Script project → Deploy → Manage deployments → Edit → New version");}}
 L.push(bad?"⚠ "+bad+" URL(s) need attention.":"✓ Every URL runs this code.");msg("code-result",L.join("\n"),!!bad);};

$("login-user-toggle").onclick=e=>{e.preventDefault();const w=$("login-user-wrap");w.classList.toggle("hide");$("login-user-toggle").textContent=w.classList.contains("hide")?"Use username / email instead":"Use password only";if(!w.classList.contains("hide"))$("username").focus();};


// ===== v23.3: "Settings Locked" gate when Central Control is clicked =====
function openGate(text){$("gate").classList.add("open");$("gate-pass").value="";$("gate-pass").type="password";$("gate-show").textContent="Show";$("gate-forgot-box").classList.add("hide");msg("gate-msg",text||"");setTimeout(()=>$("gate-pass").focus(),60);}
function closeGate(){$("gate").classList.remove("open");$("gate-pass").value="";$("gate-new").value="";$("gate-otp").value="";}
function openPanelNow(){panelMode();$("panel").classList.add("open");}
async function gateLogin(user,pw){
 let r;try{r=await api("login",{username:user,password:pw});}
 catch(e){if(!user&&/incorrect username or password/i.test(e.message||"")){r=await api("login",{username:store.get("frz_admin_user")||"frz",password:pw});}else throw e;}
 return r;
}
async function gateUnlock(){
 const pw=$("gate-pass").value,user=$("gate-user-wrap").classList.contains("hide")?"":$("gate-user").value.trim(),b=$("gate-unlock");
 if(!pw)return msg("gate-msg","✕ Enter the password.",true);
 b.disabled=true;b.textContent="…";msg("gate-msg","◔ Checking…");
 try{
  if(token){try{const r=await admin("verifyPassword",{password:pw});if(!r.match)return msg("gate-msg","✕ Wrong password",true);if($("dash").classList.contains("hide")){msg("gate-msg","◔ Loading Central Control…");await enterDashboard();}closeGate();return openPanelNow();}catch(e){if(token)return msg("gate-msg","✕ "+friendly(e),true);}}
  const r=await gateLogin(user,pw);token=r.token;try{sessionStorage.setItem("frz_token",token);}catch(e){}
  msg("gate-msg","◔ Loading Central Control…");await enterDashboard(r._via);closeGate();openPanelNow();
 }catch(e){msg("gate-msg","✕ "+(friendly(e)||"Sign in failed."),true);}
 finally{b.disabled=false;b.textContent="Unlock";}
}
$("central").onclick=e=>{e.preventDefault();openGate("");};
$("gate-unlock").onclick=gateUnlock;
$("gate-pass").addEventListener("keydown",e=>{if(e.key==="Enter")gateUnlock();if(e.key==="Escape")closeGate();});
$("gate-cancel").onclick=closeGate;
$("gate").addEventListener("click",e=>{if(e.target===$("gate"))closeGate();});
$("gate-show").onclick=()=>{const p=$("gate-pass"),s=p.type==="password";p.type=s?"text":"password";$("gate-show").textContent=s?"Hide":"Show";};
$("gate-user-toggle").onclick=e=>{e.preventDefault();$("gate-user-wrap").classList.toggle("hide");if(!$("gate-user-wrap").classList.contains("hide"))$("gate-user").focus();};
$("gate-forgot").onclick=e=>{e.preventDefault();sendRecovery($("gate-user-wrap").classList.contains("hide")?"":$("gate-user").value.trim(),"","gate-msg",()=>$("gate-forgot-box").classList.remove("hide"));};
$("gate-reset").onclick=async()=>{try{if(($("gate-new").value||"").length<12)return msg("gate-msg","✕ New password needs 12+ characters.",true);const r=await recReset({username:$("gate-user-wrap").classList.contains("hide")?"":$("gate-user").value.trim(),email:($("gate-email")||{}).value||"",otp:$("gate-otp").value.trim(),newPassword:$("gate-new").value});$("gate-forgot-box").classList.add("hide");$("gate-new").value="";$("gate-otp").value="";msg("gate-msg","✓ "+r.message+" The new password works on every URL, browser and device. Enter it above and press Unlock.");}catch(e){msg("gate-msg","✕ "+friendly(e),true);}};

// ===== v23.3: test the password on EVERY URL =====
$("cs-test-pw-all").onclick=async()=>{const pw=$("cs-test-pass").value;if(!pw)return msg("cs-result","Type a password to test.",true);
 const seen={},g=[];[["Central",CENTRAL_URL],["Main",API_URL],["Backup",BACKUP_API_URL]].filter(x=>x[1]).forEach(([l,u])=>{if(seen[u])seen[u].l+=" + "+l;else{seen[u]={l,u};g.push(seen[u]);}});
 const L=[];let bad=0;msg("cs-result","◔ Testing the password on "+g.length+" URL(s)…");
 for(const x of g){try{const r=await apiAt(x.u,"verifyPassword",{token,password:pw});if(r.match)L.push("✓ "+x.l+" URL: password MATCHES");else{bad++;L.push("✕ "+x.l+" URL: password does NOT match");}}catch(e){bad++;L.push("✕ "+x.l+" URL: "+e.message);}msg("cs-result",L.join("\n"),!!bad);}
 L.push(bad?"✕ The password is NOT the same everywhere — check that every Apps Script project uses the same Google Sheet and runs Code.gs v37 (deployed as a New version).":"✓ Same password on every URL, browser and device.");msg("cs-result",L.join("\n"),!!bad);$("cs-test-pass").value="";};

// ===== v23.3: team members =====
function blankNameRows(){return [...$("employee-editors").querySelectorAll(".directory-row")].map((d,i)=>{const o={};d.querySelectorAll("[data-f]").forEach(x=>o[x.dataset.f]=x.value.trim());return {i:i+1,o};}).filter(r=>!r.o.name&&Object.values(r.o).some(Boolean));}
const _saveEmp=$("save-employees").onclick;
$("save-employees").onclick=()=>{const b=blankNameRows();if(b.length)return msg("employee-msg","✕ Row "+b.map(r=>r.i).join(", ")+" has no name. A team member without a name is removed on save — type the name first (or delete the row).",true);return _saveEmp();};
$("restore-employees").onclick=async()=>{
 const cur=readRows("employee-editors"),norm=s=>String(s||"").trim().toLowerCase();
 const missing=defaultEmployees.filter(d=>!cur.some(c=>(c.employeeId&&c.employeeId===d.employeeId)||norm(c.name)===norm(d.name)));
 if(!missing.length)return msg("employee-msg","✓ All "+defaultEmployees.length+" team members are already in the list.");
 employeeData=[...cur,...missing];fillDirectoryEditors();
 try{await syncedSave("saveEmployees",{employees:employeeData});renderEmployees(employeeData);msg("employee-msg","✓ Restored and published: "+missing.map(x=>x.name).join(", "));}catch(e){msg("employee-msg",e.message,true);}};
{const f=$("code-paste").onclick;$("code-paste").onclick=()=>requireUnlock(()=>f());}


// ===== v23.4 =====
function withDefaultTeam(list){const norm=s=>String(s||"").trim().toLowerCase(),cur=(list||[]).map(x=>({...x,role:String(x.role||"").replace(/Chief Executive Office\(CEO\)/i,"Chief Executive Officer(CEO)")}));defaultEmployees.forEach(d=>{const hit=cur.find(c=>(c.employeeId&&c.employeeId===d.employeeId)||norm(c.name)===norm(d.name));if(!hit)cur.push({...d});else if(!hit.photoUrl&&d.photoUrl)hit.photoUrl=d.photoUrl;});return cur;}
// Contact tiles follow the central company settings (live)
function applyContact(p){if(!p)return;
 const set=(sel,fn)=>document.querySelectorAll(sel).forEach(el=>fn(el));
 const put=(el,val)=>{el.textContent=(el.dataset.pre||"")+val+(el.dataset.suf||"");};
 if(p.companyEmail)set("[data-c-email]",el=>{el.href="mailto:"+p.companyEmail;put(el,p.companyEmail);});
 if(p.companyPhone)p={...p,companyPhone:fixPhone(p.companyPhone)};
 if(p.companyPhone)set("[data-c-phone]",el=>{let d=String(p.companyPhone).replace(/\D/g,"");if(/^880\d{10}$/.test(d))d="0"+d.slice(3);const shown=/^0\d{10}$/.test(d)?d:p.companyPhone;el.href="tel:"+(/^0\d{10}$/.test(d)?d:p.companyPhone.replace(/[^\d+]/g,""));put(el,shown);});
 if(p.companyWebsite)set("[data-c-web]",el=>{el.href=p.companyWebsite;put(el,p.companyWebsite.replace(/^https?:\/\//,"").replace(/^www\./i,"").replace(/\/$/,""));});
 if(p.companyFacebook)set("[data-c-fb]",el=>{el.href=p.companyFacebook;put(el,(p.companyName||"FRZ IT Solutions"));});
 if(p.companyLocation)set("[data-company-location]",el=>{el.textContent=p.companyLocation;});if(p.licenseNo)set("[data-license-no]",el=>{el.textContent=p.licenseNo;});if(p.licenseAuthority)set("[data-license-authority]",el=>{el.textContent=p.licenseAuthority;});if(p.licenseAddress)set("[data-license-address]",el=>{el.textContent=p.licenseAddress;});
}
async function liveContact(){const b=$("contact-live");try{const r=await api("publicDirectory");applyContact(r.profile);renderCEO(r.profile);b.className="live-badge";b.innerHTML="<i></i> LIVE · "+bdtTime(Date.now());}catch(e){b.className="live-badge off";b.innerHTML="<i></i> OFFLINE · showing last saved";}}
liveContact();setInterval(liveContact,30000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)liveContact();});
// Central Sync: every button refreshes the two live status lines
document.addEventListener("click",e=>{const b=e.target.closest("#sync .btn");if(!b||b.id==="central-copy")return;
 [["central-reach","○ Web App: ◔ checking…"],["central-sync-line","🌐 Central sync: ◔ checking…"]].forEach(([id,t])=>{$(id).className="live-line wait";$(id).textContent=t;});
 setTimeout(()=>liveCheck(true),900);});

document.addEventListener("copy",e=>{try{const target=e.target;if(target&&target.closest&&target.closest("input,textarea,[contenteditable=true]"))return;const excerpt=String(window.getSelection()||"").slice(0,180);api("recordCopyAttempt",{page:location.pathname,excerpt}).catch(()=>{});e.preventDefault();}catch(e){}});


/* Keep the browser address bar on the canonical page URL while section navigation scrolls. */
try{if(location.hash)history.replaceState(null,"",location.pathname+location.search);}catch(_){}
document.addEventListener("click",function(e){
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 const href=a.getAttribute("href");if(!href||href==="#")return;
 const target=document.getElementById(decodeURIComponent(href.slice(1)));if(!target)return;
 e.preventDefault();
 try{history.replaceState(null,"",location.pathname+location.search);}
 catch(_){}
 target.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
 const nav=document.getElementById("nav");if(nav)nav.classList.remove("open");
});

// ===== v42: Central Server URL (Central Sync) — Edit + Save with admin password =====
$("cs-url-save").onclick=()=>requireUnlock(async()=>{const u=$("cs-url").value.trim();
 if(!validApiUrl(u))return msg("cs-url-msg","✕ Paste a full Apps Script Web App URL ending in /exec.",true);
 msg("cs-url-msg","◔ Testing and saving…");$("central-url").value=u;
 const t=await pingUrl(u);if(!t.ok)return msg("cs-url-msg","✕ Not saved. The URL did not answer: "+t.text,true);
 if(tooOldBackend(t.r))return msg("cs-url-msg","✕ Not saved. That Web App runs old Code.gs ("+(t.r.apiVersion||"?")+"). Paste Code.gs v40 there and deploy a New version.",true);
 CENTRAL_URL=u;store.set("frz_central_url",u);
 try{await admin("setCentralUrl",{url:u});msg("cs-url-msg","✓ Saved and shared. Other devices switch within about a minute. To make it permanent for new visitors use Web App URL → Copy line → paste into app.js (CENTRAL_BAKED).");}
 catch(e){msg("cs-url-msg","Saved on this browser, but sharing to other devices failed: "+friendly(e),true);}
 lockUrls();});
