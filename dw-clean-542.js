/* dw-clean-542 SAFE 561: no MutationObserver, no cleaning loops, no intervals.
   Keeps basics only: dark theme + Benzarti/numbers cards. Navigation stays free. */
(function(){
function once(){
try{
if(!document.getElementById('dw-dark-550')){var st=document.createElement('style');st.id='dw-dark-550';st.textContent=':root{color-scheme:dark;--dw-bg:#0b1220;--dw-surface:#131c2e;--dw-text:#f3f6fb;--dw-muted:#aeb9cc;--dw-gold:#d9a521;--dw-red:#c8102e}html{background:#0b1220!important}body{background:#0b1220!important;background-image:none!important;color:#f3f6fb!important}';(document.head||document.documentElement).appendChild(st);}
var body=(document.body&&document.body.textContent)||'';
if(body.indexOf('النادي البنزرتي')>-1&&body.indexOf('مجمّع فروع')>-1&&body.indexOf('مركز البثّ والموت')>-1)return;
if(document.getElementById('dw-542-cards'))return;
var s=document.createElement('section');s.id='dw-542-cards';s.dir='rtl';
s.style.cssText='margin:16px auto;max-width:900px;padding:18px;border:2px solid gold;border-radius:16px;background:#20060a;color:#fff;font-family:inherit';
s.innerHTML='<h2>🔴🟡 أرقام الترجي المحدّثة — النادي البنزرتي</h2><p>📊 27 ديسمبر 2026 — السبت 2 جانفي 2027 — 14:00 — رادس. لا توقيع ما لم يُحسم الترجي الأوّلي.</p><h2>🏆 مجمّع فروع الترجي</h2><p>الترجي يستقبل النادي البنزرتي في رادس يوم السبت 2 جانفي 2027.</p><p><a style="color:gold" href="https://www.youtube.com/@DamWaDhahab" target="_blank" rel="noopener">قناة الترجي الرسمية على يوتيوب</a></p>';
var m=document.querySelector('main')||document.body;if(m)m.insertBefore(s,m.firstChild);
}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',once);else once();
setTimeout(once,1200);
})();
