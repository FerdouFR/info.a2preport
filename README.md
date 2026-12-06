<!DOCTYPE html>
<html lang="en">
<head>
<script>
/* on-screen diagnostics: shows the first JS error / Jekyll wrapping so a blank page can be explained without F12 */
(function(){var shown=false;function bar(t){if(shown)return;shown=true;function put(){var d=document.createElement("div");d.id="itblDiag";d.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:2147483647;background:#7f1d1d;color:#fff;font:12px/1.4 monospace;padding:8px 12px;white-space:pre-wrap;max-height:40vh;overflow:auto";d.textContent=t+"\n(tap to close)";d.onclick=function(){d.remove()};document.body.appendChild(d)}if(document.body)put();else document.addEventListener("DOMContentLoaded",put)}
window.addEventListener("error",function(e){bar("JS ERROR: "+(e.message||"")+"\n"+(e.filename||"").split("/").pop()+":"+(e.lineno||"")+":"+(e.colno||""))});
window.addEventListener("unhandledrejection",function(e){bar("PROMISE ERROR: "+((e.reason&&e.reason.message)||e.reason))});
window.addEventListener("load",function(){var g=document.querySelector('meta[name="generator"]');var need=["reportContent","httpReportSection","mnoFile","httpFile","a2pViewer"],miss=need.filter(function(i){return !document.getElementById(i)});
if(miss.length)bar("PAGE STRUCTURE PROBLEM — missing: "+(miss.join(", ")||"none")+(g?"\nJekyll is processing this file: name it index.html, remove any front matter, add an empty .nojekyll file.":""))})})();
</script>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>Report Operation - ITBL Report Regenerator</title>
<link rel="icon" type="image/png" sizes="64x64" href="data:image/png;base64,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">
<link rel="shortcut icon" type="image/png" href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAASR0lEQVR42u1afXBcV3X/nXPve/uh1Uq2Jdkydmgc23HkQD7cJENoWAccCJD2jzCrtjDlIw2k0LqF1iUwHVgthZIJEzLAFIa0A2Qa0hnvHzBpzWdSe0MSk6ROSsCKmwQcO1FsSZYs7fe+vfee/vHeriVFdmLZtLT1mZGeRnPfm/s7n79z7gXOyTk5J+fknJyTc/L/Vej/MjgBCBL9NTJCAFAYHaVse0H2N18B1N4/RnLhXkdHCVlgz/4JAoCtmwcEAFCY89bQkFA+7/7HPEDmflei5wIAiAB0ZHRAMDQUrs7nhU68uWR5Zvv1sX6OJbwuThhHCeX8hGWXVECPEPfCuV76dYA/G5sHAMnleGr60ZTEe1PdMeoyrSDlWKfYIiWMFIn0WMgyBvUIoZeBHgGWQSQtREmCJAFKQpAUSBcRJeNagRBukkG/vhCQXEajNOAd9+F7JhazXjOtmdJibdoRp1mQFqI0E6XFIQ1yvQL0QNBDoLQQeglIiUiciGKAxAQU95hUTCsQ8wmVy8utICJwIrAicAI4ETgnEBFHTCAmkGKhswcYTHm46fdf+cmeNeveWTOSAFwvBGkQJQXiAaQ9JtLM0EwAc2iKNggRQAQigEP0jAC0ATlAKPy3tGN4XsjRiYeIUPRpYkVgxUREaDUNasdrKI+XLZ1Nt5/869/rloNP/6p/1Wv6zPI1EGs62g/xSWQcERAJBEIkIkLU2T7N2XwHINEcYK+4ZxEBIbQyKwYgaDVaqE7XMTteQmmy4prlBmIg1mfF/FkwCrDq6OHLlaK+ibHnjWeZvWUrIbZFIJ5rICKKAEcQaRFIRPTqM7UAggi0IiilICIIagGqU1XMjpdROVZFs9p0zjrp8rRKxT0ETHvPjgImMgQU4VrNt6cVSZMV7ORhVrEEOJkGnDn7BacNmgisGcQEcYJmpYnKVCUEPVVFq9Zqx70kPKW8uA+r8JiOxz+/5eHHv0tnreSJYPL3L3oiSfbSmhVHIkzag7/2IpAXA8SeuRLmglYhaGcdGuUGypNVlMZLqB6vodUwAASs2IFI4kzKV4w6YX885d9+PH/DvddemzdnhQe0k1/pfVs2teqln4lznoDCUHUGlOhGbO2FAHGY5E73+xETmgvaGov6bAPlyQpK4yXUZuowTQMQQSkGGA4C5xHpuGK0FI16Me/O11+XuofyxQYASDarqFCwfMauuCfDAlCzVX9L2mPfCWzHXKzh6mW0jh46LV2LCERC31IeQ/saIoLKVAVjv3gJzzz4HJ558Dm8+NQYypMViBVoX0N5LAKxWsDdWmny+KDr0tu33HDZlkse2fePlC82dmazSiBEEek68xxQLDoCZNK5dxq4BSlNQErDlCZBfgy6fw1gF88HEnkHM0NpBRDQahhUJksojZdRnqygXm7AGdfJ7trXAAROIOKc00Sqy9OqQRgzvv5K/6b018+/uziDh5/E7kxGby0W7TCyGAYJ8jhzBUTlzx3946tWonT8ymankM33YWIFMzUG8uPQ6T5IlBQ75SrK3BBBUG+hOl0LQR8ro1lpwlmZB1qi4u5EhESsItJdWquAcdQlvS+n+pfdNfTdB6bwaOjqKBQcDQwIAEFh2PZnPpJK6w2v++UDHzvDKhCVP79RuyqpacVsYB0T8cnajtb482AvDkqkQHBhuXJhuapMVVE6WkZ5qoKgFkCcRDHP0Io6oCNPERFxTKRSWus6y4yJ66/1LUt/+fzvFY+2YxyFgutYo1Cw2Clq0+dvzbLtH7Gefz+As1MGnXM3MEQoat4WFWaItQiOPIfYeZsQNIHyZAWz4yVUp2to1VsQCUGzDll6OyzkRPIUiFgC6W6tVZOkZGL6Gz296S9d9MPi8wCwO5PRe8KwDLVeKFiI0MY3jAyr/Mc+zrH0Fla9MHA3n1EVaJe/l3I3JPynn/2PONyGuhVHhFMmVibBxHQXpo8JbDOAAJ3sPhf0IjnCEkiltEITUo/FvW8k+rq+eOGuh34FADuzWZUtFBwhR0A+dHcCNrwh9w6vWv8EB8E14ieBrkHnIC9O9CUvnrrv5vKSPaCQBQ8XYGdeGBsCYUPdirwieEUYH/cxedSAlUB5+oSFoxq/SBm0AFS3VqoJmMDne2O9yS9c+uO9v2i7+kihIMNDQ4IQvAOATW/81HVUbe7g2cpbybRg/bhF14D1yPOcNg9N3XdzOYudaskKyEbsL6g337FMAYEVC5A+OXhgfELj2DhBewKRk1s78nULIU4pVi2CdTH9z7HuxBcvfWDvk22L7y8UJCxnWUI+bwFgwzW5N6lS7RNqpvp2coAzNXGJbuHUoIJ1EB9kFX0fAE1k9tNSFUAoFi1AYHHbWuJAQos21yKA0sDkpI9jRwFW8kp8yDoRTimlDAPG5+8kU8nbLv63nz4GADsBtR+Q4cJ84Juu/cwWnqndSlOzWRKCs4E4EYd4SlHXaoIjISJlbLMq6Z7dAKRYhFuSAnJR+Zv+o6vPs41jV9RFIAReLKEoDRw75mPiKIHVqSwOBxEklVLCBKv5B14ydvtlDz62uw08m8sJ5SHZ7CihEAK/4JrPXu5XSjto4viwcqSsbYkjcgRRFEsqpFaDhCDiHKu4gjKPP7vr/WNhV01LU8BIJsMjxaJMmdm3pD3EZ5tiiUgtRMQKmJryMX6EwCwnBU4ikmBWpBTg8/2JLv+2zXsef6D9GeQAyovL5ocZKNhCAdiw7baL1PTMDpqefK92SlsbwBAsESkSp+AnQN2rAXA0lyMBK4iWHwFAJjOiikWYpYXA1qKjImTSmevB7mXFRABoBUzN+Dj60uLgIx6DBDMrrWAU7Y11+bdd8pN99yGcG1AhC6aCuMyerQogUwDs+mv/9gJvtv4XODJ+k3bcZa2BgbVE4YwHYgEvDnS/BhAG4CJ2JtpJEzYR/35IYOGWxAQFIMrDHXvPlWkJZq5phAHNcxdoDUzP+Dg6tih4JyISZ1ZeCPxxifl3XPHwOwtEeRcCzzIVdrrMxAgBJMUizLptt53nTc98lCemb9bC3c60YCARcITeJxbixUDda0BzwANwzB4buKeDfu9A+M8RAfJLoMLZLKNQsKDgqqSmwWogjiL2JxH447M+jrxIoPm8yImIxJiVrxVaip7iZOz2LQ8+di8RCejfsTPs0Fw2mogXizDrs1/q9w5ObKejEx9RjlY424IROWHx9shELODFQOk1ILQ7z06n7kh7BGV2H7r7A41MJqeLRTJL7AUKkbKDd3jt2IosrzQwM+vjpReoMw8Py7s4n1jFPYUm41lJ6Dv6tr3+7vPzdzdAFNHWnW7rxAgBkEKhYDfe8PU+deTQLfT04T9VjgZD4M4QkZqfbwhwFvB9IL0GBAXI/LAkCAsJwVO7AKA4sLljGb0E/O6Z7dfHMHHw2lZItjqWnyn5GHuBonFfSFs9Yp3wlGop+iXi+s6156/41uA9P67i4SfbPXlEW0lQhFn+nn9K9z/79C188MBHlajVYgMYcaHFaZGyLQ7ieaHlRc11+04hJtZsXDAhqbWPIiQRrr3ktOYBkgMTICtmj6xnkdfVrIRlXgOlso+xw9Tu5q0GqFtrzR6PuaS+Nb1p9eWXPPzE3w/e8+Nq2JODhttZo1Cwaz62M3HRVZ/+8MqnfrbPrwS3s7GrralbgUhkcXrZmY44QGtQz1qQeIuAj9yfPYDppwe+e+MUkOO5sXl6A5E9mXC9sdd3a2LnxGkNlCseXjhMAjijCNSjtNKeGg/iOr/8t1KXX/bIk7dv/PYPSrszGS0QKiALilz9tblvxjdc9Tcf7L7/sSd0pfZVFQTrjalbgTsJ8DlurzTQsxYED8BJR25CzBBNuwBQJjMfsz7d8id7hKb+4KJtlhy0B5Srnhw+RI5FVMrTuglMu7j3teX93lcu+JdHx+e1psWBsIcqwIIZF2751Lv5O/s/rqxcAmNgxFgi0Ms4xfxxMeBCy6O3bflTgCfW1jYaQbo7ZH9b4VBcggLa5a80fU2/c+6NTXaoVD154XmmbmZVZ6kZn/+hqy955+bv7T20aE+OggUTNl3x6Ru5Xt/B1cob4AycMxanAj53yGQMxPOA3rVg+Iu6/VyuodhTRtmf/2rXTc8CICw4NH31HpDJKBSLpjFRenNPDMmjx7WbGfO1p1wNCf5Woqv7S5c+8NAzL+/JcyFtJWD9VZ/6Xa9W/4SqVK6GtXAucOH8dBHgbdAigDEg5wBi2HQKFO8Hn9rynR6aWAMKPwCALVs+pPftu6u1NAUMFMMZmgre6jV9dWSMmsrje3tWdt2+6V/3HujwdcBRcasDtqLN1y+8+nPXcrX0SVWqXgfn5gBnPhloMgZwDqIUXDoNMzCA1sqVMP198CfL6Bo9BNHqlMewRFBOAti4/yMA2Ldum8O+u07/eLxz9HXT1d316dJoaVI/2uD43/32T376RKcnHypIHjlk86NUQCHs0H4nn6FKbQe3WjeQFTgXOCGSDnNbCNraELTnwbZBr1oF19sLF4tFirEQTUg+dwTxg+MQT59s3O6INDvlDh0fig8dueuWWtQAyZKToAkkUa+l3nXxwyda0ywg1G5NkbcFABuu+eyVuly+ladnbgxb02bYoREpmgvaudDSIhDfh+nrC608MADb0wPx/Y5iKAg6CiMjqK1bBa4F8MePL6oEETilPLLK7Dly1y21uezvtBXQPu8fvGfvBIAJiconISdZjBIQufqbPvM6rtR20NSxdythbW0QAmdSHdrqHKjVAojgYjGY/n6YVatg+vth02mI1uGaBaAXHiCSCKqb1oAbAXSpFoWDzGV/JCTklLcLAAbmsL8le4AAhFyOKA9kMmAU86YAYP2bPzekp2d20NTx92hHvrUtGCJLzIoABWtD9yaCSyTQGhyEWbkSpr8fLpWCKPWqQM93cEC0QnXoPHQ/+UtwYCCqczVDiJSyEsy6RM8jAFAY2i9n4YqMUBbD3I7xjdd94XyaOvaXqhHcpIST1jUhRJYgCtadAN3VBbNiRQi8rw+STEKYOzHfsRyd7nYE4ml4x0pIPXWw876IWKXjqqXs/Qce3H4dkOP2rHCJHiAUDhDCnnzdttvO86dm/4yPHPmgctxrnQkbFesUO6dEKbhUCqavL3TvFSvgEokwfq0Ny9rcJEhLHE4TgVoGrb406htWI3ngRYinACEhUoC2u8IKDm73/6erAMpmd3KhQLZYhDnvbV8cTExPbufxiT/RTi1zrQDWGksiDK216+nplCu7fHmYuYHQtVutMwd8MiUYg8baPnAtQPzwBOBpZaTZsomu3Qu7v1cbApTNZrlQCF39te/7Zm/i6YMf5kZtuzIyKM0anLMWvs+2p4fMypUh6J4eSLtctd17Ka79qlPS/DtCQiSpnz/v4sdqFCT4wIGH/vziV7qutZCBUSaT04cOFd3o6Kis+9DOngG1cXvs8Ng3vGrjXWjUui3DmL4VFFywnhsXb6bmpk1oDQ7CJZOgdsmaC/zk4GX+BSeS9vUmELnoFMhFXDf6oRMvUPTx8NyciBVBazJ9vRyvK0ajeu/k4e//sI3nlT0g5O3h0fYdjyQ2ffu+D3Ct+lfa8TrrMYJlvdasWslmYCW5VKpdrqRdxwGS6P6ZvNxOC5kKMQjcVhCBTyiL2henKMLIc3iDhTgbPQ3gnBOiFgkCASokUhJPz/rlZtX/zxc+/cz9tzyEnDDydAoF5HJ8okHIqos3Dv6hI9pBsfglrd5uBIOrmmagn11XisEMWEtkLSBCYCYQR4yWAY423DkkJ8y/2kRh5rYBxLYgTgKCNEHUEKAJkTpAJQCzRJgFMCsis0Q8I07KRK4khBKLmrVwZaW4ZIFZFbeVeq3RWtbwg+e+8mjrZBn/pB5wPa6PPX/5Ze918djHefng+tZAH1orlsGlUqH2jTlBU9ungs5BTGBAVAOkJoIaCFWAagCqgMyQYFZAMyDMEDALpuPO2RKJqhBLhaxUGKgGvq3oRm/lxTuvrp+t1Ii547pTLbzgxq++zQLbEU9uMcuWzdqeniNgVLllK7CtMpzMiuIZEZllYFaIZ5hlxoHL0rJ1eKomHKu3zHRj6oqghuFhe+bpTQgjI4TRzaELDfUvuFY7GQIbygowAoyMyJy6uiBJvoIC1mW/fl5zaKMbG9k6CaAVJaAz2/xwgRfcIwh/7d9DpwZAgv9mWTxF53KMzZsJ++dofvNWQWHOleyhbLTZeQBeteZ/U4SA8DrpAhf6XwXinJyTc3JOzsk5OSdLkv8CM8G/lUiByEkAAAAASUVORK5CYII=">
<link rel="icon" type="image/png" sizes="32x32" href="data:image/png;base64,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">
<link rel="apple-touch-icon" href="data:image/png;base64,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">
<script>try{var _s=JSON.parse(sessionStorage.getItem("itblSession")||localStorage.getItem("itblSession")||"null"),_u=JSON.parse(localStorage.getItem("itblAuthUser")||"null");if(!(_s&&_u&&_s.u===_u.email&&_s.exp>Date.now()))document.documentElement.classList.add("itbl-locked")}catch(e){document.documentElement.classList.add("itbl-locked")}</script>
<style id="itblPreload">html{visibility:hidden}
html.itbl-locked{background:linear-gradient(135deg,#f5f3ec,#e6efe3);min-height:100%}
/* ===== v7 ===== */
.su-av.has-pic,.pf-photo-box.has-pic{background-size:cover!important;background-position:center!important;color:transparent!important;font-size:0!important}
.pf-photo{display:flex;gap:14px;align-items:center;margin-bottom:14px}
.pf-photo-box{width:76px!important;height:76px!important;flex:0 0 76px!important;border-radius:50%;background:#2a2a72;color:#fff;display:flex;align-items:center;justify-content:center;font:800 30px sans-serif;box-shadow:0 0 0 2px #cfd3e4}
</style>
<script>
/* Anti-flash: keep the page hidden until it has fully built, and strip any stray "<!DOCTYPE html>" text first. */
(function(){
  var rv=function(){var s=document.getElementById("itblPreload");if(s)s.remove()};
  var clean=function(){try{var w=document.createTreeWalker(document.body||document.documentElement,NodeFilter.SHOW_TEXT),bad=[];while(w.nextNode()){var n=w.currentNode,p=n.parentNode.nodeName;if(p!=="SCRIPT"&&p!=="STYLE"&&p!=="TEXTAREA"&&/doctype\s+html/i.test(n.nodeValue))bad.push(n)}bad.forEach(function(n){n.remove()})}catch(e){}};
  document.addEventListener("DOMContentLoaded",function(){clean();requestAnimationFrame(function(){rv()})});
  window.addEventListener("load",function(){clean();rv()});
  setTimeout(rv,5000); /* failsafe: never leave the page hidden */
})();
</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
<style>
:root{--primary:#e3b400;--primary-dark:#b58b00;--dark:#202b45;--muted:#718096;--border:#e1e7f0;--background:#f7f8fc;--success:#16834a;--danger:#d04444;--warning:#c58a00;--yellow-light:#fff8d9;color-scheme:light}
*{box-sizing:border-box;font-family:'Times New Roman',Times,serif!important}
body{margin:0;background:var(--background);color:var(--dark);font-size:15px}
button,input,select,textarea{font:inherit}
.app{display:flex;min-height:100vh}
.sidebar{width:220px;background:#fff;border-right:1px solid var(--border);padding:24px 14px;flex-shrink:0}
.brand{color:#202b45;font-size:19px;font-weight:800;line-height:1.4;margin:0 10px 35px;border-left:5px solid var(--primary);padding-left:10px}
.nav{padding:13px 12px;border-radius:8px;margin-bottom:5px;color:#586780;cursor:pointer}
.nav.active{background:var(--yellow-light);color:#8c6a00;font-weight:bold;border-left:3px solid var(--primary)}
.main{flex:1;min-width:0}
.home-dashboard{min-height:calc(100vh - 78px);padding:clamp(24px,5vw,70px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:linear-gradient(135deg,#fffdf2 0%,#f4f7fc 55%,#fff8d9 100%)}
.home-branding{width:min(100%,1000px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center}
.home-logo{width:min(300px,80vw);max-height:125px;object-fit:contain;display:block}
.home-branding h1{font-size:clamp(25px,3vw,42px);margin:0;color:#202b45}
.home-time{background:#202b45;color:#fff;border:2px solid var(--primary);border-radius:14px;padding:15px 22px;min-width:220px}
.home-time strong{display:block;font-size:25px;margin:5px 0}
.home-time span{display:block;font-size:12px;margin-top:4px;color:#dce2ed}
.home-time .clock-label{color:#ffdf63;font-size:10px}
.home-welcome{font-size:clamp(20px,2.4vw,30px);font-weight:700;color:#927000;margin:42px 0 0}
.topbar{background:white;border-bottom:1px solid var(--border);padding:14px 25px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.clock-wrap{background:#202b45;color:white;border:2px solid var(--primary);border-radius:12px;padding:9px 15px;min-width:235px;text-align:center;box-shadow:0 3px 10px rgba(0,0,0,.10)}
.clock-label{display:block;color:#ffdf63;font-size:10px;font-weight:bold;letter-spacing:1.5px;margin-bottom:5px}
.clock-main{font-size:20px;font-weight:bold;letter-spacing:1px}
.clock-sub{display:block;color:#dce2ed;font-size:11px;margin-top:4px}
.tabs{background:white;border-bottom:1px solid var(--border);display:flex;gap:25px;padding:15px 25px;overflow-x:auto}
.tabs span{white-space:nowrap;color:#65728a;cursor:pointer}
.tabs .active{color:#927000;font-weight:bold;border-bottom:3px solid var(--primary);padding-bottom:10px}
.content{max-width:1350px;margin:auto;padding:25px}
.page-title{font-size:25px;margin:0 0 22px}
.card{background:white;border:1px solid var(--border);border-radius:12px;margin-bottom:20px;overflow:hidden;box-shadow:0 3px 12px rgba(30,50,90,.035)}
.card-title{padding:17px 22px;border-bottom:1px solid #edf0f5;border-left:4px solid var(--primary);font-weight:bold;font-size:15px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.card-body{padding:22px}
.card-body.compact{padding:12px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.field label{display:block;margin-bottom:8px;color:var(--muted);font-size:12px;font-weight:bold}
.field input,.field select{width:100%;padding:12px;border:1px solid #ccd5e4;border-radius:7px;background:white;color:var(--dark)}
.field input:focus,.field select:focus{outline:none;border-color:var(--primary-dark);box-shadow:0 0 0 3px rgba(227,180,0,.14)}
.upload-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.upload-box{text-align:center;padding:25px 18px;border:1px dashed #bdc9dd;border-radius:10px;background:#fffdf4}
.upload-box h3{margin:0 0 10px}
.upload-box input{width:100%;margin-top:12px}
.file-status{color:var(--muted);font-size:12px;margin-top:12px;overflow-wrap:anywhere}
.file-status.ok{color:var(--success);font-weight:bold}
.btn{padding:11px 16px;border:none;border-radius:7px;background:var(--primary);color:#202b45;font-weight:bold;cursor:pointer;transition:.2s}
.btn:hover{background:#f0c72c;transform:translateY(-1px)}
.btn.secondary{background:#edf0f7;color:#34425e}
.btn.secondary:hover{background:#fff0b8}
.btn.secondary.done{background:#e4f5eb;color:var(--success)}
.btn.small{padding:8px 12px;font-size:11px}
.actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:15px}
.status-message{color:var(--muted);margin:15px 0 0;line-height:1.5}
.small-note{color:var(--muted);font-size:12px;line-height:1.6}
.report{background:white;color:#1c2433;padding:32px;border:1px solid #e0e5ed}
.report-header{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:25px}
.report-logo{max-width:180px;max-height:55px;object-fit:contain}.r9-report-logo{width:104px;max-width:104px;height:42px;max-height:42px;object-fit:contain}.r9-report-brand{display:flex;align-items:center;gap:12px}.r9-report-brand-text{display:flex;flex-direction:column;gap:3px}.r9-report-brand-text strong{font-size:13px;letter-spacing:.7px;color:#111}.r9-report-brand-text span{font-size:11px;letter-spacing:1px;color:#444;font-weight:700}
.report-company{color:#63718a;font-size:12px;letter-spacing:1.5px;font-weight:bold}
.report h2{font-family:Georgia,serif;font-size:34px;font-weight:normal;margin:0 0 10px}
.period{color:#77839a;font-size:14px;margin-bottom:25px;overflow-wrap:anywhere}
.summary{display:flex;flex-wrap:wrap;gap:28px;margin:22px 0;font-family:monospace;font-size:16px}
.summary strong{color:#1d2d4b}
.report table{width:100%;border-collapse:collapse;font-family:monospace}
.report th,.report td{padding:12px;border:1px solid #d8deea;text-align:left}
.report th{background:#fff2b8;font-weight:bold}
.report td:nth-child(3),.report th:nth-child(3),.report td:nth-child(4),.report th:nth-child(4){text-align:right}
.report td:nth-child(4){color:#927000;font-weight:bold}
.report-meta{margin-top:28px;padding-top:15px;border-top:2px solid #e7c54e;font-family:monospace;font-weight:bold;line-height:2;overflow-wrap:anywhere}
.report-status{color:var(--success)}
/* 1xxx report cards: remove yellow report canvas and use a clean white/blue table theme */
#r1MnoPreview,#r1IptspPreview{background:#fff!important;color:#1c2433;width:100%;min-width:0;box-sizing:border-box}
#r1MnoPreview .r1-report,#r1IptspPreview .r1-report{background:#fff!important;color:#1c2433!important;width:100%;max-width:100%;box-sizing:border-box}
#r1MnoPreview .r1-report th,#r1IptspPreview .r1-report th{background:#edf3fa!important;color:#1c2433!important}
#r1MnoPreview .r1-report .report-meta,#r1IptspPreview .r1-report .report-meta{border-top-color:#cbd5e1!important}
#r1MnoPreview .r1-report td:nth-child(4),#r1IptspPreview .r1-report td:nth-child(4){color:inherit}

.high-count-note{display:inline-block;margin-top:6px;color:#9a3412;font-weight:700;line-height:1.6}

/* 4xx/5xx report text: monospace + white-space:pre keeps ":" aligned, format never breaks */
.http-report-text{font-family:'Courier New',Consolas,monospace!important;font-size:14px;line-height:1.7;white-space:pre;overflow-x:auto;background:#fffdf4;color:#1c2433;padding:28px;border:1px solid #e0e5ed;border-radius:8px;margin:0}
.empty-row{text-align:center!important;color:#8993a5}
.reporter-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.reporter-item{display:flex;align-items:center;gap:5px;padding:5px;border:1px solid var(--border);border-radius:8px;background:#fff}
.reporter-item.selected{background:var(--yellow-light);border-color:var(--primary-dark)}
.reporter-item input[type=checkbox]{width:17px;height:17px;accent-color:#c49a00;flex-shrink:0;cursor:pointer}
.reporter-item input[type=text]{width:100%;min-width:0;padding:5px;border:1px solid #d6dce6;border-radius:6px;font-size:12px}
.dashboard-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.stat-card{padding:16px;border:1px solid var(--border);border-top:4px solid var(--primary);border-radius:9px;background:#fff}
.stat-card small{display:block;color:var(--muted);font-size:11px;font-weight:bold}
.stat-card strong{display:block;margin-top:8px;font-size:25px}
.stat-card.success{border-top-color:var(--success)}
.stat-card.error{border-top-color:var(--danger)}
.stat-card.warning{border-top-color:var(--warning)}
.flow-wrap{display:flex;flex-direction:column;gap:8px;width:100%}
.frow{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:#fff;font-size:12px;text-align:left}
.fname{font-weight:bold;min-width:84px}
.fsteps{display:flex;align-items:center;gap:5px}
.fnode{padding:3px 9px;border-radius:14px;background:#edf0f7;color:#8993a5;font-size:11px;font-weight:bold;white-space:nowrap}
.fnode.on{background:#e4f5eb;color:var(--success)}
.farrow{color:#b0b8c6;font-style:normal}
.fchips{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto;align-items:center}
.fchip{padding:2px 8px;border-radius:6px;background:#f7f8fc;font-size:11px}
.fchip small{color:var(--muted);margin-right:4px}
.fchip.good b{color:var(--success)}.fchip.warn b{color:var(--warning)}.fchip.bad b{color:var(--danger)}
.fpill{padding:3px 10px;border-radius:14px;border:1px solid;font-size:11px;font-weight:bold}
.ffile{display:block;font-weight:normal;color:#8993a5;font-size:10px;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.home-graphs{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:10px;width:100%;max-width:900px;margin-top:12px;text-align:left}
.gcard{background:#fff;border:1px solid var(--border);border-radius:9px;padding:10px 12px}
.gcard h4{margin:0 0 8px;font-size:13px;color:#202b45}
.gb{margin-bottom:6px}
.gl{display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px;gap:8px}
.gt{height:9px;background:#edf0f7;border-radius:5px;overflow:hidden}
.gt div{height:100%;border-radius:5px}
.gs{display:flex;height:16px;border-radius:6px;overflow:hidden;background:#edf0f7}
.gleg{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:11px;margin-top:5px;font-weight:bold}
.gempty{font-size:11px;color:#8993a5}
.home-flow{margin-top:26px;max-width:900px}
@media(max-width:950px){.dashboard-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:850px){.sidebar{display:none}.content{padding:14px}.grid,.upload-grid{grid-template-columns:1fr}.report{padding:18px}.report h2{font-size:25px}.report th,.report td{padding:8px 5px;font-size:11px}.summary{gap:13px;font-size:13px}.clock-wrap{min-width:200px}}
@media(max-width:560px){.reporter-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}

/* ===== compact size ===== */
body{font-size:13px}
.content{padding:14px}
.page-title{font-size:20px;margin:0 0 12px}
.card{margin-bottom:12px}
.card-title{padding:9px 14px;font-size:13px}
.card-body{padding:12px 14px}
.btn{padding:7px 12px;font-size:12px}
.btn.small{padding:5px 9px;font-size:11px}
.actions{margin-top:9px}
.field label{font-size:11px;margin-bottom:5px}
.field input,.field select{padding:7px 9px;font-size:12px}
.upload-box{padding:12px}
.upload-box h3{font-size:14px;margin:0 0 6px}
.status-message{margin:9px 0 0}
.tabs{padding:9px 20px;gap:18px}
.topbar{padding:8px 20px}
.clock-wrap{padding:5px 12px;min-width:190px}.clock-main{font-size:16px}
.stat-card{padding:10px}.stat-card strong{font-size:20px;margin-top:4px}
.http-report-text{font-size:12px;padding:14px;line-height:1.5}
.reporter-item input[type=text]{font-size:11px;padding:4px}
.home-dashboard{padding:clamp(14px,3vw,36px)}
.ht-card{width:100%;max-width:900px;background:#fff;border:1px solid #e1e7f0;border-radius:12px;padding:12px 14px;text-align:left;box-shadow:0 1px 4px rgba(32,43,69,.06)}
.ht-top{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:8px}
.ht-chips{display:flex;flex-wrap:wrap;gap:8px}.ht-chip{background:#fff8d9;border:1px solid #facc15;border-radius:999px;padding:3px 11px;font-size:12px;font-weight:700;color:#202b45}
.ht-table{width:100%;border-collapse:collapse;font-size:12px}.ht-table th,.ht-table td{padding:5px 7px;border-bottom:1px solid #eef1f6;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:220px}.ht-table th{color:#718096;font-weight:700;font-size:11px}
.ht-wrap{overflow-x:auto}.ht-more{margin-top:8px;font-size:12px}.ht-more a{color:#8c6a00;font-weight:700;cursor:pointer;text-decoration:underline}
.home-branding h1{font-size:clamp(20px,2.2vw,30px)}
.home-welcome{font-size:clamp(16px,1.8vw,22px);margin:20px 0 0}
/* ===== OFF-WHITE THEME: off-white background, black text, green = OK, red = error ===== */
:root{--primary:#15803d;--primary-dark:#166534;--dark:#111111;--muted:#555555;--border:#d6d3c8;--background:#f5f3ec;--yellow-light:#e6efe3;--success:#15803d;--danger:#dc2626;--warning:#111111;color-scheme:light}
body{background:#f5f3ec;color:#111}
.sidebar{background:#fbfaf6;border-color:#d6d3c8}
.brand{color:#111;border-left-color:#15803d}
.nav{color:#222}.nav:hover{background:#ecebe3}
.nav.active{background:#e6efe3;color:#111;border-left-color:#15803d}
.topbar,.tabs{background:#fbfaf6;border-color:#d6d3c8;color:#111}
.tabs span{color:#555}.tabs .active{color:#15803d;border-bottom-color:#15803d}
.page-title{color:#111}.page-title span{color:#15803d!important}
.card{background:#fbfaf6;border-color:#d6d3c8;box-shadow:none}
.card-title{border-bottom-color:#e2dfd3;border-left-color:#15803d;color:#111}
.card-body{color:#111}
input[type=text],input:not([type]),select,textarea{background:#fff!important;color:#111!important;border-color:#bdb9aa!important}
input:focus,select:focus,textarea:focus{border-color:#15803d!important;box-shadow:0 0 0 3px rgba(21,128,61,.18)!important;outline:none}
input::placeholder,textarea::placeholder{color:#888}
.field label{color:#444}
.upload-box{background:#fff;border-color:#a9a595}
.upload-box h3{color:#111}
.btn{background:#111;color:#fff}.btn:hover{background:#15803d}
.btn.secondary{background:#e8e6dc;color:#111}.btn.secondary:hover{background:#d9d6c8}
.btn.secondary.done{background:#dcfce7;color:#15803d}
.small-note,.status-message,.file-status{color:#555}
.file-status.ok{color:#15803d}
.reporter-item{background:#fff;border-color:#d6d3c8}
.reporter-item.selected{background:#e6efe3;border-color:#15803d}
.reporter-item input[type=checkbox]{accent-color:#15803d}
.report{background:#faf8f2;color:#111;border-color:#d6d3c8}
.report h2{color:#111}.report-company,.period{color:#444}
.summary strong{color:#111}
.report th{background:#e6e3d6;color:#111}
.report th,.report td{border-color:#cfcbbd}
.report td:nth-child(4){color:#15803d}
.report-meta{border-top-color:#15803d;color:#111}
.http-report-text{background:#faf8f2;color:#111;border-color:#d6d3c8}
.frow,.gcard,.stat-card{background:#fff;border-color:#d6d3c8;color:#111}
.gcard h4,.stat-card small{color:#111}
.stat-card{border-top-color:#111}
.stat-card.error{border-top-color:#15803d}
.stat-card.warning{border-top-color:#dc2626}
.stat-card.success{border-top-color:#111}
.fnode{background:#ecebe4;color:#555}.fnode.on{background:#dcfce7;color:#15803d}
.fchip{background:#f0eee6;color:#111}.fchip small,.ffile{color:#555}
.fchip.good b{color:#15803d}.fchip.warn b{color:#111}.fchip.bad b{color:#dc2626}
.gt,.gs{background:#e7e5dc}
.clock-wrap{background:#fff;color:#111;border-color:#15803d}
.clock-label,.home-time .clock-label{color:#15803d}
.clock-sub{color:#555}
.home-dashboard{background:#f5f3ec;color:#111}
.home-branding h1{color:#111}
.home-welcome{color:#15803d}
.home-time{background:#fff;color:#111;border-color:#15803d}
.home-time span{color:#555}
.dark-dash{background:#fbfaf6;border-color:#d6d3c8}
.dark-dash .card-title{background:#f0eee6;color:#111;border-left-color:#15803d;border-bottom-color:#d6d3c8}
.dark-dash .card-body{background:#fbfaf6;color:#111}
.dark-dash #httpChart div[style*="color:#64748b"]{color:#555!important}
.dark-dash #httpChart div[style*="background:#edf0f7"]{background:#e7e5dc!important}
.dark-dash #httpChart strong,.dark-dash #httpChart span{color:#111}
/* ---- clearer / brighter text inside report boxes (also appears in copied image) ---- */
.report{background:#fff!important;color:#000!important;border:2px solid #9a9686!important}
.report h2{color:#000!important;font-weight:bold!important}
.report-company{color:#000!important;font-weight:800!important}
.period{color:#000!important;font-weight:700!important;font-size:15px!important}
.report .summary,.report .summary *{color:#000!important}
.report .summary{font-size:16px!important;font-weight:600}
.report .summary strong{color:#000!important;font-weight:900!important}
.report table{font-size:15px}
.report th{background:#ffe680!important;color:#000!important;font-weight:900!important;border:1.5px solid #6b6757!important}
.report td{color:#000!important;font-weight:700!important;border:1.5px solid #6b6757!important;background:#fff}
.report td:nth-child(4){color:#0b6b2f!important;font-weight:900!important}
.report-meta{color:#000!important;font-size:15px!important;font-weight:800!important;border-top:3px solid #15803d!important}
.report-status{color:#0b6b2f!important;font-weight:900!important}
.empty-row{color:#333!important}
.stat-card{background:#fff!important;border-color:#9a9686!important}
.stat-card small{color:#000!important;font-size:12px!important;font-weight:800!important}
.stat-card strong{color:#000!important;font-weight:900!important}
.http-report-text{background:#fff!important;color:#000!important;font-weight:700;border:2px solid #9a9686!important}
.small-note,.status-message,.file-status{color:#222!important}
/* ---- DLR report table: box fits the content instead of stretching ---- */
.report{width:fit-content;min-width:min(100%,640px);max-width:100%}
.report table{width:auto;margin-right:auto}
.report td:nth-child(2),.report th:nth-child(2){white-space:nowrap}
.report.no-desc th:nth-child(2),.report.no-desc td:nth-child(2){display:none}
@media(max-width:850px){.report{width:100%;min-width:0}.report table{width:100%}.report td:nth-child(2),.report th:nth-child(2){white-space:normal}}

/* ===== FULL-PAGE FIX: page always fills the whole screen (no side gaps, even inside a GitHub Pages theme) ===== */
html,body{width:100%;max-width:none!important;margin:0!important;padding:0!important;background:#f5f3ec!important;overflow:hidden}
.app{position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%;max-width:none;margin:0;z-index:9000;background:#f5f3ec;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch}
.sidebar{position:sticky;top:0;align-self:flex-start;height:100vh;height:100dvh;overflow-y:auto}
.main{width:100%;min-width:0}
.content{max-width:none!important;width:100%;margin:0!important}
/* ===== MOBILE ===== */
@media(max-width:850px){
  .app{display:block}
  .sidebar{display:none}
  .main{width:100%}
  .content{padding:12px!important}
  .topbar{padding:8px 12px!important}
  .tabs{padding:9px 12px!important;gap:16px!important}
  .clock-wrap{min-width:0!important;width:100%}
  .card-title{padding:9px 12px}
  .card-body{padding:10px 12px}
  .report,.report table{max-width:100%}
  .report{overflow-x:auto}
}
/* ===== UNDER CONSTRUCTION / CONTACT ===== */
.tabs{flex-wrap:wrap;row-gap:8px}
.tabs span{cursor:pointer;white-space:nowrap}
.uc-box{text-align:center;padding:50px 18px!important}
.uc-box h2{margin:8px 0;font-size:24px;color:#15803d}
.uc-icon{font-size:42px}
.contact-body p{margin:8px 0;font-size:15px;overflow-wrap:anywhere}
.contact-body a{color:#15803d;font-weight:bold}
.side-brand{margin:0 4px 22px;padding-bottom:12px;border-bottom:2px solid #15803d;text-align:center}
.side-brand img{width:145px;height:52px;object-fit:contain;object-position:left center;display:block;margin:0 auto}
.side-brand div{margin-top:8px;font-size:13px;font-weight:bold;color:#111}
.home-dashboard{min-height:100vh;min-height:100dvh;padding-bottom:10px!important}
.kpi-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;width:100%;max-width:900px;margin-top:18px}
.kpi{background:#fff;border:1px solid #d6d3c8;border-radius:9px;padding:10px 12px;text-align:left}
.kpi small{display:block;font-size:10px;color:#555;text-transform:uppercase;letter-spacing:.4px}
.kpi b{display:block;font-size:22px;margin-top:4px;color:#111}
.kpi.good b{color:#15803d}.kpi.bad b{color:#dc2626}
.sect-title{width:100%;max-width:900px;margin:22px 0 8px;text-align:left;font-size:13px;font-weight:800;color:#111;border-left:4px solid #15803d;padding-left:8px}
.livedot{color:#dc2626;font-size:10px;margin-left:8px;animation:livepulse 1.2s infinite}
@keyframes livepulse{50%{opacity:.25}}
.gdonuts{display:flex;gap:14px;justify-content:space-around;flex-wrap:wrap}
.gdonut{text-align:center;font-size:11px;font-weight:bold}
.act{font-size:11px;padding:4px 0;border-bottom:1px dashed #d6d3c8;display:flex;gap:8px}
.act span{color:#15803d;font-weight:bold;white-space:nowrap}
.win{font-size:11px;margin-bottom:6px}.win b{display:block;color:#111}
.imgfb{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:14px}
.imgfb>div{background:#fff;border:2px solid #15803d;border-radius:12px;padding:14px;max-width:min(96vw,900px);max-height:92vh;overflow:auto}
.imgfb img{max-width:100%;display:block;border:1px solid #ccc;margin:10px 0}
.home-footer{margin-top:auto;padding-top:24px;font-size:10px;color:#555;text-align:center}

/* ---- bold menu, tabs, buttons, titles, labels ---- */
.nav,.tabs span,.btn,button,.card-title,.page-title,.sect-title,.field label,.upload-box h3,.kpi,.kpi *,.stat-card small,.fname,.fnode,.fpill,.win b,.home-welcome,.brand,.clock-label,.small-note b,.file-status,th,label,select,.tabs .active{font-weight:700!important}

/* 9xxx page: neutral report colours (no yellow) + coloured "done" buttons */
#page-r9 .report th{background:#eef1f6!important;color:#111!important}
#page-r9 .report td,#page-r9 .report td:nth-child(4){color:#111!important;background:#fff!important}
#page-r9 .report-meta{border-top:2px solid #c9d0dc!important}
#page-r9 .btn.done,#page-r9 .btn.secondary.done{background:#dcfce7!important;color:#15803d!important;border:1px solid #86d3a0!important}
#page-r9 .lockbar{display:flex;gap:10px;align-items:center;margin-top:14px;flex-wrap:wrap}

/* 9xxx: report always fills the full width of the page */
#page-r9,#page-r9 .card,#page-r9 .card-body{width:100%;max-width:none}
#r9MnoPreview,#r9IptspPreview{display:block;width:100%;padding:12px}
#page-r9 .report{display:block;width:100%!important;max-width:none!important;min-width:100%;box-sizing:border-box;overflow-x:auto}
#page-r9 .report table{width:100%!important;min-width:100%;table-layout:auto}
#page-r9 .report-meta{width:100%}

/* ===== NEW DASHBOARD (colourful charts + analysis + Drive link) ===== */
#homeDashboard{align-items:stretch!important;justify-content:flex-start!important;text-align:left!important;padding:16px 22px!important;gap:12px;overflow-x:hidden}
.hd-top{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
.hd-top .home-branding{flex-direction:row;width:auto;gap:18px}
.hd-top .home-logo{width:170px;max-height:60px}
.hd-top .home-welcome{margin:0!important}
.hd-top .home-time{min-width:200px;padding:8px 16px;text-align:center}
.hd-top .home-time strong{font-size:20px;margin:2px 0}
.drivebar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#fff;border:2px solid #2563eb;border-radius:12px;padding:9px 14px}
.drivebar a{color:#2563eb;font-weight:700;text-decoration:underline;overflow-wrap:anywhere;flex:1;min-width:140px;font-size:12px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:10px}
.kt{border-radius:12px;color:#fff;padding:11px 14px}
.kt small{display:block;font-size:11px;font-weight:700;opacity:.95;text-transform:uppercase;letter-spacing:.3px}
.kt b{display:block;font-size:27px;margin:3px 0 1px}.kt span{font-size:11px;opacity:.95}
.cgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:12px}
.cc{background:#fff;border:1px solid #d6d3c8;border-top:4px solid var(--a,#2563eb);border-radius:12px;padding:12px;min-width:0}
.cc h4{margin:0 0 9px;font-size:13px}
.pie{display:flex;gap:12px;align-items:center}
.lg{display:flex;align-items:center;gap:6px;font-size:11px;margin:3px 0}
.lg i{width:10px;height:10px;border-radius:3px;flex:none}.lg span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cb{margin-bottom:7px}.cl{display:flex;justify-content:space-between;gap:8px;font-size:11px;margin-bottom:2px}
.ct{height:13px;background:#ece9df;border-radius:7px;overflow:hidden}.ct div{height:100%;border-radius:7px}
.colw{overflow-x:auto}
.ins{display:flex;gap:8px;padding:8px 10px;border-radius:8px;margin-bottom:6px;font-size:12px;line-height:1.5;border-left:5px solid}
.ins.ok{background:#e8f7ee;border-color:#16a34a}.ins.warn{background:#fff5dc;border-color:#f59e0b}.ins.bad{background:#fdeaea;border-color:#dc2626}.ins.info{background:#eaf1ff;border-color:#2563eb}
.wft{width:100%;border-collapse:collapse;font-size:12px;background:#fff;border-radius:10px;overflow:hidden}
.wft th,.wft td{padding:6px 10px;border-bottom:1px solid #e6e3d8;text-align:center}.wft th{background:#eef1f6}.wft td:first-child,.wft th:first-child{text-align:left}
.wft .y{color:#16a34a;font-weight:900}.wft .n{color:#b5b1a2}
.wpb{height:9px;background:#ece9df;border-radius:5px;overflow:hidden;min-width:70px}.wpb div{height:100%;background:linear-gradient(90deg,#2563eb,#16a34a)}
.home-flow{max-width:none!important}
.nav-dropdown{margin:6px 0 10px;padding:8px 10px;border-radius:8px;background:#f3f1e8;color:#111}
.nav-dropdown summary,.tool-dropdown summary{cursor:pointer;font-weight:800;padding:5px 2px}
.nav-dropdown .subnav{margin:4px 0 3px 8px;padding:8px 10px;font-size:12px}
.nav-dropdown .subnav.active{background:#e6efe3}
.tool-dropdown{border:1px solid #d6d3c8;border-radius:10px;padding:12px;background:#fff}
.tool-links{display:flex;flex-wrap:wrap;gap:9px;padding-top:12px}

/* Professional FAQ layout */
.faq-intro{display:flex;align-items:flex-start;gap:14px;padding:18px 20px;border:1px solid #cfd9cf;border-radius:12px;background:linear-gradient(120deg,#edf5ee,#fbfaf6);margin-bottom:16px}
.faq-intro-icon{width:42px;height:42px;flex:0 0 42px;border-radius:11px;background:#15803d;color:#fff;display:grid;place-items:center;font-size:21px;font-weight:bold}
.faq-intro h2{margin:0 0 5px;font-size:18px;color:#111}.faq-intro p{margin:0;color:#4b5563;line-height:1.55}
.faq-toolbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 14px}.faq-search{flex:1;min-width:220px;padding:10px 12px;border:1px solid #bdb9aa;border-radius:8px;background:#fff;color:#111}
.faq-section-title{margin:22px 0 9px;padding:0 0 7px;border-bottom:1px solid #d6d3c8;font-size:14px;letter-spacing:.35px;color:#166534;text-transform:uppercase}
.faq-item{border:1px solid #deddd4;border-radius:9px;background:#fff;margin:8px 0;overflow:hidden}
.faq-item summary{cursor:pointer;list-style:none;padding:13px 15px;font-weight:bold;color:#202b45;display:flex;align-items:center;gap:10px}
.faq-item summary::-webkit-details-marker{display:none}.faq-item summary:after{content:'+';margin-left:auto;font-size:18px;color:#15803d}.faq-item[open] summary:after{content:'−'}
.faq-item summary:before{content:'Q';display:grid;place-items:center;width:23px;height:23px;flex:0 0 23px;border-radius:6px;background:#e6efe3;color:#166534;font-size:11px}
.faq-answer{padding:0 16px 14px 48px;color:#424b57;line-height:1.65}.faq-answer p{margin:0 0 8px}.faq-answer ul,.faq-answer ol{margin:5px 0;padding-left:20px}.faq-answer li{margin:3px 0}.faq-tip{padding:10px 12px;border-left:3px solid #15803d;background:#f1f6f0;border-radius:0 7px 7px 0;margin-top:9px;font-size:12px}
.faq-empty{display:none;padding:16px;text-align:center;color:#666;border:1px dashed #c9c6ba;border-radius:8px}
@media(max-width:600px){.faq-intro{padding:13px}.faq-answer{padding-left:16px}.faq-item summary{padding:11px}}

/* Compact Drive Backup: one narrow vertical row per file, minimal spacing */
.drive-backup-list{display:flex;flex-direction:column;align-items:flex-start;gap:3px;width:100%;max-width:390px}
.drive-backup-item{display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:7px;width:100%;box-sizing:border-box;padding:5px 7px!important;min-height:0;border-radius:6px;background:#fff;margin:0!important}
.drive-backup-item .drive-backup-info{min-width:0;flex:1;overflow-wrap:anywhere;line-height:1.2;font-size:11px}
.drive-backup-item .drive-backup-info small{font-size:9px;color:#687386}
.drive-backup-item{flex-wrap:wrap}.drive-backup-item .btn{flex:0 0 auto;padding:4px 7px;min-height:24px;font-size:10px;white-space:nowrap}
.drive-rowbar{display:block;height:4px;margin-top:3px;border-radius:3px;background:#e5e7eb;overflow:hidden}.drive-rowbar>div{height:100%;width:0;background:#f59e0b;transition:width .25s}
.drive-bar{position:relative;height:16px;margin-top:8px;border-radius:8px;background:#e5e7eb;overflow:hidden}.drive-bar>div{height:100%;width:0;background:linear-gradient(90deg,#16834a,#22c55e);transition:width .25s}.drive-bar:after{content:attr(data-pct);position:absolute;inset:0;display:grid;place-items:center;font-size:10px;font-weight:800;color:#111}
.drive-upload-state{display:inline-block;margin-left:5px;font-size:10px;font-weight:800;white-space:nowrap}
.drive-upload-pending{color:#a16207}.drive-upload-queued{color:#64748b}.drive-backup-item.drive-now{background:#fff8e1;box-shadow:inset 3px 0 0 #f59e0b}.drive-upload-success{color:#16834a}.drive-upload-failed{color:#b42318}
@media(max-width:520px){.drive-backup-list{max-width:100%}.drive-backup-item{gap:5px;padding:5px 6px!important}}
/* Compact page reset controls */
.page-reset-toolbar{display:flex;justify-content:flex-end;align-items:center;margin:0 0 10px;padding:6px 9px;border:1px solid #e1e5eb;border-radius:9px;background:#f8fafc}
.page-reset-toolbar .btn{font-size:11px;padding:5px 10px;min-height:28px}
/* Password visibility controls */
.password-input-wrap{display:flex;gap:7px;align-items:stretch;width:100%}
.password-input-wrap input{flex:1;min-width:0}
.password-toggle{white-space:nowrap;padding:8px 12px;border:1px solid #bdb9aa;border-radius:7px;background:#f7f7f4;color:#263248;font-weight:600;cursor:pointer}
.password-toggle:hover{background:#e9eee8}

/* ===== 9xxx REPORT WIDTH PATCH: use the full available page width ===== */
#page-r9{display:block;width:100%!important;max-width:none!important;min-width:0!important;}
#page-r9 > .card{display:block;width:100%!important;max-width:none!important;min-width:0!important;}
#page-r9 > section.card:has(#r9MnoPreview),
#page-r9 > section.card:has(#r9IptspPreview){
  width: min(92%, 1080px)!important;
  max-width:1080px!important;
  min-width:0!important;
  margin:14px auto 20px!important;
  background:#ffffff!important;
  border:1px solid #cfe3ff!important;
  border-radius:14px!important;
  box-shadow:0 5px 18px rgba(37,99,235,.12)!important;
}
#page-r9 > section.card:has(#r9MnoPreview) .card-title,
#page-r9 > section.card:has(#r9IptspPreview) .card-title{
  background:linear-gradient(90deg,#eaf4ff 0%,#f4faff 55%,#ffffff 100%)!important;
  color:#123b70!important;
  border-bottom:1px solid #d6e8ff!important;
  border-left-color:#2684ff!important;
  padding:10px 16px!important;
  font-size:13px!important;
}
#page-r9 > section.card:has(#r9MnoPreview) .card-body,
#page-r9 > section.card:has(#r9IptspPreview) .card-body{
  background:#ffffff!important;
  padding:14px 16px!important;
}
#page-r9 #r9MnoPreview,
#page-r9 #r9IptspPreview{display:block!important;width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important;padding:12px!important;}
#page-r9 #r9MnoPreview > .report,
#page-r9 #r9IptspPreview > .report{display:block!important;width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important;margin:0!important;}
#page-r9 #r9MnoPreview > .report table,
#page-r9 #r9IptspPreview > .report table{display:table!important;width:100%!important;min-width:100%!important;max-width:none!important;table-layout:auto!important;border-collapse:collapse!important;}
#page-r9 #r9MnoPreview > .report .report-meta,
#page-r9 #r9IptspPreview > .report .report-meta{display:block!important;width:100%!important;box-sizing:border-box!important;}
@media(max-width:850px){
 #page-r9 > section.card:has(#r9MnoPreview),
 #page-r9 > section.card:has(#r9IptspPreview){width:100%!important;max-width:100%!important;margin:10px 0 16px!important;}
 #page-r9 #r9MnoPreview,#page-r9 #r9IptspPreview{overflow-x:auto!important;}
 #page-r9 #r9MnoPreview > .report,#page-r9 #r9IptspPreview > .report{width:100%!important;min-width:100%!important;}
 #page-r9 #r9MnoPreview > .report table,#page-r9 #r9IptspPreview > .report table{min-width:100%!important;}
}


/* ===== 1xxx REPORT CARD: match the clean 9xxx preview card ===== */
#page-r1{display:block;width:100%!important;max-width:none!important;min-width:0!important;}
#page-r1 > section.card:has(#r1MnoPreview),
#page-r1 > section.card:has(#r1IptspPreview){
  display:block;width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important;
  margin:14px 0 20px!important;background:#fff!important;border:1px solid #cfe3ff!important;
  border-radius:14px!important;box-shadow:0 5px 18px rgba(37,99,235,.12)!important;overflow:visible!important;
}
#page-r1 > section.card:has(#r1MnoPreview) .card-title,
#page-r1 > section.card:has(#r1IptspPreview) .card-title{
  background:linear-gradient(90deg,#eaf4ff 0%,#f4faff 55%,#fff 100%)!important;color:#123b70!important;
  border-bottom:1px solid #d6e8ff!important;border-left-color:#2684ff!important;padding:10px 16px!important;font-size:13px!important;
}
#page-r1 > section.card:has(#r1MnoPreview) .card-body,
#page-r1 > section.card:has(#r1IptspPreview) .card-body{background:#fff!important;padding:14px 16px!important;}
#page-r1 #r1MnoPreview,#page-r1 #r1IptspPreview{display:block!important;width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important;padding:12px!important;background:#fff!important;overflow:visible!important;}
#page-r1 #r1MnoPreview > .report,#page-r1 #r1IptspPreview > .report{display:block!important;width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important;margin:0!important;background:#fff!important;overflow:visible!important;}
#page-r1 #r1MnoPreview > .report table,#page-r1 #r1IptspPreview > .report table{display:table!important;width:100%!important;min-width:100%!important;max-width:none!important;table-layout:auto!important;border-collapse:collapse!important;}
@media(max-width:850px){#page-r1 > section.card:has(#r1MnoPreview),#page-r1 > section.card:has(#r1IptspPreview){width:100%!important;max-width:100%!important;margin:10px 0 16px!important;}#page-r1 #r1MnoPreview,#page-r1 #r1IptspPreview{overflow-x:auto!important;}#page-r1 #r1MnoPreview > .report,#page-r1 #r1IptspPreview > .report{width:100%!important;min-width:100%!important;}}

#r9ReporterDisplay,#r1ReporterDisplay{display:none!important}
/* 1xxx report card: no frame line (also in copied image) */
.report.r1-report,#r1MnoPreview .report,#r1IptspPreview .report{border:0!important;box-shadow:none!important;outline:0!important}
/* ===== Maintenance / Tracking / dashboard notice ===== */
.maint-banner{width:100%;box-sizing:border-box;margin:0 0 12px;padding:12px 16px;border:2px solid #f59e0b;background:#fffbeb;color:#78350f;border-radius:12px;text-align:left;display:flex;gap:10px;align-items:flex-start}
.maint-banner b{display:block;margin-bottom:3px}.maint-banner .mt{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.5}.maint-banner small{display:block;margin-top:5px;color:#92400e}
#maintText{width:100%;box-sizing:border-box;min-height:160px;padding:10px;border:1px solid #bdb9aa;border-radius:8px;font:inherit;line-height:1.5}
.trk-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}
.trk-item{border:1px solid #deddd4;border-radius:10px;background:#fff;padding:10px 12px;text-align:left}.trk-item small{display:block;color:#687386;font-size:11px;margin-bottom:3px}.trk-item b{overflow-wrap:anywhere;font-size:14px}
.trk-tag{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:99px;font-size:10px;font-weight:800;background:#dcfce7;color:#166534}.trk-tag.priv{background:#fef3c7;color:#92400e}
.trk-wrap{overflow:auto;max-height:480px;border:1px solid #deddd4;border-radius:10px}
.trk-table{width:100%;border-collapse:collapse;font-size:12px;background:#fff}.trk-table th,.trk-table td{padding:7px 9px;border-bottom:1px solid #e6e3d8;text-align:left;white-space:nowrap}.trk-table th{position:sticky;top:0;background:#eef1f6}
/* ===== v2: brighter report cards ===== */
.report,.dy-report,.mp-report{filter:brightness(1.07) saturate(1.05)}
#page-r9 .report th,#page-r1 .report th{background:#f3f5fb!important}
#page-r9 .report,#page-r1 .report{background:#fff!important}
/* ===== v2: Delay report ===== */
.dy-report,.mp-report{background:#fff;color:#1c2433;padding:26px 28px;width:fit-content;min-width:min(100%,640px);max-width:100%;box-sizing:border-box}
.dy-brand{font:11px/1.4 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.14em;color:#6b7280;text-transform:uppercase}
.dy-report h2,.mp-report h2{font-family:Georgia,serif;font-weight:400;font-size:30px;margin:6px 0 6px;color:#111}
.dy-period{font:13px ui-monospace,Menlo,Consolas,monospace;color:#6b7280;margin-bottom:16px}
.dy-scroll{overflow-x:auto;max-width:100%}
.dy-table{border-collapse:collapse;font:14px ui-monospace,Menlo,Consolas,monospace;width:100%}
.dy-table th,.dy-table td{border:2px solid #d9dcea;padding:10px 12px;text-align:right;background:#fff;white-space:nowrap;color:#111}
.dy-table thead th{background:#f1f3fa;text-align:center;font-weight:700}
.dy-table tbody th{background:#f1f3fa;text-align:left;font-weight:700}
.dy-table .dy-late{color:#c2410c;font-weight:700}
.dy-table .dy-gt{font-weight:700}
.dy-table tr.dy-tot th,.dy-table tr.dy-tot td{background:#eef0f8;font-weight:800;border-top:3px solid #b9bed3}
.dy-ok{color:#15803d;font-weight:800}.dy-hi{color:#c2410c;font-weight:800}
.dy-foot{margin-top:18px;font:14px ui-monospace,Menlo,Consolas,monospace;line-height:1.8;color:#111}
.dy-status{color:#15803d;font-weight:800}
.mp-slot{margin:16px 0 8px;font:700 15px ui-monospace,Menlo,Consolas,monospace;color:#3730a3}
.mp-table td,.mp-table th{text-align:left!important;white-space:normal}
/* ===== v2: MNP page ===== */
.mp-wrap{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:18px;align-items:start}
@media(max-width:900px){.mp-wrap{grid-template-columns:1fr}}
.mp-ta{width:100%;box-sizing:border-box;min-height:300px;padding:14px;border:1px solid #d6d3c8;border-radius:10px;font:12px/1.8 ui-monospace,Menlo,Consolas,monospace;resize:vertical;background:#fff}
.mp-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px}.mp-bar .sp{flex:1}
.mp-chip{font-size:11px;padding:4px 10px;border-radius:99px;background:#eef0f6;color:#475069}
.mp-rule{display:flex;gap:12px;padding:10px 0;border-bottom:1px solid #eceae0;font-size:13px}.mp-rule:last-child{border:0}.mp-rule b{min-width:62px;color:#4f46e5}
.mp-kbd{font:11px ui-monospace,monospace;border:1px solid #cfcbbd;border-radius:5px;padding:2px 7px;background:#fff}
/* ===== v2: A2P Error Analysis ===== */
.a2p-grid{display:grid;grid-template-columns:340px minmax(0,1fr);gap:16px;align-items:start}
@media(max-width:900px){.a2p-grid{grid-template-columns:1fr}}
.a2p-drop{border:2px dashed #b9b5a5;border-radius:12px;padding:18px;text-align:center;background:#fff;margin-bottom:10px}.a2p-drop.on{border-color:#15803d;background:#f0fdf4}
.a2p-item{display:flex;gap:8px;align-items:center;padding:9px;border:1px solid #deddd4;border-radius:10px;background:#fff;margin-top:8px;cursor:pointer}.a2p-item.on{border-color:#15803d;background:#f0fdf4}
.a2p-ic{font-size:22px}.a2p-nm{flex:1;min-width:0}.a2p-nm b{display:block;overflow-wrap:anywhere;font-size:13px}.a2p-nm small{color:#687386;font-size:11px}
.a2p-vh{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 14px;border-bottom:1px solid #e6e3d8;background:#faf8f2}
.a2p-doc{padding:16px;line-height:1.65;overflow:auto;max-height:78vh;background:#fff}.a2p-doc table{border-collapse:collapse}.a2p-doc td,.a2p-doc th{border:1px solid #cfcbbd;padding:5px 8px}.a2p-doc img{max-width:100%}
.a2p-sheet{margin:14px 0 6px;color:#3730a3}.a2p-pdf{width:100%;height:78vh;border:0;background:#fff}
#a2pViewer{border:1px solid #deddd4;border-radius:10px;overflow:hidden;background:#fff;min-height:120px}#a2pViewer:empty{display:none}
mark{background:#fde68a}

/* ===== v3: clearer delay table, logo header, size badge ===== */
.dy-head{display:flex;align-items:center;gap:14px;margin-bottom:10px}.dy-logo{height:54px;max-width:170px;object-fit:contain}
.dy-head strong{display:block;font:800 17px/1.2 Arial,sans-serif;color:#111;letter-spacing:.02em}.dy-head span{display:block;font:700 12px/1.4 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.12em;color:#374151;margin-top:2px}
.dy-report h2,.mp-report h2{font-weight:700;color:#000}
.dy-period{font:700 15px ui-monospace,Menlo,Consolas,monospace;color:#0f172a;background:#fef9c3;border:1.5px solid #facc15;border-radius:6px;display:inline-block;padding:5px 10px;margin-bottom:14px}
.dy-table th,.dy-table td{border:1.5px solid #4b5563!important;font-weight:700;font-size:14px}
.dy-table thead th{background:#3730a3!important;color:#fff!important}
.dy-table tbody th{background:#e0e7ff!important;color:#1e1b4b!important}
.dy-table tbody tr:nth-child(even) td{background:#f8fafc}
.dy-table .dy-gt{background:#fef3c7!important}
.dy-table .dy-late{color:#c2410c!important;background:#ffedd5!important}
.dy-table tr.dy-tot th,.dy-table tr.dy-tot td{background:#fde68a!important;color:#111!important;border-top:3px solid #111!important}
.dy-foot{font-weight:700}.dy-status{background:#dcfce7;border-radius:5px;padding:1px 8px}
.drive-size{display:inline-block;margin-left:6px;padding:2px 9px;border-radius:99px;background:#e0e7ff;color:#3730a3;font-size:12px;font-weight:800}
.a2p-up{display:inline-block;padding:6px 12px;border-radius:8px;background:#dcfce7;color:#166534;font-weight:800}

/* ===== v4: welcome in logo colours, bright 1xxx report ===== */
.home-welcome .hw-a{color:#f05a28!important}.home-welcome .hw-b{color:#1e4fa3!important}.home-welcome{font-weight:800!important}
.x1 h2{font-family:Georgia,serif;font-size:32px;font-weight:700;color:#000!important;margin:6px 0 6px}
.x1-period{display:inline-block;font:700 15px ui-monospace,Menlo,Consolas,monospace;color:#000;background:#fef9c3;border:1.5px solid #facc15;border-radius:6px;padding:5px 10px;margin-bottom:14px}
#page-r1 .report.x1,.report.x1{background:#fff!important;border:0!important;padding:26px 28px}
#page-r1 .report.x1 table.x1-table{width:auto!important;min-width:0!important;border-collapse:collapse!important;font:700 14px ui-monospace,Menlo,Consolas,monospace}
#page-r1 .report.x1 .x1-table th,#page-r1 .report.x1 .x1-table td{border:1.5px solid #4b5563!important;padding:9px 12px!important;color:#000!important;font-weight:800!important;background:#fff!important;text-align:center;white-space:nowrap}
#page-r1 .report.x1 .x1-table thead th{background:#d9dffa!important}
#page-r1 .report.x1 .x1-table thead tr:nth-child(2) th,#page-r1 .report.x1 .x1-table th.sub{background:#eceffd!important}
#page-r1 .report.x1 .x1-table tbody th{background:#eceffd!important;text-align:left}
#page-r1 .report.x1 .x1-table td.n{text-align:right}
#page-r1 .report.x1 .x1-table td.gt{background:#fff7d6!important}
#page-r1 .report.x1 .x1-table tr.tot th,#page-r1 .report.x1 .x1-table tr.tot td{background:#fde68a!important;border-top:3px solid #000!important}
.x1 .x1-table small{display:block;font-weight:600;font-size:10px;color:#1f2937;max-width:150px;white-space:normal}
.x1-foot{margin-top:18px;font:700 15px/1.9 ui-monospace,Menlo,Consolas,monospace;color:#000}.x1-status{color:#15803d;background:#dcfce7;border-radius:5px;padding:1px 8px;font-weight:800}

/* 1xxx header: no rowspan (html2canvas dropped rowspan header text); cells are joined visually */
#page-r1 .report.x1 .x1-table thead th.x1-c,#page-r1 .report.x1 .x1-table thead th.x1-gt{background:#d9dffa!important;vertical-align:middle}
#page-r1 .report.x1 .x1-table thead tr:nth-child(2) th.sub{background:#eceffd!important}
/* ===== v5: compact preview cards ===== */
#page-r1 .report.x1 .x1-table th,#page-r1 .report.x1 .x1-table td{padding:4px 8px!important;line-height:1.25!important;font-size:12px!important}
#page-r1 .report.x1{padding:16px 18px!important}#page-r1 .report.x1 h2{font-size:24px!important;margin:4px 0!important}
#page-r1 .x1 .dy-logo{height:40px}#page-r1 .x1 .dy-head{margin-bottom:6px}#page-r1 .x1 .dy-head strong{font-size:14px}#page-r1 .x1 .dy-head span{font-size:10px}
#page-r1 .x1-period{font-size:12px;padding:3px 8px;margin-bottom:8px}.x1 .x1-table small{font-size:9px;max-width:110px}
#page-r1 .x1-foot{margin-top:8px;font-size:13px;line-height:1.5}
/* v6: header cells are joined without rowspan so the text always renders in the copied image */
#page-r1 .report.x1 .x1-table thead th.x1-top{border-bottom:0!important}
#page-r1 .report.x1 .x1-table thead th.x1-bot{border-top:0!important}
#page-r1 .report.x1 .x1-table thead tr:nth-child(2) th.x1-c,#page-r1 .report.x1 .x1-table thead tr:nth-child(2) th.x1-gt{background:#d9dffa!important;vertical-align:middle;font-size:13px!important}
#page-r9 .report th,#page-r9 .report td{padding:4px 8px!important;line-height:1.25!important;font-size:12px!important}
#page-r9 .report{padding:14px 16px!important}#page-r9 .report h2{font-size:22px!important;margin:4px 0!important}
#page-r9 .report-meta{margin-top:8px!important;line-height:1.5!important}
</style>

<style id="v3-style">
/* generate button turns green */
.btn.gen-done,.btn.secondary.gen-done{background:#16834a!important;color:#fff!important;border:1px solid #0f6b3a!important}
.btn.gen-done::after{content:" ✓"}
/* maintenance watermark example */
.maint-wm{position:relative}
.maint-wm textarea{width:100%;min-height:150px;background:transparent;position:relative;z-index:1}
.maint-wm::after{content:attr(data-wm);position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;text-align:center;padding:22px 34px;font-size:17px;font-weight:700;line-height:1.5;color:rgba(32,43,69,.17);transform:rotate(-4deg);pointer-events:none;user-select:none}
.maint-wm.has::after{display:none}
/* central control */
.cc-dot{display:inline-grid;place-items:center;min-width:18px;height:18px;border-radius:9px;font-size:10px;font-weight:800;margin-left:4px;color:#fff;background:#b91c1c;vertical-align:middle;padding:0 3px}
.cc-dot.on{background:#16834a}.cc-dot.pending{background:#d97706}
.cc-status{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:16px 18px;border-radius:12px;border:2px solid #b91c1c;background:#fef2f2;margin-bottom:14px}
.cc-status.on{border-color:#16834a;background:#ecfdf3}.cc-status.pending{border-color:#d97706;background:#fffbeb}
.cc-badge{font-size:15px;font-weight:800;padding:7px 14px;border-radius:99px;color:#fff;background:#b91c1c}
.cc-status.on .cc-badge{background:#16834a}.cc-status.pending .cc-badge{background:#d97706}
.cc-legend{display:flex;gap:8px;flex-wrap:wrap;margin-left:auto}.cc-legend span{font-size:12px;padding:4px 10px;border-radius:99px;background:#fff;border:1px solid #d6d3c8}
.cc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:14px}
.cc-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center}
.cc-in{width:100%;box-sizing:border-box;padding:10px;border:1px solid #bdb9aa;border-radius:8px;font-size:13px}
.cc-ok{color:#166534;font-weight:800}.cc-bad{color:#b91c1c;font-weight:800}
.cc-code{width:100%;height:150px;font:11px/1.4 ui-monospace,Menlo,Consolas,monospace;padding:8px;box-sizing:border-box;border:1px solid #d6d3c8;border-radius:8px}
/* MNP redesign */
#page-mnp .mp2-hero{display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap;padding:22px 26px;border-radius:16px;margin-bottom:16px;color:#fff;background:linear-gradient(120deg,#0f172a 0%,#1e1b4b 55%,#312e81 100%);position:relative;overflow:hidden}
#page-mnp .mp2-hero::after{content:"";position:absolute;right:-40px;top:-60px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(250,204,21,.35),transparent 70%)}
#page-mnp .mp2-eyebrow{font-size:11px;letter-spacing:2.5px;color:#facc15;font-weight:800}
#page-mnp .mp2-hero h2{margin:4px 0 4px;font-size:28px;color:#fff}
#page-mnp .mp2-hero p{margin:0;color:#c7d2fe;font-size:13px}
#page-mnp .mp2-steps{display:flex;gap:8px;position:relative;z-index:1}
#page-mnp .mp2-steps span{padding:8px 14px;border-radius:99px;font-size:12px;font-weight:700;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25)}
#page-mnp .mp2-steps span.on{background:#facc15;color:#1e1b4b;border-color:#facc15}
#page-mnp .mp-wrap{grid-template-columns:minmax(0,1fr) 320px}
#page-mnp .mp2-console{border-radius:14px;overflow:hidden;border:1px solid #1e293b;background:#0f172a;box-shadow:0 8px 24px rgba(15,23,42,.18)}
#page-mnp .mp2-bar{display:flex;align-items:center;gap:7px;padding:10px 14px;background:#1e293b;color:#94a3b8;font:12px ui-monospace,Menlo,Consolas,monospace}
#page-mnp .mp2-bar i{width:11px;height:11px;border-radius:50%;display:inline-block}
#page-mnp .mp2-bar i:nth-child(1){background:#ef4444}#page-mnp .mp2-bar i:nth-child(2){background:#f59e0b}#page-mnp .mp2-bar i:nth-child(3){background:#22c55e}
#page-mnp .mp2-bar em{margin-left:auto;font-style:normal;color:#64748b}
#page-mnp .mp-ta,#page-mnp textarea.mp-ta{border:0!important;border-radius:0!important;background:#0f172a!important;color:#a7f3d0!important;min-height:330px;outline:none;caret-color:#facc15;display:block}#page-mnp .mp-wrap{margin-bottom:16px}
#page-mnp .mp-ta::placeholder{color:#475569}
#page-mnp .mp2-foot{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:12px 14px;background:#111c33;border-top:1px solid #1e293b}
#page-mnp .mp2-foot .mp-chip{background:#1e293b;color:#94a3b8}
#page-mnp .mp2-foot .sp{flex:1}
#page-mnp .mp2-foot .btn{background:#facc15;color:#1e1b4b;border:0;font-weight:800}
#page-mnp .mp2-foot .btn.secondary{background:#1e293b;color:#cbd5e1}
#page-mnp .mp2-rules{display:grid;gap:10px}
#page-mnp .mp2-rule{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:12px;background:#fff;border:1px solid #e5e7f2;border-left:5px solid var(--c,#6366f1)}
#page-mnp .mp2-rule .ic{font-size:20px;line-height:1}#page-mnp .mp2-rule b{display:block;font-size:13px;color:#1e1b4b}#page-mnp .mp2-rule span{font-size:12px;color:#5b6478}
#page-mnp .mp2-tip{margin-top:10px;font-size:12px;color:#5b6478;text-align:center}
.a2p-tbl{border-collapse:collapse;width:100%;font-size:13px}.a2p-tbl th,.a2p-tbl td{border:1px solid #cfd4e2;padding:7px 9px;vertical-align:top;text-align:left}.a2p-tbl th{background:#e8ecfb;position:sticky;top:0}.a2p-tbl tr:nth-child(even) td{background:#fafbff}.a2p-tbl td div{margin:1px 0}
</style>
<style id="dy-light">
.dy-report{filter:none!important}
.dy-report .dy-head strong{color:#0b1b4d}.dy-report .dy-head span{color:#2f5fd0}
.dy-report h2{color:#06102b!important}
.dy-report .dy-period{background:none!important;border:0!important;padding:0!important;color:#33415c!important;display:block}
.dy-report .dy-table th,.dy-report .dy-table td{border:1.5px solid #c5d6f2!important;color:#06102b}
.dy-report .dy-table thead th,.dy-report .dy-table tbody th{background:#e8f1ff!important;color:#06102b!important}
.dy-report .dy-table tbody td,.dy-report .dy-table .dy-gt{background:#fff!important}
.dy-report .dy-table .dy-late{color:#e8590c!important}
.dy-report .dy-table tr.dy-tot th,.dy-report .dy-table tr.dy-tot td{background:#e8f1ff!important;color:#06102b!important;border-top:1.5px solid #c5d6f2!important}
.dy-report .dy-table .dy-ok{color:#07903f}.dy-report .dy-table .dy-hi{color:#e8590c}
.dy-report .dy-status{background:none;color:#07903f;padding:0}
</style>


<style id="v13-ui">
/* sidebar account card */
.sidebar{display:flex;flex-direction:column;padding-bottom:0!important}
.sidebar>*{flex-shrink:0}
.side-user{position:sticky;bottom:0;margin:auto -6px 0;display:flex;align-items:center;gap:7px;padding:9px 8px;margin-bottom:0;background:#eef0f8;border:1px solid #d9dcea;border-radius:12px 12px 0 0;z-index:2}
.su-av{width:32px;height:32px;flex:0 0 32px;border-radius:50%;background:#2a2a72;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800}
.su-txt{min-width:0;flex:1;display:flex;flex-direction:column}.su-txt b,.su-txt span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.su-txt b{font-size:12.5px;color:#111}.su-txt span{font-size:10.5px;color:#5b6478}
.su-conn{flex:0 0 auto;font-size:11px;line-height:1;cursor:default;user-select:none;display:inline-block}
@keyframes suSpin{to{transform:rotate(360deg)}}
@keyframes suFlip{0%,35%{transform:rotate(0)}65%,100%{transform:rotate(180deg)}}
@keyframes suOrbit{from{transform:rotate(0) translateX(2.5px) rotate(0)}to{transform:rotate(360deg) translateX(2.5px) rotate(-360deg)}}
@keyframes suPop{0%{transform:scale(.4)}60%{transform:scale(1.4)}100%{transform:scale(1)}}
.su-proc{animation:suSpin 1s linear infinite}.su-pend{animation:suFlip 1.6s ease-in-out infinite}.su-search{animation:suOrbit 1.1s linear infinite}.su-ok{animation:suPop .5s ease-out}
@media(prefers-reduced-motion:reduce){.su-proc,.su-pend,.su-search,.su-ok{animation:none}}
.pf-badge{margin-left:10px;padding:2px 9px;border-radius:999px;border:1px solid #d6d3c8;background:#f8fafc;font-size:11.5px;font-weight:700}.pf-badge.on{background:#f0fdf4;border-color:#16a34a;color:#166534}.pf-badge.off{background:#fef2f2;border-color:#dc2626;color:#991b1b}
.su-btn{flex:0 0 26px;height:26px;padding:0;border:1px solid #cfd3e4;border-radius:7px;background:#fff;cursor:pointer;font-size:13px;line-height:1}
.su-out{color:#c1272d;font-weight:800}
@media(max-width:850px){.sidebar{display:flex!important;width:auto;position:fixed!important;left:8px;right:8px;bottom:8px;top:auto;height:auto!important;padding:0!important;border:0;background:none!important;z-index:50;overflow:visible!important}.sidebar>*:not(.side-user){display:none!important}.side-user{position:static;margin:0;border-radius:12px;width:100%;box-sizing:border-box}.app{padding-bottom:62px}}
/* smaller clock */
.topbar .clock-wrap{padding:3px 9px!important;min-width:140px!important;border-width:1px!important;border-radius:9px}
.topbar .clock-wrap .clock-label{font-size:8px!important;margin:0!important;letter-spacing:1px}
.topbar .clock-wrap .clock-main{font-size:13px!important;line-height:1.3}
.topbar .clock-wrap .clock-sub{font-size:9px!important;margin:0!important;line-height:1.3}
.home-time .clock-wrap,.home-time.clock-wrap{padding:5px 11px!important;min-width:160px!important}
.home-time .clock-main{font-size:16px!important}.home-time .clock-sub{font-size:10px!important;margin-top:1px!important}
/* 9xxx / 1xxx: name column only as wide as its text */
#page-r9 .report table tr>*:first-child,#driveR9MnoPreview table tr>*:first-child,#driveR9IptspPreview table tr>*:first-child{width:1%;white-space:nowrap;padding-right:18px}
/* DLR: company and department under the logo */
#mnoReport .report-header,#iptspReport .report-header{flex-direction:column;align-items:flex-start!important;gap:8px!important}
/* sign-in: compact, logo colours */
#itblAuth{background:radial-gradient(circle at 12% 15%,rgba(238,90,42,.55),transparent 45%),radial-gradient(circle at 88% 12%,rgba(193,39,45,.45),transparent 42%),radial-gradient(circle at 85% 90%,rgba(27,117,188,.6),transparent 50%),linear-gradient(135deg,#3a2c6e,#1f2060)!important}
#itblAuth .au-card{width:min(92vw,310px)!important;padding:14px 18px!important;border:0!important;border-top:4px solid #ee5a2a!important;border-radius:12px;margin:auto}
#itblAuth .au-logo{height:36px!important;margin-bottom:5px!important}
#itblAuth h2{font-size:15px!important;color:#2a2a72!important}
#itblAuth .au-sub{font-size:11px!important;margin-bottom:6px!important}
#itblAuth label{font-size:11px!important;margin:5px 0 2px!important}
#itblAuth input:not([type=checkbox]){padding:6px 8px!important;font-size:12.5px!important}
#itblAuth .password-toggle{padding:4px 8px!important;font-size:11px!important;min-height:0!important}
#itblAuth .au-btn{background:#2a2a72!important;padding:8px!important;font-size:12.5px!important;margin-top:6px!important}
#itblAuth .au-btn.sec{background:#fff!important;color:#2a2a72!important;border:1.5px solid #2a2a72!important}
#itblAuth .au-link{color:#1b75bc!important}
#itblAuth .au-msg{min-height:14px!important;margin:4px 0 0!important}
/* live status */
.pf-live{display:flex;flex-wrap:wrap;gap:8px}.pf-dot{padding:7px 11px;border-radius:999px;border:1px solid #d6d3c8;background:#f8fafc;font-size:12px;font-weight:700}
.pf-dot.on{background:#f0fdf4;border-color:#16a34a;color:#166534}.pf-dot.off{background:#fef2f2;border-color:#dc2626;color:#991b1b}
</style>

<style id="v14-ui">
.side-user .su-out{background:#d62828;border-color:#d62828;color:#fff;flex-basis:32px;height:28px;display:flex;align-items:center;justify-content:center}
.side-user .su-out:hover{background:#a4161a}
#mnoReport .summary,#iptspReport .summary{margin:14px 0 4px}
/* A2P: full width */
#page-a2pfaq .a2p-grid{display:block}
#page-a2pfaq .a2p-doc{max-height:none;overflow-x:auto}
#page-a2pfaq .a2p-tbl{width:100%}
#page-a2pfaq .a2p-tbl th{background:#2a2a72;color:#fff}
/* MNP report: logo colours */
.mp-report{filter:none!important;background:linear-gradient(135deg,#fff1ea 0%,#ffffff 38%,#ffffff 62%,#e8f2fb 100%)!important;border-top:6px solid #ee5a2a;border-bottom:6px solid #1b75bc}
.mp-report h2{color:#2a2a72!important}
.mp-report .dy-head strong{color:#2a2a72!important}.mp-report .dy-head span{color:#c1272d!important}
.mp-report .mp-slot{color:#c1272d}
.mp-report .dy-table th,.mp-report .dy-table td{border:1.5px solid #bcd3ea!important}
.mp-report .dy-table thead th{background:#2a2a72!important;color:#fff!important}
.mp-report .dy-table tbody th{background:#e8f2fb!important;color:#2a2a72!important}
.mp-report .dy-table tbody td{background:#fff!important}
/* Profile page: logo colours */
#page-profile{background:linear-gradient(135deg,#fde3d8 0%,#f1e6f3 45%,#d9ebf9 100%)}
#page-profile .card{background:#fff!important;border:1px solid #cfd3ea!important}
#page-profile .card-title{background:linear-gradient(90deg,#2a2a72,#1b75bc)!important;color:#fff!important;border-left:6px solid #ee5a2a!important}
#page-profile .card-body{background:#fff!important}
#page-profile .btn:not(.secondary){background:#2a2a72!important;border-color:#2a2a72!important;color:#fff!important}
#page-profile .card-title .btn{background:#fff!important;color:#2a2a72!important}
</style>

<style id="v15-ui">
.btn.http-done,.btn.secondary.http-done{background:#16a34a!important;color:#fff!important;border-color:#16a34a!important}
</style>
</head>
<body>
<div class="app">

<aside class="sidebar">
    <div class="side-brand"><img data-logo alt="Infozillion Teletech BD logo"></div>
    <div class="nav active" data-view="dashboard" onclick="showDashboard()">🏠 Dashboard</div>
    <div class="nav" data-view="summary" onclick="showPage('summary')">📊 Daily Operational Summary</div>
    <details class="nav-dropdown" open><summary>🧰 Report Tools</summary>
      <div class="nav subnav" data-view="r9" onclick="showPage('r9')">🚨 9xxx Report</div>
      <div class="nav subnav" data-view="r1" onclick="showPage('r1')">🔢 1xxx Report</div>
      <div class="nav subnav" data-view="http" onclick="switchReportTab('http')">🌐 4xx/5xx Report</div>
      <div class="nav subnav" data-view="dlr" onclick="switchReportTab('dlr')">📨 DLR Report</div>
      <div class="nav subnav" data-view="delay" onclick="showPage('delay')">⏱️ Delay Report</div>
    </details>
    <div class="nav" data-view="mnp" onclick="showPage('mnp')">🔄 MNP Status Report</div>
    <div class="nav" data-view="drive" onclick="showPage('drive')">☁️ Drive Tool</div>
    <div class="nav" data-view="maintenance" onclick="showPage('maintenance')">🛠️ Maintenance</div>
    <div class="nav" data-view="tracking" onclick="showPage('tracking')">📡 Tracking</div>
    <div class="nav" data-view="a2pfaq" onclick="showPage('a2pfaq')">📚 A2P Error Analysis</div>
    <div class="nav" data-view="central" onclick="showPage('central')">🎛️ Central Control <span id="ccDot" class="cc-dot" title="Central sync status"></span></div>
    <div class="nav" data-view="others" onclick="showPage('others')">❓ FAQ</div>
    <div class="nav" data-view="contact" onclick="showPage('contact')">☎️ Contact</div>
    <div class="side-user">
      <div class="su-av" id="suAv">U</div>
      <div class="su-txt"><b id="suName">User</b><span id="suMail"></span></div>
      <button type="button" class="su-btn nav-profile" title="Profile Settings" aria-label="Profile Settings" onclick="showPage('profile')">⚙️</button>
      <span id="suConn" class="su-conn su-search" title="Checking server…">🔍</span>
      <button type="button" class="su-btn su-out" title="Log out" aria-label="Log out" onclick="itblLogout()"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4H5v16h5"/><path d="M15 8l4 4-4 4"/><path d="M19 12H9"/></svg></button>
    </div>
</aside>

<div class="main">
<header class="topbar">
    <div>Dashboard / <strong>DLR Report</strong></div>
    <div class="clock-wrap">
        <span class="clock-label">BANGLADESH TIME · UTC+6</span>
        <div class="clock-main" id="clock12">--:--:-- --</div>
        <span class="clock-sub" id="clock24">--:--:--</span>
        <span class="clock-sub" id="clockDate"></span>
    </div>
</header>

<div class="tabs">
    <span data-tab="summary" onclick="showPage('summary')">📊 Daily Operational Summary</span><span data-tab="r9" onclick="showPage('r9')">🚨 9xxx Report</span><span data-tab="r1" onclick="showPage('r1')">🔢 1xxx Report</span>
    <span id="tabHttp" onclick="switchReportTab('http')">🌐 4xx/5xx Report</span><span id="tabDLR" class="active" onclick="switchReportTab('dlr')">📨 DLR Report</span>
    <span data-tab="delay" onclick="showPage('delay')">⏱️ Delay Report</span><span data-tab="mnp" onclick="showPage('mnp')">🔄 MNP Status Report</span><span data-tab="drive" onclick="showPage('drive')">☁️ Drive Tool</span><span data-tab="profile" onclick="showPage('profile')">👤 Profile</span><span data-tab="maintenance" onclick="showPage('maintenance')">🛠️ Maintenance</span><span data-tab="tracking" onclick="showPage('tracking')">📡 Tracking</span><span data-tab="a2pfaq" onclick="showPage('a2pfaq')">📚 A2P Error Analysis</span><span data-tab="central" onclick="showPage('central')">🎛️ Central Control</span><span data-tab="others" onclick="showPage('others')">❓ FAQ</span><span data-tab="contact" onclick="showPage('contact')">Contact</span>
</div>

<section id="homeDashboard" class="home-dashboard">
  <div class="hd-top">
    <div class="home-branding"><p class="home-welcome"><span class="hw-a">Welcome to</span> <span class="hw-b">Infozillion Teletech BD Ltd.</span></p></div>
    <div class="home-time"><span class="clock-label">BANGLADESH TIME · UTC+6</span><strong id="homeClock12">--:--:-- --</strong><span id="homeClock24">--:--:--</span><span id="homeClockDate"></span></div>
  </div>
  <div class="maint-banner" id="maintBanner" style="display:none"></div>
  <div class="kpis" id="homeKpis"></div>
  <div class="sect-title">Main Topics — Charts<span class="livedot">● LIVE</span></div>
  <div class="cgrid" id="homeGraphs"></div>
  <div class="sect-title">Analysis</div>
  <div class="cc" style="--a:#7c3aed" id="homeAnalysis"></div>
  <div class="sect-title">Workflow Status</div>
  <div class="home-flow" id="flowHome" style="margin-top:0"></div>
  <div class="sect-title">Live Tracking<span class="livedot">● LIVE</span></div>
  <div id="homeTracking" class="ht-card"></div>
  <footer class="home-footer">© 2027 Ferdous Rahman, Senior Engineer, Service Assurance Department · Infozillion Teletech BD Ltd.</footer>
</section>

<!-- DAILY OPERATIONAL SUMMARY -->
<main class="content extra-page" id="page-summary" data-title="Daily Operational Summary" style="display:none">
 <section class="card"><div class="card-title">Report Tools</div><div class="card-body">
 <details class="tool-dropdown" open><summary>Open Report Generator</summary><div class="tool-links">
 <button class="btn" onclick="showPage('r9')">9xxx Report</button>
 <button class="btn" onclick="showPage('r1')">1xxx Report</button>
 <button class="btn" onclick="switchReportTab('http')">4xx/5xx Report</button>
 <button class="btn" onclick="switchReportTab('dlr')">DLR Report</button>
 <button class="btn" onclick="showPage('delay')">Delay Report</button>
 </div></details><p class="small-note">Select a report tool from the dropdown to open its generator.</p>
 </div></section>
</main>

<!-- 9XXX REPORT -->

<main class="content extra-page" id="page-r9" data-title="9xxx Report" style="display:none">
<div class="page-reset-toolbar"><button class="btn small secondary" type="button" onclick="resetCurrentPage()">🔄 Reset Page</button></div>
<section class="card"><div class="card-title"><span>Report Prepared By</span><button class="btn small" onclick="saveSettings()">Save Names</button></div><div class="card-body"><div class="reporter-grid" id="r9ReporterGrid"></div><p class="small-note">Select the person who prepared the report. Names are saved automatically.</p><div id="r9ReporterDisplay">Report Prepared By: Not selected</div></div></section><section class="card"><div class="card-title"><span>Report Status</span><button class="btn small" onclick="r9SaveStatuses()">Save</button></div><div class="card-body grid"><div class="field"><label>9xx MNO Report Status (editable, default: Normal)</label><input id="r9MnoReportStatus" value="Normal" placeholder="Normal / Resolved / Monitoring" onchange="r9SaveStatuses()"></div><div class="field"><label>9xx IPTSP Report Status (editable, default: Normal)</label><input id="r9IptspReportStatus" value="Normal" placeholder="Normal / Resolved / Monitoring" onchange="r9SaveStatuses()"></div></div></section>
<section class="card"><div class="card-title" style="justify-content:flex-start"><button class="btn small secondary" onclick="r9ToggleSettings()">View Settings (Report Type / CSV Columns / Mapping) 🔒</button><span>Upload 9xxx CSV Files</span></div>
<div id="r9Settings" style="display:none;padding:14px;border-bottom:1px solid #ddd">
<h3 style="margin:0 0 10px">View Settings (Report Type / CSV Columns / Mapping)</h3>
<div class="grid">
<div class="field"><label>Report Type</label><select id="r9ReportType" style="width:100%;padding:9px"><option value="matrix">Client × Response Code (pivot table)</option><option value="summary">Response Code Summary (code, message, solution, count)</option></select></div>
<div class="field"><label>Show mapping message under code headers (pivot)</label><select id="r9ShowDesc" style="width:100%;padding:9px"><option value="yes">Yes</option><option value="no" selected>No</option></select></div>
</div>
<h4 style="margin:14px 0 8px">CSV Columns (header names in your CSV)</h4>
<div class="grid">
<div class="field"><label>Client column</label><input id="r9ColClient" placeholder="clientId"></div>
<div class="field"><label>Response code column</label><input id="r9ColCode" placeholder="a2pResponseCode"></div>
<div class="field"><label>Timestamp column</label><input id="r9ColTime" placeholder="@timestamp"></div>
<div class="field"><label>High count threshold (client Grand Total, 9xxx + 1xxx)</label><input id="r9HighLimit" type="number" min="1" placeholder="1000"></div>
</div>
<h4 style="margin:14px 0 8px">Mapping (one per line: <code>code = message | solution</code>)</h4>
<textarea id="r9Mapping" rows="14" style="width:100%;font-family:monospace;font-size:12px;padding:8px;box-sizing:border-box"></textarea>
<div class="actions" style="margin-top:10px"><button class="btn" onclick="r9SaveCfg()">Save Settings</button><button class="btn secondary" onclick="r9ResetMap()">Reset Mapping to Default</button></div>
<div id="r9CfgStatus" class="small-note"></div>
</div>
<div class="card-body upload-grid">
<div class="upload-box"><h3>9xxx MNO</h3><input type="file" id="r9MnoFile" accept=".csv" onchange="r9Load('mno')"><div class="file-status" id="r9MnoStatus">No file selected</div><div class="flow-wrap r9-upload-flow" id="r9MnoLiveFlow"></div><div class="actions"><button class="btn" onclick="r9Generate('mno')">Generate MNO</button><button class="btn secondary" onclick="r9CopyImage('mno')">Copy MNO Image</button><button class="btn secondary" id="r9MnoDownloadGeneratedBtn" onclick="r9DownloadGeneratedCSV('mno')">↓ Download Original CSV</button><button class="btn secondary" onclick="r9CopyText('mno')">📋 Copy Text</button></div><div id="r9MnoUploadStatus" class="small-note"></div></div>
<div class="upload-box"><h3>9xxx IPTSP</h3><input type="file" id="r9IptspFile" accept=".csv" onchange="r9Load('iptsp')"><div class="file-status" id="r9IptspStatus">No file selected</div><div class="flow-wrap r9-upload-flow" id="r9IptspLiveFlow"></div><div class="actions"><button class="btn" onclick="r9Generate('iptsp')">Generate IPTSP</button><button class="btn secondary" onclick="r9CopyImage('iptsp')">Copy IPTSP Image</button><button class="btn secondary" id="r9IptspDownloadGeneratedBtn" onclick="r9DownloadGeneratedCSV('iptsp')">↓ Download Original CSV</button><button class="btn secondary" onclick="r9CopyText('iptsp')">📋 Copy Text</button></div><div id="r9IptspUploadStatus" class="small-note"></div></div></div>
<div class="card-body" style="border-top:1px solid #e2dfd3"><div class="grid">
<div class="field" style="grid-column:1/-1"><label>Auto-Renamed CSV File Names (Based on CSV Timestamp)</label><textarea id="r9AutoNames" rows="2" readonly placeholder="Upload MNO and/or IPTSP CSV — filenames use the earliest CSV timestamp (Bangladesh time); current time is used if no timestamp is readable"></textarea><p class="small-note">Naming format: X9_M_YYYYMMDD_HH.csv (MNO) · X9_I_YYYYMMDD_HH.csv (IPTSP)</p></div></div>
</div>
<div class="field" style="margin-top:14px"><label>Google Drive Destination Folder Link (editable)</label><input id="r9DriveFolderLink" type="url" placeholder="Paste Google Drive folder link here"><p class="small-note">Change this link whenever needed. Upload will use this folder. The link is saved in this browser.</p></div><input type="hidden" id="r9DriveEndpoint"></section>
<section class="card"><div class="card-title">9xxx MNO Report Preview</div><div class="card-body" id="r9MnoPreview">Upload MNO CSV to preview.</div></section>
<section class="card"><div class="card-title">9xxx IPTSP Report Preview</div><div class="card-body" id="r9IptspPreview">Upload IPTSP CSV to preview.</div></section>
</main>
<!-- 1XXX REPORT -->
<main class="content extra-page" id="page-r1" data-title="1xxx Report" style="display:none">
 <div class="page-reset-toolbar"><button class="btn small secondary" type="button" onclick="resetCurrentPage()">🔄 Reset Page</button></div>
 <section class="card"><div class="card-title"><span>Report Prepared By</span><button class="btn small" onclick="r1SaveReporter()">Save Names</button></div><div class="card-body"><div class="reporter-grid" id="r1ReporterGrid"></div><p class="small-note">Select the person who prepared the report. Names are saved automatically.</p><div id="r1ReporterDisplay">Report Prepared By: Not selected</div></div></section>
 <section class="card"><div class="card-title"><span>Report Status</span><button class="btn small" onclick="r1SaveStatuses()">Save</button></div><div class="card-body grid"><div class="field"><label>1xx MNO Report Status (default Normal; High Alert only if a client count is above the threshold)</label><input id="r1MnoReportStatus" value="Normal" placeholder="Normal / Resolved / Monitoring" onchange="r1SaveStatuses()"></div><div class="field"><label>1xx IPTSP Report Status (default Normal; High Alert only if a client count is above the threshold)</label><input id="r1IptspReportStatus" value="Normal" placeholder="Normal / Resolved / Monitoring" onchange="r1SaveStatuses()"></div><p class="small-note" id="r1StatusWhy" style="grid-column:1/-1;margin:0"></p></div></section>
 <section class="card"><div class="card-title" style="justify-content:flex-start"><button class="btn small secondary" onclick="r1ToggleSettings()">View Settings (Report Type / CSV Columns / Mapping) 🔒</button><span>Upload 1xxx CSV Files</span></div>
  <div id="r1Settings" style="display:none;padding:14px;border-bottom:1px solid #ddd">
   <h3 style="margin:0 0 10px">1xxx Settings — MNO &amp; IPTSP</h3>
   <div class="grid"><div class="field"><label>Report Type</label><select id="r1ReportType" style="width:100%;padding:9px"><option value="matrix">Client × Response Code (pivot table)</option><option value="summary">Response Code Summary (code, message, count)</option></select></div><div class="field"><label>Show mapping message under code headers</label><select id="r1ShowDesc" style="width:100%;padding:9px"><option value="yes">Yes</option><option value="no">No</option></select></div></div>
   <h4 style="margin:14px 0 8px">CSV Columns (header names in your CSV)</h4><div class="grid"><div class="field"><label>Client column</label><input id="r1ColClient" value="clientId"></div><div class="field"><label>Response code column</label><input id="r1ColCode" value="ansResponseCode"></div><div class="field"><label>Timestamp column</label><input id="r1ColTime" value="@timestamp"></div><div class="field"><label>Gateway column (optional)</label><input id="r1ColGateway" value="applicableSmsGateway"></div><div class="field"><label>🔥 High count threshold (client Grand Total, 9xxx + 1xxx)</label><input id="r1HighLimit" type="number" min="1" value="1000" placeholder="1000"></div></div>
   <h4 style="margin:14px 0 8px">1xxx Error Mapping (copied from DLR Report)</h4><p class="small-note">Format: <b>code=description</b> (one per line). This mapping is copied from DLR Report. You can edit it separately here.</p><textarea id="r1Mapping" rows="10" style="width:100%;font-family:monospace;font-size:12px;padding:8px;box-sizing:border-box"></textarea>
   <div class="actions" style="margin-top:10px"><button class="btn" onclick="r1SaveCfg()">Save Settings</button><button class="btn secondary" onclick="r1ResetMap()">Reset Mapping from DLR</button></div><div id="r1CfgStatus" class="small-note"></div>
  </div>
  <div class="card-body upload-grid">
   <div class="upload-box"><h3>📄 1xxx MNO</h3><input type="file" id="r1MnoFile" accept=".csv,text/csv" onchange="r1Load('mno')"><div class="file-status" id="r1MnoStatus">No file selected</div><div class="flow-wrap r9-upload-flow" id="r1MnoLiveFlow"></div><div class="actions"><button class="btn" id="r1MnoGenerateBtn" onclick="r1Generate('mno')">Generate MNO</button><button class="btn secondary" id="r1MnoCopyImageBtn" onclick="r1CopyImage('mno')">🖼️ Copy MNO Image</button><button class="btn secondary" id="r1MnoDownloadBtn" onclick="r1DownloadCSV('mno')" disabled>↓ Download Original CSV</button><button class="btn secondary" id="r1MnoCopyTextBtn" onclick="r1CopyText('mno')">📋 Copy Text</button></div><div id="r1MnoUploadStatus" class="small-note"></div></div>
   <div class="upload-box"><h3>📄 1xxx IPTSP</h3><input type="file" id="r1IptspFile" accept=".csv,text/csv" onchange="r1Load('iptsp')"><div class="file-status" id="r1IptspStatus">No file selected</div><div class="flow-wrap r9-upload-flow" id="r1IptspLiveFlow"></div><div class="actions"><button class="btn" id="r1IptspGenerateBtn" onclick="r1Generate('iptsp')">Generate IPTSP</button><button class="btn secondary" id="r1IptspCopyImageBtn" onclick="r1CopyImage('iptsp')">🖼️ Copy IPTSP Image</button><button class="btn secondary" id="r1IptspDownloadBtn" onclick="r1DownloadCSV('iptsp')" disabled>↓ Download Original CSV</button><button class="btn secondary" id="r1IptspCopyTextBtn" onclick="r1CopyText('iptsp')">📋 Copy Text</button></div><div id="r1IptspUploadStatus" class="small-note"></div></div>
  </div>
  <div class="card-body" style="border-top:1px solid #e2dfd3"><div class="field"><label>Auto-Renamed CSV File Names (Based on CSV Timestamp)</label><textarea id="r1AutoNames" rows="2" readonly placeholder="Upload MNO and/or IPTSP CSV — filenames use the earliest CSV timestamp (Bangladesh time)"></textarea><p class="small-note">Naming format: X1_M_YYYYMMDD_HH.csv (MNO) · X1_I_YYYYMMDD_HH.csv (IPTSP)</p></div></div>
  <div class="field" style="margin:14px"><label>Google Drive Folder Link</label><input id="r1DriveFolderLink" type="url" readonly placeholder="Set link from Drive Tool"><p class="small-note">Use <b>Open Folder</b> to open this Drive folder. To change the link, use the <b>Drive Tool</b> in the sidebar (password required).</p><div class="actions"><button class="btn small" onclick="r1OpenFolder()">Open Folder</button></div></div>
 </section>
 <section class="card"><div class="card-title">1xxx MNO Report Preview</div><div class="card-body" id="r1MnoPreview">Upload MNO CSV to preview.</div></section>
 <section class="card"><div class="card-title">1xxx IPTSP Report Preview</div><div class="card-body" id="r1IptspPreview">Upload IPTSP CSV to preview.</div></section>
</main>

<!-- DELAY REPORT -->
<main class="content extra-page" id="page-delay" data-title="Delay Report" style="display:none">
  <div class="page-reset-toolbar"><button class="btn small secondary" type="button" onclick="resetCurrentPage()">🔄 Reset Page</button></div>
  <section class="card"><div class="card-title"><span>Report Prepared By</span></div><div class="card-body"><div class="reporter-grid" id="dyReporterGrid"></div><p class="small-note">Select the person who prepared the report. Names are saved automatically.</p></div></section>
  <section class="card"><div class="card-title"><span>Report Status</span></div><div class="card-body grid"><div class="field"><label>Delay MNO Report Status (editable, default: Normal)</label><input id="dyMnoStatus" value="Normal" onchange="dyStatusSave()" oninput="dyStatusSave()"></div><div class="field"><label>Delay IPTSP Report Status (editable, default: Normal)</label><input id="dyIptspStatus" value="Normal" onchange="dyStatusSave()" oninput="dyStatusSave()"></div></div></section>
  <section class="card"><div class="card-title" style="justify-content:flex-start"><button class="btn small secondary" onclick="dyToggleSettings()">View Settings (Report Type / CSV Columns / Mapping) 🔒</button><span>Upload Delay CSV Files</span></div>
    <div id="dySettings" style="display:none;padding:14px;border-bottom:1px solid #ddd">
      <div class="grid"><div class="field"><label>Report Type</label><select id="dyType" style="width:100%;padding:9px"><option value="matrix">Time bucket × Gateway (pivot table)</option><option value="summary">Gateway Summary (total, delayed, %)</option></select></div>
      <div class="field"><label>Delayed when response time ≥ (seconds)</label><input id="dyThreshold" type="number" min="1"></div>
      <div class="field"><label>Highlight % Delayed (orange) from</label><input id="dyHighPct" type="number" min="1"></div></div>
      <h4 style="margin:14px 0 8px">CSV Columns (header names in your CSV)</h4>
      <div class="grid"><div class="field"><label>Timestamp column</label><input id="dyColTime"></div><div class="field"><label>Request time column</label><input id="dyColReq"></div><div class="field"><label>Response time column</label><input id="dyColRes"></div><div class="field"><label>Gateway column</label><input id="dyColGw"></div></div>
      <h4 style="margin:14px 0 8px">Mapping</h4>
      <div class="field"><label>Gateway column order (comma separated; others follow A–Z)</label><input id="dyOrder"></div>
      <div class="field" style="margin-top:10px"><label>Gateway rename mapping — one per line: <b>CSV name=Display name</b></label><textarea id="dyAlias" rows="4" style="width:100%;font-family:monospace;font-size:12px;padding:8px;box-sizing:border-box"></textarea></div>
      <div class="actions" style="margin-top:10px"><button class="btn" onclick="dySaveCfg()">Save Settings</button><button class="btn secondary" onclick="dyResetCfg()">Reset to Default</button></div><div id="dyCfgStatus" class="small-note"></div>
    </div>
    <div class="upload-grid">
      <div class="upload-box"><h3>⏱️ Delay MNO</h3><input type="file" id="dyMnoFile" accept=".csv,text/csv" onchange="dyLoad('mno')"><div class="file-status" id="dyMnoStatusTxt">No file selected</div>
        <div class="actions"><button class="btn" onclick="dyGenerate('mno')">Generate MNO</button><button class="btn secondary" id="dyMnoImgBtn" onclick="dyCopyImage('mno')">🖼️ Copy MNO Image</button><button class="btn secondary" id="dyMnoCsvBtn" onclick="dyDownloadCSV('mno')">↓ Download CSV</button></div><div id="dyMnoMsg" class="small-note"></div></div>
      <div class="upload-box"><h3>⏱️ Delay IPTSP</h3><input type="file" id="dyIptspFile" accept=".csv,text/csv" onchange="dyLoad('iptsp')"><div class="file-status" id="dyIptspStatusTxt">No file selected</div>
        <div class="actions"><button class="btn" onclick="dyGenerate('iptsp')">Generate IPTSP</button><button class="btn secondary" id="dyIptspImgBtn" onclick="dyCopyImage('iptsp')">🖼️ Copy IPTSP Image</button><button class="btn secondary" id="dyIptspCsvBtn" onclick="dyDownloadCSV('iptsp')">↓ Download CSV</button></div><div id="dyIptspMsg" class="small-note"></div></div>
    </div></section>
  <section class="card"><div class="card-title">Delay MNO Report Preview</div><div class="card-body" id="dyMnoPreview">Upload MNO delay CSV to preview.</div></section>
  <section class="card"><div class="card-title">Delay IPTSP Report Preview</div><div class="card-body" id="dyIptspPreview">Upload IPTSP delay CSV to preview.</div></section>
</main>

<!-- MNP STATUS REPORT -->
<main class="content extra-page" id="page-mnp" data-title="MNP Status Report" style="display:none">
  <div class="page-reset-toolbar"><button class="btn small secondary" type="button" onclick="resetCurrentPage()">🔄 Reset Page</button></div>
  <div class="mp2-hero"><div><div class="mp2-eyebrow">SERVER HEALTH · NAGIOS</div><h2>MNP Status Report</h2><p>Paste raw Nagios output and get a clean Disk · Memory · Swap summary, ready to copy.</p></div><div class="mp2-steps"><span class="on">1 Paste</span><span>2 Generate</span><span>3 Copy</span></div></div>
  <div class="mp-wrap">
    <div class="mp2-console">
      <div class="mp2-bar"><i></i><i></i><i></i><span>nagios_input.txt</span><em id="mp2Count">0 lines · 0 chars</em></div>
      <textarea id="mpInput" class="mp-ta" spellcheck="false" oninput="mp2Count()" placeholder="drmnpspdciptspslaveserver&#10;Disk&#10;WARNING 05-15-2026 23:41:54   0d 12h 35m 7s   1/1   DISK WARNING - free space: / 6910 MB (67% inode=97%): /var/lib/postgresql 77754 MB (15% inode=99%):&#10;&#10;proda2pdndserver2&#10;Memory&#10;WARNING 05-15-2026 23:46:24   52d 22h 1/1   Memory WARNING. 81% used. Using 6422 MB out of 7896 MB"></textarea>
      <div class="mp2-foot"><span class="mp-chip">≤ 20% free only</span><span class="mp-chip">Auto 9 AM / 6 PM</span><span class="mp-chip">All partitions</span><span class="sp"></span><span class="mp-kbd">Ctrl</span><span class="mp-kbd">Enter</span><button class="btn secondary" onclick="mpClear();mp2Count()">Clear</button><button class="btn" onclick="mpGenerate()">▶ Generate Report</button></div>
    </div>
    <div><div class="mp2-rules">
      <div class="mp2-rule" style="--c:#ef4444"><span class="ic">💽</span><div><b>Disk</b><span>Partitions with ≤ 20% free space only</span></div></div>
      <div class="mp2-rule" style="--c:#6366f1"><span class="ic">🧠</span><div><b>Memory</b><span>Always included — shows used MB and %</span></div></div>
      <div class="mp2-rule" style="--c:#0ea5e9"><span class="ic">🔁</span><div><b>Swap</b><span>Always included — shows free MB and %</span></div></div>
      <div class="mp2-rule" style="--c:#22c55e"><span class="ic">🧹</span><div><b>Dedup</b><span>One entry per host per service type</span></div></div>
      <div class="mp2-rule" style="--c:#f59e0b"><span class="ic">🕘</span><div><b>Time</b><span>Snapped to nearest 09:00 AM or 06:00 PM</span></div></div>
      <div class="mp2-rule" style="--c:#94a3b8"><span class="ic">⏭️</span><div><b>Skip</b><span>PING, HTTP, SSH and other services ignored</span></div></div>
    </div></div>
  </div>
  <section class="card"><div class="card-title"><span>Generated Report</span><span class="actions" style="margin:0"><button class="btn small secondary" id="mpCopyTxt" onclick="mpCopyText()">📋 Copy Text</button><button class="btn small secondary" id="mpCopyImg" onclick="mpCopyImage()">🖼️ Copy Image</button><button class="btn small secondary" onclick="mpDownload()">↓ Download TXT</button></span></div><div class="card-body"><div id="mpOut"><div class="file-status">Paste Nagios data and click Generate Report.</div></div><div id="mpMsg" class="small-note"></div></div></section>
</main>

<main class="content extra-page" id="page-drive" data-title="Drive" style="display:none">
   <div class="page-reset-toolbar"><button class="btn small secondary" type="button" onclick="resetCurrentPage()">🔄 Reset Page</button></div>
  <section class="card" id="driveLockBar">
    <div class="card-body" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      <span class="small-note" style="flex:1;min-width:180px;margin:0">🔒 Google Drive destination and the Large-File Upload (250 MB+) Apps Script are locked. Enter the settings password to view or change them.</span>
      <button class="btn" type="button" onclick="unlockDriveDest()">🔓 Unlock Drive Settings</button>
      <button class="btn secondary" type="button" onclick="openDrive()">Open Drive Folder</button>
    </div>
  </section>
  <section class="card" id="driveDestCard" style="display:none">
    <div class="card-title">Google Drive Destination</div>
    <div class="card-body">
      <div class="field">
        <label>Google Drive Folder Link</label>
        <input id="driveToolLink" type="url" placeholder="Paste Google Drive folder link here">
      </div>
      <div class="field" style="margin-top:12px">
        <label>ITBL Auto-Upload Web App URL (Google Apps Script)</label>
        <input id="driveWebAppUrl" type="url" placeholder="https://script.google.com/macros/s/…/exec">
        <p class="small-note">Save your deployed Google Apps Script Web App URL here. Use Test Web App to check that the endpoint opens. Automatic upload will work after a compatible Apps Script deployment is connected.</p>
      </div>
      <p class="small-note sync-status" style="font-weight:700"></p>
      <p class="small-note">Drive Tool can be opened without a password. A settings password is required only when saving changes to the Google Drive Folder Link or Web App URL, followed by a second confirmation before saving. The folder link is shared by the 9xxx and 1xxx report tools.</p>
      <div class="actions">
        <button class="btn" onclick="confirmDriveToolLink()">Change / Confirm Links 🔒</button>
        <button class="btn secondary" onclick="openDrive()">Open Drive Folder</button>
        <button class="btn secondary" onclick="testDriveWebApp()">🧪 Test Web App</button>
        <button class="btn secondary" onclick="testDriveFolder()">🧪 Test Folder Link</button>
        <button class="btn secondary" type="button" onclick="lockDriveDest()">🔒 Hide / Lock</button>
      </div>
      <div id="driveToolStatus" class="small-note" style="margin-top:10px"></div>
    </div>
  </section>
  <section class="card" id="driveScriptCard" style="display:none">
    <div class="card-title">Large-File Upload (250 MB+) — Apps Script <span class="small-note" style="margin:0 0 0 8px">🔒 locked</span></div>
    <div class="card-body">
      <p class="small-note" style="margin-top:0">Files above 7 MB are sent in 8 MB chunks (one file at a time, in serial order) through a Google resumable upload, so large CSVs no longer stay “Pending”. Small files keep working with your current script. For large files, copy this code into your Apps Script project, deploy it as a new Web App version, then save the Web App URL above.</p>
      <textarea id="driveScriptCode" rows="8" readonly style="width:100%;box-sizing:border-box;font:11px/1.4 ui-monospace,monospace;padding:8px"></textarea>
      <div class="actions" style="margin-top:8px"><button class="btn secondary" onclick="driveCopyScript()">📋 Copy Apps Script Code</button></div><div id="driveScriptStatus" class="small-note"></div>
    </div>
  </section>
  <section class="card">
    <div class="card-title">Drive Backup</div>
    <div class="card-body">
      <div class="card-title" style="margin:0 0 12px;padding:0;border:0">Auto-Renamed CSV Files</div>
      <p class="small-note">Original uploaded CSV files are stored byte-for-byte and only their filenames are changed. Use Upload All to Google Drive to send these exact original files to your saved Drive folder. Set both the Google Drive Folder Link and Apps Script Web App URL above first.</p>
      <div id="driveBackupList" class="drive-backup-list">
        <div class="file-status">No report CSV files saved yet.</div>
      </div>
      <div class="actions" style="margin-top:14px">
        <button class="btn" id="driveBackupDownloadAll" onclick="downloadAllDriveBackup()" disabled>↓ Download All (0 files)</button>
        <button class="btn" id="driveBackupDownloadUpload" onclick="uploadAllDriveBackupToGoogleDrive()" disabled>☁ Upload All to Google Drive</button>
        <button class="btn danger" id="driveBackupCancel" onclick="driveCancelUpload()" style="display:none;background:#b91c1c;color:#fff;border-color:#b91c1c">✖ Cancel upload</button>
        <button class="btn secondary" id="driveBackupReset" onclick="resetDriveBackup()">🧹 Reset Backup</button>
      </div>
      <div id="driveBackupStatus" class="small-note" style="margin-top:8px"></div>
      <div id="driveBackupBar" class="drive-bar" style="display:none" data-pct="0%"><div></div></div>
    </div>
  </section>
  <section class="card" id="driveLiveLockBar">
    <div class="card-body" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      <span class="small-note" style="flex:1;min-width:180px;margin:0">🔒 Live Drive Activity is locked. Enter the settings password to view it.</span>
      <button class="btn" type="button" onclick="unlockDriveLive()">🔓 Unlock Live Drive Activity</button>
    </div>
  </section>
  <section class="card" id="driveLiveCard" style="display:none">
    <div class="card-title">📡 Live Drive Activity <span class="livedot">● LIVE</span></div>
    <div class="card-body">
      <div class="field" style="margin:0 0 10px"><label>Live Activity Web App URL (separate Apps Script)</label>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px"><span id="dlogBadge" class="pf-badge">⏳ Checking…</span><span class="small-note sync-status" style="margin:0;font-weight:700"></span></div>
        <input id="dlogUrl" type="url" readonly placeholder="https://script.google.com/macros/s/…/exec">
        <div class="actions" style="margin-top:6px"><button class="btn small secondary" onclick="dlogEditUrl()">✏️ Edit URL 🔒</button><button class="btn small" onclick="dlogSaveUrl()">Save URL</button><button class="btn small secondary" onclick="dlogTest()">🧪 Test Web App</button><button class="btn small secondary" onclick="dlogClearUrl()">Disconnect</button><span id="dlogUrlMsg" class="small-note" style="margin:0"></span></div>
        <p class="small-note">A permanent URL is built into this file. Changing it needs the settings password, and the change is applied to all devices automatically (Central Sync). To use a separate app: copy the code below, deploy it as a Web App (Execute as: Me, Access: Anyone), paste the /exec URL here and click Test.</p>
        <details><summary class="small-note" style="cursor:pointer;font-weight:700">Apps Script code for this URL</summary>
          <textarea id="dlogCode" readonly style="width:100%;height:150px;font:12px ui-monospace,Menlo,Consolas,monospace;margin-top:6px"></textarea>
          <div class="actions" style="margin-top:6px"><button class="btn small secondary" onclick="dlogCopyCode()">Copy code</button></div>
        </details>
      </div>
      <p class="small-note" id="dlogSource"></p>
      <div id="dlogChips" class="ht-chips" style="margin-bottom:8px"></div>
      <div id="dlogList" class="ht-wrap"></div>
      <div class="actions" style="margin-top:10px"><button class="btn small secondary" onclick="dlogRefresh(true)">↻ Refresh now</button><span id="dlogRefMsg" class="small-note" style="margin:0 0 0 8px"></span></div>
      <p class="small-note">Shows which browser or device saved, downloaded, is uploading, uploaded or failed each CSV (last 72 hours). The CSV bytes stay in the browser that generated them until uploaded; once uploaded they are in the shared Google Drive folder.</p>
    </div>
  </section>
</main>

<!-- OTHERS : future report generator tool goes inside this section -->
<main class="content extra-page" id="page-others" data-title="FAQ" style="display:none">
   <section class="card">
    <div class="card-title"><span>Frequently Asked Questions</span>
      <span id="faqBtns"><button class="btn small" onclick="faqSaveConfirm()">Save &amp; Confirm</button></span></div>
    <div class="card-body">
      
      <div id="faqPanel">
        <div class="faq-intro"><div class="faq-intro-icon">?</div><div><h2>ITBL Report Generator Help Centre</h2><p>Quick guidance for preparing reports, managing CSV files, configuring report settings and resolving common issues. Select a question to view the steps.</p></div></div>
        <div class="faq-toolbar">
          <input class="faq-search" type="search" placeholder="Search help topics…" oninput="faqFilter(this.value)" aria-label="Search FAQ">
          <button class="btn small secondary" onclick="faqExpandAll(true)">Expand All</button>
          <button class="btn small secondary" onclick="faqExpandAll(false)">Collapse All</button>
          <button class="btn small" id="faqEditBtn" onclick="faqToggleEdit()">✏️ Edit FAQ (admin)</button>
          <button class="btn small" onclick="faqDownloadWord()">↓ Download Word</button>
          <button class="btn small" onclick="faqSaveConfirm()">Save &amp; Confirm</button>
          <span id="faqState" class="small-note" style="margin:0">Not saved yet</span>
        </div>
        <div id="faqEditor" contenteditable="false" style="min-height:320px;border:1px solid #d6d3c8;border-radius:10px;padding:16px;background:#fff;line-height:1.6;outline:none"></div>
        <div id="faqNoResults" class="faq-empty">No matching help topics. Try another keyword.</div>
        <p class="small-note" style="margin-top:9px">Only the admin can edit: click <b>Edit FAQ (admin)</b>, enter the settings password, change the text, then click <b>Save &amp; Confirm</b>. Saved changes are published to every computer and device through Central Sync. Use <b>Download Word</b> to export a separate copy.</p>
      </div>
    </div>
  </section>
</main>

<main class="content extra-page" id="page-security" data-title="Security Settings" style="display:none"></main>

<!-- PROFILE SETTINGS -->
<main class="content extra-page" id="page-profile" data-title="Profile Settings" style="display:none">
  <div class="pf-grid">
  <section class="card"><div class="card-title">👤 Profile</div><div class="card-body">
    <div class="pf-photo"><div class="su-av pf-photo-box" id="pfPhotoBox">U</div><div><input type="file" id="pfPhotoFile" accept="image/*" hidden><button class="btn small" type="button" onclick="pfPhotoPick()">📷 Change photo</button> <button class="btn small secondary" type="button" onclick="pfPhotoRemove()">Remove</button><div class="small-note" style="margin:6px 0 0">Shown like a Gmail profile picture on every device.</div></div></div>
    <div class="pf-field"><label>Name</label><input id="pfName" type="text" autocomplete="name"></div>
    <div class="pf-field"><label>Email / Gmail (login ID)</label><input id="pfEmail" type="email" autocomplete="email"></div>
    <div class="pf-field"><label>Phone</label><input id="pfPhone" type="tel" autocomplete="tel" placeholder="+8801XXXXXXXXX"></div>
    <div id="pfProfMsg" class="pf-msg"></div><button class="btn" type="button" onclick="itblSaveProfile()">Save Profile</button>
    <div class="sync-status small-note" style="margin:8px 0 0"></div>
  </div></section>
  <section class="card"><div class="card-title">🔑 Set / Change Password</div><div class="card-body">
    <div class="pf-field"><label>Current Password</label><input id="pfCur" type="password" autocomplete="current-password"></div>
    <div class="pf-field"><label>New Password (min 6)</label><input id="pfNew" type="password" autocomplete="new-password"></div>
    <div class="pf-field"><label>Confirm New Password</label><input id="pfNew2" type="password" autocomplete="new-password"></div>
    <div id="pfPwMsg" class="pf-msg"></div><button class="btn" type="button" onclick="itblChangePw()">Save Password</button>
    <div class="sync-status small-note" style="margin:8px 0 0"></div>
    <p class="small-note">Forgot your password? Log out, then use <b>Forgot password?</b> on the sign-in screen (email code or recovery key).</p>
  </div></section>
  </div>
  <section class="card"><div class="card-title"><span>📶 Live Connection Status</span><button class="btn small secondary" type="button" onclick="itblLive()">🔄 Check now</button></div><div class="card-body">
    <div class="pf-live"><div class="pf-dot" id="lvApp">Primary App URL: not checked</div><div class="pf-dot" id="lvBak">Backup App URL: not checked</div><div class="pf-dot" id="lvFb">Firebase: not checked</div></div>
    <p class="small-note sync-status"></p>
    <p class="small-note">Codes are sent through the Primary App URL first. If it fails, the Backup App URL is tried, then the Central Sync URL. These settings are shared through Central Sync when it is connected.</p>
    <div class="actions"><button class="btn" type="button" onclick="itblFailover()">Send test code (auto failover)</button></div>
    <div id="lvOut" class="pf-out">The result will appear here.</div>
  </div></section>
  <section class="card"><div class="card-title">🌐 App URL Test (Google Apps Script)</div><div class="card-body">
    <div class="pf-grid">
      <div class="pf-field"><label>App URL (…/exec)</label><input id="pfAppUrl" type="url" placeholder="https://script.google.com/macros/s/…/exec"></div>
      <div class="pf-field"><label>Backup App URL (another server, optional)</label><input id="pfAppUrl2" type="url" placeholder="https://script.google.com/macros/s/…/exec"></div>
      <div class="pf-field"><label>Email</label><input id="pfTEmail" type="email" placeholder="test@example.com"></div>
      <div class="pf-field"><label>Phone</label><input id="pfTPhone" type="tel" placeholder="+8801XXXXXXXXX"></div>
      <div class="pf-field"><label>Message / text</label><input id="pfTText" type="text" value="Hello from ITBL"></div>
      <div class="pf-field"><label>Encode type</label><select id="pfTEnc"><option value="base64">Base64</option><option value="url">URL encode</option><option value="hex">Hex</option><option value="none">None</option></select></div>
    </div>
    <div class="actions"><button class="btn secondary" type="button" onclick="itblAppPing()">1) Ping (GET)</button><button class="btn" type="button" onclick="itblAppSend()">2) Send test (email + phone + encoded)</button><button class="btn secondary" type="button" onclick="itblAppPing(2)">🛟 Ping Backup</button><button class="btn secondary" type="button" onclick="itblAppSend(2)">🛟 Send test via Backup</button><button class="btn" type="button" onclick="itblFailover()">3) Test auto failover (Main → Backup → Central)</button><button class="btn secondary" type="button" onclick="itblCopyEl('pfAppCode')">📋 Copy Apps Script code</button></div>
    <div id="pfAppOut" class="pf-out">The result will appear here.</div>
    <details><summary style="cursor:pointer;font-weight:700;margin-top:10px">Apps Script code v7 (same as Central Control: paste → Deploy → New version → Anyone)</summary><pre class="pf-code" id="pfAppCode"></pre></details>
  </div></section>
  <section class="card"><div class="card-title" id="pfFbHead" style="cursor:pointer" title="Click to show / hide">🔥 Firebase <span class="pf-badge" id="pfFbBadge">Not checked</span><span style="margin-left:auto;font-size:12px;font-weight:600">▾ show / hide</span></div><div class="card-body" id="pfFbBody" style="display:none">
    <div class="pf-grid">
      <div class="pf-field"><label>Web API Key</label><input id="pfFbKey" type="text" placeholder="AIza…"></div>
      <div class="pf-field"><label>Project ID</label><input id="pfFbProj" type="text" placeholder="my-project-id"></div>
      <div class="pf-field"><label>Email</label><input id="pfFEmail" type="email"></div>
      <div class="pf-field"><label>Phone</label><input id="pfFPhone" type="tel" placeholder="+8801XXXXXXXXX"></div>
      <div class="pf-field"><label>Message / text</label><input id="pfFText" type="text" value="Hello from ITBL"></div>
      <div class="pf-field"><label>Encode type</label><select id="pfFEnc"><option value="base64">Base64</option><option value="url">URL encode</option><option value="hex">Hex</option><option value="none">None</option></select></div>
    </div>
    <div class="actions"><button class="btn secondary" type="button" onclick="itblFbAuth()">1) Send email (Firebase Auth)</button><button class="btn" type="button" onclick="itblFbWrite()">2) Write test doc (Firestore)</button><button class="btn secondary" type="button" onclick="itblFbRead()">3) Read it back</button><button class="btn secondary" type="button" onclick="itblCopyEl('pfFbNote')">📋 Copy setup notes</button></div>
    <div id="pfFbOut" class="pf-out">The result will appear here.</div>
    <details><summary style="cursor:pointer;font-weight:700;margin-top:10px">Firebase setup + rules (for testing)</summary><pre class="pf-code" id="pfFbNote"></pre></details>
  </div></section>
</main>

<!-- MAINTENANCE -->
<main class="content extra-page" id="page-maintenance" data-title="Maintenance" style="display:none">
  <section class="card">
    <div class="card-title">Maintenance Notice</div>
    <div class="card-body">
      <p class="small-note" style="margin-top:0">Write the maintenance details (date, time, affected service). The text is editable. Click <b>Publish &amp; Save</b> and enter the settings password to show it as a notice on the Dashboard.</p>
      <div class="maint-wm" id="maintWm" data-wm="EXAMPLE — ⚙️ Maintenance Notice: The website is currently undergoing scheduled maintenance and system updates. Some features may be temporarily unavailable. We apologize for the inconvenience"><textarea id="maintText" placeholder="Write the notice here…" oninput="document.getElementById('maintWm').classList.toggle('has',!!this.value.trim())"></textarea></div>
      <div class="actions" style="margin-top:10px"><button class="btn" onclick="maintPublish()">📢 Publish &amp; Save 🔒</button><button class="btn secondary" onclick="maintRemove()">🗑️ Remove Notice 🔒</button></div>
      <div id="maintStatus" class="small-note" style="margin-top:8px"></div>
      <p class="small-note sync-status"></p>
    </div>
  </section>
</main>

<!-- TRACKING -->
<main class="content extra-page" id="page-tracking" data-title="Tracking" style="display:none">
  <section class="card">
    <div class="card-title"><span>Current Access Details</span><button class="btn small" onclick="trackRefresh(true)">🔄 Refresh &amp; Log</button></div>
    <div class="card-body"><div class="trk-grid" id="trkNow"><div class="file-status">Detecting…</div></div><div id="trkStatus" class="small-note" style="margin-top:8px"></div></div>
  </section>
  <section class="card">
    <div class="card-title"><span>Access History</span><span><button class="btn small secondary" onclick="trackExport()">↓ Export CSV</button> <button class="btn small secondary" onclick="trackClear()">🧹 Clear History 🔒</button></span></div>
    <div class="card-body">
      <div class="trk-wrap" id="trkHist"></div>
      <p class="small-note">Every visit is logged with BD time, public IP, IP type, local/private IP (when the browser allows it), approximate location, service provider and device. Records are kept for 72 hours and then deleted automatically.</p><p class="small-note" id="trkClock" style="font-weight:700"></p><p class="small-note" id="trkSource"></p>
    </div>
  </section>
</main>

<!-- CONTACT -->
<!-- CENTRAL CONTROL -->
<main class="content extra-page" id="page-central" data-title="Central Control" style="display:none">
  <section class="card" id="ccLock"><div class="card-body" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><span class="small-note" style="flex:1;min-width:200px;margin:0">🔒 Central Control is protected. Enter the settings password to open it.</span><button class="btn" onclick="ccUnlock()">🔓 Unlock Central Control</button><button class="btn secondary" onclick="itblForgotSettingsPw()">🔑 Forgot password?</button></div></section>
  <div id="ccBody" style="display:none">
<section class="card">
    <div class="card-title">🔐 Security Settings — Change Settings Password</div>
    <div class="card-body">
      <p style="margin:0 0 12px;color:#555">Changing the password here will update it across DLR, 4xx/5xx, 9xxx, 1xxx, and Drive password-protected settings in this browser.</p>
      <div class="field"><label for="secCurrentPassword">Current Password</label><div class="password-input-wrap"><input id="secCurrentPassword" type="password" autocomplete="current-password" placeholder="Enter current password"><button class="password-toggle" type="button" onclick="togglePasswordVisibility('secCurrentPassword',this)" aria-controls="secCurrentPassword" aria-label="Show current password">Show</button></div></div>
      <div class="field"><label for="secNewPassword">New Password</label><div class="password-input-wrap"><input id="secNewPassword" type="password" autocomplete="new-password" placeholder="At least 6 characters"><button class="password-toggle" type="button" onclick="togglePasswordVisibility('secNewPassword',this)" aria-controls="secNewPassword" aria-label="Show new password">Show</button></div></div>
      <div class="field"><label for="secConfirmPassword">Confirm New Password</label><div class="password-input-wrap"><input id="secConfirmPassword" type="password" autocomplete="new-password" placeholder="Re-enter new password"><button class="password-toggle" type="button" onclick="togglePasswordVisibility('secConfirmPassword',this)" aria-controls="secConfirmPassword" aria-label="Show confirmed password">Show</button></div></div>
      <p class="small-note sync-status"></p>
      <div id="secPasswordMessage" role="status" style="min-height:20px;margin:8px 0;color:#166534"></div>
      <button class="btn" type="button" onclick="changeSettingsPassword()">Save New Password</button> <button class="btn secondary" type="button" onclick="itblForgotSettingsPw()">🔑 Forgot settings password?</button>
      <p class="small-note" style="margin-top:10px">Forgot it? A code is sent to the admin e-mail; the new password is then applied on every device (Central Sync).</p>
    </div>
  </section>
    <div class="cc-status" id="ccStatus"><span class="cc-badge" id="ccBadge">✕ Not connected</span><div><b id="ccStatusTxt">Central sync is not connected.</b><div class="small-note" id="ccWhen" style="margin:3px 0 0"></div></div><div class="cc-legend"><span>✓ Connected</span><span>⏳ Pending</span><span>✕ Not connected</span></div></div>
    <div class="cc-grid">
      <section class="card"><div class="card-title">🔗 Web App URL (Google Apps Script)</div><div class="card-body">
        <input class="cc-in" id="ccUrl" type="url" readonly placeholder="https://script.google.com/macros/s/…/exec">
        <div class="cc-row"><button class="btn secondary" onclick="ccEditUrl()">✏️ Edit URL 🔒</button><button class="btn" onclick="ccSaveUrl()">Save URL</button><button class="btn secondary" onclick="ccTest()">🧪 Test Web App</button><button class="btn secondary" onclick="ccClearUrl()">Disconnect</button><span id="ccUrlMsg" class="small-note" style="margin:0"></span></div>
        <p class="small-note sync-status"></p>
        <p class="small-note">Editing and saving need the settings password. A new URL is tested first, then pushed so every device switches to it automatically (within about a minute). To give brand-new browsers the URL immediately, click <b>Copy hard-code line</b> and paste it into <code>CENTRAL_BAKED</code> in the HTML file once.</p>
        <div class="cc-row"><button class="btn small secondary" onclick="ccCopyBaked()">Copy hard-code line</button></div>
      </div></section>
      <section class="card"><div class="card-title">📊 Google Sheet</div><div class="card-body">
        <input class="cc-in" id="ccSheet" type="text" readonly placeholder="Google Sheet link or ID (https://docs.google.com/spreadsheets/d/…)">
        <div class="cc-row"><button class="btn secondary" onclick="ccEditSheet()">✏️ Edit Sheet 🔒</button><button class="btn" onclick="ccSaveSheet()">Save &amp; Link Sheet</button><button class="btn secondary" onclick="ccOpenSheet()">↗ Open Sheet</button><span id="ccSheetMsg" class="small-note" style="margin:0"></span></div>
        <p class="small-note">The sheet stores two tabs: <b>Settings</b> (all synced settings) and <b>Tracking</b> (IP tracking, 72 h). Share the sheet with the account that deployed the script.</p>
        <div class="small-note" id="ccSheetInfo"></div>
      </div></section>
      <section class="card"><div class="card-title">🔄 Sync everywhere</div><div class="card-body">
        <p class="small-note" style="margin-top:0">Any change you save is pushed to the central sheet automatically; every browser/device pulls it within about a minute.</p>
        <div class="cc-row"><button class="btn" onclick="ccPush()">⬆ Push all settings now</button><button class="btn secondary" onclick="ccPull()">⬇ Pull now</button></div>
        <div id="ccSyncMsg" class="small-note"></div><div id="ccKeys" class="small-note"></div>
      </div></section>
      <section class="card"><div class="card-title">📡 IP Tracking (central)</div><div class="card-body">
        <div id="ccTrk" class="small-note" style="margin-top:0">—</div>
        <div class="cc-row"><button class="btn" onclick="ccTestTracking()">🧪 Test Tracking (write + read)</button><button class="btn secondary" onclick="showPage('tracking')">Open Tracking</button></div><div id="ccTrkTest" class="small-note"></div>
        <p class="small-note">Every visit (public/local IP, location, ISP, device) is written to the central Tracking tab, so one history covers all computers.</p>
      </div></section>
    </div>
    <section class="card" style="margin-top:14px"><div class="card-title"><span>🧾 Apps Script code (paste in Google Apps Script)</span><button class="btn small secondary" onclick="ccCopyCode()">Copy code</button></div><div class="card-body"><textarea id="ccCode" class="cc-code" readonly></textarea><div class="actions" style="margin-top:8px"><button class="btn small secondary" onclick="ccLock()">🔒 Lock Central Control</button></div></div></section>
  </div>
</main>


<main class="content extra-page" id="page-a2pfaq" data-title="A2P Error Analysis" style="display:none">
  <section class="card"><div class="card-title">A2P Error Analysis — Error Description (CP ↔ ANS) · Word · Excel · PDF</div><div class="card-body">
    <p class="small-note" style="margin-top:0"><b>📌 Error Description (CP ↔ ANS, 1xxx &amp; 9xxx codes)</b> is built in and opens automatically.</p>
    <div class="a2p-grid">
      <div>
      <div id="a2pViewer"></div>
    </div></div></section>
</main>

<main class="content extra-page" id="page-contact" data-title="Contact" style="display:none">
  <h1 class="page-title">Contact</h1>
  <section class="card">
    <div class="card-title">Service Assurance Team, ITBL</div>
    <div class="card-body contact-body">
      <p><strong>Phone:</strong> <a href="tel:+8801303446670">01303446670</a></p>
      <p><strong>Email:</strong> <a href="mailto:ferdous.frz.it@gmail.com">ferdous.frz.it@gmail.com</a></p>
    </div>
  </section>
</main>

<main class="content" id="reportContent" style="display:none">
<div class="page-reset-toolbar" id="reportPageResetToolbar"><button class="btn small secondary" type="button" onclick="resetCurrentPage()">🔄 Reset Page</button></div>
<h1 class="page-title" id="pageTitle" style="display:none"></h1>

<!-- REPORTER NAMES -->
<section class="card" id="reporterSection">
    <div class="card-title"><span>Report Prepared By</span><button class="btn small" onclick="saveSettings()">Save Names</button></div>
    <div class="card-body">
        <div class="reporter-grid" id="reporterGrid"></div>
        <p class="small-note">Select the person who prepared the report. Names are saved automatically.</p>
    </div>
</section>

<!-- DLR REPORT STATUS -->
<section class="card" id="statusSection">
    <div class="card-title"><span>Report Status</span><button class="btn small" onclick="saveSettings()">Save</button></div>
    <div class="card-body">
        <div class="grid">
            <div class="field"><label>MNO Report Status (editable)</label><input id="dlrStatusMno" type="text" value="Normal" placeholder="Normal / Resolved / Monitoring"></div>
            <div class="field"><label>IPTSP Report Status (editable)</label><input id="dlrStatusIptsp" type="text" value="Normal" placeholder="Normal / Resolved / Monitoring"></div>
        </div>
    </div>
</section>

<!-- UPLOAD -->
<section class="card">
    <div class="card-title">Upload DLR CSV Files</div>
    <div style="padding:10px 16px 0"><button class="btn small secondary" id="dlrAdvBtn" onclick="toggleDlrAdv()">View Settings (Report Type / CSV Columns / Mapping) 🔒</button></div>
    <div class="card-body upload-grid">
        <div class="upload-box">
            <h3>DLR MNO</h3>
            <p class="small-note">Upload MNO CSV file</p>
            <input type="file" id="mnoFile" accept=".csv">
            <div class="file-status" id="mnoFileStatus">No file selected</div>
            <div class="flow-wrap dlr-upload-flow" id="flowDlrMno"></div>
        </div>
        <div class="upload-box">
            <h3>DLR IPTSP</h3>
            <p class="small-note">Upload IPTSP CSV file</p>
            <input type="file" id="iptspFile" accept=".csv">
            <div class="file-status" id="iptspFileStatus">No file selected</div>
            <div class="flow-wrap dlr-upload-flow" id="flowDlrIptsp"></div>
        </div>
    </div>
    <div class="card-body" style="padding-top:0">
        
        <div id="dlrAdvanced" style="display:none">
            <div class="field" style="max-width:420px;margin-bottom:14px">
                <label for="dlrDetailMode">Report Type (optional)</label>
                <select id="dlrDetailMode">
                    <option value="with">With error description (default)</option>
                    <option value="without">Without error description</option>
                </select>
            </div>
            <div class="card" style="margin-bottom:14px"><div class="card-title">CSV Columns Used (editable)</div>
                <div class="card-body">
                    <p class="small-note">The report reads data from these CSV columns. If a column name changes in future, add/edit it here (comma separated, case does not matter).</p>
                    <div class="grid">
                        <div class="field"><label>Time column(s) → Start/End time</label><input id="dlrColTime" type="text"></div>
                        <div class="field"><label>Status code column(s)</label><input id="dlrColStatus" type="text"></div>
                    </div>
                    <div class="field" style="margin-top:12px"><label>Message column(s) → used when no status column exists (code is read from the message)</label><input id="dlrColMsg" type="text"></div>
                </div>
            </div>
            <div class="card" style="margin-bottom:14px"><div class="card-title"><span>DLR Error Mapping (editable)</span>
                <span><button class="btn small" onclick="saveDlrSettings()">Save Mapping</button> <button class="btn small secondary" onclick="resetDlrMapping()">Reset Default</button> <button class="btn small secondary" onclick="copyDlrMappingCode()">Copy as Code (Admin)</button></span></div>
                <div class="card-body">
                    <p class="small-note">Format: <b>code=description</b> (one per line). Changes are saved in this browser and the report updates immediately. <b>Admin:</b> to change the default for everyone, click <i>Copy as Code</i> and paste it over <code>DLR_ERROR_DESCRIPTIONS</code> in the file on GitHub.</p>
                    <textarea id="dlrMapping" rows="10" style="width:100%;padding:10px;border:1px solid #ccd5e4;border-radius:7px;font-family:'Courier New',monospace!important;font-size:12px"></textarea>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- GENERATE / EXPORT -->
<section class="card">
    <div class="card-title">Generate and Export Reports</div>
    <div class="card-body">
        <div class="actions">
            <button class="btn" onclick="generateReport('mno')">Generate MNO Report</button>
            <button class="btn" onclick="generateReport('iptsp')">Generate IPTSP Report</button>
        </div>
        <div class="actions">
            <button class="btn secondary" onclick="downloadCSV('mno')">MNO Summary CSV</button>
            <button class="btn secondary" id="copyBtn-mno" onclick="copyImage('mno')">Copy MNO Image</button>
            <button class="btn secondary" onclick="copyDlrText('mno')">Copy MNO Text</button>
        </div>
        <div class="actions">
            <button class="btn secondary" onclick="downloadCSV('iptsp')">IPTSP Summary CSV</button>
            <button class="btn secondary" id="copyBtn-iptsp" onclick="copyImage('iptsp')">Copy IPTSP Image</button>
            <button class="btn secondary" onclick="copyDlrText('iptsp')">Copy IPTSP Text</button>
        </div>
        <p class="small-note" id="workingFiles" style="margin:14px 0 0">Working files: none uploaded yet.</p>
        <p id="message" class="status-message">Upload a CSV file to generate a report.</p>
    </div>
</section>

<!-- HTTP 4xx/5xx REPORT -->
<section class="card" id="httpReportSection" style="display:none">
 <div class="card-title">HTTP 4xx / 5xx Report</div>
 <div class="card-body">
  <p class="small-note">Upload the HTTP 4xx/5xx CSV. Start/end time are read from the time column. Settings below are saved automatically.</p>

  <div class="actions" style="margin:0 0 10px"><button class="btn small secondary" id="httpAdvBtn" onclick="toggleHttpAdv()">View Settings (Report Type / CSV Columns / Mapping) 🔒</button></div>
  <div id="httpAdvanced" style="display:none">
  <!-- FIELD 1: Report type -->
  <div class="field" style="max-width:420px;margin-bottom:14px">
    <label for="httpDetailMode">Report Type (optional)</label>
    <select id="httpDetailMode">
      <option value="with">With HTTP code status details (default)</option>
      <option value="without">Without HTTP code status details</option>
    </select>
  </div>

  <!-- FIELD 2: CSV columns (edit here when the CSV column names change) -->
  <div class="card" style="margin-bottom:14px"><div class="card-title">CSV Columns Used (editable)</div>
   <div class="card-body">
    <p class="small-note">The report reads data from these CSV columns. If a column name changes in future, add/edit it here (comma separated, case does not matter).</p>
    <div class="grid">
     <div class="field"><label>Time column(s) → Start/End time</label><input id="httpColTime" type="text"></div>
     <div class="field"><label>Status column(s) → HTTP code (4xx/5xx only)</label><input id="httpColStatus" type="text"></div>
    </div>
    <div class="grid" style="margin-top:12px">
     <div class="field"><label>Operator column(s) → GP, RB, BL...</label><input id="httpColOp" type="text"></div>
     <div class="field"><label>Log/message column(s) → used when no status column exists (HTTP code is read from the log line)</label><input id="httpColMsg" type="text"></div>
    </div>
    <div class="field" style="margin-top:12px"><label>Operators in report (comma separated, report order) – add new operator here</label><input id="httpOperators" type="text"></div>
    <div class="grid" style="margin-top:12px">
     <div class="field"><label>Start time override (optional, e.g. Dec 1, 2026 @ 15:50:00.000)</label><input id="httpStartOv" type="text" placeholder="auto: first log time, seconds = 00"></div>
     <div class="field"><label>End time override (optional)</label><input id="httpEndOv" type="text" placeholder="auto: last log time, seconds = 00"></div>
    </div>
   </div>
  </div>

  <!-- FIELD 3: 4xx/5xx mapping -->
  <div class="card" style="margin-bottom:14px"><div class="card-title"><span>4xx/5xx Mapping (editable)</span>
   <span><button class="btn small" onclick="saveHttpSettings()">Save Mapping</button> <button class="btn small secondary" onclick="resetHttpMapping()">Reset Default</button></span></div>
   <div class="card-body">
    <p class="small-note">Format: <b>code=description</b> (one per line). Description shows in chart/dashboard. Report text shows only the code.</p>
    <textarea id="httpMapping" rows="8" style="width:100%;padding:10px;border:1px solid #ccd5e4;border-radius:7px;font-family:'Courier New',monospace!important;font-size:12px"></textarea>
   </div>
  </div>

  </div>

  <div class="upload-box"><h3>HTTP 4xx / 5xx CSV</h3><input type="file" id="httpFile" accept=".csv"><div class="file-status" id="httpFileStatus">No file selected</div><div class="small-note" id="httpFields" style="margin-top:6px"></div></div>
  <label for="httpReportStatus"><strong>Report Status</strong> (default: Normal; editable):</label><input id="httpReportStatus" type="text" value="Normal" placeholder="Normal" style="max-width:420px;margin:8px 0 14px;width:100%;padding:10px;border:1px solid #ccd5e4;border-radius:7px;display:block">
  <div class="actions"><button class="btn" onclick="generateHTTPReport()">Generate 4xx/5xx Report</button></div>
  <p id="httpMessage" class="status-message">Upload the CSV and click Generate.</p>
  <section class="card dark-dash" style="margin-top:14px"><div class="card-title">4xx/5xx Dashboard — Chart</div><div class="card-body"><div class="dashboard-grid"><div class="stat-card"><small>TOTAL 4xx/5xx HITS</small><strong id="httpTotal">0</strong></div><div class="stat-card error"><small>4xx HITS</small><strong id="http4xx">0</strong></div><div class="stat-card warning"><small>5xx HITS</small><strong id="http5xx">0</strong></div><div class="stat-card success"><small>OPERATORS</small><strong id="httpOperatorsCount">0</strong></div></div><div id="httpChart" style="margin-top:18px;display:grid;gap:10px"></div></div></section>
  <pre id="httpReportPreview" class="http-report-text">Report not generated yet.</pre>
  <div class="actions" id="httpReportExportActions" style="display:none;margin-top:14px"><button class="btn secondary" id="copyHttpBtn" onclick="copyHTTPReport()">📋 Copy Text Report</button></div>
 </div>
</section>

<!-- MNO PREVIEW -->
<section class="card">
    <div class="card-title">DLR MNO Report Preview</div>
    <div class="card-body">
        <div class="report" id="mnoReport">
            <div class="report-header">
                <img class="report-logo" data-logo alt="Infozillion Teletech BD logo">
                <div class="report-company"><span class="company-report-name">Infozillion Teletech BD Ltd.</span>, Service Assurance Department</div>
            </div>
            <h2>DLR Report — MNO</h2>
            <div class="period" id="mnoPeriod">Monitoring Window: Not available</div>
            <table>
                <thead><tr><th>Status Code</th><th>Error Description</th><th>Count</th><th>Percentage</th></tr></thead>
                <tbody id="mnoRows"><tr><td colspan="4" class="empty-row">No data loaded</td></tr></tbody>
            </table>
            <div class="summary">
                <span>Total: <strong id="mnoTotal">0</strong></span>
                <span style="display:none">Success: <strong id="mnoSuccess">0</strong></span>
                <span>Error: <strong id="mnoErrors">0</strong></span>
            </div>
            <div class="report-meta">
                Report Prepared By: <span class="reporter-name">Not specified</span><br>
                Status: <span class="report-status">Normal</span>
            </div>
        </div>
    </div>
</section>

<!-- IPTSP PREVIEW -->
<section class="card">
    <div class="card-title">DLR IPTSP Report Preview</div>
    <div class="card-body">
        <div class="report" id="iptspReport">
            <div class="report-header">
                <img class="report-logo" data-logo alt="Infozillion Teletech BD logo">
                <div class="report-company"><span class="company-report-name">Infozillion Teletech BD Ltd.</span>, Service Assurance Department</div>
            </div>
            <h2>DLR Report — IPTSP</h2>
            <div class="period" id="iptspPeriod">Monitoring Window: Not available</div>
            <table>
                <thead><tr><th>Status Code</th><th>Error Description</th><th>Count</th><th>Percentage</th></tr></thead>
                <tbody id="iptspRows"><tr><td colspan="4" class="empty-row">No data loaded</td></tr></tbody>
            </table>
            <div class="summary">
                <span>Total: <strong id="iptspTotal">0</strong></span>
                <span style="display:none">Success: <strong id="iptspSuccess">0</strong></span>
                <span>Error: <strong id="iptspErrors">0</strong></span>
            </div>
            <div class="report-meta">
                Report Prepared By: <span class="reporter-name">Not specified</span><br>
                Status: <span class="report-status">Normal</span>
            </div>
        </div>
    </div>
</section>

</main>
</div>
</div>

<script>
/* ===== FIXED GOOGLE DRIVE DESTINATION (change only via password-protected Drive Tool) ===== */
(function(){
  var FIXED_FOLDER="https://drive.google.com/drive/u/7/folders/1rBZmHLKOvxlTZJQ2AN_480iT2FYMWM7H";
  var FIXED_WEBAPP="https://script.google.com/macros/s/AKfycbwn93FcTEWX6IqCx6Dskk7xzMVR8MPuPRIukCp_DwN3ZIRI2gC4CTLSbtoa5cwJdqQD/exec";
  var FIXED_VER="fixed-v2";
  try{
    if(localStorage.getItem("itblDriveFixedVer")!==FIXED_VER){
      if(!(localStorage.getItem("r9DriveFolderLink")||"").trim())localStorage.setItem("r9DriveFolderLink",FIXED_FOLDER);
      localStorage.setItem("itblDriveWebAppUrl",FIXED_WEBAPP);
      localStorage.setItem("itblDriveFixedVer",FIXED_VER);
    }else{
      if(!(localStorage.getItem("r9DriveFolderLink")||"").trim())localStorage.setItem("r9DriveFolderLink",FIXED_FOLDER);
      if(!(localStorage.getItem("itblDriveWebAppUrl")||"").trim())localStorage.setItem("itblDriveWebAppUrl",FIXED_WEBAPP);
    }
  }catch(e){}
})();
</script>
<script>
/*
 * ITBL REPORT GENERATOR — SOURCE CODE GUIDE
 * SECTION 0  : Company logo and branding
 * SECTION 1  : Shared configuration, operator lists and code mappings
 * SECTION 2  : Global state, storage helpers and shared UI utilities
 * SECTION 3  : CSV parsing, date/time and timestamp helpers
 * SECTION 4  : DLR Report — MNO and IPTSP upload, generation and export
 * SECTION 5  : HTTP 4xx/5xx Report — parsing, operator statistics and export
 * SECTION 6  : Navigation and page switching
 * SECTION 7  : Application initialization
 * SECTION 8  : 9xxx Report — MNO and IPTSP report generation / CSV export
 * SECTION 9  : Drive Tool — CSV backup storage and individual downloads
 * SECURITY   : Shared settings password and password visibility controls
 * FAQ        : Editable Help Centre; Save & Confirm requires password
 *
 * Keep report-specific settings inside their matching report section.
 * ============================================================ */
/* ============================================================
 * SECTION 0: LOGO
 * Paste your logo data URI between the quotes below, e.g.
 *   const LOGO_SRC="data:image/webp;base64,UklGR...";

(function(){
  const setCompanyFavicon=()=>{
    const logo=typeof LOGO_SRC!=="undefined"?LOGO_SRC:"";
    if(!logo)return;
    let icon=document.querySelector('link[rel~="icon"]');
    if(!icon){icon=document.createElement("link");icon.rel="icon";document.head.appendChild(icon);}
    icon.type="image/png";icon.href=logo;
    let apple=document.querySelector('link[rel="apple-touch-icon"]');
    if(!apple){apple=document.createElement("link");apple.rel="apple-touch-icon";document.head.appendChild(apple);}
    apple.href=logo;
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setCompanyFavicon);else setCompanyFavicon();
})();
 * It is used for the home page and both DLR reports.
 * If left empty, the logo images are simply hidden.
 * ============================================================ */
const LOGO_SRC="data:image/png;base64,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/GMzLdsAADoyaVRYdFhNTDpjb20uYWRvYmUueG1wAAAAAAA8P3hwYWNrZXQgYmVnaW49Iu+7vyIgaWQ9Ilc1TTBNcENlaGlIenJlU3pOVGN6a2M5ZCI/Pgo8eDp4bXBtZXRhIHhtbG5zOng9ImFkb2JlOm5zOm1ldGEvIiB4OnhtcHRrPSJBZG9iZSBYTVAgQ29yZSA1LjYtYzExMSA3OS4xNTgzMjUsIDIwMTUvMDkvMTAtMDE6MTA6MjAgICAgICAgICI+CiAgIDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+CiAgICAgIDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiCiAgICAgICAgICAgIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIKICAgICAgICAgICAgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iCiAgICAgICAgICAgIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiCiAgICAgICAgICAgIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIKICAgICAgICAgICAgeG1sbnM6cGhvdG9zaG9wPSJodHRwOi8vbnMuYWRvYmUuY29tL3Bob3Rvc2hvcC8xLjAvIgogICAgICAgICAgICB4bWxuczp0aWZmPSJodHRwOi8vbnMuYWRvYmUuY29tL3RpZmYvMS4wLyIKICAgICAgICAgICAgeG1sbnM6ZXhpZj0iaHR0cDovL25zLmFkb2JlLmNvbS9leGlmLzEuMC8iPgogICAgICAgICA8eG1wOkNyZWF0b3JUb29sPkFkb2JlIFBob3Rvc2hvcCBDQyAyMDE1IChXaW5kb3dzKTwveG1wOkNyZWF0b3JUb29sPgogICAgICAgICA8eG1wOkNyZWF0ZURhdGU+MjAxOC0wMy0xOVQwODo0NzoyMyswNjowMDwveG1wOkNyZWF0ZURhdGU+CiAgICAgICAgIDx4bXA6TWV0YWRhdGFEYXRlPjIwMTgtMDMtMTlUMDg6NDc6MjQrMDY6MDA8L3htcDpNZXRhZGF0YURhdGU+CiAgICAgICAgIDx4bXA6TW9kaWZ5RGF0ZT4yMDE4LTAzLTE5VDA4OjQ3OjI0KzA2OjAwPC94bXA6TW9kaWZ5RGF0ZT4KICAgICAgICAgPHhtcE1NOkluc3RhbmNlSUQ+eG1wLmlpZDoyMjYxMmZlNC0zOWIwLWU3NDItYjM2YS04ODViYzQyMmVhYTI8L3htcE1NOkluc3RhbmNlSUQ+CiAgICAgICAgIDx4bXBNTTpEb2N1bWVudElEPmFkb2JlOmRvY2lkOnBob3Rvc2hvcDpkYTIxOTc1Yy0yYjFmLTExZTgtYmQyZC1jNzY1NThkYzM1YTM8L3htcE1NOkRvY3VtZW50SUQ+CiAgICAgICAgIDx4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ+eG1wLmRpZDozZjVhN2RlNi05ZDJiLTlhNDctYjFjNy0xNDdlNDk5NWU0Njc8L3htcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD4KICAgICAgICAgPHhtcE1NOkhpc3Rvcnk+CiAgICAgICAgICAgIDxyZGY6U2VxPgogICAgICAgICAgICAgICA8cmRmOmxpIHJkZjpwYXJzZVR5cGU9IlJlc291cmNlIj4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OmFjdGlvbj5jcmVhdGVkPC9zdEV2dDphY3Rpb24+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDppbnN0YW5jZUlEPnhtcC5paWQ6M2Y1YTdkZTYtOWQyYi05YTQ3LWIxYzctMTQ3ZTQ5OTVlNDY3PC9zdEV2dDppbnN0YW5jZUlEPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6d2hlbj4yMDE4LTAzLTE5VDA4OjQ3OjIzKzA2OjAwPC9zdEV2dDp3aGVuPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6c29mdHdhcmVBZ2VudD5BZG9iZSBQaG90b3Nob3AgQ0MgMjAxNSAoV2luZG93cyk8L3N0RXZ0OnNvZnR3YXJlQWdlbnQ+CiAgICAgICAgICAgICAgIDwvcmRmOmxpPgogICAgICAgICAgICAgICA8cmRmOmxpIHJkZjpwYXJzZVR5cGU9IlJlc291cmNlIj4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OmFjdGlvbj5zYXZlZDwvc3RFdnQ6YWN0aW9uPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6aW5zdGFuY2VJRD54bXAuaWlkOjIyNjEyZmU0LTM5YjAtZTc0Mi1iMzZhLTg4NWJjNDIyZWFhMjwvc3RFdnQ6aW5zdGFuY2VJRD4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OndoZW4+MjAxOC0wMy0xOVQwODo0NzoyNCswNjowMDwvc3RFdnQ6d2hlbj4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OnNvZnR3YXJlQWdlbnQ+QWRvYmUgUGhvdG9zaG9wIENDIDIwMTUgKFdpbmRvd3MpPC9zdEV2dDpzb2Z0d2FyZUFnZW50PgogICAgICAgICAgICAgICAgICA8c3RFdnQ6Y2hhbmdlZD4vPC9zdEV2dDpjaGFuZ2VkPgogICAgICAgICAgICAgICA8L3JkZjpsaT4KICAgICAgICAgICAgPC9yZGY6U2VxPgogICAgICAgICA8L3htcE1NOkhpc3Rvcnk+CiAgICAgICAgIDxkYzpmb3JtYXQ+aW1hZ2UvcG5nPC9kYzpmb3JtYXQ+CiAgICAgICAgIDxwaG90b3Nob3A6Q29sb3JNb2RlPjM8L3Bob3Rvc2hvcDpDb2xvck1vZGU+CiAgICAgICAgIDxwaG90b3Nob3A6SUNDUHJvZmlsZT5zUkdCIElFQzYxOTY2LTIuMTwvcGhvdG9zaG9wOklDQ1Byb2ZpbGU+CiAgICAgICAgIDx0aWZmOk9yaWVudGF0aW9uPjE8L3RpZmY6T3JpZW50YXRpb24+CiAgICAgICAgIDx0aWZmOlhSZXNvbHV0aW9uPjcyMDAwMC8xMDAwMDwvdGlmZjpYUmVzb2x1dGlvbj4KICAgICAgICAgPHRpZmY6WVJlc29sdXRpb24+NzIwMDAwLzEwMDAwPC90aWZmOllSZXNvbHV0aW9uPgogICAgICAgICA8dGlmZjpSZXNvbHV0aW9uVW5pdD4yPC90aWZmOlJlc29sdXRpb25Vbml0PgogICAgICAgICA8ZXhpZjpDb2xvclNwYWNlPjE8L2V4aWY6Q29sb3JTcGFjZT4KICAgICAgICAgPGV4aWY6UGl4ZWxYRGltZW5zaW9uPjM1MDwvZXhpZjpQaXhlbFhEaW1lbnNpb24+CiAgICAgICAgIDxleGlmOlBpeGVsWURpbWVuc2lvbj4xMDI8L2V4aWY6UGl4ZWxZRGltZW5zaW9uPgogICAgICA8L3JkZjpEZXNjcmlwdGlvbj4KICAgPC9yZGY6UkRGPgo8L3g6eG1wbWV0YT4KICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAKPD94cGFja2V0IGVuZD0idyI/PqavH9AAAAAgY0hSTQAAeiUAAICDAAD5/wAAgOkAAHUwAADqYAAAOpgAABdvkl/FRgAAI5hJREFUeNrsfWl0HNW57a6hq2fNsgZsDMhSQSUvkOkubrAvkBAgtjEZHy9g4wSwgVABA4GQmSEvhBBiG1cekAQCYTbENlOmm8F2SGJyVxKThIICt2R51GRLrZZaPdTwflRJbstdPVer1T57LS1J1VXnnPqqzu7vnPOd/VEgICgjIrf9bz+AupSf2iz/1yVjasPoQKTB0PQ/GQa+csrG371BLEkwm8ESExDkSZy16cgxx2O1ub5ziYkkwn2jGO0bNSia2uWt8X6i64Vt28kTIKgGUMQExxVp0vl6m2mOO4ZYJI5wXxjhvggmwhMINPr3+Oq813a9sP0X5OkREOIlmCni5PLwLNOdE6y0e4oORxHuiyDcF0Z8PAEA8Df4+3x13jX8i9ufJU+dgBAvQbHE6c1zaD79mHe228AwDIwfGke4bxThvlEkY+rUZ7467yF/ve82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";


/* ============================================================
 * SECURITY SETTINGS — shared password for protected report settings and FAQ save
 * Password: fr  (small letters). Change SETTINGS_PASSWORD to update.
 * ============================================================ */
/* Paste the deployed Web App URL of ITBL_Central_AppsScript.gs here (one time). Empty = this browser only. */
const CENTRAL_BAKED="https://script.google.com/macros/s/AKfycby9gsFSor1SUpKgEQJ4somLkcyWArCG0JNXVlm502oa88D8NVBuYDJv1Asj7urAgyIcfg/exec";
  /* optional: paste the deployed /exec URL here so every device gets it with the file */
let ITBL_CENTRAL=(function(){try{return (localStorage.getItem("itblCentralUrl")||"").trim()}catch(e){return ""}})()||CENTRAL_BAKED;
/* Backup App URL: paste the deployed /exec URL of ITBL_Backup_AppsScript.gs here once (optional, saved URL in Profile Settings also works). */
const BACKUP_BAKED="";
const SETTINGS_PASSWORD="fr";
const SETTINGS_PASSWORD_KEY="itblSettingsPassword";
function getSettingsPassword(){return lsGet(SETTINGS_PASSWORD_KEY)||SETTINGS_PASSWORD;}
/* Show / hide one password field without interrupting typing or focus. */
function togglePasswordVisibility(inputId,button){
  const input=document.getElementById(inputId);if(!input||!button)return;
  const reveal=input.type==="password";input.type=reveal?"text":"password";
  button.textContent=reveal?"Hide":"Show";
  button.setAttribute("aria-label",(reveal?"Hide":"Show")+" password");
  input.focus();
}
async function changeSettingsPassword(){
  const cur=document.getElementById("secCurrentPassword"),nw=document.getElementById("secNewPassword"),cf=document.getElementById("secConfirmPassword"),msg=document.getElementById("secPasswordMessage");
  if(!cur||!nw||!cf||!msg)return;
  msg.style.color="#b91c1c";
  if(!ITBL_CENTRAL&&cur.value!==getSettingsPassword()){msg.textContent="Current password is incorrect.";return;}
  if(nw.value.length<6){msg.textContent="New password must be at least 6 characters.";return;}
  if(nw.value!==cf.value){msg.textContent="New password and confirmation do not match.";return;}
  if(nw.value===cur.value){msg.textContent="Choose a different password.";return;}
  if(ITBL_CENTRAL){
    msg.style.color="#555";msg.textContent="Saving…";
    const r=await centralCall({action:"setpw",pw:cur.value,newpw:nw.value});
    if(r&&r.success){lsRawSet(SETTINGS_PASSWORD_KEY,nw.value);window.__itblPw=nw.value;window.__itblPwAt=Date.now();cur.value=nw.value=cf.value="";msg.style.color="#166534";msg.textContent="Password changed successfully for all computers.";return}
    msg.style.color="#b91c1c";msg.textContent=r&&r.wrong?"Current password is incorrect.":(r&&r.message)||"Cannot reach the server. Password not changed.";return;
  }
  lsSet(SETTINGS_PASSWORD_KEY,nw.value);
  cur.value=nw.value=cf.value="";msg.style.color="#166534";msg.textContent="Password changed successfully. The new password is now used across all protected settings in this browser.";
}
function askSettingsPassword(onOk){
  if(document.getElementById("pwOverlay"))return;
  const ov=document.createElement("div");ov.id="pwOverlay";
  ov.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:99999;display:flex;align-items:center;justify-content:center";
  ov.innerHTML='<div style="background:#fff;border:2px solid #15803d;border-radius:12px;padding:20px 22px;width:min(92vw,340px);box-shadow:0 8px 30px rgba(0,0,0,.3)">'
   +'<div style="font-weight:bold;font-size:15px;margin-bottom:10px">Settings Locked</div>'
   +'<div class="password-input-wrap"><input id="pwInput" type="password" autocomplete="off" placeholder="Enter password" style="width:100%;padding:9px;border:1px solid #bdb9aa;border-radius:7px;font-size:14px"><button type="button" class="password-toggle" id="pwToggle">Show</button></div>'
   +'<div id="pwErr" style="color:#dc2626;font-size:12px;margin-top:6px;min-height:16px"></div>'
   +'<div style="text-align:right;margin-top:2px"><a href="#" onclick="itblForgotSettingsPw();return false" style="font-size:12.5px;color:#15803d;font-weight:700">Forgot password?</a></div>'
   +'<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px"><button class="btn small secondary" id="pwCancel">Cancel</button><button class="btn small" id="pwOk">Unlock</button></div></div>';
  document.body.appendChild(ov);
  const inp=document.getElementById("pwInput");inp.focus();
  const close=()=>ov.remove();
  const submit=async()=>{
    const v=inp.value,err=document.getElementById("pwErr");
    const good=()=>{window.__itblPw=v;window.__itblPwAt=Date.now();try{lsRawSet(SETTINGS_PASSWORD_KEY,v)}catch(e){}close();onOk();};
    const bad=()=>{err.style.color="";err.textContent="Wrong password.";inp.value="";inp.focus();};
    if(v===SETTINGS_PASSWORD||v===getSettingsPassword()){if(!ITBL_CENTRAL)return good();const q=await Promise.race([centralCall({action:"verify",pw:v}),new Promise(r=>setTimeout(()=>r(null),4000))]);if(!q||q.success)return good()}
    if(ITBL_CENTRAL){
      err.style.color="#555";err.textContent="Checking…";
      const r=await centralCall({action:"verify",pw:v});
      if(r&&r.success)return good();
      if(r&&r.wrong)return bad();
      if(v===getSettingsPassword()||v===SETTINGS_PASSWORD)return good();
      err.style.color="";err.textContent="Wrong password.";inp.value="";inp.focus();return;
    }
    if(v===getSettingsPassword())good();else bad();
  };
  document.getElementById("pwOk").onclick=submit;
  document.getElementById("pwCancel").onclick=close;
  document.getElementById("pwToggle").onclick=function(){togglePasswordVisibility("pwInput",this);};
  inp.addEventListener("keydown",e=>{if(e.key==="Enter")submit();if(e.key==="Escape")close();});
}


/* ============================================================
 * FAQ (Others page) - password-protected Save & Confirm, Word export
 * ============================================================ */
const FAQ_KEY="itbl_faq_html";
const FAQ_OLD_DEFAULT="<h3>Frequently Asked Questions</h3><p><b>Q1. How do I generate a DLR report?</b><br>Upload the CSV, click Generate, then use Copy Image or Copy Text.</p><p><b>Q2. Image copied but not pasting?</b><br>Click Copy Image again, then press Ctrl+V in WhatsApp / Teams / Word.</p>";
const FAQ_PREVIOUS_DEFAULT="<h3>ITBL Report Generator – User Guide &amp; FAQ</h3>";
const FAQ_V1_DEFAULT=`<h3>ITBL Report Generator – FAQ</h3>
<h4>1. How do I generate a report?</h4>
<ul><li>Open the required report from the left menu.</li><li>Upload the correct MNO and/or IPTSP CSV file.</li><li>Wait for the upload status, then generate and review the report.</li><li>Use the available Copy or Download options shown on that report page.</li></ul>
<h4>2. Where are generated CSV files saved?</h4>
<ul><li>Generated 9xxx and 1xxx CSV files are listed in Drive Tool → Drive Backup.</li><li>Files are ordered by report group, with MNO shown before IPTSP.</li><li>Use Download CSV for one file or Download All to download the files separately. No ZIP file is created.</li><li>Backup files are stored in this browser on this device. They do not automatically sync to another browser or computer.</li></ul>
<h4>3. How do I set the Google Drive folder?</h4>
<ul><li>Open Drive Tool, paste the destination Google Drive folder link, and click Confirm.</li><li>Use Open Drive Folder to open the saved folder.</li><li>Download the required CSV files from Drive Backup and upload them to Google Drive.</li></ul>
<h4>4. What are the locked settings?</h4>
<ul><li>Use the View Settings button on the relevant report page to access report type, CSV columns, and mapping options.</li><li>Only change column mapping when the uploaded CSV uses different header names.</li></ul>
<h4>5. Can I edit this FAQ?</h4>
<ul><li>Yes. Edit the text in this section. Changes are saved in this browser.</li><li>Use Save & Confirm to save manually, or Download Word File to keep a separate copy.</li></ul>
<h4>6. Troubleshooting</h4>
<ul><li>If a report does not generate, check that the correct CSV was selected and that its column names match the report settings.</li><li>If a backup file is missing, click Refresh List and confirm that the report generation completed.</li><li>Use an up-to-date version of Chrome or Edge.</li></ul>`;
const FAQ_DEFAULT=`
<div class="faq-section-title">Getting Started</div>
<details class="faq-item"><summary>How do I create a report?</summary><div class="faq-answer"><ol><li>Choose the required report from the left navigation menu.</li><li>Select the correct CSV file in the relevant MNO or IPTSP upload box.</li><li>Wait for the upload status and Live Flow indicator to update.</li><li>Click the relevant <b>Generate</b> button, then review the report preview.</li><li>Use the available Copy or Download action to export the result.</li></ol><div class="faq-tip"><b>Best practice:</b> Confirm that you selected the correct reporting period and operator file before generating.</div></div></details>
<details class="faq-item"><summary>Which report tools are currently available?</summary><div class="faq-answer"><ul><li><b>DLR Report:</b> Upload MNO and IPTSP CSV files, generate report previews, and copy report images or text.</li><li><b>4xx/5xx Report:</b> Review HTTP client-side and server-side error activity, including totals, status-code distribution and operator statistics.</li><li><b>9xxx Report:</b> Generate MNO and IPTSP response-code reports, review previews, copy report images and download generated report CSV files.</li><li><b>1xxx Report:</b> Upload separate MNO and IPTSP CSV files, extract 1xxx error codes using the DLR mapping, review both report previews, copy images or text, and save the original CSVs to Drive Backup.</li><li><b>Delay and MNP Status:</b> These sections are currently marked as under construction.</li></ul></div></details>
<details class="faq-item"><summary>What does Upload → Generate → Copied mean?</summary><div class="faq-answer"><p>The Live Flow indicator tracks the report workflow. <b>Upload</b> confirms that a file has been selected and loaded; <b>Generate</b> indicates that report generation has completed; <b>Copied</b> indicates that a copy action has been completed. A step may remain inactive until its action is performed.</p></div></details>
<div class="faq-section-title">CSV Files &amp; Export</div>
<details class="faq-item"><summary>What CSV format should I upload?</summary><div class="faq-answer"><p>Upload a valid <b>.csv</b> file exported from the relevant reporting source. The file must contain the columns expected by that report. If the source uses different header names, review the report's View Settings and update the column mapping carefully.</p><p>Do not rename or remove required columns unless the mapping has also been updated.</p></div></details>
<details class="faq-item"><summary>What are the 9xxx generated CSV filenames?</summary><div class="faq-answer"><p>Generated 9xxx report CSV files follow these naming conventions:</p><ul><li><b>MNO:</b> <code>X9_M_YYYYMMDD_HH.csv</code></li><li><b>IPTSP:</b> <code>X9_I_YYYYMMDD_HH.csv</code></li></ul><p>The date and hour represent the report time window used by the generator. If a source timestamp cannot be read, the application may use its fallback timestamp.</p></div></details>
<details class="faq-item"><summary>Where can I find generated report CSV files?</summary><div class="faq-answer"><p>Open <b>Drive Tool → Drive Backup</b>. Files generated and saved by the report workflow appear in the backup list. The list is displayed vertically, one file per row. It is loaded when Drive Tool opens and updated when a new backup is saved. If the list appears outdated, use <b>🔄 Reset Page</b> in Drive Tool to reload the page.</p><p>Use the individual download action for one CSV, or <b>Download All</b> to download the available CSV files separately. The tool does not create a ZIP archive.</p><p><b>Original CSV protection:</b> New 9xxx and 1xxx Drive Backup entries store the uploaded CSV bytes unchanged. Only the filename is renamed; the rows, columns, encoding and contents are not regenerated.</p></div></details>
<details class="faq-item"><summary>How do I upload all backup CSV files directly to Google Drive?</summary><div class="faq-answer"><ol><li>Open <b>Drive Tool</b>.</li><li>Under <b>Google Drive Destination</b>, paste the destination Google Drive folder link.</li><li>Paste the deployed ITBL Auto-Upload Google Apps Script Web App URL ending in <b>/exec</b>.</li><li>Click <b>Change / Confirm Links</b> and complete the settings-password and second-confirmation steps.</li><li>In <b>Drive Backup</b>, click <b>Upload All to Google Drive</b>. This sends the original CSV backup files directly to the saved Drive folder and does <b>not</b> download them to your computer.</li></ol><p>Keep <b>Download CSV</b> or <b>Download All</b> for manual local downloads. Use <b>Open Drive Folder</b> to view the destination.</p></div></details>

<div class="faq-section-title">Reset &amp; Page Refresh</div>
<details class="faq-item"><summary>What does the 🔄 Reset Page button do?</summary><div class="faq-answer"><p><b>Reset Page</b> reloads the page you are currently using. After reloading, the application returns you to the same report or tool page—9xxx Report, 4xx/5xx Report, DLR Report or Drive Tool—so you do not have to find that page again from the menu.</p><p>It is a page refresh, not a full application or data reset. It reinitializes the page and clears temporary in-memory activity such as the current file selection, report preview and workflow status.</p></div></details>
<details class="faq-item"><summary>What are the benefits of using Reset Page?</summary><div class="faq-answer"><ul><li>Can resolve temporary display problems or a page that is not responding correctly.</li><li>Reloads the report interface and starts its page workflow again.</li><li>On <b>Drive Tool</b>, reloads the backup list so newly saved files can appear.</li><li>Keeps you on the same report or tool page after the reload.</li></ul><div class="faq-tip"><b>Recommended use:</b> Use Reset Page when a page looks stuck, its display seems outdated, or you need to reload the Drive Backup list.</div></div></details>
<details class="faq-item"><summary>Are there any disadvantages or things I should check first?</summary><div class="faq-answer"><ul><li>Any selected CSV file and temporary report preview may be cleared. You may need to select the CSV again and click <b>Generate</b>.</li><li>Temporary workflow progress, such as the current Upload → Generate → Copied state, starts over.</li><li>Finish any report you are working on and download or copy any required output before resetting.</li><li>Do not reset while a file is still being processed or an export is in progress.</li></ul><p><b>Important:</b> Reset Page does not delete saved report settings, mappings, the Security Settings password, the saved Drive folder link or existing Drive Backup files. Those saved items remain in this browser.</p></div></details>
<details class="faq-item"><summary>Does Reset Page restore default mappings or delete backup files?</summary><div class="faq-answer"><p>No. <b>Reset Page</b> only reloads the current page. To restore a mapping, use the separate <b>Reset Mapping to Default</b> option inside the relevant report settings. To delete backup files, use the dedicated backup deletion control—Reset Page will not delete them.</p></div></details>
<div class="faq-section-title">Report Settings</div>
<details class="faq-item"><summary>When should I use View Settings?</summary><div class="faq-answer"><p>Use <b>View Settings</b> when the uploaded CSV has different column headers, or when you need to adjust an available report type or mapping option. If the source CSV structure has not changed, keep the existing settings.</p></div></details>
<details class="faq-item"><summary>What is error or response-code mapping?</summary><div class="faq-answer"><p>Mapping connects a status or response code with its description or guidance text in the report. In the editable mapping area, follow the format shown on that page and keep one mapping entry per line. Save the changes after editing. Use the reset option if you need to restore the default mapping.</p></div></details>
<details class="faq-item"><summary>Can I change the report preparer's name or report status?</summary><div class="faq-answer"><p>Where available, select the report preparer and update the MNO or IPTSP report status in the relevant report page. Use the corresponding <b>Save</b> button when provided. Some fields are saved automatically in the current browser.</p></div></details>
<div class="faq-section-title">Security, Storage &amp; Troubleshooting</div>
<details class="faq-item"><summary>How does Security Settings work?</summary><div class="faq-answer"><p>Open <b>Security Settings</b> to change the settings password. The password change is shared by the password-protected settings areas in this browser, including DLR, 4xx/5xx, 9xxx and Drive settings.</p><p>This is browser-local protection. It does not provide a server-based account, email verification or SMS recovery, and it does not automatically synchronize to another device or browser.</p></div></details>
<details class="faq-item"><summary>Are my settings and backup files synchronized across devices?</summary><div class="faq-answer"><p>No. Settings and backup data are stored locally in the current browser on the current device. They are not automatically shared with another computer, browser profile or user. Download important CSV files and keep a separate backup when needed.</p></div></details>
<details class="faq-item"><summary>Why is my report not generating?</summary><div class="faq-answer"><ul><li>Confirm that the selected file is a valid CSV and belongs to the report you opened.</li><li>Check whether the expected time, status-code, client or response-code columns exist in the file.</li><li>Open View Settings and verify the column names if the CSV headers differ from the defaults.</li><li>Try uploading the file again, then wait for the upload status to finish before clicking Generate.</li></ul></div></details>
<details class="faq-item"><summary>Why is Copy Image not pasting into another application?</summary><div class="faq-answer"><p>Wait for the copy action to complete, then paste using <b>Ctrl + V</b> in the destination application. If it does not paste, click <b>Copy Image</b> again and retry. Browser clipboard permissions may affect copying; use a current version of Chrome or Edge.</p></div></details>
<details class="faq-item"><summary>What should I do if a backup file is missing?</summary><div class="faq-answer"><p>Confirm that report generation completed successfully, open <b>Drive Tool</b>, and check the automatically updated backup list. Only generated files saved by the report workflow appear there. If the file is still missing, regenerate the report and download the CSV directly from its report page where that option is available.</p></div></details>
<details class="faq-item"><summary>Can I edit, save or export this FAQ?</summary><div class="faq-answer"><p>Yes. The FAQ content is editable. To save changes in this browser, click <b>Save &amp; Confirm</b> and enter the settings password. You can also use <b>Download Word</b> to export a separate Word-compatible document.</p></div></details>
`;
/* FAQ EDITOR: edits stay in memory until Save & Confirm is password-authorized. */
const FAQ_V3=`<div class="faq-section-title">Getting Started</div>
<details class="faq-item"><summary>What does the left menu contain, and in what order?</summary><div class="faq-answer"><ol><li><b>🏠 Dashboard</b> – KPI tiles, charts, automatic analysis and workflow status.</li><li><b>📊 Daily Operational Summary</b> – shortcut to the report generators.</li><li><b>🧰 Report Tools</b> – 9xxx Report, 1xxx Report, 4xx/5xx Report, DLR Report, Delay Report.</li><li><b>🔄 MNP Status Report</b> – builds the disk / memory / swap report from raw Nagios data.</li><li><b>☁️ Drive Tool</b> – backup of generated CSV files and upload to Google Drive.</li><li><b>🔐 Security Settings</b> – change the settings password.</li><li><b>🛠️ Maintenance</b> – publish a maintenance notice on the Dashboard.</li><li><b>📡 Tracking</b> – access history of this tool.</li><li><b>📚 A2P Error Analysis</b> – searchable library of uploaded Word / Excel / PDF files.</li><li><b>❓ FAQ</b> – this help page.</li><li><b>☎️ Contact</b> – support contact details.</li></ol><p>The topics below follow the same order as this menu.</p></div></details>
<details class="faq-item"><summary>How do I create a report?</summary><div class="faq-answer"><ol><li>Open the required report from the left menu (<b>Report Tools</b>).</li><li>Select the correct CSV in the MNO or IPTSP upload box and wait for the upload status.</li><li>Click <b>Generate</b> to build the preview and check it.</li><li>Use <b>Copy Image</b> or <b>Copy Text</b> and paste into email, WhatsApp or Teams.</li></ol><div class="faq-tip"><b>Best practice:</b> confirm that you selected the correct reporting period and operator file before generating.</div></div></details>
<details class="faq-item"><summary>What does Upload → Generate → Copied mean?</summary><div class="faq-answer"><p>The Live Flow indicator tracks each step: <b>Upload</b> (CSV read), <b>Generate</b> (preview built), <b>Copied</b> (image or text copied). 9xxx and 1xxx also track <b>CSV</b> (file downloaded) and <b>Drive ☁</b> (file sent to Google Drive). A step stays inactive until you perform it.</p></div></details>
<details class="faq-item"><summary>Which browser should I use?</summary><div class="faq-answer"><p>Use the latest <b>Chrome or Edge</b>, opened on HTTPS or localhost. Copy Image needs clipboard permission, and the preview zoom feature uses the browser's CSS zoom.</p></div></details>
<div class="faq-section-title">🏠 Dashboard</div>
<details class="faq-item"><summary>What does the Dashboard show?</summary><div class="faq-answer"><p>KPI tiles, colour charts, an automatic analysis and a Workflow Status table for <b>DLR</b>, <b>9xxx</b>, <b>1xxx</b> and <b>4xx/5xx</b>, plus a short % Delayed graph for the Delay report. <b>Workflow Status</b> now also lists <b>Delay MNO</b> and <b>Delay IPTSP</b> (Upload → Generate → Copied). Data appears after you upload and generate a report.</p></div></details>
<details class="faq-item"><summary>How is the 1xxx error flow shown on the Dashboard?</summary><div class="faq-answer"><p>The Dashboard lists the 1xxx error codes found in the generated report together with their counts, so you can see the main error flow without opening the report page.</p></div></details>
<details class="faq-item"><summary>Why is there a notice at the top of the Dashboard?</summary><div class="faq-answer"><p>It is a <b>Maintenance Notice</b> published from the Maintenance menu. It disappears when the notice is removed.</p></div></details>
<div class="faq-section-title">📊 Daily Operational Summary</div>
<details class="faq-item"><summary>What is the Daily Operational Summary page for?</summary><div class="faq-answer"><p>It is a launch page. Select a report tool (9xxx, 1xxx, 4xx/5xx, DLR or Delay) from the dropdown and click <b>Open Report Generator</b> to jump straight to that generator.</p></div></details>
<div class="faq-section-title">🚨 9xxx Report</div>
<details class="faq-item"><summary>How do I generate the 9xxx report?</summary><div class="faq-answer"><ol><li>Upload the 9xxx <b>MNO</b> and/or <b>IPTSP</b> CSV in its own box.</li><li>Click <b>Generate MNO</b> / <b>Generate IPTSP</b> and review the preview.</li><li>Use <b>Copy MNO/IPTSP Image</b> or <b>📋 Copy Text</b>.</li><li>Use <b>↓ Download Original CSV</b> if you need the renamed original file.</li></ol></div></details>
<details class="faq-item"><summary>What does the 9xxx “High count” note show?</summary><div class="faq-answer"><p>After <b>Generate</b>, if the top code reaches the High count threshold, the report footer shows <b>High count: code – message = total | Client: name = count</b>. The client is the one with the most records for that code.</p></div></details>
<details class="faq-item"><summary>How does the report Status change automatically?</summary><div class="faq-answer"><p>In the 9xxx and 1xxx reports the Status always starts as <b>Normal</b>. After <b>Generate</b>, it becomes <b>High Alert</b> only if a client count is above the High count threshold (default 1000). Under the 1xxx Report Status boxes a line shows the highest client, its count and the threshold used. You can still edit the Status by hand.</p></div></details>
<details class="faq-item"><summary>What are the 9xxx CSV filenames?</summary><div class="faq-answer"><p><b>X9_M_YYYYMMDD_HH.csv</b> (MNO) and <b>X9_I_YYYYMMDD_HH.csv</b> (IPTSP). Date and hour come from the earliest CSV timestamp (Bangladesh time); the current time is used if no timestamp can be read. Only the filename changes – the CSV content stays exactly as uploaded.</p></div></details>
<details class="faq-item"><summary>How do I zoom the 9xxx report preview?</summary><div class="faq-answer"><ul><li>Use <b>−</b>, <b>100%</b> (reset) and <b>+</b> in the preview card title (50% – 400%).</li><li><b>Double-click</b> the preview to zoom to 200% at that point; double-click again to return to 100%.</li><li>When zoomed, drag with the mouse to move around, or hold <b>Ctrl</b> and scroll the mouse wheel to zoom.</li><li>Click <b>⛶</b> for a full-screen preview; press <b>Esc</b> or <b>✕</b> to close.</li></ul><p>Zoom only changes what you see. <b>Copy Image</b> always copies the full report at normal size.</p></div></details>
<div class="faq-section-title">🔢 1xxx Report</div>
<details class="faq-item"><summary>How do I generate the 1xxx report?</summary><div class="faq-answer"><p>Upload separate MNO and IPTSP CSV files, click <b>Generate</b>, review the preview, then copy the image or text. The 1xxx error codes are extracted using the DLR error-code mapping.</p></div></details>
<details class="faq-item"><summary>What does the 1xxx “High count” note show?</summary><div class="faq-answer"><p>After <b>Generate</b>, every code above the High count limit is listed in the report footer as <b>Code – description = total | Client: name = count</b> (the client with the most records for that code).</p></div></details>
<details class="faq-item"><summary>What are the 1xxx CSV filenames?</summary><div class="faq-answer"><p><b>X1_M_YYYYMMDD_HH.csv</b> (MNO) and <b>X1_I_YYYYMMDD_HH.csv</b> (IPTSP), named from the earliest CSV timestamp (Bangladesh time). The file content is not changed.</p></div></details>
<details class="faq-item"><summary>Does 1xxx Copy Image copy the whole report?</summary><div class="faq-answer"><p>Yes. Copy Image captures the <b>complete report</b> – full width and full height – however large the preview card is, whether the preview is zoomed or shown in full screen. Nothing is cut off. If the pasted picture still looks incomplete, click <b>Copy Image</b> again and wait for <b>✅ Copied!</b> before pressing Ctrl+V.</p></div></details>
<details class="faq-item"><summary>How do I zoom the 1xxx report preview?</summary><div class="faq-answer"><p>Same controls as 9xxx: <b>−</b> / <b>100%</b> / <b>+</b>, double-click on the preview, mouse drag and Ctrl + wheel while zoomed, and <b>⛶</b> for full screen (<b>Esc</b> to close).</p></div></details>
<div class="faq-section-title">🌐 4xx/5xx Report</div>
<details class="faq-item"><summary>How do I generate the 4xx/5xx report?</summary><div class="faq-answer"><ol><li>Upload the HTTP 4xx/5xx CSV. Start and end time are read from the time column.</li><li>Check the report settings (they are saved automatically).</li><li>Click <b>Generate</b>. The report shows client-side (4xx) and server-side (5xx) errors with totals, status-code distribution and operator statistics.</li><li>Copy the report text or image.</li></ol><p>If you click Generate without a CSV, a <b>blank report</b> (all operators 0 hits) is produced.</p></div></details>
<details class="faq-item"><summary>How do I keep the 4xx/5xx report aligned in WhatsApp?</summary><div class="faq-answer"><p>Click <b>📋 Copy Text Report</b> and paste into WhatsApp. The text is copied inside a monospace block (three backticks), with padded operator names and <b>Reporter / Status</b> lines, so every colon lines up exactly like the preview.</p></div></details>
<details class="faq-item"><summary>Does the 4xx/5xx data stay after refresh?</summary><div class="faq-answer"><p>Yes. The last uploaded CSV is kept in this browser (up to 48 hours) and the report is generated again automatically after a refresh. A new upload replaces it; <b>🔄 Reset Page</b> on the 4xx/5xx page clears it.</p></div></details>
<div class="faq-section-title">📨 DLR Report</div>
<details class="faq-item"><summary>What does the DLR table include?</summary><div class="faq-answer"><p>Every status code, including success (1000). Total and Error are shown below the table (Success is already counted in the table).</p></div></details>
<details class="faq-item"><summary>How do I generate the DLR report?</summary><div class="faq-answer"><ol><li>Select the report preparer and the MNO / IPTSP status.</li><li>Upload the MNO and/or IPTSP CSV.</li><li>Click <b>Generate</b> and review the preview (status code, error description, count, percentage).</li><li>Use <b>Copy Image</b> or <b>Copy Text</b>.</li></ol></div></details>
<details class="faq-item"><summary>How do I zoom the DLR report preview?</summary><div class="faq-answer"><p>Use <b>−</b> / <b>100%</b> / <b>+</b> in the preview title, double-click the preview to zoom in or out, and <b>⛶</b> for full screen (<b>Esc</b> to close).</p></div></details>
<details class="faq-item"><summary>Does the DLR data stay after refresh?</summary><div class="faq-answer"><p>Yes. The last uploaded MNO / IPTSP CSV is kept in this browser (up to 48 hours) and the report is generated again automatically after a refresh or a settings sync. A new upload replaces it; <b>🔄 Reset Page</b> on the DLR page clears it.</p></div></details>
<details class="faq-item"><summary>Why does the DLR description not change after I update the mapping on GitHub?</summary><div class="faq-answer"><p>A mapping that was never edited by hand follows the built-in default, so a new default published on GitHub appears automatically. A mapping you customised (View Settings → Save Mapping) is kept; use <b>Reset Default</b> to return to the built-in list.</p></div></details>
<div class="faq-section-title">⏱️ Delay Report</div>
<details class="faq-item"><summary>How do I generate the Delay Report?</summary><div class="faq-answer"><ol><li>Select the preparer and edit the MNO / IPTSP status (default: Normal).</li><li>Upload the Delay CSV (columns: @timestamp, ansRequestTime, ansResponseTime, applicableSmsGateway).</li><li>Click <b>Generate MNO</b> / <b>Generate IPTSP</b>, then <b>Copy Image</b> or <b>Download CSV</b>.</li></ol><p>Delay = response time − request time in whole seconds. <b>% Delayed</b> counts requests delayed by 1 second or more. View Settings (password) changes columns, threshold, highlight % and gateway order / names.</p></div></details>
<details class="faq-item"><summary>Is the Delay report tracked on the Dashboard?</summary><div class="faq-answer"><p>Yes. The Dashboard <b>Workflow Status</b> table shows Delay MNO and Delay IPTSP with Upload, Generate and Copied (Copy Image) steps.</p></div></details>
<details class="faq-item"><summary>Can I zoom the Delay report preview?</summary><div class="faq-answer"><p>Yes – same zoom controls, double-click zoom and full-screen button as the other reports.</p></div></details>
<div class="faq-section-title">🔄 MNP Status Report</div>
<details class="faq-item"><summary>How does the MNP Status Report work?</summary><div class="faq-answer"><ol><li>Paste the raw Nagios data into the box.</li><li>Choose the filters (≤ 20% free only, Auto 9 AM / 6 PM, all partitions, any hostname).</li><li>Click <b>▶ Generate Report</b> (or press <b>Ctrl + Enter</b>).</li><li>Use <b>Copy Text</b>, <b>Copy Image</b> or <b>Download TXT</b>.</li></ol></div></details>
<details class="faq-item"><summary>What rules does the MNP report follow?</summary><div class="faq-answer"><ul><li>Disk partitions are listed only when free space is 20% or less.</li><li>Memory is always included (used MB and %); Swap is always included (free MB and %).</li><li>One entry per host per service type.</li><li>Time is snapped to the nearest 09:00 AM or 06:00 PM.</li><li>PING, HTTP, SSH and other services are skipped.</li></ul></div></details>
<div class="faq-section-title">☁️ Drive Tool</div>
<details class="faq-item"><summary>How do I set the Google Drive destination?</summary><div class="faq-answer"><ol><li>Open <b>Drive Tool</b> (no password needed to open it).</li><li>Click <b>Unlock Drive Settings</b> and enter the settings password.</li><li>Paste the Google Drive folder link and the Apps Script Web App URL (ending in <b>/exec</b>).</li><li>Click <b>Change / Confirm Links</b> and complete the second confirmation.</li></ol><p>The folder link is shared by the 9xxx and 1xxx tools. Use <b>Open Drive Folder</b> to view it and <b>Test Web App</b> to check the endpoint.</p></div></details>
<details class="faq-item"><summary>Where are the generated CSV files?</summary><div class="faq-answer"><p>In <b>Drive Tool → Drive Backup</b>, one file per row. 9xxx and 1xxx entries keep the uploaded CSV bytes unchanged – only the filename is renamed. Each row has <b>Download CSV</b> and <b>☁ Upload</b> buttons.</p></div></details>
<details class="faq-item"><summary>How do I upload all files to Google Drive, and in what order?</summary><div class="faq-answer"><p>Click <b>☁ Upload All to Google Drive</b>. Files are uploaded <b>one by one in serial order</b>:</p><ul><li><b>⏳ Waiting #2 of 5</b> – queued, in order.</li><li><b>⬆ Uploading… 45%</b> – the file being uploaded right now (its row is highlighted).</li><li><b>✓ Uploaded</b> – finished. <b>✕ Failed</b> – upload failed; the reason is shown under the file.</li></ul><p>The status line shows which file is in progress, for example “Uploading 2 of 5”. Files already uploaded to the same folder are skipped, so no duplicates are created.</p></div></details>
<details class="faq-item"><summary>How do I upload a single backup file?</summary><div class="faq-answer"><p>Click <b>☁ Upload</b> on that file's row. Settings need not be unlocked, but the folder link and Web App URL must already be saved.</p></div></details>
<details class="faq-item"><summary>Why did a large CSV stay Pending?</summary><div class="faq-answer"><p>Files above 7 MB are sent in 8 MB chunks, one file at a time. For very large files copy the code from <b>Large-File Upload (250 MB+)</b>, deploy it as a new Web App version and save the new URL. This section is <b>locked</b>: click <b>Unlock Drive Settings</b> and enter the settings password to see it.</p></div></details>
<details class="faq-item"><summary>Is there an upload percentage?</summary><div class="faq-answer"><p>Yes. While a file uploads, its row shows <b>⬆ Uploading… NN%</b> with a small bar, and the status line shows the overall % for all files.</p></div></details>
<details class="faq-item"><summary>How can I tell whether a Drive upload succeeded?</summary><div class="faq-answer"><p>A row shows <b>✓ Uploaded</b> when the Web App confirms with {"success":true}. A browser CORS error can hide the confirmation even if the file arrived, so check the Drive folder if unsure.</p></div></details>
<details class="faq-item"><summary>What do Download All and Reset Backup do?</summary><div class="faq-answer"><p><b>Download All</b> downloads each available CSV separately (no ZIP). <b>Reset Backup</b> (no password) deletes the backup list stored in this browser, so download or upload important files first.</p></div></details>
<details class="faq-item"><summary>What does Reset Page do?</summary><div class="faq-answer"><p>It reloads the current page and clears the selected CSV, temporary preview and workflow status. On the DLR and 4xx/5xx pages it also clears the kept upload. Saved settings, the password, the Drive link and Drive Backup files are kept. Do not reset while a file is processing or uploading.</p></div></details>
<div class="faq-section-title">👤 Profile &amp; Sign-in</div>
<details class="faq-item"><summary>Where are Profile Settings and Log out?</summary><div class="faq-answer"><p>At the bottom of the left menu: <b>⚙️</b> opens Profile Settings and the red button logs you out.</p></div></details>
<details class="faq-item"><summary>How do I change my profile picture or login e-mail?</summary><div class="faq-answer"><p>Open <b>Profile Settings</b>. Click <b>Change photo</b> to set a picture (it replaces the letter in the circle), or change the <b>Email / Gmail</b> and click <b>Save Profile</b>. Profile, password and picture are sent to Central Sync immediately and the message shows <b>🌐 Central sync ✓</b> when they are applied on every device.</p></div></details>
<details class="faq-item"><summary>How do I reset a forgotten password?</summary><div class="faq-answer"><p>Use <b>Forgot password?</b> on the sign-in screen, enter the registered email or phone and click <b>Send reset code</b>. The same 6-digit code is sent to your Gmail through the <b>Main App URL</b> and the <b>Backup App URL</b> at the same time (plus Firebase if the mail extension is enabled, and SMS if configured). Enter the code from any one message. The result line shows which channel worked and why another failed.</p></div></details>
<details class="faq-item"><summary>What happens if a code cannot be sent?</summary><div class="faq-answer"><p>The Primary App URL is tried first, then the Backup App URL, then the Central Sync URL. Recipients must be listed in the script property <code>ALLOWED_TO</code>. SMS needs your own gateway in <code>SMS_URL</code>. Firebase only stores a record; it does not deliver the code.</p></div></details>
<details class="faq-item"><summary>How do the App URL, Backup App URL and Firebase work together?</summary><div class="faq-answer"><ul><li>Profile Settings → <b>App URL Test</b> is locked: click <b>Unlock</b> and enter the settings password to open, edit, test or save.</li><li>Main and Backup have their own <b>Ping</b> and <b>Send test</b> buttons. <b>Test auto failover</b> tries Main → Backup → Central.</li><li>Backup: deploy <b>ITBL_Backup_AppsScript.gs</b> (preferably from another Google account), paste its /exec URL in <b>Backup App URL</b> and click <b>Save &amp; sync</b>. It is then used on every device.</li><li>The <b>Firebase</b> card is hidden; click its title. Edit and Save need the settings password and are synced. <b>Test connection (ping)</b> shows Connected / Disconnected.</li><li>Firebase can only e-mail a reset code if the Firestore “Trigger Email” extension is installed; tick the box only then.</li><li>The small icon between ⚙️ and Log out shows the server state: animated 🔍 checking, 🔄 syncing, ⏳ pending, ✅ connected, ⚪ no URL set.</li></ul></div></details>
<details class="faq-item"><summary>How do I see whether App URL and Firebase are connected?</summary><div class="faq-answer"><p>Look at the small icon between ⚙️ and Log out: <b>🔍</b> (moving) = checking the server, <b>🔄</b> (spinning) = syncing, <b>⏳</b> (flipping) = pending / server not reachable yet, <b>✅</b> = connected, <b>⚪</b> = no server URL set. Hover it for details. It re-checks every 60 seconds; Profile Settings → <b>Live Connection Status</b> shows the same result.</p></div></details>
<div class="faq-section-title">🔐 Security Settings</div>
<details class="faq-item"><summary>How does Security Settings work?</summary><div class="faq-answer"><p>It changes the settings password used by DLR, 4xx/5xx, 9xxx, 1xxx and Drive settings in this browser. Enter the current password, the new password twice, and click <b>Save New Password</b>.</p></div></details>
<details class="faq-item"><summary>Which actions need the security password?</summary><div class="faq-answer"><p>View Settings, Drive links, Maintenance notice, Tracking clear, FAQ save and A2P Error Analysis upload / delete. After a correct entry it stays unlocked for 5 minutes.</p></div></details>
<details class="faq-item"><summary>Are my settings synchronized across devices?</summary><div class="faq-answer"><p>With Central Sync connected, password-protected settings (mapping, Drive links, FAQ, Maintenance notice, password) are shared with every computer. A sync never reloads the page while a report is open, so your data stays. Uploaded CSVs and Drive Backup files always stay in the current browser.</p></div></details>
<div class="faq-section-title">🛠️ Maintenance</div>
<details class="faq-item"><summary>How do I publish a maintenance notice?</summary><div class="faq-answer"><ol><li>Open <b>Maintenance</b> and write the date, time and affected service.</li><li>Click <b>📢 Publish &amp; Save</b> and enter the settings password.</li></ol><p>Use <b>🗑️ Remove Notice</b> (password) to take it down.</p></div></details>
<details class="faq-item"><summary>Who can see the maintenance notice?</summary><div class="faq-answer"><p>It appears at the top of the Dashboard. With Central Sync it is shown on every connected computer.</p></div></details>
<div class="faq-section-title">📡 Tracking</div>
<details class="faq-item"><summary>What does the Tracking menu show?</summary><div class="faq-answer"><p>Every visit is logged with BD time, public IP, IP type, local/private IP (when the browser allows it), approximate location, service provider and device. Records are kept for 72 hours, then deleted automatically. Use <b>Refresh &amp; Log</b> to add a fresh entry and <b>Export CSV</b> to download history.</p></div></details>
<details class="faq-item"><summary>Why is the local/private IP sometimes hidden, and how accurate is the location?</summary><div class="faq-answer"><p>Browsers can hide the local IP for privacy. Location is approximate (city / ISP level), not exact.</p></div></details>
<details class="faq-item"><summary>How do I connect Central Sync?</summary><div class="faq-answer"><ol><li>Create a Google Sheet, open <b>Extensions → Apps Script</b> and paste the <b>ITBL_Central_AppsScript.gs</b> code.</li><li>Click <b>Deploy → New deployment → Web app</b> (Execute as: Me, Access: Anyone) and copy the URL.</li><li>Paste it into <code>const ITBL_CENTRAL=""</code> in the HTML file and upload the file again.</li></ol><p>“Central sync: not connected” means this URL is empty or unreachable; settings then stay local to this browser.</p></div></details>
<details class="faq-item"><summary>How do I clear tracking history?</summary><div class="faq-answer"><p>Click <b>🧹 Clear History</b> and enter the settings password.</p></div></details>
<div class="faq-section-title">📚 A2P Error Analysis</div>
<details class="faq-item"><summary>What is A2P Error Analysis and how do I use it?</summary><div class="faq-answer"><p>Upload Word (.docx), Excel (.xlsx / .xls / .csv) or PDF files (drag &amp; drop or select). They are read in the page and auto-saved in this browser. Search finds text inside Word / Excel files. Upload and delete need the security password.</p></div></details>
<details class="faq-item"><summary>How do I edit the A2P Error Description (CP ↔ ANS)?</summary><div class="faq-answer"><ol><li>Open <b>A2P Error Analysis</b> → the built-in document.</li><li>Click <b>✏️ Edit (password)</b> and enter the settings password.</li><li>Change the 1xxx or 9xxx rows (fields separated by <b>##</b>) and click <b>Save &amp; sync to all devices</b>.</li><li><b>↩ Default</b> restores the original list. Download it any time as Word, Excel (CSV) or PDF.</li></ol></div></details>
<div class="faq-section-title">🎛️ Central Control</div>
<details class="faq-item"><summary>What is Central Control and who can open it?</summary><div class="faq-answer"><p>It manages <b>Central Sync</b> (Google Apps Script + Google Sheet). Opening the page needs the settings password. Status shows <b>✓ Connected</b>, <b>⏳ Pending</b> or <b>✕ Not connected</b>.</p></div></details>
<details class="faq-item"><summary>How do I connect it?</summary><div class="faq-answer"><ol><li>Open Central Control and copy the Apps Script code shown there.</li><li>Create a Google Sheet → Extensions → Apps Script → paste → Deploy as Web app (Anyone).</li><li>Paste the /exec URL, click <b>Save</b>, then <b>Test Web App</b>. Optionally link a Google Sheet.</li></ol></div></details>
<details class="faq-item"><summary>What gets synchronised across browsers and devices?</summary><div class="faq-answer"><p>Every saved setting (report settings, reporter names, statuses, mappings, Drive links, FAQ, Maintenance notice) and the IP tracking history. Other devices receive changes automatically within about a minute.</p></div></details>
<div class="faq-section-title">🆕 Latest Updates</div>
<details class="faq-item"><summary>What is the NXT operator in the 4xx/5xx report?</summary><div class="faq-answer"><p><b>NXT</b> is the short name of <b>Next Online</b> (IPTSP). It is now in the default operator list, so the 4xx/5xx report shows it. Rows whose operator column says <b>NXT</b> or <b>Next Online</b> are counted under NXT. Saved settings that do not have it get NXT added automatically; you can also edit the list in <b>View Settings → Operators in report</b>.</p></div></details>
<details class="faq-item"><summary>Do View Settings (Report Type / CSV Columns / Mapping) sync to every device?</summary><div class="faq-answer"><p>Yes. Opening View Settings needs the settings password. Every change in 9xxx, 1xxx, DLR, Delay and 4xx/5xx settings is saved on this browser and pushed to Central Sync, then applied on all devices within about a minute. The line at the top of each settings panel shows the sync status: <b>✓ connected</b>, <b>⏳ pending</b> or <b>✕ not connected</b>.</p></div></details>
<details class="faq-item"><summary>How do I change the Central Control Web App URL or Google Sheet?</summary><div class="faq-answer"><ol><li>Open <b>Central Control</b> (settings password).</li><li>Click <b>✏️ Edit URL</b> or <b>✏️ Edit Sheet</b> and enter the password again to unlock the field.</li><li>Paste the new link and click <b>Save</b>. The new Web App URL is tested first; if it works, it is pushed to the old server too, so every other device switches automatically.</li></ol><p>To give a brand-new browser the URL instantly, use <b>Copy hard-code line</b> and replace <b>CENTRAL_BAKED</b> in the HTML once.</p></div></details>
<details class="faq-item"><summary>Can I edit and test the Drive folder link and Web App URL?</summary><div class="faq-answer"><p>Yes. Unlock Drive Settings, edit the folder link and the ITBL Auto-Upload Web App URL, then use <b>🧪 Test Web App</b> or <b>🧪 Test Folder Link</b>. Saving needs the settings password twice, and the saved links sync to all devices; the status line shows whether sync worked.</p></div></details>
<details class="faq-item"><summary>Why does the sign-in page show only “Report Operations”?</summary><div class="faq-answer"><p>The sign-in page now shows the company logo and the title <b>Report Operations</b>. On a new device the account is fetched from Central Sync first, so you only ever see the final sign-in view.</p></div></details>
<details class="faq-item"><summary>How do I change the Live Activity Web App URL?</summary><div class="faq-answer"><p>Open <b>Drive Tool → Live Drive Activity</b>. The URL field is locked: click <b>✏️ Edit URL</b>, enter the settings password, paste the new /exec URL and click <b>Save URL</b> (password again). It is tested, saved and synced to all devices. The badge shows <b>✓ Connected</b> or <b>✕ Disconnected</b> for the server.</p></div></details>
<details class="faq-item"><summary>Why was data missing from some 4xx/5xx or DLR files?</summary><div class="faq-answer"><p>A stray double-quote inside an unquoted log line used to make the CSV reader skip the rows after it. The reader now treats such quotes as plain text, so every row is read. Re-upload the file and generate again.</p></div></details>
<div class="faq-section-title">❓ FAQ</div>
<details class="faq-item"><summary>Who can edit this FAQ, and does it sync to other devices?</summary><div class="faq-answer"><p>Only the admin. Click <b>Edit FAQ (admin)</b>, enter the settings password, edit, then click <b>Save &amp; Confirm</b>. When Central Sync shows <b>✓ connected</b>, the FAQ is saved for every browser and device; pages that are already open refresh on the next sync.</p></div></details>
<details class="faq-item"><summary>Can I search, edit, save or export this FAQ?</summary><div class="faq-answer"><ul><li><b>Search</b> – type in the search box; <b>Expand All / Collapse All</b> opens or closes every topic.</li><li><b>Edit</b> – the FAQ text is editable; changes stay temporary until you click <b>Save &amp; Confirm</b> and enter the password.</li><li><b>↓ Download Word</b> exports a separate copy.</li></ul></div></details>
<div class="faq-section-title">☎️ Contact</div>
<details class="faq-item"><summary>Who do I contact for help?</summary><div class="faq-answer"><p>Service Assurance Team, ITBL – Phone: <b>01303446670</b>, Email: <b>ferdous.frz.it@gmail.com</b>.</p></div></details>
<div class="faq-section-title">Troubleshooting</div>
<details class="faq-item"><summary>Why is my report not generating?</summary><div class="faq-answer"><ul><li>Confirm the file is a valid CSV that belongs to the report you opened.</li><li>Check that the time, status-code, client or response-code columns exist.</li><li>Open View Settings and verify column names if the headers differ.</li><li>Upload again and wait for the upload status before clicking Generate.</li></ul></div></details>
<details class="faq-item"><summary>Why is Copy Image not pasting, or the pasted image incomplete?</summary><div class="faq-answer"><ul><li>Open the file on HTTPS or localhost in Chrome / Edge and allow clipboard access.</li><li>Wait for <b>Copied</b> before pressing Ctrl+V.</li><li>Copy Image copies the full report regardless of preview size or zoom. The image is cropped tightly to the table, so there is no blank space on the left or right.</li><li>If it still fails, a window opens with the finished image: click <b>Copy Image</b>, <b>Download PNG</b>, or right-click the image and choose <b>Copy image</b>.</li></ul></div></details>
<details class="faq-item"><summary>"Image copy failed: Document is not focused" – what does it mean?</summary><div class="faq-answer"><ul><li>The browser only lets a page write to the clipboard while its window is focused (for example not while DevTools or another window is active).</li><li>The tool now retries automatically. If the browser still blocks it, click inside the page and use the <b>Copy Image</b> button in the window that opens.</li></ul></div></details>
<details class="faq-item"><summary>Why did the 1xxx image header show blank "Grand Total" and "Count of ansResponseCode" cells?</summary><div class="faq-answer"><p>Merged (rowspan) header cells were dropped when the image was drawn. The 1xxx header is now built from two joined rows, so <b>Count of ansResponseCode</b> and <b>Grand Total</b> always appear in the copied image.</p></div></details>
<details class="faq-item"><summary>What is the Live Tracking card on the Dashboard?</summary><div class="faq-answer"><p>It shows the last 5 visits, total visits and unique IPs in the last 72 hours, and refreshes every 30 seconds. A green <b>\u2713 Connected</b> means the central history from all devices is being read. Open the <b>Tracking</b> page for the full list and CSV export.</p></div></details>
<details class="faq-item"><summary>The preview is too small or too large – what can I do?</summary><div class="faq-answer"><p>Use the zoom controls in the preview title (− / 100% / + / ⛶) or double-click the preview. Click <b>100%</b> to return to normal size.</p></div></details>
`;
const FAQ_VER="v20";
function faqInit(){
  const ed=document.getElementById("faqEditor");if(!ed)return;
  let content=lsGet(FAQ_KEY);
  if(lsGet("itbl_faq_ver")!==FAQ_VER){
    if(content&&content!==FAQ_V3)lsSet("itbl_faq_html_backup_prev",content);
    content=FAQ_V3;(typeof lsRawSet==="function"?lsRawSet:lsSet)(FAQ_KEY,content);(typeof lsRawSet==="function"?lsRawSet:lsSet)("itbl_faq_ver",FAQ_VER);
  }
  ed.innerHTML=content||FAQ_V3;
  ed.addEventListener("input",()=>{const st=document.getElementById("faqState");if(st)st.textContent="Unsaved changes — password required to confirm";});
}
function faqFilter(q){const ed=document.getElementById("faqEditor"),empty=document.getElementById("faqNoResults");if(!ed)return;const term=(q||"").trim().toLowerCase();let shown=0;ed.querySelectorAll("details.faq-item").forEach(item=>{const match=!term||item.textContent.toLowerCase().includes(term);item.style.display=match?"":"none";if(match)shown++;});ed.querySelectorAll(".faq-section-title").forEach(h=>{let next=h.nextElementSibling,has=false;while(next&&!next.classList.contains("faq-section-title")){if(next.matches("details.faq-item")&&next.style.display!=="none")has=true;next=next.nextElementSibling;}h.style.display=has?"":"none";});if(empty)empty.style.display=shown?"none":"block";}
function faqExpandAll(open){document.querySelectorAll("#faqEditor details.faq-item").forEach(item=>{if(item.style.display!=="none")item.open=!!open;});}
function faqOpen(){const p=document.getElementById("faqPanel");if(p)p.style.display="block";}
function faqLock(){faqSaveConfirm();}
function faqSaveConfirm(){
  const ed=document.getElementById("faqEditor");if(!ed)return;
  askSettingsPassword(()=>{
    lsSet(FAQ_KEY,ed.innerHTML);
    const st=document.getElementById("faqState");if(st)st.textContent="Saved & Confirmed ✓";
    alert("FAQ saved and confirmed in this browser.");
  });
}
function faqDownloadWord(){const html=document.getElementById("faqEditor").innerHTML;const doc='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>ITBL FAQ</title></head><body style="font-family:Times New Roman;font-size:12pt">'+html+'</body></html>';const blob=new Blob(["\\ufeff",doc],{type:"application/msword"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="ITBL-FAQ.doc";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}
window.addEventListener("load",faqInit);

/* ============================================================
 * SECTION 1: CONFIGURATION & ERROR CODE MAPPINGS
 * ============================================================ */
const COMPANY_NAME="Infozillion Teletech BD Ltd.";

/* DLR error codes (MNO & IPTSP reports) */
const DLR_ERROR_DESCRIPTIONS={
"1000":"Success","1001":"IP Blacklist","1002":"Invalid Username","1003":"Invalid Password",
"1004":"Parameter missing","1005":"Invalid Parameter","1006":"CLI/Masking Invalid","1007":"Account Barred",
"1008":"Insufficient Balance","1009":"DND User","1010":"Invalid MSISDN","1011":"Duplicate Transaction ID",
"1012":"Message lengths exceed","1013":"No Request found","1014":"Delivery pending","1015":"TPS Limit Exceeded",
"1016":"Number Barred","1017":"API is not allowed for user","1018":"No Live Campaign","1019":"Messagebody Invalid",
"1020":"Internal Server Error","1021":"CLI/Masking Already Exists","1050":"Allowed campaigns limit exceeded",
"1051":"Allowed SMS quota is completed","1052":"Submission record not found","1053":"Invalid Transaction Id",
"1054":"MSISDN Limit Exceeded","1429":"Too Many Request. Try in a Minute."
};

/* Default HTTP 4xx/5xx descriptions (editable in the UI mapping field) */
const HTTP_STATUS_DESCRIPTIONS={
"400":"Bad Request","401":"Unauthorized","402":"Payment Required","403":"Forbidden","404":"Not Found",
"405":"Method Not Allowed","406":"Not Acceptable","407":"Proxy Authentication Required","408":"Request Timeout",
"409":"Conflict","410":"Gone","411":"Length Required","412":"Precondition Failed","413":"Payload Too Large",
"414":"URI Too Long","415":"Unsupported Media Type","416":"Range Not Satisfiable","417":"Expectation Failed",
"418":"I'm a teapot","421":"Misdirected Request","422":"Unprocessable Entity","423":"Locked","424":"Failed Dependency",
"425":"Too Early","426":"Upgrade Required","428":"Precondition Required","429":"Too Many Requests",
"431":"Request Header Fields Too Large","451":"Unavailable For Legal Reasons","500":"Internal Server Error",
"501":"Not Implemented","502":"Bad Gateway","503":"Service Unavailable","504":"Gateway Timeout",
"505":"HTTP Version Not Supported","506":"Variant Also Negotiates","507":"Insufficient Storage",
"508":"Loop Detected","510":"Not Extended","511":"Network Authentication Required"
};

/* Operators listed (in this order) in the 4xx/5xx report */
/* >>> NEW OPERATOR? Just add its code to this ONE line (order = report order). Or type it in the "Operators" field in the UI. <<< */
const REPORT_OPERATORS="GP,RB,BL,TT,ADN,FN,MN,BR,RT,AIT,MTN,PRM,RCO,BN,WBL,RDT,BOS,BTC,LNK,ICO,AGI,ICC,RGI,TIL,NXT".split(",");
function getOperators(){const el=document.getElementById("httpOperators");const v=el?el.value.split(/[,\s]+/).map(x=>x.trim().toUpperCase()).filter(Boolean):[];return [...new Set(v.length?v:REPORT_OPERATORS)];}

/* Aliases so full names (Grameenphone, Robi...) are also detected */
const OPERATOR_ALIASES={
"GP":["grameenphone","grameen","gp"],"RB":["robi","axiata","rb"],"BL":["banglalink","bl"],"TT":["teletalk","tt"],
"MTN":["mtn"],"ADN":["adn"],"FN":["fn"],"MN":["mn"],"BR":["br"],"RT":["rt"],"AIT":["ait"],"PRM":["prm"],
"RCO":["rco"],"BN":["bn"],"WBL":["wbl"],"RDT":["rdt"],"BOS":["bos"],"BTC":["btc"],"LNK":["lnk"],"ICO":["ico"],
"AGI":["agi"],"ICC":["icc"],"RGI":["rgi"],"TIL":["til"],"NXT":["next online","nextonline","nxt"]
};

/* ============================================================
 * SECTION 2: GLOBAL STATE & HELPERS
 * ============================================================ */
const $=id=>document.getElementById(id);
const reportData={mno:null,iptsp:null,http:null};
const r9Flow={mno:{up:false,gen:false,copied:false,csv:false,drive:false,name:""},iptsp:{up:false,gen:false,copied:false,csv:false,drive:false,name:""}};
const r1Flow={mno:{up:false,gen:false,copied:false,csv:false,drive:false,name:""},iptsp:{up:false,gen:false,copied:false,csv:false,drive:false,name:""}};
const dyFlow={mno:{up:false,gen:false,copied:false,name:""},iptsp:{up:false,gen:false,copied:false,name:""}};
const flow={mno:{up:false,gen:false,copied:false,name:""},iptsp:{up:false,gen:false,copied:false,name:""},http:{up:false,gen:false,copied:false,name:""}};
const activity=[];
function logActivity(t){
    const ts=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date());
    activity.unshift({ts,t});if(activity.length>8)activity.pop();
    if(typeof renderGraphs==="function")renderGraphs();
}
/* Copy text: modern API first, then textarea+execCommand (works where the Clipboard API is blocked) */
function copyTextSmart(text){
    return new Promise(resolve=>{
        const fb=()=>{const a=document.createElement("textarea");a.value=text;a.style.cssText="position:fixed;left:0;top:0;opacity:0";document.body.appendChild(a);a.focus();a.select();let ok=false;try{ok=document.execCommand("copy");}catch(e){}a.remove();resolve(ok);};
        try{
            if(navigator.clipboard&&navigator.clipboard.writeText&&window.isSecureContext)navigator.clipboard.writeText(text).then(()=>resolve(true)).catch(fb);
            else fb();
        }catch(e){fb();}
    });
}

/* safe localStorage */
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}

function escapeHTML(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function statusColor(t){return /resolved|normal|completed|stable/i.test(t)?"#16834a":/fail|error|critical|persist/i.test(t)?"#d04444":"#111111";}
function getStatus(type){const id=type==="mno"?"dlrStatusMno":type==="iptsp"?"dlrStatusIptsp":"httpReportStatus";return ($(id).value||"").trim()||"Normal";}

/* apply logo */
document.querySelectorAll("img[data-logo]").forEach(i=>{const fallback=()=>{i.style.display="none";if(!i.nextElementSibling||!i.nextElementSibling.classList.contains("logo-fallback")){const n=document.createElement("div");n.className="logo-fallback";n.textContent="INFOZILLION TELETECH BD LTD.";n.style.cssText="font-weight:900;color:#111;border:2px solid #15803d;padding:8px 12px;border-radius:6px";i.insertAdjacentElement("afterend",n);}};if(LOGO_SRC){i.src=LOGO_SRC;i.onerror=fallback;}else fallback();});

function setFileStatus(type){
    const f=flow[type],el=$(type+"FileStatus");
    el.classList.toggle("ok",f.up);
    el.innerHTML=f.up?"Uploaded: "+escapeHTML(f.name)+(f.gen?" &nbsp;·&nbsp; Generated":""):"No file selected";
}
function setCopyBtn(type){
    const b=$("copyBtn-"+type);if(!b)return;
    b.classList.toggle("done",flow[type].copied);
    b.textContent=flow[type].copied?"Copied":"Copy "+type.toUpperCase()+" Image";
}
function flowRow(key,label){
    const f=flow[key],d=reportData[key],st=getStatus(key),col=statusColor(st);
    const node=(t,on)=>`<span class="fnode ${on?"on":""}">${t}</span>`;
    const chip=(l,v,c)=>`<span class="fchip ${c||""}"><small>${l}</small><b>${v}</b></span>`;
    let chips="";
    if(key==="http"){
        if(d&&d.hits!==undefined)chips=chip("Total",d.hits)+chip("4xx",d.t4,"warn")+chip("5xx",d.t5,"bad");
    }else if(d){
        const rate=d.total?d.success/d.total*100:0;
        chips=chip("Errors",d.errors.toLocaleString(),d.errors?"bad":"")+chip("Error types",d.counts.filter(c=>c.code!=="1000").length);
    }
    if(!chips)chips='<span class="fchip"><small>No report yet</small></span>';
    return `<div class="frow"><div class="fname">${label}${f.up?`<small class="ffile" title="${escapeHTML(f.name)}">${escapeHTML(f.name)}</small>`:""}</div><div class="fsteps">${node("Upload",f.up)}<i class="farrow">→</i>${node("Generate",f.gen)}<i class="farrow">→</i>${node("Copied",f.copied)}</div><div class="fchips">${chips}<span class="fpill" style="color:${col};border-color:${col}">${escapeHTML(st)}</span></div></div>`;
}
function hbars(items,color){
    const max=Math.max(1,...items.map(i=>i.v));
    return items.length?items.map(i=>`<div class="gb"><div class="gl"><span>${escapeHTML(i.l)}</span><b>${i.v.toLocaleString()}</b></div><div class="gt"><div style="width:${i.v/max*100}%;background:${i.c||color}"></div></div></div>`).join(""):'<div class="gempty">No data yet</div>';
}
function stack(a,b,ca,cb,la,lb){
    const t=a+b;if(!t)return '<div class="gempty">No data yet</div>';
    return `<div class="gs"><div style="width:${a/t*100}%;background:${ca}"></div><div style="width:${b/t*100}%;background:${cb}"></div></div><div class="gleg"><span style="color:${ca}">■ ${la} ${a.toLocaleString()} (${(a/t*100).toFixed(1)}%)</span><span style="color:${cb}">■ ${lb} ${b.toLocaleString()} (${(b/t*100).toFixed(1)}%)</span></div>`;
}
function donut(pct,color,label,sub){
    const r=34,c=2*Math.PI*r,off=c*(1-Math.max(0,Math.min(100,pct))/100);
    return `<div class="gdonut"><svg viewBox="0 0 90 90" width="92" height="92"><circle cx="45" cy="45" r="${r}" fill="none" stroke="#e7e5dc" stroke-width="10"/><circle cx="45" cy="45" r="${r}" fill="none" stroke="${color}" stroke-width="10" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 45 45)"/><text x="45" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#111">${label}</text></svg><div>${sub}</div></div>`;
}

function r9Dash(t){try{return r9State[t]||null}catch(e){return null}}
function r9DashCfgMap(){try{return r9ParseMap(r9GetCfg().mapping)}catch(e){return {}}}
function r9FlowRow(t,label){
    const f=r9Flow[t],d=r9Dash(t),mp=r9DashCfgMap();
    let st="Normal";try{st=(r9$(t==="mno"?"r9MnoReportStatus":"r9IptspReportStatus").value||"").trim()||"Normal"}catch(e){}
    const col=statusColor(st);
    const node=(x,on)=>`<span class="fnode ${on?"on":""}">${x}</span>`;
    const chip=(l,v,c)=>`<span class="fchip ${c||""}"><small>${l}</small><b>${v}</b></span>`;
    let chips="";
    if(d){
        const top=d.order.slice().sort((a,b)=>d.counts[b]-d.counts[a])[0];
        const ok=d.counts["9000"]||0;
        chips=chip("Total",d.total.toLocaleString())+chip("Codes",d.order.length)+(top?chip("Top code",top+" × "+d.counts[top].toLocaleString(),top==="9000"?"good":"bad"):"");
    }
    if(!chips)chips='<span class="fchip"><small>No report yet</small></span>';
    return `<div class="frow"><div class="fname">${label}${f.up?`<small class="ffile" title="${escapeHTML(f.name)}">${escapeHTML(f.name)}</small>`:""}</div><div class="fsteps">${node("Upload",f.up)}<i class="farrow">→</i>${node("Generate",f.gen)}<i class="farrow">→</i>${node("Copied",f.copied)}</div><div class="fchips">${chips}<span class="fpill" style="color:${col};border-color:${col}">${escapeHTML(st)}</span></div></div>`;
}
function r9Cards(card){
    const mp=r9DashCfgMap();
    const codes=t=>{const d=r9Dash(t);return d?hbars(d.order.slice().sort((a,b)=>d.counts[b]-d.counts[a]).slice(0,8).map(c=>({l:c+(mp[c]?" "+mp[c].msg:""),v:d.counts[c],c:c==="9000"?"#16834a":"#d04444"})),"#d04444"):hbars([]);};
    const clients=t=>{const d=r9Dash(t);if(!d)return hbars([]);const tot=Object.keys(d.map).map(c=>({l:c,v:Object.values(d.map[c]).reduce((a,b)=>a+b,0)})).sort((a,b)=>b.v-a.v).slice(0,5);return hbars(tot,"#111827");};
    const m=r9Dash("mno"),i=r9Dash("iptsp");
    const cmp=(m||i)?stack(m?m.total:0,i?i.total:0,"#2563eb","#7c3aed","MNO","IPTSP"):stack(0,0);
    const okrate=t=>{const d=r9Dash(t);if(!d||!d.total)return donut(0,"#9ca3af","—","9xxx "+t.toUpperCase());const r=(d.counts["9000"]||0)/d.total*100;return donut(r,r>=95?"#16834a":r>=80?"#c58a00":"#d04444",r.toFixed(1)+"%","9xxx "+t.toUpperCase()+" 9000");};
    return card("9xxx MNO vs IPTSP — Total Records",cmp)
      +card("9xxx MNO — Code Counts",codes("mno"))+card("9xxx IPTSP — Code Counts",codes("iptsp"))
      +card("9xxx MNO — Top Clients",clients("mno"))+card("9xxx IPTSP — Top Clients",clients("iptsp"));
}
function dlrErr(k){const d=reportData[k];if(!d)return null;const l=d.counts.filter(c=>c.code!=="1000").map(c=>({k:c.code,l:c.code+" "+c.description,v:c.count}));return {n:l.reduce((a,x)=>a+x.v,0),list:l}}
function r9Err(t){const d=r9Dash(t);if(!d)return null;const mp=r9DashCfgMap(),l=d.order.filter(c=>c!=="9000").map(c=>({k:c,l:c+(mp[c]?" "+mp[c].msg:""),v:d.counts[c]}));return {n:l.reduce((a,x)=>a+x.v,0),list:l,d,mp}}
function renderKpis(){
    const el=$("homeKpis");if(!el)return;
    const t=(ic,l,v,s,c)=>`<div class="kt" style="background:${c}"><small>${ic} ${l}</small><b>${v}</b><span>${s||"&nbsp;"}</span></div>`;
    const dm=dlrErr("mno"),di=dlrErr("iptsp"),rm=r9Err("mno"),ri=r9Err("iptsp"),om=r1Err("mno"),oi=r1Err("iptsp"),h=reportData.http,n=x=>x?x.n:0;
    const all=[];[["DLR MNO",dm],["DLR IPTSP",di],["9xxx MNO",rm],["9xxx IPTSP",ri],["1xxx MNO",om],["1xxx IPTSP",oi]].forEach(([f,x])=>x&&x.list.forEach(e=>all.push({f,k:e.k,v:e.v})));
    if(h&&h.counts)Object.entries(h.counts).forEach(([c,v])=>all.push({f:"HTTP",k:c,v}));
    const top=all.sort((a,b)=>b.v-a.v)[0],types=new Set(all.map(e=>e.f.split(" ")[0]+e.k)).size;
    let done=0,tot=0;Object.values(flow).forEach(f=>["up","gen","copied"].concat("drive" in f?["drive"]:[]).forEach(k=>{tot++;if(f[k])done++}));Object.values(r9Flow).forEach(f=>["up","gen","copied","csv","drive"].forEach(k=>{tot++;if(f[k])done++}));Object.values(r1Flow).forEach(f=>["up","gen","copied","csv","drive"].forEach(k=>{tot++;if(f[k])done++}));Object.values(dyFlow).forEach(f=>["up","gen","copied"].forEach(k=>{tot++;if(f[k])done++}));
    el.innerHTML=t("📨","DLR Errors",(n(dm)+n(di)).toLocaleString(),"MNO "+n(dm).toLocaleString()+" · IPTSP "+n(di).toLocaleString(),"#dc2626")
     +t("🔢","9xxx Errors",(n(rm)+n(ri)).toLocaleString(),"MNO "+n(rm).toLocaleString()+" · IPTSP "+n(ri).toLocaleString(),"#7c3aed")
     +t("1️⃣","1xxx Errors",(n(om)+n(oi)).toLocaleString(),"MNO "+n(om).toLocaleString()+" · IPTSP "+n(oi).toLocaleString(),"#0d9488")
     +t("⚠️","4xx/5xx Hits",h&&h.hits!==undefined?h.hits.toLocaleString():"—",h&&h.counts?("4xx "+h.t4.toLocaleString()+" · 5xx "+h.t5.toLocaleString()):"","#ea580c")
     +t("🧩","Error Types",all.length?types:"—","different codes (all reports)","#2563eb")
     +t("🔥","Top Error",top?top.k:"—",top?top.f+" × "+top.v.toLocaleString():"","#db2777")
     +t("📋","Workflow",done+" / "+tot,Math.round(done/tot*100)+"% steps done","#0891b2");
}
const PAL=["#2563eb","#f59e0b","#7c3aed","#0891b2","#db2777","#ea580c","#65a30d","#4f46e5"],GRN="#16a34a",RED="#dc2626";
const NODATA='<div class="gempty">No data yet</div>';
function topN(en,n,ok){const s=en.filter(e=>e.v>0).sort((a,b)=>b.v-a.v);let i=0;const o=s.slice(n).reduce((a,e)=>a+e.v,0);const out=s.slice(0,n).map(e=>({l:e.l,v:e.v,c:ok&&e.k===ok?GRN:PAL[i++%PAL.length]}));if(o)out.push({l:"Others",v:o,c:"#9ca3af"});return out}
function pieC(items,lab){
    const tot=items.reduce((a,i)=>a+i.v,0);if(!tot)return NODATA;
    const r=38,C=2*Math.PI*r;let off=0;
    const seg=items.map(i=>{const l=i.v/tot*C,s=`<circle cx="60" cy="60" r="${r}" fill="none" stroke="${i.c}" stroke-width="20" stroke-dasharray="${l} ${C-l}" stroke-dashoffset="${-off}" transform="rotate(-90 60 60)"/>`;off+=l;return s}).join("");
    const lg=items.map(i=>`<div class="lg"><i style="background:${i.c}"></i><span title="${escapeHTML(i.l)}">${escapeHTML(i.l)}</span><b>${i.v.toLocaleString()} · ${(i.v/tot*100).toFixed(1)}%</b></div>`).join("");
    return `<div class="pie"><svg viewBox="0 0 120 120" width="120" height="120" style="flex:none">${seg}<text x="60" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="#111">${tot.toLocaleString()}</text><text x="60" y="71" text-anchor="middle" font-size="8" fill="#555">${lab||"total"}</text></svg><div style="flex:1;min-width:0">${lg}</div></div>`;
}
function cbars(items){const m=Math.max(1,...items.map(i=>i.v));return items.length?items.map(i=>`<div class="cb"><div class="cl"><span>${escapeHTML(i.l)}</span><b>${i.v.toLocaleString()}</b></div><div class="ct"><div style="width:${Math.max(2,i.v/m*100)}%;background:${i.c}"></div></div></div>`).join(""):NODATA}
function cols(items){
    if(!items.length)return NODATA;
    const m=Math.max(1,...items.map(i=>i.v)),st=44,W=Math.max(300,items.length*st);
    const b=items.map((i,k)=>{const h=i.v/m*100,x=k*st+7;return `<rect x="${x}" y="${120-h}" width="30" height="${h}" rx="4" fill="${i.c}"/><text x="${x+15}" y="${116-h}" text-anchor="middle" font-size="9" font-weight="700" fill="#111">${i.v.toLocaleString()}</text><text x="${x+15}" y="136" text-anchor="middle" font-size="9" fill="#333">${escapeHTML(String(i.l).slice(0,7))}</text>`}).join("");
    return `<div class="colw"><svg viewBox="0 0 ${W} 144" width="${items.length*st>300?W:"100%"}" height="${items.length*st>300?144:""}" preserveAspectRatio="xMinYMid meet">${b}</svg></div>`;
}
function renderGraphs(){
    renderKpis();renderDrive();renderAnalysis();
    const g=$("homeGraphs");if(!g)return;
    const card=(t,b,a)=>`<div class="cc" style="--a:${a}"><h4>${t}</h4>${b}</div>`;
    const h=reportData.http,hh=h&&h.counts,E={dm:dlrErr("mno"),di:dlrErr("iptsp"),rm:r9Err("mno"),ri:r9Err("iptsp"),om:r1Err("mno"),oi:r1Err("iptsp")};
    const pie=x=>x&&x.n?pieC(topN(x.list,6),"errors"):NODATA;
    const vol=[["DLR MNO",E.dm,"#dc2626"],["DLR IPTSP",E.di,"#f59e0b"],["9xxx MNO",E.rm,"#7c3aed"],["9xxx IPTSP",E.ri,"#db2777"],["1xxx MNO",E.om,"#0d9488"],["1xxx IPTSP",E.oi,"#0284c7"]].filter(x=>x[1]&&x[1].n).map(x=>({l:x[0],v:x[1].n,c:x[2]}));
    if(h&&h.hits)vol.push({l:"4xx/5xx",v:h.hits,c:"#ea580c"});
    const cl={};["mno","iptsp"].forEach(t=>{const d=r9Dash(t);if(d)Object.keys(d.map).forEach(c=>{const n=Object.entries(d.map[c]).filter(([k])=>k!=="9000").reduce((a,[,v])=>a+v,0);if(n)cl[c]=(cl[c]||0)+n})});
    const cl1={};["mno","iptsp"].forEach(t=>{const d=r1Dash(t);if(d)d.selected.forEach(x=>{cl1[x.client]=(cl1[x.client]||0)+1})});
    const wins=["mno","iptsp","http"].map(k=>{const d=reportData[k];return d&&d.start?`<div class="win"><b>${k==="http"?"4xx/5xx":"DLR "+k.toUpperCase()}</b>${escapeHTML(formatTimestampNoMs(d.start))} → ${escapeHTML(formatTimestampNoMs(d.end))}</div>`:""}).join("");
    const acts=activity.length?activity.map(a=>`<div class="act"><span>${a.ts}</span>${escapeHTML(a.t)}</div>`).join(""):'<div class="gempty">No activity yet</div>';
    g.innerHTML=card("Error Volume by Report",cols(vol),"#dc2626")
     +card("DLR MNO — Error Codes",pie(E.dm),"#dc2626")
     +card("DLR IPTSP — Error Codes",pie(E.di),"#f59e0b")
     +card("9xxx MNO — Error Codes",pie(E.rm),"#7c3aed")
     +card("9xxx IPTSP — Error Codes",pie(E.ri),"#db2777")
     +card("9xxx — Top Clients by Errors",cbars(Object.entries(cl).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([l,v],i)=>({l,v,c:PAL[i%PAL.length]}))),"#0891b2")
     +card("1xxx MNO — Error Codes",pie(E.om),"#0d9488")
     +card("1xxx IPTSP — Error Codes",pie(E.oi),"#0284c7")
     +card("1xxx — Top Clients by Errors",cbars(Object.entries(cl1).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([l,v],i)=>({l,v,c:PAL[i%PAL.length]}))),"#0891b2")
     +card("4xx vs 5xx",hh?pieC([{l:"4xx Client error",v:h.t4,c:"#f59e0b"},{l:"5xx Server error",v:h.t5,c:RED}],"hits"):NODATA,"#ea580c")
     +card("4xx/5xx by Status Code",hh?cols(Object.entries(h.counts).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([c,n])=>({l:c,v:n,c:c[0]==="5"?RED:"#f59e0b"}))):NODATA,"#f59e0b")
     +card("Operator Hits (4xx/5xx)",hh?cols(Object.entries(h.opHits).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([o,n],i)=>({l:o,v:n,c:PAL[i%PAL.length]}))):NODATA,"#4f46e5")
     +card("Delay Report — % Delayed by Gateway",(typeof dyDashChart==="function"?dyDashChart():NODATA),"#ea580c")
     +card("Monitoring Windows & Live Activity (BD time)",(wins||NODATA)+'<div style="height:8px"></div>'+acts,"#65a30d");
}
function renderAnalysis(){
    const el=$("homeAnalysis");if(!el)return;
    const L=[],add=(s,t)=>L.push({s,t}),e=escapeHTML;let lim=100;try{lim=Number(r9GetCfg().highLimit)||100}catch(_){}
    const lines=(x,fix)=>{const s=x.list.slice().sort((a,b)=>b.v-a.v),t=s[0],sh=t.v/x.n*100,nx=s.slice(1,3).map(i=>`${e(i.k)} × ${i.v.toLocaleString()}`).join(", ");
        return {t,sh,txt:`${x.n.toLocaleString()} errors, ${s.length} error type${s.length>1?"s":""}. Top: <b>${e(t.l)}</b> × ${t.v.toLocaleString()} (${sh.toFixed(0)}% of errors)`+(nx?`. Next: ${nx}`:"")+"."}};
    [["DLR MNO",dlrErr("mno")],["DLR IPTSP",dlrErr("iptsp")]].forEach(([n,x])=>{if(!x)return;if(!x.n)return add("ok",`<b>${n}</b>: no error found.`);const r=lines(x);add(r.sh>=50?"warn":"info",`<b>${n}</b>: ${r.txt}`+(r.sh>=50?" One error code is dominating — check it first.":""))});
    [["9xxx MNO",r9Err("mno")],["9xxx IPTSP",r9Err("iptsp")]].forEach(([n,x])=>{if(!x)return;if(!x.n)return add("ok",`<b>${n}</b>: no error found.`);const r=lines(x),fx=x.mp[r.t.k]&&x.mp[r.t.k].fix;
        let wc=null,wn=0;Object.keys(x.d.map).forEach(c=>{const k=Object.entries(x.d.map[c]).filter(([q])=>q!=="9000").reduce((a,[,v])=>a+v,0);if(k>wn){wn=k;wc=c}});
        add(r.t.v>=lim?"bad":r.sh>=50?"warn":"info",`<b>${n}</b>: ${r.txt}`+(wc?` Most affected client: <b>${e(wc)}</b> (${wn.toLocaleString()} errors).`:"")+(fx?` Suggested action: ${e(fx)}`:"")+(r.t.v>=lim?` ⚠ High count (limit ${lim}).`:""))});
    let lim1=1000;try{lim1=Number(r1GetCfg().highLimit)||1000}catch(_){}
    [["1xxx MNO",r1Err("mno")],["1xxx IPTSP",r1Err("iptsp")]].forEach(([n,x])=>{if(!x)return;if(!x.n)return add("ok",`<b>${n}</b>: no error found.`);const r=lines(x),cc={};x.d.selected.forEach(y=>{cc[y.client]=(cc[y.client]||0)+1});const wc=Object.entries(cc).sort((a,b)=>b[1]-a[1])[0];
        add(r.t.v>=lim1?"bad":r.sh>=50?"warn":"info",`<b>${n}</b>: ${r.txt}`+(wc?` Most affected client: <b>${e(wc[0])}</b> (${wc[1].toLocaleString()} errors).`:"")+(r.t.v>=lim1?` ⚠ High count (limit ${lim1}).`:""))});
    const h=reportData.http;
    if(h&&h.counts){const tc=Object.entries(h.counts).sort((a,b)=>b[1]-a[1])[0],to=Object.entries(h.opHits).filter(([o])=>o!=="UNKNOWN").sort((a,b)=>b[1]-a[1])[0],s5=h.hits?h.t5/h.hits*100:0;
        add(s5>=50?"bad":"warn",`<b>4xx/5xx</b>: ${h.hits.toLocaleString()} hits — 4xx ${h.t4.toLocaleString()}, 5xx ${h.t5.toLocaleString()} (${s5.toFixed(0)}% server-side).`+(tc?` Most frequent <b>${e(tc[0])}</b> (${e(getHttpDesc(tc[0],""))}) × ${tc[1].toLocaleString()}.`:"")+(to?` Highest operator: <b>${e(to[0])}</b> (${to[1].toLocaleString()} hits).`:""))}
    if(!L.length)add("info","Upload a DLR, 9xxx or 4xx/5xx CSV and generate its report to see an automatic error summary here.");
    else{const bad=L.filter(x=>x.s==="bad").length,warn=L.filter(x=>x.s==="warn").length;L.unshift(bad?{s:"bad",t:`<b>Overall:</b> ${bad} high-priority item${bad>1?"s":""} need immediate attention.`}:warn?{s:"warn",t:`<b>Overall:</b> ${warn} item${warn>1?"s":""} need${warn>1?"":"s"} attention.`}:{s:"ok",t:"<b>Overall:</b> No high-priority errors detected."})}
    const ic={ok:"✅",warn:"⚠️",bad:"❌",info:"ℹ️"};
    el.innerHTML=L.map(x=>`<div class="ins ${x.s}"><span>${ic[x.s]}</span><span>${x.t}</span></div>`).join("");
}
function wfTable(){
    const K=["up","gen","copied","csv","drive"],H=["Upload","Generate","Copied","CSV","Drive ☁"];
    const rows=[["DLR MNO",flow.mno,3,0],["DLR IPTSP",flow.iptsp,3,0],["4xx / 5xx",flow.http,3,0],["9xxx MNO",r9Flow.mno,5,0],["9xxx IPTSP",r9Flow.iptsp,5,0],["1xxx MNO",r1Flow.mno,5,0],["1xxx IPTSP",r1Flow.iptsp,5,0],["Delay MNO",dyFlow.mno,3,0],["Delay IPTSP",dyFlow.iptsp,3,0]];
    return `<table class="wft"><tr><th>Report</th>${H.map(x=>`<th>${x}</th>`).join("")}<th>Progress</th></tr>`+rows.map(([n,f,c,dv])=>{const act=K.filter((k,i)=>i<c||(dv&&k==="drive")),d=act.filter(k=>f[k]).length,c2=act.length;return `<tr><td><b>${n}</b></td>${K.map(k=>`<td>${!act.includes(k)?'<span class="n">—</span>':f[k]?'<span class="y">✔</span>':'<span class="n">○</span>'}</td>`).join("")}<td><div class="wpb"><div style="width:${d/c2*100}%"></div></div></td></tr>`}).join("")+`</table>`;
}
function driveLink(){return (lsGet("r9DriveFolderLink")||"").trim()}
function renderDrive(){
    const el=$("driveBar");if(!el)return;const v=driveLink();
    el.innerHTML=`<b>📁 Google Drive Folder</b>`+(v?`<a href="${escapeHTML(v)}" target="_blank" rel="noopener" title="${escapeHTML(v)}">${escapeHTML(v.length>70?v.slice(0,67)+"…":v)}</a>`:`<span class="gempty" style="flex:1">Folder link is not set — click Edit Link</span>`)+`<button class="btn small" onclick="openDrive()">Open Folder</button>`;
}
function openDrive(){const v=driveLink();if(!/^https?:\/\//i.test(v))return alert("Please set the Google Drive folder link first (Edit Link).");window.open(v,"_blank","noopener")}
function editDrive(){askSettingsPassword(()=>{
    const ov=document.createElement("div");ov.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:99999;display:flex;align-items:center;justify-content:center";
    ov.innerHTML='<div style="background:#fff;border:2px solid #2563eb;border-radius:12px;padding:18px 20px;width:min(94vw,520px)"><div style="font-weight:bold;font-size:15px;margin-bottom:8px">Google Drive Folder Link</div><input id="dvIn" type="url" placeholder="https://drive.google.com/drive/folders/..." style="width:100%;padding:9px;border:1px solid #bdb9aa;border-radius:7px"><div id="dvErr" style="color:#dc2626;font-size:12px;min-height:16px;margin-top:5px"></div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:6px"><button class="btn small secondary" id="dvCancel">Cancel</button><button class="btn small" id="dvSave">Save</button></div></div>';
    document.body.appendChild(ov);const i=document.getElementById("dvIn");i.value=driveLink();i.focus();
    document.getElementById("dvCancel").onclick=()=>ov.remove();
    document.getElementById("dvSave").onclick=()=>{const v=i.value.trim();if(v&&!/^https:\/\//i.test(v)){document.getElementById("dvErr").textContent="Link must start with https://";return}
        lsSet("r9DriveFolderLink",v);const f=document.getElementById("r9DriveFolderLink");if(f)f.value=v;ov.remove();renderDrive()};
})}
function renderFlow(){
    const hb=$("copyHttpBtn");
    if(hb){hb.classList.toggle("done",flow.http.copied);hb.textContent=flow.http.copied?"✅ Copied!":"📋 Copy Text Report";}
    const wf=$("workingFiles");
    if(wf){
        const parts=["mno","iptsp"].filter(t=>flow[t].up).map(t=>{const f=flow[t];return t.toUpperCase()+": "+f.name+(f.gen?" - "+(f.records||0).toLocaleString()+" records processed":" (ready to generate)");});
        wf.textContent=parts.length?"Working files — "+parts.join("  |  "):"Working files: none uploaded yet.";
    }
    if($("r9MnoLiveFlow"))$("r9MnoLiveFlow").innerHTML=r9FlowRow("mno","9xxx MNO");
    if($("r9IptspLiveFlow"))$("r9IptspLiveFlow").innerHTML=r9FlowRow("iptsp","9xxx IPTSP");
    if($("r1MnoLiveFlow"))$("r1MnoLiveFlow").innerHTML=r1FlowRow("mno","1xxx MNO");
    if($("r1IptspLiveFlow"))$("r1IptspLiveFlow").innerHTML=r1FlowRow("iptsp","1xxx IPTSP");
    if($("flowDlrMno"))$("flowDlrMno").innerHTML=flowRow("mno","DLR MNO");
    if($("flowDlrIptsp"))$("flowDlrIptsp").innerHTML=flowRow("iptsp","DLR IPTSP");
    if($("flowHome"))$("flowHome").innerHTML=wfTable();
    renderGraphs();
}

/* Bangladesh live clock */
function updateClock(){
    const now=new Date(),o={timeZone:"Asia/Dhaka",hour:"2-digit",minute:"2-digit",second:"2-digit"};
    $("clock12").textContent=new Intl.DateTimeFormat("en-US",{...o,hour12:true}).format(now);
    $("clock24").textContent="24-hour: "+new Intl.DateTimeFormat("en-GB",{...o,hour12:false}).format(now);
    $("clockDate").textContent=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",weekday:"short",day:"2-digit",month:"short",year:"numeric"}).format(now);
}
updateClock();setInterval(updateClock,1000);

/* ---- Settings (DLR) ---- */
function getSettings(){try{return JSON.parse(lsGet("opshubDLRSettings_v2")||"{}");}catch(e){return {};}}
function saveSettings(){
    const names=[...document.querySelectorAll(".reporter-name-input")].map(x=>x.value);
    const selected=document.querySelector('input[name="reporterSelect"]:checked');
    lsSet("opshubDLRSettings_v2",JSON.stringify({dlrStatusMno:$("dlrStatusMno").value,dlrStatusIptsp:$("dlrStatusIptsp").value,reporterNames:names,selectedReporter:selected?Number(selected.value):-1}));
    updateReportInformation();
    $("message").textContent="Settings saved successfully.";
}
function loadSettings(){
    const s=getSettings();
    $("dlrStatusMno").value=s.dlrStatusMno||s.dlrReportStatus||"Normal";
    $("dlrStatusIptsp").value=s.dlrStatusIptsp||s.dlrReportStatus||"Normal";
    renderReporterNames(s.reporterNames&&s.reporterNames.some(Boolean)?s.reporterNames:["Ferdous","Shuvo","Borhan","Mamun","Imtiaj","Nazmul","Mosahid","Apu","Rahim","",""],s.selectedReporter??-1);
    updateReportInformation();
}
function renderReporterNames(names,selectedIndex){
    $("reporterGrid").innerHTML="";
    for(let i=0;i<11;i++){
        const item=document.createElement("div");
        item.className="reporter-item";
        item.innerHTML=`<input type="checkbox" name="reporterSelect" value="${i}" aria-label="Select reporter"><input type="text" class="reporter-name-input" placeholder="Person ${i+1}" aria-label="Person ${i+1} name">`;
        const checkbox=item.querySelector('input[type="checkbox"]'),text=item.querySelector('input[type="text"]');
        text.value=names[i]||"";
        checkbox.checked=selectedIndex===i;
        checkbox.addEventListener("change",()=>{
            if(checkbox.checked)document.querySelectorAll('input[name="reporterSelect"]').forEach(x=>{if(x!==checkbox)x.checked=false;});
            updateReporterHighlight();saveSettings();
        });
        text.addEventListener("input",saveSettings);
        $("reporterGrid").appendChild(item);
    }
    updateReporterHighlight();
}
function updateReporterHighlight(){
    document.querySelectorAll(".reporter-item").forEach(item=>item.classList.toggle("selected",item.querySelector('input[type="checkbox"]').checked));
}
function getSelectedReporter(){
    const selected=document.querySelector('input[name="reporterSelect"]:checked');
    if(!selected)return "Not specified";
    const name=selected.closest(".reporter-item").querySelector("input[type=text]").value.trim();
    return name||"Name not entered";
}
function updateReportInformation(){
    const reporter=getSelectedReporter();
    document.querySelectorAll(".company-report-name").forEach(x=>x.textContent=COMPANY_NAME);
    document.querySelectorAll(".reporter-name").forEach(x=>x.textContent=reporter);
    ["mno","iptsp"].forEach(t=>{
        const st=getStatus(t);
        document.querySelectorAll("#"+t+"Report .report-status").forEach(x=>{x.textContent=st;x.style.color=statusColor(st);});
    });
    refreshHttpText();
    renderFlow();
}
["dlrStatusMno","dlrStatusIptsp"].forEach(id=>$(id).addEventListener("input",()=>{updateReportInformation();saveSettings();}));

/* ============================================================
 * SECTION 3: CSV / TIMESTAMP HELPERS
 * ============================================================ */
function parseCSV(text){
    text=text.replace(/^\uFEFF/,"");
    const firstLine=text.split(/\r?\n/)[0]||"";
    const delimiter=[",",";","\t","|"].reduce((b,c)=>firstLine.split(c).length>firstLine.split(b).length?c:b,",");
    const rows=[];let row=[],cell="",quoted=false;
    for(let i=0;i<text.length;i++){
        const ch=text[i];
        if(ch==='"'&&quoted&&text[i+1]==='"'){cell+='"';i++;}
        else if(ch==='"'){
            if(quoted){const n=text[i+1];if(n===undefined||n===delimiter||n==="\n"||n==="\r")quoted=false;else cell+=ch;}
            else if(cell==="")quoted=true;
            else cell+=ch;
        }
        else if(ch===delimiter&&!quoted){row.push(cell);cell="";}
        else if((ch==="\n"||ch==="\r")&&!quoted){
            if(ch==="\r"&&text[i+1]==="\n")i++;
            row.push(cell);
            if(row.some(v=>v.trim()!==""))rows.push(row);
            row=[];cell="";
        }else cell+=ch;
    }
    row.push(cell);
    if(row.some(v=>v.trim()!==""))rows.push(row);
    return rows;
}
function findColumn(headers,names){return headers.findIndex(h=>names.includes(h.toLowerCase().trim()));}

function extractStatusCode(row,headers,messageIndex,statusNames){
    const si=findColumn(headers,statusNames||["statuscode","status_code","status code","errorcode","error_code","error code","responsecode","response_code","response code","ansresponsecode","ans_response_code","ans response code"]);
    if(si>=0){const v=(row[si]||"").trim();if(/^\d{3,5}$/.test(v))return v;}
    const message=messageIndex>=0?(row[messageIndex]||"").trim():"";
    if(!message)return "Unknown";
    const patterns=[
        /"(?:statusCode|status_code|errorCode|error_code|responseCode|response_code|ansResponseCode|code|status)"\s*:\s*["']?(\d{3,5})/i,
        /(?:statusCode|status_code|errorCode|error_code|responseCode|response_code|ansResponseCode|code|status)\s*[=:]\s*["']?(\d{3,5})/i,
        /^\s*(\d{3,5})(?:\s*[:\-]|$)/,
        /(?:HTTP|http)\s+(\d{3,5})\b/
    ];
    for(const p of patterns){const m=message.match(p);if(m)return m[1];}
    return "Unknown";
}
function parseTimestamp(value){
    if(!value)return null;
    value=value.trim();
    const m=value.match(/^([A-Za-z]{3})\s+(\d{1,2}),\s*(\d{4})\s*@\s*(\d{1,2}):(\d{2}):(\d{2})(?:\.(\d{1,3}))?$/);
    if(m){
        const mo={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};
        return new Date(Number(m[3]),mo[m[1]],Number(m[2]),Number(m[4]),Number(m[5]),Number(m[6]),Number((m[7]||"0").padEnd(3,"0")));
    }
    const p=new Date(value);
    return isNaN(p.getTime())?null:p;
}
function formatTimestampNoMs(d){return formatTimestamp(d).replace(/\.\d{3}$/,"");}
function formatTimestamp(d){
    const p=(n,l=2)=>String(n).padStart(l,"0");
    return `${d.toLocaleString("en-US",{month:"short"})} ${p(d.getDate())}, ${d.getFullYear()} @ ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.${p(d.getMilliseconds(),3)}`;
}

/* ---- DLR view settings (report type / CSV columns / mapping), saved in this browser ---- */
const DLR_DEFAULT_COLS={
  time:"@timestamp, timestamp",
  status:"statuscode, status_code, status code, errorcode, error_code, error code, responsecode, response_code, response code, ansresponsecode, ans_response_code, ans response code",
  msg:"message, response, responsemessage, response_message, ansresponsemessage, ans_response_message"
};
let dlrMap={...DLR_ERROR_DESCRIPTIONS};
const dlrMappingToText=o=>Object.entries(o).map(([k,v])=>k+"="+v).join("\n");
function dlrTextToMapping(t){const o={};t.split(/\r?\n/).forEach(l=>{const m=l.match(/^\s*(\d{3,5})\s*[=:\-]\s*(.+?)\s*$/);if(m)o[m[1]]=m[2];});return o;}
function dlrCols(k){
  const el={time:"dlrColTime",status:"dlrColStatus",msg:"dlrColMsg"}[k];
  const v=($(el)?$(el).value:"").split(",").map(x=>x.trim().toLowerCase()).filter(Boolean);
  return v.length?v:DLR_DEFAULT_COLS[k].split(",").map(x=>x.trim().toLowerCase());
}
function toggleDlrAdv(){const d=$("dlrAdvanced"),show=d.style.display==="none";
  if(show){askSettingsPassword(()=>{d.style.display="block";$("dlrAdvBtn").textContent="Hide Settings";});return;}
  d.style.display="none";$("dlrAdvBtn").textContent="View Settings (Report Type / CSV Columns / Mapping) 🔒";}
function applyDlrView(){
  const without=$("dlrDetailMode").value==="without";
  ["mnoReport","iptspReport"].forEach(id=>{const r=$(id);if(r)r.classList.toggle("no-desc",without);});
}
function saveDlrSettings(){
  dlrMap=dlrTextToMapping($("dlrMapping").value);
  lsSet("opshubDlrSettings",JSON.stringify({mode:$("dlrDetailMode").value,time:$("dlrColTime").value,status:$("dlrColStatus").value,msg:$("dlrColMsg").value,mapping:$("dlrMapping").value,mapDef:$("dlrMapping").value===dlrMappingToText(DLR_ERROR_DESCRIPTIONS)}));
  applyDlrView();
  ["mno","iptsp"].forEach(t=>{const d=reportData[t];if(d){d.counts.forEach(c=>{c.description=dlrMap[c.code]||"Unknown Error Code";});renderReport(t,d);}});
}
function resetDlrMapping(){$("dlrMapping").value=dlrMappingToText(DLR_ERROR_DESCRIPTIONS);saveDlrSettings();}
function loadDlrSettings(){
  let s={};try{s=JSON.parse(lsGet("opshubDlrSettings")||"{}");}catch(e){}
  $("dlrDetailMode").value=s.mode==="without"?"without":"with";
  $("dlrColTime").value=s.time||DLR_DEFAULT_COLS.time;
  $("dlrColStatus").value=s.status||DLR_DEFAULT_COLS.status;
  $("dlrColMsg").value=s.msg||DLR_DEFAULT_COLS.msg;
  $("dlrMapping").value=(s.mapping&&!s.mapDef)?s.mapping:dlrMappingToText(DLR_ERROR_DESCRIPTIONS);
  dlrMap=dlrTextToMapping($("dlrMapping").value);
  applyDlrView();
}
function copyDlrMappingCode(){
  const m=dlrTextToMapping($("dlrMapping").value);
  const code="const DLR_ERROR_DESCRIPTIONS={\n"+Object.entries(m).map(([k,v])=>JSON.stringify(k)+":"+JSON.stringify(v)).join(",\n")+"\n};";
  const done=()=>{$("message").textContent="Mapping code copied. Admin: paste it over DLR_ERROR_DESCRIPTIONS in the GitHub file.";};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(done).catch(()=>window.prompt("Copy this code:",code));
  else window.prompt("Copy this code:",code);
}
["dlrDetailMode","dlrColTime","dlrColStatus","dlrColMsg"].forEach(id=>$(id).addEventListener("input",saveDlrSettings));

/* ============================================================
 * SECTION 4: DLR REPORTS (MNO / IPTSP)
 * ============================================================ */
function analyzeCSV(text){
    const rows=parseCSV(text);
    if(rows.length<2)throw new Error("CSV file has no data rows.");
    const headers=rows[0].map(h=>h.trim().toLowerCase());
    const messageIndex=findColumn(headers,dlrCols("msg"));
    const timestampIndex=findColumn(headers,dlrCols("time"));
    if(timestampIndex<0)throw new Error('The CSV file must contain a time column ("'+dlrCols("time").join('" / "')+'"). Check View Settings > CSV Columns.');
    const counts={},timestamps=[];
    for(let i=1;i<rows.length;i++){
        const row=rows[i];
        if(!row||row.every(v=>!v.trim()))continue;
        const code=extractStatusCode(row,headers,messageIndex,dlrCols("status"));
        if(!counts[code])counts[code]={code,description:dlrMap[code]||"Unknown Error Code",count:0};
        counts[code].count++;
        const t=parseTimestamp(row[timestampIndex]);if(t)timestamps.push(t);
    }
    if(!Object.keys(counts).length)throw new Error("No valid records found in CSV.");
    if(!timestamps.length)throw new Error('No valid timestamps found in "@timestamp".');
    timestamps.sort((a,b)=>a-b);
    const list=Object.values(counts);
    const total=list.reduce((s,i)=>s+i.count,0);
    const success=counts["1000"]?counts["1000"].count:0;
    return {counts:list,total,success,errors:total-success,start:timestamps[0],end:timestamps[timestamps.length-1]};
}
["mno","iptsp"].forEach(type=>{
    $(type+"File").addEventListener("change",function(){
        const f=this.files[0];
        Object.assign(flow[type],{up:!!f,gen:false,copied:false,name:f?f.name:""});
        reportData[type]=null;
        setFileStatus(type);setCopyBtn(type);renderFlow();
        if(f)logActivity(type.toUpperCase()+" CSV uploaded: "+f.name);
    });
});
async function generateReport(type){
    const fi=$(type+"File");
    try{
        if(!fi.files.length)throw new Error("Please select the "+type.toUpperCase()+" CSV file first.");
        $("message").textContent="Processing "+fi.files[0].name+" ...";
        const result=analyzeCSV(await fi.files[0].text());
        reportData[type]=result;
        renderReport(type,result);
        Object.assign(flow[type],{gen:true,records:result.total,copied:false});
        setFileStatus(type);setCopyBtn(type);renderFlow();
        $("message").textContent=""+type.toUpperCase()+" report generated successfully.";
        logActivity(type.toUpperCase()+" report generated ("+result.total.toLocaleString()+" records)");
    }catch(error){$("message").textContent="Error: "+error.message;}
}
function renderReport(type,data){
    const tbody=$(type+"Rows");tbody.innerHTML="";
    /* All status codes, success (1000) included, so the rows add up to Total */
    const sorted=data.counts.slice().sort((a,b)=>a.code.localeCompare(b.code,undefined,{numeric:true}));
    if(!sorted.length){tbody.innerHTML='<tr><td colspan="4" class="empty-row">No records found</td></tr>';}
    sorted.forEach(item=>{
        const tr=document.createElement("tr");
        const pct=data.total?(item.count/data.total*100).toFixed(2):"0.00";
        [item.code,item.description,item.count.toLocaleString(),pct+"%"].forEach((v,i)=>{
            const td=document.createElement("td");td.textContent=v;
            if(i===3){td.style.color="#927000";td.style.fontWeight="bold";}
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
    $(type+"Total").textContent=data.total.toLocaleString();
    $(type+"Errors").textContent=data.errors.toLocaleString();
    $(type+"Success").textContent=data.success.toLocaleString();
    $(type+"Period").textContent=formatTimestamp(data.start)+" - "+formatTimestamp(data.end);
    updateReportInformation();
}

/* ---- Export (image / pdf / csv / clipboard) ---- */
async function createReportCanvas(type){
    if(!reportData[type])throw new Error("Please generate the "+type.toUpperCase()+" report first.");
    updateReportInformation();
    /* Draws the report straight onto a canvas (no external library, no CDN, no CSS parsing) so the image is always created. */
    const src=$(type+"Report");
    const txt=sel=>{const e=src.querySelector(sel);return e?e.textContent.trim():"";};
    const noDesc=src.classList.contains("no-desc");
    const headersAll=[...src.querySelectorAll("thead th")].map(t=>t.textContent.trim());
    const rowsAll=[...src.querySelectorAll("tbody tr")].map(tr=>[...tr.children].map(td=>td.textContent.trim())).filter(r=>r.length===headersAll.length);
    const keep=headersAll.map((_,i)=>!(noDesc&&i===1));
    const H=headersAll.filter((_,i)=>keep[i]);
    const R=rowsAll.map(r=>r.filter((_,i)=>keep[i]));
    const SANS="'Segoe UI',Arial,sans-serif",MONO="Consolas,'Courier New',monospace",SERIF="Georgia,'Times New Roman',serif";
    const mctx=document.createElement("canvas").getContext("2d");
    const tw=(t,f)=>{mctx.font=f;return mctx.measureText(t).width;};
    const PAD=32,CP=14,ROWH=42,S=2;
    const FT="bold 15px "+MONO;
    const colW=H.map((h,i)=>Math.max(tw(h,FT),...R.map(r=>tw(r[i],FT)))+CP*2);
    const tableW=colW.reduce((x,y)=>x+y,0);
    const company=txt(".report-company"),title=txt("h2"),period=txt(".period");
    const logo=src.querySelector("img.report-logo");
    const hasLogo=!!(logo&&logo.complete&&logo.naturalWidth&&logo.getAttribute("src"));
    let lw=0,lh=0;
    if(hasLogo){const k=Math.min(180/logo.naturalWidth,55/logo.naturalHeight,1);lw=logo.naturalWidth*k;lh=logo.naturalHeight*k;}
    const sum=[["Total",$(type+"Total").textContent],["Error",$(type+"Errors").textContent]];
    const FS="16px "+SANS,FSB="bold 16px "+SANS;
    const sumW=sum.reduce((x,[l,v])=>x+tw(l+": ",FS)+tw(v,FSB),0)+28*(sum.length-1);
    const reporter=txt(".reporter-name"),status=txt(".report-status");
    const FM="bold 15px "+MONO;
    const contentW=Math.ceil(Math.max(tableW,tw(company,"bold 14px "+SANS),tw(title,"34px "+SERIF),tw(period,"bold 15px "+SANS),sumW,tw("Report Prepared By: "+reporter,FM),520));
    const W=contentW+PAD*2;
    const hh=(hasLogo?lh+8:0)+20;
    const Ht=PAD+hh+25+44+22+25+24+25+ROWH*(R.length+1)+28+3+15+60+PAD;
    const c=document.createElement("canvas");c.width=W*S;c.height=Ht*S;
    const g=c.getContext("2d");g.scale(S,S);
    g.fillStyle="#fff";g.fillRect(0,0,W,Ht);
    g.strokeStyle="#9a9686";g.lineWidth=2;g.strokeRect(1,1,W-2,Ht-2);
    g.textBaseline="middle";
    let y=PAD;
    if(hasLogo)g.drawImage(logo,PAD,y,lw,lh);
    g.fillStyle="#000";g.font="bold 14px "+SANS;g.textAlign="left";g.fillText(company,PAD,y+hh-10);
    y+=hh+25;
    g.font="34px "+SERIF;g.fillText(title,PAD,y+22);y+=44;
    g.font="bold 15px "+SANS;g.fillText(period,PAD,y+11);y+=22+25;
    const drawRow=(cells,isHead)=>{
        let cx=PAD;
        cells.forEach((t,i)=>{
            g.fillStyle=isHead?"#d9f2e0":"#fff";g.fillRect(cx,y,colW[i],ROWH);
            g.strokeStyle="#6b6757";g.lineWidth=1.5;g.strokeRect(cx,y,colW[i],ROWH);
            const right=i>=H.length-2;
            g.font=FT;g.textAlign=right?"right":"left";
            g.fillStyle=(!isHead&&i===H.length-1)?"#0b6b2f":"#000";
            g.fillText(t,right?cx+colW[i]-CP:cx+CP,y+ROWH/2);
            cx+=colW[i];
        });
        y+=ROWH;
    };
    drawRow(H,true);R.forEach(r=>drawRow(r,false));
    y+=20;
    g.textAlign="left";g.fillStyle="#000";
    let x=PAD;
    sum.forEach(([l,v])=>{g.font=FS;g.fillStyle="#000";g.fillText(l+": ",x,y+12);x+=tw(l+": ",FS);g.font=FSB;g.fillText(v,x,y+12);x+=tw(v,FSB)+28;});
    y+=24+14;

    g.fillStyle="#15803d";g.fillRect(PAD,y,contentW,3);y+=3+15;
    g.textAlign="left";g.font=FM;
    g.fillStyle="#000";g.fillText("Report Prepared By: "+reporter,PAD,y+15);
    g.fillText("Status: ",PAD,y+45);
    g.fillStyle="#0b6b2f";g.fillText(status,PAD+tw("Status: ",FM),y+45);
    return c;
}
async function downloadImage(type,format){
    try{
        const canvas=await createReportCanvas(type);
        const a=document.createElement("a");
        a.download=type.toUpperCase()+"-DLR-Report."+format;
        a.href=canvas.toDataURL(format==="jpg"?"image/jpeg":"image/png",0.95);
        a.click();
    }catch(e){alert(e.message);}
}
async function downloadPDF(type){
    try{
        const canvas=await createReportCanvas(type);
        const {jsPDF}=window.jspdf;
        const pdf=new jsPDF("p","mm","a4");
        const pw=190,ph=277,ih=canvas.height*pw/canvas.width,img=canvas.toDataURL("image/png");
        if(ih<=ph)pdf.addImage(img,"PNG",10,10,pw,ih);
        else{let rem=ih,pos=0;while(rem>0){pdf.addImage(img,"PNG",10,10-pos,pw,ih);rem-=ph;pos+=ph;if(rem>0)pdf.addPage();}}
        pdf.save(type.toUpperCase()+"-DLR-Report.pdf");
    }catch(e){alert(e.message);}
}
function downloadCSV(type){
    const data=reportData[type];
    if(!data){alert("Please generate the report first.");return;}
    const rows=[["Status Code","Error Description","Count","Percentage"]];
    data.counts.forEach(i=>rows.push([i.code,i.description,i.count,(i.count/data.total*100).toFixed(2)+"%"]));
    rows.push([]);
    rows.push(["Total",data.total],["Success",data.success],["Error",data.errors],["Report Prepared By",getSelectedReporter()],["Report Status",getStatus(type)],["Monitoring Start",formatTimestamp(data.start)],["Monitoring End",formatTimestamp(data.end)]);
    const csv=rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
    const url=URL.createObjectURL(new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download=type.toUpperCase()+"-DLR-Summary.csv";a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function canvasToBlob(canvas){
    return new Promise((res,rej)=>brightenCanvas(canvas).toBlob(b=>b?res(b):rej(new Error("Image creation failed")),"image/png"));
}
/* Legacy copy: real <img> inside a visible-to-browser (but invisible to the eye) editable box, selected, then execCommand("copy"). */
async function legacyCopyImage(canvas){
  const img=new Image();img.src=canvas.toDataURL("image/png");
  try{await img.decode();}catch(e){}
  const w=canvas.width/2,h=canvas.height/2;
  img.width=w;img.height=h;img.style.cssText="display:block;width:"+w+"px;height:"+h+"px;max-width:none";
  const box=document.createElement("div");box.contentEditable="true";
  box.style.cssText="position:fixed;left:0;top:0;width:"+w+"px;height:"+h+"px;opacity:0;pointer-events:none;z-index:-1;background:#fff;user-select:text;-webkit-user-select:text";
  box.appendChild(img);document.body.appendChild(box);
  box.focus();
  const range=document.createRange();range.selectNode(img);
  const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
  let ok=false;try{ok=document.execCommand("copy");}catch(e){}
  sel.removeAllRanges();box.remove();return ok;
}
function buildDlrText(type){
    const d=reportData[type];if(!d)return "";
    const noDesc=$(type+"Report").classList.contains("no-desc");
    const sorted=d.counts.slice().sort((a,b)=>a.code.localeCompare(b.code,undefined,{numeric:true}));
    const rows=sorted.map(i=>[i.code,i.description,i.count.toLocaleString(),(d.total?(i.count/d.total*100).toFixed(2):"0.00")+"%"]);
    const head=["Code","Description","Count","Percent"];
    const keep=[0,1,2,3].filter(i=>!(noDesc&&i===1));
    const all=[head,...rows].map(r=>keep.map(i=>r[i]));
    const w=keep.map((_,c)=>Math.max(...all.map(r=>String(r[c]).length)));
    const fmt=r=>r.map((v,c)=>{const right=c>=r.length-2;return right?String(v).padStart(w[c]):String(v).padEnd(w[c]);}).join(" | ");
    const sep=w.map(x=>"-".repeat(x)).join("-+-");
    return ["DLR Report - "+type.toUpperCase(),
        formatTimestamp(d.start)+" - "+formatTimestamp(d.end),"",
        fmt(all[0]),sep,...all.slice(1).map(fmt),"",
        "Total: "+d.total.toLocaleString()+"   Error: "+d.errors.toLocaleString(),"",
        "Report Prepared By: "+getSelectedReporter(),"Status  : "+getStatus(type)].join("\n");
}
async function copyDlrText(type){
    const msg=$("message");
    if(!reportData[type]){msg.textContent="Error: Please generate the "+type.toUpperCase()+" report first.";return;}
    updateReportInformation();
    const ok=await copyTextSmart(whatsappText(buildDlrText(type)));
    if(ok){
        flow[type].copied=true;setCopyBtn(type);renderFlow();
        msg.textContent=""+type.toUpperCase()+" report text copied. Paste anywhere (Ctrl+V).";
        logActivity(type.toUpperCase()+" report text copied");
    }else msg.textContent="Copy blocked by the browser. Use Download CSV or the image preview instead.";
}
function showImageFallback(canvas,type,why){
    const old=document.getElementById("imgFallback");if(old)old.remove();
    const ov=document.createElement("div");ov.id="imgFallback";ov.className="imgfb";
    const url=canvas.toDataURL("image/png");
    ov.innerHTML='<div><b>'+type.toUpperCase()+' report image</b><div style="font-size:12px;color:#b91c1c;margin-top:4px">'+(why||"")+'</div><div style="font-size:12px;color:#555;margin-top:4px">Click <b>Copy Image</b> below. If it is still blocked, <b>right-click (or long-press) the image and choose Copy image</b>.</div><img src="'+url+'" alt="report"><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" id="imgFbCopy">Copy Image</button><a class="btn small secondary" style="text-decoration:none" download="'+type.toUpperCase()+'-DLR-Report.png" href="'+url+'">Download PNG</a><button class="btn small secondary" id="imgFbHtml">Copy for Word / Email</button><button class="btn small secondary" id="imgFbText">Copy Text instead</button><button class="btn small secondary" id="imgFbClose">Close</button></div><div id="imgFbMsg" style="font-size:12px;margin-top:6px;min-height:16px"></div></div>';
    document.body.appendChild(ov);
    document.getElementById("imgFbClose").onclick=()=>ov.remove();
    document.getElementById("imgFbText").onclick=async()=>{await copyDlrText(type);ov.remove();};
    document.getElementById("imgFbHtml").onclick=async()=>{
        const m=document.getElementById("imgFbMsg");let ok=false;
        try{ok=await legacyCopyImage(canvas);}catch(e){}
        m.style.color=ok?"#15803d":"#dc2626";
        m.textContent=ok?"Copied. Paste into Word, Outlook, Teams or Gmail. (WhatsApp will not accept this - use right-click Copy image or Download PNG.)":"Blocked. Use right-click on the image, then Copy image.";
    };
    document.getElementById("imgFbCopy").onclick=async()=>{
        const m=document.getElementById("imgFbMsg");
        try{
            const blob=await canvasToBlob(canvas);
            await navigator.clipboard.write([new ClipboardItem({"image/png":blob})]);
            flow[type].copied=true;setCopyBtn(type);renderFlow();
            $("message").textContent=type.toUpperCase()+" report image copied. Now paste (Ctrl+V).";
            logActivity(type.toUpperCase()+" report image copied");
            ov.remove();
        }catch(e){m.style.color="#dc2626";m.textContent="Browser still blocks it. Please right-click the image and choose Copy image.";}
    };
}
function copyImage(type){
    const msg=$("message");
    if(!reportData[type]){msg.textContent="Error: Please generate the "+type.toUpperCase()+" report first.";return}
    updateReportInformation();
    return itblCopyReport("DLR "+type.toUpperCase(),$(type+"Report").parentElement,msg,()=>{
        flow[type].copied=true;setCopyBtn(type);renderFlow();
        msg.textContent=type.toUpperCase()+" report image copied. Now paste (Ctrl+V).";
        logActivity(type.toUpperCase()+" report image copied");
    });
}

/* ============================================================
 * SECTION 5: HTTP 4xx/5xx REPORT
 * ------------------------------------------------------------
 * - CSV columns used are editable in the "CSV Columns Used"
 *   field (defaults in HTTP_DEFAULT_COLS below).
 * - Mapping (code=description) is editable; used for chart and
 *   dashboard only. The report text shows only codes.
 * - Report Type: with / without HTTP code status details.
 * - Report format is built by buildHttpText() so it never breaks.
 * ============================================================ */
const HTTP_DEFAULT_COLS={
  time:"@timestamp, timestamp",
  status:"status, status.keyword, http.status_code, http_status",
  op:"ans_type, ans_type.keyword, operator, mno, op, carrier, provider, ans type",
  msg:"event.original, message, log, request"
};
let httpMap={...HTTP_STATUS_DESCRIPTIONS};
const mappingToText=o=>Object.entries(o).map(([k,v])=>k+"="+v).join("\n");
function textToMapping(t){const o={};t.split(/\r?\n/).forEach(l=>{const m=l.match(/^\s*(\d{3})\s*[=:\-]\s*(.+?)\s*$/);if(m)o[m[1]]=m[2];});return o;}
function getHttpDesc(code,fb="Unknown"){return httpMap[code]||fb;}
function httpCols(k){
  const el={time:"httpColTime",status:"httpColStatus",op:"httpColOp",msg:"httpColMsg"}[k];
  const v=$(el).value.split(",").map(x=>x.trim().toLowerCase()).filter(Boolean);
  return v.length?v:HTTP_DEFAULT_COLS[k].split(",").map(x=>x.trim().toLowerCase());
}
function toggleHttpAdv(){const d=$("httpAdvanced"),show=d.style.display==="none";
  if(show){askSettingsPassword(()=>{d.style.display="block";$("httpAdvBtn").textContent="Hide Settings";});return;}
  d.style.display="none";$("httpAdvBtn").textContent="View Settings (Report Type / CSV Columns / Mapping) 🔒";}
function hits0(c){return Object.keys(c).length;}
function saveHttpSettings(){
  httpMap=textToMapping($("httpMapping").value);
  lsSet("opshubHttpSettings",JSON.stringify({mode:$("httpDetailMode").value,time:$("httpColTime").value,status:$("httpColStatus").value,op:$("httpColOp").value,msg:$("httpColMsg").value,ops:$("httpOperators").value,opsV:2,startOv:$("httpStartOv").value,endOv:$("httpEndOv").value,mapping:$("httpMapping").value,mapDef:$("httpMapping").value===mappingToText(HTTP_STATUS_DESCRIPTIONS)}));
  refreshHttpText();renderHttpChart();renderGraphs();
}
function resetHttpMapping(){$("httpMapping").value=mappingToText(HTTP_STATUS_DESCRIPTIONS);saveHttpSettings();}
function loadHttpSettings(){
  let s={};try{s=JSON.parse(lsGet("opshubHttpSettings")||"{}");}catch(e){}
  $("httpDetailMode").value=s.mode==="without"?"without":"with";
  $("httpColTime").value=s.time||HTTP_DEFAULT_COLS.time;
  $("httpColStatus").value=s.status||HTTP_DEFAULT_COLS.status;
  $("httpColOp").value=s.op||HTTP_DEFAULT_COLS.op;
  $("httpColMsg").value=s.msg||HTTP_DEFAULT_COLS.msg;
  $("httpOperators").value=s.ops||REPORT_OPERATORS.join(", ");
  if(s.ops&&!s.opsV){const _l=s.ops.split(/[,\s]+/).map(x=>x.trim().toUpperCase()).filter(Boolean);if(!_l.includes("NXT")){$("httpOperators").value=s.ops.replace(/[,\s]+$/,"")+", NXT";setTimeout(()=>{try{saveHttpSettings()}catch(e){}},0)}}
  $("httpStartOv").value=s.startOv||"";$("httpEndOv").value=s.endOv||"";
  $("httpMapping").value=(s.mapping&&!s.mapDef)?s.mapping:mappingToText(HTTP_STATUS_DESCRIPTIONS);
  httpMap=textToMapping($("httpMapping").value);
}
["httpDetailMode","httpColTime","httpColStatus","httpColOp","httpColMsg","httpOperators","httpStartOv","httpEndOv"].forEach(id=>$(id).addEventListener("input",saveHttpSettings));

/* Detect operator code from a raw value */
function detectOperator(raw){
    if(!raw)return null;
    const lower=String(raw).toLowerCase().trim();
    if(!lower)return null;
    const ops=getOperators(),toks=lower.split(/[^a-z0-9]+/).filter(Boolean);
    /* 1) first word equals an operator code: "rb", "bl-proxy", "mtn/txn", "rb-proxy" */
    if(toks.length){const c=ops.find(o=>o.toLowerCase()===toks[0]);if(c)return c;}
    /* 2) full names (Grameenphone, Robi ...) */
    for(const [c,al] of Object.entries(OPERATOR_ALIASES))if(ops.includes(c))for(const a of al)if(a.length>3&&lower.includes(a))return c;
    /* 3) any word equals an operator code */
    for(const t of toks){const c=ops.find(o=>o.toLowerCase()===t);if(c)return c;}
    return null;
}

/* HTTP status: from status column, else read from the log line:  "POST /x HTTP/1.1" 400 151 */
function httpStatusOf(r,si,mis){
    if(si>=0){const v=String(r[si]||"").trim();if(/^[45]\d\d$/.test(v))return v;}
    for(const mi of mis){
        const t=String(r[mi]||"");
        let m=t.match(/HTTP\/\d(?:\.\d)?"?\s+(\d{3})\b/i)||t.match(/"\s+(\d{3})\s+\d+/)||t.match(/\bstatus[=: "]+(\d{3})\b/i);
        if(m)return m[1];
    }
    return "";
}
function floorMin(d){const x=new Date(d);x.setSeconds(0,0);return x;}

/* Report text. Line: "GP   : 15 hits (400-5, 404-10)"  (codes only, colons aligned) */
function buildHttpText(){
  const h=reportData.http;if(!h||!h.ops)return "";
  const withDetail=$("httpDetailMode").value!=="without";
  const base=getOperators();
  const names=[...base,...Object.keys(h.ops).filter(o=>o!=="UNKNOWN"&&!base.includes(o))];
  if(h.ops.UNKNOWN)names.push("UNKNOWN");
  const w=Math.max(2,...names.map(n=>n.length));
  const line=op=>{
    const n=h.ops[op]||0;
    const d=Object.entries(h.opStatus[op]||{}).sort((a,b)=>a[0].localeCompare(b[0],undefined,{numeric:true})).map(([c,v])=>`${c}-${v}`).join(", ");
    return `${op.padEnd(w)} : ${n} hits${n&&withDetail?` (${d})`:""}`;
  };
  const sOv=parseTimestamp($("httpStartOv").value),eOv=parseTimestamp($("httpEndOv").value);
  return [`${formatTimestamp(sOv||floorMin(h.start))} - ${formatTimestamp(eOv||floorMin(h.end))}`,"",...names.map(line),"",`Reporter: ${getSelectedReporter()}`,`Status : ${getStatus("http")}`].join("\n");
}
function refreshHttpText(){
  httpResetCopied();
  if(!reportData.http||!reportData.http.ops)return;
  reportData.http.text=buildHttpText();
  $("httpReportPreview").textContent=reportData.http.text;
}
function renderHttpChart(){
  const h=reportData.http;
  if(!h||!h.counts){$("httpChart").innerHTML="";return;}
  const items=Object.entries(h.counts).sort((a,b)=>b[1]-a[1]);
  const max=Math.max(1,...items.map(x=>x[1]));
  $("httpChart").innerHTML=items.map(([code,count])=>`<div style="display:grid;grid-template-columns:55px 1fr 55px;align-items:center;gap:10px">
    <strong>${escapeHTML(code)}</strong>
    <div><div style="font-size:11px;color:#64748b;margin-bottom:3px">${escapeHTML(getHttpDesc(code))}</div>
    <div style="height:18px;background:#edf0f7;border-radius:5px;overflow:hidden"><div style="height:100%;width:${count/max*100}%;background:${code[0]==="5"?"#d04444":"#16a34a"};border-radius:5px"></div></div></div>
    <span style="text-align:right;font-weight:bold">${count}</span></div>`).join("")||"No 4xx/5xx data";
}

/* Reset all 4xx/5xx output to empty (no file selected) */
function resetHttpOutput(msg){
  reportData.http=null;
  flow.http.gen=false;flow.http.copied=false;
  $("httpTotal").textContent="0";$("http4xx").textContent="0";$("http5xx").textContent="0";$("httpOperatorsCount").textContent="0";
  $("httpChart").innerHTML="";
  $("httpReportPreview").textContent="Report not generated yet.";
  $("httpReportExportActions").style.display="none";
  $("httpMessage").textContent=msg||"Upload the CSV and click Generate.";
  renderFlow();
}

/* Show which CSV fields are used */
async function describeHttpFields(f){
  const el=$("httpFields");
  if(!f){el.textContent="";return;}
  try{
    const rows=parseCSV(await f.text());
    const h=rows[0].map(x=>x.trim().toLowerCase());
    const pick=n=>{const i=findColumn(h,n);return i>=0?rows[0][i].trim():null;};
    const t=pick(httpCols("time")),st=pick(httpCols("status")),op=pick(httpCols("op")),ms=pick(httpCols("msg"));
    const f2=v=>v?`<b>${escapeHTML(v)}</b>`:'<b style="color:#d04444">not found</b>';
    el.innerHTML=`Fields used → time: ${f2(t)} · status: ${st?f2(st):(ms?`<b>from log line (${escapeHTML(ms)})</b>`:f2(null))} · operator: ${f2(op)} · ${rows.length-1} rows`;
  }catch(e){el.textContent="Could not read file fields.";}
}
$("httpFile").addEventListener("change",function(){
  const f=this.files[0];
  Object.assign(flow.http,{up:!!f,gen:false,copied:false,name:f?f.name:""});
  $("httpFileStatus").textContent=f?`Uploaded: ${f.name}`:"No file selected";
  resetHttpOutput(f?"File selected. Click Generate.":"Upload the CSV and click Generate.");
  describeHttpFields(f);
  if(f)logActivity("4xx/5xx CSV uploaded: "+f.name);
});

async function generateHTTPReport(){
  try{
    const file=$("httpFile").files[0];
    if(!file){
      /* No CSV uploaded -> generate a BLANK report (all operators 0 hits) */
      const now=new Date();
      reportData.http={ops:{},opStatus:{},counts:{},hits:0,t4:0,t5:0,opHits:{},start:now,end:now,text:""};
      refreshHttpText();
      $("httpReportExportActions").style.display="flex";
      $("httpTotal").textContent="0";$("http4xx").textContent="0";$("http5xx").textContent="0";$("httpOperatorsCount").textContent="0";
      renderHttpChart();
      flow.http.gen=true;flow.http.copied=false;renderFlow();
      $("httpMessage").textContent="Blank 4xx/5xx report generated (no CSV uploaded).";
      return;
    }
    const rows=parseCSV(await file.text());
    if(rows.length<2)throw Error("CSV has no data rows.");
    const headers=rows[0].map(x=>x.trim().toLowerCase());
    const ti=findColumn(headers,httpCols("time")),si=findColumn(headers,httpCols("status")),oi=findColumn(headers,httpCols("op"));
    const mis=httpCols("msg").map(n=>headers.indexOf(n)).filter(i=>i>=0);
    if(ti<0)throw Error("Time column not found (see 'CSV Columns Used'). CSV headers: "+rows[0].join(", "));
    if(si<0&&!mis.length)throw Error("No status or log/message column found (see 'CSV Columns Used'). CSV headers: "+rows[0].join(", "));

    const counts={},ops={},opStatus={},times=[];
    rows.slice(1).forEach(r=>{
      const status=httpStatusOf(r,si,mis);
      if(!status)return;
      counts[status]=(counts[status]||0)+1;
      const op=detectOperator(oi>=0?String(r[oi]||"").trim():"")||"UNKNOWN";
      ops[op]=(ops[op]||0)+1;
      opStatus[op]=opStatus[op]||{};
      opStatus[op][status]=(opStatus[op][status]||0)+1;
      const d=parseTimestamp(r[ti]);if(d)times.push(d);
    });
    if(!hits0(counts))throw Error("No 4xx/5xx status found in the file.");
    if(!times.length)throw Error("No valid time values found in the time column.");
    times.sort((a,b)=>a-b);

    const hits=Object.values(counts).reduce((a,b)=>a+b,0);
    const t4=Object.entries(counts).filter(([c])=>c[0]==="4").reduce((a,[,n])=>a+n,0);
    reportData.http={ops,opStatus,counts,hits,t4,t5:hits-t4,opHits:{...ops},start:times[0],end:times[times.length-1],text:""};
    refreshHttpText();
    $("httpReportExportActions").style.display="flex";
    $("httpTotal").textContent=hits;$("http4xx").textContent=t4;$("http5xx").textContent=hits-t4;
    $("httpOperatorsCount").textContent=Object.keys(ops).filter(o=>o!=="UNKNOWN").length;
    renderHttpChart();
    $("httpFields").innerHTML=$("httpFields").innerHTML.replace(/ · Processed.*$/,"")+` · Processed: ${hits} of ${rows.length-1} rows are 4xx/5xx`;
    flow.http.gen=true;flow.http.copied=false;renderFlow();
    $("httpFileStatus").textContent=`Uploaded: ${file.name}  ·  Generated`;
    $("httpMessage").textContent="HTTP 4xx/5xx report generated.";
    logActivity("4xx/5xx report generated ("+hits.toLocaleString()+" hits)");
  }catch(e){$("httpMessage").textContent="Error: "+e.message;}
}

$("httpReportStatus").addEventListener("input",()=>{renderFlow();refreshHttpText();});

/* WhatsApp uses a proportional font; ``` shows the text in monospace so ":" stays aligned */
function whatsappText(t){return String(t);}
function httpMarkCopied(id){const b=$(id);if(!b)return;if(!b.dataset.o)b.dataset.o=b.textContent;b.textContent="✅ Copied!";b.classList.add("http-done")}
function httpResetCopied(){["copyHttpBtn","copyHttpWaBtn"].forEach(id=>{const b=$(id);if(b&&b.dataset.o){b.textContent=b.dataset.o;b.classList.remove("http-done")}})}
function httpTextCanvas(text){
  const lines=String(text).split("\n"),F="bold 15px Consolas,'Courier New',monospace",PAD=18,LH=21,S=2;
  const c=document.createElement("canvas");let g=c.getContext("2d");g.font=F;
  const W=Math.ceil(Math.max(320,...lines.map(l=>g.measureText(l).width)))+PAD*2,H=lines.length*LH+PAD*2;
  c.width=W*S;c.height=H*S;g=c.getContext("2d");g.scale(S,S);g.fillStyle="#fff";g.fillRect(0,0,W,H);
  g.fillStyle="#111";g.font=F;g.textBaseline="middle";lines.forEach((l,i)=>g.fillText(l,PAD,PAD+i*LH+LH/2));
  return c;
}
async function copyHTTPWhatsApp(){
  if(!reportData.http){alert("Generate the HTTP report first.");return;}
  const canvas=httpTextCanvas(reportData.http.text);
  try{
    const blob=await new Promise((res,rej)=>canvas.toBlob(x=>x?res(x):rej(Error("Image creation failed")),"image/png"));
    await itblClipWrite(blob);
    flow.http.copied=true;renderFlow();httpMarkCopied("copyHttpWaBtn");$("httpMessage").textContent="Copied as an image. Paste it in WhatsApp (Ctrl+V).";logActivity("4xx/5xx report image copied");
  }catch(e){
    const a=document.createElement("a");a.href=canvas.toDataURL("image/png");a.download="HTTP-4xx-5xx-Report.png";a.click();
    $("httpMessage").textContent="Copy was blocked ("+e.message+"). The image was downloaded instead.";
  }
}
async function copyHTTPReport(){
  if(!reportData.http){alert("Generate the HTTP report first.");return;}
  const ok=await copyTextSmart("```\n"+reportData.http.text+"\n```");
  if(ok){httpMarkCopied("copyHttpBtn");flow.http.copied=true;renderFlow();$("httpMessage").textContent="Copied: 4xx/5xx report copied to clipboard.";logActivity("4xx/5xx report copied");}
  else $("httpMessage").textContent="Copy failed. Please select and copy the report manually.";
}
function downloadHTTPReport(){
  if(!reportData.http){alert("Generate the HTTP report first.");return;}
  const url=URL.createObjectURL(new Blob([reportData.http.text.replace(/\r?\n/g,"\r\n")],{type:"text/plain;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="HTTP-4xx-5xx-Report.txt";a.click();
  URL.revokeObjectURL(url);
}

/* ============================================================
 * SECTION 6: NAVIGATION
 * ============================================================ */
function resetCurrentPage(){
  let active='dashboard';
  const nav=document.querySelector('.sidebar .nav.active');
  if(nav&&nav.dataset.view)active=nav.dataset.view;
  try{sessionStorage.setItem('itblResetPageAfterReload',active);}catch(e){}
  window.location.reload();
}
function setNavActive(view){document.querySelectorAll('.sidebar .nav').forEach(n=>n.classList.toggle('active',n.dataset.view===view));}
function hideExtraPages(){
  document.querySelectorAll('.extra-page').forEach(p=>p.style.display='none');
  document.querySelectorAll('.tabs span').forEach(t=>t.classList.remove('active'));
}
function showPage(key){
  const page=$('page-'+key);
  if(!page)return;
  hideExtraPages();
  $('homeDashboard').style.display='none';
  $('reportContent').style.display='none';
  page.style.display='block';
  document.querySelector('.tabs').style.display='flex';
  document.querySelector('.topbar').style.display='flex';
  document.querySelector('.topbar strong').textContent=page.dataset.title;
  const t=document.querySelector('.tabs [data-tab="'+key+'"]');
  if(t)t.classList.add('active');
  setNavActive(key);
  if(key==='r1'&&typeof r1InitPage==='function')r1InitPage();
}
function showDashboard(){
  hideExtraPages();
  $('homeDashboard').style.display='flex';
  $('reportContent').style.display='none';
  document.querySelector('.tabs').style.display='none';
  document.querySelector('.topbar').style.display='none';
  setNavActive('dashboard');renderFlow();
}
function switchReportTab(tab){
  hideExtraPages();
  $('homeDashboard').style.display='none';
  $('reportContent').style.display='block';
  document.querySelector('.tabs').style.display='flex';
  document.querySelector('.topbar').style.display='flex';
  const content=$('reportContent'),http=$('httpReportSection');
  [...content.children].forEach(el=>{
    if(el===http)el.style.display=tab==='http'?'block':'none';
    else if(el.classList && el.classList.contains('page-reset-toolbar'))el.style.display='flex';
    else if(el.id==='reporterSection')el.style.display='';
    else el.style.display=tab==='http'?'none':'';
  });
  $('tabHttp').classList.toggle('active',tab==='http');
  $('tabDLR').classList.toggle('active',tab==='dlr');
  $('pageTitle').innerHTML='';
  $('pageTitle').style.display='none';
  document.querySelector('.topbar strong').textContent=tab==='http'?'4xx/5xx Report':'DLR Report';
  setNavActive(tab);
}
function updateHomeClock(){
  const now=new Date(),o={timeZone:'Asia/Dhaka'};
  $('homeClock12').textContent=new Intl.DateTimeFormat('en-US',{...o,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}).format(now);
  $('homeClock24').textContent=new Intl.DateTimeFormat('en-GB',{...o,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(now);
  $('homeClockDate').textContent=new Intl.DateTimeFormat('en-GB',{...o,weekday:'long',day:'2-digit',month:'long',year:'numeric'}).format(now);
}
updateHomeClock();setInterval(updateHomeClock,1000);

/* ============================================================
 * SECTION 7: INITIALISE
 * ============================================================ */
loadHttpSettings();
loadDlrSettings();
resetHttpOutput();
loadSettings();
updateReportInformation();
showDashboard();

/* Remove any stray "<!DOCTYPE html>" text that might show on the page */
(function(){
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),bad=[];
  while(w.nextNode()){
    const n=w.currentNode,p=n.parentNode.nodeName;
    if(p!=="SCRIPT"&&p!=="STYLE"&&p!=="TEXTAREA"&&/doctype\s+html/i.test(n.nodeValue))bad.push(n);
  }
  bad.forEach(n=>n.remove());
})();

/* ============================================================
 * SECTION 8: 9xxx REPORT (MNO / IPTSP)
 * Report-specific CSV parsing, mapping, preview, naming and export.
 * ============================================================ */
/* ===== 9xxx report generator + Drive upload ===== */
const r9State={mno:null,iptsp:null};
function r9$(id){return document.getElementById(id)}
/* One High count threshold for 9xxx + 1xxx. localStorage writes are pushed by Central Sync. */
const HL_KEY="itblHighLimit";
function hlGet(){const n=Number(localStorage.getItem(HL_KEY));return n>=1?n:1000}
function hlSet(v){const n=Math.floor(Number(v));if(n>=1&&n!==hlGet())localStorage.setItem(HL_KEY,String(n));hlRefresh()}
function hlSave(id){const e=document.getElementById(id);if(e&&e.value!==e.dataset.loaded)hlSet(e.value);else hlRefresh()}
let _hlSeen=null;
function hlRefresh(){
 const v=hlGet();
 ["r9HighLimit","r1HighLimit"].forEach(id=>{const e=document.getElementById(id);if(e&&document.activeElement!==e){e.value=v;e.dataset.loaded=String(v)}});
 if(v===_hlSeen)return;_hlSeen=v;
 ["mno","iptsp"].forEach(t=>{try{if(r9State[t]){if(r9State[t].noted)itblAutoStatus("r9",t);r9Render(t)}}catch(e){}try{if(r1State[t]){if(r1State[t].noted)itblAutoStatus("r1",t);r1Render(t,false)}}catch(e){}});
}
window.addEventListener("load",hlRefresh);
function r9ParseCSV(text){
 text=String(text||'').replace(/^\uFEFF/,'');
 const first=(text.split(/\r?\n/,1)[0]||'');let commas=0,semis=0,qt=false;for(let ch of first){if(ch==='"')qt=!qt;else if(!qt&&ch===',')commas++;else if(!qt&&ch===';')semis++;}const delim=semis>commas?';':',';
 const rows=[];let row=[],cell='',q=false;
 for(let i=0;i<text.length;i++){let c=text[i],n=text[i+1];
  if(c==='"'&&q&&n==='"'){cell+='"';i++}
  else if(c==='"'){if(q){if(n===undefined||n===delim||n==='\n'||n==='\r')q=false;else cell+=c}else if(cell==='')q=true;else cell+=c}
  else if(c===delim&&!q){row.push(cell);cell=''}
  else if((c==='\n'||c==='\r')&&!q){if(c==='\r'&&n==='\n')i++;row.push(cell);if(row.some(x=>x.trim()))rows.push(row);row=[];cell=''}
  else cell+=c;
 }
 if(cell.length||row.length){row.push(cell);rows.push(row)}
 return rows;
}
function r9Esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function r9Date(v){
 let text=String(v??'').trim().replace(/\s@\s/,' ');if(!text)return null;
 // Accept Unix seconds/milliseconds as well as common CSV date-time strings.
 if(/^\d{10}$/.test(text)){const d=new Date(Number(text)*1000);return isNaN(d)?null:d;}
 if(/^\d{13}$/.test(text)){const d=new Date(Number(text));return isNaN(d)?null:d;}
 // Normalize SQL-style timestamps (YYYY-MM-DD HH:mm:ss) for consistent browser parsing.
 if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}/.test(text))text=text.replace(/\s+/, 'T');
 let d=new Date(text);if(!isNaN(d))return d;
 const m=text.match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
 if(m){d=new Date(Number(m[1]),Number(m[2])-1,Number(m[3]),Number(m[4]||0),Number(m[5]||0),Number(m[6]||0));return isNaN(d)?null:d;}
 return null;
}
function r9FormatDate(d){return d.toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'})+' @ '+d.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false})+'.'+String(d.getMilliseconds()).padStart(3,'0')}
function r9Name(type){
 const d=new Date(),date=d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0');
 return `X9_${type==='mno'?'M':'I'}_${date}_${d.getHours()}.csv`;
}
const R9_DEFAULT_MAP=`9000 = Request successful! | No action needed.
9001 = Required field missing! : {Field Name} | Ask client to send the missing field in the request.
9002 = Client credentials mismatch! | Verify username / password / API key with the client.
9003 = Out of balance! | Check client balance and top up / sync balance.
9004 = Insufficient balance! | Ask client to recharge, or check balance sync.
9005 = Client not found! | Verify the clientId exists and is active on the platform.
9006 = Invalid source IP! | Get the client's correct IP and whitelist it.
9007 = Invalid bill MSISDN! | Verify bill MSISDN format / provisioning for the client.
9008 = Invalid CLI! | Verify the CLI / sender ID is assigned to the client.
9009 = Missing destination MSISDN! | Ask client to send the destination MSISDN.
9010 = Max limit for destination MSISDN exceeds! | Ask client to reduce destination count per request.
9011 = MNO server failure! | Check MNO connectivity / link and escalate to the operator.
9012 = Dipping failure! | Check the dipping (lookup) service and escalate.
9013 = Invalid Content! | Check message content / template / encoding.
9014 = Invalid keyword! | Verify keyword registration for the client.
9015 = DND server failure! | Check DND service connectivity and escalate.
9016 = Invalid check delivery request! | Ask client to correct the delivery-check request.
9017 = Invalid check balance request! | Ask client to correct the balance-check request.
9018 = Invalid check CLI request! | Ask client to correct the CLI-check request.
9019 = Invalid transaction type! | Ask client to send a valid transaction type.
9020 = Invalid message type! | Ask client to send a valid message type.
9099 = Server failure! | Check application server logs and escalate to the dev team.`;
const R9_DEFAULTS={type:'matrix',showDesc:'no',highLimit:100,cClient:'clientId',cCode:'a2pResponseCode',cTime:'@timestamp',mapping:R9_DEFAULT_MAP};
function r9GetCfg(){let s={};try{s=JSON.parse(localStorage.getItem('r9Cfg')||'{}')}catch(e){}if(!s.descV2)delete s.showDesc;const c=Object.assign({},R9_DEFAULTS,s);c.highLimit=hlGet();['cClient','cCode','cTime'].forEach(k=>{if(!String(c[k]||'').trim())c[k]=R9_DEFAULTS[k]});return c}
function r9ParseMap(t){const o={};String(t||'').split(/\r?\n/).forEach(l=>{const m=l.match(/^\s*(\d{3,5})\s*[=:\-]\s*(.+?)\s*$/);if(m){const p=m[2].split('|');o[m[1]]={msg:p[0].trim(),fix:p.slice(1).join('|').trim()}}});return o}
function r9LoadCfgUI(){const c=r9GetCfg();r9$('r9ReportType').value=c.type;r9$('r9ShowDesc').value=c.showDesc;r9$('r9ColClient').value=c.cClient;r9$('r9ColCode').value=c.cCode;r9$('r9ColTime').value=c.cTime;r9$('r9Mapping').value=c.mapping;hlRefresh()}
function r9SaveCfg(){hlSave('r9HighLimit');const c={descV2:1,type:r9$('r9ReportType').value,showDesc:r9$('r9ShowDesc').value,cClient:r9$('r9ColClient').value.trim(),cCode:r9$('r9ColCode').value.trim(),cTime:r9$('r9ColTime').value.trim(),mapping:r9$('r9Mapping').value,highLimit:Math.max(1,Number(r9$('r9HighLimit').value)||100)};try{localStorage.setItem('r9Cfg',JSON.stringify(c))}catch(e){}
 r9$('r9CfgStatus').textContent='Settings saved ✓ '+new Date().toLocaleTimeString()+(r9State.mno||r9State.iptsp?' — re-upload the CSV if you changed column names.':'');
 ['mno','iptsp'].forEach(t=>{if(r9State[t]){r9AutoStatus(t);r9Render(t)}})}
function r9ResetMap(){r9$('r9Mapping').value=R9_DEFAULT_MAP;r9SaveCfg()}
function r9Load(type){
 const file=r9$(type==='mno'?'r9MnoFile':'r9IptspFile').files[0];if(!file)return;
 const stEl=r9$(type==='mno'?'r9MnoStatus':'r9IptspStatus');
 const reader=new FileReader();
 reader.onerror=()=>alert('Could not read the file.');
 reader.onload=()=>{
  try{
   const cfg=r9GetCfg();
   let rows=r9ParseCSV(reader.result);if(rows.length<2)throw Error('CSV has no data rows');
   const headers=rows.shift().map(x=>x.trim().replace(/^\uFEFF/,''));
   const idx=n=>headers.findIndex(x=>x.toLowerCase()===String(n).trim().toLowerCase());
   const ci=idx(cfg.cClient),ri=idx(cfg.cCode),ti=idx(cfg.cTime);
   if(ri<0)throw Error('Column "'+cfg.cCode+'" not found.\nColumns in this CSV: '+headers.join(', ')+'\nFix the name in View Settings → CSV Columns.');
   /* drop repeated header rows only */
   const hc=cfg.cCode.trim().toLowerCase();
   rows=rows.filter(r=>String(r[ri]||'').trim().toLowerCase()!==hc);
   const map={},counts={},times=[];
   rows.forEach(r=>{
    const client=(ci<0?'':String(r[ci]||'').trim())||'null';
    let code=String(r[ri]||'').trim();if(code===''||code==='-')code='null';else if(!isNaN(Number(code)))code=String(Number(code));
    (map[client]=map[client]||{})[code]=(map[client][code]||0)+1;counts[code]=(counts[code]||0)+1;
    if(ti>=0){const dt=r9Date(r[ti]);if(dt)times.push(dt)}
   });
   const order=Object.keys(counts).sort((a,b)=>a==='null'?1:b==='null'?-1:a.localeCompare(b,undefined,{numeric:true}));
   const total=rows.length;
   times.sort((a,b)=>a-b);
   r9State[type]={file,originalFile:file,raw:reader.result,rows:rows.length,map,order,total,times,counts,backupId:"9xxx "+type.toUpperCase()+"::"+Date.now()+"::"+Math.random().toString(36).slice(2)};saveToDriveBackup(r9RenamedFileName(type),file,"9xxx "+type.toUpperCase(),r9State[type].backupId).then(()=>refreshDriveBackup()).catch(e=>console.warn("Original 9xxx CSV backup failed:",e));
   r9Flow[type]={up:true,gen:false,copied:false,csv:false,drive:false,name:file.name};
   const generatedDlBtn=r9$(type==='mno'?'r9MnoDownloadGeneratedBtn':'r9IptspDownloadGeneratedBtn');if(generatedDlBtn){generatedDlBtn.disabled=false;generatedDlBtn.textContent='↓ Download Original CSV';}
   const dlBtn=r9$(type==='mno'?'r9MnoDownloadGeneratedBtn':'r9IptspDownloadGeneratedBtn');if(dlBtn)dlBtn.textContent='↓ Download Original CSV';
   r9AutoStatus(type);r9ResetBtns(type);
   r9UpdateAutoNames();
   stEl.textContent='✓ Uploaded: '+file.name+' · '+total.toLocaleString()+' rows'+(ci<0?' · ⚠ client column "'+cfg.cClient+'" not found (shown as null)':'')+(ti<0?' · ⚠ timestamp column not found':'');
   stEl.className='file-status ok';
   r9Render(type);
   try{logActivity('9xxx '+type.toUpperCase()+' CSV uploaded: '+file.name);renderFlow()}catch(_){}
  }catch(e){stEl.textContent='Upload error';alert('CSV error: '+e.message)}
 };reader.readAsText(file);
}
function r9Render(type){
 const d=r9State[type];if(!d)return;
 const cfg=r9GetCfg(),mp=r9ParseMap(cfg.mapping);
 const target=r9$(type==='mno'?'r9MnoPreview':'r9IptspPreview');
 const period=d.times.length?r9FormatDate(d.times[0])+' - '+r9FormatDate(d.times[d.times.length-1]):'Time range unavailable';
 const statusVal=r9Esc(r9$(type==='mno'?'r9MnoReportStatus':'r9IptspReportStatus').value||'Normal');
 const head='<div class="report r1-report" style="width:100%;overflow:auto;background:#fff"><div class="report-header" style="margin-bottom:8px;justify-content:flex-start"><div class="r9-report-brand"><img class="r9-report-logo" src="'+LOGO_SRC+'" alt="Infozillion Teletech BD logo"><div class="r9-report-brand-text"><strong>INFOZILLION TELETECH BD LTD.</strong><span>SERVICE ASSURANCE DEPARTMENT</span></div></div></div><h2>9xxx Error Report — '+type.toUpperCase()+'</h2><div class="period">'+period+'</div>';
 const hn=d.noted?r9HighNote(type):'';const foot='<div class="report-meta">Report Prepared By: '+r9Esc(r9GetReporter())+'<br>Status: '+(hn?'<span class="r9-anom">'+r9Esc(hn).replace(/\n/g,'<br>')+'</span>':statusVal)+'</div></div>';
 let html;
 if(cfg.type==='summary'){
  html=head+'<table><thead><tr><th>Code</th><th>Message</th><th>Solution</th><th>Count</th><th>%</th></tr></thead><tbody>';
  d.order.slice().sort((a,b)=>d.counts[b]-d.counts[a]).forEach(c=>{const m=mp[c]||{};html+='<tr><th>'+r9Esc(c)+'</th><td>'+r9Esc(m.msg||'Unknown')+'</td><td>'+r9Esc(m.fix||'')+'</td><td style="text-align:right">'+d.counts[c]+'</td><td style="text-align:right">'+(d.total?(d.counts[c]*100/d.total).toFixed(1):'0.0')+'%</td></tr>'});
  html+='<tr><th colspan="3">Grand Total</th><th style="text-align:right">'+d.total+'</th><th></th></tr></tbody></table>'+foot;
 }else{
  const clients=Object.keys(d.map).sort((a,b)=>a.localeCompare(b));
  const showD=cfg.showDesc==='yes';
  html=head+'<table><thead><tr><th>Count of '+r9Esc(cfg.cCode)+'</th><th class="r9-cl" colspan="'+(d.order.length+1)+'">Column Labels</th></tr><tr><th>Row Labels</th>'+d.order.map(c=>'<th>'+r9Esc(c)+(showD&&mp[c]?'<br><small style="font-weight:400">'+r9Esc(mp[c].msg)+'</small>':'')+'</th>').join('')+'<th>Grand Total</th></tr></thead><tbody>';
  const sums={};d.order.forEach(c=>sums[c]=0);
  clients.forEach(client=>{let sum=0;html+='<tr><th>'+r9Esc(client)+'</th>';d.order.forEach(c=>{const n=d.map[client][c]||0;sum+=n;sums[c]+=n;html+='<td style="text-align:right">'+(n||'')+'</td>'});html+='<td style="text-align:right">'+sum+'</td></tr>'});
  html+='<tr><th>Grand Total</th>'+d.order.map(c=>'<th style="text-align:right">'+sums[c]+'</th>').join('')+'<th style="text-align:right">'+d.total+'</th></tr></tbody></table>'+foot;
 }
 target.innerHTML=html;
 r9$('r9ReporterDisplay').textContent='Report Prepared By: '+r9GetReporter();
 const drivePreview=r9$(type==='mno'?'driveR9MnoPreview':'driveR9IptspPreview');
 const driveFile=r9$(type==='mno'?'driveR9MnoFile':'driveR9IptspFile');
 if(drivePreview)drivePreview.innerHTML=html;
 if(driveFile)driveFile.textContent='Ready: '+(d.file?.name||'CSV loaded')+' · '+d.total.toLocaleString()+' rows · Drive filename: '+(r9RenamedFileName(type)||'Timestamp unavailable');
}
function downloadBothR9Csv(){
 if(!r9State.mno||!r9State.iptsp){alert('Please upload both 9xxx MNO and IPTSP CSV files first.');return;}
 // Download the original uploaded CSV contents unchanged; only the filenames are standardized.
 const downloadOriginal=(type)=>{
  const d=r9State[type];
  if(!d||typeof d.raw!=='string')return false;
  const fname=r9RenamedFileName(type);
  if(!fname)return false;
  const url=URL.createObjectURL(new Blob([d.raw],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=fname;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(url);a.remove();},1200);
  if(r9Flow[type])r9Flow[type].csv=true;
  return fname;
 };
 const a=downloadOriginal('mno');
 setTimeout(()=>{
  const b=downloadOriginal('iptsp');
  const s=r9$('driveR9DownloadStatus');
  if(s)s.textContent=a&&b?'Downloaded original CSVs unchanged with renamed files: '+a+' · '+b:'Could not download both CSV files. Check the CSV timestamps.';
  try{renderFlow()}catch(_){}
 },350);
}

/* ============================================================
 * SECTION 9: DRIVE TOOL — CSV BACKUP & DOWNLOADS
 * Stores individual report CSV files in IndexedDB; no ZIP archive.
 * ============================================================
 * Central CSV backup store (IndexedDB). Future report generators, including 1xxx, can call saveToDriveBackup(name, originalFile, "1xxx").
 */
const DRIVE_BACKUP_DB="itbl-drive-backup-v1", DRIVE_BACKUP_STORE="csvFiles";
function driveBackupDb(){return new Promise((resolve,reject)=>{if(!window.indexedDB)return reject(new Error("IndexedDB is not supported in this browser."));const req=indexedDB.open(DRIVE_BACKUP_DB,1);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(DRIVE_BACKUP_STORE))db.createObjectStore(DRIVE_BACKUP_STORE,{keyPath:"id"});};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error||new Error("Could not open backup storage."));});}
/* Fresh start: old backup files from a previous session are removed once per browser tab session.
   Reset Page (reload in same tab) keeps current files; a new tab/window starts empty until 9xxx/1xxx is uploaded & generated. */
window.__driveBackupFresh=(async function(){try{if(sessionStorage.getItem("itblBackupSession"))return;sessionStorage.setItem("itblBackupSession","1");const db=await driveBackupDb();await new Promise(r=>{const tx=db.transaction(DRIVE_BACKUP_STORE,"readwrite");tx.objectStore(DRIVE_BACKUP_STORE).clear();tx.oncomplete=r;tx.onerror=r;tx.onabort=r;});db.close();}catch(e){console.warn("Backup fresh-start skipped:",e)}})();
async function saveToDriveBackup(name,originalFile,reportType="Report",sourceId=""){
 await window.__driveBackupFresh;
 // Store the uploaded CSV bytes directly. Never parse, serialize, or rebuild the original CSV.
 if(!name||!(originalFile instanceof Blob))return false;
 const exactBlob=originalFile.slice(0,originalFile.size,originalFile.type||"text/csv");
 const db=await driveBackupDb();const createdAt=Date.now();const item={id:sourceId||reportType+"::"+name+"::"+createdAt+"::"+Math.random().toString(36).slice(2),name,reportType,blob:exactBlob,createdAt};
 await new Promise((resolve,reject)=>{const tx=db.transaction(DRIVE_BACKUP_STORE,"readwrite");tx.objectStore(DRIVE_BACKUP_STORE).put(item);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||new Error("Could not save CSV."));});db.close();await refreshDriveBackup();return true;
}
async function getDriveBackupFiles(){await window.__driveBackupFresh;const db=await driveBackupDb();const items=await new Promise((resolve,reject)=>{const tx=db.transaction(DRIVE_BACKUP_STORE,"readonly"),req=tx.objectStore(DRIVE_BACKUP_STORE).getAll();req.onsuccess=()=>resolve(req.result||[]);req.onerror=()=>reject(req.error);});db.close();const rank=name=>{const n=String(name||"").toUpperCase();if(/^X9_M_/.test(n))return 0;if(/^X9_I_/.test(n))return 1;if(/^X1_M_/.test(n))return 2;if(/^X1_I_/.test(n))return 3;return 4;};return items.sort((a,b)=>rank(a.name)-rank(b.name)||String(a.name).localeCompare(String(b.name))||a.createdAt-b.createdAt);}
function driveDownloadedMap(){try{return JSON.parse(localStorage.getItem("itblDriveDownloadedMap")||"{}")}catch(e){return {}}}
function markDriveBackupDownloaded(id){const m=driveDownloadedMap();m[id]=Date.now();try{localStorage.setItem("itblDriveDownloadedMap",JSON.stringify(m))}catch(e){}}
function downloadDriveBackupItem(item){
 if(!(item.blob instanceof Blob)){alert("This is an older text-based backup and cannot guarantee the original CSV bytes. Please re-upload the original CSV and click Generate again.");return;}
 const url=URL.createObjectURL(item.blob);const a=document.createElement("a");a.href=url;a.download=item.name;document.body.appendChild(a);a.click();markDriveBackupDownloaded(item.id);setTimeout(()=>{URL.revokeObjectURL(url);a.remove();refreshDriveBackup();},1200);
}
async function downloadOneDriveBackup(id){try{const items=await getDriveBackupFiles(),item=items.find(x=>x.id===id);if(item)downloadDriveBackupItem(item);}catch(e){alert("Could not download backup: "+e.message);}}
async function downloadAllDriveBackup(){try{const items=(await getDriveBackupFiles()).filter(x=>x.blob instanceof Blob);if(!items.length)return alert("No exact-original CSV backups are available. Re-upload the original CSV files and click Generate again.");const st=document.getElementById("driveBackupStatus");if(st)st.textContent="Starting sequential downloads: "+items.length+" original CSV files.";for(let i=0;i<items.length;i++){downloadDriveBackupItem(items[i]);if(st)st.textContent="Downloading file "+(i+1)+" of "+items.length+": "+items[i].name;if(i<items.length-1)await new Promise(resolve=>setTimeout(resolve,1600));}if(st)st.textContent="Sequential original-CSV download queue started for "+items.length+" file(s).";}catch(e){alert("Could not download backups: "+e.message);}}
function driveFolderIdFromUrl(url){const m=String(url||'').match(/\/folders\/([a-zA-Z0-9_-]+)/);return m?m[1]:'';}
function blobToBase64(blob){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result).split(',')[1]||'');r.onerror=()=>reject(r.error||new Error('Could not read original CSV bytes.'));r.readAsDataURL(blob);});}
const driveUploadStates=new Map();
/* ===== Duplicate-upload protection: remember what is already in Drive (per folder + file name + size + content hash) ===== */
const DRIVE_UPLOADED_KEY='itblDriveUploadedMap';
const driveFpCache=new Map();
function driveUploadedMap(){try{return JSON.parse(localStorage.getItem(DRIVE_UPLOADED_KEY)||'{}')}catch(e){return {}}}
function driveMarkUploaded(fp){const m=driveUploadedMap();m[fp]=Date.now();try{localStorage.setItem(DRIVE_UPLOADED_KEY,JSON.stringify(m))}catch(e){}}
/* Ask the Drive folder (via the Web App) which of these files already exist, so "Uploaded" shows in ANY browser. Needs the updated Apps Script (action "list"); silently skipped otherwise. */
async function driveRemoteSync(items){
  try{
    const ep=(localStorage.getItem('itblDriveWebAppUrl')||'').trim(),fid=driveFolderIdFromUrl((localStorage.getItem('r9DriveFolderLink')||'').trim());
    const list=items.filter(x=>x.blob instanceof Blob);
    if(!ep||!fid||!list.length)return;
    for(const x of list){const st=driveUploadStates.get(x.id);if(st&&(st.state==='pending'||st.state==='queued'))return;}
    const key=fid+'|'+list.map(x=>x.name+':'+x.blob.size).join(',');
    let hits;
    if(window.__drvKey===key&&Date.now()-window.__drvAt<30000&&window.__drvHits)hits=window.__drvHits;
    else{
      const r=await Promise.race([drivePost(ep,{action:'list',folderId:fid,names:[...new Set(list.map(x=>x.name))]}),new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),9000))]);
      if(!r||!r.success||!Array.isArray(r.files))return;
      hits=new Set(r.files.map(f=>f.n+'|'+f.s));window.__drvKey=key;window.__drvAt=Date.now();window.__drvHits=hits;
    }
    for(const x of list){if(hits.has(x.name+'|'+x.blob.size))driveMarkUploaded(await driveFingerprint(x));}
  }catch(e){/* offline / old script: keep local memory only */}
}
async function syncUploadedStates(items){
  await driveRemoteSync(items);
  const m=driveUploadedMap();
  for(const item of items){
    if(!(item.blob instanceof Blob))continue;
    const fp=await driveFingerprint(item);
    const cur=driveUploadStates.get(item.id);
    if(m[fp]){if(!cur||(cur.state!=='pending'&&cur.state!=='queued'))driveUploadStates.set(item.id,{state:'success',message:'Already uploaded to this Drive folder',updatedAt:m[fp]});}
    else if(cur&&cur.state==='success')driveUploadStates.delete(item.id);
  }
}
function driveBadgeFor(id){
 const row=[...document.querySelectorAll('.drive-backup-item')].find(el=>el.dataset.driveBackupId===String(id));if(!row)return null;
 let b=row.querySelector('.drive-upload-state');
 if(!b){b=document.createElement('span');const info=row.querySelector('.drive-backup-info'),br=info&&info.querySelector('br');if(info){info.insertBefore(document.createTextNode(' '),br||null);info.insertBefore(b,br||null)}}
 return b;
}
function driveBadgeText(state,message,pct){return state==='pending'?'⬆ Uploading…'+(pct!=null?' '+pct+'%':''):state==='queued'?'⏳ Waiting '+(message||''):state==='success'?'✓ Uploaded':state==='failed'?'✕ Failed':''}
function setDriveUploadState(id,state,message=''){
 driveUploadStates.set(id,{state,message,pct:state==='pending'?0:undefined,updatedAt:Date.now()});
 const badge=driveBadgeFor(id);
 if(badge){badge.className='drive-upload-state drive-upload-'+state;badge.textContent=driveBadgeText(state,message,state==='pending'?0:undefined);badge.title=message||badge.textContent;}
 driveRowBar(id,state==='pending'?0:null);
 try{driveRowCancelBtn(id,state==='pending'||state==='queued')}catch(e){}
}
function driveRowBar(id,p){const row=[...document.querySelectorAll('.drive-backup-item')].find(el=>el.dataset.driveBackupId===String(id));if(!row)return;const info=row.querySelector('.drive-backup-info');if(!info)return;let b=info.querySelector('.drive-rowbar');if(p==null){if(b)b.remove();return}if(!b){b=document.createElement('div');b.className='drive-rowbar';b.innerHTML='<div></div>';info.appendChild(b)}b.firstChild.style.width=p+'%'}
async function refreshDriveBackup(){
 const list=document.getElementById("driveBackupList"),btn=document.getElementById("driveBackupDownloadAll"),autoBtn=document.getElementById('driveBackupDownloadUpload'),status=document.getElementById("driveBackupStatus");if(!list)return;
 try{
  const items=await getDriveBackupFiles();await syncUploadedStates(items);const downloaded=driveDownloadedMap(),available=items.filter(item=>item.blob instanceof Blob);
  list.innerHTML=items.length?items.map(item=>{const done=!!downloaded[item.id],valid=item.blob instanceof Blob,up=driveUploadStates.get(item.id)||{},upBadge=up.state==='pending'?'<span class="drive-upload-state drive-upload-pending">⬆ Uploading…'+(up.pct!=null?' '+up.pct+'%':'')+'</span>':up.state==='queued'?'<span class="drive-upload-state drive-upload-queued">⏳ Waiting '+escapeHTML(up.message||'')+'</span>':up.state==='success'?'<span class="drive-upload-state drive-upload-success">✓ Uploaded</span>':up.state==='failed'?'<span class="drive-upload-state drive-upload-failed" title="'+escapeHTML(up.message||'Upload failed')+'">✕ Failed</span>':'';return `<div class="file-status drive-backup-item" data-drive-backup-id="${escapeHTML(String(item.id))}"><span class="drive-backup-info"><b>${escapeHTML(item.name)}</b> ${item.blob instanceof Blob?'<span class="drive-size">'+fmtSize(item.blob.size)+'</span>':''} ${upBadge} ${done&&valid?'<span style="color:#16834a;font-weight:800">✓ Downloaded</span>':!valid?'<span style="color:#b45309;font-weight:800">⚠ Re-upload required</span>':''}<br><small>${escapeHTML(item.reportType)} · ${new Date(item.createdAt).toLocaleString()}</small>${up.state==='failed'&&up.message?'<br><small style="color:#b42318">'+escapeHTML(up.message)+'</small>':''}${up.state==='pending'?'<div class="drive-rowbar"><div style="width:'+(up.pct||0)+'%"></div></div>':''}</span><button class="btn small ${done&&valid?'done':'secondary'}" ${valid?'':'disabled'} onclick='downloadOneDriveBackup(${JSON.stringify(item.id).replace(/</g,"\\u003c")})'>${!valid?'Re-upload CSV':done?'✓ Downloaded':'↓ Download CSV'}</button>${valid?`<button class="btn small" ${up.state==='pending'||up.state==='queued'?'disabled':''} onclick='uploadOneDriveBackup(${JSON.stringify(item.id).replace(/</g,"\\u003c")})'>☁ Upload</button><button class="btn small drive-cancel-one" ${(up.state==='pending'||up.state==='queued')?'':'disabled'} style="${(up.state==='pending'||up.state==='queued')?'background:#b91c1c;color:#fff;border-color:#b91c1c':'background:#e5e7eb;color:#9ca3af;border-color:#d1d5db;cursor:not-allowed'};margin-left:6px" onclick='driveCancelOne(${JSON.stringify(item.id).replace(/</g,"\\u003c")})'>✖ Cancel</button>`:''}</div>`}).join(""):'<div class="file-status">No generated CSV files yet. Generate a report to add its auto-renamed CSV here.</div>';
  if(btn){btn.disabled=!available.length;btn.textContent="↓ Download All ("+available.length+" files)";}
  if(autoBtn)autoBtn.disabled=!available.length;
  if(status)status.textContent=available.length+" exact-original CSV backup(s) available."+(items.length>available.length?" "+(items.length-available.length)+" older backup(s) need the source CSV re-uploaded.":"");
 }catch(e){list.innerHTML='<div class="file-status">Backup storage unavailable: '+escapeHTML(e.message)+'</div>';if(btn)btn.disabled=true;if(status)status.textContent="Refresh failed: "+e.message;}
}
async function resetDriveBackup(){
 // Backup deletion is a dedicated Drive Tool action and does not require the settings password.
 await resetDriveBackupConfirmed();
}
async function resetDriveBackupConfirmed(){
 if(!confirm("Reset Backup will permanently remove all saved CSV backups from this browser. Continue?"))return;
 try{
  const db=await driveBackupDb();
  await new Promise((resolve,reject)=>{
   const tx=db.transaction(DRIVE_BACKUP_STORE,"readwrite");
   tx.objectStore(DRIVE_BACKUP_STORE).clear();
   tx.oncomplete=resolve;
   tx.onerror=()=>reject(tx.error||new Error("Could not clear backup storage."));
  });
  db.close();
  await refreshDriveBackup();
  const status=document.getElementById("driveBackupStatus");
  if(status)status.textContent="Backup list reset. New files will appear only after you generate a report.";
 }catch(e){alert("Could not reset backup: "+e.message);}
}
function r9SaveStatuses(){try{renderFlow()}catch(_){}localStorage.setItem('r9Statuses',JSON.stringify({mno:r9$('r9MnoReportStatus').value,iptsp:r9$('r9IptspReportStatus').value}));if(r9State.mno)r9Render('mno');if(r9State.iptsp)r9Render('iptsp');}
function r9InitReporter(){const settings=getSettings();const names=settings.reporterNames&&settings.reporterNames.some(Boolean)?settings.reporterNames:["Ferdous","Shuvo","Borhan","Mamun","Imtiaj","Nazmul","Mosahid","Apu","Rahim","",""];const selected=settings.selectedReporter??-1;const grid=r9$('r9ReporterGrid');if(!grid)return;grid.innerHTML='';for(let i=0;i<11;i++){const item=document.createElement('div');item.className='reporter-item';item.innerHTML=`<input type="checkbox" name="r9ReporterSelect" value="${i}" aria-label="Select reporter"><input type="text" class="reporter-name-input" placeholder="Person ${i+1}" aria-label="Person ${i+1} name">`;const cb=item.querySelector('input[type=checkbox]'),inp=item.querySelector('input[type=text]');inp.value=names[i]||'';cb.checked=selected===i;cb.addEventListener('change',()=>{if(cb.checked)grid.querySelectorAll('input[type=checkbox]').forEach(x=>{if(x!==cb)x.checked=false});r9SaveReporter();});inp.addEventListener('input',r9SaveReporter);grid.appendChild(item);} }
function r9SaveReporter(){const names=[...r9$('r9ReporterGrid').querySelectorAll('.reporter-name-input')].map(x=>x.value);const cb=r9$('r9ReporterGrid').querySelector('input[name="r9ReporterSelect"]:checked');const selected=cb?Number(cb.value):-1;const settings=getSettings();settings.reporterNames=names;settings.selectedReporter=selected;lsSet('opshubDLRSettings_v2',JSON.stringify(settings));document.querySelectorAll('#reporterGrid .reporter-item').forEach((item,i)=>{const inp=item.querySelector('input[type=text]'),check=item.querySelector('input[type=checkbox]');if(inp)inp.value=names[i]||'';if(check)check.checked=selected===i;});r9$('r9ReporterDisplay').textContent='Report Prepared By: '+(selected>=0?(names[selected]||'Name not entered'):'Not selected');if(r9State.mno)r9Render('mno');if(r9State.iptsp)r9Render('iptsp');}
function r9GetReporter(){const cb=r9$('r9ReporterGrid')?.querySelector('input[name="r9ReporterSelect"]:checked');if(!cb)return 'Not specified';const inp=cb.closest('.reporter-item').querySelector('input[type=text]');return inp.value.trim()||'Name not entered';}
function r9DownloadGeneratedCSV(type){
 const d=r9State[type];if(!d||!d.file)return alert('Upload the '+type.toUpperCase()+' CSV first.');
 const fname=r9RenamedFileName(type);
 if(!fname)return alert('Could not create the renamed filename.');
 // Download the original File object. No parsing, serialization, or data edits.
 const url=URL.createObjectURL(d.file),a=document.createElement('a');
 a.href=url;a.download=fname;document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},1200);
 const btn=r9$(type==='mno'?'r9MnoDownloadGeneratedBtn':'r9IptspDownloadGeneratedBtn');
 if(btn)btn.textContent='✓ Original CSV Downloaded';
 const st=r9$(type==='mno'?'r9MnoUploadStatus':'r9IptspUploadStatus');
 if(st)st.textContent='✓ Original CSV downloaded unchanged: '+fname;
 if(r9Flow[type])r9Flow[type].csv=true;
 try{renderFlow()}catch(_){}
}
function r9DownloadCSV(type){const d=r9State[type];if(!d)return alert('Load the CSV first.');const name=d.file.name;const blob=new Blob([d.raw],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href);r9MarkBtn(type,'csv','Downloaded ✓');r9Flow[type].csv=true;try{renderFlow()}catch(_){}}
function r9CopyText(type){
 const d=r9State[type];if(!d)return alert('আগে '+type.toUpperCase()+' CSV Upload করুন।');
 if(!d.times||!d.times.length)return alert('CSV-তে valid timestamp পাওয়া যায়নি।');
 const prefix=type==='mno'?'MNO':'IPTSP';
 const fmt=dt=>{const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const p=n=>String(n).padStart(2,'0');return months[dt.getMonth()]+' '+p(dt.getDate())+', '+dt.getFullYear()+' @ '+p(dt.getHours())+':'+p(dt.getMinutes())+':'+p(dt.getSeconds())+'.'+String(dt.getMilliseconds()).padStart(3,'0')};
 const status=(r9$(type==='mno'?'r9MnoReportStatus':'r9IptspReportStatus')?.value||'Normal').trim();
 const reporter=r9GetReporter()==='Not specified'?'':r9GetReporter();
 const content=prefix+',\n'+fmt(d.times[0])+' - '+fmt(d.times[d.times.length-1])+'\n\nReport Prepared By: '+reporter+'\nStatus  : '+((d.noted&&r9HighNote(type))||status);
 const fallback=()=>{const ta=document.createElement('textarea');ta.value=content;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}ta.remove();if(!ok)window.prompt('Copy this text:',content);return ok};
 try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(content).then(()=>{const st=r9$(type==='mno'?'r9MnoUploadStatus':'r9IptspUploadStatus');if(st)st.textContent='✓ '+prefix+' text copied.'}).catch(()=>{fallback()})}else fallback();}
 catch(_){fallback()}
}
async function r9CopyImage(type){
 const preview=r9$(type==='mno'?'r9MnoPreview':'r9IptspPreview'),st=r9$(type==='mno'?'r9MnoUploadStatus':'r9IptspUploadStatus');
 await itblCopyReport('9xxx '+type.toUpperCase(),preview,st,function(){
  if(st)st.textContent='✓ '+type.toUpperCase()+' image copied. এখন Ctrl+V চাপুন।';
  if(r9MarkBtn)r9MarkBtn(type,'copy','Copied ✓');
  if(r9Flow[type])r9Flow[type].copied=true;
  try{logActivity('9xxx '+type.toUpperCase()+' image copied');renderFlow()}catch(_){}
 });
}
async function r9Generate(type){if(!r9State[type])return alert('Upload the '+type.toUpperCase()+' CSV first.');r9State[type].noted=true;itblAutoStatus('r9',type);r9Render(type);r9MarkBtn(type,'gen','Generated ✓');r9Flow[type].gen=true;const generatedDlBtn=r9$(type==='mno'?'r9MnoDownloadGeneratedBtn':'r9IptspDownloadGeneratedBtn');if(generatedDlBtn){generatedDlBtn.disabled=false;generatedDlBtn.textContent='↓ Download Original CSV';}const backupName=r9RenamedFileName(type);if(backupName){try{await saveToDriveBackup(backupName,r9State[type].file,'9xxx '+type.toUpperCase(),r9State[type].backupId);}catch(e){console.warn('Drive Backup save failed:',e);}}try{logActivity('9xxx '+type.toUpperCase()+' report generated');renderFlow()}catch(_){};const st=r9$(type==='mno'?'r9MnoUploadStatus':'r9IptspUploadStatus');if(st)st.textContent='Report generated ✓ · Original CSV remains unchanged'+(backupName?' · Original CSV saved to Drive Backup':'');await refreshDriveBackup()}

function r9AutoStatus(type){
 const d=r9State[type];if(!d)return;
 const el=r9$(type==='mno'?'r9MnoReportStatus':'r9IptspReportStatus');
 d.noted=false; /* note shows only after Generate */
 if(el&&!el.dataset.userEdited)el.value='Normal';
}
/* Note: runs on Generate. Only clients whose Grand Total is above the threshold; one line per error code */
function r9HighNote(type){
 const d=r9State[type];if(!d)return '';
 const lim=hlGet(),sum=o=>Object.values(o).reduce((a,n)=>a+n,0),L=[];
 Object.keys(d.map||{}).map(cl=>({cl,t:sum(d.map[cl])})).filter(x=>x.t>lim).sort((a,b)=>b.t-a.t).forEach(({cl})=>
  Object.entries(d.map[cl]).filter(([c])=>c!=='9000'&&c!=='null').sort((a,b)=>b[1]-a[1]).forEach(([c,n])=>L.push(cl+' receiving '+c+' errors ('+n.toLocaleString('en-US')+')')));
 return L.join('\n');
}
function r9Btn(sel){return document.querySelector('#page-r9 button[onclick="'+sel+'"]')}
function r9BtnSel(type,kind){return {gen:"r9Generate('"+type+"')",copy:"r9CopyImage('"+type+"')",csv:"r9DownloadCSV('"+type+"')",up:"r9Upload('"+type+"')"}[kind]}
function r9MarkBtn(type,kind,label){const b=r9Btn(r9BtnSel(type,kind));if(!b)return;if(!b.dataset.orig)b.dataset.orig=b.textContent;b.textContent=label;b.classList.add('done')}
function r9ResetBtns(type){['gen','copy','csv','up'].forEach(k=>{const b=r9Btn(r9BtnSel(type,k));if(!b)return;if(b.dataset.orig)b.textContent=b.dataset.orig;b.classList.remove('done')});const u=r9$(type==='mno'?'r9MnoUploadStatus':'r9IptspUploadStatus');if(u)u.textContent=''}
function r9ToggleSettings(){const p=r9$('r9Settings');if(p.style.display==='block'){p.style.display='none';return}askSettingsPassword(()=>{r9LoadCfgUI();p.style.display='block';})}
function r9CheckUrl(u){if(!u)return 'Paste the Web App URL first.';if(!/^https:\/\/script\.google\.com\/(a\/[^\/]+\/)?macros\/s\/[\w-]+\/exec$/.test(u))return 'URL must look like https://script.google.com/macros/s/XXXX/exec (ends with /exec, not /dev).';return ''}
function r9FolderUrl(){const v=((r9$('r9DriveFolderLink')&&r9$('r9DriveFolderLink').value)||driveLink()||'').trim();return /^https:\/\//i.test(v)?v:''}
function r9RenamedFileName(type){
 const d=r9State[type];
 // Prefer the earliest valid timestamp read from the uploaded CSV.
 // If the CSV has no parseable timestamp, still apply the required auto-name
 // using Bangladesh local date/hour rather than leaving the original filename.
 let dt=d&&Array.isArray(d.times)&&d.times.length?d.times[0]:null;
 if(!(dt instanceof Date)||isNaN(dt.getTime()))dt=new Date();
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23"}).formatToParts(dt);
 const get=k=>parts.find(x=>x.type===k)?.value||"00";
 return `X9_${type==="mno"?"M":"I"}_${get("year")}${get("month")}${get("day")}_${get("hour")}.csv`;
}
function r9UpdateAutoNames(){
 const el=r9$("r9AutoNames");if(!el)return;
 const lines=[];
 if(r9State.mno){const n=r9RenamedFileName("mno");if(n)lines.push("MNO: "+n);}
 if(r9State.iptsp){const n=r9RenamedFileName("iptsp");if(n)lines.push("IPTSP: "+n);}
 el.value=lines.join("\n");
}
function r9CsvCell(value){const v=String(value??'');return /[",\\r\\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}
function r9GeneratedReportCSV(type){
 const d=r9State[type];if(!d)return '';
 const cfg=r9GetCfg(),mp=r9ParseMap(cfg.mapping),rows=[];
 if(cfg.type==='summary'){
  rows.push(['Code','Message','Solution','Count','Percent']);
  d.order.slice().sort((a,b)=>d.counts[b]-d.counts[a]).forEach(c=>{const m=mp[c]||{};rows.push([c,m.msg||'Unknown',m.fix||'',d.counts[c],d.total?(d.counts[c]*100/d.total).toFixed(1)+'%':'0.0%']);});
  rows.push(['Grand Total','','',d.total,'']);
 }else{
  rows.push(['Client',...d.order,'Grand Total']);
  const sums={};d.order.forEach(c=>sums[c]=0);
  Object.keys(d.map).sort((a,b)=>a.localeCompare(b)).forEach(client=>{let total=0;const vals=d.order.map(c=>{const n=d.map[client][c]||0;sums[c]+=n;total+=n;return n;});rows.push([client,...vals,total]);});
  rows.push(['Grand Total',...d.order.map(c=>sums[c]),d.total]);
 }
 return rows.map(row=>row.map(r9CsvCell).join(',')).join('\\r\\n');
}
function r9SaveFile(type){
 const d=r9State[type];if(!d)return false;
 if(!r9Flow[type]||!r9Flow[type].gen){alert('Generate the '+type.toUpperCase()+' report before downloading its generated CSV.');return false;}
 const fname=r9RenamedFileName(type);
 if(!fname){alert('No valid date/time found in this CSV. Please check the timestamp column mapping.');return false;}
 const csv=r9GeneratedReportCSV(type);if(!csv){alert('Could not prepare the generated report CSV.');return false;}
 r9UpdateAutoNames();
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob(['\\ufeff',csv],{type:'text/csv;charset=utf-8'}));
 a.href=url;a.download=fname;document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},1200);
 r9Flow[type].csv=true;r9Flow[type].drive=true;
 try{logActivity('9xxx '+type.toUpperCase()+' generated report CSV downloaded: '+fname);renderFlow()}catch(_){}
 return fname;
}
function r9Upload(type){
 if(!r9State[type])return alert('Upload the '+type.toUpperCase()+' CSV first.');
 const url=r9FolderUrl(),st=r9$(type==='mno'?'r9MnoUploadStatus':'r9IptspUploadStatus');
 if(url)window.open(url,'_blank','noopener');
 const f=r9SaveFile(type);
 r9MarkBtn(type,'up','Done ✓');
 st.textContent=(url?'Drive folder opened. ':'⚠ Drive folder link is not set. ')+'Downloaded: '+f+' — drag it into the folder.';
}
function r9UploadBoth(){
 const st=r9$('r9BothStatus');
 const missing=['mno','iptsp'].filter(t=>!r9State[t]||!r9State[t].file).map(t=>t.toUpperCase());
 if(missing.length){alert('Please select both original CSV files first. Missing: '+missing.join(' and ')+'.');return;}
 const mnoName=r9RenamedFileName('mno'),iptspName=r9RenamedFileName('iptsp');
 if(!mnoName||!iptspName){alert('A valid date/time timestamp is missing from one of the CSV files.');return;}
 const downloadOriginal=(type,name)=>{
  const originalFile=r9State[type].file;
  // Use the original uploaded File object directly: preserve its bytes/content exactly.
  const url=URL.createObjectURL(originalFile);
  const a=document.createElement('a');
  a.href=url;a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(url);a.remove();},1500);
  if(r9Flow[type])r9Flow[type].csv=true;
  return name;
 };
 const first=downloadOriginal('mno',mnoName);
 setTimeout(()=>{
  const second=downloadOriginal('iptsp',iptspName);
  st.textContent='Original CSV files downloaded with renamed filenames only: '+first+' and '+second+'. File contents were not changed.';
  const ds=r9$('driveR9DownloadStatus');if(ds)ds.textContent='Original CSVs downloaded unchanged: '+first+' · '+second;
  try{renderFlow()}catch(_){}
 },350);
}

function confirmDriveToolLink(){
 const input=document.getElementById('driveToolLink');
 const status=document.getElementById('driveToolStatus');
 const folder=(input&&input.value||'').trim();
 const webInput=document.getElementById('driveWebAppUrl');
 const webUrl=(webInput&&webInput.value||'').trim();
 if(folder&&!/^https:\/\/(drive\.google\.com|docs\.google\.com)\//i.test(folder)){if(status)status.textContent='Please enter a valid Google Drive folder URL.';return;}
 if(webUrl&&!/^https:\/\/script\.google\.com\/(a\/[^\/]+\/)?macros\/s\/[\w-]+\/exec$/i.test(webUrl)){if(status)status.textContent='Web App URL must be a deployed Google Apps Script URL ending in /exec.';return;}
 const savedFolder=(localStorage.getItem('r9DriveFolderLink')||'').trim(),savedWeb=(localStorage.getItem('itblDriveWebAppUrl')||'').trim();
 if(folder===savedFolder&&webUrl===savedWeb){if(status)status.textContent='No link changes to confirm.';return;}
 askSettingsPassword(()=>{
   const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px';
   ov.innerHTML='<div style="background:#fff;border:2px solid #15803d;border-radius:12px;padding:18px;width:min(94vw,430px);color:#111"><b style="display:block;margin-bottom:10px">Confirm Link Changes</b><label style="display:block;font-size:12px;margin-bottom:5px">Enter settings password again to confirm</label><input id="driveLinkConfirmPassword" type="password" autocomplete="current-password" placeholder="Confirm settings password" style="width:100%;padding:10px;border:1px solid #aaa;border-radius:7px"><div id="driveLinkConfirmError" style="color:#dc2626;font-size:12px;min-height:18px;margin-top:6px"></div><div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px"><button class="btn secondary" id="driveLinkCancel">Cancel</button><button class="btn" id="driveLinkSave">Confirm &amp; Save</button></div></div>';
   document.body.appendChild(ov);
   const pw=document.getElementById('driveLinkConfirmPassword');pw.focus();
   document.getElementById('driveLinkCancel').onclick=()=>ov.remove();
   document.getElementById('driveLinkSave').onclick=()=>{
     if(pw.value!==getSettingsPassword()){document.getElementById('driveLinkConfirmError').textContent='Password does not match. Nothing was changed.';pw.focus();pw.select();return;}
     if(folder)lsSet('r9DriveFolderLink',folder);
     lsSet('itblDriveWebAppUrl',webUrl);
     const legacy=document.getElementById('r9DriveFolderLink');if(legacy&&folder)legacy.value=folder;
     ov.remove();
     if(status){status.textContent='Links confirmed and saved ✓ Folder and Web App URL are now available to the report tools.';setTimeout(()=>{status.textContent+=' · '+(_ccState==='on'?'🌐 synced to all devices ✓':_ccState==='pending'?'⏳ central sync pending':'ℹ saved on this browser only (central sync not connected)')},2200)}
     renderDrive();
   };
 });
}
async function testDriveWebApp(){
 const input=document.getElementById('driveWebAppUrl'),status=document.getElementById('driveToolStatus');
 const url=(input&&input.value||localStorage.getItem('itblDriveWebAppUrl')||'').trim();
 const say=t=>{if(status)status.textContent=t;else alert(t)};
 if(!url)return say('✕ Paste the ITBL Auto-Upload Web App URL first.');
 if(!/^https:\/\/script\.google\.com\/(a\/[^\/]+\/)?macros\/s\/[\w-]+\/exec$/i.test(url))return say('✕ Enter a deployed Google Apps Script URL ending in /exec.');
 say('⏳ Testing Web App…');
 try{
  const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
  const r=await fetch(url,{method:'GET',redirect:'follow',signal:c.signal});clearTimeout(t);
  const tx=(await r.text()).slice(0,140).replace(/\s+/g,' ');
  say((r.ok?'✓ Web App reachable (HTTP '+r.status+'). ':'✕ HTTP '+r.status+'. ')+tx);
 }catch(e){
  try{await fetch(url,{method:'GET',mode:'no-cors',redirect:'follow'});say('✓ Web App endpoint responded (the browser hides the reply details). If uploads fail, redeploy with access “Anyone”.')}
  catch(x){say('✕ Not reachable: '+e.message)}
 }
}
function testDriveFolder(){
 const input=document.getElementById('driveToolLink'),status=document.getElementById('driveToolStatus');
 const v=(input&&input.value||localStorage.getItem('r9DriveFolderLink')||'').trim();
 const say=t=>{if(status)status.textContent=t;else alert(t)};
 if(!v)return say('✕ Paste the Google Drive folder link first.');
 const m=v.match(/folders\/([\w-]{10,})/);
 if(!/^https:\/\/(drive|docs)\.google\.com\//i.test(v)||!m)return say('✕ The folder link must look like https://drive.google.com/drive/folders/<ID>');
 say('✓ Folder link format is valid (ID '+m[1].slice(0,6)+'…). Opening the folder in a new tab…');
 window.open(v,'_blank','noopener');
}
function r9OpenDrive(){const v=(r9$('r9DriveFolderLink').value||'').trim();if(!/^https:\/\//.test(v))return alert('Age Google Drive Folder Link paste korun.');window.open(v,'_blank','noopener')}

function r9ExtractFolderId(value){if(!value)return '';const m=value.match(/folders\/([a-zA-Z0-9_-]+)/);return m?m[1]:value;}
window.addEventListener('load',()=>{
  try{
    const resetPage=sessionStorage.getItem('itblResetPageAfterReload');
    if(resetPage){sessionStorage.removeItem('itblResetPageAfterReload');if(resetPage==='dlr'||resetPage==='http')switchReportTab(resetPage);else if(resetPage!=='dashboard')showPage(resetPage);}
  }catch(e){}
});
window.addEventListener('load',()=>{const dfl=document.getElementById('driveToolLink');if(dfl)dfl.value=localStorage.getItem('r9DriveFolderLink')||'';const dwa=document.getElementById('driveWebAppUrl');if(dwa)dwa.value=localStorage.getItem('itblDriveWebAppUrl')||'';r9InitReporter();r9UpdateAutoNames();refreshDriveBackup();try{const st=JSON.parse(localStorage.getItem('r9Statuses')||'{}');if(st.mno)r9$('r9MnoReportStatus').value=st.mno;if(st.iptsp)r9$('r9IptspReportStatus').value=st.iptsp;}catch(e){}['r9MnoReportStatus','r9IptspReportStatus'].forEach(id=>r9$(id).addEventListener('input',e=>{e.target.dataset.userEdited='1';r9SaveStatuses()}));if(r9$('r9DriveEndpoint'))r9$('r9DriveEndpoint').value=localStorage.getItem('r9DriveEndpointV2')||'https://script.google.com/macros/s/AKfycbwn93FcTEWX6IqCx6Dskk7xzMVR8MPuPRIukCp_DwN3ZIRI2gC4CTLSbtoa5cwJdqQD/exec';if(r9$('r9DriveFolderLink'))r9$('r9DriveFolderLink').value=localStorage.getItem('r9DriveFolderLink')||'';if(document.getElementById('driveToolLink'))document.getElementById('driveToolLink').value=localStorage.getItem('r9DriveFolderLink')||'';if(r9$('r9DriveFolderLink'))r9$('r9DriveFolderLink').addEventListener('change',()=>localStorage.setItem('r9DriveFolderLink',r9$('r9DriveFolderLink').value.trim()));});

window.addEventListener('load',()=>{try{r9LoadCfgUI()}catch(e){}
 const _df=r9$('r9DriveFolderLink');if(_df){_df.disabled=false;_df.readOnly=true;_df.type='url';_df.placeholder='Paste Google Drive folder link here';const lbl=_df.closest('.field');if(lbl){lbl.style.display='block';const l=lbl.querySelector('label');if(l)l.textContent='Google Drive Folder Link';const n=lbl.querySelector('p');if(n)n.innerHTML='Use <b>Open Folder</b> to open this Drive folder. To change the link, use the <b>Drive Tool</b> in the sidebar (password required).<span class="actions" style="display:flex;margin-top:6px"><button class="btn small" onclick="openDrive()">Open Folder</button></span>'}}
 });

/* 1xxx MNO + IPTSP report generator: filter 1001-1999 errors and use DLR mapping. */
const r1State={mno:null,iptsp:null};
let r1Cfg=null;
function r1$(id){return document.getElementById(id)}
function r1DefaultCfg(){return {type:"matrix",showDesc:"yes",highLimit:1000,cClient:"clientId",cCode:"ansResponseCode",cTime:"@timestamp",cGateway:"applicableSmsGateway",mapping:Object.entries(dlrMap||DLR_ERROR_DESCRIPTIONS).map(([k,v])=>k+"="+v).join("\n")}}
function r1GetCfg(){let saved={};try{saved=JSON.parse(localStorage.getItem("r1MnoCfg")||"{}")}catch(e){}const cfg=Object.assign(r1DefaultCfg(),saved);cfg.highLimit=hlGet();return cfg}
function r1ParseMap(t){const o={};String(t||"").split(/\r?\n/).forEach(line=>{const m=line.match(/^\s*(\d{3,5})\s*[=:\-]\s*(.+?)\s*$/);if(m)o[m[1]]=m[2]});return o}
function r1LoadCfgUI(){hlRefresh();r1Cfg=r1GetCfg();const ids={type:"r1ReportType",showDesc:"r1ShowDesc",cClient:"r1ColClient",cCode:"r1ColCode",cTime:"r1ColTime",cGateway:"r1ColGateway",mapping:"r1Mapping"};Object.keys(ids).forEach(k=>{const el=r1$(ids[k]);if(el)el.value=r1Cfg[k]??""})}
function r1SaveCfg(){hlSave('r1HighLimit');r1Cfg={type:r1$("r1ReportType").value,showDesc:r1$("r1ShowDesc").value,cClient:r1$("r1ColClient").value.trim(),cCode:r1$("r1ColCode").value.trim(),cTime:r1$("r1ColTime").value.trim(),cGateway:r1$("r1ColGateway").value.trim(),highLimit:Math.max(1,Number(r1$("r1HighLimit").value)||1000),mapping:r1$("r1Mapping").value};try{localStorage.setItem("r1MnoCfg",JSON.stringify(r1Cfg))}catch(e){}r1$("r1CfgStatus").textContent="Settings saved ✓";["mno","iptsp"].forEach(t=>{if(r1State[t])r1Render(t,false)})}
function r1ResetMap(){r1$("r1Mapping").value=Object.entries(dlrMap||DLR_ERROR_DESCRIPTIONS).map(([k,v])=>k+"="+v).join("\n");r1SaveCfg();r1$("r1CfgStatus").textContent="Mapping reset from DLR Report ✓"}
function r1ToggleSettings(){const p=r1$("r1Settings");if(p.style.display==="block"){p.style.display="none";return}askSettingsPassword(()=>{r1LoadCfgUI();p.style.display="block";})}
function r1ReporterNames(){const settings=getSettings();return {names:settings.reporterNames&&settings.reporterNames.some(Boolean)?settings.reporterNames:["Ferdous","Shuvo","Borhan","Mamun","Imtiaj","Nazmul","Mosahid","Apu","Rahim","", ""],selected:settings.selectedReporter??-1}}
function r1InitReporter(){const {names,selected}=r1ReporterNames(),grid=r1$("r1ReporterGrid");if(!grid)return;grid.innerHTML="";for(let i=0;i<11;i++){const item=document.createElement("div");item.className="reporter-item";item.innerHTML=`<input type="checkbox" name="r1ReporterSelect" value="${i}" aria-label="Select reporter"><input type="text" class="reporter-name-input" placeholder="Person ${i+1}" aria-label="Person ${i+1} name">`;const cb=item.querySelector('input[type="checkbox"]'),inp=item.querySelector('input[type="text"]');inp.value=names[i]||"";cb.checked=selected===i;cb.addEventListener("change",()=>{if(cb.checked)grid.querySelectorAll('input[type="checkbox"]').forEach(x=>{if(x!==cb)x.checked=false});r1SaveReporter()});inp.addEventListener("input",r1SaveReporter);grid.appendChild(item)}r1UpdateReporterDisplay()}
function r1GetReporter(){const cb=r1$("r1ReporterGrid")?.querySelector('input[name="r1ReporterSelect"]:checked');if(!cb)return "Not specified";return cb.closest(".reporter-item").querySelector('input[type="text"]').value.trim()||"Name not entered"}
function r1SaveReporter(){const grid=r1$("r1ReporterGrid");if(!grid)return;const names=[...grid.querySelectorAll(".reporter-name-input")].map(x=>x.value),cb=grid.querySelector('input[name="r1ReporterSelect"]:checked'),selected=cb?Number(cb.value):-1,settings=getSettings();settings.reporterNames=names;settings.selectedReporter=selected;lsSet("opshubDLRSettings_v2",JSON.stringify(settings));r1UpdateReporterDisplay();const g9=r9$("r9ReporterGrid");if(g9){[...g9.querySelectorAll(".reporter-name-input")].forEach((x,i)=>x.value=names[i]||"");[...g9.querySelectorAll('input[name="r9ReporterSelect"]')].forEach(x=>x.checked=Number(x.value)===selected)}["mno","iptsp"].forEach(t=>{if(r1State[t])r1Render(t,false)})}
function r1NoteRaw(d){const mapping=r1ParseMap(r1GetCfg().mapping),lim=hlGet(),byCl={},L=[];d.selected.forEach(x=>{const c=x.client||"null",o=byCl[c]=byCl[c]||{t:0,codes:{}};o.t++;if(x.code!=="null")o.codes[x.code]=(o.codes[x.code]||0)+1});Object.entries(byCl).filter(([,o])=>o.t>lim).sort((a,b)=>b[1].t-a[1].t).forEach(([cl,o])=>Object.entries(o.codes).sort((a,b)=>b[1]-a[1]).forEach(([c,n])=>L.push(cl+"- "+c+" "+(mapping[c]||"Unknown Error Code")+"= "+n.toLocaleString("en-US"))));return L}
function r1UpdateReporterDisplay(){const el=r1$("r1ReporterDisplay");if(el)el.textContent="Report Prepared By: "+r1GetReporter()}
function r1SaveStatuses(){try{localStorage.setItem("r1Statuses",JSON.stringify({mno:r1$("r1MnoReportStatus").value,iptsp:r1$("r1IptspReportStatus").value}))}catch(e){}["mno","iptsp"].forEach(t=>{if(r1State[t])r1Render(t,false)})}
function r1Name(type){const d=r1State[type],dt=d&&d.times.length?d.times[0]:new Date();const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23"}).formatToParts(dt);const v=Object.fromEntries(parts.map(x=>[x.type,x.value]));return `X1_${type==="mno"?"M":"I"}_${v.year}${v.month}${v.day}_${v.hour}.csv`}
function r1UpdateAutoNames(){const el=r1$("r1AutoNames");if(!el)return;const lines=[];if(r1State.mno)lines.push(r1Name("mno"));if(r1State.iptsp)lines.push(r1Name("iptsp"));el.value=lines.join("\n");const link=r1$("r1DriveFolderLink");if(link)link.value=localStorage.getItem("r9DriveFolderLink")||""}
function r1Load(type){const file=r1$(type==="mno"?"r1MnoFile":"r1IptspFile").files[0];if(!file)return;const status=r1$(type==="mno"?"r1MnoStatus":"r1IptspStatus"),out=r1$(type==="mno"?"r1MnoUploadStatus":"r1IptspUploadStatus");status.textContent="Reading CSV…";const reader=new FileReader();reader.onerror=()=>status.textContent="Could not read file.";reader.onload=()=>{try{const rows=r9ParseCSV(reader.result);if(rows.length<2)throw Error("CSV has no data rows.");const headers=rows.shift().map(x=>String(x).trim().replace(/^\uFEFF/,"").toLowerCase()),cfg=r1GetCfg(),idx=n=>headers.findIndex(x=>x===String(n||"").trim().toLowerCase()),ci=idx(cfg.cClient),ri=idx(cfg.cCode),ti=idx(cfg.cTime),gi=idx(cfg.cGateway);if(ri<0)throw Error("Response code column '"+cfg.cCode+"' was not found.");if(ci<0)throw Error("Client column '"+cfg.cClient+"' was not found.");const mapping=r1ParseMap(cfg.mapping),selected=[],times=[];rows.forEach(row=>{const dt=ti>=0?r9Date(row[ti]):null;if(dt)times.push(dt);const raw=String(row[ri]??"").trim().replace(/\.0$/,""),code=raw.replace(/^0+(?=\d)/,"");if(code.toLowerCase()===String(cfg.cCode||"").trim().toLowerCase())return;if(code==="1000")return;const code2=code||"null";selected.push({client:String(row[ci]||"").trim()||"null",gateway:gi>=0?(String(row[gi]||"").trim()||"null"):"null",code:code2,message:mapping[code2]||"Unknown Error Code"})});if(!selected.length)throw Error("No error rows found in this CSV (code 1000 Success is excluded).");times.sort((a,b)=>a-b);const counts={},matrix={},groups={};selected.forEach(x=>{counts[x.code]=(counts[x.code]||0)+1;const key=x.client+"|||"+x.gateway;groups[key]=groups[key]||{client:x.client,gateway:x.gateway};matrix[key]=matrix[key]||{};matrix[key][x.code]=(matrix[key][x.code]||0)+1});const codes=Object.keys(counts).sort((a,b)=>a==="null"?1:b==="null"?-1:Number(a)-Number(b));r1State[type]={file,originalFile:file,raw:String(reader.result),total:selected.length,times,counts,matrix,groups,codes,mapping,selected,sourceRows:rows.length,backupId:"1xxx "+type.toUpperCase()+"::"+Date.now()+"::"+Math.random().toString(36).slice(2)};saveToDriveBackup(r1Name(type),file,"1xxx "+type.toUpperCase(),r1State[type].backupId).then(()=>refreshDriveBackup()).catch(e=>console.warn("Original 1xxx CSV backup failed:",e));const dl=r1$(type==="mno"?"r1MnoDownloadBtn":"r1IptspDownloadBtn");dl.disabled=false;dl.textContent="↓ Download Original CSV";status.textContent=`✓ Uploaded: ${file.name} · ${selected.length.toLocaleString()} matching 1xxx error rows`;status.className="file-status ok";out.textContent="CSV uploaded. Click Generate to create the report.";r1Flow[type]={up:true,gen:false,copied:false,csv:false,drive:false,name:file.name};try{renderFlow()}catch(e){}r1UpdateAutoNames();r1Render(type,false);try{logActivity("1xxx "+type.toUpperCase()+" CSV uploaded: "+file.name)}catch(e){}}catch(e){r1State[type]=null;status.textContent="Upload error";alert("1xxx "+type.toUpperCase()+" CSV error: "+e.message);r1UpdateAutoNames()}};reader.readAsText(file)}
function r1Render(type,generated=true){
  const d=r1State[type];if(!d)return;
  const cfg=r1GetCfg(),mapping=r1ParseMap(cfg.mapping),label=type.toUpperCase(),status=r9Esc(r1$(type==="mno"?"r1MnoReportStatus":"r1IptspReportStatus").value||"Normal"),rep=r1GetReporter();
  let period="Time range unavailable";
  if(d.times.length){const a=new Date(d.times[0]),b=new Date(d.times[d.times.length-1]);a.setSeconds(0,0);b.setSeconds(0,0);period=r9FormatDate(a)+" - "+r9FormatDate(b)}
  let h='<div class="report r1-report x1" style="width:100%;overflow:auto"><div class="dy-head"><img class="dy-logo" src="'+LOGO_SRC+'" alt="Infozillion Teletech BD logo"><div><strong>INFOZILLION TELETECH BD LTD.</strong><span>SERVICE ASSURANCE DEPARTMENT</span></div></div><h2>1xxx Error Report — '+label+'</h2><div class="x1-period">'+r9Esc(period)+'</div>';
  const nm=v=>v===""||v==null?"null":v;
  if(cfg.type==="summary"){
    h+='<div class="dy-scroll"><table class="x1-table"><thead><tr><th>Response Code</th><th>Description</th><th>Count</th></tr></thead><tbody>';
    d.codes.forEach(c=>h+='<tr><th>'+r9Esc(c)+'</th><td>'+r9Esc(mapping[c]||"Unknown Error Code")+'</td><td class="n">'+d.counts[c]+'</td></tr>');
    h+='<tr class="tot"><th colspan="2">Grand Total</th><td class="n">'+d.total+'</td></tr></tbody></table></div>';
  }else{
    const cnt={},gwSet={},gwCodes={},clients={};
    d.selected.forEach(x=>{const g=nm(x.gateway),c=nm(x.client),k=x.code;gwSet[g]=1;(gwCodes[g]=gwCodes[g]||{})[k]=1;clients[c]=1;((cnt[c]=cnt[c]||{})[g]=cnt[c][g]||{})[k]=(cnt[c][g][k]||0)+1});
    const gws=Object.keys(gwSet).sort((a,b)=>a.toLowerCase().localeCompare(b.toLowerCase())),cl=Object.keys(clients).sort(),
      codesOf=g=>Object.keys(gwCodes[g]).sort((a,b)=>a==="null"?1:b==="null"?-1:Number(a)-Number(b)),desc=cfg.showDesc==="yes";
    h+='<div class="dy-scroll"><table class="x1-table"><thead><tr><th class="corner x1-c x1-top">Count of ansResponseCode</th>'+gws.map(g=>'<th colspan="'+(codesOf(g).length+1)+'">'+r9Esc(g)+'</th>').join("")+'<th class="x1-gt x1-top">Grand Total</th></tr><tr>'
      +'<th class="corner x1-c x1-bot">Row Labels</th>'+gws.map(g=>codesOf(g).map(c=>'<th class="sub">'+r9Esc(c)+(desc&&mapping[c]?'<small>'+r9Esc(mapping[c])+'</small>':'')+'</th>').join("")+'<th class="sub">'+r9Esc(g)+' Total</th>').join("")+'<th class="x1-gt x1-bot"></th></tr></thead><tbody>';
    const colSum={},gwSum={};let grand=0;
    cl.forEach(c=>{let rt=0;h+='<tr><th>'+r9Esc(c)+'</th>';
      gws.forEach(g=>{let gt=0;codesOf(g).forEach(k=>{const n=(cnt[c][g]||{})[k]||0;gt+=n;colSum[g+"|"+k]=(colSum[g+"|"+k]||0)+n;h+='<td class="n">'+(n||"")+'</td>'});gwSum[g]=(gwSum[g]||0)+gt;rt+=gt;h+='<td class="n gt">'+(gt||"")+'</td>'});
      grand+=rt;h+='<td class="n gt">'+rt+'</td></tr>'});
    h+='<tr class="tot"><th>Grand Total</th>'+gws.map(g=>codesOf(g).map(k=>'<td class="n">'+(colSum[g+"|"+k]||0)+'</td>').join("")+'<td class="n">'+(gwSum[g]||0)+'</td>').join("")+'<td class="n">'+grand+'</td></tr></tbody></table></div>';
  }
  const byCl={};d.selected.forEach(x=>{const o=byCl[nm(x.client)]=byCl[nm(x.client)]||{t:0,codes:{}};o.t++;if(x.code!=="null")o.codes[x.code]=(o.codes[x.code]||0)+1});
  const lim=hlGet(),noteLines=[];
  Object.entries(byCl).filter(([,o])=>o.t>lim).sort((a,b)=>b[1].t-a[1].t).forEach(([cl,o])=>Object.entries(o.codes).sort((a,b)=>b[1]-a[1]).forEach(([c,n])=>noteLines.push(r9Esc(cl+"- "+c+" "+(mapping[c]||"Unknown Error Code")+"= "+n.toLocaleString("en-US")))));
  const anom=d.noted&&noteLines.length;
  h+='<div class="x1-foot"><b>Reporter:</b> '+r9Esc(rep==="Not specified"?"":rep)+'<br><b>Status :</b> <span class="x1-status'+(anom?' x1-anom':'')+'">'+(anom?noteLines.join("<br>"):status)+'</span></div></div>';
  r1$(type==="mno"?"r1MnoPreview":"r1IptspPreview").innerHTML=h;
  if(generated)r1$(type==="mno"?"r1MnoUploadStatus":"r1IptspUploadStatus").textContent="Report generated ✓";
}
async function r1Generate(type){const d=r1State[type];if(!d)return alert("Upload the "+type.toUpperCase()+" CSV first.");d.noted=true;itblAutoStatus("r1",type);["image","text"].forEach(k=>{const id="r1"+(type==="mno"?"Mno":"Iptsp")+(k==="image"?"CopyImageBtn":"CopyTextBtn"),b=r1$(id);if(b&&b.dataset.originalLabel){b.textContent=b.dataset.originalLabel;b.classList.remove("done")}});r1Render(type,true);const name=r1Name(type),st=r1$(type==="mno"?"r1MnoUploadStatus":"r1IptspUploadStatus");try{await saveToDriveBackup(name,d.file,"1xxx "+type.toUpperCase(),d.backupId);st.textContent="Report generated ✓ · Original CSV saved unchanged (uploaded file bytes) to Drive Tool as "+name;await refreshDriveBackup()}catch(e){st.textContent="Report generated ✓ · Drive backup failed: "+e.message}try{logActivity("1xxx "+type.toUpperCase()+" report generated")}catch(e){}}
function r1DownloadCSV(type){const d=r1State[type];if(!d)return alert("Upload the "+type.toUpperCase()+" CSV first.");const name=r1Name(type),url=URL.createObjectURL(d.file),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},1200);const b=r1$(type==="mno"?"r1MnoDownloadBtn":"r1IptspDownloadBtn");b.textContent="✓ Original CSV Downloaded";b.classList.add("done")}
function r1SetCopied(type,kind,label){const id="r1"+(type==="mno"?"Mno":"Iptsp")+(kind==="image"?"CopyImageBtn":"CopyTextBtn"),b=r1$(id);if(!b)return;if(!b.dataset.originalLabel)b.dataset.originalLabel=b.textContent;b.textContent=label;b.classList.add("done");}
function r1CopyText(type){const d=r1State[type];if(!d)return alert("Upload the "+type.toUpperCase()+" CSV first.");if(!d.times.length)return alert("No valid timestamp found in the CSV.");const prefix=type.toUpperCase(),fmt=dt=>{const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],p=n=>String(n).padStart(2,"0");return months[dt.getMonth()]+" "+p(dt.getDate())+", "+dt.getFullYear()+" @ "+p(dt.getHours())+":"+p(dt.getMinutes())+":"+p(dt.getSeconds())+"."+String(dt.getMilliseconds()).padStart(3,"0")},reporter=r1GetReporter()==="Not specified"?"":r1GetReporter(),status=(r1$(type==="mno"?"r1MnoReportStatus":"r1IptspReportStatus").value||"Normal").trim(),content=prefix+",\n"+fmt(d.times[0])+" - "+fmt(d.times[d.times.length-1])+"\n\nReport Prepared By: "+reporter+"\nStatus  : "+((d.noted&&r1NoteRaw(d).join("\n"))||status);copyTextSmart(content).then(ok=>{const st=r1$(type==="mno"?"r1MnoUploadStatus":"r1IptspUploadStatus");if(ok){r1SetCopied(type,"text","✅ Copied!");st.textContent="✓ "+prefix+" text copied.";}else st.textContent="Could not copy text.";});}
/* ===== Shared report-image helpers: tight crop (no blank sides), sane size, focus-safe clipboard ===== */
function itblReportWidth(el){
  try{const t=el.querySelector("table"),cs=getComputedStyle(el),pad=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0);
    return Math.max(el.classList.contains("report")?760:640,Math.ceil((t?t.offsetWidth:0)+pad+2))}catch(e){return Math.max(760,el.scrollWidth||760)}
}
async function itblCaptureReport(el,preview){
  const W=itblReportWidth(el),H=Math.max(el.offsetHeight,1)+40,
    scale=Math.max(1.25,Math.min(2,4000/W,Math.sqrt(16e6/(W*H))));
  const canvas=await html2canvas(el,{backgroundColor:"#ffffff",scale:scale,useCORS:true,width:W,windowWidth:Math.max(document.documentElement.clientWidth,W),scrollX:0,scrollY:0,logging:false,
    /* clone only this report, not the whole tool */
    ignoreElements:function(n){return n!==document.head&&!document.head.contains(n)&&!n.contains(el)&&!el.contains(n)},
    onclone:function(doc){
      const c=doc.querySelector("#"+preview.id+" "+ITBL_REPORT);if(!c)return;
      c.style.cssText+=";display:block;width:"+W+"px;min-width:"+W+"px;max-width:none;margin:0;box-sizing:border-box;overflow:visible;transform:none;zoom:1";
      c.querySelectorAll(".dy-scroll").forEach(function(x){x.style.overflow="visible";x.style.maxWidth="none"});
    }});
  return canvas;
}
function itblWaitFocus(ms){
  return new Promise(function(res){
    if(document.hasFocus())return res(true);
    let t;const done=function(v){clearTimeout(t);window.removeEventListener("focus",f);document.removeEventListener("pointerdown",f,true);res(v)};
    const f=function(){setTimeout(function(){done(document.hasFocus())},60)};
    window.addEventListener("focus",f);document.addEventListener("pointerdown",f,true);
    t=setTimeout(function(){done(document.hasFocus())},ms);
  });
}
async function itblClipWrite(blob){
  if(!window.isSecureContext||!navigator.clipboard||!window.ClipboardItem||!navigator.clipboard.write)throw Error("Image clipboard needs HTTPS or localhost in Chrome / Edge.");
  let last;
  for(let i=0;i<3;i++){
    try{window.focus()}catch(e){}
    if(!document.hasFocus())await itblWaitFocus(i?4000:1500);
    try{await navigator.clipboard.write([new ClipboardItem({"image/png":blob})]);return true}
    catch(e){last=e;if(!/focus/i.test((e&&e.message)||""))break;await new Promise(function(r){setTimeout(r,250)})}
  }
  throw last;
}
function itblImgFallback(canvas,title,why,onOk){
  const old=document.getElementById("itblImgFb");if(old)old.remove();
  const ov=document.createElement("div");ov.id="itblImgFb";ov.className="imgfb";
  const url=canvas.toDataURL("image/png"),focusIssue=/focus/i.test(why||"");
  ov.innerHTML='<div><b>'+escapeHTML(title)+' image is ready</b><div style="font-size:12px;color:#b45309;margin-top:4px">'+escapeHTML(focusIssue?"The browser window was not focused, so it blocked the automatic copy. Click Copy Image below.":(why||""))+'</div><img src="'+url+'" alt="report"><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" id="itblFbCopy">Copy Image</button><a class="btn small secondary" style="text-decoration:none" download="'+escapeHTML(title.replace(/\s+/g,"-"))+'.png" href="'+url+'">Download PNG</a><button class="btn small secondary" id="itblFbClose">Close</button></div><div id="itblFbMsg" style="font-size:12px;margin-top:6px;min-height:16px">You can also right-click the image and choose Copy image.</div></div>';
  document.body.appendChild(ov);
  document.getElementById("itblFbClose").onclick=function(){ov.remove()};
  document.getElementById("itblFbCopy").onclick=async function(){
    const m=document.getElementById("itblFbMsg");
    try{const blob=await new Promise(function(res,rej){canvas.toBlob(function(b){b?res(b):rej(Error("Could not create image."))},"image/png")});await itblClipWrite(blob);ov.remove();if(onOk)onOk()}
    catch(e){m.style.color="#dc2626";m.textContent="Still blocked. Right-click the image and choose Copy image, or use Download PNG."}
  };
}
const ITBL_REPORT=".report,.dy-report,.mp-report";
/* The picture is drawn by the browser itself from the preview's final styles, so it matches the preview.
   No external library and no cache: every click captures what is on screen now. */
const SHOT_PROPS=("display position top left right bottom float clear box-sizing width height min-width min-height max-width max-height "+
"margin-top margin-right margin-bottom margin-left padding-top padding-right padding-bottom padding-left "+
"border-top-width border-right-width border-bottom-width border-left-width border-top-style border-right-style border-bottom-style border-left-style "+
"border-top-color border-right-color border-bottom-color border-left-color border-top-left-radius border-top-right-radius border-bottom-left-radius border-bottom-right-radius border-collapse border-spacing "+
"table-layout caption-side empty-cells vertical-align background-color background-image background-size background-position background-repeat box-shadow opacity filter "+
"color font-family font-size font-weight font-style font-variant-numeric line-height letter-spacing word-spacing text-align text-transform text-decoration-line text-indent text-shadow white-space word-break overflow-wrap "+
"flex-direction flex-wrap flex-grow flex-shrink flex-basis justify-content align-items align-self align-content row-gap column-gap order grid-template-columns grid-template-rows grid-column-start grid-column-end "+
"list-style-type object-fit object-position transform transform-origin z-index visibility").split(" ");
function itblShot(el){
  /* widen for the moment of reading, so nothing that scrolls sideways gets cut off */
  const touched=[el,...el.querySelectorAll("*")].filter(n=>n===el||n.scrollWidth>n.clientWidth+1), old=touched.map(n=>n.getAttribute("style"));
  const table=el.querySelector("table"),cs=getComputedStyle(el);
  const W=Math.ceil(Math.max(el.offsetWidth,el.scrollWidth,table?table.scrollWidth+parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight)+2:0));
  if(!W)throw Error("Open the report page so the preview is visible, then copy.");
  let clone,H;
  try{
    touched.forEach(n=>{n.style.overflow="visible";n.style.maxWidth="none";n.style.maxHeight="none"});
    el.style.width=W+"px";
    H=Math.ceil(el.offsetHeight);
    clone=el.cloneNode(true);
    const src=[el,...el.querySelectorAll("*")],dst=[clone,...clone.querySelectorAll("*")];
    src.forEach((n,i)=>{const c=getComputedStyle(n);dst[i].setAttribute("style",SHOT_PROPS.map(p=>p+":"+c.getPropertyValue(p)).join(";"));dst[i].removeAttribute("class");dst[i].removeAttribute("id")});
  }finally{
    touched.forEach((n,i)=>old[i]===null?n.removeAttribute("style"):n.setAttribute("style",old[i]));
  }
  clone.style.margin="0";
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'"><foreignObject width="100%" height="100%">'+new XMLSerializer().serializeToString(clone)+'</foreignObject></svg>';
  const scale=Math.min(2,16000/W,16000/H,Math.sqrt(32e6/(W*H)));
  return (async()=>{
    const img=new Image();
    img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
    await img.decode();
    const canvas=document.createElement("canvas");canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);
    const g=canvas.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,canvas.width,canvas.height);g.drawImage(img,0,0,canvas.width,canvas.height);
    const blob=await new Promise((res,rej)=>canvas.toBlob(b=>b?res(b):rej(Error("Could not create image.")),"image/png"));
    return {canvas,blob};
  })();
}
/* Must stay synchronous up to clipboard.write: the browser only allows it directly from the click. */
function itblCopyReport(label,preview,st,onOk){
  const el=preview&&preview.querySelector(ITBL_REPORT);
  if(!el){alert("Generate the "+label+" report first.");return Promise.resolve()}
  const btn=window.event&&window.event.target&&window.event.target.closest&&window.event.target.closest("button");
  const done=()=>{onOk();
    /* second copy of the same report: double tick */
    el._copies=(el._copies||0)+1;if(btn&&el._copies>1)btn.textContent="✔✔ Copied!"};
  const fail=e=>{const m="Image copy failed: "+((e&&e.message)||e);if(st)st.textContent=m;alert(m)};
  let job;
  try{job=itblShot(el)}catch(e){fail(e);return Promise.resolve()}
  job.catch(()=>{});
  if(st)st.textContent="Copying…";
  let write;
  try{
    if(!window.isSecureContext)throw Error("Image clipboard needs HTTPS or localhost in Chrome / Edge.");
    write=navigator.clipboard.write([new ClipboardItem({"image/png":job.then(r=>r.blob)})]);
  }catch(e){write=Promise.reject(e)}
  return write.then(done).catch(async()=>{
    let r;
    try{r=await job}catch(x){return fail(x)}
    try{await itblClipWrite(r.blob);done()}
    catch(x){if(st)st.textContent="Browser blocked auto-copy. Use the Copy Image button in the window.";itblImgFallback(r.canvas,label,(x&&x.message)||"",done)}
  });
}
async function r1CopyImage(type){
  const preview=r1$(type==="mno"?"r1MnoPreview":"r1IptspPreview"),st=r1$(type==="mno"?"r1MnoUploadStatus":"r1IptspUploadStatus");
  await itblCopyReport("1xxx "+type.toUpperCase(),preview,st,function(){r1SetCopied(type,"image","✅ Copied!");st.textContent="✓ "+type.toUpperCase()+" image copied (tight crop, no blank sides). Press Ctrl+V now."});
}
function r1ImgScale(el){try{const t=el.querySelector("table"),W=Math.max(el.scrollWidth,(t?t.offsetWidth:0)+60,1),H=Math.max(el.offsetHeight,1)+40;return Math.max(1.5,Math.min(4,12000/W,Math.sqrt(80e6/(W*H))))}catch(e){return 3}}
function r1FolderUrl(){const v=(localStorage.getItem("r9DriveFolderLink")||"").trim();return /^https:\/\//i.test(v)?v:""}
function r1OpenFolder(){const url=r1FolderUrl();if(!url)return alert("Set the Google Drive folder link from the Drive Tool first.");window.open(url,"_blank","noopener")}
function r1UploadBoth(){const missing=["mno","iptsp"].filter(t=>!r1State[t]||!r1State[t].file);if(missing.length)return alert("Please upload both 1xxx MNO and IPTSP CSV files first. Missing: "+missing.map(x=>x.toUpperCase()).join(" and ")+".");const folder=r1FolderUrl();if(folder)window.open(folder,"_blank","noopener");const download=(type)=>{const d=r1State[type],name=r1Name(type),url=URL.createObjectURL(d.file),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},1500);return name};const first=download("mno");setTimeout(()=>{const second=download("iptsp");r1$("r1BothStatus").textContent=(folder?"Google Drive folder opened. ":"⚠ Set the Drive folder link in Drive Tool. ")+"Downloaded: "+first+" and "+second+". Drop both files into the opened folder."},350)}
function r1InitPage(){r1LoadCfgUI();r1InitReporter();try{const st=JSON.parse(localStorage.getItem("r1Statuses")||"{}");if(st.mno&&st.mno!=="High Alert")r1$("r1MnoReportStatus").value=st.mno;if(st.iptsp&&st.iptsp!=="High Alert")r1$("r1IptspReportStatus").value=st.iptsp}catch(e){}r1UpdateAutoNames()}
window.addEventListener("load",()=>{try{r1InitPage()}catch(e){}});



/* Password-gated visibility of the Google Drive Destination card */
function unlockDriveDest(){
  askSettingsPassword(function(){
    var c=document.getElementById('driveDestCard'),b=document.getElementById('driveLockBar');
    if(c)c.style.display='';if(b)b.style.display='none';
    var sc=document.getElementById('driveScriptCard');if(sc)sc.style.display='';
    var sct=document.getElementById('driveScriptCode');if(sct&&typeof DRIVE_APPS_SCRIPT!=='undefined')sct.value=DRIVE_APPS_SCRIPT;
    var dfl=document.getElementById('driveToolLink');if(dfl)dfl.value=localStorage.getItem('r9DriveFolderLink')||'';
    var dwa=document.getElementById('driveWebAppUrl');if(dwa)dwa.value=localStorage.getItem('itblDriveWebAppUrl')||'';
  });
}
function lockDriveDest(){
  var c=document.getElementById('driveDestCard'),b=document.getElementById('driveLockBar');
  if(c)c.style.display='none';if(b)b.style.display='';
  var sc=document.getElementById('driveScriptCard');if(sc)sc.style.display='none';
  var sct=document.getElementById('driveScriptCode');if(sct)sct.value='';
  var dfl=document.getElementById('driveToolLink');if(dfl)dfl.value='';
  var dwa=document.getElementById('driveWebAppUrl');if(dwa)dwa.value='';
}
(function(){
  var _sp=window.showPage;
  if(typeof _sp==='function')window.showPage=function(k){try{if(k!=='drive')lockDriveDest();}catch(e){}return _sp.apply(this,arguments);};
})();
window.addEventListener('load',function(){setTimeout(lockDriveDest,0);});
/* Password-gated Live Drive Activity card (same settings password) */
function unlockDriveLive(){
  askSettingsPassword(function(){
    var c=document.getElementById('driveLiveCard'),b=document.getElementById('driveLiveLockBar');
    if(c)c.style.display='';if(b)b.style.display='none';
    try{dlogInitUrl();dlogRender();dlogRefresh()}catch(e){}
  });
}
function lockDriveLive(){
  var c=document.getElementById('driveLiveCard'),b=document.getElementById('driveLiveLockBar');
  if(c)c.style.display='none';if(b)b.style.display='';
}
(function(){
  var _sp2=window.showPage;
  if(typeof _sp2==='function')window.showPage=function(k){try{if(k!=='drive')lockDriveLive();}catch(e){}return _sp2.apply(this,arguments);};
})();
window.addEventListener('load',function(){setTimeout(lockDriveLive,0);});

/* ============================================================
 * ADDED: 1xxx dashboard flow, Drive single-file upload, Maintenance notice, Tracking
 * ============================================================ */
function r1Dash(t){try{return r1State[t]||null}catch(e){return null}}
function r1Err(t){const d=r1Dash(t);if(!d)return null;const l=d.codes.map(c=>({k:c,l:c+(d.mapping[c]?" "+d.mapping[c]:""),v:d.counts[c]}));return {n:d.total,list:l,d}}
function r1FlowRow(t,label){
  const f=r1Flow[t],d=r1Dash(t);let st="Normal";
  try{st=(document.getElementById(t==="mno"?"r1MnoReportStatus":"r1IptspReportStatus").value||"").trim()||"Normal"}catch(e){}
  const col=statusColor(st),node=(x,on)=>`<span class="fnode ${on?"on":""}">${x}</span>`,chip=(l,v,c)=>`<span class="fchip ${c||""}"><small>${l}</small><b>${v}</b></span>`;
  let chips="";
  if(d){const top=d.codes.slice().sort((a,b)=>d.counts[b]-d.counts[a])[0];chips=chip("Total",d.total.toLocaleString())+chip("Codes",d.codes.length)+(top?chip("Top code",top+" × "+d.counts[top].toLocaleString(),"bad"):"")}
  if(!chips)chips='<span class="fchip"><small>No report yet</small></span>';
  return `<div class="frow"><div class="fname">${label}${f.up?`<small class="ffile" title="${escapeHTML(f.name)}">${escapeHTML(f.name)}</small>`:""}</div><div class="fsteps">${node("Upload",f.up)}<i class="farrow">→</i>${node("Generate",f.gen)}<i class="farrow">→</i>${node("Copied",f.copied)}</div><div class="fchips">${chips}<span class="fpill" style="color:${col};border-color:${col}">${escapeHTML(st)}</span></div></div>`;
}
(function(){
  const wrap=(n,fn)=>{const o=window[n];if(typeof o==="function")window[n]=function(){const r=o.apply(this,arguments);try{fn.apply(this,arguments)}catch(e){}return r}};
  wrap("r1SetCopied",type=>{if(r1Flow[type]){r1Flow[type].copied=true;renderFlow()}});
  wrap("r1DownloadCSV",type=>{if(r1Flow[type]&&r1State[type]){r1Flow[type].csv=true;renderFlow()}});
  const g=window.r1Generate;
  window.r1Generate=async function(type){const r=await g.apply(this,arguments);if(r1State[type]&&r1Flow[type]){r1Flow[type].gen=true;try{renderFlow()}catch(e){}}return r};
})();

/* ---- Drive: single-file upload ---- */
function driveCfg(){
  const endpoint=(lsGet("itblDriveWebAppUrl")||"").trim(),folderId=driveFolderIdFromUrl((lsGet("r9DriveFolderLink")||"").trim());
  return {endpoint,folderId,ok:/^https:\/\/script\.google\.com\/(a\/[^\/]+\/)?macros\/s\/[\w-]+\/exec$/i.test(endpoint)&&!!folderId};
}
const DRIVE_CFG_MSG="Save a valid Apps Script Web App URL and a Google Drive folder link (with /folders/ID) in Drive Tool first.";
function driveFlagFlow(item){
  try{const m=String(item.reportType||"").match(/^(1xxx|9xxx) (MNO|IPTSP)$/i);if(!m)return;
    const f=(m[1].toLowerCase()==="1xxx"?r1Flow:r9Flow)[m[2].toLowerCase()];if(f){f.drive=true;renderFlow()}}catch(e){}
}
async function uploadOneDriveBackup(id){
  const st=document.getElementById("driveBackupStatus");
  try{
    const item=(await getDriveBackupFiles()).find(x=>x.id===id);
    if(!item||!(item.blob instanceof Blob))return alert("This backup file is not available.");
    const c=driveCfg();if(!c.ok)return alert(DRIVE_CFG_MSG);
    const fp=await driveFingerprint(item);
    if(driveUploadedMap()[fp]){if(st)st.textContent="↷ "+item.name+" is already uploaded to this Drive folder.";return alert("This file is already uploaded to Google Drive. No duplicate upload was made.")}
    DRV_CTX.delete(item.id);driveCtx(item.id);driveCancelBtn(true);setDriveUploadState(item.id,"pending");if(st)st.textContent="⏳ Uploading "+item.name+"…";
    try{await uploadOriginalBackupToDrive(item,c.endpoint,c.folderId,p=>{driveSetPct(item.id,p);if(st)st.textContent="⬆ Uploading "+item.name+" — "+p+"%";const bar=document.getElementById("driveBackupBar");if(bar){bar.style.display="block";bar.firstChild.style.width=p+"%";bar.setAttribute("data-pct",p+"%")}});{const bar=document.getElementById("driveBackupBar");if(bar)setTimeout(()=>{bar.style.display="none"},2500)}driveMarkUploaded(fp);setDriveUploadState(item.id,"success");driveFlagFlow(item);if(st)st.textContent="✓ Uploaded: "+item.name}
    catch(err){if(err.cancelled){setDriveUploadState(item.id,"failed","Cancelled by user");if(st)st.textContent="\u23f9 Upload cancelled: "+item.name;const bar=document.getElementById("driveBackupBar");if(bar)bar.style.display="none"}else{setDriveUploadState(item.id,"failed",err.message);if(st)st.textContent="✕ Failed: "+err.message}}
    finally{DRV_CTX.delete(item.id);driveCancelBtn(false)}
    await refreshDriveBackup();
  }catch(e){if(st)st.textContent="✕ "+e.message}
}

/* ---- Maintenance notice (password-protected publish; shown on Dashboard) ---- */
const MAINT_KEY="itblMaintenanceNotice";
function maintGet(){try{return JSON.parse(lsGet(MAINT_KEY)||"null")}catch(e){return null}}
function maintRenderBanner(){
  const el=document.getElementById("maintBanner");if(!el)return;const m=maintGet();
  if(!m||!m.text){el.style.display="none";el.innerHTML="";return}
  el.style.display="flex";
  el.innerHTML='<span style="font-size:20px">🛠️</span><div><b>Maintenance Notice</b><div class="mt">'+escapeHTML(m.text)+'</div><small>Published: '+escapeHTML(m.at||"")+'</small></div>';
}
function maintInit(){
  const m=maintGet(),t=document.getElementById("maintText"),st=document.getElementById("maintStatus");
  if(t&&m&&m.text)t.value=m.text;
  if(st)st.textContent=m&&m.text?"Published on "+m.at:"No notice published.";
  maintRenderBanner();
}
function maintPublish(){
  const txt=(document.getElementById("maintText").value||"").trim();
  if(!txt)return alert("Write the maintenance notice first.");
  askSettingsPassword(()=>{
    const at=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",dateStyle:"medium",timeStyle:"short"}).format(new Date())+" (BD time)";
    lsSet(MAINT_KEY,JSON.stringify({text:txt,at}));maintInit();try{logActivity("Maintenance notice published")}catch(e){}
  });
}
function maintRemove(){
  askSettingsPassword(()=>{try{localStorage.removeItem(MAINT_KEY)}catch(e){}document.getElementById("maintText").value="";maintInit();try{logActivity("Maintenance notice removed")}catch(e){}});
}
window.addEventListener("load",maintInit);

/* ---- Tracking: who opened this site (IP, type, location, provider, device) ---- */
const TRK_KEY="itblTrackHistory";
let trkLast=null;
/* Tracking uses the same central Web App (ITBL_CENTRAL). */
let trkView=null;
const TRK_KEEP_MS=72*60*60*1000;
function trkGet(){try{const all=JSON.parse(lsGet(TRK_KEY)||"[]"),now=Date.now(),keep=all.filter(r=>now-new Date(r.t).getTime()<TRK_KEEP_MS);if(keep.length!==all.length)lsSet(TRK_KEY,JSON.stringify(keep));return keep}catch(e){return []}}
function ipKind(ip){
  ip=String(ip||"").trim().toLowerCase();if(!ip||ip==="unavailable")return "Unknown";
  if(/\.local$/.test(ip))return "Private";
  if(/^10\./.test(ip)||/^192\.168\./.test(ip)||/^172\.(1[6-9]|2\d|3[01])\./.test(ip)||/^169\.254\./.test(ip)||/^127\./.test(ip)||/^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(ip)||/^f[cd][0-9a-f]{2}:/.test(ip)||/^fe80:/.test(ip)||ip==="::1")return "Private";
  return "Public";
}
function trkDevice(){
  const ua=navigator.userAgent||"";let os="Unknown",br="Unknown",type="Desktop",m;
  if(/Windows NT 10/.test(ua))os="Windows 10/11";else if(/Windows/.test(ua))os="Windows";
  else if((m=ua.match(/Android ([\d.]+)/)))os="Android "+m[1];
  else if(/iPhone|iPad|iPod/.test(ua))os="iOS";else if(/Mac OS X/.test(ua))os="macOS";else if(/CrOS/.test(ua))os="ChromeOS";else if(/Linux/.test(ua))os="Linux";
  if(/Edg\//.test(ua))br="Edge";else if(/OPR\//.test(ua))br="Opera";else if(/Firefox\//.test(ua))br="Firefox";else if(/Chrome\//.test(ua))br="Chrome";else if(/Safari\//.test(ua))br="Safari";
  if(/iPad|Tablet/.test(ua)||(/Android/.test(ua)&&!/Mobile/.test(ua)))type="Tablet";else if(/Mobi|iPhone|Android/.test(ua))type="Mobile";
  return {os,br,type,screen:screen.width+"×"+screen.height};
}
function trkLocalIP(){
  return new Promise(res=>{
    try{
      const pc=new RTCPeerConnection({iceServers:[]}),found=new Set();let done=false;
      const fin=()=>{if(done)return;done=true;try{pc.close()}catch(e){}res([...found])};
      pc.createDataChannel("x");
      pc.onicecandidate=e=>{if(!e.candidate){fin();return}const ip=(e.candidate.candidate||"").split(" ")[4];if(ip)found.add(ip)};
      pc.createOffer().then(o=>pc.setLocalDescription(o)).catch(fin);
      setTimeout(fin,2500);
    }catch(e){res([])}
  });
}
async function trkLookup(){
  const getJ=async u=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),7000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw new Error("HTTP "+r.status);return await r.json()}finally{clearTimeout(t)}};
  try{const j=await getJ("https://ipwho.is/");if(j&&j.success!==false&&j.ip)return {ip:j.ip,city:j.city||"",region:j.region||"",country:j.country||"",isp:(j.connection&&(j.connection.isp||j.connection.org))||"",asn:j.connection&&j.connection.asn?"AS"+j.connection.asn:""}}catch(e){}
  try{const j=await getJ("https://ipapi.co/json/");if(j&&j.ip&&!j.error)return {ip:j.ip,city:j.city||"",region:j.region||"",country:j.country_name||"",isp:j.org||"",asn:j.asn||""}}catch(e){}
  try{const j=await getJ("https://api.ipify.org?format=json");if(j&&j.ip)return {ip:j.ip,city:"",region:"",country:"",isp:"",asn:""}}catch(e){}
  return null;
}
function trkBD(iso){try{const d=new Date(iso);if(isNaN(d.getTime()))return iso;const p={};new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:true}).formatToParts(d).forEach(x=>{p[x.type]=x.value});return p.day+" "+p.month+" "+p.year+", "+p.hour+":"+p.minute+":"+p.second+" "+String(p.dayPeriod||"").toUpperCase()}catch(e){return iso}}
function trkClockTick(){const e=document.getElementById("trkClock");if(e)e.innerHTML="\ud83d\udd52 Bangladesh time (UTC+6) \u00b7 live: <b>"+trkBD(new Date().toISOString())+"</b>";const h=document.getElementById("homeTrkClock");if(h)h.textContent="BD time: "+trkBD(new Date().toISOString())}
setInterval(trkClockTick,1000);window.addEventListener("load",trkClockTick);
function trkRenderNow(){
  const box=document.getElementById("trkNow");if(!box)return;const r=trkLast;if(!r){box.innerHTML='<div class="file-status">Detecting…</div>';return}
  const E=escapeHTML,tag=k=>k==="Unknown"?"":`<span class="trk-tag ${k==="Private"?"priv":""}">${k}</span>`;
  const loc=[r.city,r.region,r.country].filter(Boolean).join(", ")||"Unavailable";
  const locals=r.local?r.local.split(", ").map(x=>E(x)+tag(ipKind(x))).join("<br>"):"Hidden by browser";
  const it=(l,v)=>`<div class="trk-item"><small>${l}</small><b>${v}</b></div>`;
  box.innerHTML=it("Public IP",E(r.ip)+tag(r.kind))+it("Local / Private IP",locals)+it("IP Location (approx.)",E(loc))+it("Service Provider (ISP)",E(r.isp||"Unavailable")+(r.asn?" · "+E(r.asn):""))+it("Device",E(r.device))+it("Browser",E(r.browser))+it("Screen",E(r.screen))+it("Time (Bangladesh)",E(trkBD(r.t)));
}
function trkRenderHist(){
  const w=document.getElementById("trkHist");if(!w)return;const h=trkView||trkGet(),E=escapeHTML;
  const src=document.getElementById("trkSource");if(src){src.innerHTML=ITBL_CENTRAL?(trkView?'<span style="color:#16834a;font-weight:bold">\u2713 Connected</span> \u00b7 Source: central history (all devices, anywhere) \u00b7 last 72 hours':'<span style="color:#b45309;font-weight:bold">\u23f3 Not reachable</span> \u00b7 Source: this browser (central server not reachable) \u00b7 last 72 hours'):'<span style="color:#b91c1c;font-weight:bold">\u2715 Not connected</span> \u00b7 Source: this browser only \u00b7 last 72 hours (central tracking not connected)';}
  if(!h.length){w.innerHTML='<div class="file-status" style="padding:12px">No access history yet.</div>';return}
  w.innerHTML='<table class="trk-table"><thead><tr><th>#</th><th>Time (BD)</th><th>Public IP</th><th>Type</th><th>Local IP</th><th>Location</th><th>Service Provider</th><th>Device</th><th>Browser</th></tr></thead><tbody>'+
    h.map((r,i)=>`<tr><td>${h.length-i}</td><td>${E(trkBD(r.t))}</td><td>${E(r.ip)}</td><td>${E(r.kind)}</td><td>${E(r.local||"Hidden")}</td><td>${E(r.location||"—")}</td><td>${E(r.isp||"—")}</td><td>${E(r.device)}</td><td>${E(r.browser)}</td></tr>`).join("")+'</tbody></table>';
}
async function trackRefresh(log){
  const st=document.getElementById("trkStatus");if(st)st.textContent="Detecting IP, location and device…";
  const [geo,locals]=await Promise.all([trkLookup(),trkLocalIP()]);
  const dev=trkDevice();let model="";
  try{if(navigator.userAgentData&&navigator.userAgentData.getHighEntropyValues){model=(await navigator.userAgentData.getHighEntropyValues(["model"])).model||""}}catch(e){}
  const rec={t:new Date().toISOString(),ip:geo?geo.ip:"Unavailable",kind:geo?ipKind(geo.ip):"Unknown",local:locals.join(", "),city:geo?geo.city:"",region:geo?geo.region:"",country:geo?geo.country:"",
    location:geo?[geo.city,geo.region,geo.country].filter(Boolean).join(", "):"",isp:geo?geo.isp:"",asn:geo?geo.asn:"",device:dev.type+" · "+dev.os+(model?" · "+model:""),browser:dev.br,screen:dev.screen};rec.bdTime=trkBD(rec.t)+" (BDT, UTC+6)";
  trkLast=rec;
  if(log){const h=trkGet();h.unshift(rec);lsSet(TRK_KEY,JSON.stringify(h.slice(0,2000)));if(ITBL_CENTRAL){try{await fetch(ITBL_CENTRAL,{method:"POST",mode:"cors",redirect:"follow",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(rec)})}catch(e){}}}
  if(log){try{sessionStorage.setItem("itblTrkLogged","1")}catch(e){}}
  trkRenderNow();trkRenderHist();await trkLoadCentral();
  if(st)st.textContent=geo?(log?"Visit logged ✓":"Updated."):"⚠ IP lookup failed (offline or blocked). Device details were still recorded.";
}
async function trkLoadCentral(){
  if(!ITBL_CENTRAL)return;
  try{const r=await fetch(ITBL_CENTRAL+(ITBL_CENTRAL.includes("?")?"&":"?")+"action=list",{redirect:"follow"}),j=await r.json();
    if(j&&j.success&&Array.isArray(j.rows)){const cut=Date.now()-TRK_KEEP_MS;trkView=j.rows.filter(x=>new Date(x.t).getTime()>=cut).sort((a,b)=>new Date(b.t)-new Date(a.t))}else trkView=null}
  catch(e){trkView=null}
  trkRenderHist();
}
function trackRender(){trkRenderNow();trkRenderHist();if(!trkLast)trackRefresh(false)}
function trackExport(){
  const h=trkView||trkGet();if(!h.length)return alert("No history to export.");
  const q=v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"',cols=["t","bdTime","ip","kind","local","location","isp","asn","device","browser","screen"];
  const csv="\ufeff"+cols.join(",")+"\n"+h.map(r=>cols.map(c=>q(c==="bdTime"?trkBD(r.t)+" (BDT, UTC+6)":r[c])).join(",")).join("\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));a.download="ITBL_Tracking_History.csv";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1200);
}
function trackClear(){askSettingsPassword(()=>{if(!confirm("Clear the tracking history saved in this browser?"))return;lsSet(TRK_KEY,"[]");trkRenderHist();if(ITBL_CENTRAL)alert("Central history is not cleared here. It is deleted automatically after 72 hours.")})}
window.addEventListener("load",()=>{
  let once=false;try{once=sessionStorage.getItem("itblTrkLogged")==="1"}catch(e){}
  trackRefresh(!once);
});
(function(){
  const sp=window.showPage;
  window.showPage=function(k){const r=sp.apply(this,arguments);try{if(k==="tracking"){trackRender();trkLoadCentral()}if(k==="maintenance")maintInit();if(k==="drive")refreshDriveBackup()}catch(e){}return r};
})();


/* ============================================================
 * ADDED: Central Sync — password-protected changes apply on every computer
 * (needs ITBL_CENTRAL = deployed ITBL_Central_AppsScript.gs Web App URL)
 * ============================================================ */
const SHARED_KEYS=["r9Cfg","r1MnoCfg","opshubDlrSettings","opshubHttpSettings","r9DriveFolderLink","itblDriveWebAppUrl","itbl_faq_html","itblMaintenanceNotice","itblDriveLogUrl"];
const _lsSet=Storage.prototype.setItem,_lsRem=Storage.prototype.removeItem;
let _syncApplying=false,_pend={},_pendTimer=null;
function lsRawSet(k,v){_lsSet.call(localStorage,k,v)}
function skey(k){return k===FAQ_KEY?k+"@"+FAQ_VER:k}
async function centralCall(body){
  try{const _c=new AbortController();setTimeout(()=>_c.abort(),8000);const r=await fetch(ITBL_CENTRAL,{signal:_c.signal,method:"POST",mode:"cors",redirect:"follow",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body)});return await r.json()}catch(e){return null}
}
function syncToast(t,ok){
  const d=document.createElement("div");d.textContent=t;
  d.style.cssText="position:fixed;right:16px;bottom:16px;z-index:100000;padding:10px 14px;border-radius:10px;font-size:13px;font-weight:700;color:#fff;background:"+(ok?"#16834a":"#b45309");
  document.body.appendChild(d);setTimeout(()=>d.remove(),3500);
}
const SYNC_EXCLUDE=/^(itblCentralUrl|itblCentralSheet|itblTrackHistory|itblSettingsPassword|itblDriveFixedVer|itbl_faq_ver|itbl_faq_html_backup_prev|itblDriveDownloadedMap|itblDriveUploadedMap|r9DriveEndpointV2|itblLastSync|itblSession|itblResetCode|itblLoginFail|itblSetPwReset)$/;
function isShared(k){return !!k&&!SYNC_EXCLUDE.test(k)&&!/uploaded/i.test(k)}
function centralPw(){return window.__itblPw||lsGet(SETTINGS_PASSWORD_KEY)||SETTINGS_PASSWORD}
let _ccState="off",_ccAt=0;
function setSyncStatus(st){
  _ccState=st===true?"on":st==="pending"?"pending":st===null?"pending":"off";_ccAt=Date.now();
  const t=_ccState==="on"?"🌐 Central sync: ✓ connected — changes apply on every browser and device.":_ccState==="pending"?"⏳ Central sync: pending — server not reachable yet, retrying. Changes are kept on this browser meanwhile.":"ℹ Central sync: ✕ not connected — changes apply on this browser only.";
  document.querySelectorAll(".sync-status").forEach(e=>e.textContent=t);
  const dot=document.getElementById("ccDot");if(dot){dot.className="cc-dot "+_ccState;dot.textContent=_ccState==="on"?"✓":_ccState==="pending"?"⏳":"✕"}
  if(typeof ccPaintStatus==="function")ccPaintStatus();
}
function queuePush(k,v){
  if(!ITBL_CENTRAL||!isShared(k)||String(v).length>200000)return;
  _pend[skey(k)]=v;setSyncStatus("pending");clearTimeout(_pendTimer);_pendTimer=setTimeout(flushPush,500);
}
async function flushPush(){
  const items=_pend;_pend={};
  const r=await centralCall({action:"set",pw:centralPw(),items});
  setSyncStatus(r&&r.success?true:null);if(r&&r.success){try{lsRawSet("itblLastSync",new Date().toISOString())}catch(e){}}
  syncToast(r&&r.success?"Saved for all computers ✓":r&&r.wrong?"Password changed elsewhere — saved on this browser only":"Server not reachable — saved on this browser only",!!(r&&r.success));
}
Storage.prototype.setItem=function(k,v){_lsSet.call(this,k,v);if(this===localStorage&&!_syncApplying)queuePush(k,String(v))};
Storage.prototype.removeItem=function(k){_lsRem.call(this,k);if(this===localStorage&&!_syncApplying)queuePush(k,"")};
async function syncShared(allowReload){
  if(!ITBL_CENTRAL){setSyncStatus(false);return false}
  let j;
  try{const r=await fetch(ITBL_CENTRAL+(ITBL_CENTRAL.includes("?")?"&":"?")+"action=settings",{redirect:"follow"});j=await r.json()}catch(e){setSyncStatus(null);return false}
  if(!j||!j.success){setSyncStatus(null);return false}
  setSyncStatus(true);try{lsRawSet("itblLastSync",new Date().toISOString())}catch(e){}
  setTimeout(()=>{try{hlRefresh()}catch(e){}},0);
  let changed=false;_syncApplying=true;
  try{Object.keys(j.items||{}).forEach(sk=>{
    let k=sk;if(sk.indexOf("@")>0){const p=sk.split("@");if(p[1]!==FAQ_VER)return;k=p[0]}
    if(!isShared(k))return;const e=j.items[sk];if(!e)return;const cur=localStorage.getItem(k);
    if(e.v===""){if(cur!==null){_lsRem.call(localStorage,k);changed=true}}
    else if(cur!==e.v){_lsSet.call(localStorage,k,e.v);changed=true}
  })}finally{_syncApplying=false}
  try{itblFixSession()}catch(e){}
  if(!changed){try{sessionStorage.removeItem("itblSyncReloads")}catch(e){}try{ccAdoptNext()}catch(e){}return true}
  try{maintRenderBanner();maintInit()}catch(e){}try{paintAvatar()}catch(e){}try{faqRefreshFromStore()}catch(e){}
  try{dlogInitUrl();dlogRefresh()}catch(e){}
  try{const a=document.getElementById("driveToolLink"),b=document.getElementById("driveWebAppUrl");if(a&&document.activeElement!==a&&a.value!==""||a&&document.getElementById("driveDestCard")&&document.getElementById("driveDestCard").style.display!=="none")a.value=localStorage.getItem("r9DriveFolderLink")||"";if(b&&document.getElementById("driveDestCard")&&document.getElementById("driveDestCard").style.display!=="none")b.value=localStorage.getItem("itblDriveWebAppUrl")||""}catch(e){}
  try{ccAdoptNext()}catch(e){}
  if(allowReload&&document.documentElement.classList.contains("itbl-locked")){try{loadDlrSettings();loadHttpSettings();loadSettings()}catch(e){}try{window.itblRedrawAuth&&window.itblRedrawAuth()}catch(e){}try{ccAdoptNext()}catch(e){}return true}
  if(allowReload){let n=0;try{n=+sessionStorage.getItem("itblSyncReloads")||0}catch(e){}
    if(n<2){
      if(typeof window.__itblHasWork==="function"&&window.__itblHasWork()){
        /* a report is open: apply the new settings in place and keep the user's data */
        try{loadDlrSettings();loadHttpSettings();loadSettings()}catch(e){}
        try{["mno","iptsp"].forEach(t=>{const d=reportData[t];if(d){d.counts.forEach(c=>{c.description=dlrMap[c.code]||"Unknown Error Code"});renderReport(t,d)}});refreshHttpText();renderHttpChart()}catch(e){}
        syncToast("Settings updated from server — your data is kept",true)
      }else{try{sessionStorage.setItem("itblSyncReloads",String(n+1))}catch(e){}location.reload()}}}
  return true;
}
async function syncPushAll(){
  if(!ITBL_CENTRAL)return false;const items={};
  if(localStorage.getItem("itblDriveLogUrl")===null)items["itblDriveLogUrl"]="";
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(isShared(k)){const v=localStorage.getItem(k);if(v!=null&&v.length<=200000)items[skey(k)]=v}}
  setSyncStatus("pending");const r=await centralCall({action:"set",pw:centralPw(),items});
  setSyncStatus(r&&r.success?true:null);if(r&&r.success)try{lsRawSet("itblLastSync",new Date().toISOString())}catch(e){}
  return !!(r&&r.success);
}
window.addEventListener("load",()=>{setSyncStatus(ITBL_CENTRAL?null:false);syncShared(true)});
setInterval(()=>syncShared(false),45000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)syncShared(false)});

</script>
<script>
/* =====================================================================
   v2 ADDITIONS — Delay Report · MNP Status · A2P Error Analysis · Fast Drive upload
   ===================================================================== */
function fmtSize(n){n=Number(n)||0;if(n<1024)return n+" B";if(n<1048576)return (n/1024).toFixed(n<10240?1:0)+" KB";if(n<1073741824)return (n/1048576).toFixed(n<10485760?2:1)+" MB";return (n/1073741824).toFixed(2)+" GB"}
function brightenCanvas(c){try{const o=document.createElement("canvas");o.width=c.width;o.height=c.height;const x=o.getContext("2d");x.filter="brightness(1.08) contrast(1.02)";x.drawImage(c,0,0);return o}catch(e){return c}}
/* Any change needs the security password (kept unlocked for 5 minutes after a correct entry). */
function needPerm(fn){const ok=window.__itblPwAt&&Date.now()-window.__itblPwAt<300000&&window.__itblPw&&window.__itblPw===getSettingsPassword();if(ok)return fn();askSettingsPassword(fn)}
function loadLib(url,test){return new Promise((res,rej)=>{if(test())return res();const s=document.createElement("script");s.src=url;s.onload=()=>test()?res():rej(Error("Library failed to start"));s.onerror=()=>rej(Error("Could not load library (check internet): "+url));document.head.appendChild(s)})}
/* Reset Backup: no password required */

/* ---------------- FAST GOOGLE DRIVE UPLOAD (chunked + parallel) ---------------- */
const DRIVE_LEGACY_MAX=7*1048576, DRIVE_CHUNK=8*1048576, DRIVE_PARALLEL=1;
const DRIVE_APPS_SCRIPT=`function out(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
function doGet(){return out({success:true,message:'ITBL Drive uploader ready',chunked:true});}
function doPost(e){
  try{
    var d=JSON.parse(e.postData.contents);
    if(d.action==='init'){
      DriveApp.getFolderById(d.folderId); // grants Drive permission
      var r=UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&supportsAllDrives=true',{
        method:'post',contentType:'application/json; charset=UTF-8',
        headers:{Authorization:'Bearer '+ScriptApp.getOAuthToken(),'X-Upload-Content-Type':d.mimeType||'text/csv','X-Upload-Content-Length':String(d.size)},
        payload:JSON.stringify({name:d.fileName,parents:[d.folderId]}),muteHttpExceptions:true});
      var h=r.getAllHeaders(),loc=h['Location']||h['location'];
      if(!loc)return out({success:false,message:'Could not start upload: '+r.getContentText().slice(0,200)});
      return out({success:true,sessionUrl:loc});
    }
    if(d.action==='list'){
      var found=[],names=d.names||[],fo=DriveApp.getFolderById(d.folderId);
      for(var i=0;i<names.length;i++){var it=fo.getFilesByName(names[i]);while(it.hasNext()){var f=it.next();found.push({n:f.getName(),s:f.getSize()});}}
      return out({success:true,files:found});
    }
    if(d.action==='chunk'){
      var bytes=Utilities.base64Decode(d.base64);
      var r2=UrlFetchApp.fetch(d.sessionUrl,{method:'put',contentType:d.mimeType||'text/csv',
        headers:{'Content-Range':'bytes '+d.start+'-'+d.end+'/'+d.total,Authorization:'Bearer '+ScriptApp.getOAuthToken()},
        payload:bytes,muteHttpExceptions:true,followRedirects:false});
      var c=r2.getResponseCode();
      if(c===308)return out({success:true,done:false});
      if(c===200||c===201)return out({success:true,done:true});
      return out({success:false,message:'Drive HTTP '+c+' '+r2.getContentText().slice(0,200)});
    }
    var blob=Utilities.newBlob(Utilities.base64Decode(d.base64),d.mimeType||'text/csv',d.fileName);
    DriveApp.getFolderById(d.folderId).createFile(blob);
    return out({success:true});
  }catch(err){return out({success:false,message:String(err)});}
}`;
const DRV_CANCEL={on:false,fns:new Set()};
function driveCancelErr(){const e=new Error("Upload cancelled by user");e.cancelled=true;return e}
const DRV_CTX=new Map();
function driveCtx(id){let c=DRV_CTX.get(id);if(!c){c={on:false,fns:new Set()};DRV_CTX.set(id,c)}return c}
function driveCheckCancel(ctx){if(DRV_CANCEL.on||(ctx&&ctx.on))throw driveCancelErr()}
function driveCancelOne(id){
  const c=driveCtx(id);c.on=true;c.fns.forEach(f=>{try{f()}catch(e){}});
  const s0=driveUploadStates.get(id);
  if(s0&&s0.state==="queued")setDriveUploadState(id,"failed","Cancelled by user");
  else{const st=document.getElementById("driveBackupStatus");if(st)st.textContent="\u23f9 Cancelling this file\u2026"}
}
function driveRowCancelBtn(id,show){
  const row=[...document.querySelectorAll(".drive-backup-item")].find(el=>el.dataset.driveBackupId===String(id));if(!row)return;
  const up=[...row.querySelectorAll("button")].find(b=>/uploadOneDriveBackup/.test(b.getAttribute("onclick")||""));
  let c=row.querySelector(".drive-cancel-one");
  if(!c&&up){c=document.createElement("button");c.className="btn small drive-cancel-one";c.textContent="\u2716 Cancel";c.onclick=()=>driveCancelOne(id);up.insertAdjacentElement("afterend",c)}
  if(up)up.disabled=!!show;
  if(c){c.disabled=!show;c.style.cssText=(show?"background:#b91c1c;color:#fff;border-color:#b91c1c":"background:#e5e7eb;color:#9ca3af;border-color:#d1d5db;cursor:not-allowed")+";margin-left:6px"}
}
function driveCancelBtn(show){const b=document.getElementById("driveBackupCancel");if(b){b.style.display=show?"":"none";b.disabled=false;b.textContent="\u2716 Cancel upload"}}
function driveCancelUpload(){
  if(!DRV_CANCEL.on&&!confirm("Cancel the running upload? Files already uploaded stay in Drive; the rest will be marked Cancelled."))return;
  DRV_CANCEL.on=true;DRV_CANCEL.fns.forEach(f=>{try{f()}catch(e){}});DRV_CTX.forEach(c=>{c.on=true;c.fns.forEach(f=>{try{f()}catch(e){}})});
  const b=document.getElementById("driveBackupCancel");if(b){b.disabled=true;b.textContent="Cancelling\u2026"}
  const st=document.getElementById("driveBackupStatus");if(st)st.textContent="\u23f9 Cancelling upload\u2026";
}
function drivePost(endpoint,payload,onUp,ctx){
  /* XHR gives real upload progress (0-1). If the browser blocks XHR before any byte is sent, fall back to fetch. */
  const body=JSON.stringify(payload),F=ctx?ctx.fns:DRV_CANCEL.fns,isC=()=>DRV_CANCEL.on||(ctx&&ctx.on);
  const viaFetch=async()=>{driveCheckCancel(ctx);const ac=new AbortController(),ab=()=>ac.abort();F.add(ab);let r,t;try{r=await fetch(endpoint,{method:"POST",mode:"cors",redirect:"follow",headers:{"Content-Type":"text/plain;charset=utf-8"},body,signal:ac.signal});t=await r.text()}catch(e){if(isC())throw driveCancelErr();throw e}finally{F.delete(ab)}if(!r.ok)throw new Error("Server returned HTTP "+r.status+(t?" · "+t.slice(0,160):""));if(onUp)onUp(1);return driveParse(t)};
  if(!onUp||typeof XMLHttpRequest==="undefined")return viaFetch();
  return new Promise((resolve,reject)=>{
    driveCheckCancel(ctx);const x=new XMLHttpRequest();let sent=false;const ab=()=>{x.abort();reject(driveCancelErr())};F.add(ab);const done=()=>F.delete(ab);
    x.open("POST",endpoint,true);x.setRequestHeader("Content-Type","text/plain;charset=utf-8");
    if(x.upload)x.upload.onprogress=e=>{if(e.lengthComputable&&e.loaded>0){sent=true;onUp(Math.min(.99,e.loaded/e.total))}};
    x.onerror=()=>{done();if(isC())return reject(driveCancelErr());if(!sent)viaFetch().then(resolve,reject);else reject(new Error("Network error while uploading to the Apps Script Web App."))};
    x.onload=()=>{done();const t=x.responseText||"";if(x.status<200||x.status>=300)return reject(new Error("Server returned HTTP "+x.status+(t?" · "+t.slice(0,160):"")));try{onUp(1);resolve(driveParse(t))}catch(e){reject(e)}};
    x.send(body);
  });
}
function driveParse(t){
  let j;try{j=JSON.parse(t)}catch(_){if(/^\s*(ok|success|uploaded)\b/i.test(t))return {success:true};throw new Error('No readable confirmation. Apps Script should return JSON {"success":true}.')}
  if(!(j===true||j.success===true||j.ok===true||String(j.status||"").toLowerCase()==="success"))throw new Error((j&&(j.message||j.error))||"Apps Script did not confirm the upload.");
  return j===true?{success:true}:j;
}
async function uploadOriginalBackupToDrive(item,endpoint,folderId,onProgress){
  const size=item.blob.size,mime=item.blob.type||"text/csv",ctx=driveCtx(item.id),dp=(pl,cb)=>drivePost(endpoint,pl,cb,ctx);let hi=0;
  const say=p=>{if(!onProgress)return;p=Math.max(hi,Math.min(100,Math.round(p)));hi=p;onProgress(p)};
  say(0);
  if(size<=DRIVE_LEGACY_MAX){
    const base64=await blobToBase64(item.blob);
    await dp({fileName:item.name,mimeType:mime,base64,folderId,reportType:item.reportType},f=>say(f*95));say(100);return true;
  }
  let init=null,oldScript=false;
  try{init=await dp({action:"init",fileName:item.name,mimeType:mime,size,folderId,reportType:item.reportType})}
  catch(e){if(/missing filename|base64/i.test(e.message))oldScript=true;else throw e}
  if(oldScript||(init&&!init.sessionUrl)){
    /* Old Apps Script (no chunk support): send the file in one request. Works up to ~35 MB. */
    if(size>35*1048576)throw new Error("Your deployed Apps Script is the old version and cannot take files above 35 MB. Drive Tool → Large-File Upload → copy the new code, redeploy, then save the new Web App URL.");
    const base64=await blobToBase64(item.blob);
    await dp({fileName:item.name,mimeType:mime,base64,folderId,reportType:item.reportType},f=>say(f*95));say(100);return true;
  }
  if(!init.sessionUrl)throw new Error("Large file (>"+fmtSize(DRIVE_LEGACY_MAX)+") needs the new Apps Script. Drive Tool → Large-File Upload → copy the code, redeploy, paste the new URL.");
  for(let off=0;off<size;off+=DRIVE_CHUNK){
    driveCheckCancel(ctx);const end=Math.min(off+DRIVE_CHUNK,size),base64=await blobToBase64(item.blob.slice(off,end));let ok=false,last;
    for(let a=0;a<4&&!ok;a++){
      try{last=await dp({action:"chunk",sessionUrl:init.sessionUrl,start:off,end:end-1,total:size,mimeType:mime,base64},f=>say((off+(end-off)*f*.95)/size*100));ok=true}
      catch(e){if(e.cancelled||DRV_CANCEL.on||ctx.on||a===3)throw e;await new Promise(r=>setTimeout(r,1200*(a+1)))}
    }
    say(end/size*100);
    if(end>=size&&last&&last.done===false)throw new Error("Drive did not confirm the final chunk.");
  }
  return true;
}
async function driveFingerprint(item){
  const folderId=driveFolderIdFromUrl((localStorage.getItem("r9DriveFolderLink")||"").trim()),ck=item.id+"|"+folderId;
  if(driveFpCache.has(ck))return driveFpCache.get(ck);
  let h="";try{if(window.crypto&&crypto.subtle){const b=item.blob,part=1048576,a=await b.slice(0,part).arrayBuffer(),z=b.size>part?await b.slice(Math.max(part,b.size-part)).arrayBuffer():new ArrayBuffer(0),m=new Uint8Array(a.byteLength+z.byteLength);m.set(new Uint8Array(a),0);m.set(new Uint8Array(z),a.byteLength);h=[...new Uint8Array(await crypto.subtle.digest("SHA-256",m))].map(x=>x.toString(16).padStart(2,"0")).join("")}}catch(e){}
  const fp=[folderId,item.name,item.blob.size,h].join("|");driveFpCache.set(ck,fp);return fp;
}
async function uploadAllDriveBackupToGoogleDrive(){
  const btn=document.getElementById("driveBackupDownloadUpload"),st=document.getElementById("driveBackupStatus");
  try{
    const all=(await getDriveBackupFiles()).filter(x=>x.blob instanceof Blob);
    if(!all.length)return alert("No exact-original CSV backups are available. Upload the source CSVs and generate the reports first.");
    const um=driveUploadedMap(),items=[];let skipped=0;
    for(const it of all){const fp=await driveFingerprint(it);if(um[fp]){skipped++;driveUploadStates.set(it.id,{state:"success",message:"Already uploaded",updatedAt:um[fp]})}else items.push(it)}
    if(!items.length){await refreshDriveBackup();if(st)st.textContent="✓ All "+all.length+" file(s) already uploaded. Nothing new.";return alert("All files are already uploaded. No duplicate upload was made.")}
    const c=driveCfg();if(!c.ok)return alert(DRIVE_CFG_MSG);
    if(btn)btn.disabled=true;DRV_CANCEL.on=false;DRV_CANCEL.fns.clear();driveCancelBtn(true);
    const total=items.reduce((s,x)=>s+x.blob.size,0),prog={};let up=0,fail=0,idx=0,canc=0;
    items.forEach((it,i)=>setDriveUploadState(it.id,"queued","#"+(i+1)+" of "+items.length));
    let curNo=0,curName="";
    const t0=Date.now(),show=()=>{if(!st)return;const done=Object.values(prog).reduce((s,x)=>s+x,0),sec=(Date.now()-t0)/1000;const pctAll=total?Math.min(100,Math.round(done/total*100)):0,bar=document.getElementById("driveBackupBar");if(bar){bar.style.display="block";bar.firstChild.style.width=pctAll+"%";bar.setAttribute("data-pct",pctAll+"%")}st.textContent="⬆ Uploading "+curNo+" of "+items.length+(curName?" — "+curName:"")+" · "+pctAll+"% · "+fmtSize(done)+" / "+fmtSize(total)+" · ✓ "+up+" · ✕ "+fail+" of "+items.length+" file(s)"+(sec>2&&done?" · "+fmtSize(done/sec)+"/s":"")};
    const worker=async()=>{while(idx<items.length){if(DRV_CANCEL.on)break;const item=items[idx++];{const cx0=DRV_CTX.get(item.id);if(cx0&&cx0.on){DRV_CTX.delete(item.id);setDriveUploadState(item.id,"failed","Cancelled by user");canc++;continue}}curNo=idx;curName=item.name;setDriveUploadState(item.id,"pending");driveMarkNow(item.id);prog[item.id]=0;
      try{await uploadOriginalBackupToDrive(item,c.endpoint,c.folderId,p=>{prog[item.id]=item.blob.size*p/100;driveSetPct(item.id,p);show()});driveMarkUploaded(await driveFingerprint(item));setDriveUploadState(item.id,"success");driveFlagFlow(item);up++}
      catch(err){setDriveUploadState(item.id,"failed",err.cancelled?"Cancelled by user":err.message);if(err.cancelled)canc++;else fail++}
      DRV_CTX.delete(item.id);prog[item.id]=item.blob.size;driveMarkNow(null);show()}};
    show();await Promise.all(Array.from({length:Math.min(DRIVE_PARALLEL,items.length)},worker));
    if(DRV_CANCEL.on){items.slice(idx).forEach(it=>setDriveUploadState(it.id,"failed","Cancelled by user"))}
    await refreshDriveBackup();
    {const bar=document.getElementById("driveBackupBar");if(bar){bar.firstChild.style.width="100%";bar.setAttribute("data-pct","100%");setTimeout(()=>{bar.style.display="none"},4000)}}
    if(DRV_CANCEL.on){if(st)st.textContent="\u23f9 Upload cancelled: \u2713 "+up+" uploaded before cancel \u00b7 "+(items.length-up-fail)+" cancelled \u00b7 \u2715 "+fail+" failed. Click Upload All to resume the remaining files.";{const bar=document.getElementById("driveBackupBar");if(bar)bar.style.display="none"}return}
    if(st)st.textContent="Upload finished: ✓ "+up+" uploaded · ↷ "+skipped+" already uploaded · ✕ "+fail+" failed"+(canc?" · \u23f9 "+canc+" cancelled":"")+" · "+fmtSize(total)+" in "+Math.round((Date.now()-t0)/1000)+"s.";
  }catch(e){if(st)st.textContent="✕ Upload failed: "+e.message;alert("Google Drive upload could not complete: "+e.message)}
  finally{if(btn)btn.disabled=false;driveCancelBtn(false);DRV_CANCEL.on=false}
}
function driveSetPct(id,p){const cur=driveUploadStates.get(id)||{};driveUploadStates.set(id,Object.assign({},cur,{state:"pending",pct:p,updatedAt:Date.now()}));const b=driveBadgeFor(id);if(b){b.className="drive-upload-state drive-upload-pending";b.textContent="⬆ Uploading… "+p+"%"}driveRowBar(id,p)}
function driveMarkNow(id){document.querySelectorAll(".drive-backup-item.drive-now").forEach(e=>e.classList.remove("drive-now"));if(id==null)return;const r=[...document.querySelectorAll(".drive-backup-item")].find(e=>e.dataset.driveBackupId===String(id));if(r){r.classList.add("drive-now");try{r.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(e){}}}
function driveCopyScript(){const _c=document.getElementById("driveScriptCard");if(!_c||_c.style.display==="none")return alert("Locked. Click Unlock Drive Settings and enter the settings password first.");copyTextSmart(DRIVE_APPS_SCRIPT).then(ok=>{const s=document.getElementById("driveScriptStatus");if(s)s.textContent=ok?"✓ Apps Script code copied.":"Could not copy — select the text and press Ctrl+C."})}

/* ---------------- DELAY REPORT ---------------- */
const dy$=id=>document.getElementById(id), dyState={mno:null,iptsp:null}, dyColors={GrameenPhone:"#1d6fb8",Robi:"#d1342f",Banglalink:"#e8650a",Teletalk:"#1f9d55"};
function dyDefCfg(){return {type:"matrix",cTime:"@timestamp",cReq:"ansRequestTime",cRes:"ansResponseTime",cGw:"applicableSmsGateway",threshold:1,highPct:10,order:"GrameenPhone,Robi,Banglalink,Teletalk,ADN,AGNI,AmberIT,BDCOM,Bracnet,Brilliant,FusionNet,ICC,Icon,Link3,Metronet,Mirnet,Premium,RaceOnline,RanksITT,RedData,RoyalGreen",alias:"GrameenPhone=GrameenPhone\nRobi=Robi\nBanglalink=Banglalink\nTeletalk=Teletalk\nADN=ADN\nAGNI=AGNI\nAmberIT=AmberIT\nBDCOM=BDCOM\nBracnet=Bracnet\nBrilliant=Brilliant\nFusionNet=FusionNet\nICC=ICC\nIcon=Icon\nLink3=Link3\nMetronet=Metronet\nMirnet=Mirnet\nPremium=Premium\nRaceOnline=RaceOnline\nRanksITT=RanksITT\nRedData=RedData\nRoyalGreen=RoyalGreen"}}
function dyCfg(){let s={};try{s=JSON.parse(localStorage.getItem("dyCfg")||"{}")}catch(e){}const d=dyDefCfg(),c=Object.assign({},d,s);if(!String(c.alias||"").trim())c.alias=d.alias;if(!c.order||c.order==="GrameenPhone,Robi,Banglalink,Teletalk")c.order=d.order;return c}
function dyLoadCfgUI(){const c=dyCfg(),m={type:"dyType",cTime:"dyColTime",cReq:"dyColReq",cRes:"dyColRes",cGw:"dyColGw",threshold:"dyThreshold",highPct:"dyHighPct",order:"dyOrder",alias:"dyAlias"};Object.keys(m).forEach(k=>{const e=dy$(m[k]);if(e)e.value=c[k]})}
function dySaveCfg(){const g=id=>dy$(id).value,c={type:g("dyType"),cTime:g("dyColTime").trim(),cReq:g("dyColReq").trim(),cRes:g("dyColRes").trim(),cGw:g("dyColGw").trim(),threshold:Math.max(1,Number(g("dyThreshold"))||1),highPct:Math.max(1,Number(g("dyHighPct"))||10),order:g("dyOrder").trim(),alias:g("dyAlias")};try{localStorage.setItem("dyCfg",JSON.stringify(c))}catch(e){}dy$("dyCfgStatus").textContent="Settings saved ✓ — re-upload the CSV (or click Generate) to apply.";["mno","iptsp"].forEach(t=>{if(dyState[t])dyRender(t,false)})}
function dyResetCfg(){try{localStorage.removeItem("dyCfg")}catch(e){}dyLoadCfgUI();dy$("dyCfgStatus").textContent="Defaults restored ✓"}
function dyToggleSettings(){const p=dy$("dySettings");if(p.style.display==="block"){p.style.display="none";return}askSettingsPassword(()=>{dyLoadCfgUI();p.style.display="block"})}
function dyReporterInit(){const s=getSettings(),names=s.reporterNames&&s.reporterNames.some(Boolean)?s.reporterNames:["Ferdous","Shuvo","Borhan","Mamun","Imtiaj","Nazmul","Mosahid","Apu","Rahim","",""],sel=s.selectedReporter??-1,g=dy$("dyReporterGrid");if(!g)return;g.innerHTML="";for(let i=0;i<11;i++){const it=document.createElement("div");it.className="reporter-item";it.innerHTML='<input type="checkbox" name="dyRep" value="'+i+'" aria-label="Select reporter"><input type="text" class="reporter-name-input" placeholder="Person '+(i+1)+'">';const cb=it.querySelector("[type=checkbox]"),inp=it.querySelector("[type=text]");inp.value=names[i]||"";cb.checked=sel===i;cb.onchange=()=>{if(cb.checked)g.querySelectorAll("[type=checkbox]").forEach(x=>{if(x!==cb)x.checked=false});dyRepSave()};inp.oninput=dyRepSave;g.appendChild(it)}}
function dyGetReporter(){const cb=dy$("dyReporterGrid")?.querySelector("input[name=dyRep]:checked");if(!cb)return "Not specified";return cb.closest(".reporter-item").querySelector("[type=text]").value.trim()||"Name not entered"}
function dyRepSave(){const g=dy$("dyReporterGrid"),names=[...g.querySelectorAll(".reporter-name-input")].map(x=>x.value),cb=g.querySelector("input[name=dyRep]:checked"),s=getSettings();s.reporterNames=names;s.selectedReporter=cb?Number(cb.value):-1;lsSet("opshubDLRSettings_v2",JSON.stringify(s));["mno","iptsp"].forEach(t=>{if(dyState[t])dyRender(t,false)})}
function dyStatusSave(){try{localStorage.setItem("dyStatuses",JSON.stringify({mno:dy$("dyMnoStatus").value,iptsp:dy$("dyIptspStatus").value}))}catch(e){}["mno","iptsp"].forEach(t=>{if(dyState[t])dyRender(t,false)})}
function dyInitPage(){dyLoadCfgUI();dyReporterInit();try{const s=JSON.parse(localStorage.getItem("dyStatuses")||"{}");if(s.mno)dy$("dyMnoStatus").value=s.mno;if(s.iptsp)dy$("dyIptspStatus").value=s.iptsp}catch(e){}}
function dySec(v){const f=String(v??"").trim().match(/^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d):(\d\d(?:\.\d+)?)$/);if(f)return {s:Date.UTC(+f[1],f[2]-1,+f[3],+f[4],+f[5])/1000+Number(f[6]),wrap:0};const p=String(v??"").trim().split(":").map(Number);if(!p.length||p.some(isNaN))return null;let s=0;p.forEach(x=>s=s*60+x);return {s,wrap:p.length>=3?86400:3600}}
function dyLoad(type){
  const file=dy$(type==="mno"?"dyMnoFile":"dyIptspFile").files[0];if(!file)return;
  const st=dy$(type==="mno"?"dyMnoStatusTxt":"dyIptspStatusTxt"),out=dy$(type==="mno"?"dyMnoMsg":"dyIptspMsg");
  st.textContent="Reading "+file.name+" ("+fmtSize(file.size)+")…";st.className="file-status";
  file.text().then(txt=>{
    try{
      const rows=r9ParseCSV(txt);if(rows.length<2)throw Error("CSV has no data rows.");
      const H=rows.shift().map(x=>String(x).trim().replace(/^\uFEFF/,"").toLowerCase()),c=dyCfg(),ix=n=>H.indexOf(String(n||"").trim().toLowerCase());
      const ti=ix(c.cTime),qi=ix(c.cReq),ri=ix(c.cRes),gi=ix(c.cGw);
      [[qi,c.cReq],[ri,c.cRes],[gi,c.cGw]].forEach(([i,n])=>{if(i<0)throw Error("Column '"+n+"' was not found. Check View Settings → CSV Columns.")});
      const alias={};String(c.alias||"").split(/\r?\n/).forEach(l=>{const m=l.match(/^\s*(.+?)\s*=\s*(.+?)\s*$/);if(m)alias[m[1].toLowerCase()]=m[2]});
      const cnt={},gws={},times=[];let used=0,skip=0,maxD=0;
      rows.forEach(r=>{
        const a=dySec(r[qi]),b=dySec(r[ri]);if(!a||!b){skip++;return}
        let d=b.s-a.s;if(d<0)d+=a.wrap;if(d<0){skip++;return}const bucket=Math.floor(d+1e-6);
        let g=String(r[gi]??"").trim()||"Unknown";g=alias[g.toLowerCase()]||g;
        (cnt[bucket]=cnt[bucket]||{})[g]=(cnt[bucket][g]||0)+1;gws[g]=1;used++;if(d>maxD)maxD=d;
        if(ti>=0){const t=r9Date(r[ti]);if(t)times.push(t)}
      });
      if(!used)throw Error("No valid delay rows found.");
      times.sort((x,y)=>x-y);
      const order=String(c.order||"").split(",").map(x=>x.trim()).filter(Boolean),all=Object.keys(gws),first=order.filter(o=>all.includes(o)),rest=all.filter(x=>!first.includes(x)).sort((x,y)=>x.toLowerCase().localeCompare(y.toLowerCase()));
      dyState[type]={file,cnt,gws:first.concat(rest),times,used,skip,maxD,noted:false};
      st.textContent="✓ Uploaded: "+file.name+" · "+fmtSize(file.size)+" · "+used.toLocaleString()+" rows"+(skip?" ("+skip+" skipped)":"");st.className="file-status ok";
      out.textContent="CSV uploaded. Click Generate to create the report.";dyRender(type,false);
      try{dyFlow[type]={up:true,gen:false,copied:false,name:file.name};renderFlow()}catch(e){}
      try{logActivity("Delay "+type.toUpperCase()+" CSV uploaded: "+file.name)}catch(e){}
    }catch(e){dyState[type]=null;st.textContent="Upload error";alert("Delay "+type.toUpperCase()+" CSV error: "+e.message)}
  }).catch(e=>{st.textContent="Could not read file: "+e.message});
}
function dyStats(d){const c=dyCfg(),T=c.threshold,tot={},del={},buckets=Object.keys(d.cnt).map(Number).sort((a,b)=>a-b);d.gws.forEach(g=>{tot[g]=0;del[g]=0});buckets.forEach(b=>d.gws.forEach(g=>{const n=(d.cnt[b]||{})[g]||0;tot[g]+=n;if(b>=T)del[g]+=n}));const grand=d.gws.reduce((s,g)=>s+tot[g],0),gdel=d.gws.reduce((s,g)=>s+del[g],0);return {c,buckets,tot,del,grand,gdel,pct:(a,b)=>b?Math.round(a/b*100):0}}
function dyPeriod(d){if(!d.times.length)return "Time range unavailable";const a=new Date(d.times[0]),b=new Date(d.times[d.times.length-1]);a.setSeconds(0,0);b.setSeconds(0,0);return r9FormatDate(a)+" — "+r9FormatDate(b)}
function dyRender(type,generated=true){
  const d=dyState[type];if(!d)return;const S=dyStats(d),label=type.toUpperCase(),status=r9Esc(dy$(type==="mno"?"dyMnoStatus":"dyIptspStatus").value||"Normal");
  const pc=(p)=>'<span class="'+(p>=S.c.highPct?"dy-hi":"dy-ok")+'">'+p+"%</span>";
  let h='<div class="dy-report"><div class="dy-head"><img class="dy-logo" src="'+LOGO_SRC+'" alt="Infozillion Teletech BD logo"><div><strong>INFOZILLION TELETECH BD LTD.</strong><span>SERVICE ASSURANCE DEPARTMENT</span></div></div><h2>Delay Report — '+label+'</h2><div class="dy-period">'+r9Esc(dyPeriod(d))+'</div><div class="dy-scroll"><table class="dy-table">';
  if(S.c.type==="summary"){
    h+="<thead><tr><th>Gateway</th><th>Total</th><th>Delayed (≥"+S.c.threshold+"s)</th><th>% Delayed</th></tr></thead><tbody>";
    d.gws.forEach(g=>h+="<tr><th>"+r9Esc(g)+"</th><td>"+S.tot[g].toLocaleString()+"</td><td>"+S.del[g].toLocaleString()+"</td><td>"+pc(S.pct(S.del[g],S.tot[g]))+"</td></tr>");
    h+='<tr class="dy-tot"><th>Grand Total</th><td>'+S.grand.toLocaleString()+"</td><td>"+S.gdel.toLocaleString()+"</td><td>"+pc(S.pct(S.gdel,S.grand))+"</td></tr></tbody>";
  }else{
    h+="<thead><tr><th>Time to get response (s)</th>"+d.gws.map(g=>'<th style="'+(dyColors[g]?"border-top:3px solid "+dyColors[g]:"")+'">'+r9Esc(g)+"</th>").join("")+"<th>Grand Total</th></tr></thead><tbody>";
    S.buckets.forEach(b=>{const late=b>=S.c.threshold;let rt=0;const cells=d.gws.map(g=>{const n=(d.cnt[b]||{})[g]||0;rt+=n;return "<td"+(late&&n?' class="dy-late"':"")+">"+(n||"")+"</td>"}).join("");h+='<tr><th class="'+(late?"dy-late":"")+'">'+b+"</th>"+cells+'<td class="dy-gt'+(late?" dy-late":"")+'">'+rt+"</td></tr>"});
    h+='<tr class="dy-tot"><th>Grand Total</th>'+d.gws.map(g=>"<td>"+S.tot[g].toLocaleString()+"</td>").join("")+"<td>"+S.grand.toLocaleString()+"</td></tr>";
    h+='<tr class="dy-tot"><th>% Delayed</th>'+d.gws.map(g=>"<td>"+pc(S.pct(S.del[g],S.tot[g]))+"</td>").join("")+"<td>"+pc(S.pct(S.gdel,S.grand))+"</td></tr></tbody>";
  }
  h+='</table></div><div class="dy-foot"><b>Reporter:</b> '+r9Esc(dyGetReporter()==="Not specified"?"":dyGetReporter())+'<br><b>Status:</b> <span class="dy-status">'+status+"</span></div></div>";
  dy$(type==="mno"?"dyMnoPreview":"dyIptspPreview").innerHTML=h;
  if(generated)dy$(type==="mno"?"dyMnoMsg":"dyIptspMsg").textContent="Report generated ✓";
}
function dyResetBtns(type){["Img","Csv"].forEach(k=>{const b=dy$("dy"+(type==="mno"?"Mno":"Iptsp")+k+"Btn");if(b&&b.dataset.o){b.textContent=b.dataset.o;b.classList.remove("done")}})}
function dyMark(type,k,label){const b=dy$("dy"+(type==="mno"?"Mno":"Iptsp")+k+"Btn");if(!b)return;if(!b.dataset.o)b.dataset.o=b.textContent;b.textContent=label;b.classList.add("done")}
function dyGenerate(type){if(!dyState[type])return alert("Upload the "+type.toUpperCase()+" CSV first.");dyResetBtns(type);dyRender(type,true);try{dyFlow[type].gen=true;dyFlow[type].copied=false;renderFlow()}catch(e){}try{logActivity("Delay "+type.toUpperCase()+" report generated")}catch(e){}}
function dyCopyImage(type){
  const preview=dy$(type==="mno"?"dyMnoPreview":"dyIptspPreview"),msg=dy$(type==="mno"?"dyMnoMsg":"dyIptspMsg");
  return itblCopyReport("Delay "+type.toUpperCase(),preview,msg,()=>{dyMark(type,"Img","✅ Copied!");try{dyFlow[type].copied=true;renderFlow()}catch(e){}msg.textContent="✓ "+type.toUpperCase()+" image copied. Press Ctrl+V now."});
}
function dyDownloadCSV(type){
  const d=dyState[type];if(!d)return alert("Upload the "+type.toUpperCase()+" CSV first.");
  const S=dyStats(d),q=v=>'"'+String(v).replace(/"/g,'""')+'"',L=[];
  L.push(["Time to get response (s)",...d.gws,"Grand Total"].map(q).join(","));
  S.buckets.forEach(b=>{let t=0;const r=d.gws.map(g=>{const n=(d.cnt[b]||{})[g]||0;t+=n;return n||""});L.push([b,...r,t].map(q).join(","))});
  L.push(["Grand Total",...d.gws.map(g=>S.tot[g]),S.grand].map(q).join(","));
  L.push(["% Delayed",...d.gws.map(g=>S.pct(S.del[g],S.tot[g])+"%"),S.pct(S.gdel,S.grand)+"%"].map(q).join(","));
  const dt=d.times.length?d.times[0]:new Date(),p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23"}).formatToParts(dt).map(x=>[x.type,x.value])),name="Delay_Report_"+type.toUpperCase()+"_"+p.year+p.month+p.day+"_"+p.hour+".csv";
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+L.join("\r\n")],{type:"text/csv"}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1200);dyMark(type,"Csv","✓ CSV Downloaded");
}

/* ---------------- MNP STATUS REPORT (Nagios) ---------------- */
const mp$=id=>document.getElementById(id);let mpLast=null;
function mpSnap(dt){const c=[];for(let o=-1;o<=1;o++){[9,18].forEach(h=>c.push(new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()+o,h,0,0)))}return c.sort((a,b)=>Math.abs(a-dt)-Math.abs(b-dt))[0]}
function mpSlotLabel(s){const m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return String(s.getDate()).padStart(2,"0")+" "+m[s.getMonth()]+" "+s.getFullYear()+", "+(s.getHours()===9?"09:00 AM":"06:00 PM")}
function mpToMB(v,u){v=Number(v);u=String(u).toUpperCase();return u==="GB"?v*1024:u==="TB"?v*1048576:u==="KB"?v/1024:v}
function mpNum(n){return Math.round(n).toLocaleString("en-US")}
function mpParse(raw){
  const re=/^(.*?)\s*\b(OK|WARNING|CRITICAL|UNKNOWN|PENDING)\s+(\d{2})-(\d{2})-(\d{4})\s+(\d{2}:\d{2}:\d{2})\s+(.*)$/i,svcWord=/disk|memory|swap|ping|http|ssh|cpu|load|proc|user|zombie|ntp|dns|smtp|snmp|tcp|port|uptime|filesystem/i;
  let host="",pend=[],svc="",out=[],skipped=0;
  raw.split(/\r?\n/).map(l=>l.replace(/\u00a0/g," ").trim()).forEach(line=>{
    if(!line||line==="...")return;
    const m=line.match(re);
    if(!m){pend.push(line);return}
    const pre=m[1].split(/\t+|\s{2,}/).map(x=>x.trim()).filter(Boolean),names=pend.concat(pre);pend=[];
    if(names.length>=2){host=names[names.length-2];svc=names[names.length-1]}
    else if(names.length===1){if(svcWord.test(names[0]))svc=names[0];else{host=names[0];svc=""}}
    const [h,mi,s]=m[6].split(":").map(Number),ts=new Date(Number(m[5]),Number(m[3])-1,Number(m[4]),h,mi,s);
    const info=m[7].replace(/^\d+d\s+\d+h\s+\d+m\s+\d+s\s+\d+\/\d+\s+/,"");
    const type=/disk|filesystem|partition/i.test(svc)?"Disk":/mem/i.test(svc)?"Memory":/swap/i.test(svc)?"Swap":null;
    if(!type||!host){skipped++;return}
    let det=null;
    if(type==="Disk"){const parts=[],r=/(\/\S*|[A-Za-z]:\\?\S*)\s+(\d+(?:\.\d+)?)\s*(MB|GB|KB|TB)\s*\((\d+(?:\.\d+)?)%/gi;let x;while((x=r.exec(info)))if(Number(x[4])<=20)parts.push(x[1]+" — "+mpNum(mpToMB(x[2],x[3]))+" MB free ("+x[4]+"%)");if(!parts.length){skipped++;return}det=parts}
    else if(type==="Memory"){let pct=(info.match(/(\d+(?:\.\d+)?)%\s*used/i)||[])[1];const fr=(info.match(/(\d+(?:\.\d+)?)%\s*free/i)||[])[1];if(pct==null&&fr!=null)pct=100-Number(fr);const mb=(info.match(/Using\s+(\d+(?:\.\d+)?)\s*(MB|GB)/i)||[]);det=[(mb[1]?mpNum(mpToMB(mb[1],mb[2]))+" MB used":"Used n/a")+(pct!=null?" ("+Math.round(pct)+"%)":"")]}
    else{let pct=(info.match(/(\d+(?:\.\d+)?)%\s*free/i)||[])[1];const mb=(info.match(/\(\s*(\d+(?:\.\d+)?)\s*(MB|GB)\s*out of/i)||info.match(/free\D{0,12}(\d+(?:\.\d+)?)\s*(MB|GB)/i)||[]);det=[(mb[1]?mpNum(mpToMB(mb[1],mb[2]))+" MB free":"Free n/a")+(pct!=null?" ("+Math.round(pct)+"%)":"")]}
    out.push({host,type,ts,slot:mpSnap(ts),det});
  });
  const map=new Map();out.forEach(e=>{const k=e.slot.getTime()+"|"+e.host.toLowerCase()+"|"+e.type,p=map.get(k);if(!p||e.ts>=p.ts)map.set(k,e)});
  return {entries:[...map.values()],skipped,dups:out.length-map.size};
}
function mpGenerate(){
  const raw=mp$("mpInput").value;if(!raw.trim())return alert("Paste the raw Nagios data first.");
  const r=mpParse(raw);if(!r.entries.length){mp$("mpOut").innerHTML='<div class="file-status">No Disk (≤ 20% free), Memory or Swap entries found in the pasted data.</div>';mpLast=null;return}
  const rank={Disk:0,Memory:1,Swap:2},slots=new Map();r.entries.forEach(e=>{const k=e.slot.getTime();(slots.get(k)||slots.set(k,{slot:e.slot,items:[]}).get(k)).items.push(e)});
  const list=[...slots.values()].sort((a,b)=>a.slot-b.slot);let txt="",html='<div class="mp-report"><div class="dy-head"><img class="dy-logo" src="'+LOGO_SRC+'" alt="Infozillion Teletech BD logo"><div><strong>INFOZILLION TELETECH BD LTD.</strong><span>SERVICE ASSURANCE DEPARTMENT</span></div></div><h2>MNP Status Report</h2>';
  list.forEach(s=>{s.items.sort((a,b)=>a.host.localeCompare(b.host)||rank[a.type]-rank[b.type]);txt+=(txt?"\n":"")+"MNP Status Report — "+mpSlotLabel(s.slot)+"\n";html+='<div class="mp-slot">'+r9Esc(mpSlotLabel(s.slot))+'</div><div class="dy-scroll"><table class="dy-table mp-table"><thead><tr><th>Host</th><th>Service</th><th>Details</th></tr></thead><tbody>';
    s.items.forEach(e=>{txt+="\n"+e.host+" | "+e.type+" | "+e.det.join(" ; ");html+="<tr><th>"+r9Esc(e.host)+"</th><td>"+e.type+"</td><td>"+e.det.map(r9Esc).join("<br>")+"</td></tr>"});txt+="\n";html+="</tbody></table></div>"});
  html+="</div>";mpLast=txt.trim();mp$("mpOut").innerHTML=html;
  mp$("mpMsg").textContent="✓ "+r.entries.length+" entr"+(r.entries.length===1?"y":"ies")+" · "+r.dups+" duplicate(s) merged · "+r.skipped+" skipped (other services / disks above 20% free).";
  ["mpCopyTxt","mpCopyImg"].forEach(id=>{const b=mp$(id);if(b&&b.dataset.o){b.textContent=b.dataset.o;b.classList.remove("done")}});
  try{logActivity("MNP Status report generated")}catch(e){}
}
function mpClear(){mp$("mpInput").value="";mp$("mpOut").innerHTML='<div class="file-status">Paste Nagios data and click Generate Report.</div>';mp$("mpMsg").textContent="";mpLast=null}
function mpDone(id,l){const b=mp$(id);if(!b.dataset.o)b.dataset.o=b.textContent;b.textContent=l;b.classList.add("done")}
function mpCopyText(){if(!mpLast)return alert("Generate the report first.");copyTextSmart(mpLast).then(ok=>{if(ok)mpDone("mpCopyTxt","✅ Copied!");else alert("Could not copy text.")})}
function mpCopyImage(){return itblCopyReport("MNP Status",mp$("mpOut"),null,()=>mpDone("mpCopyImg","✅ Copied!"))}
function mpDownload(){if(!mpLast)return alert("Generate the report first.");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([mpLast],{type:"text/plain"}));a.download="MNP_Status_Report.txt";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800)}
function mpInit(){const t=mp$("mpInput");if(t&&!t.dataset.k){t.dataset.k=1;t.addEventListener("keydown",e=>{if(e.ctrlKey&&e.key==="Enter"){e.preventDefault();mpGenerate()}})}}

/* ---------------- A2P Error Analysis (Word / Excel / PDF — read + auto-save) ---------------- */
const A2P_DB="itbl-a2pfaq-v1",A2P_ST="docs";let a2pOpenId=null,a2pUrl=null;
function a2pDb(){return new Promise((res,rej)=>{if(!window.indexedDB)return rej(Error("IndexedDB is not supported."));const q=indexedDB.open(A2P_DB,1);q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains(A2P_ST))q.result.createObjectStore(A2P_ST,{keyPath:"id"})};q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
async function a2pAll(){const db=await a2pDb();const r=await new Promise((res,rej)=>{const q=db.transaction(A2P_ST).objectStore(A2P_ST).getAll();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>rej(q.error)});db.close();return r.sort((a,b)=>b.savedAt-a.savedAt)}
async function a2pPut(it){const db=await a2pDb();await new Promise((res,rej)=>{const tx=db.transaction(A2P_ST,"readwrite");tx.objectStore(A2P_ST).put(it);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});db.close()}
async function a2pDel(id){const db=await a2pDb();await new Promise((res,rej)=>{const tx=db.transaction(A2P_ST,"readwrite");tx.objectStore(A2P_ST).delete(id);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});db.close()}
function a2pClean(html){const t=document.createElement("template");t.innerHTML=html;t.content.querySelectorAll("script,iframe,object,embed,link,style").forEach(n=>n.remove());t.content.querySelectorAll("*").forEach(n=>[...n.attributes].forEach(a=>{if(/^on/i.test(a.name)||/^\s*javascript:/i.test(a.value))n.removeAttribute(a.name)}));return t.innerHTML}
async function a2pConvert(file){
  const ext=(file.name.split(".").pop()||"").toLowerCase(),buf=await file.arrayBuffer();let html="",kind=ext;
  if(ext==="docx"){await loadLib("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js",()=>window.mammoth);html=a2pClean((await mammoth.convertToHtml({arrayBuffer:buf})).value)}
  else if(ext==="csv"){const rows=r9ParseCSV(await file.text());html='<div class="dy-scroll"><table>'+rows.slice(0,5000).map((r,i)=>"<tr>"+r.map(c=>(i?"<td>":"<th>")+escapeHTML(c)+(i?"</td>":"</th>")).join("")+"</tr>").join("")+"</table></div>"}
  else if(["xlsx","xls"].includes(ext)){await loadLib("https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js",()=>window.XLSX);const wb=XLSX.read(buf,{type:"array"});html=wb.SheetNames.map(n=>'<h3 class="a2p-sheet">'+escapeHTML(n)+'</h3><div class="dy-scroll">'+a2pClean(XLSX.utils.sheet_to_html(wb.Sheets[n],{header:"",footer:""}))+"</div>").join("")}
  else if(ext==="pdf"){html=""}
  else if(ext==="doc"){html='<p class="small-note">Old .doc format cannot be previewed in the browser. Save it as .docx for reading, or use Download.</p>'}
  else throw Error("Unsupported file type: ."+ext+" (use Word .docx, Excel .xlsx/.xls/.csv or PDF)");
  const tmp=document.createElement("div");tmp.innerHTML=html;return {kind,html,text:tmp.textContent.replace(/\s+/g," ").trim()};
}
function a2pUploadFiles(files){
  files=[...files];if(!files.length)return;
  needPerm(async()=>{
    const st=mp$("a2pStatus");let ok=0;
    for(const f of files){
      try{st.textContent="⏳ Reading "+f.name+" ("+fmtSize(f.size)+")…";const c=await a2pConvert(f);const it={id:"a2p_"+Date.now()+"_"+Math.random().toString(36).slice(2,7),name:f.name,kind:c.kind,size:f.size,blob:f,html:c.html,text:c.text,savedAt:Date.now()};await a2pPut(it);a2pOpenId=it.id;ok++}
      catch(e){alert("A2P Error Analysis — "+f.name+": "+e.message)}
    }
    st.innerHTML=ok?'<span class="a2p-up">✅ Uploaded — '+ok+' file(s) read and auto-saved in this browser.</span>':'⚠ Nothing was uploaded.';await a2pRender();if(a2pOpenId)a2pView(a2pOpenId);
  });
  mp$("a2pFile").value="";
}
async function a2pRender(){
  const list=mp$("a2pList");if(!list)return;const q=((mp$("a2pSearch")||{}).value||"").trim().toLowerCase();let items=[];
  try{items=await a2pAll()}catch(e){list.innerHTML='<div class="file-status">Storage unavailable: '+escapeHTML(e.message)+"</div>";return}
  const f=items.filter(x=>!q||x.name.toLowerCase().includes(q)||(x.text||"").toLowerCase().includes(q)),ic={docx:"📄",doc:"📄",xlsx:"📊",xls:"📊",csv:"📊",pdf:"📕"};
  list.innerHTML=f.length?f.map(x=>'<div class="a2p-item'+(x.id===a2pOpenId?" on":"")+'" onclick="a2pView(\''+x.id+'\')"><span class="a2p-ic">'+(ic[x.kind]||"📎")+'</span><span class="a2p-nm"><b>'+escapeHTML(x.name)+'</b> '+(x.builtin?'<span class="trk-tag">📌 Permanent</span>':'<span class="trk-tag">✓ Uploaded</span>')+'<small>'+fmtSize(x.size)+(x.builtin?" · built-in · opens automatically":" · saved "+new Date(x.savedAt).toLocaleString())+'</small></span>'+(x.builtin?'':'<button class="btn small secondary" title="Download" onclick="event.stopPropagation();a2pDownload(\''+x.id+'\')">↓</button>')+(x.builtin?'':'<button class="btn small secondary" title="Delete" onclick="event.stopPropagation();a2pRemove(\''+x.id+'\')">🗑</button>')+'</div>').join(""):'<div class="file-status">'+(items.length?"No matching file.":"No A2P Error Analysis file yet. Upload a Word, Excel or PDF file — it is read and saved automatically.")+"</div>";
}
async function a2pView(id){
  const box=mp$("a2pViewer");a2pOpenId=id;if(a2pUrl){URL.revokeObjectURL(a2pUrl);a2pUrl=null}
  const it=(await a2pAll()).find(x=>x.id===id);if(!it){box.innerHTML="";return}
  let body;if(it.kind==="pdf"){a2pUrl=URL.createObjectURL(new Blob([it.blob],{type:"application/pdf"}));body='<iframe class="a2p-pdf" src="'+a2pUrl+'" title="'+escapeHTML(it.name)+'"></iframe>'}else body='<div class="a2p-doc">'+(it.html||'<p class="small-note">No readable content.</p>')+"</div>";
  box.innerHTML='<div class="a2p-vh"><b>'+escapeHTML(it.name)+'</b><span class="small-note" style="margin:0">'+fmtSize(it.size)+(it.builtin?" · 📌 permanent":" · auto-saved ✓")+"</span></div>"+body;
  const q=((mp$("a2pSearch")||{}).value||"").trim();if(q&&it.kind!=="pdf")a2pHighlight(box.querySelector(".a2p-doc"),q);
  a2pRender();
}
function a2pHighlight(root,q){if(!root||!q)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),hits=[];let n;while((n=w.nextNode()))if(n.nodeValue.toLowerCase().includes(q.toLowerCase()))hits.push(n);hits.forEach(n=>{const s=n.nodeValue,i=s.toLowerCase().indexOf(q.toLowerCase()),sp=document.createElement("span");sp.innerHTML=escapeHTML(s.slice(0,i))+"<mark>"+escapeHTML(s.slice(i,i+q.length))+"</mark>"+escapeHTML(s.slice(i+q.length));n.replaceWith(...sp.childNodes)});const m=root.querySelector("mark");if(m)m.scrollIntoView({block:"center"})}
async function a2pDownload(id){const it=(await a2pAll()).find(x=>x.id===id);if(!it||it.builtin)return;const a=document.createElement("a");a.href=URL.createObjectURL(it.blob);a.download=it.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
function a2pRemove(id){if(id==="a2p_builtin_cpans")return alert("This PDF is permanently built in and cannot be deleted.");needPerm(async()=>{if(!confirm("Delete this file from A2P Error Analysis?"))return;await a2pDel(id);if(a2pOpenId===id){a2pOpenId=null;mp$("a2pViewer").innerHTML=""}await a2pRender()})}
async function a2pInit(){const z=mp$("a2pDrop");if(z&&!z.dataset.k){z.dataset.k=1;["dragover","dragenter"].forEach(ev=>z.addEventListener(ev,e=>{e.preventDefault();z.classList.add("on")}));["dragleave","drop"].forEach(ev=>z.addEventListener(ev,e=>{e.preventDefault();z.classList.remove("on")}));z.addEventListener("drop",e=>a2pUploadFiles(e.dataTransfer.files))}await a2pRender();if(!a2pOpenId){const l=await a2pAll().catch(()=>[]);if(l[0])a2pView(l[0].id)}}

/* hook new pages into navigation */
const _showPageV1=showPage;showPage=function(key){_showPageV1(key);if(key==="delay")dyInitPage();if(key==="mnp")mpInit();if(key==="a2pfaq")a2pInit();};
window.addEventListener("load",()=>{try{dyInitPage()}catch(e){}});

/* ---------------- Dashboard: Delay Report graph (short) ---------------- */
function dyDashChart(){
  const rows=[];["mno","iptsp"].forEach(t=>{const d=dyState[t];if(!d)return;const S=dyStats(d);d.gws.forEach(g=>{if(S.tot[g])rows.push({l:g+" ("+t.toUpperCase()+")",v:S.pct(S.del[g],S.tot[g]),n:S.del[g]})})});
  if(!rows.length)return NODATA;
  rows.sort((a,b)=>b.v-a.v||b.n-a.n);
  return '<div class="small-note" style="margin:0 0 6px">% of requests delayed (≥ '+dyCfg().threshold+'s)</div>'+cols(rows.slice(0,8).map(x=>({l:x.l,v:x.v,c:x.v>=dyCfg().highPct?"#ea580c":"#16a34a"})));
}
const _dyRenderV1=dyRender;dyRender=function(t,g){_dyRenderV1(t,g);try{renderGraphs()}catch(e){}};

</script>
<script>
/* previews fit inside one screen by default; zoom buttons enlarge them */
const PV_FIT_IDS=["r1MnoPreview","r1IptspPreview","r9MnoPreview","r9IptspPreview","dyMnoPreview","dyIptspPreview","mpOut","mnoReport","iptspReport"];
const pvBox=id=>{const e=document.getElementById(id);return e&&/Report$/.test(id)?e.parentElement:e};
function fitPreview(id){
  const el=pvBox(id);if(!el||(el.dataset.pzZ&&el.dataset.pzZ!=="1"))return;el.style.zoom="";
  const rep=el.querySelector(".report,.dy-report,.mp-report");if(!rep||!el.offsetParent||!el.clientWidth)return;
  const natW=Math.max(rep.scrollWidth,...[...rep.querySelectorAll("table")].map(t=>t.offsetWidth+56)),natH=el.scrollHeight;
  const z=Math.min(1,el.clientWidth/natW,(window.innerHeight-130)/natH);
  if(z<0.995)el.style.zoom=Math.max(0.35,z).toFixed(3);
}
function fitAll(){PV_FIT_IDS.forEach(fitPreview)}
let _fitT=0;const fitSoon=()=>{cancelAnimationFrame(_fitT);_fitT=requestAnimationFrame(fitAll)};
PV_FIT_IDS.forEach(id=>{const el=pvBox(id);if(el)new MutationObserver(fitSoon).observe(el,{childList:true,subtree:true})});
window.addEventListener("resize",fitSoon);
/* capture images at natural size */
if(typeof itblCaptureReport==="function"){const cap=itblCaptureReport;itblCaptureReport=async function(el,preview){if(preview)preview.style.zoom="";try{return await cap.apply(this,arguments)}finally{fitSoon()}}}
const _showPageFit=showPage;showPage=function(k){_showPageFit(k);setTimeout(fitAll,60)};
const _tabFit=switchReportTab;switchReportTab=function(){const r=_tabFit.apply(this,arguments);setTimeout(fitAll,60);return r};

</script>
<style>
/* ===== Report Preview zoom (9xxx / 1xxx / Delay / DLR) ===== */
.pz-viewport{position:relative;overflow:auto;max-width:100%}
.pz-viewport.pz-on{cursor:grab;-webkit-user-select:none;user-select:none}
.pz-viewport.pz-drag{cursor:grabbing}
.pz-tools{margin-left:auto;display:inline-flex;align-items:center;gap:4px;font-weight:700}
.pz-tools button{min-width:30px;padding:3px 9px;font-size:13px;line-height:1.2;cursor:pointer}
.pz-tools .pz-pct{min-width:52px;font-size:12px}
.pz-hint{font-size:10px;color:#64748b;font-weight:600;margin-right:6px}
section.card.pz-full{position:fixed!important;inset:0;z-index:99999;margin:0!important;border-radius:0;display:flex;flex-direction:column;background:#fff;overflow:hidden}
section.card.pz-full .pz-viewport{flex:1;min-height:0;max-height:none!important}
@media(max-width:600px){.pz-hint{display:none}}
/* ===== Login gate + Profile Settings ===== */
html.itbl-locked .app{display:none!important}
#itblAuth{position:fixed;inset:0;z-index:100000;background:linear-gradient(135deg,#f5f3ec,#e6efe3);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto}
#itblAuth .au-card{background:#fff;border:2px solid #15803d;border-radius:14px;padding:24px 26px;width:min(94vw,400px);box-shadow:0 10px 40px rgba(0,0,0,.18)}
#itblAuth .au-logo{display:block;margin:0 auto 10px;height:56px;max-width:220px;object-fit:contain}
#itblAuth h2{margin:0 0 4px;text-align:center;font-size:20px;color:#111}
#itblAuth .au-sub{text-align:center;color:#555;font-size:12.5px;margin:0 0 14px}
#itblAuth label{display:block;font-size:12px;font-weight:700;margin:10px 0 4px;color:#111}
#itblAuth input[type=text],#itblAuth input[type=email],#itblAuth input[type=tel],#itblAuth input[type=password]{width:100%;box-sizing:border-box;padding:10px;border:1px solid #bdb9aa;border-radius:8px;font-size:14px}
#itblAuth .au-msg{min-height:18px;margin:10px 0 2px;font-size:12.5px;color:#b91c1c}#itblAuth .au-msg.ok{color:#166534}
#itblAuth .au-btn{width:100%;margin-top:10px;padding:11px;border:0;border-radius:8px;background:#15803d;color:#fff;font-weight:800;font-size:14px;cursor:pointer}
#itblAuth .au-btn.sec{background:#fff;color:#15803d;border:1.5px solid #15803d}
#itblAuth .au-btn:disabled{opacity:.6;cursor:wait}
#itblAuth .au-link{background:none;border:0;color:#15803d;font-weight:700;cursor:pointer;font-size:12.5px;padding:4px 0;text-decoration:underline}
#itblAuth .au-row{display:flex;justify-content:space-between;align-items:center;margin-top:8px;gap:8px;flex-wrap:wrap}
#itblAuth .au-row label{margin:0;font-weight:600;display:flex;gap:6px;align-items:center}
#itblAuth .au-or{text-align:center;font-size:11px;color:#777;margin:10px 0 0}
.user-chip{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700}
.user-chip .btn{padding:5px 10px;font-size:12px}
.pf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
.pf-code{background:#111;color:#d1fae5;font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;padding:12px;border-radius:8px;max-height:260px;overflow:auto;white-space:pre;margin:8px 0}
.pf-out{background:#f8fafc;border:1px solid #d6d3c8;border-radius:8px;padding:10px;font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;word-break:break-all;min-height:40px;margin-top:8px}
.pf-out.ok{border-color:#16a34a;background:#f0fdf4}.pf-out.bad{border-color:#dc2626;background:#fef2f2}
.pf-msg{min-height:18px;font-size:12.5px;margin:6px 0;color:#b91c1c}.pf-msg.ok{color:#166534}
.pf-field label{display:block;font-size:12px;font-weight:700;margin:8px 0 3px}.pf-field input,.pf-field select{width:100%;box-sizing:border-box;padding:8px;border:1px solid #bdb9aa;border-radius:7px;font-size:13px}

/* 9xxx header: "Column Labels" starts right after "Count of" (no centred blank gap) */
#page-r9 .report th.r9-cl{text-align:left!important}
.r9-anom{color:#b45309;font-weight:900}
.x1-status.x1-anom{color:#9a3412;background:#ffedd5;display:inline-block;line-height:1.6}
/* DLR card: light-green header (no yellow), logo on the left */
#mnoReport th,#iptspReport th{background:#d9f2e0!important}
#mnoReport .report-header,#iptspReport .report-header{justify-content:flex-start;gap:16px}
</style>
<script>
(function(){
  const LV=[0.5,0.75,1,1.25,1.5,2,2.5,3,4],inst=[];
  const ids=["r9MnoPreview","r9IptspPreview","r1MnoPreview","r1IptspPreview","dyMnoPreview","dyIptspPreview"];
  const boxes=ids.map(i=>document.getElementById(i));
  ["mnoReport","iptspReport"].forEach(i=>{const r=document.getElementById(i);if(r&&r.parentElement)boxes.push(r.parentElement)});
  function make(box){
    if(!box||box.dataset.pz)return;const card=box.closest("section.card"),title=card&&card.querySelector(".card-title");if(!card||!title)return;
    box.dataset.pz="1";
    const vp=document.createElement("div");vp.className="pz-viewport";box.parentNode.insertBefore(vp,box);vp.appendChild(box);
    const o={z:1,w:null,box,vp,card};
    const tools=document.createElement("span");tools.className="pz-tools";
    tools.innerHTML='<span class="pz-hint">Double-click preview to zoom</span><button type="button" class="btn small secondary" data-a="out" title="Zoom out">−</button><button type="button" class="btn small secondary pz-pct" data-a="reset" title="Fit to page">Fit</button><button type="button" class="btn small secondary" data-a="in" title="Zoom in">+</button><button type="button" class="btn small secondary" data-a="full" title="Full screen (Esc to close)">⛶</button>';
    title.appendChild(tools);o.pct=tools.querySelector(".pz-pct");o.fullBtn=tools.querySelector('[data-a="full"]');
    o.apply=function(z,silent,px,py){
      z=Math.max(LV[0],Math.min(LV[LV.length-1],z));
      let fx=0,fy=0;if(!silent&&px!=null){fx=(vp.scrollLeft+px)/Math.max(1,vp.scrollWidth);fy=(vp.scrollTop+py)/Math.max(1,vp.scrollHeight)}
      const st=box.style;
      if(z===1){["zoom","width","max-width","min-width","overflow"].forEach(k=>st.removeProperty(k));o.w=null;vp.classList.remove("pz-on")}
      else{if(o.w==null)o.w=Math.max(280,vp.clientWidth);st.setProperty("zoom",z,"important");st.setProperty("width",o.w+"px","important");st.setProperty("max-width","none","important");st.setProperty("min-width","0","important");st.setProperty("overflow","visible","important");vp.classList.add("pz-on")}
      o.z=z;box.dataset.pzZ=String(z);o.pct.textContent=z===1?"Fit":Math.round(z*100)+"%";if(z===1&&!silent&&typeof fitSoon==="function")fitSoon();
      vp.style.maxHeight=(z>1&&!card.classList.contains("pz-full"))?"78vh":"";
      if(!silent&&px!=null){vp.scrollLeft=fx*vp.scrollWidth-px;vp.scrollTop=fy*vp.scrollHeight-py}
    };
    const step=d=>{let i=LV.findIndex(v=>v>=o.z-1e-6);if(i<0)i=LV.length-1;if(LV[i]!==o.z&&d<0)i=Math.min(i+1,LV.length-1);o.apply(LV[Math.max(0,Math.min(LV.length-1,i+d))])};
    tools.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.a;
      if(a==="in")step(1);else if(a==="out")step(-1);else if(a==="reset")o.apply(1);else if(a==="full")toggleFull(o)});
    vp.addEventListener("dblclick",e=>{if(e.target.closest("button,a,input,select,textarea"))return;const r=vp.getBoundingClientRect();
      const px=e.clientX-r.left,py=e.clientY-r.top;
      if(o.z>1.01){o.apply(1,false,px,py)}else{o.apply(2,false,px,py)}
      try{getSelection().removeAllRanges()}catch(_){}});
    vp.addEventListener("wheel",e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();const r=vp.getBoundingClientRect();
      const i=LV.findIndex(v=>v>=o.z-1e-6),n=Math.max(0,Math.min(LV.length-1,(i<0?LV.length-1:i)+(e.deltaY<0?1:-1)));o.apply(LV[n],false,e.clientX-r.left,e.clientY-r.top)},{passive:false});
    let drag=null;
    vp.addEventListener("pointerdown",e=>{if(o.z<=1.01||e.pointerType!=="mouse"||e.button!==0)return;drag={x:e.clientX,y:e.clientY,l:vp.scrollLeft,t:vp.scrollTop};vp.classList.add("pz-drag")});
    window.addEventListener("pointermove",e=>{if(!drag)return;vp.scrollLeft=drag.l-(e.clientX-drag.x);vp.scrollTop=drag.t-(e.clientY-drag.y)});
    window.addEventListener("pointerup",()=>{drag=null;vp.classList.remove("pz-drag")});
    inst.push(o);
  }
  function toggleFull(o){
    const on=!o.card.classList.contains("pz-full");
    inst.forEach(x=>{if(x!==o&&x.card.classList.contains("pz-full")){x.card.classList.remove("pz-full");x.fullBtn.textContent="⛶";x.apply(1)}});
    o.card.classList.toggle("pz-full",on);o.fullBtn.textContent=on?"✕":"⛶";document.body.style.overflow=on?"hidden":"";
    o.apply(1);
  }
  document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const o=inst.find(x=>x.card.classList.contains("pz-full"));if(o)toggleFull(o)});
  boxes.forEach(make);

  /* Copy Image must capture the report at 100% — reset zoom during capture, then restore */
  function withNoZoom(fn){return async function(){
    const saved=inst.map(i=>i.z);inst.forEach(i=>i.apply(1,true));
    try{return await fn.apply(this,arguments)}finally{inst.forEach((i,k)=>{if(saved[k]!==1)i.apply(saved[k],true)})}}}
  ["r9CopyImage","r1CopyImage","dyCopyImage"].forEach(n=>{if(typeof window[n]==="function")window[n]=withNoZoom(window[n])});
  /* Full-image capture: remove every clipping / zoom / height limit around the cloned report so nothing is cut off */
  function unclip(doc,cl,opts){
    if(!cl||!cl.style)return;const imp=(x,k,v)=>x.style.setProperty(k,v,"important");
    try{if(!opts.width&&cl.scrollWidth>cl.offsetWidth+1)imp(cl,"width",cl.scrollWidth+"px")}catch(_){}
    let n=cl;
    while(n&&n.nodeType===1&&n!==doc.documentElement){
      imp(n,"overflow","visible");imp(n,"max-height","none");imp(n,"zoom","1");
      if(n!==cl&&n.tagName!=="BODY")imp(n,"height","auto");
      if(n.classList&&n.classList.contains("pz-full")){imp(n,"position","static");imp(n,"display","block")}
      n=n.parentElement;
    }
  }
  if(typeof window.html2canvas==="function"){const h=window.html2canvas;let busy=0;
    window.html2canvas=function(el,opts){
      opts=Object.assign({},opts||{});const uo=opts.onclone;
      let natW=0;
      const measure=()=>{ /* starting width: report incl. wide tables hidden inside scroll boxes */
        try{const b=el.getBoundingClientRect();let w=Math.max(b.width,el.scrollWidth);
          el.querySelectorAll("*").forEach(c=>{const r=c.getBoundingClientRect();if(r.width&&r.right-b.left>w)w=r.right-b.left});
          natW=Math.ceil(w)+2;
          if(natW>b.width+2||opts.width){
            /* let html2canvas take the final size from the cloned report itself (set below) */
            delete opts.width;delete opts.height;opts.windowWidth=Math.max(opts.windowWidth||0,document.documentElement.clientWidth,natW+300)}
        }catch(_){}};
      opts.onclone=function(doc,cl){if(typeof uo==="function"){try{uo.apply(this,arguments)}catch(_){}}
        const c=cl||el;if(!c||!c.style)return;
        unclip(doc,c,opts);
        if(natW){
          const imp=(k,v)=>c.style.setProperty(k,v,"important");
          imp("width",natW+"px");imp("min-width",natW+"px");imp("max-width","none");imp("box-sizing","border-box");
          /* grow until nothing inside the cloned report sticks out on the right */
          for(let k=0;k<4;k++){
            try{const b=c.getBoundingClientRect();let w=Math.max(b.width,c.scrollWidth);
              c.querySelectorAll("*").forEach(x=>{const r=x.getBoundingClientRect();if(r.width&&r.right-b.left>w)w=r.right-b.left});
              w=Math.ceil(w)+4;if(w<=b.width+1)break;imp("width",w+"px");imp("min-width",w+"px")}catch(_){break}
          }
        }};
      if(busy){measure();return h.call(this,el,opts)}busy++;
      const saved=inst.map(i=>i.z);inst.forEach(i=>i.apply(1,true));measure();
      const rest=()=>{busy--;inst.forEach((i,k)=>{if(saved[k]!==1)i.apply(saved[k],true)})};
      const p=h.call(this,el,opts);p.then(rest,rest);return p};
    Object.keys(h).forEach(k=>{window.html2canvas[k]=h[k]})}
})();
</script>


<script>
/* ===== v3: auto-generate on upload, green Generate button ===== */
(function(){
  const q=sel=>document.querySelector(sel),sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const T=[
    {inp:"mnoFile",btn:"button[onclick=\"generateReport('mno')\"]",run:()=>generateReport("mno"),err:()=>/^Error/i.test((q("#message")||{}).textContent||"")},
    {inp:"iptspFile",btn:"button[onclick=\"generateReport('iptsp')\"]",run:()=>generateReport("iptsp"),err:()=>/^Error/i.test((q("#message")||{}).textContent||"")},
    {inp:"httpFile",btn:"button[onclick=\"generateHTTPReport()\"]",run:()=>generateHTTPReport(),err:()=>/error|invalid|no .*found/i.test((q("#httpMessage")||{}).textContent||"")&&!/generated/i.test((q("#httpMessage")||{}).textContent||"")},
    {inp:"r9MnoFile",btn:"button[onclick=\"r9Generate('mno')\"]",st:()=>r9State.mno,run:()=>r9Generate("mno")},
    {inp:"r9IptspFile",btn:"button[onclick=\"r9Generate('iptsp')\"]",st:()=>r9State.iptsp,run:()=>r9Generate("iptsp")},
    {inp:"r1MnoFile",btn:"#r1MnoGenerateBtn",st:()=>r1State.mno,run:()=>r1Generate("mno")},
    {inp:"r1IptspFile",btn:"#r1IptspGenerateBtn",st:()=>r1State.iptsp,run:()=>r1Generate("iptsp")},
    {inp:"dyMnoFile",btn:"button[onclick=\"dyGenerate('mno')\"]",st:()=>dyState.mno,run:()=>dyGenerate("mno")},
    {inp:"dyIptspFile",btn:"button[onclick=\"dyGenerate('iptsp')\"]",st:()=>dyState.iptsp,run:()=>dyGenerate("iptsp")}
  ];
  const mark=(t,on)=>{const b=q(t.btn);if(b)b.classList.toggle("gen-done",!!on)};
  async function waitFor(fn,ms){const t0=Date.now();while(Date.now()-t0<ms){if(fn())return true;await sleep(40)}return false}
  document.addEventListener("change",async e=>{
    const t=T.find(x=>x.inp===(e.target&&e.target.id));if(!t)return;
    mark(t,false);if(!e.target.files||!e.target.files[0])return;
    const prev=t.st?t.st():null;
    if(t.st){if(!await waitFor(()=>{const v=t.st();return v&&v!==prev},60000))return}else await sleep(30);
    try{await t.run()}catch(err){console.warn("auto-generate failed",err);return}
    await sleep(60);if(t.err&&t.err())return;mark(t,true);
  },true);
  document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button");if(!b)return;const t=T.find(x=>{const el=q(x.btn);return el===b});if(!t)return;setTimeout(()=>{if(!(t.err&&t.err()))mark(t,true)},700)},true);
})();

/* ===== v3: A2P Error Analysis — permanent built-in PDF ===== */
const A2P_BUILTIN_ID="a2p_builtin_cpans";
let _a2pBuiltin=null;
function a2pBuiltinItem(){
  if(_a2pBuiltin)return _a2pBuiltin;
  let D1=[["1000", "Success", "ALL CP to ANS", "N/A"], ["1001", "IP Blacklist", "ALL CP to ANS", "Is ANS receiving request from CP IP?|YES: AGG needs to communicate ANS.|NO: CP will escalate to L2 and NETWORK."], ["1002", "Invalid Username", "Send SMS, Check Delivery, Check Balance, Check CLI", "Is AGG using Correct Username?|YES: AGG needs to communicate ANS.|NO: AGG needs to communicate ANS."], ["1003", "Invalid Password", "", "Is AGG using Correct Password?|YES: AGG needs to communicate ANS.|NO: AGG needs to communicate ANS."], ["1004", "Parameter missing", "ALL CP to ANS", "Is CP sending request with valid parameters?|YES: CP will communicate ANS.|NO: CP will escalate to L2."], ["1005", "Invalid Parameter", "ALL CP to ANS", "Is CP sending request with valid parameters?|YES: CP will communicate ANS.|NO: CP will escalate to L2."], ["1006", "CLI/Masking Invalid", "Send SMS CP to ANS", "Is CP sending request with correct CLI and BILLMSISDN?|YES: AGG will communicate ANS.|NO: CP will escalate to L2."], ["1007", "Account Barred", "Send SMS, Check Delivery, Check Balance, Check CLI", "AGG will communicate ANS."], ["1008", "Insufficient Balance", "Send SMS", "AGG will communicate ANS."], ["1009", "DND User", "Send SMS", "AGG will communicate ANS."], ["1010", "Invalid MSISDN", "Send SMS", "Is CP sending request with valid MSISDN?|YES: AGG will communicate ANS.|NO: CP will escalate to L2."], ["1011", "Duplicate Transaction ID", "ALL CP to ANS", "Is CP sending request with unique clienttransid?|YES: CP will communicate ANS.|NO: CP will escalate to L2."], ["1012", "Message lengths exceed", "Send SMS", "AGG will communicate ANS."], ["1013", "No Request found", "Check Delivery (CP to ANS)", "Is operatortransid exist where operatortransid = serverReferenceCode?|YES: CP will communicate ANS.|CP will escalate to L2."], ["1014", "Delivery pending", "Send SMS", "AGG will communicate ANS. (If ANS repeatedly returns errors multiple time or shows fluctuations, CP need to contact ANS.)"], ["1015", "TPS Limit Exceeded", "Send SMS", "AGG will communicate ANS."], ["1016", "Number Barred", "Send SMS", "AGG will communicate ANS."], ["1017", "API is not allowed for user", "Send SMS, Check Delivery, Check Balance, Check CLI", "Is ANS receiving request from CP IP?|YES: AGG needs to communicate ANS.|NO: CP will escalate to L2 and NETWORK."], ["1018", "No Live Campaign", "Send SMS", "AGG will communicate ANS."], ["1019", "Messagebody Invalid", "Send SMS", "AGG will communicate ANS."], ["1020", "Internal Server Error", "ALL CP to ANS", "CP will communicate ANS."], ["1021", "CLI/Masking Already Exists", "Send CLI/SenderID", "ANS will communicate CP.|Is CLI-BILLMSISDN pair exists and active for AGG?|YES: CP will notify ANS.|NO: CP will escalate to L2."], ["1050", "Allowed campaigns limit exceeded", "Send SMS", "AGG will communicate ANS."], ["1051", "Allowed SMS quota is completed", "Send SMS", "AGG will communicate ANS."], ["1052", "Submission record not found", "DLR Callback", "Is ANS sending request with existing messageID?|YES: CP will escalate to L2.|NO: CP will communicate ANS."], ["1053", "Invalid Transaction Id", "ALL CP to ANS", "Is transaction Id valid and unique?|YES: CP will communicate ANS.|NO: CP will escalate to L2."], ["1054", "MSISDN Limit Exceeded", "Send SMS", "Is CP sending request within MSISDN limit?|YES: CP will communicate ANS.|NO: CP will escalate to L2."]],D2=[["9000", "Request successful!", "Request is processed successfully", "Request is successfully received and is in progress", "Request is processed successfully"], ["9001", "Required field missing! : {Field Name}", "Mandatory field not provided in request payload, eg: apiKey, username, password, cli etc.", "@", "@"], ["9002", "Client credentials mismatch!", "Provided client username-billMSISDN does not match with any billMSISDN entry registered in MNPSP", "@", "N/A"], ["9003", "Out of balance!", "Client balance is less than 0 or minimum balance required", "@", "N/A"], ["9004", "Insufficient balance!", "Client does not have enough balance to process the request", "Client does not have enough balance to process all of the requested destination numbers", "N/A"], ["9005", "Client not found!", "No active client found by provided master key/ secondary api key", "@", "@"], ["9006", "Invalid source IP!", "Request IP did not match with registered whitelisted IP", "@", "@"], ["9007", "Invalid bill MSISDN!", "Requested Bill MSISDN was not found in registered list", "@", "N/A"], ["9008", "Invalid CLI!", "Requested CLI- billMSISDN-apiKey mapping did not match with registered list", "@", "N/A"], ["9009", "Missing destination MSISDN!", "If no destination MSISDN is provided for broadcasting message", "@", "N/A"], ["9010", "Max limit for destination MSISDN exceeds!", "If more than 1 destination MSISDN is provided", "If more than 999 destination MSISDN is provided", "If more than 1 destination MSISDN is provided"], ["9011", "MNO server failure!", "Failed to get response from MNO", "N/A", "Failed to get response from MNO"], ["9012", "Dipping failure!", "Dipping server was unreachable or responded with malformed data", "@", "N/A"], ["9013", "Invalid Content!", "N/A", "Possible reason: 1 - Campaign id not provided (empty/null); 2 - wrong campaign id (invalid id); 3 - Campaign date not started yet; 4 - Campaign date expired; 5 - Campaign is not in approved state; 6 - content different from approved one (in dynamic) etc.", "N/A"], ["9014", "Invalid keyword!", "N/A", "Spam word detected in dynamic campaign", "N/A"], ["9015", "DND server failure!", "N/A", "DND server was unreachable or responded with malformed data", "N/A"], ["9016", "Invalid check delivery request!", "N/A", "N/A", "If no record found in SMS delivery history for given serverReference and billMsisdn/ billMsisdnSecondary"], ["9017", "Invalid check balance request!", "N/A", "N/A", "If invalid MNO short hand is provided"], ["9018", "Invalid check CLI request!", "N/A", "N/A", "If invalid MNO short hand is provided"], ["9019", "Invalid transaction type!", "If transactionType is not set to T", "If transactionType is not set to P", "N/A"], ["9020", "Invalid message type!", "If invalid messageType is provided. Possible Values: 1 - English Text, 2 - English Flash, 3 - Unicode Bangla, 4 - Unicode Flash Bangla", "@", "N/A"], ["9099", "Server failure!", "MNPSP server failure", "MNPSP server failure", "N/A"]],E=escapeHTML;
  try{const o1=JSON.parse(localStorage.getItem("itblA2pD1")||"null"),o2=JSON.parse(localStorage.getItem("itblA2pD2")||"null");if(Array.isArray(o1)&&o1.length)D1=o1;if(Array.isArray(o2)&&o2.length)D2=o2}catch(e){}
  window._a2pD1=D1;window._a2pD2=D2;
  const act=a=>a.split("|").map(x=>/^(YES|NO):/.test(x)?'<div><b>'+E(x.split(":")[0])+':</b>'+E(x.slice(x.indexOf(":")+1))+'</div>':'<div>'+E(x)+'</div>').join("");
  let h='<h3 style="margin:0 0 6px">CP ↔ ANS Error Codes (1xxx)</h3><p class="small-note" style="margin:0 0 10px">Error code, description, API it applies to, and the action points.</p><div style="overflow:auto"><table class="a2p-tbl"><thead><tr><th>Code</th><th>Error Description</th><th>Applies to API</th><th>Action Points</th></tr></thead><tbody>'+D1.map(r=>'<tr><td><b>'+r[0]+'</b></td><td>'+E(r[1])+'</td><td>'+E(r[2])+'</td><td>'+act(r[3])+'</td></tr>').join("")+'</tbody></table></div>';
  h+='<h3 style="margin:22px 0 6px">MNPSP Response Codes (9xxx)</h3><p class="small-note" style="margin:0 0 10px">Same as Transactional or Promotional means the reason is the same as the previous column.</p><div style="overflow:auto"><table class="a2p-tbl"><thead><tr><th>Code</th><th>Message</th><th>Reason (Transactional)</th><th>Reason (Promotional)</th><th>Reason (Proxy API)</th></tr></thead><tbody>'+D2.map(r=>'<tr><td><b>'+r[0]+'</b></td><td>'+E(r[1])+'</td><td>'+E(r[2])+'</td><td>'+E(r[3]==="@"?r[2]:r[3])+'</td><td>'+E(r[4]==="@"?r[2]:r[4])+'</td></tr>').join("")+'</tbody></table></div>';
  const tmp=document.createElement("div");tmp.innerHTML=h;
  _a2pBuiltin={id:A2P_BUILTIN_ID,name:"A2P Error Analysis — Error Description (CP-ANS)",kind:"docx",html:h,blob:new Blob(["<!doctype html><meta charset=utf-8>"+h],{type:"text/html"}),size:h.length,savedAt:0,text:tmp.textContent,builtin:true};
  return _a2pBuiltin;
}
(function(){
  const orig=a2pAll;
  a2pAll=async function(){let l=[];try{l=await orig()}catch(e){}return [a2pBuiltinItem()].concat(l.filter(x=>x.id!==A2P_BUILTIN_ID))};
})();
/* open the built-in PDF automatically every time the page is opened */
(function(){const sp=showPage;showPage=function(k){const r=sp.apply(this,arguments);if(k==="a2pfaq"){setTimeout(()=>{try{if(!a2pOpenId||a2pOpenId===A2P_BUILTIN_ID)a2pView(A2P_BUILTIN_ID)}catch(e){}},60)}return r}})();

/* ===== v3: MNP live counter ===== */
(function(){const g=mpGenerate;mpGenerate=function(){const r=g.apply(this,arguments);document.querySelectorAll('#page-mnp .mp2-steps span').forEach((x,i)=>x.classList.toggle('on',i===1));return r};const c1=mpCopyText,c2=mpCopyImage;mpCopyText=function(){document.querySelectorAll('#page-mnp .mp2-steps span').forEach((x,i)=>x.classList.toggle('on',i===2));return c1.apply(this,arguments)};mpCopyImage=function(){document.querySelectorAll('#page-mnp .mp2-steps span').forEach((x,i)=>x.classList.toggle('on',i===2));return c2.apply(this,arguments)}})();
function maintWmSync(){const t=document.getElementById("maintText"),w=document.getElementById("maintWm");if(t&&w)w.classList.toggle("has",!!t.value.trim())}
setInterval(maintWmSync,600);
function mp2Count(){const t=document.getElementById("mpInput"),c=document.getElementById("mp2Count");if(t&&c){const v=t.value;c.textContent=(v?v.split(/\r?\n/).length:0)+" lines · "+v.length+" chars"}}

/* ===== v3: Central Control ===== */
const CENTRAL_APPS_SCRIPT="/**\n * ITBL Central Control — Google Apps Script (Web App)  v7\n * Deploy: Extensions > Apps Script > paste > Deploy > New deployment > Web app\n *         Execute as: Me   |   Who has access: Anyone\n * Mail: owner e-mail + ADMIN_EMAIL (auto) + optional script property ALLOWED_TO (comma list) may receive codes.\n * First time: run doPost once / Deploy and click Authorize (needs 'send email').\n * After ANY change: Deploy > Manage deployments > Edit > Version: New version > Deploy.\n */\nvar VER = 7;\nvar DEFAULT_PW = 'fr';\nvar DEFAULT_SHEET_ID = '1ds7YKJJr_6doOgHAGEtLa9BotEh90_oCAI5Cpj2gUrs';\nvar KEEP_MS = 72 * 60 * 60 * 1000;\nvar CHUNK = 40000;\nvar TCOLS = ['t', 'ip', 'kind', 'local', 'location', 'isp', 'asn', 'device', 'browser', 'screen', 'bdTime'];\nvar SCOLS = ['key', 'part', 'value', 'updated'];\nvar DCOLS = ['t', 'event', 'file', 'type', 'size', 'msg', 'who', 'ip', 'bdTime'];\n\nfunction P_() { return PropertiesService.getScriptProperties(); }\nfunction pw_() { return P_().getProperty('PW') || DEFAULT_PW; }\nfunction ss_() {\n  var id = P_().getProperty('SHEET_ID') || DEFAULT_SHEET_ID;\n  if (id) return SpreadsheetApp.openById(id);\n  var a = SpreadsheetApp.getActiveSpreadsheet();\n  if (a) return a;\n  var n = SpreadsheetApp.create('ITBL Central Control');\n  P_().setProperty('SHEET_ID', n.getId());\n  return n;\n}\nfunction tab_(name, cols) {\n  var s = ss_(), t = s.getSheetByName(name);\n  if (!t) t = s.insertSheet(name);\n  var h = t.getRange(1, 1, 1, cols.length);\n  h.setNumberFormat('@');\n  var cur = h.getValues()[0].join('|');\n  if (cur !== cols.join('|')) { h.setValues([cols]); t.setFrozenRows(1); }\n  return t;\n}\nfunction out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }\n\nfunction readSettings_() {\n  var t = tab_('Settings', SCOLS), n = t.getLastRow(), map = {}, items = {};\n  if (n < 2) return items;\n  var v = t.getRange(2, 1, n - 1, 4).getValues();\n  for (var i = 0; i < v.length; i++) {\n    var k = String(v[i][0]); if (!k) continue;\n    var e = map[k] || (map[k] = { parts: [], t: '' });\n    e.parts[Number(v[i][1]) || 0] = String(v[i][2]); e.t = String(v[i][3]);\n  }\n  Object.keys(map).forEach(function (k) { items[k] = { v: map[k].parts.join(''), t: map[k].t }; });\n  return items;\n}\nfunction writeSettings_(changes) {\n  var t = tab_('Settings', SCOLS), n = t.getLastRow(), keep = [], now = new Date().toISOString();\n  if (n >= 2) {\n    var v = t.getRange(2, 1, n - 1, 4).getValues();\n    for (var i = 0; i < v.length; i++) if (!Object.prototype.hasOwnProperty.call(changes, String(v[i][0]))) keep.push(v[i]);\n  }\n  Object.keys(changes).forEach(function (k) {\n    var val = String(changes[k]);\n    if (val === '') return;\n    for (var p = 0, c = 0; p < val.length; p += CHUNK, c++) keep.push([k, c, val.substr(p, CHUNK), now]);\n  });\n  if (n >= 2) t.getRange(2, 1, n - 1, 4).clearContent();\n  if (keep.length) { var r = t.getRange(2, 1, keep.length, 4); r.setNumberFormat('@'); r.setValues(keep.map(function (x) { return [String(x[0]), String(x[1]), String(x[2]), String(x[3])]; })); }\n}\nfunction trackRows_() {\n  var t = tab_('Tracking', TCOLS), n = t.getLastRow(), rows = [], cut = Date.now() - KEEP_MS, keep = [], changed = false;\n  if (n < 2) return rows;\n  var v = t.getRange(2, 1, n - 1, TCOLS.length).getDisplayValues();\n  for (var i = 0; i < v.length; i++) {\n    var r = {}; for (var c = 0; c < TCOLS.length; c++) r[TCOLS[c]] = String(v[i][c]);\n    var ts = new Date(r.t).getTime();\n    if (isNaN(ts) || ts >= cut) { rows.push(r); keep.push(v[i]); } else changed = true;\n  }\n  if (changed) {\n    t.getRange(2, 1, n - 1, TCOLS.length).clearContent();\n    if (keep.length) { var g = t.getRange(2, 1, keep.length, TCOLS.length); g.setNumberFormat('@'); g.setValues(keep); }\n  }\n  return rows;\n}\nfunction bdFmt_(iso) {\n  var d = new Date(iso); if (isNaN(d.getTime())) d = new Date();\n  return Utilities.formatDate(d, 'Asia/Dhaka', 'dd MMM yyyy, hh:mm:ss a') + ' (BDT, UTC+6)';\n}\nfunction addTrack_(b) {\n  b.bdTime = bdFmt_(b.t);\n  var t = tab_('Tracking', TCOLS), row = t.getLastRow() + 1;\n  var g = t.getRange(row, 1, 1, TCOLS.length);\n  g.setNumberFormat('@');\n  g.setValues([TCOLS.map(function (k) { return String(b[k] == null ? '' : b[k]); })]);\n  SpreadsheetApp.flush();\n}\n\nfunction driveRows_() {\n  var t = tab_('DriveLog', DCOLS), n = t.getLastRow(), rows = [], cut = Date.now() - KEEP_MS, keep = [], changed = false;\n  if (n < 2) return rows;\n  var v = t.getRange(2, 1, n - 1, DCOLS.length).getDisplayValues();\n  for (var i = 0; i < v.length; i++) {\n    var r = {}; for (var c = 0; c < DCOLS.length; c++) r[DCOLS[c]] = String(v[i][c]);\n    var ts = new Date(r.t).getTime();\n    if (isNaN(ts) || ts >= cut) { rows.push(r); keep.push(v[i]); } else changed = true;\n  }\n  if (changed) {\n    t.getRange(2, 1, n - 1, DCOLS.length).clearContent();\n    if (keep.length) { var g = t.getRange(2, 1, keep.length, DCOLS.length); g.setNumberFormat('@'); g.setValues(keep); }\n  }\n  return rows;\n}\nfunction addDrive_(b) {\n  b.bdTime = bdFmt_(b.t);\n  var t = tab_('DriveLog', DCOLS), row = t.getLastRow() + 1;\n  var g = t.getRange(row, 1, 1, DCOLS.length);\n  g.setNumberFormat('@');\n  g.setValues([DCOLS.map(function (k) { return String(b[k] == null ? '' : b[k]); })]);\n  SpreadsheetApp.flush();\n}\n\nfunction sendOk_(v) {\n  v = String(v || '').toLowerCase().trim(); if (!v) return false;\n  var l = [Session.getEffectiveUser().getEmail(), P_().getProperty('ADMIN_EMAIL') || ''].concat(String(P_().getProperty('ALLOWED_TO') || '').split(','));\n  for (var i = 0; i < l.length; i++) if (String(l[i]).toLowerCase().trim() === v) return true;\n  return false;\n}\nfunction sms_(to, msg) {\n  var u = P_().getProperty('SMS_URL'); if (!u || !sendOk_(to)) return false;\n  return UrlFetchApp.fetch(u.replace('{to}', encodeURIComponent(to)).replace('{msg}', encodeURIComponent(msg)), { muteHttpExceptions: true }).getResponseCode() < 300;\n}\nfunction dec_(v, t) {\n  if (t === 'base64') return Utilities.newBlob(Utilities.base64Decode(v)).getDataAsString();\n  if (t === 'url') return decodeURIComponent(v);\n  if (t === 'hex') { var b = []; for (var i = 0; i < v.length; i += 2) { var n = parseInt(v.substr(i, 2), 16); b.push(n > 127 ? n - 256 : n); } return Utilities.newBlob(b).getDataAsString(); }\n  return v;\n}\nfunction doGet(e) {\n  var a = (e && e.parameter && e.parameter.action) || 'ping';\n  try {\n    if (a === 'settings') return out_({ success: true, ver: VER, items: readSettings_() });\n    if (a === 'list') { var r = trackRows_(); return out_({ success: true, ver: VER, rows: r }); }\n    if (a === 'drivelist') { return out_({ success: true, ver: VER, rows: driveRows_() }); }\n    var s = ss_(); tab_('Settings', SCOLS); var tt = tab_('Tracking', TCOLS);\n    return out_({ success: true, ok: true, service: 'ITBL test', ping: true, drivelog: true, ver: VER, sheetName: s.getName(), sheetUrl: s.getUrl(), sheetId: s.getId(), tracked: Math.max(0, tt.getLastRow() - 1) });\n  } catch (err) { return out_({ success: false, ver: VER, message: String(err) }); }\n}\n\nfunction doPost(e) {\n  var lock = LockService.getScriptLock(); lock.waitLock(20000);\n  try {\n    var b = JSON.parse((e.postData && e.postData.contents) || '{}');\n    if (!b.action) { addTrack_(b); return out_({ success: true, ver: VER }); }\n    if (b.action === 'drivelog') { addDrive_(b); return out_({ success: true, ver: VER }); }\n    if (b.action === 'sendmail') {\n      if (!sendOk_(b.to)) return out_({ ok: false, message: 'Recipient not allowed (owner / admin e-mail / ALLOWED_TO only)' });\n      MailApp.sendEmail(b.to, b.subject || 'ITBL', b.body || ''); return out_({ ok: true, success: true, sent: true });\n    }\n    if (b.action === 'sendsms') { var so = sms_(b.to, b.body || ''); return out_({ ok: so, message: so ? 'sent' : 'SMS not sent: check SMS_URL / allowed list' }); }\n    if (b.action === 'itbltest') {\n      var tx = 'ITBL test: ' + dec_(b.encoded || '', b.encoding || 'none'), ml = false;\n      if (sendOk_(b.email)) { MailApp.sendEmail(b.email, 'ITBL App URL test', tx); ml = true; }\n      var sm = sms_(b.phone, tx);\n      return out_({ ok: ml || sm, emailSent: ml, smsSent: sm, message: (ml || sm) ? 'sent' : 'Nothing sent: e-mail must be owner / admin / ALLOWED_TO' });\n    }\n    if (b.action === 'pwreset_send') {\n      var now = Date.now(), last = Number(P_().getProperty('RSTT') || 0);\n      if (now - last < 60000) return out_({ success: false, rate: true, message: 'Please wait a minute before asking for another code.' });\n      var to = Session.getEffectiveUser().getEmail();\n      if (!to) return out_({ success: false, message: 'The script owner e-mail is not available.' });\n      var c = String(100000 + Math.floor(Math.random() * 900000));\n      P_().setProperty('RST', Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, c)) + '|' + (now + 600000));\n      P_().setProperty('RSTT', String(now)); P_().setProperty('RSTN', '0');\n      MailApp.sendEmail(to, 'ITBL settings password reset code', 'Your ITBL settings password reset code is: ' + c + '. It expires in 10 minutes. If you did not request it, ignore this e-mail.');\n      return out_({ success: true, sentTo: to.charAt(0) + '***' + to.substring(to.indexOf('@')) });\n    }\n    if (b.action === 'pwreset_confirm') {\n      var r = String(P_().getProperty('RST') || '').split('|'), tries = Number(P_().getProperty('RSTN') || 0) + 1;\n      P_().setProperty('RSTN', String(tries));\n      var h = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(b.code || '')));\n      if (!r[0] || Date.now() > Number(r[1]) || tries > 5 || h !== r[0]) { if (tries >= 5) P_().deleteProperty('RST'); return out_({ success: false, badcode: true, message: 'The code is wrong or has expired.' }); }\n      if (String(b.newpw || '').length < 6) return out_({ success: false, message: 'Password must be at least 6 characters.' });\n      P_().setProperty('PW', String(b.newpw)); P_().deleteProperty('RST');\n      return out_({ success: true });\n    }\n    if (b.pw !== pw_()) return out_({ success: false, wrong: true });\n    if (b.action === 'verify') return out_({ success: true });\n    if (b.action === 'setpw') { P_().setProperty('PW', String(b.newpw)); return out_({ success: true }); }\n    if (b.action === 'set') { try { var au = JSON.parse((b.items || {}).itblAuthUser || 'null'); if (au && au.email) P_().setProperty('ADMIN_EMAIL', String(au.email)); } catch (x) {} writeSettings_(b.items || {}); return out_({ success: true }); }\n    if (b.action === 'setsheet') {\n      var m = String(b.sheet || '').match(/[-\\w]{25,}/); if (!m) return out_({ success: false, message: 'Invalid Google Sheet link / ID' });\n      var s = SpreadsheetApp.openById(m[0]); P_().setProperty('SHEET_ID', m[0]);\n      tab_('Settings', SCOLS); tab_('Tracking', TCOLS);\n      return out_({ success: true, sheetName: s.getName(), sheetUrl: s.getUrl(), sheetId: m[0] });\n    }\n    return out_({ success: false, message: 'Unknown action' });\n  } catch (err) { return out_({ success: false, message: String(err) }); }\n  finally { lock.releaseLock(); }\n}\n";
const DEFAULT_SHEET_URL="https://docs.google.com/spreadsheets/d/1ds7YKJJr_6doOgHAGEtLa9BotEh90_oCAI5Cpj2gUrs/edit";
let _ccOpen=false;
function ccEsc(x){return escapeHTML(x)}
function ccUnlock(){askSettingsPassword(()=>{_ccOpen=true;document.getElementById("ccLock").style.display="none";document.getElementById("ccBody").style.display="block";ccRefresh()})}
function ccLock(){_ccOpen=false;try{ccLockFields()}catch(e){}const l=document.getElementById("ccLock"),b=document.getElementById("ccBody");if(l)l.style.display="";if(b)b.style.display="none";const c=document.getElementById("ccCode");if(c)c.value=""}
function ccPaintStatus(){
  const st=document.getElementById("ccStatus");if(!st)return;
  st.className="cc-status "+_ccState;
  document.getElementById("ccBadge").textContent=_ccState==="on"?"✓ Connected":_ccState==="pending"?"⏳ Pending":"✕ Not connected";
  document.getElementById("ccStatusTxt").textContent=_ccState==="on"?"Central sync is active — settings and IP tracking are shared by every browser and device.":_ccState==="pending"?"Web App URL is saved but the server has not answered yet. Retrying automatically.":"Central sync is not connected. Add and test the Web App URL.";
  let ls="";try{ls=localStorage.getItem("itblLastSync")||""}catch(e){}
  document.getElementById("ccWhen").textContent=ls?"Last successful sync: "+trkBD(ls)+" (BD time)":"";
}
function ccRefresh(){
  ccLockFields();
  document.getElementById("ccUrl").value=ITBL_CENTRAL||"";
  document.getElementById("ccSheet").value=lsGet("itblCentralSheet")||DEFAULT_SHEET_URL;
  document.getElementById("ccCode").value=CENTRAL_APPS_SCRIPT;
  let n=0;for(let i=0;i<localStorage.length;i++)if(isShared(localStorage.key(i)))n++;
  document.getElementById("ccKeys").textContent=n+" setting item(s) are synchronised across devices.";
  ccPaintStatus();if(ITBL_CENTRAL)ccTest(true);else setSyncStatus(false);
  ccTrackInfo();
}
function ccValidUrl(u){return /^https:\/\/script\.google\.com\/(a\/[^\/]+\/)?macros\/s\/[\w-]+\/exec$/i.test(u)}
async function ccTest(quiet){
  const m=document.getElementById("ccUrlMsg"),u=(document.getElementById("ccUrl").value||ITBL_CENTRAL||"").trim();
  if(!u){m.className="small-note cc-bad";m.textContent="✕ Paste the Web App URL first.";setSyncStatus(false);return}
  if(!ccValidUrl(u)){m.className="small-note cc-bad";m.textContent="✕ URL must look like https://script.google.com/macros/s/…/exec";return}
  setSyncStatus("pending");m.className="small-note";m.textContent="⏳ Testing…";
  try{const c=new AbortController(),tm=setTimeout(()=>c.abort(),15000);
    const r=await fetch(u+"?action=ping",{redirect:"follow",signal:c.signal});clearTimeout(tm);const j=await r.json();
    if(j&&j.success){m.className="small-note cc-ok";m.textContent="✓ Web App reachable"+(j.sheetName?" · Sheet: "+j.sheetName:"");setSyncStatus(true);
      if(j.sheetUrl){const i=document.getElementById("ccSheetInfo");i.innerHTML="Linked sheet: <a href=\""+ccEsc(j.sheetUrl)+"\" target=\"_blank\" rel=\"noopener\">"+ccEsc(j.sheetName||"open")+"</a> · tracking rows: "+(j.tracked||0);window.__ccSheetUrl=j.sheetUrl;try{const si=document.getElementById("ccSheet");if(si&&!_ccEditS)si.value=j.sheetUrl}catch(e){}}
      return true}
    throw Error((j&&j.message)||"Unexpected reply")}
  catch(e){m.className="small-note cc-bad";m.textContent="✕ Not reachable: "+e.message+" — check deployment access is “Anyone”.";setSyncStatus(ITBL_CENTRAL?null:false);return false}
}
let _ccEditU=false,_ccEditS=false;
function ccLockFields(){_ccEditU=_ccEditS=false;const u=document.getElementById("ccUrl"),h=document.getElementById("ccSheet");if(u)u.readOnly=true;if(h)h.readOnly=true}
function ccEditUrl(){askSettingsPassword(()=>{_ccEditU=true;const i=document.getElementById("ccUrl"),m=document.getElementById("ccUrlMsg");i.readOnly=false;i.focus();i.select();m.className="small-note";m.textContent="✏️ Unlocked — paste the new URL, then click Save URL."})}
function ccEditSheet(){askSettingsPassword(()=>{_ccEditS=true;const i=document.getElementById("ccSheet"),m=document.getElementById("ccSheetMsg");i.readOnly=false;i.focus();i.select();m.className="small-note";m.textContent="✏️ Unlocked — paste the new sheet link, then click Save & Link Sheet."})}
function ccPost(url,body){const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);return fetch(url,{signal:c.signal,method:"POST",mode:"cors",redirect:"follow",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body)}).then(r=>r.json()).catch(()=>null).finally(()=>clearTimeout(t))}
async function ccPing(u){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);const r=await fetch(u+"?action=ping",{redirect:"follow",signal:c.signal});clearTimeout(t);const j=await r.json();return !!(j&&j.success)}catch(e){return false}}
async function ccAdoptNext(){
  const nx=(localStorage.getItem("itblCentralUrlNext")||"").trim();
  if(!nx||nx===ITBL_CENTRAL||!ccValidUrl(nx))return;
  if(!(await ccPing(nx)))return;
  lsRawSet("itblCentralUrl",nx);ITBL_CENTRAL=nx;setSyncStatus("pending");
  const f=document.getElementById("ccUrl");if(f&&!_ccEditU)f.value=nx;
  syncShared(false);
}
async function ccSaveUrl(){
  const m=document.getElementById("ccUrlMsg"),i=document.getElementById("ccUrl"),u=i.value.trim();
  if(!_ccEditU){m.className="small-note cc-bad";m.textContent="🔒 Click ✏️ Edit URL first (settings password required).";return}
  if(!ccValidUrl(u)){m.className="small-note cc-bad";m.textContent="✕ Enter a valid Apps Script /exec URL.";return}
  const old=(ITBL_CENTRAL||"").trim();
  if(u===old){_ccEditU=false;i.readOnly=true;m.className="small-note cc-ok";m.textContent="✓ No change — this URL is already active.";return}
  m.className="small-note";m.textContent="⏳ Checking the new URL…";setSyncStatus("pending");
  if(!(await ccPing(u))){m.className="small-note cc-bad";m.textContent="✕ The new URL is not reachable — nothing was changed. Check that the deployment access is “Anyone” and the URL ends with /exec.";setSyncStatus(old?null:false);return}
  const pw=centralPw();
  if(old)await ccPost(old,{action:"set",pw:pw,items:{itblCentralUrlNext:u}});   /* every device still on the old URL learns the new one */
  lsRawSet("itblCentralUrl",u);lsRawSet("itblCentralUrlNext",u);ITBL_CENTRAL=u;
  m.textContent="⏳ Syncing settings to the new server…";
  const ok=await syncPushAll();
  _ccEditU=false;i.readOnly=true;
  if(ok){m.className="small-note cc-ok";m.textContent="✓ Saved and synced — all devices switch to this URL automatically.";setSyncStatus(true)}
  else{m.className="small-note cc-bad";m.textContent="⚠ Saved on this browser, but the new server did not accept the push (password differs on that server?). Status stays pending.";setSyncStatus(null)}
  ccTest(true).then(()=>{try{ccRefreshKeys()}catch(e){}});
}
function ccClearUrl(){if(!confirm("Disconnect central sync on this browser?"))return;try{_lsRem.call(localStorage,"itblCentralUrlNext")}catch(e){}try{localStorage.removeItem("itblCentralUrl")}catch(e){}ITBL_CENTRAL=CENTRAL_BAKED;document.getElementById("ccUrl").value=ITBL_CENTRAL;setSyncStatus(ITBL_CENTRAL?"pending":false);document.getElementById("ccUrlMsg").textContent="Disconnected on this browser."}
function ccCopyBaked(){const u=(document.getElementById("ccUrl").value||ITBL_CENTRAL||"").trim();if(!ccValidUrl(u))return alert("Save a valid Web App URL first.");copyTextSmart('const CENTRAL_BAKED="'+u+'";').then(ok=>alert(ok?"Copied. Replace the existing CENTRAL_BAKED line in the HTML file with it.":"Copy failed."))}
function ccCopyCode(){copyTextSmart(CENTRAL_APPS_SCRIPT).then(ok=>alert(ok?"Apps Script code copied.":"Copy failed."))}
async function ccSaveSheet(){
  const m=document.getElementById("ccSheetMsg"),i=document.getElementById("ccSheet"),v=i.value.trim();
  if(!_ccEditS){m.className="small-note cc-bad";m.textContent="🔒 Click ✏️ Edit Sheet first (settings password required).";return}
  if(!ITBL_CENTRAL){m.className="small-note cc-bad";m.textContent="✕ Connect the Web App URL first.";return}
  if(!/[-\w]{25,}/.test(v)){m.className="small-note cc-bad";m.textContent="✕ Enter a valid Google Sheet link or ID.";return}
  m.className="small-note";m.textContent="⏳ Linking…";setSyncStatus("pending");
  const r=await centralCall({action:"setsheet",pw:centralPw(),sheet:v});
  if(r&&r.success){lsRawSet("itblCentralSheet",v);window.__ccSheetUrl=r.sheetUrl;_ccEditS=false;i.readOnly=true;m.className="small-note cc-ok";m.textContent="✓ Linked: "+(r.sheetName||"sheet")+" — stored on the central server, so every device uses it.";setSyncStatus(true);ccTest(true)}
  else{m.className="small-note cc-bad";m.textContent="✕ "+((r&&(r.wrong?"Wrong password on server":r.message))||"Server not reachable");setSyncStatus(r?true:null)}
}
function ccOpenSheet(){const v=(document.getElementById("ccSheet").value||DEFAULT_SHEET_URL).trim(),m=v.match(/[-\w]{25,}/),u=window.__ccSheetUrl||(m?"https://docs.google.com/spreadsheets/d/"+m[0]+"/edit":"");if(!u)return alert("Link a Google Sheet first.");window.open(u,"_blank","noopener")}
async function ccTestTracking(){
  const m=document.getElementById("ccTrkTest");if(!ITBL_CENTRAL){m.className="small-note cc-bad";m.textContent="✕ Connect the Web App URL first.";return}
  m.className="small-note";m.textContent="⏳ Writing test visit…";
  const t=new Date().toISOString(),rec={t,ip:"TEST-"+Math.random().toString(36).slice(2,6),kind:"Test",local:"",location:"Central test",isp:"",asn:"",device:"Central Control test",browser:"",screen:""};
  try{
    await fetch(ITBL_CENTRAL,{method:"POST",mode:"cors",redirect:"follow",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(rec)});
    const r=await fetch(ITBL_CENTRAL+(ITBL_CENTRAL.includes("?")?"&":"?")+"action=list",{redirect:"follow"}),j=await r.json();
    const ok=j&&j.success&&(j.rows||[]).some(x=>x.ip===rec.ip);
    if(!ok&&!(j&&j.ver>=3)){m.className="small-note cc-bad";m.textContent="✕ The deployed Apps Script is OLD (version "+((j&&j.ver)||"unknown")+"). Paste the latest code, then Deploy → Manage deployments → Edit → New version → Deploy.";return}
    if(ok){m.className="small-note cc-ok";m.textContent="✓ Test visit written to the Google Sheet and read back ("+j.rows.length+" row(s) in 72 h). Other devices will see this history.";setSyncStatus(true)}
    else{m.className="small-note cc-bad";m.textContent="✕ Script v3 answered, but the test row was not found. Open the Sheet and check the Tracking tab; make sure the script can access this sheet (authorize again).";}
    ccTrackInfo();
  }catch(e){m.className="small-note cc-bad";m.textContent="✕ Failed: "+e.message+" — check deployment access “Anyone”.";}
}
function ccRefreshKeys(){let n=0;for(let i=0;i<localStorage.length;i++)if(isShared(localStorage.key(i)))n++;const k=document.getElementById("ccKeys");if(k)k.textContent=n+" setting item(s) are synchronised across devices."}
async function ccPush(){const m=document.getElementById("ccSyncMsg");m.className="small-note";m.textContent="⏳ Pushing…";const ok=await syncPushAll();m.className="small-note "+(ok?"cc-ok":"cc-bad");m.textContent=ok?"✓ All settings saved for every device":"✕ Push failed (check URL / password / deployment)";ccPaintStatus()}
async function ccPull(){const m=document.getElementById("ccSyncMsg");m.className="small-note";m.textContent="⏳ Pulling…";const ok=await syncShared(false);m.className="small-note "+(ok?"cc-ok":"cc-bad");m.textContent=ok?"✓ Latest central settings applied":"✕ Pull failed";ccRefreshKeys();ccPaintStatus()}
async function ccTrackInfo(){
  const el=document.getElementById("ccTrk");if(!el)return;
  if(!ITBL_CENTRAL){el.innerHTML="<span class=\"cc-bad\">✕ Central tracking off</span> — connect the Web App URL to share the tracking history across all computers.";return}
  try{await trkLoadCentral();const n=trkView?trkView.length:0;el.innerHTML=trkView?"<span class=\"cc-ok\">✓ Central tracking on</span> — "+n+" visit(s) in the last 72 hours across all computers.":"<span class=\"cc-bad\">⏳ Central tracking pending</span> — Web App not answering. Redeploy the script (access: Anyone), then Save URL and press Test."}catch(e){el.textContent="Tracking status unavailable."}
}
(function(){const sp=showPage;showPage=function(k){if(k!=="central")ccLock();const r=sp.apply(this,arguments);if(k==="central"&&!_ccOpen)setTimeout(ccUnlock,50);return r}})();
window.addEventListener("load",()=>setTimeout(()=>{setSyncStatus(ITBL_CENTRAL?"pending":false)},50));
window.addEventListener("load",mp2Count);

/* ===== Dashboard: short LIVE tracking card (refreshes every 30 s) ===== */
function homeTrkAgo(iso){const m=Math.max(0,Math.round((Date.now()-new Date(iso).getTime())/60000));return m<1?"just now":m<60?m+" min ago":m<1440?Math.floor(m/60)+" h ago":Math.floor(m/1440)+" d ago"}
function homeTrkRender(){
  const box=document.getElementById("homeTracking");if(!box)return;
  let h=[];try{h=trkView||trkGet()||[]}catch(e){}
  const E=escapeHTML,uniq=new Set(h.map(r=>r.ip)).size;
  const conn=ITBL_CENTRAL?(trkView?'<span style="color:#16834a">\u2713 Connected \u00b7 all devices, anywhere</span>':'<span style="color:#b45309">\u23f3 Central not reachable \u00b7 this browser only</span>'):'<span style="color:#b91c1c">\u2715 Not connected \u00b7 this browser only</span>';
  let html='<div class="ht-top"><div>\ud83d\udce1 '+conn+'</div><div class="ht-chips"><span class="ht-chip" id="homeTrkClock">BD time: \u2026</span><span class="ht-chip">Visits (72 h): '+h.length+'</span><span class="ht-chip">Unique IPs: '+uniq+'</span><span class="ht-chip">Last: '+(h.length?E(homeTrkAgo(h[0].t)):"\u2014")+'</span></div></div>';
  if(!h.length)html+='<div class="file-status" style="padding:8px">No access history yet.</div>';
  else html+='<div class="ht-wrap"><table class="ht-table"><thead><tr><th>Time (BD)</th><th>Public IP</th><th>Location</th><th>Device</th><th>Browser</th></tr></thead><tbody>'+h.slice(0,5).map(r=>'<tr><td>'+E(trkBD(r.t))+'</td><td>'+E(r.ip||"")+'</td><td>'+E(r.location||"\u2014")+'</td><td>'+E(r.device||"")+'</td><td>'+E(r.browser||"")+'</td></tr>').join("")+'</tbody></table></div>';
  html+='<div class="ht-more"><a onclick="showPage(\'tracking\')">Open full Tracking history \u2192</a></div>';
  box.innerHTML=html;
}
async function homeTrkRefresh(){try{await trkLoadCentral()}catch(e){}homeTrkRender()}
(function(){
  const sd=window.showDashboard;
  if(typeof sd==="function")window.showDashboard=function(){const r=sd.apply(this,arguments);try{homeTrkRender();homeTrkRefresh()}catch(e){}return r};
  window.addEventListener("load",function(){setTimeout(function(){homeTrkRender();homeTrkRefresh()},1500)});
  setInterval(function(){const d=document.getElementById("homeDashboard");if(d&&d.style.display!=="none"&&!document.hidden)homeTrkRefresh()},30000);
})();

/* ===== Live Drive Activity: shared (central) log of who saved / downloaded / uploaded / failed which CSV ===== */
const DLOG_KEY="itblDriveLog",DLOG_KEEP=72*3600*1000;
function dlogBrowserId(){let id="";try{id=localStorage.getItem("itblBrowserId")||"";if(!id){id=Math.random().toString(36).slice(2,6).toUpperCase();_lsSet.call(localStorage,"itblBrowserId",id)}}catch(e){id="----"}return id}
function dlogWho(){let d={br:"Browser",os:"",type:""};try{d=trkDevice()}catch(e){}return d.br+" \u00b7 "+d.os+" \u00b7 "+d.type+" \u00b7 #"+dlogBrowserId()}
function dlogLocal(){try{return JSON.parse(localStorage.getItem(DLOG_KEY)||"[]")}catch(e){return[]}}
function dlogSaveLocal(a){try{_lsSet.call(localStorage,DLOG_KEY,JSON.stringify(a.slice(0,300)))}catch(e){}}
let _dlogCentral=null,_dlogOk=false;
const DLOG_BAKED="https://script.google.com/macros/s/AKfycbzPgWJl-uqkzMaNkzbLLIqnpjyBUdXOn7FudDyqGxVzM7f5BF0_0D0bq-B8lHUQE1j-/exec"; /* optional: paste the Drive Live Log /exec URL here so every device gets it with the file */
const DLOG_APPS_SCRIPT="/**\n * ITBL Drive Live Log - separate Google Apps Script (Web App)  v1\n * Deploy: Extensions > Apps Script > paste > Deploy > New deployment > Web app\n *         Execute as: Me   |   Who has access: Anyone\n * After ANY change: Deploy > Manage deployments > Edit > Version: New version > Deploy.\n * Paste the /exec URL in Drive Tool > Live Drive Activity > Web App URL, then click Test.\n */\nvar VER = 1;\nvar SHEET_ID = '1ds7YKJJr_6doOgHAGEtLa9BotEh90_oCAI5Cpj2gUrs'; // Google Sheet that stores the log\nvar KEEP_MS = 72 * 60 * 60 * 1000;\nvar DCOLS = ['t', 'event', 'file', 'type', 'size', 'msg', 'who', 'ip', 'bdTime'];\n\nfunction ss_() {\n  var P = PropertiesService.getScriptProperties();\n  var id = P.getProperty('SHEET_ID') || SHEET_ID;\n  if (id) return SpreadsheetApp.openById(id);\n  var a = SpreadsheetApp.getActiveSpreadsheet();\n  if (a) return a;\n  var n = SpreadsheetApp.create('ITBL Drive Live Log');\n  P.setProperty('SHEET_ID', n.getId());\n  return n;\n}\nfunction tab_() {\n  var s = ss_(), t = s.getSheetByName('DriveLog');\n  if (!t) t = s.insertSheet('DriveLog');\n  var h = t.getRange(1, 1, 1, DCOLS.length);\n  h.setNumberFormat('@');\n  if (h.getValues()[0].join('|') !== DCOLS.join('|')) { h.setValues([DCOLS]); t.setFrozenRows(1); }\n  return t;\n}\nfunction out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }\nfunction bdFmt_(iso) {\n  var d = new Date(iso); if (isNaN(d.getTime())) d = new Date();\n  return Utilities.formatDate(d, 'Asia/Dhaka', 'dd MMM yyyy, hh:mm:ss a') + ' (BDT, UTC+6)';\n}\nfunction rows_() {\n  var t = tab_(), n = t.getLastRow(), rows = [], cut = Date.now() - KEEP_MS, keep = [], changed = false;\n  if (n < 2) return rows;\n  var v = t.getRange(2, 1, n - 1, DCOLS.length).getDisplayValues();\n  for (var i = 0; i < v.length; i++) {\n    var r = {}; for (var c = 0; c < DCOLS.length; c++) r[DCOLS[c]] = String(v[i][c]);\n    var ts = new Date(r.t).getTime();\n    if (isNaN(ts) || ts >= cut) { rows.push(r); keep.push(v[i]); } else changed = true;\n  }\n  if (changed) {\n    t.getRange(2, 1, n - 1, DCOLS.length).clearContent();\n    if (keep.length) { var g = t.getRange(2, 1, keep.length, DCOLS.length); g.setNumberFormat('@'); g.setValues(keep); }\n  }\n  return rows;\n}\nfunction add_(b) {\n  b.bdTime = bdFmt_(b.t);\n  var t = tab_(), row = t.getLastRow() + 1, g = t.getRange(row, 1, 1, DCOLS.length);\n  g.setNumberFormat('@');\n  g.setValues([DCOLS.map(function (k) { return String(b[k] == null ? '' : b[k]); })]);\n  SpreadsheetApp.flush();\n}\nfunction doGet(e) {\n  var a = (e && e.parameter && e.parameter.action) || 'ping';\n  try {\n    if (a === 'drivelist') return out_({ success: true, ver: VER, rows: rows_() });\n    var s = ss_(), t = tab_();\n    return out_({ success: true, ping: true, drivelog: true, ver: VER, sheetName: s.getName(), sheetUrl: s.getUrl(), rows: Math.max(0, t.getLastRow() - 1) });\n  } catch (err) { return out_({ success: false, ver: VER, message: String(err) }); }\n}\nfunction doPost(e) {\n  var lock = LockService.getScriptLock(); lock.waitLock(20000);\n  try {\n    var b = JSON.parse((e.postData && e.postData.contents) || '{}');\n    if (b.action === 'drivelog') { add_(b); return out_({ success: true, ver: VER }); }\n    return out_({ success: false, message: 'Unknown action' });\n  } catch (err) { return out_({ success: false, message: String(err) }); }\n  finally { lock.releaseLock(); }\n}\n";
function dlogOwnUrl(){try{return (localStorage.getItem("itblDriveLogUrl")||"").trim()||DLOG_BAKED}catch(e){return DLOG_BAKED}}
function dlogUrl(){return dlogOwnUrl()||ITBL_CENTRAL||""}
async function driveLogEvent(event,file,extra){
  extra=extra||{};
  const rec={t:new Date().toISOString(),event:event,file:file||"",type:extra.type||"",size:String(extra.size||""),msg:String(extra.msg||"").slice(0,300),who:dlogWho(),ip:(typeof trkLast!=="undefined"&&trkLast&&trkLast.ip)||""};
  const a=dlogLocal();a.unshift(rec);dlogSaveLocal(a);dlogRender();
  const u=dlogUrl();if(u){try{await fetch(u,{method:"POST",mode:"cors",redirect:"follow",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(Object.assign({action:"drivelog"},rec))});setTimeout(dlogRefresh,1200)}catch(e){}}
}
async function dlogRefresh(manual){
  const u=dlogUrl(),msg=document.getElementById("dlogRefMsg");
  if(manual&&msg){msg.style.color="";msg.textContent="\u23f3 Refreshing\u2026"}
  let ok=false,err="";
  if(u){
    for(let k=0;k<2&&!ok;k++){
      const c=new AbortController(),tm=setTimeout(()=>c.abort(),15000);
      try{
        const r=await fetch(u+(u.includes("?")?"&":"?")+"action=drivelist&_="+Date.now(),{redirect:"follow",cache:"no-store",signal:c.signal}),j=await r.json();
        if(j&&j.success&&Array.isArray(j.rows)){_dlogCentral=j.rows;ok=true}else err=(j&&j.message)||"Unexpected reply (no Drive Live Log support in this deployment)";
      }catch(e){err=e.name==="AbortError"?"timeout":e.message}
      finally{clearTimeout(tm)}
      if(!ok&&k===0)await new Promise(r=>setTimeout(r,800));
    }
  }else err="No Web App URL";
  _dlogOk=ok;if(!ok)_dlogCentral=null;
  if(manual&&msg){msg.style.color=ok?"#16834a":"#b91c1c";msg.textContent=ok?"\u2713 Updated "+new Date().toLocaleTimeString():"\u2715 "+err}
  dlogRender();
  return ok;
}
/* auto-reconnect: retry when the tab becomes visible, the network returns, or every 20 s while not connected */
window.addEventListener("online",()=>{dlogRefresh()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)dlogRefresh()});
setInterval(()=>{if(!_dlogOk&&!document.hidden)dlogRefresh()},20000);
function dlogRows(){
  const cut=Date.now()-DLOG_KEEP,seen=new Set(),out=[];
  (_dlogCentral||[]).concat(dlogLocal()).forEach(r=>{const k=[r.event,r.file,r.who,Math.floor(new Date(r.t).getTime()/1000)].join("|");if(seen.has(k))return;seen.add(k);if(new Date(r.t).getTime()>=cut)out.push(r)});
  return out.sort((a,b)=>new Date(b.t)-new Date(a.t));
}
function dlogRender(){
  const list=document.getElementById("dlogList");if(!list)return;
  const E=escapeHTML,rows=dlogRows(),me="#"+dlogBrowserId(),src=document.getElementById("dlogSource");
  if(src)src.innerHTML=dlogUrl()?(_dlogOk?'<span style="color:#16834a;font-weight:bold">\u2713 Connected</span> \u00b7 live from all browsers and devices':'<span style="color:#b45309;font-weight:bold">\u23f3 Central not reachable</span> \u00b7 showing this browser only (deploy the Drive Live Log code, or update the Central script to version 5, then click Test)'):'<span style="color:#b91c1c;font-weight:bold">\u2715 Not connected</span> \u00b7 showing this browser only';
  const latest={};rows.forEach(r=>{const k=r.file+"|"+r.who;if(!latest[k])latest[k]=r});
  const stale=Date.now()-10*60000;let up=0;Object.values(latest).forEach(r=>{if(r.event==="uploading"&&new Date(r.t).getTime()>stale)up++});
  const cnt=ev=>rows.filter(r=>r.event===ev).length,chips=document.getElementById("dlogChips");
  if(chips)chips.innerHTML='<span class="ht-chip">\u2b06 Uploading now: '+up+'</span><span class="ht-chip">\u2713 Uploaded: '+cnt("uploaded")+'</span><span class="ht-chip">\u2715 Failed: '+cnt("failed")+'</span><span class="ht-chip">\u2193 Downloaded: '+cnt("downloaded")+'</span><span class="ht-chip">\ud83d\udcbe Saved: '+cnt("saved")+'</span>';
  const lab=r=>{const old=r.event==="uploading"&&new Date(r.t).getTime()<=stale;return old?"\u26a0 Upload not finished":({test:"\ud83e\uddea Test",saved:"\ud83d\udcbe Saved to backup",downloaded:"\u2193 Downloaded",uploading:"\u2b06 Uploading\u2026",uploaded:"\u2713 Uploaded",failed:"\u2715 Failed",reset:"\ud83e\uddf9 Backup reset"})[r.event]||E(r.event)};
  const col=r=>({uploaded:"#16834a",failed:"#b42318",uploading:"#1d4ed8",downloaded:"#0e7490",saved:"#475569",reset:"#92400e"})[r.event]||"#202b45";
  if(!rows.length){list.innerHTML='<div class="file-status" style="padding:10px">No Drive activity yet. It appears here as soon as a CSV is saved, downloaded or uploaded.</div>';return}
  list.innerHTML='<table class="ht-table"><thead><tr><th>Time (BD)</th><th>File</th><th>Status</th><th>Browser / Device</th><th>Note</th></tr></thead><tbody>'+rows.slice(0,40).map(r=>{const mine=String(r.who||"").endsWith(me);
    return '<tr><td>'+E(trkBD(r.t))+'</td><td title="'+E(r.file)+'"><b>'+E(r.file||"\u2014")+'</b></td><td style="color:'+col(r)+';font-weight:700">'+lab(r)+'</td><td>'+E(r.who||"")+(mine?' <span class="ht-chip" style="padding:0 7px">this browser</span>':'')+'</td><td title="'+E(r.msg||"")+'">'+E([r.type,r.size?fmtSize(r.size):"",r.msg].filter(Boolean).join(" \u00b7 "))+'</td></tr>'}).join("")+'</tbody></table>';
}
(function(){
  /* upload status changes (single + Upload All) -> log */
  const sdus=window.setDriveUploadState;
  if(typeof sdus==="function")window.setDriveUploadState=function(id,state,message){
    const r=sdus.apply(this,arguments);
    try{const ev={pending:"uploading",success:"uploaded",failed:"failed"}[state];
      if(ev){const row=[...document.querySelectorAll(".drive-backup-item")].find(el=>el.dataset.driveBackupId===String(id)),b=row&&row.querySelector("b");
        driveLogEvent(ev,b?b.textContent:String(id),{msg:state==="failed"?message:""})}}catch(e){}
    return r};
  /* download */
  const dl=window.downloadDriveBackupItem;
  if(typeof dl==="function")window.downloadDriveBackupItem=function(item){
    const r=dl.apply(this,arguments);try{if(item&&item.blob instanceof Blob)driveLogEvent("downloaded",item.name,{type:item.reportType,size:item.blob.size})}catch(e){}return r};
  /* saved after Generate */
  const sv=window.saveToDriveBackup;
  if(typeof sv==="function")window.saveToDriveBackup=async function(name,file,type){
    const ok=await sv.apply(this,arguments);try{if(ok&&file)driveLogEvent("saved",name,{type:type,size:file.size})}catch(e){}return ok};
  /* reset */
  const rs=window.resetDriveBackupConfirmed;
  if(typeof rs==="function")window.resetDriveBackupConfirmed=async function(){
    let before=0,after=0;try{before=(await getDriveBackupFiles()).length}catch(e){}
    const r=await rs.apply(this,arguments);
    try{after=(await getDriveBackupFiles()).length;if(before>0&&after===0)driveLogEvent("reset","",{msg:before+" file(s) removed"})}catch(e){}return r};
  /* open Drive page -> refresh; poll while it is open */
  const sp=window.showPage;
  if(typeof sp==="function")window.showPage=function(k){const r=sp.apply(this,arguments);try{if(k==="drive")dlogRefresh()}catch(e){}return r};
  setInterval(function(){const pg=document.getElementById("page-drive");if(pg&&pg.style.display!=="none"&&!document.hidden)dlogRefresh()},8000);
  window.addEventListener("load",function(){setTimeout(dlogRender,800)});
})();

/* ---- Live Drive Activity: separate Web App URL (save / test / disconnect / code) ---- */
function dlogMsg(cls,t){const m=document.getElementById("dlogUrlMsg");if(m){m.className="small-note "+cls;m.textContent=t}}
function dlogInitUrl(){const i=document.getElementById("dlogUrl"),c=document.getElementById("dlogCode");if(i&&document.activeElement!==i)i.value=dlogOwnUrl();if(c&&!c.value)c.value=DLOG_APPS_SCRIPT}
let _dlogEdit=false;
function dlogEditUrl(){askSettingsPassword(function(){_dlogEdit=true;const i=document.getElementById("dlogUrl");i.readOnly=false;i.focus();i.select();dlogMsg("","\u270f\ufe0f Unlocked \u2014 paste the new URL, then click Save URL.")})}
function dlogLockUrl(){_dlogEdit=false;const i=document.getElementById("dlogUrl");if(i)i.readOnly=true}
function dlogBadge(state,t){const b=document.getElementById("dlogBadge");if(!b)return;b.className="pf-badge "+(state||"");b.textContent=state==="on"?"\u2713 Connected":state==="off"?"\u2715 Disconnected":"\u23f3 "+(t||"Checking\u2026")}
function dlogSaveUrl(){
  if(!_dlogEdit)return dlogMsg("cc-bad","\ud83d\udd12 Click \u270f\ufe0f Edit URL first (settings password required).");
  const u=(document.getElementById("dlogUrl").value||"").trim();
  if(!ccValidUrl(u))return dlogMsg("cc-bad","\u2715 Enter a valid Apps Script /exec URL.");
  needPerm(async function(){
    try{localStorage.setItem("itblDriveLogUrl",u)}catch(e){}
    dlogMsg("","\u23f3 Saving for all devices\u2026");
    const shared=ITBL_CENTRAL?await syncPushAll():false;
    const ok=await dlogTest();
    if(ok)dlogMsg("cc-ok",shared?"\u2713 Saved for ALL devices (they update within ~1 minute) \u00b7 Web App works":"\u2713 Saved on this browser only (Central Sync not reachable) \u00b7 Web App works");
    else if(shared)dlogMsg("cc-bad","\u26a0 Saved for all devices, but the test failed \u2014 see the reason, fix the Apps Script, redeploy as New version.");
    dlogLockUrl();dlogRefresh(true);
  });
}
function dlogClearUrl(){
  needPerm(async function(){
    if(!confirm("Remove the saved Live Activity URL on ALL devices? The permanent built-in URL will be used again."))return;
    try{localStorage.removeItem("itblDriveLogUrl")}catch(e){}
    document.getElementById("dlogUrl").value=dlogOwnUrl();
    dlogMsg("","\u23f3 Removing on all devices\u2026");
    const shared=ITBL_CENTRAL?await syncPushAll():false;
    dlogMsg("cc-ok",shared?"\u2713 Reset on all devices \u00b7 built-in URL active":"\u2713 Reset on this browser \u00b7 built-in URL active");
    dlogRefresh(true);
  });
}
async function dlogTest(){
  dlogBadge("","Testing\u2026");
  let ok=false;try{ok=await dlogTest0()}catch(e){}
  dlogBadge(ok?"on":"off");return ok;
}
async function dlogTest0(){
  const u=(document.getElementById("dlogUrl").value||dlogUrl()||"").trim();
  if(!u)return dlogMsg("cc-bad","\u2715 Paste the Web App URL first (or connect Central Sync).");
  if(!ccValidUrl(u))return dlogMsg("cc-bad","\u2715 URL must look like https://script.google.com/macros/s/\u2026/exec");
  dlogMsg("","\u23f3 Testing\u2026");
  const get=async q=>{const c=new AbortController(),tm=setTimeout(()=>c.abort(),15000);try{const r=await fetch(u+(u.includes("?")?"&":"?")+q,{redirect:"follow",signal:c.signal});return await r.json()}finally{clearTimeout(tm)}};
  try{
    const p=await get("action=ping");
    if(!p||!p.success)throw Error((p&&p.message)||"Unexpected reply");
    const tag="TEST-"+Math.random().toString(36).slice(2,6),t=new Date().toISOString();
    await fetch(u,{method:"POST",mode:"cors",redirect:"follow",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"drivelog",t:t,event:"test",file:tag,type:"",size:"",msg:"Connection test",who:dlogWho(),ip:""})});
    const l=await get("action=drivelist");
    if(l&&l.success&&(l.rows||[]).some(x=>x.file===tag)){dlogMsg("cc-ok","\u2713 Web App works \u00b7 test row written and read back"+(p.sheetName?" \u00b7 Sheet: "+p.sheetName:""));return true}
    var why=!p.ver?"This URL is not the Central/Live Log script (looks like the Drive upload script). Paste the Central Sync URL or the Live Log script URL here.":(p.ver<5&&!p.drivelog?"Deployed script is old (v"+p.ver+"). Paste the new code and Deploy > Manage deployments > Edit > Version: New version.":"Script v"+p.ver+" answered but the test row was not read back. Check the DriveLog tab and that the script owner can edit the Sheet.");dlogMsg("cc-bad","\u2715 "+why);return false;
  }catch(e){dlogMsg("cc-bad","\u2715 Not reachable: "+e.message+" \u2014 check the deployment access is \u201cAnyone\u201d.");return false}
}
function dlogCopyCode(){copyTextSmart(DLOG_APPS_SCRIPT).then(ok=>alert(ok?"Apps Script code copied.":"Copy failed."))}
(function(){
  const sp=window.showPage;
  if(typeof sp==="function")window.showPage=function(k){const r=sp.apply(this,arguments);try{if(k==="drive")dlogInitUrl()}catch(e){}return r};
  window.addEventListener("load",function(){setTimeout(dlogInitUrl,900)});
})();
</script>
<script>
/* ===== Login gate, Profile Settings, App URL / Firebase tests ===== */
(function(){
"use strict";
var K_USER="itblAuthUser",K_SESS="itblSession",K_CFG="itblProfileCfg",K_RST="itblResetCode",K_FAIL="itblLoginFail";
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function jget(k,d){try{var v=JSON.parse(ls(k)||"null");return v==null?d:v}catch(e){return d}}
function getUser(){return jget(K_USER,null)}
function rnd(n){var a=new Uint8Array(n);(window.crypto||{getRandomValues:function(x){for(var i=0;i<x.length;i++)x[i]=Math.floor(Math.random()*256)}}).getRandomValues(a);return Array.prototype.map.call(a,function(x){return("0"+x.toString(16)).slice(-2)}).join("")}
async function hash(pw,salt){
  var data=new TextEncoder().encode(salt+"|"+pw);
  if(window.crypto&&crypto.subtle){var b=await crypto.subtle.digest("SHA-256",data);return Array.prototype.map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("")}
  var h1=0xdeadbeef,h2=0x41c6ce57;for(var i=0;i<data.length;i++){h1=Math.imul(h1^data[i],2654435761);h2=Math.imul(h2^data[i],1597334677)}
  return "f"+(h1>>>0).toString(16)+(h2>>>0).toString(16)+data.length;
}
function sessOk(){
  var s=null;try{s=JSON.parse(sessionStorage.getItem(K_SESS)||"null")}catch(e){}
  if(!s)s=jget(K_SESS,null);
  var u=getUser();
  return !!(s&&u&&s.u===u.email&&s.exp>Date.now());
}
function setSess(remember){
  var u=getUser(),o=JSON.stringify({u:u.email,exp:Date.now()+(remember?7*864e5:12*36e5)});
  try{sessionStorage.setItem(K_SESS,o)}catch(e){}
  if(remember)ls(K_SESS,o);else ls(K_SESS,null);
}
function clearSess(){try{sessionStorage.removeItem(K_SESS)}catch(e){}ls(K_SESS,null)}
function validEmail(e){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)}
function cfg(){return jget(K_CFG,{})}
function saveCfg(o){ls(K_CFG,JSON.stringify(Object.assign(cfg(),o)))}
function backupUrl(){var c=cfg();return String(c.appUrl2||(typeof BACKUP_BAKED!=="undefined"?BACKUP_BAKED:"")||"").trim()}
function appUrl(){var c=cfg();return (c.appUrl||(typeof ITBL_CENTRAL!=="undefined"?ITBL_CENTRAL:"")||"").trim()}

/* ---------- encoding ---------- */
function enc(text,type){
  var bytes=new TextEncoder().encode(text);
  if(type==="base64"){var s="";bytes.forEach(function(b){s+=String.fromCharCode(b)});return btoa(s)}
  if(type==="url")return encodeURIComponent(text);
  if(type==="hex")return Array.prototype.map.call(bytes,function(b){return("0"+b.toString(16)).slice(-2)}).join("");
  return text;
}

/* ---------- network ---------- */
async function timed(url,opt,ms){
  var c=new AbortController(),t=setTimeout(function(){c.abort()},ms||20000);
  try{opt.signal=c.signal;return await fetch(url,opt)}finally{clearTimeout(t)}
}
async function callApp(payload,url){
  url=url||appUrl();
  if(!/^https:\/\/script\.google\.com\/.+\/exec$/.test(url))throw new Error("App URL must look like https://script.google.com/macros/s/…/exec");
  var r=await timed(url,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)});
  var txt=await r.text(),j;try{j=JSON.parse(txt)}catch(e){throw new Error("Server did not return JSON (deployment access must be “Anyone”). HTTP "+r.status)}
  return j;
}

/* ---------- login overlay ---------- */
var view="login";
function msg(t,ok){var m=$("auMsg");if(m){m.textContent=t||"";m.className="au-msg"+(ok?" ok":"")}}
function pwField(id,label,ac){return '<label for="'+id+'">'+label+'</label><div class="password-input-wrap"><input id="'+id+'" type="password" autocomplete="'+ac+'"><button class="password-toggle" type="button" onclick="togglePasswordVisibility(\''+id+'\',this)">Show</button></div>'}
function draw(){
  var ov=$("itblAuth");if(!ov){ov=document.createElement("div");ov.id="itblAuth";document.body.appendChild(ov)}
  var u=getUser();if(!u)view="signup";
  var logo=(typeof LOGO_SRC!=="undefined"&&LOGO_SRC)?'<img class="au-logo" alt="Infozillion Teletech BD" src="'+LOGO_SRC+'">':"";
  var h='<div class="au-card">'+logo;
  if(view==="signup"){
    h+='<h2>Create Admin Account</h2><p class="au-sub">First time setup. You will use this account to sign in.</p>'
     +'<label for="auName">Name</label><input id="auName" type="text" autocomplete="name">'
     +'<label for="auEmail">Email</label><input id="auEmail" type="email" autocomplete="email">'
     +'<label for="auPhone">Phone</label><input id="auPhone" type="tel" autocomplete="tel" placeholder="+8801XXXXXXXXX">'
     +pwField("auPw","Password (min 6)","new-password")+pwField("auPw2","Confirm Password","new-password")
     +'<div id="auMsg" class="au-msg"></div><button class="au-btn" id="auGo" type="button">Create Account &amp; Enter</button>';
  }else if(view==="forgot"){
    h+='<h2>Reset Password</h2><p class="au-sub">The code is sent to your registered Gmail through the Main App URL and the Backup App URL (and Firebase when enabled) and to your phone. Any one copy works.</p>'
     +'<label for="auEmail">Registered Email</label><input id="auEmail" type="email" autocomplete="email">'
     +'<label for="auPhone">Registered Phone</label><input id="auPhone" type="tel" autocomplete="tel" placeholder="+8801XXXXXXXXX">'
     +'<button class="au-btn sec" id="auSend" type="button">Send reset code (email + phone)</button>'
     +'<label for="auCode">6-digit code</label><input id="auCode" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code">'

     +pwField("auPw","New Password (min 6)","new-password")+pwField("auPw2","Confirm New Password","new-password")
     +'<div id="auMsg" class="au-msg"></div><button class="au-btn" id="auGo" type="button">Reset Password</button>'
     +'<div class="au-row"><button class="au-link" id="auBack" type="button">← Back to login</button></div>';
  }else{
    h+='<h2>Sign in</h2><p class="au-sub">Report Operations</p>'
     +'<label for="auEmail">Email</label><input id="auEmail" type="email" autocomplete="username">'
     +pwField("auPw","Password","current-password")
     +'<div class="au-row"><label><input type="checkbox" id="auRem"> Keep me signed in (7 days)</label><button class="au-link" id="auForgot" type="button">Forgot password?</button></div>'
     +'<div id="auMsg" class="au-msg"></div><button class="au-btn" id="auGo" type="button">Sign in</button>';
  }
  ov.innerHTML=h+'</div>';
  if(view==="login"&&u)$("auEmail").value=u.email;
  $("auGo").onclick=view==="signup"?doSignup:view==="forgot"?doReset:doLogin;
  if($("auForgot"))$("auForgot").onclick=function(){view="forgot";draw()};
  if($("auBack"))$("auBack").onclick=function(){view="login";draw()};
  if($("auSend"))$("auSend").onclick=sendCode;
  ov.onkeydown=function(e){if(e.key==="Enter"&&e.target.tagName==="INPUT"&&e.target.type!=="checkbox"){e.preventDefault();$("auGo").click()}};
  setTimeout(function(){var f=$(view==="login"&&u?"auPw":"auName")||$("auEmail");if(f)f.focus()},50);
}
function enter(){
  document.documentElement.classList.remove("itbl-locked");
  var ov=$("itblAuth");if(ov)ov.remove();
  chip();
}
async function doSignup(){
  var name=$("auName").value.trim(),email=$("auEmail").value.trim().toLowerCase(),phone=$("auPhone").value.trim(),p=$("auPw").value,p2=$("auPw2").value;
  if(!name)return msg("Enter your name.");if(!validEmail(email))return msg("Enter a valid email.");
  if(phone&&!/^\+?[0-9 \-]{6,18}$/.test(phone))return msg("Phone number is not valid.");
  if(p.length<6)return msg("Password must be at least 6 characters.");if(p!==p2)return msg("Passwords do not match.");
  var salt=rnd(16);ls(K_USER,JSON.stringify({name:name,email:email,phone:phone,salt:salt,hash:await hash(p,salt),created:Date.now()}));
  setSess(false);enter();
}
async function doLogin(){
  var u=getUser();if(!u){view="signup";return draw()}
  var f=jget(K_FAIL,{n:0,until:0});
  if(f.until>Date.now())return msg("Too many failed attempts. Try again in "+Math.ceil((f.until-Date.now())/1000)+" seconds.");
  var email=$("auEmail").value.trim().toLowerCase(),p=$("auPw").value;
  var btn=$("auGo");btn.disabled=true;
  var ok=email===u.email&&(await hash(p,u.salt))===u.hash;
  btn.disabled=false;
  if(!ok){f.n=(f.n||0)+1;if(f.n>=5){f.until=Date.now()+60000;f.n=0}ls(K_FAIL,JSON.stringify(f));return msg("Wrong email or password.")}
  ls(K_FAIL,null);setSess($("auRem").checked);enter();
}
async function fbMail(to,subject,text){
  var c=cfg();if(!c.fbKey||!c.fbProj)throw new Error("Firebase is not set");
  var f={to:{arrayValue:{values:[{stringValue:to}]}},message:{mapValue:{fields:{subject:{stringValue:subject},text:{stringValue:text}}}}};
  var r=await timed("https://firestore.googleapis.com/v1/projects/"+encodeURIComponent(c.fbProj)+"/databases/(default)/documents/mail?key="+encodeURIComponent(c.fbKey),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:f})},15000);
  var j={};try{j=await r.json()}catch(e){}
  if(!r.ok)throw new Error((j.error&&j.error.message)||("HTTP "+r.status));
  var wait=function(ms){return new Promise(function(x){setTimeout(x,ms)})},last="";
  for(var i=0;i<4;i++){
    await wait(i?2500:2000);
    try{
      var g=await timed("https://firestore.googleapis.com/v1/"+j.name+"?key="+encodeURIComponent(c.fbKey),{method:"GET"},10000),d=await g.json();
      if(!g.ok)return {ok:true,unverified:true};
      var dv=d.fields&&d.fields.delivery&&d.fields.delivery.mapValue&&d.fields.delivery.mapValue.fields;
      if(dv&&dv.state){last=dv.state.stringValue;
        if(last==="SUCCESS")return {ok:true};
        if(last==="ERROR"){var er=dv.error&&dv.error.stringValue;throw new Error("mail extension error: "+(er||"unknown"))}
      }
    }catch(e){if(/extension error/.test(e.message))throw e;return {ok:true,unverified:true}}
  }
  throw new Error(last?"mail extension state: "+last+" (not delivered yet)":"saved in Firestore but NOT e-mailed: the \"Trigger Email from Firestore\" extension is not installed / not running for collection \"mail\"");
}
function digits(p){return String(p||"").replace(/\D/g,"").slice(-10)}
function whoOk(u){
  var email=$("auEmail").value.trim().toLowerCase(),phone=$("auPhone").value.trim();
  if(!u||(!email&&!phone))return false;
  if(email&&email!==u.email)return false;
  if(phone&&(!u.phone||digits(phone)!==digits(u.phone)))return false;
  return true;
}
async function sendCode(){
  var u=getUser();
  if(!whoOk(u))return msg("Enter the registered email or phone. It must match the account.");
  if(!servers().length&&!(cfg().fbKey&&cfg().fbProj))return msg("No App URL or Firebase is set. Ask the admin to configure one in Profile Settings.");
  var btn=$("auSend");btn.disabled=true;msg("Sending…",true);
  var code=String(100000+(parseInt(rnd(4),16)%900000)),salt=rnd(8),text="Your ITBL password reset code is: "+code+". It expires in 10 minutes.";
  ls(K_RST,JSON.stringify({h:await hash(code,salt),s:salt,exp:Date.now()+600000}));
  var c0=cfg(),mainU=appUrl(),bakU=backupUrl(),mail={action:"sendmail",to:u.email,subject:"ITBL password reset code",body:text};
  var via=function(url){return callApp(mail,url).then(function(r){if(r&&(r.ok||r.success))return r;throw new Error((r&&r.message)||"Server refused")})};
  var jobs=[];
  if(isExec(mainU))jobs.push(["Gmail (Main URL)",via(mainU)]);
  if(isExec(bakU)&&bakU!==mainU)jobs.push(["Gmail (Backup URL)",via(bakU)]);
  if(c0.fbMail&&c0.fbKey&&c0.fbProj)jobs.push(["Gmail (Firebase)",fbMail(u.email,"ITBL password reset code",text)]);
  if(!jobs.length&&isExec(ITBL_CENTRAL))jobs.push(["Gmail (Central)",via(ITBL_CENTRAL)]);
  if(u.phone)jobs.push(["SMS",sendAny({action:"sendsms",to:u.phone.replace(/[ \-]/g,""),body:text})]);
  var res=await Promise.all(jobs.map(function(j){return j[1].then(function(v){return {n:j[0],ok:true,u:v&&v.unverified}},function(e){return {n:j[0],ok:false,e:e&&e.message}})}));
  var any=res.some(function(r){return r.ok});if(!any)ls(K_RST,null);
  msg(res.map(function(r){return r.n+(r.ok?(r.u?": queued ✓ (delivery not verifiable)":": sent ✓"):": failed ✕"+(r.e?" ("+String(r.e).replace(/\s+/g," ").slice(0,160)+")":""))}).join(" · ")+(u.phone?"":" · No phone on this account"),any);
  btn.disabled=false;
}
async function doReset(){
  var u=getUser(),code=$("auCode").value.trim(),p=$("auPw").value,p2=$("auPw2").value;
  if(!whoOk(u))return msg("Enter the registered email or phone. It must match the account.");
  if(p.length<6)return msg("New password must be at least 6 characters.");if(p!==p2)return msg("Passwords do not match.");
  var ok=false;
  if(code){var r=jget(K_RST,null);ok=!!(r&&r.exp>Date.now()&&(await hash(code,r.s))===r.h);if(!ok)return msg("The code is wrong or has expired.")}
  else return msg("Enter the 6-digit code.");
  u.salt=rnd(16);u.hash=await hash(p,u.salt);ls(K_USER,JSON.stringify(u));ls(K_RST,null);ls(K_FAIL,null);
  view="login";draw();msg("Password reset. Please sign in.",true);
}
function logout(){clearSess();location.reload()}
function chip(){
  var u=getUser(),tb=document.querySelector(".topbar");if(!u)return;
  if($("suName")){$("suName").textContent=u.name||"User";$("suMail").textContent=u.email||"";$("suMail").title=u.email||"";$("suAv").textContent=(u.name||"U").charAt(0).toUpperCase()}
  if(!tb)return;
}

/* ---------- Profile page ---------- */
function say(id,t,ok){var m=$(id);if(m){m.textContent=t;m.className="pf-msg"+(ok?" ok":"")}}
function fill(){
  var u=getUser()||{},c=cfg();
  $("pfName").value=u.name||"";$("pfEmail").value=u.email||"";$("pfPhone").value=u.phone||"";
  $("pfAppUrl").value=c.appUrl||(typeof ITBL_CENTRAL!=="undefined"?ITBL_CENTRAL:"")||"";
  $("pfAppUrl2").value=backupUrl();$("pfFbKey").value=c.fbKey||"";$("pfFbProj").value=c.fbProj||"";
  ["pfTEmail","pfFEmail"].forEach(function(i){if(!$(i).value)$(i).value=u.email||""});
  ["pfTPhone","pfFPhone"].forEach(function(i){if(!$(i).value)$(i).value=u.phone||""});
  $("pfAppCode").textContent=CENTRAL_APPS_SCRIPT;$("pfFbNote").textContent=FB_NOTE;liveRun();
}
async function saveProfile(){
  var u=getUser(),name=$("pfName").value.trim(),email=$("pfEmail").value.trim().toLowerCase(),phone=$("pfPhone").value.trim();
  if(!name)return say("pfProfMsg","Enter your name.");if(!validEmail(email))return say("pfProfMsg","Enter a valid email.");
  if(phone&&!/^\+?[0-9 \-]{6,18}$/.test(phone))return say("pfProfMsg","Phone number is not valid.");
  u.name=name;u.email=email;u.phone=phone;ls(K_USER,JSON.stringify(u));setSess(!!ls(K_SESS));chip();say("pfProfMsg","Profile saved ✓",true);
}
async function changePw(){
  var u=getUser(),c=$("pfCur").value,n=$("pfNew").value,n2=$("pfNew2").value;
  if((await hash(c,u.salt))!==u.hash)return say("pfPwMsg","Current password is wrong.");
  if(n.length<6)return say("pfPwMsg","New password must be at least 6 characters.");if(n!==n2)return say("pfPwMsg","Passwords do not match.");
  if(n===c)return say("pfPwMsg","The new password must be different.");
  u.salt=rnd(16);u.hash=await hash(n,u.salt);ls(K_USER,JSON.stringify(u));$("pfCur").value=$("pfNew").value=$("pfNew2").value="";say("pfPwMsg","Password changed ✓",true);
}
function out(id,txt,ok){var o=$(id);o.textContent=txt;o.className="pf-out"+(ok===true?" ok":ok===false?" bad":"")}
function pretty(o){return JSON.stringify(o,null,2)}
function readTest(p){
  var email=$(p+"Email").value.trim(),phone=$(p+"Phone").value.trim(),text=$(p+"Text").value,type=$(p+"Enc").value;
  if(email&&!validEmail(email))throw new Error("Email is not valid.");
  if(phone&&!/^\+[1-9][0-9]{6,14}$/.test(phone.replace(/[ \-]/g,"")))throw new Error("Enter the phone in E.164 format, e.g. +8801712345678");
  return {email:email,phone:phone.replace(/[ \-]/g,""),text:text,encoding:type,encoded:enc(email+"|"+phone+"|"+text,type)};
}
async function appPing(w){
  var url=$(w===2?"pfAppUrl2":"pfAppUrl").value.trim();out("pfAppOut","Pinging…");
  try{
    if(!/^https:\/\/script\.google\.com\/.+\/exec$/.test(url))throw new Error("The URL must end with …/exec.");
    var r=await timed(url,{method:"GET"},20000),t=await r.text();
    out("pfAppOut","HTTP "+r.status+"\n"+t.slice(0,600),r.ok);
  }catch(e){out("pfAppOut","✕ "+e.message+"\n(Deploy → Who has access: Anyone)",false)}
}
async function appSend(w){
  var url=$(w===2?"pfAppUrl2":"pfAppUrl").value.trim();
  try{
    var d=readTest("pfT");out("pfAppOut","Sending…");
    var r=await callApp({action:"itbltest",email:d.email,phone:d.phone,encoded:d.encoded,encoding:d.encoding},url);
    out("pfAppOut","Sent payload:\n"+pretty({email:d.email,phone:d.phone,encoding:d.encoding,encoded:d.encoded})+"\n\nServer reply:\n"+pretty(r),!!(r&&r.ok));
  }catch(e){out("pfAppOut","✕ "+e.message,false)}
}
function fbCfg(){
  var key=$("pfFbKey").value.trim(),proj=$("pfFbProj").value.trim();
  if(!key||!proj)throw new Error("Both API Key and Project ID are required.");
  if(!/^[a-z0-9\-]+$/i.test(proj))throw new Error("Project ID is not valid.");
  saveCfg({fbKey:key,fbProj:proj});return {key:key,proj:proj};
}
async function fbAuth(){
  try{
    var c=fbCfg(),d=readTest("pfF");if(!d.email)throw new Error("Enter an email.");out("pfFbOut","Sending…");
    var r=await timed("https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key="+encodeURIComponent(c.key),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({requestType:"PASSWORD_RESET",email:d.email})},20000);
    var j=await r.json();
    if(r.ok)out("pfFbOut","✓ Firebase email request accepted for "+d.email+"\n"+pretty(j),true);
    else{var m=(j.error&&j.error.message)||"error";out("pfFbOut",(m==="EMAIL_NOT_FOUND"?"✓ Firebase connected (API key ok), but this email is not registered in Firebase Auth.\n":"✕ ")+m+"\n"+pretty(j),m==="EMAIL_NOT_FOUND")}
  }catch(e){out("pfFbOut","✕ "+e.message,false)}
}
var lastDoc="";
async function fbWrite(){
  try{
    var c=fbCfg(),d=readTest("pfF");out("pfFbOut","Writing…");
    var body={fields:{email:{stringValue:d.email},phone:{stringValue:d.phone},text:{stringValue:d.text},encoding:{stringValue:d.encoding},encoded:{stringValue:d.encoded},createdAt:{timestampValue:new Date().toISOString()}}};
    var r=await timed("https://firestore.googleapis.com/v1/projects/"+encodeURIComponent(c.proj)+"/databases/(default)/documents/itbl_tests?key="+encodeURIComponent(c.key),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)},20000);
    var j=await r.json();
    if(r.ok){lastDoc=String(j.name||"");out("pfFbOut","✓ Document written\n"+lastDoc+"\n\nNote: no SMS is sent. The phone number is only saved in Firestore.",true)}
    else out("pfFbOut","✕ "+((j.error&&j.error.message)||r.status)+"\n(Check Firestore rules; see the setup notes.)",false);
  }catch(e){out("pfFbOut","✕ "+e.message,false)}
}
async function fbRead(){
  try{
    var c=fbCfg();if(!lastDoc)throw new Error("Run '2) Write test doc' first.");out("pfFbOut","Reading…");
    var r=await timed("https://firestore.googleapis.com/v1/"+lastDoc+"?key="+encodeURIComponent(c.key),{method:"GET"},20000),j=await r.json();
    out("pfFbOut",r.ok?"✓ Read back:\n"+pretty(j.fields):"✕ "+((j.error&&j.error.message)||r.status),r.ok);
  }catch(e){out("pfFbOut","✕ "+e.message,false)}
}
function copyEl(id){
  var t=$(id).textContent,done=function(){alert("Copied ✓")};
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(done,function(){alert("Copy failed")});
  else{var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy");done()}catch(e){alert("Copy failed")}a.remove()}
}

var APPS_CODE=`// Script properties (Project Settings > Script properties):
//   ALLOWED_TO  = comma-separated emails / phones that may receive messages (required)
//   SMS_URL     = optional SMS gateway URL containing {to} and {msg}
function out(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
function prop(k){return PropertiesService.getScriptProperties().getProperty(k)||'';}
function allowed(v){return !!v&&prop('ALLOWED_TO').toLowerCase().split(',').map(function(x){return x.trim();}).indexOf(String(v).toLowerCase())>=0;}
function sms(to,msg){
  var u=prop('SMS_URL');if(!u||!allowed(to))return false;
  var r=UrlFetchApp.fetch(u.replace('{to}',encodeURIComponent(to)).replace('{msg}',encodeURIComponent(msg)),{muteHttpExceptions:true});
  return r.getResponseCode()<300;
}
function decodeVal(v,type){
  if(type==='base64')return Utilities.newBlob(Utilities.base64Decode(v)).getDataAsString();
  if(type==='url')return decodeURIComponent(v);
  if(type==='hex'){var b=[];for(var i=0;i<v.length;i+=2){var n=parseInt(v.substr(i,2),16);b.push(n>127?n-256:n);}return Utilities.newBlob(b).getDataAsString();}
  return v;
}
function doGet(){return out({ok:true,service:'ITBL test',time:new Date().toISOString()});}
function doPost(e){
  try{
    var d=JSON.parse((e.postData&&e.postData.contents)||'{}');
    if(d.action==='sendmail'){
      if(!allowed(d.to))return out({ok:false,message:'Recipient is not in ALLOWED_TO'});
      MailApp.sendEmail(d.to,d.subject||'ITBL',d.body||'');return out({ok:true,sent:true});
    }
    if(d.action==='sendsms'){
      var ok=sms(d.to,d.body||'');return out({ok:ok,message:ok?'sent':'SMS not sent: check ALLOWED_TO / SMS_URL'});
    }
    if(d.action==='itbltest'){
      var text='ITBL test: '+decodeVal(d.encoded||'',d.encoding||'none');
      var mail=false;if(allowed(d.email)){MailApp.sendEmail(d.email,'ITBL App URL test',text);mail=true;}
      var s=sms(d.phone,text);
      return out({ok:mail||s,emailSent:mail,smsSent:s,message:(mail||s)?'sent':'Nothing sent: check ALLOWED_TO / SMS_URL'});
    }
    return out({ok:false,message:'unknown action'});
  }catch(err){return out({ok:false,message:String(err)});}
}`;
var FB_NOTE=[
"1) console.firebase.google.com → your project → Project settings → copy the Web API Key and Project ID.",
"2) Build → Authentication → Get started (enable Email/Password). The test email must exist as a user.",
"3) Build → Firestore Database → Create. Rules (for testing only, turn off afterwards):",
"",
"rules_version = '2';",
"service cloud.firestore {",
"  match /databases/{database}/documents {",
"    match /itbl_tests/{doc} { allow create, get: if true; }",
"  }",
"}",
"",
"4) If the API key is restricted, allow your site and the Identity Toolkit and Firestore APIs.",
"5) Reset codes: install the Firebase extension \"Trigger Email from Firestore\" (collection: mail, SMTP/Gmail). Rules: match /mail/{d} { allow create, get: if true; }  (spam risk: restrict with request.resource.data.to[0]=='you@gmail.com').",
"6) This page does not send SMS through Firebase. Phone Auth needs extra setup (reCAPTCHA)."
].join("\n");

/* ---------- live status + failover ---------- */
function isExec(u){return /^https:\/\/script\.google\.com\/.+\/exec$/.test(u||"")}
function servers(){
  var c=cfg(),l=[["Primary",appUrl()],["Backup",backupUrl()],["Central",typeof ITBL_CENTRAL!=="undefined"?ITBL_CENTRAL:""]],seen={};
  return l.filter(function(x){if(!isExec(x[1])||seen[x[1]])return false;return seen[x[1]]=true});
}
async function sendAny(payload){
  var log=[],l=servers();
  for(var i=0;i<l.length;i++){
    try{var r=await callApp(payload,l[i][1]);if(r&&(r.ok||r.success))return {via:l[i][0],reply:r,log:log};throw new Error((r&&r.message)||"Server refused")}
    catch(e){log.push(l[i][0]+": "+e.message)}
  }
  var err=new Error(log.join("\n")||"No App URL is set.");throw err;
}
function dot(id,label,state,note){if(id==="lvFb"){var bg=$("pfFbBadge");if(bg){bg.className="pf-badge "+(state||"");bg.textContent=state==="on"?"✓ Connected":state==="off"?"✕ Disconnected":note==="not set"?"Not set":"⏳ Checking…"}}var e=$(id);if(!e)return;e.className="pf-dot "+(state||"");e.textContent=(state==="on"?"✓ ":state==="off"?"✕ ":"")+label+": "+note}
async function liveApp(id,label,u){
  if(!u)return dot(id,label,"","not set");
  if(!isExec(u))return dot(id,label,"off","URL is not valid");
  dot(id,label,"","checking…");
  try{var r=await timed(u,{method:"GET"},15000),j=JSON.parse(await r.text());
    if(!(j.ok||j.success))throw 0;
    dot(id,label,"on",j.service==="ITBL test"?"connected":"reachable (not the test/mail script)");
  }catch(e){dot(id,label,"off","not connected")}
}
async function liveFb(){
  var c=cfg();if(!c.fbKey||!c.fbProj)return dot("lvFb","Firebase","","not set");
  dot("lvFb","Firebase","","checking…");
  try{var r=await timed("https://firestore.googleapis.com/v1/projects/"+encodeURIComponent(c.fbProj)+"/databases/(default)/documents/itbl_tests/_ping?key="+encodeURIComponent(c.fbKey),{method:"GET"},15000),j=await r.json();
    var m=(j.error&&j.error.message)||"";
    if(r.ok||r.status===403||(r.status===404&&/^Document /.test(m)))dot("lvFb","Firebase","on","connected");else dot("lvFb","Firebase","off",m||("HTTP "+r.status));
  }catch(e){dot("lvFb","Firebase","off","not connected")}
}
function saveFields(){}
function liveRun(){var c=cfg();liveApp("lvApp","Primary App URL",appUrl());liveApp("lvBak","Backup App URL",backupUrl());liveFb()}
function liveNow(){saveFields();liveRun()}
async function failover(){
  saveFields();
  try{
    var d=readTest("pfT");if(!d.email&&!d.phone)throw new Error("Enter an email or phone in the App URL Test box.");
    var code=String(100000+(parseInt(rnd(4),16)%900000));out("lvOut","Sending…");
    try{
      var r=await sendAny({action:"itbltest",email:d.email,phone:d.phone,encoded:enc("code "+code,d.encoding),encoding:d.encoding});
      out("lvOut","✓ Sent via "+r.via+" server. Test code: "+code+"\n"+pretty(r.reply)+(r.log.length?"\nFailed first:\n"+r.log.join("\n"):""),true);
    }catch(e){
      var c=cfg(),extra="";
      if(c.fbKey&&c.fbProj){
        var body={fields:{email:{stringValue:d.email},phone:{stringValue:d.phone},text:{stringValue:"Undelivered test message"},createdAt:{timestampValue:new Date().toISOString()}}};
        try{var w=await timed("https://firestore.googleapis.com/v1/projects/"+encodeURIComponent(c.fbProj)+"/databases/(default)/documents/itbl_tests?key="+encodeURIComponent(c.fbKey),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)},15000);extra=w.ok?"\nSaved a record in Firestore (this does NOT deliver the code).":"\nFirestore backup record failed (HTTP "+w.status+")."}catch(x){extra="\nFirestore is not reachable either."}
      }
      out("lvOut","✕ The code was not delivered.\n"+e.message+extra,false);
    }
  }catch(e){out("lvOut","✕ "+e.message,false)}
}
setInterval(function(){var p=$("page-profile");if(p&&p.style.display!=="none"&&!document.hidden)liveRun()},60000);
window.itblLive=liveNow;window.itblFailover=failover;

window.itblLogout=logout;window.itblSaveProfile=saveProfile;window.itblChangePw=changePw;
window.itblAppPing=appPing;window.itblAppSend=appSend;window.itblFbAuth=fbAuth;window.itblFbWrite=fbWrite;window.itblFbRead=fbRead;window.itblCopyEl=copyEl;

var _sp=window.showPage;
if(typeof _sp==="function")window.showPage=function(k){var r=_sp.apply(this,arguments);if(k==="profile")fill();return r};

function drawBoot(){
  var ov=$("itblAuth");if(!ov){ov=document.createElement("div");ov.id="itblAuth";document.body.appendChild(ov)}
  var logo=(typeof LOGO_SRC!=="undefined"&&LOGO_SRC)?'<img class="au-logo" alt="Infozillion Teletech BD" src="'+LOGO_SRC+'">':"";
  ov.innerHTML='<div class="au-card" style="text-align:center">'+logo+'<h2>Report Operations</h2><p class="au-sub">Loading…</p></div>';
}
function bootPull(){
  var base=(typeof ITBL_CENTRAL!=="undefined"&&ITBL_CENTRAL)||"";
  if(!isExec(base))return Promise.resolve();
  var c=new AbortController(),t=setTimeout(function(){c.abort()},6000);
  return fetch(base+(base.indexOf("?")>0?"&":"?")+"action=settings",{redirect:"follow",signal:c.signal}).then(function(r){return r.json()}).then(function(j){
    clearTimeout(t);var e=j&&j.items&&j.items[K_USER];
    if(e&&e.v&&!getUser()){try{(typeof lsRawSet==="function"?lsRawSet:function(k,v){localStorage.setItem(k,v)})(K_USER,e.v)}catch(x){}}
  },function(){clearTimeout(t)});
}
window.itblRedrawAuth=function(){
  var ov=$("itblAuth");if(!ov||sessOk())return;
  if(getUser()&&view==="signup")view="login";
  var typed=Array.prototype.some.call(ov.querySelectorAll("input"),function(i){return i.type!=="checkbox"&&i.id!=="auEmail"&&i.value});
  if(!typed)draw();
};
if(sessOk()){document.documentElement.classList.remove("itbl-locked");chip()}
else{
  document.documentElement.classList.add("itbl-locked");
  if(!getUser()){drawBoot();bootPull().then(draw,draw)}   /* new device: fetch the central account first, so only the final view is ever shown */
  else draw();
}
})();
</script>

<script>
/* =====================================================================
 * v7 ADDITIONS (status by threshold · profile picture · profile/FAQ central sync)
 * ===================================================================== */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const ALERT_STATUS="High Alert";

/* ---------- 1. Report Status: automatic by High-count threshold (default Normal) ---------- */
window.itblAutoStatus=function(kind,type){
  try{
    const lim=hlGet();let over=false;
    if(kind==="r9"){const d=r9State[type];if(!d)return;over=Object.keys(d.map||{}).some(cl=>Object.values(d.map[cl]).reduce((a,n)=>a+n,0)>lim)}
    else{const d=r1State[type];if(!d)return;const by={};d.selected.forEach(x=>{const c=x.client||"null";by[c]=(by[c]||0)+1});over=Object.values(by).some(n=>n>lim)}
    const el=$(kind+(type==="mno"?"Mno":"Iptsp")+"ReportStatus");
    if(el&&!el.dataset.userEdited)el.value=over?ALERT_STATUS:"Normal";
  }catch(e){}
};
["r9","r1"].forEach(k=>["Mno","Iptsp"].forEach(t=>{const el=$(k+t+"ReportStatus");if(el)el.addEventListener("input",ev=>{if(ev.isTrusted)el.dataset.userEdited="1"})}));
/* a new upload starts again from Normal */
["r9Load","r1Load"].forEach(fn=>{const f=window[fn];if(typeof f!=="function")return;
  window[fn]=function(type){try{const el=$(fn.slice(0,2)+(type==="mno"?"Mno":"Iptsp")+"ReportStatus");if(el){delete el.dataset.userEdited;el.value="Normal"}}catch(e){}return f.apply(this,arguments)}});

/* ---------- 2. Central push helper (profile / password / picture / FAQ) ---------- */
async function pushKeys(keys,extra){
  if(!ITBL_CENTRAL)return "off";
  const items=Object.assign({},extra||{});
  (keys||[]).forEach(k=>{const v=localStorage.getItem(k);if(v!=null)items[skey(k)]=v});
  setSyncStatus("pending");
  const r=await centralCall({action:"set",pw:centralPw(),items});
  if(r&&r.success){setSyncStatus(true);try{lsRawSet("itblLastSync",new Date().toISOString())}catch(e){}return "on"}
  setSyncStatus(null);return r&&r.wrong?"wrong":"pending";
}
const TICK={on:" · 🌐 Central sync ✓ — applied on every browser and device",off:" · ✕ Central sync not connected — saved on this browser only",pending:" · ⏳ Central sync pending — server not reachable, will retry",wrong:" · ⚠ Server password differs — saved on this browser only"};
async function pushAndShow(msgId,baseText,keys){
  const m=$(msgId);
  if(m){m.className="pf-msg ok";m.textContent=baseText+(ITBL_CENTRAL?" · ⏳ syncing…":"")}
  const st=await pushKeys(keys);
  if(m){m.className="pf-msg"+(st==="on"?" ok":"");m.textContent=baseText+TICK[st]}
  return st;
}
["itblSaveProfile","itblChangePw"].forEach(n=>{
  const f=window[n];if(typeof f!=="function")return;const msg=n==="itblSaveProfile"?"pfProfMsg":"pfPwMsg";
  window[n]=async function(){
    await f.apply(this,arguments);
    const m=$(msg);
    if(m&&m.classList.contains("ok")&&!/syncing|Central sync/.test(m.textContent)){await pushAndShow(msg,m.textContent.replace(/\s*·.*$/,""),["itblAuthUser","itblProfileCfg"])}
    paintAvatar();
  };
});

/* ---------- 3. Profile picture (like a Gmail avatar) ---------- */
function getU(){try{return JSON.parse(localStorage.getItem("itblAuthUser")||"null")}catch(e){return null}}
window.paintAvatar=function(){
  const u=getU(),pic=u&&u.pic;
  const sn=$("suName"),sm=$("suMail");
  if(u&&sn){sn.textContent=u.name||"User";if(sm){sm.textContent=u.email||"";sm.title=u.email||""}}
  ["suAv","pfPhotoBox"].forEach(id=>{
    const e=$(id);if(!e)return;
    if(pic){e.style.backgroundImage="url("+pic+")";e.classList.add("has-pic")}
    else{e.style.backgroundImage="";e.classList.remove("has-pic");e.textContent=((u&&u.name)||"U").charAt(0).toUpperCase()}
  });
};
function fileToSquare(file,size){
  return new Promise((res,rej)=>{
    const img=new Image(),url=URL.createObjectURL(file);
    img.onload=()=>{
      const s=Math.min(img.naturalWidth,img.naturalHeight),c=document.createElement("canvas");c.width=c.height=size;
      const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,size,size);
      g.drawImage(img,(img.naturalWidth-s)/2,(img.naturalHeight-s)/2,s,s,0,0,size,size);
      URL.revokeObjectURL(url);res(c.toDataURL("image/jpeg",0.85));
    };
    img.onerror=()=>{URL.revokeObjectURL(url);rej(Error("This file is not a readable image."))};
    img.src=url;
  });
}
async function setPic(dataUrl){
  const u=getU();if(!u)return;
  if(dataUrl)u.pic=dataUrl;else delete u.pic;
  lsRawSet("itblAuthUser",JSON.stringify(u));   /* pushed explicitly below */
  paintAvatar();
  await pushAndShow("pfProfMsg",dataUrl?"Profile picture saved ✓":"Profile picture removed ✓",["itblAuthUser"]);
}
window.pfPhotoPick=function(){const f=$("pfPhotoFile");if(f)f.click()};
window.pfPhotoRemove=function(){setPic(null)};
(function(){const f=$("pfPhotoFile");if(!f)return;
  f.addEventListener("change",async function(){
    const file=this.files&&this.files[0];this.value="";if(!file)return;
    try{if(!/^image\//.test(file.type))throw Error("Choose an image file (JPG, PNG, WebP).");await setPic(await fileToSquare(file,160))}
    catch(e){const m=$("pfProfMsg");if(m){m.className="pf-msg";m.textContent=e.message}}
  });
})();
/* keep an already signed-in browser signed in after the login e-mail is changed on another device */
window.itblFixSession=function(){
  try{const u=getU();if(!u)return;
    [sessionStorage,localStorage].forEach(st=>{const raw=st.getItem("itblSession");if(!raw)return;const s=JSON.parse(raw);if(s&&s.u!==u.email){s.u=u.email;st.setItem("itblSession",JSON.stringify(s))}});
  }catch(e){}
};
(function(){const sp=window.showPage;window.showPage=function(k){const r=sp.apply(this,arguments);if(k==="profile")setTimeout(paintAvatar,0);return r}})();
window.addEventListener("load",()=>{paintAvatar();setTimeout(paintAvatar,1200)});
paintAvatar();

/* ---------- 4. FAQ: admin edit + central sync ---------- */
window.faqCleanHtml=function(){
  const c=$("faqEditor").cloneNode(true);c.removeAttribute("contenteditable");
  c.querySelectorAll("[style]").forEach(e=>{e.style.display="";if(!(e.getAttribute("style")||"").trim())e.removeAttribute("style")});
  c.querySelectorAll("details[open]").forEach(d=>d.removeAttribute("open"));
  return c.innerHTML;
};
window.faqToggleEdit=function(){
  const ed=$("faqEditor"),b=$("faqEditBtn");if(!ed)return;
  if(ed.contentEditable==="true"){ed.contentEditable="false";if(b)b.textContent="✏️ Edit FAQ (admin)";return}
  askSettingsPassword(()=>{ed.contentEditable="true";if(b)b.textContent="🔒 Stop editing";const st=$("faqState");if(st)st.textContent="Editing — click Save & Confirm to publish to all devices";ed.focus()});
};
window.faqSaveConfirm=function(){
  const ed=$("faqEditor");if(!ed)return;
  askSettingsPassword(async()=>{
    const html=window.faqCleanHtml(),st=$("faqState");
    try{lsRawSet(FAQ_KEY,html)}catch(e){alert("Could not save: "+e.message);return}
    ed.dataset.dirty="";ed.contentEditable="false";const b=$("faqEditBtn");if(b)b.textContent="✏️ Edit FAQ (admin)";
    if(st)st.textContent="Saved ✓"+(ITBL_CENTRAL?" · ⏳ syncing…":"");
    const r=await pushKeys([FAQ_KEY]);
    if(st)st.textContent="Saved & Confirmed ✓"+TICK[r];
    syncToast(r==="on"?"FAQ saved for all computers ✓":"FAQ saved on this browser"+(r==="off"?" (central sync not connected)":" (central sync pending)"),r==="on");
  });
};
(function(){const ed=$("faqEditor");if(ed)ed.addEventListener("input",()=>{ed.dataset.dirty="1"})})();
/* a FAQ changed on another device appears here without a manual reload */
window.faqRefreshFromStore=function(){
  const ed=$("faqEditor");if(!ed||ed.dataset.dirty==="1"||ed.contentEditable==="true")return;
  const v=lsGet(FAQ_KEY);if(v&&v!==window.faqCleanHtml()){ed.innerHTML=v;const st=$("faqState");if(st)st.textContent="Updated from central sync ✓"}
};
})();

</script>
<script>
/* =====================================================================
 * v8: Forgot settings password (code by e-mail) — syncs to all devices
 * ===================================================================== */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const RK="itblSetPwReset";
let mode=null;
function urls(){
  let c={};try{c=JSON.parse(localStorage.getItem("itblProfileCfg")||"{}")}catch(e){}
  const l=[c.appUrl,c.appUrl2||(typeof BACKUP_BAKED!=="undefined"?BACKUP_BAKED:""),ITBL_CENTRAL].map(x=>String(x||"").trim()).filter(x=>/^https:\/\/script\.google\.com\/.+\/exec$/.test(x));
  return l.filter((x,i)=>l.indexOf(x)===i);
}
async function post(url,body){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);
  try{const r=await fetch(url,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body),signal:c.signal,redirect:"follow"});return await r.json()}
  finally{clearTimeout(t)}
}
async function hash(t){
  try{if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}}catch(e){}
  let h=5381;for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return "d"+(h>>>0).toString(16);
}
function rnd6(){const a=new Uint32Array(1);(window.crypto||{getRandomValues:x=>{x[0]=Math.floor(Math.random()*4e9)}}).getRandomValues(a);return String(100000+(a[0]%900000))}
function mask(e){e=String(e||"");const i=e.indexOf("@");return i<2?e:e.charAt(0)+"***"+e.slice(i)}
function adminUser(){try{return JSON.parse(localStorage.getItem("itblAuthUser")||"null")}catch(e){return null}}

window.itblForgotSettingsPw=function(){
  if($("pwResetOv"))return;
  mode=null;
  const ov=document.createElement("div");ov.id="pwResetOv";
  ov.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:100001;display:flex;align-items:center;justify-content:center;padding:12px";
  const inp='style="width:100%;box-sizing:border-box;padding:9px;border:1px solid #bdb9aa;border-radius:7px;font-size:14px;margin-top:4px"';
  ov.innerHTML='<div style="background:#fff;border:2px solid #15803d;border-radius:12px;padding:20px 22px;width:min(94vw,380px);box-shadow:0 8px 30px rgba(0,0,0,.35);max-height:92vh;overflow:auto">'
   +'<div style="font-weight:800;font-size:16px;margin-bottom:6px">🔑 Forgot settings password</div>'
   +'<div style="font-size:12.5px;color:#555;line-height:1.5">A 6-digit code is sent to the admin e-mail. It is valid for 10 minutes. Then choose a new password; with Central Sync connected it is applied on every device.</div>'
   +'<button class="btn small" id="fpSend" type="button" style="margin:12px 0 4px">📧 Send code</button>'
   +'<div id="fpMsg" style="font-size:12.5px;min-height:34px;color:#555;line-height:1.45"></div>'
   +'<label style="font-size:12.5px;font-weight:700">Code from e-mail</label><input id="fpCode" '+inp+' inputmode="numeric" autocomplete="one-time-code" maxlength="6">'
   +'<label style="font-size:12.5px;font-weight:700;display:block;margin-top:8px">New password (min 6)</label><input id="fpP1" type="password" autocomplete="new-password" '+inp+'>'
   +'<label style="font-size:12.5px;font-weight:700;display:block;margin-top:8px">Confirm new password</label><input id="fpP2" type="password" autocomplete="new-password" '+inp+'>'
   +'<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px"><button class="btn small secondary" id="fpCancel" type="button">Cancel</button><button class="btn small" id="fpReset" type="button">Reset password</button></div></div>';
  document.body.appendChild(ov);
  const msg=(t,ok)=>{const m=$("fpMsg");m.textContent=t;m.style.color=ok===true?"#166534":ok===false?"#b91c1c":"#555"};
  const close=()=>ov.remove();
  $("fpCancel").onclick=close;
  $("fpSend").onclick=async()=>{
    const btn=$("fpSend");btn.disabled=true;msg("Sending code…");
    try{
      if(ITBL_CENTRAL){
        const r=await centralCall({action:"pwreset_send"});
        if(r&&r.success){mode="central";msg("✓ Code sent to "+(r.sentTo||"the admin e-mail")+". Valid for 10 minutes.",true);return}
        if(r&&r.rate){msg(r.message||"Please wait a minute before asking again.",false);return}
        if(r&&!r.wrong&&r.message){msg("Server: "+r.message,false)}
      }
      const u=adminUser();
      if(!u||!u.email){msg("No admin e-mail is saved on this device. Install the updated Central Apps Script (Central Control) so the code can go to the script owner's Gmail.",false);return}
      const l=urls();
      if(!l.length){msg("No App URL / Central URL is set, so no e-mail can be sent.",false);return}
      const code=rnd6(),salt=Math.random().toString(36).slice(2);
      lsRawSet(RK,JSON.stringify({h:await hash(salt+"|"+code),s:salt,exp:Date.now()+600000}));
      let sent=false;const errs=[];
      for(const url of l){
        try{const r=await post(url,{action:"sendmail",to:u.email,subject:"ITBL settings password reset code",body:"Your ITBL settings password reset code is: "+code+". It expires in 10 minutes. If you did not request it, ignore this e-mail."});
          if(r&&(r.ok||r.success)){sent=true;break}errs.push((r&&r.message)||"refused")}
        catch(e){errs.push(e.name==="AbortError"?"timeout":e.message)}
      }
      if(sent){mode="local";msg("✓ Code sent to "+mask(u.email)+". Valid for 10 minutes.",true)}
      else{localStorage.removeItem(RK);msg("Could not send the e-mail ("+errs.join("; ")+"). Update the Central Apps Script from Central Control and try again.",false)}
    }finally{btn.disabled=false}
  };
  $("fpReset").onclick=async()=>{
    const code=$("fpCode").value.trim(),p=$("fpP1").value,p2=$("fpP2").value;
    if(!code)return msg("Enter the code from the e-mail.",false);
    if(p.length<6)return msg("New password must be at least 6 characters.",false);
    if(p!==p2)return msg("Passwords do not match.",false);
    const btn=$("fpReset");btn.disabled=true;msg("Checking…");
    try{
      let serverDone=false;
      if(ITBL_CENTRAL){
        const r=await centralCall({action:"pwreset_confirm",code,newpw:p});
        if(r&&r.success)serverDone=true;
        else if(r&&r.message&&!r.wrong&&!r.badcode){msg("Server: "+r.message,false);return}
      }
      if(!serverDone){
        let rec=null;try{rec=JSON.parse(localStorage.getItem(RK)||"null")}catch(e){}
        const ok=!!(rec&&rec.exp>Date.now()&&(await hash(rec.s+"|"+code))===rec.h);
        if(!ok)return msg("The code is wrong or has expired.",false);
        localStorage.removeItem(RK);
      }
      lsRawSet(SETTINGS_PASSWORD_KEY,p);window.__itblPw=p;window.__itblPwAt=Date.now();
      close();const lk=$("pwOverlay");if(lk)lk.remove();
      if(serverDone){syncToast("Settings password reset ✓ — applied on every device",true);try{setSyncStatus(true)}catch(e){}}
      else if(ITBL_CENTRAL){alert("The password was reset on this browser only.\n\nTo apply it on every device, install the updated Central Apps Script (Central Control → Apps Script code), deploy a new version, then use Forgot password again.")}
      else syncToast("Settings password reset ✓",true);
    }finally{btn.disabled=false}
  };
  setTimeout(()=>{const b=$("fpSend");if(b)b.focus()},50);
};
})();

</script>
<script>
/* App URL card: password lock + edit + central sync (all devices) */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const card=$("pfAppUrl").closest(".card"),body=card.querySelector(".card-body");
const bar=document.createElement("div");bar.className="card-body";bar.style.cssText="display:flex;gap:10px;flex-wrap:wrap;align-items:center";
bar.innerHTML='<span class="small-note" style="flex:1;min-width:200px;margin:0">🔒 App URL settings are locked. Enter the settings password to open, edit or test them.</span><button class="btn" type="button" id="pfUnlock">🔓 Unlock</button><button class="btn secondary" type="button" onclick="itblForgotSettingsPw()">🔑 Forgot password?</button>';
card.insertBefore(bar,body);
const ctl=document.createElement("div");ctl.className="actions";ctl.style.marginBottom="10px";
ctl.innerHTML='<button class="btn secondary" type="button" id="pfEd">✏️ Edit URLs</button><button class="btn" type="button" id="pfSv" disabled>💾 Save &amp; sync to all devices</button><button class="btn secondary" type="button" id="pfLk">🔒 Lock</button><span id="pfAppMsg" class="small-note" style="margin:0"></span>';
body.insertBefore(ctl,body.firstChild);
const ins=[$("pfAppUrl"),$("pfAppUrl2")],msg=(t,ok)=>{const m=$("pfAppMsg");m.textContent=t;m.style.color=ok?"#166534":"#b91c1c"};
function edit(on){ins.forEach(i=>i.readOnly=!on);$("pfSv").disabled=!on}
function show(on){body.style.display=on?"":"none";bar.style.display=on?"none":"flex";edit(false);if(!on)msg("")}
show(false);
$("pfUnlock").onclick=()=>askSettingsPassword(()=>show(true));
$("pfLk").onclick=()=>show(false);
$("pfEd").onclick=()=>needPerm(()=>{edit(true);ins[0].focus();msg("Editing — click Save & sync when done.",true)});
$("pfSv").onclick=()=>needPerm(async()=>{
  const u=ins.map(i=>i.value.trim()),ok=x=>!x||/^https:\/\/script\.google\.com\/.+\/exec$/.test(x);
  if(!u[0]||!ok(u[0])||!ok(u[1]))return msg("URL must look like https://script.google.com/macros/s/…/exec",false);
  let c={};try{c=JSON.parse(localStorage.getItem("itblProfileCfg")||"{}")}catch(e){}
  c.appUrl=u[0];c.appUrl2=u[1];const v=JSON.stringify(c);localStorage.setItem("itblProfileCfg",v);
  edit(false);msg("Saved on this browser · ⏳ syncing…",true);
  if(!ITBL_CENTRAL)return msg("Saved on this browser only — Central Sync is not connected.",false);
  const r=await centralCall({action:"set",pw:centralPw(),items:{itblProfileCfg:v}});
  if(r&&r.success){msg("Saved ✓ 🌐 applied on every device (they update within ~45 s)",true);try{itblLive()}catch(e){}}
  else msg(r&&r.wrong?"Server password differs — saved on this browser only.":"Server not reachable — saved here, will retry.",false);
});
const sp=window.showPage;if(typeof sp==="function")window.showPage=function(k){const r=sp.apply(this,arguments);if(k==="profile")show(false);return r};
})();
</script>
<script>
(function(){
"use strict";
const $=id=>document.getElementById(id);
const h=$("pfFbHead");if(h)h.onclick=()=>{const b=$("pfFbBody");b.style.display=b.style.display==="none"?"":"none"};
function urls(){let c={};try{c=JSON.parse(localStorage.getItem("itblProfileCfg")||"{}")}catch(e){}
  const l=[c.appUrl,c.appUrl2,typeof ITBL_CENTRAL!=="undefined"?ITBL_CENTRAL:""].map(x=>String(x||"").trim()).filter(x=>/^https:\/\/script\.google\.com\/.+\/exec$/.test(x));
  return l.filter((x,i)=>l.indexOf(x)===i)}
async function ping(u){const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);
  try{const r=await fetch(u,{signal:c.signal,redirect:"follow"}),j=JSON.parse(await r.text());return !!(j.ok||j.success)}catch(e){return false}finally{clearTimeout(t)}}
let busy=false,searching=false,syncing=false,syncFail=false,last={st:"🔍",tip:"Checking server…",cls:"su-search"};
function paint(){const e=$("suConn");if(!e)return;let st,tip,cls;
  if(searching){st="🔍";tip="Checking server…";cls="su-search"}
  else if(syncing){st="🔄";tip="Processing — syncing with server…";cls="su-proc"}
  else if(syncFail){st="⏳";tip="Server not reachable — pending / retrying";cls="su-pend"}
  else{st=last.st;tip=last.tip;cls=last.cls}
  if(e.textContent!==st||e.dataset.c!==cls){e.textContent=st;e.dataset.c=cls;e.className="su-conn "+cls}
  e.title=tip}
async function chk(){
  const e=$("suConn");if(!e||busy)return;busy=true;searching=true;paint();
  const l=urls();let st,tip,cls;
  if(!l.length){st="⚪";tip="No server URL set";cls=""}
  else{const r=await Promise.all(l.map(ping));
    if(r.some(Boolean)){st="✅";tip="Server connected ("+r.filter(Boolean).length+"/"+l.length+" URL online)";cls="su-ok"}else{st="⏳";tip="Server not reachable — pending / retrying";cls="su-pend"}}
  last={st,tip,cls};searching=false;busy=false;paint()}
const _ss=window.setSyncStatus;
if(typeof _ss==="function")window.setSyncStatus=function(x){const r=_ss.apply(this,arguments);syncing=(x==="pending");syncFail=(x===null);paint();return r};
window.addEventListener("load",()=>setTimeout(chk,1500));
setInterval(()=>{if(!document.hidden)chk()},60000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)chk()});
const lv=window.itblLive;if(typeof lv==="function")window.itblLive=function(){chk();return lv.apply(this,arguments)};
})();
</script>
<script>
/* ===== A2P Error Description: admin edit (password) · central sync · download ===== */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const ser1=r=>r.join(" ## "),ser2=r=>r.join(" ## ");
function parse(t,min,max){return t.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map(l=>{const p=l.split("##").map(x=>x.trim());if(p.length<min)throw new Error("Need "+min+" fields separated by ## in: "+l.slice(0,60));while(p.length<max)p.push("");return p.slice(0,max)})}
function modal(){
  if($("a2pEdOv"))return;
  const ov=document.createElement("div");ov.id="a2pEdOv";ov.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:100000;display:flex;align-items:center;justify-content:center;padding:12px";
  const ta='style="width:100%;height:210px;box-sizing:border-box;font:12px/1.45 ui-monospace,Menlo,Consolas,monospace;padding:8px;border:1px solid #bdb9aa;border-radius:7px"';
  ov.innerHTML='<div style="background:#fff;border-radius:12px;padding:18px 20px;width:min(96vw,980px);max-height:94vh;overflow:auto"><div style="font-weight:800;font-size:16px">✏️ Edit Error Description (CP ↔ ANS)</div><p class="small-note">One row per line, fields separated by <b>##</b>. Action points inside a row use <b>|</b>. In the 9xxx table, <b>@</b> means “same as the previous column”.</p>'
   +'<b style="font-size:13px">1xxx — Code ## Error Description ## Applies to API ## Action Points</b><textarea id="a2pT1" '+ta+'></textarea>'
   +'<b style="font-size:13px;display:block;margin-top:10px">9xxx — Code ## Message ## Reason (Transactional) ## Reason (Promotional) ## Reason (Proxy API)</b><textarea id="a2pT2" '+ta+'></textarea>'
   +'<div id="a2pEdMsg" class="small-note" style="min-height:18px"></div><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn small secondary" id="a2pEdCancel" type="button">Cancel</button><button class="btn small" id="a2pEdSave" type="button">Save &amp; sync to all devices</button></div></div>';
  document.body.appendChild(ov);
  $("a2pT1").value=window._a2pD1.map(ser1).join("\n");$("a2pT2").value=window._a2pD2.map(ser2).join("\n");
  $("a2pEdCancel").onclick=()=>ov.remove();
  $("a2pEdSave").onclick=()=>needPerm(()=>{
    try{
      const d1=parse($("a2pT1").value,2,4),d2=parse($("a2pT2").value,2,5);
      localStorage.setItem("itblA2pD1",JSON.stringify(d1));localStorage.setItem("itblA2pD2",JSON.stringify(d2));
      _a2pBuiltin=null;ov.remove();a2pView(A2P_BUILTIN_ID);
    }catch(e){const m=$("a2pEdMsg");m.textContent="✕ "+e.message;m.style.color="#b91c1c"}
  });
}
window.a2pEdit=()=>needPerm(()=>{a2pBuiltinItem();modal()});
window.a2pResetDefault=()=>needPerm(()=>{if(!confirm("Restore the original built-in error list for every device?"))return;localStorage.removeItem("itblA2pD1");localStorage.removeItem("itblA2pD2");_a2pBuiltin=null;a2pView(A2P_BUILTIN_ID)});
window.a2pWord=async()=>{const it=a2pBuiltinItem(),h='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>table{border-collapse:collapse}td,th{border:1px solid #888;padding:4px;font:11pt Calibri}</style></head><body>'+it.html+'</body></html>';const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+h],{type:"application/msword"}));a.download="A2P_Error_Description_CP-ANS.doc";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)};
window.a2pCsv=()=>{a2pBuiltinItem();const q=v=>'"'+String(v).replace(/"/g,'""').replace(/\|/g,"; ")+'"',rows=[["1xxx Code","Error Description","Applies to API","Action Points"]].concat(window._a2pD1,[[],["9xxx Code","Message","Reason (Transactional)","Reason (Promotional)","Reason (Proxy API)"]],window._a2pD2.map(r=>[r[0],r[1],r[2],r[3]==="@"?r[2]:r[3],r[4]==="@"?r[2]:r[4]]));const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+rows.map(r=>r.map(q).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}));a.download="A2P_Error_Description_CP-ANS.csv";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)};
window.a2pPdf=async()=>{
  let root=null;
  try{
    if(!(window.jspdf&&window.html2canvas)){
      await loadLib("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",()=>window.jspdf);
      await loadLib("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",()=>window.html2canvas);
    }
    const it=a2pBuiltinItem();
    root=document.createElement("div");
    root.style.cssText="position:fixed;left:-99999px;top:0;width:1100px;box-sizing:border-box;background:#fff;color:#111;padding:24px;font:13px/1.5 Arial,Helvetica,sans-serif";
    root.innerHTML='<style>.pdfx table{border-collapse:collapse;width:100%;font-size:13px}.pdfx th,.pdfx td{border:1px solid #cfd4e2;padding:7px 9px;vertical-align:top;text-align:left}.pdfx th{background:#2a2a72;color:#fff}.pdfx tr:nth-child(even) td{background:#fafbff}.pdfx td div{margin:1px 0}.pdfx .small-note{color:#555;font-size:12px}</style><div class="pdfx"><h2 style="margin:0 0 12px;color:#2a2a72">A2P Error Analysis — Error Description (CP ↔ ANS)</h2>'+it.html+'</div>';
    document.body.appendChild(root);
    root.querySelectorAll("div[style*='overflow']").forEach(d=>d.style.overflow="visible");
    const SC=2,canvas=await html2canvas(root,{scale:SC,backgroundColor:"#ffffff"});
    const rb=root.getBoundingClientRect().top;
    const cuts=Array.from(root.querySelectorAll("tr,h3,p")).map(e=>Math.round((e.getBoundingClientRect().bottom-rb)*SC)).sort((a,b)=>a-b);
    const {jsPDF}=window.jspdf,pdf=new jsPDF("l","mm","a4"),PW=297,PH=210,M=8,CW=PW-2*M,CH=PH-2*M-4;
    const W=canvas.width,H=canvas.height,pagePx=Math.floor(CH/CW*W);
    let y=0,page=0;
    while(y<H){
      let end=Math.min(y+pagePx,H);
      if(end<H){let best=0;for(const c of cuts){if(c>y+pagePx*0.5&&c<=end)best=c}if(best)end=best}
      const sl=document.createElement("canvas");sl.width=W;sl.height=end-y;
      const cx=sl.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,W,sl.height);cx.drawImage(canvas,0,y,W,end-y,0,0,W,end-y);
      if(page)pdf.addPage();
      pdf.addImage(sl.toDataURL("image/jpeg",0.92),"JPEG",M,M,CW,(end-y)/W*CW);
      page++;y=end;
    }
    const n=pdf.getNumberOfPages();
    for(let i=1;i<=n;i++){pdf.setPage(i);pdf.setFontSize(8);pdf.setTextColor(120);pdf.text("Page "+i+" of "+n,PW-M,PH-5,{align:"right"})}
    pdf.save("A2P_Error_Description_CP-ANS.pdf");
  }catch(e){alert("PDF could not be created: "+(e&&e.message||e))}
  finally{if(root)root.remove()}
};
const v=window.a2pView;
window.a2pView=a2pView=async function(id){
  const r=await v.apply(this,arguments);
  if(id===A2P_BUILTIN_ID){const h=document.querySelector("#a2pViewer .a2p-vh");if(h&&!h.querySelector(".a2p-ed")){const d=document.createElement("span");d.className="a2p-ed";d.style.cssText="display:flex;gap:6px;flex-wrap:wrap";
    d.innerHTML='<button class="btn small" type="button" onclick="a2pEdit()">✏️ Edit (password)</button><button class="btn small secondary" type="button" onclick="a2pWord()">↓ Word</button><button class="btn small secondary" type="button" onclick="a2pPdf()">↓ PDF</button><button class="btn small secondary" type="button" onclick="a2pResetDefault()">↩ Default</button>';h.appendChild(d)}}
  return r};
})();
/* 1xxx status explanation + backup */
(function(){
const old=window.itblAutoStatus;if(typeof old!=="function")return;
window.itblAutoStatus=function(kind,type){
  const r=old.apply(this,arguments);
  if(kind==="r1"){try{const d=r1State[type];if(!d)return r;const by={};d.selected.forEach(x=>{const c=x.client||"null";by[c]=(by[c]||0)+1});
    const top=Object.entries(by).sort((a,b)=>b[1]-a[1])[0],lim=hlGet(),el=document.getElementById("r1StatusWhy");
    if(el)el.textContent=type.toUpperCase()+": highest client "+(top?top[0]+" = "+top[1].toLocaleString():"none")+" · threshold "+lim.toLocaleString()+" → "+(top&&top[1]>lim?"High Alert":"Normal")}catch(e){}}
  return r};
})();
</script>
<script>
/* Firebase card: password edit/save (synced) + connection test */
(function(){
"use strict";
const $=id=>document.getElementById(id),body=$("pfFbBody");if(!body)return;
const ins=[$("pfFbKey"),$("pfFbProj")];
const ctl=document.createElement("div");ctl.className="actions";ctl.style.cssText="margin-bottom:10px;align-items:center";
ctl.innerHTML='<button class="btn secondary" type="button" id="pfFbEd">✏️ Edit (password)</button><button class="btn" type="button" id="pfFbSv" disabled>💾 Save &amp; sync to all devices</button><button class="btn secondary" type="button" id="pfFbPing">🧪 Test connection (ping)</button><label style="font-size:12.5px;display:flex;gap:6px;align-items:center"><input type="checkbox" id="pfFbMail" disabled> Firebase “Trigger Email” extension is installed (send reset codes via Firebase)</label><span id="pfFbMsg" class="small-note" style="margin:0;flex-basis:100%"></span>';
body.insertBefore(ctl,body.firstChild);
const cfgR=()=>{try{return JSON.parse(localStorage.getItem("itblProfileCfg")||"{}")}catch(e){return {}}};
const msg=(t,ok)=>{const m=$("pfFbMsg");m.textContent=t;m.style.color=ok?"#166534":"#b91c1c"};
const badge=(st,t)=>{const b=$("pfFbBadge");if(b){b.className="pf-badge "+st;b.textContent=t}};
function edit(on){ins.forEach(i=>i.readOnly=!on);$("pfFbMail").disabled=!on;$("pfFbSv").disabled=!on}
function load(){const c=cfgR();$("pfFbMail").checked=!!c.fbMail;edit(false)}
load();
$("pfFbEd").onclick=()=>needPerm(()=>{edit(true);ins[0].focus();msg("Editing — click Save & sync when done.",true)});
$("pfFbSv").onclick=()=>needPerm(async()=>{
  const key=ins[0].value.trim(),proj=ins[1].value.trim();
  if((key||proj)&&!(key&&/^[a-z0-9\-]+$/i.test(proj)))return msg("Enter both the Web API Key and a valid Project ID (or clear both).",false);
  const c=cfgR();c.fbKey=key;c.fbProj=proj;c.fbMail=!!$("pfFbMail").checked;const v=JSON.stringify(c);
  localStorage.setItem("itblProfileCfg",v);edit(false);msg("Saved on this browser · ⏳ syncing…",true);
  if(!ITBL_CENTRAL)return msg("Saved on this browser only — Central Sync is not connected.",false);
  const r=await centralCall({action:"set",pw:centralPw(),items:{itblProfileCfg:v}});
  if(r&&r.success){msg("Saved ✓ 🌐 applied on every device (within ~45 s)",true);ping()}
  else msg(r&&r.wrong?"Server password differs — saved on this browser only.":"Server not reachable — saved here, will retry.",false)});
async function ping(){
  const key=ins[0].value.trim(),proj=ins[1].value.trim(),o=$("pfFbOut");
  if(!key||!proj){badge("","Not set");msg("Enter the Web API Key and Project ID first.",false);return}
  badge("","⏳ Checking…");msg("Testing…",true);
  const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
  try{
    const r=await fetch("https://firestore.googleapis.com/v1/projects/"+encodeURIComponent(proj)+"/databases/(default)/documents/itbl_tests/_ping?key="+encodeURIComponent(key),{signal:c.signal});
    const j=await r.json().catch(()=>({})),em=(j.error&&j.error.message)||"";
    const good=r.ok||r.status===403||(r.status===404&&/^Document /.test(em));
    badge(good?"on":"off",good?"✓ Connected":"✕ Disconnected");
    const t2=good?"✓ Server OK (HTTP "+r.status+")"+(r.status===403?" — project reachable; Firestore rules block reads":""):"✕ "+(em||"HTTP "+r.status);
    msg(t2,good);if(o){o.textContent=t2;o.className="pf-out "+(good?"ok":"bad")}
  }catch(e){badge("off","✕ Disconnected");msg("✕ Not reachable: "+(e.name==="AbortError"?"timeout":e.message),false)}
  finally{clearTimeout(t)}
}
$("pfFbPing").onclick=ping;
const sp=window.showPage;if(typeof sp==="function")window.showPage=function(k){const r=sp.apply(this,arguments);if(k==="profile")setTimeout(()=>{load();if(ins[0].value&&ins[1].value)ping()},50);return r};
})();
</script>

<script>
/* ===== Keep DLR + 4xx/5xx uploads (IndexedDB, this browser, 48 h) ===== */
(function(){
"use strict";
const DB="itbl-report-keep-v1",ST="snap",TTL=48*3600*1000;
const MAP={dlr_mno:"mnoFile",dlr_iptsp:"iptspFile",http:"httpFile"};
let restoring=false;
function db(){return new Promise((res,rej)=>{if(!window.indexedDB)return rej(Error("IndexedDB unavailable"));const q=indexedDB.open(DB,1);q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains(ST))q.result.createObjectStore(ST,{keyPath:"id"})};q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
async function tx(mode,fn){const d=await db();try{return await new Promise((res,rej)=>{const t=d.transaction(ST,mode),r=fn(t.objectStore(ST));t.oncomplete=()=>res(r&&r.result);t.onerror=t.onabort=()=>rej(t.error)})}finally{d.close()}}
const put=it=>tx("readwrite",o=>o.put(it)),del=id=>tx("readwrite",o=>o.delete(id)),all=()=>tx("readonly",o=>o.getAll());
function note(inp,txt){let n=inp.parentNode.querySelector(".itbl-keep");if(!txt){if(n)n.remove();return}
  if(!n){n=document.createElement("div");n.className="small-note itbl-keep";n.style.color="#166534";inp.parentNode.appendChild(n)}n.textContent=txt}
document.addEventListener("change",async e=>{
  if(restoring)return;
  const id=Object.keys(MAP).find(k=>MAP[k]===(e.target&&e.target.id));if(!id)return;
  note(e.target,"");
  const f=e.target.files&&e.target.files[0];
  try{if(!f){await del(id);return}
    if(f.size>60e6)return;
    await put({id,name:f.name,type:f.type||"text/csv",text:await f.text(),savedAt:Date.now()})}catch(err){console.warn("keep upload skipped:",err)}
},true);
async function restore(){
  let list=[];try{list=await all()}catch(e){return}
  for(const it of list){
    if(Date.now()-it.savedAt>TTL){try{await del(it.id)}catch(e){}continue}
    const inp=document.getElementById(MAP[it.id]);if(!inp||inp.files.length)continue;
    try{
      const dt=new DataTransfer();dt.items.add(new File([it.text],it.name,{type:it.type,lastModified:it.savedAt}));inp.files=dt.files;
      restoring=true;inp.dispatchEvent(new Event("change",{bubbles:true}));restoring=false;
      note(inp,"♻ Restored your last upload ("+new Date(it.savedAt).toLocaleString()+"). Upload a new file to replace it, or use Reset Page to clear.");
    }catch(e){restoring=false;console.warn("restore skipped:",e)}
    await new Promise(r=>setTimeout(r,250));
  }
}
window.addEventListener("load",()=>setTimeout(restore,1200));
window.__itblHasWork=function(){try{if(reportData&&(reportData.mno||reportData.iptsp||reportData.http))return true;return Object.values(MAP).some(i=>{const e=document.getElementById(i);return e&&e.files&&e.files.length})}catch(e){return false}};
const rp=window.resetCurrentPage;
if(typeof rp==="function")window.resetCurrentPage=async function(){
  let a="";const n=document.querySelector(".sidebar .nav.active");if(n&&n.dataset.view)a=n.dataset.view;
  try{if(a==="dlr"){await del("dlr_mno");await del("dlr_iptsp")}else if(a==="http"){await del("http")}}catch(e){}
  return rp.apply(this,arguments)};
})();
</script>
<script>
/* sync-status line at the top of every View Settings panel */
(function(){
  function go(){
    ["r9Settings","r1Settings","dySettings","dlrAdvanced","httpAdvanced"].forEach(function(id){
      var el=document.getElementById(id);if(!el||el.querySelector(".sync-status"))return;
      var d=document.createElement("div");d.className="sync-status small-note";d.style.cssText="margin:0 0 10px;font-weight:700";el.insertBefore(d,el.firstChild);
    });
    try{setSyncStatus(_ccState==="on"?true:_ccState==="pending"?"pending":false)}catch(e){}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
</script>
<script>
/* Live Activity URL: light ping (no test rows written) after load and every 90 s while Drive Tool is open */
async function dlogPing(){
  var u=dlogUrl();if(!u||!ccValidUrl(u)){dlogBadge("off");return}
  try{var c=new AbortController(),t=setTimeout(function(){c.abort()},12000);
    var r=await fetch(u+(u.indexOf("?")>0?"&":"?")+"action=ping",{redirect:"follow",signal:c.signal});clearTimeout(t);
    var j=await r.json();dlogBadge(j&&j.success?"on":"off");
  }catch(e){dlogBadge("off")}
}
window.addEventListener("load",function(){setTimeout(function(){try{dlogPing()}catch(e){}},3000)});
setInterval(function(){try{var p=document.getElementById("page-drive");if(p&&p.style.display!=="none"&&!document.hidden)dlogPing()}catch(e){}},90000);
</script>

</body>
</html>
