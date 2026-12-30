/* Dam wa Dhahab 629 — small polish, refresh button and account button work. */
(function(){
'use strict';
if(window.__dw629)return;window.__dw629=1;
var css='h1,h2,h3,section[id],article[id]{scroll-margin-top:96px!important}button{transition:transform .12s ease,filter .12s ease}button:active{transform:scale(.95)!important;filter:brightness(1.15)}nav[aria-label="التنقل الرئيسي"] button[aria-current="page"]{background:linear-gradient(180deg,#c8102e,#7d0a1e)!important;color:#ffd84d!important;border-top:3px solid #ffc400!important}#dw629-count{font-weight:900;color:#ffd84d;font-size:clamp(17px,4.6vw,22px)}#dw629-account{position:fixed;inset:0;z-index:2147483002;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:16px}#dw629-account[hidden]{display:none!important}.dw629-box{width:min(520px,100%);max-height:92vh;overflow:auto;background:linear-gradient(160deg,#1a0505,#000 60%,#241a00);border:2px solid #ffc400;border-radius:22px;color:#fff;padding:24px 20px;text-align:center}.dw629-box h2{color:#ffd84d;margin:4px 0 10px}.dw629-box label{display:block;text-align:start;font-weight:800;margin:14px 0 6px}.dw629-box input{width:100%;min-height:52px;border-radius:14px;border:2px solid #ffc400;background:#111;color:#fff;padding:10px 14px;font-size:18px}.dw629-box button{min-height:52px;padding:12px 20px;border-radius:999px;border:2px solid #ffc400;background:#c8102e;color:#fff;font-weight:900;font-size:17px;cursor:pointer;margin:8px 4px 0}#dw629-acc-msg{color:#ffd84d;font-weight:900;min-height:30px}';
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
var busy=false;
var dw714Trusted=0;function dw714tap(e){if(!e.isTrusted)return;var b=e.target&&e.target.closest?e.target.closest('button,a'):null;if(!b)return;var l=(b.getAttribute('aria-label')||'')+' '+(b.getAttribute('title')||'')+' '+(b.textContent||'');if(l.indexOf('تحديث')>=0&&l.length<80)dw714Trusted=Date.now()}document.addEventListener('pointerdown',dw714tap,true);document.addEventListener('touchstart',dw714tap,{capture:true,passive:true});async function hardRefresh(btn){if(Date.now()-dw714Trusted>2000)return;
 if(busy)return;busy=true;
 if(btn){btn.disabled=true;btn.textContent='⏳ جاري التحديث…';}
 try{
  
  if('serviceWorker' in navigator){var regs=await navigator.serviceWorker.getRegistrations();await Promise.all(regs.map(function(r){return r.update().catch(function(){});}));}
 }catch(e){}
 var u=new URL(location.href);
 u.searchParams.set('dw_refresh',String(Date.now()));
 u.searchParams.set('dw629','1');
 setTimeout(function(){location.replace(u.toString());},250);
}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function accountPanel(){
 var old=document.getElementById('dw629-account');if(old)return old;
 var saved={};try{saved=JSON.parse(localStorage.getItem('dw629-account')||'{}');}catch(e){}
 var wrap=document.createElement('div');wrap.id='dw629-account';wrap.hidden=true;wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-label','حساب المشجع');
 wrap.innerHTML='<div class="dw629-box"><h2>👤 حساب المشجع ❤️💛</h2><p id="dw629-acc-hello">'+(saved.name?'أهلاً '+esc(saved.name)+' ★':'مرحباً بك في دم وذهب ★')+'</p><label>اسمك<input id="dw629-acc-name" autocomplete="name" placeholder="اسم المشجع" value="'+esc(saved.name)+'"></label><label>مدينتك<input id="dw629-acc-city" autocomplete="address-level2" placeholder="تونس" value="'+esc(saved.city)+'"></label><label>لاعبك المفضل<input id="dw629-acc-player" placeholder="لاعب الترجي المفضل" value="'+esc(saved.player)+'"></label><p id="dw629-acc-msg" role="status" aria-live="polite"></p><button type="button" id="dw629-acc-save">احفظ حسابي ★</button><button type="button" id="dw629-acc-close">إغلاق</button><button type="button" id="dw629-acc-clear">حذف الحساب من هذا الجهاز</button><p>معلوماتك تبقى في هذا الجهاز فقط.</p></div>';
 document.body.appendChild(wrap);
 wrap.addEventListener('click',function(ev){if(ev.target===wrap)wrap.hidden=true;});
 wrap.querySelector('#dw629-acc-close').addEventListener('click',function(){wrap.hidden=true;});
 wrap.querySelector('#dw629-acc-save').addEventListener('click',function(){
  var data={name:wrap.querySelector('#dw629-acc-name').value.trim(),city:wrap.querySelector('#dw629-acc-city').value.trim(),player:wrap.querySelector('#dw629-acc-player').value.trim()};
  try{localStorage.setItem('dw629-account',JSON.stringify(data));}catch(e){}
  wrap.querySelector('#dw629-acc-hello').textContent=data.name?'أهلاً '+data.name+' ★':'مرحباً بك في دم وذهب ★';
  wrap.querySelector('#dw629-acc-msg').textContent='✅ تم حفظ حسابك يا مكشخ ❤️💛';
 });
 wrap.querySelector('#dw629-acc-clear').addEventListener('click',function(){try{localStorage.removeItem('dw629-account');}catch(e){}wrap.querySelectorAll('input').forEach(function(i){i.value='';});wrap.querySelector('#dw629-acc-msg').textContent='تم حذف الحساب من هذا الجهاز.';});
 document.addEventListener('keydown',function(ev){if(ev.key==='Escape')wrap.hidden=true;});
 return wrap;
}
document.addEventListener('click',function(ev){
 var b=ev.target.closest('button,a');if(!b)return;
 var label=((b.getAttribute('aria-label')||'')+' '+(b.getAttribute('title')||'')+' '+(b.textContent||'')).replace(/\s+/g,' ').trim();
 if(label.indexOf('تحديث الأخبار')>-1||label.indexOf('تحديث الصفحة')>-1||label.indexOf('زر التحديث')>-1||label==='🔄 تحديث'){
  ev.preventDefault();ev.stopPropagation();hardRefresh(b);return;
 }
 if(!b.closest('#dw629-account')&&(label.indexOf('الحساب')>-1||label.indexOf('حسابي')>-1||label==='👤')){
  ev.preventDefault();ev.stopPropagation();
  var p=accountPanel();p.hidden=false;
  var first=p.querySelector('input');if(first)first.focus();
 }
},true);
})();

/* Archive: fill the black void with cards, hero and search. */
(function(){
'use strict';
if(location.pathname.indexOf('archive')<0)return;
if(window.__dw629archive)return;window.__dw629archive=1;
var css=[
'body{background:radial-gradient(circle at 85% 0,rgba(200,16,46,.45),transparent 34%),radial-gradient(circle at 10% 12%,rgba(255,196,0,.28),transparent 30%),linear-gradient(180deg,#160404,#000 42%,#1d1400)!important;color:#fff8e6!important;margin:0!important;padding:18px 14px 130px!important;font-family:system-ui,Tahoma,Arial,sans-serif!important}',
'body>*{width:min(1080px,100%)!important;margin-inline:auto!important}',
'h1{font-size:clamp(34px,8vw,58px)!important;color:#ffd84d!important;text-align:center!important;line-height:1.35!important;margin:22px auto 10px!important}',
'h2{color:#ffd84d!important;font-size:clamp(23px,5.5vw,34px)!important;line-height:1.5!important}',
'h3{color:#ffdf7e!important;line-height:1.6!important}',
'p,li,div{line-height:1.9!important;font-size:clamp(16px,4.3vw,19px)}',
'section,article{background:linear-gradient(160deg,rgba(200,16,46,.20),rgba(0,0,0,.72) 52%,rgba(255,196,0,.14))!important;border:1.5px solid rgba(255,196,0,.75)!important;border-radius:20px!important;padding:20px 18px!important;margin:16px auto!important;box-shadow:0 12px 30px rgba(0,0,0,.45)!important;overflow-wrap:break-word}',
'a{color:#ffd84d!important;font-weight:800}',
'button,select,input{min-height:50px;border-radius:999px;border:2px solid #ffc400;background:#160404;color:#ffd84d;padding:10px 18px;font-weight:900;font-size:17px}',
'#dw629-archive-hero{text-align:center;padding:28px 18px;border:2px solid #ffc400;border-radius:24px;background:linear-gradient(145deg,rgba(200,16,46,.55),rgba(0,0,0,.8) 55%,rgba(255,196,0,.35));margin:14px auto 20px}',
'#dw629-archive-hero .stars{font-size:34px;letter-spacing:8px}',
'#dw629-archive-search{width:min(720px,100%);display:block;margin:16px auto;text-align:center;background:#111;color:#fff}',
'.dw629-chips{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 0}',
'.dw629-chips span{border:1.5px solid #ffc400;border-radius:999px;padding:8px 16px;background:rgba(0,0,0,.65);font-weight:900;color:#ffd84d}'
].join('\n');
var st=document.createElement('style');st.id='dw629-archive-style';st.textContent=css;document.head.appendChild(st);
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
 if(document.getElementById('dw629-archive-hero'))return;
 var hero=document.createElement('div');hero.id='dw629-archive-hero';
 hero.innerHTML='<div class="stars">⭐⭐⭐⭐⭐</div><h2>❤️💛 ذاكرة الترجي محفوظة هنا</h2><p>الأرشيف المعزول ما عادش فراغ أسود: أخبار قديمة، مباريات، ألقاب وذكريات المكشّخين في بطاقات واضحة.</p><div class="dw629-chips"><span>🏆 34 بطولة</span><span>⭐ 5 نجوم</span><span>⚽ دم وذهب</span><span>📦 أرشيف محفوظ</span></div><input id="dw629-archive-search" type="search" placeholder="🔎 ابحث في الأرشيف: بيترو، الجرجيسي، ألقاب…" aria-label="ابحث في الأرشيف"><p><a href="./">🏠 عودة إلى الرئيسية</a> · <a href="https://damwadhahab.neocities.org/">🌐 الموقع</a></p>';
 document.body.insertBefore(hero,document.body.firstChild);
 var input=hero.querySelector('#dw629-archive-search');
 input.addEventListener('input',function(){
  var q=input.value.trim();
  document.querySelectorAll('section,article').forEach(function(el){
   if(el.id==='dw629-archive-hero')return;
   el.style.display=(!q||(el.textContent||'').indexOf(q)>-1)?'':'none';
  });
 });
});
})();







































/* Top buttons: newspaper goes to News, circular arrow refreshes. */
(function(){
'use strict';
function fixTop(){
 document.querySelectorAll('button').forEach(function(b){
  var a=b.getAttribute('aria-label')||'';
  if(a==='تحديث الأخبار'){b.setAttribute('aria-label','الأخبار');b.setAttribute('title','الأخبار');}
  if(a==='تحديث التطبيق'){b.setAttribute('aria-label','تحديث الصفحة');b.setAttribute('title','تحديث الصفحة');}
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fixTop);else fixTop();
var mo=new MutationObserver(fixTop);mo.observe(document.documentElement,{childList:true,subtree:true});
setTimeout(function(){mo.disconnect();fixTop();},10000);
})();














