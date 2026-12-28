/* Dam wa Dhahab 628 — make News / Calendar / Prediction icons work. */
(function(){
'use strict';
if(window.__dw628)return;window.__dw628=1;
var css=[
'nav[aria-label="التنقل الرئيسي"]{z-index:2147482998!important;pointer-events:auto!important}',
'nav[aria-label="التنقل الرئيسي"] button{pointer-events:auto!important;touch-action:manipulation!important;cursor:pointer!important;min-height:52px!important;position:relative!important;z-index:2!important}',
'#dw626-dock{bottom:112px!important}',
'.dw628-flash{outline:4px solid #ffc400!important;outline-offset:6px!important;border-radius:18px!important;transition:outline-color .4s}',
'#prediction{width:min(1100px,calc(100% - 24px));margin:16px auto;padding:24px 18px;background:linear-gradient(160deg,#160404,#000 55%,#241a00);border:2px solid #ffc400;border-radius:22px;color:#fff;text-align:center;box-shadow:0 14px 36px rgba(0,0,0,.55)}',
'#prediction h2{color:#ffd84d;font-size:clamp(24px,6vw,38px);margin:4px 0 8px}',
'#prediction p{font-size:clamp(16px,4.4vw,20px);line-height:1.8}',
'.dw628-score{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;margin:16px 0;font-size:22px;font-weight:900}',
'.dw628-score input{width:76px;height:60px;text-align:center;font-size:30px;font-weight:900;border-radius:14px;border:2px solid #ffc400;background:#111;color:#ffd84d}',
'.dw628-votes{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 0}',
'#prediction button{min-height:52px;padding:12px 20px;border-radius:999px;border:2px solid #ffc400;background:#c8102e;color:#fff;font-weight:900;font-size:18px;cursor:pointer;touch-action:manipulation}',
'#prediction button[aria-pressed="true"]{background:#ffc400;color:#111}',
'#dw628-result{font-weight:900;color:#ffd84d;min-height:34px}'
].join('\n');
var st=document.createElement('style');st.id='dw628-style';st.textContent=css;document.head.appendChild(st);
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
function findHeading(words){
 var hs=document.querySelectorAll('h1,h2,h3');
 for(var i=0;i<hs.length;i++){var t=(hs[i].textContent||'').trim();for(var j=0;j<words.length;j++){if(t.indexOf(words[j])>-1)return hs[i];}}
 return null;
}
function show(el){
 if(!el)return false;
 var n=el;while(n&&n!==document.body){if(n.hidden)n.hidden=false;var cs=getComputedStyle(n);if(cs.display==='none')n.style.setProperty('display','block','important');if(cs.visibility==='hidden')n.style.setProperty('visibility','visible','important');n=n.parentElement;}
 el.scrollIntoView({behavior:'smooth',block:'start'});
 el.classList.add('dw628-flash');setTimeout(function(){el.classList.remove('dw628-flash');},2600);
 return true;
}
function predictionPanel(){
 var old=document.getElementById('prediction');
 if(old&&old.querySelector('input,button'))return old;
 var sec=document.createElement('section');sec.id='prediction';sec.setAttribute('aria-label','تكهن وتصويت');
 sec.innerHTML='<h2>🎯 تكهن وتصويت ★</h2><p>الترجي × النادي الرياضي البنزرتي<br>السبت 2 جانفي 2027 — 14:00 — ملعب حمادي العقربي برادس</p><div class="dw628-votes" role="group" aria-label="تصويت النتيجة"><button type="button" data-vote="فوز الترجي">❤️💛 فوز الترجي</button><button type="button" data-vote="تعادل">🤝 تعادل</button><button type="button" data-vote="فوز البنزرتي">فوز البنزرتي</button></div><div class="dw628-score"><label>الترجي <input id="dw628-home" type="number" min="0" max="20" value="2" inputmode="numeric"></label><span>—</span><label><input id="dw628-away" type="number" min="0" max="20" value="0" inputmode="numeric"> البنزرتي</label></div><button type="button" id="dw628-save">احفظ تكهني ★</button> <button type="button" id="dw628-share">شارك تكهني</button><p id="dw628-result" role="status" aria-live="polite"></p>';
 var main=document.querySelector('main')||document.body;
 main.insertBefore(sec,main.firstChild);
 var vote='فوز الترجي';
 try{var saved=JSON.parse(localStorage.getItem('dw628-prediction')||'null');if(saved){vote=saved.vote||vote;sec.querySelector('#dw628-home').value=saved.home;sec.querySelector('#dw628-away').value=saved.away;}}catch(e){}
 function paint(){sec.querySelectorAll('[data-vote]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-vote')===vote));});}
 paint();
 sec.querySelectorAll('[data-vote]').forEach(function(b){b.addEventListener('click',function(){vote=b.getAttribute('data-vote');paint();});});
 function text(){return 'تكهني ★ الترجي '+sec.querySelector('#dw628-home').value+' - '+sec.querySelector('#dw628-away').value+' البنزرتي ('+vote+') — السبت 2 جانفي 2027، 14:00 برادس ❤️💛 دم وذهب';}
 sec.querySelector('#dw628-save').addEventListener('click',function(){try{localStorage.setItem('dw628-prediction',JSON.stringify({vote:vote,home:sec.querySelector('#dw628-home').value,away:sec.querySelector('#dw628-away').value}));}catch(e){}sec.querySelector('#dw628-result').textContent='✅ '+text();});
 sec.querySelector('#dw628-share').addEventListener('click',function(){var t=text();if(navigator.share){navigator.share({title:'دم وذهب — تكهن البنزرتي',text:t,url:location.href.split('#')[0]+'#prediction'}).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(t);sec.querySelector('#dw628-result').textContent='📋 '+t;}});
 return sec;
}
var routes={
 'الأخبار':function(){return show(findHeading(['خبر اليوم','أخبار الترجي'])||document.querySelector('article'));},
 'الروزنامة':function(){return show(findHeading(['برنامج مباريات الترجي','روزنامة']));},
 'تكهن وتصويت':function(){return show(predictionPanel());}
};
var hashes={'الأخبار':'#news','الروزنامة':'#calendar','تكهن وتصويت':'#prediction'};
document.addEventListener('click',function(ev){
 var b=ev.target.closest('button,a');if(!b)return;
 var label=((b.getAttribute('aria-label')||'')+' '+(b.getAttribute('title')||'')+' '+(b.textContent||'')).replace(/\s+/g,' ').trim();
 var key=null;
 Object.keys(routes).forEach(function(k){if(label===k||label.indexOf(k)>-1)key=k;});
 if(!key&&(b.getAttribute('href')==='#prediction'||label.indexOf('توقّع مباراة البنزرتي')>-1))key='تكهن وتصويت';
 if(!key)return;
 ev.preventDefault();ev.stopPropagation();
 try{history.replaceState(null,'',hashes[key]);}catch(e){}
 document.querySelectorAll('nav[aria-label="التنقل الرئيسي"] button').forEach(function(x){x.removeAttribute('aria-current');});
 if(b.tagName==='BUTTON')b.setAttribute('aria-current','page');
 routes[key]();
},true);
if(location.hash==='#prediction')setTimeout(function(){routes['تكهن وتصويت']();},350);
if(location.hash==='#news')setTimeout(function(){routes['الأخبار']();},350);
if(location.hash==='#calendar')setTimeout(function(){routes['الروزنامة']();},350);
});
})();
