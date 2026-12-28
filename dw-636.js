/* Dam wa Dhahab 636 — site 3.0 branding. */
(function(){
'use strict';
if(window.__dw636)return;window.__dw636=1;
var isSite=location.hostname.indexOf('neocities')>-1||location.pathname.indexOf('site')>-1;
if(!isSite)return;
document.title=document.title.replace('2.0','3.0');
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
 document.querySelectorAll('h1,h2,p,span,div').forEach(function(el){
  if(el.children.length===0&&(el.textContent||'').indexOf('دم وذهب 2.0')>-1)el.textContent=el.textContent.replace('دم وذهب 2.0','دم وذهب 3.0');
 });
 if(document.getElementById('dw636-badge'))return;
 var badge=document.createElement('div');badge.id='dw636-badge';
 badge.textContent='⭐ موقع دم وذهب 3.0 — جديد ★';
 badge.setAttribute('style','position:fixed;top:76px;inset-inline-start:12px;z-index:2147482996;background:linear-gradient(90deg,#c8102e,#7d0a1e);color:#ffd84d;border:2px solid #ffc400;border-radius:999px;padding:9px 16px;font-weight:900;box-shadow:0 10px 26px rgba(0,0,0,.5);max-width:calc(100vw - 24px)');
 document.body.appendChild(badge);
 setTimeout(function(){badge.style.opacity='.92';},4000);
});
})();
