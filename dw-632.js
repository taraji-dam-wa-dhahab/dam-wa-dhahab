/* Dam wa Dhahab 632 — raise the site toward the app (site 6.8 -> higher). */
(function(){
'use strict';
if(window.__dw632)return;window.__dw632=1;
var isSite=location.hostname.indexOf('neocities')>-1||location.pathname.indexOf('site')>-1;
var css=[
'body{background:radial-gradient(circle at 88% 0,rgba(200,16,46,.42),transparent 34%),radial-gradient(circle at 8% 10%,rgba(255,196,0,.24),transparent 30%),linear-gradient(180deg,#160404,#000 45%,#1d1400)!important;color:#fff8e6!important}',
'section,article{background:linear-gradient(160deg,rgba(200,16,46,.18),rgba(0,0,0,.74) 54%,rgba(255,196,0,.12))!important;border:1.5px solid rgba(255,196,0,.72)!important;border-radius:20px!important;padding:20px 18px!important;margin:16px auto!important;box-shadow:0 12px 30px rgba(0,0,0,.45)!important}',
'h1,h2{color:#ffd84d!important}h3{color:#ffdf7e!important}',
'img{border-radius:16px!important}',
'a{color:#ffd84d}',
'#dw632-nav{position:fixed;left:6px;right:6px;bottom:8px;z-index:2147482997;display:flex;gap:4px;width:calc(100vw - 12px);max-width:760px;margin-inline:auto;padding:8px;background:rgba(8,8,8,.96);border:2px solid #ffc400;border-radius:22px;box-shadow:0 14px 34px rgba(0,0,0,.55)}',
'#dw632-nav button{flex:1 1 0;min-width:0;min-height:56px;border:0;border-radius:16px;background:transparent;color:#ffd84d;font-weight:900;font-size:13px;line-height:1.4;cursor:pointer;touch-action:manipulation;padding:6px 2px}',
'#dw632-nav button:active{background:#c8102e;color:#fff}',
'body{padding-bottom:112px!important}',
'@media (max-width:760px){main img{max-height:52vh!important}}'
].join('\n');
var st=document.createElement('style');st.id='dw632-style';st.textContent=css;document.head.appendChild(st);
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
 if(!isSite)return;
 if(document.getElementById('dw632-nav'))return;
 var nav=document.createElement('nav');nav.id='dw632-nav';nav.setAttribute('aria-label','التنقل الرئيسي');
 nav.innerHTML='<button type="button">🏠 الرئيسية</button><button type="button">📰 الأخبار</button><button type="button">📅 الروزنامة</button><button type="button">🎯 تكهن وتصويت</button><button type="button">👤 حسابي</button>';
 document.body.appendChild(nav);
 nav.querySelector('button').addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
});
})();
