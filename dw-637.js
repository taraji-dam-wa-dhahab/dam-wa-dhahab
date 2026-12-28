/* Dam wa Dhahab 637 — plan 4.0 for site and app. */
(function(){
'use strict';
if(window.__dw637)return;window.__dw637=1;
document.title=document.title.replace('3.0','4.0').replace('2.0','4.0');
var css=[
'#dw637-plan{width:min(1100px,calc(100vw - 20px));margin:16px auto;padding:22px 18px;border:2px solid #ffc400;border-radius:22px;background:linear-gradient(150deg,rgba(200,16,46,.55),rgba(0,0,0,.9) 55%,rgba(255,196,0,.32));color:#fff;text-align:center;box-shadow:0 14px 34px rgba(0,0,0,.5);overflow:hidden}',
'#dw637-plan h2{color:#ffd84d;margin:4px 0 8px;font-size:clamp(24px,6vw,38px)}',
'.dw637-bar{height:16px;border:1.5px solid #ffc400;border-radius:999px;overflow:hidden;background:#111;margin:14px auto;max-width:720px}',
'.dw637-bar i{display:block;height:100%;width:86%;background:linear-gradient(90deg,#c8102e,#ffc400)}',
'.dw637-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:12px;margin-top:16px;text-align:start}',
'.dw637-phase{background:rgba(0,0,0,.68);border:1.5px solid rgba(255,196,0,.8);border-radius:18px;padding:16px}',
'.dw637-phase h3{color:#ffd84d;margin:2px 0 10px}.dw637-phase li{line-height:1.9}',
'#dw637-badge{position:fixed;top:76px;inset-inline-start:12px;z-index:2147482996;background:linear-gradient(90deg,#c8102e,#7d0a1e);color:#ffd84d;border:2px solid #ffc400;border-radius:999px;padding:9px 16px;font-weight:900;box-shadow:0 10px 26px rgba(0,0,0,.5);max-width:calc(100vw - 24px)}'
].join('\n');
var st=document.createElement('style');st.id='dw637-style';st.textContent=css;document.head.appendChild(st);
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
 var old=document.getElementById('dw636-badge');if(old)old.textContent='⭐ دم وذهب 4.0 — جديد ★';
 else{var badge=document.createElement('div');badge.id='dw637-badge';badge.textContent='⭐ دم وذهب 4.0 — جديد ★';document.body.appendChild(badge);}
 document.querySelectorAll('h1,h2,p,span,div').forEach(function(el){if(el.children.length===0&&(el.textContent||'').indexOf('3.0')>-1)el.textContent=el.textContent.replace('3.0','4.0');});
 if(document.getElementById('dw637-plan'))return;
 var sec=document.createElement('section');sec.id='dw637-plan';sec.setAttribute('aria-label','خطة 4.0');
 sec.innerHTML='<h2>🚀 خطة دم وذهب 4.0 ❤️💛</h2><p>الموقع والتطبيق معاً: أسرع، أوضح، وأقرب للمكشّخ كل يوم.</p><div class="dw637-bar" role="progressbar" aria-valuenow="86" aria-valuemin="0" aria-valuemax="100"><i></i></div><p><b>تقدم 4.0: 86٪ ★</b></p><div class="dw637-grid">'+'<div class="dw637-phase"><h3>✅ تم</h3><ul><li>مركز اليوم ومركز المباراة</li><li>بحث، فلاتر وخطة الموقع</li><li>تكهن، حساب وتنقل سفلي</li><li>بطاقات غير مقصوصة</li></ul></div>'+'<div class="dw637-phase"><h3>🚀 الآن</h3><ul><li>أخبار رسمية محدثة يومياً</li><li>روزنامة الفروع الثلاثة</li><li>عدّاد مباشر قبل كل مباراة</li><li>مشاركة سريعة للأخبار</li></ul></div>'+'<div class="dw637-phase"><h3>⭐ التالي</h3><ul><li>حساب موحد موقع + تطبيق</li><li>تنبيهات الأهداف والنتائج</li><li>فيديو وصوت المدرجات</li><li>أرشيف ذكي قابل للبحث</li></ul></div>'+'</div>';
 var anchor=document.getElementById('dw635-match')||document.getElementById('dw634-plan')||document.getElementById('dw631-today');
 if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(sec,anchor.nextSibling);
 else{var main=document.querySelector('main')||document.body;main.insertBefore(sec,main.firstChild);}
});
})();
