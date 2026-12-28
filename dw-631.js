/* Dam wa Dhahab 631 — today centre, launch meta, faster feel. */
(function(){
'use strict';
if(window.__dw631)return;window.__dw631=1;
function meta(name,content){var m=document.querySelector('meta[name="'+name+'"]');if(!m){m=document.createElement('meta');m.name=name;document.head.appendChild(m);}m.setAttribute('content',content);}
meta('description','دم وذهب — أخبار الترجي الرياضي التونسي: كرة القدم وكرة اليد والكرة الطائرة، المباريات، الروزنامة، التكهن والتصويت.');
meta('theme-color','#c8102e');
meta('mobile-web-app-capable','yes');
meta('apple-mobile-web-app-capable','yes');
meta('apple-mobile-web-app-title','دم وذهب');
var css=[
'#dw631-today{width:min(1100px,calc(100vw - 20px));margin:14px auto;padding:20px 16px;border:2px solid #ffc400;border-radius:22px;background:linear-gradient(150deg,rgba(200,16,46,.55),rgba(0,0,0,.88) 55%,rgba(255,196,0,.30));color:#fff;text-align:center;box-shadow:0 14px 34px rgba(0,0,0,.5);overflow:hidden}',
'#dw631-today h2{color:#ffd84d;margin:4px 0 8px;font-size:clamp(24px,6vw,38px);line-height:1.45}',
'#dw631-clock{font-weight:900;color:#ffd84d;font-size:clamp(17px,4.6vw,22px)}',
'#dw631-next{font-size:clamp(17px,4.8vw,23px);font-weight:900;line-height:1.8}',
'.dw631-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px}',
'.dw631-actions button,.dw631-actions a{min-height:52px;padding:12px 18px;border-radius:999px;border:2px solid #ffc400;background:#c8102e;color:#fff;font-weight:900;font-size:17px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;touch-action:manipulation}',
'.dw631-actions a{background:#111;color:#ffd84d}'
].join('\n');
var st=document.createElement('style');st.id='dw631-style';st.textContent=css;document.head.appendChild(st);
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
 if(document.getElementById('dw631-today'))return;
 var main=document.querySelector('main')||document.body;
 var sec=document.createElement('section');sec.id='dw631-today';sec.setAttribute('aria-label','مركز اليوم');
 sec.innerHTML='<h2>⭐ مركز اليوم — دم وذهب ❤️💛</h2><p id="dw631-clock"></p><p id="dw631-next"></p><div class="dw631-actions"><button type="button">📰 الأخبار</button><button type="button">📅 الروزنامة</button><button type="button">🎯 تكهن وتصويت</button><button type="button">👤 حسابي</button><a href="archive.html">🗄️ الأرشيف</a><a href="https://damwadhahab.neocities.org/">🌐 الموقع</a></div>';
 main.insertBefore(sec,main.firstChild);
 var target=new Date('2027-01-02T14:00:00+01:00').getTime();
 function tick(){
  try{sec.querySelector('#dw631-clock').textContent='🕒 '+new Intl.DateTimeFormat('ar-TN',{timeZone:'Africa/Tunis',weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date())+' — بتوقيت تونس';}catch(e){}
  var d=target-Date.now();
  sec.querySelector('#dw631-next').textContent=d>0?('⚽ المقبلة: الترجي × البنزرتي — السبت 2 جانفي 2027، 14:00 برادس — باقي '+Math.floor(d/86400000)+' أيام و'+Math.floor(d%86400000/3600000)+' ساعات'):'🔥 يوم المباراة: الترجي × البنزرتي ★';
 }
 tick();setInterval(tick,30000);
});
})();
