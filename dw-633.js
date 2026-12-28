/* Dam wa Dhahab 633 — improve the site: search, filters, sticky header. */
(function(){
'use strict';
if(window.__dw633)return;window.__dw633=1;
var isSite=location.hostname.indexOf('neocities')>-1||location.pathname.indexOf('site')>-1;
if(!isSite)return;
var css=[
'header{position:sticky!important;top:0!important;z-index:999!important;backdrop-filter:blur(10px);background:rgba(10,2,2,.88)!important;border-bottom:2px solid rgba(255,196,0,.7)!important}',
'#dw633-tools{width:min(1100px,calc(100vw - 20px));margin:14px auto;padding:18px 16px;border:2px solid #ffc400;border-radius:22px;background:linear-gradient(150deg,rgba(200,16,46,.5),rgba(0,0,0,.88) 55%,rgba(255,196,0,.28));color:#fff;text-align:center;box-shadow:0 14px 34px rgba(0,0,0,.5)}',
'#dw633-tools h2{color:#ffd84d;margin:4px 0 10px}',
'#dw633-search{width:min(720px,100%);min-height:56px;border-radius:999px;border:2px solid #ffc400;background:#111;color:#fff;padding:12px 20px;font-size:18px;text-align:center}',
'.dw633-chips{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin-top:14px}',
'.dw633-chips button{min-height:50px;padding:11px 18px;border-radius:999px;border:2px solid #ffc400;background:#111;color:#ffd84d;font-weight:900;font-size:16px;cursor:pointer;touch-action:manipulation}',
'.dw633-chips button[aria-pressed="true"]{background:#c8102e;color:#fff}',
'#dw633-count{color:#ffd84d;font-weight:900;min-height:30px}'
].join('\n');
var st=document.createElement('style');st.id='dw633-style';st.textContent=css;document.head.appendChild(st);
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
 if(document.getElementById('dw633-tools'))return;
 var tools=document.createElement('section');tools.id='dw633-tools';tools.setAttribute('aria-label','بحث وتصفية الموقع');
 tools.innerHTML='<h2>🔎 ابحث في دم وذهب</h2><input id="dw633-search" type="search" placeholder="ابحث: بيترو، البنزرتي، الجرجيسي، ألقاب…" aria-label="ابحث في الموقع"><div class="dw633-chips"><button type="button" data-q="" aria-pressed="true">⭐ الكل</button><button type="button" data-q="كرة القدم">⚽ كرة القدم</button><button type="button" data-q="كرة اليد">🤾 كرة اليد</button><button type="button" data-q="الكرة الطائرة">🏐 الكرة الطائرة</button><button type="button" data-q="الخزينة">🏆 الخزينة</button><button type="button" data-q="أرقام الترجي">📊 الأرقام</button></div><p id="dw633-count" role="status" aria-live="polite"></p>';
 var today=document.getElementById('dw631-today');
 if(today&&today.parentNode)today.parentNode.insertBefore(tools,today.nextSibling);
 else document.body.insertBefore(tools,document.body.firstChild);
 var input=tools.querySelector('#dw633-search');
 var count=tools.querySelector('#dw633-count');
 function filter(q){
  q=(q||'').trim();var shown=0;
  document.querySelectorAll('main section,main article,body>section,body>article').forEach(function(el){
   if(el.id==='dw633-tools'||el.id==='dw631-today')return;
   var ok=!q||(el.textContent||'').indexOf(q)>-1;
   el.style.display=ok?'':'none';if(ok)shown++;
  });
  count.textContent=q?('وجدنا '+shown+' قسم فيه «'+q+'» ★'):'';
 }
 input.addEventListener('input',function(){
  tools.querySelectorAll('[data-q]').forEach(function(b){b.setAttribute('aria-pressed','false');});
  filter(input.value);
 });
 tools.querySelectorAll('[data-q]').forEach(function(b){
  b.addEventListener('click',function(){
   tools.querySelectorAll('[data-q]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});
   input.value=b.getAttribute('data-q');filter(input.value);
   tools.scrollIntoView({behavior:'smooth',block:'start'});
  });
 });
});
})();
