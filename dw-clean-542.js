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

/* 566: visible text + nav fallback + official Facebook link fix */
(function(){
function fix(){try{
if(!document.getElementById('dw-text-566')){var st=document.createElement('style');st.id='dw-text-566';st.textContent='main,section,article,p,li,td,th,span,div,label,small{color:#f3f6fb}h1,h2,h3,h4{color:#ffd75e}a{color:#ffd75e}button{opacity:1!important;visibility:visible!important;pointer-events:auto!important}';(document.head||document.documentElement).appendChild(st);}
var links=document.querySelectorAll('a[href*="facebook.com/"]');for(var i=0;i<links.length;i++){var h=links[i].href||'';if(h.indexOf('facebook.com/ESTunis')>-1&&h.indexOf('EsperanceSportivedeTunis')<0){links[i].href='https://www.facebook.com/EsperanceSportivedeTunis';links[i].target='_blank';links[i].rel='noopener';}}
}catch(e){}}
fix();setTimeout(fix,1500);setTimeout(fix,3500);
var MAP={'الرئيسية':null,'الأخبار':'خبر اليوم','المباريات':'الترجي × النادي الرياضي البنزرتي','الروزنامة':'برنامج مباريات الترجي','أرقام الترجي':'أرقام الترجي المحدّثة','الخزينة':'الطريق إلى النجمة الخامسة','تكهن وتصويت':'كرة القدم أخبار الترجي'};
function go(label){var key=null;for(var k in MAP){if(label.indexOf(k)>-1){key=k;break;}}if(!key)return;var needle=MAP[key];if(!needle){window.scrollTo(0,0);return;}var els=document.querySelectorAll('h2,h3,button');for(var i=0;i<els.length;i++){if((els[i].textContent||'').indexOf(needle)>-1){els[i].scrollIntoView({behavior:'auto',block:'start'});return;}}}
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('nav button,nav a');if(!b)return;var label=(b.textContent||'').trim();setTimeout(function(){go(label);},350);setTimeout(function(){go(label);},900);},true);
})();

/* 567: force update delivery to phone + visible version */
(function(){try{
function badge(){if(document.getElementById('dw-v567'))return;var d=document.createElement('div');d.id='dw-v567';d.textContent='نسخة 567 — آخر تحديث';d.style.cssText='position:fixed;top:64px;left:8px;z-index:99999;background:#f5c542;color:#111;font-weight:800;padding:4px 10px;border-radius:999px;font-size:12px;pointer-events:none';document.body.appendChild(d);}
if(document.body)badge();else document.addEventListener('DOMContentLoaded',badge);
if('serviceWorker'in navigator){navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update();}).catch(function(){});var reloaded=false;navigator.serviceWorker.addEventListener('controllerchange',function(){if(reloaded)return;reloaded=true;if(!sessionStorage.getItem('dw567')){sessionStorage.setItem('dw567','1');location.reload();}});navigator.serviceWorker.addEventListener('message',function(ev){if(ev.data&&ev.data.type==='DW_UPDATE_567'&&!sessionStorage.getItem('dw567')){sessionStorage.setItem('dw567','1');location.reload();}});}
}catch(e){}})();

/* 568: icons always work, instant nav, stable image */
(function(){try{
var st=document.createElement('style');st.id='dw-nav-568';st.textContent='html{scroll-behavior:auto!important}body::before,body::after{animation:none!important}img{animation:none!important;transition:none!important}nav button,nav a{pointer-events:auto!important;touch-action:manipulation!important;-webkit-tap-highlight-color:transparent;cursor:pointer}nav{pointer-events:auto!important;z-index:100000!important}.dw-active-568{outline:3px solid #f5c542!important;background:#3a2a00!important;border-radius:14px!important}';document.head.appendChild(st);
var MAP={'الرئيسية':null,'الأخبار':'خبر اليوم','المباريات':'الترجي × النادي الرياضي البنزرتي','الروزنامة':'روزنامة','تكهن وتصويت':'تكهن','الخزينة':'الخزينة','أرقام الترجي':'أرقام الترجي'};
function find(needle){var els=document.querySelectorAll('h1,h2,h3,h4,section,article');for(var i=0;i<els.length;i++){var t=(els[i].textContent||'');if(t.indexOf(needle)>-1&&t.length<4000)return els[i];}return null;}
function go(btn){var label=(btn.textContent||'').trim();var key=null;for(var k in MAP){if(label.indexOf(k)>-1){key=k;break;}}if(!key)return false;var btns=document.querySelectorAll('nav button,nav a');for(var i=0;i<btns.length;i++)btns[i].classList.remove('dw-active-568');btn.classList.add('dw-active-568');var needle=MAP[key];if(!needle){window.scrollTo(0,0);return true;}var el=find(needle);if(el){var y=el.getBoundingClientRect().top+window.pageYOffset-70;window.scrollTo(0,y);}return true;}
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('nav button,nav a');if(!b)return;if(go(b)){ev.preventDefault();ev.stopPropagation();}},true);
function arm(){var btns=document.querySelectorAll('nav button,nav a');for(var i=0;i<btns.length;i++){btns[i].style.pointerEvents='auto';btns[i].style.touchAction='manipulation';var p=btns[i].parentElement;for(var j=0;j<3&&p;j++){p.style.pointerEvents='auto';p=p.parentElement;}}var bd=document.getElementById('dw-v567');if(bd)bd.textContent='نسخة 568 — الأيقونات تخدم';}
arm();setTimeout(arm,1000);setTimeout(arm,3000);
}catch(e){}})();
