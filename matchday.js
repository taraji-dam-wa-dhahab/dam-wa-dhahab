/* Dam wa Dhahab v514 - matchday.json single source. Additive only: does not touch v339 presentation or v411 list. */
(function(){'use strict';
var script=document.currentScript;
var base=script&&script.src?script.src.replace(/matchday\.js.*$/,''):'';
var data=null;
var UTM='utm_source=damwadhahab&utm_medium=matchday&utm_campaign=bizertin-2027-01-02';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function derive(m,now,d){now=now||Date.now();var start=m.kickoff?Date.parse(m.kickoff):NaN;var end=isNaN(start)?NaN:start+(m.durationMinutes||130)*60000;if(m.status==='finished'||(!isNaN(end)&&now>end))return'finished';if(!isNaN(start)&&now<start)return'upcoming';if(m.status==='upcoming'&&isNaN(start))return'upcoming';var fresh=d&&d.updatedAt&&(now-Date.parse(d.updatedAt))<=(((d.rules&&d.rules.liveFreshMinutes)||15)*60000);if(m.status==='live'&&fresh&&!isNaN(start)&&now>=start&&now<=end)return'live';return'awaiting';}
function countdown(m,now){if(!m||!m.kickoff)return'';var diff=Date.parse(m.kickoff)-now;if(!(diff>0))return'';var s=Math.floor(diff/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),mi=Math.floor(s%3600/60);return'بعد '+(d?d+' يوم و ':'')+h+' ساعة و'+mi+' دقيقة';}
function protectedEl(el){var s=(el.id||'')+' '+(el.className&&el.className.baseVal!==undefined?'':(el.className||''));return /v339|v411|dw-matchday-card|dw-women-live-box/.test(s)||!!el.closest('#dw-matchday-card,#dw-women-live-box');}
function cleanup(){if(!data||!document.body)return;var now=Date.now();var anyLive=data.matches.some(function(m){return derive(m,now,data)==='live';});
document.querySelectorAll('#fridayStrip,#matchDayCard,#tomorrowCard,#heroCountdown,.top-match-countdown,#dwMatchDayZarzis20261221,#dwTuesday355,#dwSatVolley,#dw-v470-summit').forEach(function(el){if(!protectedEl(el))el.style.display='none';});
if(!anyLive){document.querySelectorAll('section,article,div,li').forEach(function(el){if(protectedEl(el)||el.querySelector('video'))return;var t=(el.textContent||'').replace(/\s+/g,' ');if(t.length>2600)return;
if(t.indexOf('قمة الجولة')>=0&&t.indexOf('بن قردان')>=0&&t.indexOf('26 ديسمبر')>=0){el.style.display='none';return;}
if(t.indexOf('كبريات الكرة الطائرة')>=0&&(t.indexOf('قبل انطلاق')>=0||t.indexOf('مباشر الآن')>=0||t.indexOf('الشوط الثاني')>=0||t.indexOf('الشوط الرابع')>=0)&&t.indexOf('منتهية')<0&&t.length<1200){el.style.display='none';return;}
if(t.indexOf('اليوم السبت 26')>=0&&t.length<500){el.style.display='none';return;}
});
document.querySelectorAll('[class*="countdown" i],[id*="countdown" i]').forEach(function(el){if(protectedEl(el))return;var digits=(el.textContent||'').replace(/[^0-9]/g,'');if(digits&&/^0+$/.test(digits))el.style.display='none';});
document.querySelectorAll('span,strong,b,em').forEach(function(el){if(protectedEl(el)||el.children.length)return;if(/مباشر الآن|🔴\s*مباشر/.test(el.textContent||''))el.textContent=(el.textContent||'').replace(/🔴\s*/g,'').replace(/مباشر الآن/g,'منتهية').replace(/مباشر/g,'منتهية');});
}}
function render(){if(!data||!document.body)return;var now=Date.now();var ms=data.matches.map(function(m){m._state=derive(m,now,data);return m;});var live=ms.filter(function(m){return m._state==='live';});var next=live[0]||ms.filter(function(m){return m.sport==='football'&&m.featuredNext&&m._state==='upcoming';})[0]||ms.filter(function(m){return m.featuredNext&&m._state==='upcoming';})[0]||ms.filter(function(m){return m._state==='upcoming';})[0];var old=document.getElementById('dw-matchday-card');if(old)old.remove();var card=document.createElement('section');card.id='dw-matchday-card';card.dir='rtl';card.setAttribute('aria-label','ملخص 30 ثانية');card.style.cssText='margin:10px auto;max-width:980px;background:linear-gradient(135deg,#1a0505,#3a0d0d);color:#fff;border:1px solid #d4af37;border-radius:16px;padding:14px;font-family:inherit;box-shadow:0 8px 24px rgba(0,0,0,.35)';var badge=next?(next._state==='live'?'🔴 مباشر':next._state==='finished'?'✅ منتهية':'🗓️ قادم'):'';var when=next?(next.dateLabel||next.note||''):'';var cd=next&&next._state==='upcoming'?countdown(next,now):'';var appUrl='https://taraji-dam-wa-dhahab.github.io/dam-wa-dhahab/?'+UTM+'#prediction';var siteUrl='https://damwadhahab.neocities.org/?'+UTM;
card.innerHTML='<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><strong style="color:#ffd700">⏱️ ملخص 30 ثانية</strong><span style="font-size:.82em;opacity:.85">يُحدّث كل 30 ثانية من matchday.json</span></div>'
+'<ul style="margin:8px 0;padding-inline-start:18px;line-height:1.9">'+(data.summary30||[]).map(function(x){return'<li>'+esc(x)+'</li>';}).join('')+'</ul>'
+(next?'<div style="border-top:1px solid rgba(212,175,55,.4);padding-top:10px"><div style="font-size:.9em;color:#ffd700">بطاقة الموعد القادم — واحدة فقط · '+esc(badge)+'</div><div style="font-size:1.15em;font-weight:800;margin:4px 0">'+esc(next.label)+' · '+esc(next.home)+' × '+esc(next.away)+(next.score?' · '+esc(next.score):'')+'</div><div>'+esc(next.competition)+(when?' · '+esc(when):'')+(cd?' · '+esc(cd):'')+'</div>'
+(next.sport==='football'?'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><a href="'+appUrl+'" style="background:#d4af37;color:#1a0505;font-weight:900;padding:10px 14px;border-radius:999px;text-decoration:none">⚽ توقّع مباراة البنزرتي أولًا</a><a href="'+siteUrl+'" style="border:1px solid #d4af37;color:#ffd700;font-weight:800;padding:10px 14px;border-radius:999px;text-decoration:none">الموقع العام</a></div><div style="opacity:.85;font-size:.88em;margin-top:6px">مسار التوقع: كرة القدم أولًا، وروابط التتبع موحدة UTM.</div>':'')+'</div>':'');
var host=document.querySelector('main')||document.body;host.insertBefore(card,host.firstChild);cleanup();}
function load(){fetch(base+'matchday.json?ts='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(j){data=j;render();}).catch(function(){cleanup();});}
window.DWMatchday={derive:derive,countdown:countdown,reload:load,utm:UTM};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load);else load();
[1000,3000,8000].forEach(function(ms){setTimeout(cleanup,ms);});setInterval(load,30000);
})();

/* v515: clean Ben Guerdane remnants at top, live card + pressure bar; card from unified Bizertin data only; side-rail overlap fix. Additive: v339/v411 untouched. */
(function(){'use strict';var s=document.currentScript;var base=s&&s.src?s.src.replace(/matchday\.js.*$/,''):'';var d=null;
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function css(){if(document.getElementById('dw-v515-css'))return;var st=document.createElement('style');st.id='dw-v515-css';st.textContent='#dw-v470-summit,[aria-label*=النتيجة]{display:none!important}#dw-live-card{position:relative!important;z-index:1!important;clear:both;max-width:min(680px,calc(100vw - 96px));margin:14px auto;box-sizing:border-box}@media(max-width:760px){#dw-live-card{margin-inline-start:80px!important;margin-inline-end:8px!important;width:auto!important;max-width:none}}';document.head.appendChild(st);}
function clean(){if(!document.body)return;css();
document.querySelectorAll('#dw-matchday-card li').forEach(function(li){if(li.textContent.indexOf('بن قردان')>=0)li.remove();});
document.querySelectorAll('section,article,div').forEach(function(el){if(el.querySelector&&el.querySelector('#dw-matchday-card,#dw-live-card'))return;if(el.id==='dw-live-card'||el.id==='dw-matchday-card'||el.closest('#dw-live-card,#dw-matchday-card'))return;var t=(el.textContent||'').replace(/\s+/g,' ');var lab=el.getAttribute&&el.getAttribute('aria-label')||'';
if((lab.indexOf('صفحة ماتش بن قردان')>=0)||(t.indexOf('معركة العرش')>=0&&t.indexOf('بن قردان')>=0&&t.length<600)||(t.indexOf('شريط الضغط')>=0&&t.indexOf('بن قردان')>=0&&t.length<900)||(t.indexOf('مباشر دم وذهب')>=0&&t.indexOf('بن قردان')>=0&&t.length<1200)){el.style.display='none';}});
document.querySelectorAll('img').forEach(function(im){var a=im.alt||'';if(a.indexOf('بن قردان')>=0&&a.indexOf('معركة')>=0){var p=im.closest('section,article,div');if(p)p.style.display='none';}});}
function render(){if(!d||!document.body)return;clean();var m=(d.matches||[]).filter(function(x){return x.id==='football-bizertin-2027-01-02'||(x.home&&x.away&&(x.home+x.away).indexOf('البنزرتي')>=0);})[0];if(!m)return;
var card=document.getElementById('dw-live-card');if(!card){card=document.createElement('section');card.id='dw-live-card';var host=document.querySelector('main')||document.body;var sum=document.getElementById('dw-matchday-card');if(sum&&sum.parentNode)sum.parentNode.insertBefore(card,sum.nextSibling);else host.insertBefore(card,host.firstChild);}
card.setAttribute('aria-label','مباشر دم وذهب');card.style.cssText='background:linear-gradient(135deg,#7a0010,#2a0006);color:#fff;border:2px solid #d4af37;border-radius:18px;padding:16px;font-family:inherit;text-align:center';
var html='<div style="font-weight:900;color:#ffd700">🔴 مباشر دم وذهب</div><div style="font-size:1.25em;font-weight:900;margin:8px 0">'+esc(m.home)+' × '+esc(m.away)+'</div><div>'+esc(m.competition||'')+'</div><div>'+esc(m.dateLabel||'')+(m.venue?' · '+esc(m.venue):'')+'</div><div style="opacity:.9;margin-top:6px">'+(m.live?'مباشر الآن':'قادم — لا مباشر الآن')+'</div>';
if(card.innerHTML!==html)card.innerHTML=html;}
function load(){fetch(base+'matchday.json?ts='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){d=j;render();}).catch(function(){clean();});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load);else load();
[500,1500,3000,6000,10000].forEach(function(ms){setTimeout(function(){clean();render();},ms);});setInterval(function(){clean();render();},4000);setInterval(load,30000);})();

/* v518: hide stale top result blocks only; basics, Bizertin card, news and sections untouched. */
(function(){'use strict';function clean(){if(!document.body)return;document.querySelectorAll('#dw-v470-summit,[aria-label*="نتيجة"]').forEach(function(el){el.style.display='none';});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',clean);else clean();[300,1000,3000,6000,10000].forEach(function(ms){setTimeout(clean,ms);});setInterval(clean,4000);})();

/* v519: stale Ben Guerdane live block (#dw-live-now) uses display:block!important; hide it with priority. Top only. */
(function(){'use strict';function clean(){if(!document.body)return;document.querySelectorAll('#dw-live-now,#dw-v470-summit,[aria-label*="نتيجة"]').forEach(function(el){el.style.setProperty('display','none','important');});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',clean);else clean();[300,1000,3000,6000,10000,20000].forEach(function(ms){setTimeout(clean,ms);});setInterval(clean,3000);})();
