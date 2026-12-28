/* Dam wa Dhahab 634 — site plan / roadmap section. */
(function(){
'use strict';
if(window.__dw634)return;window.__dw634=1;
var isSite=location.hostname.indexOf('neocities')>-1||location.pathname.indexOf('site')>-1;
if(!isSite)return;
var css=[
'#dw634-plan{width:min(1100px,calc(100vw - 20px));margin:16px auto;padding:22px 18px;border:2px solid #ffc400;border-radius:22px;background:linear-gradient(150deg,rgba(200,16,46,.5),rgba(0,0,0,.9) 55%,rgba(255,196,0,.3));color:#fff;text-align:center;box-shadow:0 14px 34px rgba(0,0,0,.5);overflow:hidden}',
'#dw634-plan h2{color:#ffd84d;margin:4px 0 8px;font-size:clamp(24px,6vw,38px)}',
'.dw634-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:12px;margin-top:16px;text-align:start}',
'.dw634-phase{background:rgba(0,0,0,.68);border:1.5px solid rgba(255,196,0,.8);border-radius:18px;padding:16px}',
'.dw634-phase h3{color:#ffd84d;margin:2px 0 10px}',
'.dw634-phase li{line-height:1.9}',
'.dw634-bar{height:16px;border:1.5px solid #ffc400;border-radius:999px;overflow:hidden;background:#111;margin:14px auto;max-width:720px}',
'.dw634-bar i{display:block;height:100%;width:78%;background:linear-gradient(90deg,#c8102e,#ffc400)}',
'#dw634-plan button,#dw634-plan a{min-height:52px;padding:12px 20px;border-radius:999px;border:2px solid #ffc400;background:#c8102e;color:#fff;font-weight:900;font-size:17px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;margin:6px 4px 0;touch-action:manipulation}',
'#dw634-plan a{background:#111;color:#ffd84d}',
'#dw634-share-msg{color:#ffd84d;font-weight:900;min-height:30px}'
].join('\n');
var st=document.createElement('style');st.id='dw634-style';st.textContent=css;document.head.appendChild(st);
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
 if(document.getElementById('dw634-plan'))return;
 var sec=document.createElement('section');sec.id='dw634-plan';sec.setAttribute('aria-label','خطة الموقع');
 sec.innerHTML='<h2>🗺️ خطة موقع دم وذهب ❤️💛</h2><p>موقع احترافي للمكشّخين: أخبار سريعة، مباريات واضحة، وتجربة قريبة من التطبيق.</p><div class="dw634-bar" role="progressbar" aria-valuenow="78" aria-valuemin="0" aria-valuemax="100"><i></i></div><p><b>تقدم الخطة: 78٪ ★</b></p><div class="dw634-grid">'+'<div class="dw634-phase"><h3>✅ الآن</h3><ul><li>مركز اليوم وعدّاد البنزرتي</li><li>بحث وتصفية الفروع</li><li>تنقل سفلي مثل التطبيق</li><li>بطاقات غير مقصوصة في الهاتف</li></ul></div>'+'<div class="dw634-phase"><h3>🚀 قريباً</h3><ul><li>أخبار يومية محدثة من المصادر الرسمية</li><li>روزنامة كاملة للفروع الثلاثة</li><li>تكهن وتصويت قبل كل مباراة</li><li>أرشيف مرتب وقابل للبحث</li></ul></div>'+'<div class="dw634-phase"><h3>⭐ لاحقاً</h3><ul><li>حساب مشجع موحد مع التطبيق</li><li>تنبيهات المباريات والأهداف</li><li>فيديوهات وصوت المدرجات</li><li>متجر وروابط رسمية</li></ul></div>'+'</div><button type="button" id="dw634-share">📤 شارك الموقع</button><a href="https://taraji-dam-wa-dhahab.github.io/dam-wa-dhahab/">📱 افتح التطبيق</a><p id="dw634-share-msg" role="status" aria-live="polite"></p>';
 var tools=document.getElementById('dw633-tools');
 if(tools&&tools.parentNode)tools.parentNode.insertBefore(sec,tools.nextSibling);
 else document.body.appendChild(sec);
 sec.querySelector('#dw634-share').addEventListener('click',function(){
  var data={title:'دم وذهب — الترجي',text:'❤️💛 دم وذهب: أخبار الترجي، المباريات والتكهن',url:'https://damwadhahab.neocities.org/'};
  if(navigator.share)navigator.share(data).catch(function(){});
  else if(navigator.clipboard){navigator.clipboard.writeText(data.text+' '+data.url);sec.querySelector('#dw634-share-msg').textContent='📋 تم نسخ رابط الموقع ★';}
 });
});
})();
