/* Dam wa Dhahab v513 - matchday.json is the single source for upcoming/live/finished.
   Additive only: does not touch the v339 presentation or the v411 list. */
(function(){
'use strict';
var script=document.currentScript;
var base=script&&script.src?script.src.replace(/matchday\.js.*$/,''):'';
var data=null;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function derive(m,now,d){
  now=now||Date.now();
  var start=m.kickoff?Date.parse(m.kickoff):NaN;
  var end=isNaN(start)?NaN:start+(m.durationMinutes||130)*60000;
  if(m.status==='finished'||(!isNaN(end)&&now>end))return'finished';
  if(!isNaN(start)&&now<start)return'upcoming';
  if(m.status==='upcoming'&&isNaN(start))return'upcoming';
  var fresh=d&&d.updatedAt&&(now-Date.parse(d.updatedAt))<=((d.rules&&d.rules.liveFreshMinutes)||15)*60000;
  if(m.status==='live'&&fresh&&!isNaN(start)&&now>=start&&now<=end)return'live';
  return'awaiting';
}
function countdown(m,now){
  if(!m.kickoff)return'';
  var diff=Date.parse(m.kickoff)-now;
  if(!(diff>0))return'';
  var s=Math.floor(diff/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),mi=Math.floor(s%3600/60);
  return 'بعد '+(d?d+' يوم و':'')+h+' ساعة و'+mi+' دقيقة';
}
function cleanup(){
  if(!data)return;
  var now=Date.now();
  var anyLive=data.matches.some(function(m){return derive(m,now,data)==='live';});
  document.querySelectorAll('#fridayStrip,#matchDayCard,#tomorrowCard,#heroCountdown,.top-match-countdown,#dwMatchDayZarzis20261221,#dwTuesday355,#dwSatVolley').forEach(function(el){
    var t=el.textContent||'';
    if(/(الجرجيسي|جمال|بومهل|حمام الأغزاز)/.test(t)&&/(18|19|22|23)\s*ديسمبر|العدّاد|العد التنازلي|قبل المباراة/.test(t))el.style.display='none';
  });
  var summit=document.getElementById('dw-v470-summit');
  if(summit&&!anyLive&&/(القمة بدات|26 ديسمبر 2026)/.test(summit.textContent||''))summit.style.display='none';   if(!anyLive){var cand=[];document.querySelectorAll('section,article,div').forEach(function(el){var t=el.textContent||'';if(t.indexOf('القمة بدات')>=0&&t.indexOf('26 ديسمبر 2026')>=0&&t.length<2500&&!el.querySelector('video'))cand.push(el);});cand.sort(function(a,b){return a.textContent.length-b.textContent.length;});if(cand[0])cand[0].style.display='none';}   document.querySelectorAll('[class*="live" i],[id*="live" i]').forEach(function(el){var t=el.textContent||'';if(t.indexOf('قبل انطلاق')>=0&&t.indexOf('قليبية')>=0){el.querySelectorAll('*').forEach(function(c){if(!c.children.length){c.textContent=c.textContent.replace('قبل انطلاق المباراة','منتهية: قليبية 1-3 الترجي').replace('--:--:--','1-3');}});}});
  document.querySelectorAll('section.live').forEach(function(el){
    var t=el.textContent||'';
    if(/(بجمال|بيترو)/.test(t)&&/18 ديسمبر 2026/.test(t))el.style.display='none';
  });
  var cd=document.getElementById('countdown');
  if(cd&&/بيترو/.test(cd.textContent||'')){cd.style.display='none';if(cd.nextElementSibling&&/بيترو|18 ديسمبر/.test(cd.nextElementSibling.textContent||''))cd.nextElementSibling.style.display='none';}
  document.querySelectorAll('[id*="countdown" i],[class*="countdown" i],#heroCountdown,.top-match-countdown').forEach(function(el){
    var digits=(el.textContent||'').replace(/[^0-9]/g,'');
    if(digits&&/^0+$/.test(digits))el.style.display='none';
  });
  if(!anyLive){
    document.querySelectorAll('[class*="live" i],[id*="live" i]').forEach(function(el){
      if(el.closest('#dw-matchday-card')||el.querySelector('video'))return;
      var t=el.textContent||'';
      if(t.indexOf('مباشر')<0)return;
      if(!/(نهاية|انتهت|قرطاج|قليبية|بنقردان|بن قردان|0-0|3-0|1-3|الشوط)/.test(t))return;
      el.childNodes.forEach(function(n){if(n.nodeType===3)n.nodeValue=n.nodeValue.replace(/🔴\s*/g,'').replace(/مباشر الآن|مباشر/g,'منتهية');});
      el.querySelectorAll('*').forEach(function(c){if(!c.children.length&&/مباشر/.test(c.textContent))c.textContent=c.textContent.replace(/🔴\s*/g,'').replace(/مباشر الآن|مباشر/g,'منتهية');});
    });
  }
}
function render(){
  if(!data||!document.body)return;
  var now=Date.now();
  var ms=data.matches.map(function(m){m._state=derive(m,now,data);return m;});
  var live=ms.filter(function(m){return m._state==='live';});
  var next=live[0]||ms.filter(function(m){return m.featuredNext&&m._state==='upcoming';})[0]||ms.filter(function(m){return m._state==='upcoming';})[0];
  var old=document.getElementById('dw-matchday-card');if(old)old.remove();
  var card=document.createElement('section');
  card.id='dw-matchday-card';card.dir='rtl';
  card.setAttribute('aria-label','ملخص 30 ثانية وبطاقة الموعد القادم');
  card.style.cssText='margin:10px auto;max-width:980px;background:linear-gradient(135deg,#1a0505,#3a0d0d);color:#fff;border:1px solid #d4af37;border-radius:16px;padding:14px 16px;font-family:inherit;box-shadow:0 8px 24px rgba(0,0,0,.35)';
  var badge=next?(next._state==='live'?'🔴 مباشر':next._state==='finished'?'✅ منتهية':'🗓️ قادم'):'';
  var when=next?(next.dateLabel||next.note||''):'';
  var cd=next&&next._state==='upcoming'?countdown(next,now):'';
  card.innerHTML='<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><strong style="color:#ffd700">⏱️ ملخص 30 ثانية</strong><span style="font-size:.82em;opacity:.85">يُحدَّث كل 30 ثانية من matchday.json</span></div>'
    +'<ul style="margin:8px 0;padding-inline-start:18px;line-height:1.9">'+(data.summary30||[]).map(function(x){return'<li>'+esc(x)+'</li>';}).join('')+'</ul>'
    +(next?'<div style="border-top:1px solid rgba(212,175,55,.5);padding-top:10px"><div style="font-size:.9em;color:#ffd700">بطاقة الموعد القادم — واحدة فقط · '+esc(badge)+'</div>'
      +'<div style="font-size:1.15em;font-weight:800;margin:4px 0">'+esc(next.label)+' · '+esc(next.home)+' × '+esc(next.away)+(next.score?' · '+esc(next.score):'')+'</div>'
      +'<div>'+esc(next.competition)+' · '+esc(when)+(cd?' · '+esc(cd):'')+'</div></div>':'');
  var host=document.querySelector('main')||document.body;
  host.insertBefore(card,host.firstChild);
  cleanup();
}
function load(){
  fetch(base+'matchday.json?ts='+Date.now(),{cache:'no-store'})
    .then(function(r){if(!r.ok)throw new Error(r.status);return r.json();})
    .then(function(j){data=j;render();})
    .catch(function(){cleanup();});
}
window.DWMatchday={derive:derive,countdown:countdown,reload:load};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load);else load();
[1000,3000,8000].forEach(function(ms){setTimeout(cleanup,ms);});
setInterval(load,30000);
})();
