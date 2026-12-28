/* Dam wa Dhahab 635 — match centre on the site. */
(function(){
'use strict';
if(window.__dw635)return;window.__dw635=1;
var isSite=location.hostname.indexOf('neocities')>-1||location.pathname.indexOf('site')>-1;
if(!isSite)return;
var css=[
'#dw635-match{width:min(1100px,calc(100vw - 20px));margin:16px auto;padding:22px 18px;border:2px solid #ffc400;border-radius:22px;background:linear-gradient(150deg,rgba(200,16,46,.55),rgba(0,0,0,.9) 55%,rgba(255,196,0,.3));color:#fff;text-align:center;box-shadow:0 14px 34px rgba(0,0,0,.5);overflow:hidden}',
'#dw635-match h2{color:#ffd84d;margin:4px 0 8px;font-size:clamp(24px,6vw,38px)}',
'.dw635-teams{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;font-size:clamp(22px,6vw,36px);font-weight:900;margin:14px 0}',
'.dw635-vs{background:#ffc400;color:#111;border-radius:999px;padding:8px 18px;font-size:20px}',
'#dw635-count{font-size:clamp(20px,5.4vw,30px);font-weight:900;color:#ffd84d;line-height:1.7}',
'.dw635-form{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin:14px 0}',
'.dw635-form span{border:1.5px solid #ffc400;border-radius:999px;padding:8px 15px;background:rgba(0,0,0,.68);font-weight:900}',
'#dw635-match button,#dw635-match a{min-height:52px;padding:12px 20px;border-radius:999px;border:2px solid #ffc400;background:#c8102e;color:#fff;font-weight:900;font-size:17px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;margin:6px 4px 0;touch-action:manipulation}',
'#dw635-match a{background:#111;color:#ffd84d}'
].join('\n');
var st=document.createElement('style');st.id='dw635-style';st.textContent=css;document.head.appendChild(st);
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
 if(document.getElementById('dw635-match'))return;
 var sec=document.createElement('section');sec.id='dw635-match';sec.setAttribute('aria-label','مركز المباراة');
 sec.innerHTML='<h2>⚽ مركز المباراة — الجولة 13</h2><div class="dw635-teams"><span>❤️💛 الترجي</span><span class="dw635-vs">VS</span><span>النادي الرياضي البنزرتي</span></div><p>📅 السبت 2 جانفي 2027 — 🕑 14:00 — 🏟️ ملعب حمادي العقربي برادس</p><p id="dw635-count"></p><div class="dw635-form"><span>آخر نتيجة: بن قردان 0-0</span><span>الترتيب: صدارة مشتركة 25 نقطة</span><span>الهدف: الفوز قبل التوقف</span></div><button type="button">🎯 تكهن وتصويت</button><button type="button" id="dw635-cal">📅 أضف إلى تقويمي</button><a href="https://taraji-dam-wa-dhahab.github.io/dam-wa-dhahab/">📱 التطبيق</a>';
 var plan=document.getElementById('dw634-plan');
 if(plan&&plan.parentNode)plan.parentNode.insertBefore(sec,plan.nextSibling);
 else document.body.appendChild(sec);
 var target=new Date('2027-01-02T14:00:00+01:00').getTime();
 function tick(){
  var d=target-Date.now();
  sec.querySelector('#dw635-count').textContent=d>0?('⏳ باقي '+Math.floor(d/86400000)+' أيام و'+Math.floor(d%86400000/3600000)+' ساعات و'+Math.floor(d%3600000/60000)+' دقيقة و'+Math.floor(d%60000/1000)+' ثانية'):'🔥 يوم المباراة ★';
 }
 tick();setInterval(tick,1000);
 sec.querySelector('#dw635-cal').addEventListener('click',function(){
  var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//DamWaDhahab//Match//AR','BEGIN:VEVENT','UID:est-cab-20270102@damwadhahab','DTSTAMP:20261228T190000Z','DTSTART:20270102T130000Z','DTEND:20270102T150000Z','SUMMARY:الترجي × النادي الرياضي البنزرتي','LOCATION:ملعب حمادي العقربي برادس','DESCRIPTION:الرابطة المحترفة الأولى — الجولة 13 — دم وذهب','END:VEVENT','END:VCALENDAR'].join('\r\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='taraji-bizertin-2027-01-02.ics';a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
 });
});
})();
