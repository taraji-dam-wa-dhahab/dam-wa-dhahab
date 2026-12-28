/* Dam wa Dhahab 629 — small polish. */
(function(){
'use strict';
if(window.__dw629)return;window.__dw629=1;
var css='h1,h2,h3,section[id],article[id]{scroll-margin-top:96px!important}button{transition:transform .12s ease,filter .12s ease}button:active{transform:scale(.95)!important;filter:brightness(1.15)}nav[aria-label="التنقل الرئيسي"] button[aria-current="page"]{background:linear-gradient(180deg,#c8102e,#7d0a1e)!important;color:#ffd84d!important;border-top:3px solid #ffc400!important}#dw629-count{font-weight:900;color:#ffd84d;font-size:clamp(17px,4.6vw,22px)}';
var st=document.createElement('style');st.id='dw629-style';st.textContent=css;document.head.appendChild(st);
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
function countdown(){
 var panel=document.getElementById('prediction');
 if(!panel||document.getElementById('dw629-count'))return;
 var p=document.createElement('p');p.id='dw629-count';
 var target=new Date('2027-01-02T14:00:00+01:00').getTime();
 function tick(){var d=target-Date.now();if(d<=0){p.textContent='🔥 يوم المباراة ★ الترجي × البنزرتي';return;}var days=Math.floor(d/86400000),h=Math.floor(d%86400000/3600000),m=Math.floor(d%3600000/60000);p.textContent='⏳ باقي '+days+' أيام و'+h+' ساعات و'+m+' دقيقة على صافرة البنزرتي ★';}
 tick();setInterval(tick,60000);
 panel.insertBefore(p,panel.children[1]||null);
}
countdown();
var mo=new MutationObserver(countdown);mo.observe(document.body,{childList:true,subtree:true});
setTimeout(function(){mo.disconnect();},10000);
});
})();

/* 629b — refresh button works again: clear caches, update SW, hard reload. */
(function(){
'use strict';
if(window.__dw629refresh)return;window.__dw629refresh=1;
var busy=false;
async function hardRefresh(btn){
 if(busy)return;busy=true;
 var old=btn?btn.textContent:'';
 if(btn){btn.disabled=true;btn.textContent='⏳ جاري التحديث…';}
 try{
  if('caches' in window){var keys=await caches.keys();await Promise.all(keys.map(function(k){return caches.delete(k);}));}
  if('serviceWorker' in navigator){var regs=await navigator.serviceWorker.getRegistrations();await Promise.all(regs.map(function(r){return r.update().catch(function(){});}));}
 }catch(e){}
 var u=new URL(location.href);
 u.searchParams.set('dw_refresh',String(Date.now()));
 u.searchParams.set('dw629','1');
 setTimeout(function(){location.replace(u.toString());},250);
}
document.addEventListener('click',function(ev){
 var b=ev.target.closest('button,a');if(!b)return;
 var label=((b.getAttribute('aria-label')||'')+' '+(b.textContent||'')).replace(/\s+/g,' ').trim();
 if(label.indexOf('تحديث الأخبار')>-1||label.indexOf('تحديث الصفحة')>-1||label==='🔄 تحديث'||label.indexOf('زر التحديث')>-1){
  ev.preventDefault();ev.stopPropagation();hardRefresh(b);
 }
},true);
})();
