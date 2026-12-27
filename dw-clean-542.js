/* dw-clean-542 : archive Decembre, garde Benzarti + chiffres 27/12 */
(function(){
var BAD=['بيترو','4-3','نادي جمال','يد جمال','16 ديسمبر','17 ديسمبر','18 ديسمبر 2026','21 ديسمبر','عدّاد الجمعة','عداد الجمعة','ليلة الترجي المزدوجة','رسالتي قبل الجرجيسي','رسالتي للترجي','تيفو الهاتف','فلاش رادس','صوت المدرجات نهار بن قردان','تذكرة مكشّخ نهار بن قردان','نهار بن قردان','قبل الجرجيسي','أخبار محدثة في 21','محدّثة في 19 ديسمبر','محدثة في 19 ديسمبر'];
var KEEP=['البنزرتي','أرقام الترجي المحدثة','مجمّع فروع','مجمع فروع','ملخّص قبل الصافرة','ملخص قبل الصافرة','مركز البث','أقرب ذكرى موثقة','الطريق إلى النجمة الخامسة'];
function txt(e){return (e&&e.textContent||'').replace(/\s+/g,' ');}
function has(t,a){return a.some(function(x){return t.indexOf(x)>-1;});}
function arch(){
 var all=[].slice.call(document.querySelectorAll('details')).filter(function(d){return txt(d).indexOf('أرشيف ديسمبر')>-1;});
 var d=document.getElementById('dw-archive-dec')||all[0];
 if(!d){d=document.createElement('details');document.body.appendChild(d);}
 d.id='dw-archive-dec';d.removeAttribute('open');
 if(!d.querySelector('summary'))d.innerHTML='<summary>🗄️ أرشيف ديسمبر — معزول عن الرئيسية</summary>';
 all.forEach(function(o){if(o!==d){[].slice.call(o.childNodes).forEach(function(n){if(n.nodeName!=='SUMMARY')d.appendChild(n);});o.remove();}});
 var host=document.querySelector('main')||document.body;
 if(d.parentNode!==host)host.appendChild(d);
 return d;
}
function move(e,d){if(e&&!d.contains(e)&&e!==d){e.setAttribute('data-dw-archived','542');d.appendChild(e);}}
function clean(){
 if(!document.body)return;
 var d=arch();
 document.querySelectorAll('iframe[src*="youtube"],iframe[src*="youtu.be"]').forEach(function(f){var a=document.createElement('a');a.href='https://www.youtube.com/@DamWaDhahab';a.textContent='▶️ يوتيوب دم وذهب — رابط رسمي';a.target='_blank';a.rel='noopener';f.replaceWith(a);});
 document.querySelectorAll('article,section').forEach(function(e){
  if(d.contains(e)||e.id==='dw-archive-dec')return;
  if(e.closest&&e.closest('#dw-archive-dec'))return;
  var h=e.querySelector('h1,h2,h3,h4');var ht=h?txt(h):'';var t=txt(e);
  if(has(ht,KEEP)&&ht.indexOf('تيفو')<0&&ht.indexOf('فلاش')<0)return;
  if(e.id&&/^dw-(benzarti|numbers|branches|summary|broadcast)/.test(e.id))return;
  if(has(ht,BAD)||(e.tagName==='ARTICLE'&&has(t.slice(0,900),BAD)))move(e,d);
 });
 document.querySelectorAll('button,a,li').forEach(function(e){
  if(d.contains(e))return;var t=txt(e);
  if(t.length<220&&has(t,['بيترو 4-3','بيترو أتلتيكو','يد جمال','سباحة 16 ديسمبر','16 ديسمبر','عدّاد الجمعة','ليلة الترجي المزدوجة']))e.remove();
 });
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;
 while(n=w.nextNode()){if(n.parentNode&&n.parentNode.closest&&n.parentNode.closest('#dw-archive-dec'))continue;
  if(/محدّثة في (19|21) ديسمبر|محدثة في (19|21) ديسمبر|أخبار محدثة في 21 ديسمبر/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/(19|21) ديسمبر( 2026)?/g,'27 ديسمبر 2026');}
 ensureCards();
 d.removeAttribute('open');
}
function ensureCards(){
 var body=txt(document.body);
 if(body.indexOf('الترجي × النادي البنزرتي')>-1&&body.indexOf('مجمّع فروع الترجي')>-1&&body.indexOf('مركز البثّ والصوت')>-1)return;
 if(document.getElementById('dw-542-cards'))return;
 var s=document.createElement('section');s.id='dw-542-cards';s.dir='rtl';
 s.style.cssText='margin:16px auto;max-width:900px;padding:18px;border:2px solid gold;border-radius:16px;background:#20060a;color:#fff;font-family:inherit';
 s.innerHTML='<h2>🔴🟡 الترجي × النادي البنزرتي</h2><p>السبت 2 جانفي 2027 — 14:00 — رادس. لا توقّع ما لم يُحسم رسميًا.</p><h2>📊 أرقام الترجي المحدثة — 27 ديسمبر 2026</h2><p>⚽ 25 نقطة من 12 مباراة، صدارة مشتركة بعد 0-0 في بن قردان. 🏐 أكابر: 27 نقطة وفوز 3-0 على اتحاد قرطاج في 26 ديسمبر. كبريات: فوز 3-1 على النادي الأولمبي القليبي. 🤾 الفوز الخامس عشر 35-28 على نادي جمال في 18 ديسمبر، والعودة في فيفري 2027. 🏊 بطل تونس الشتوي، 11 ميدالية في اليوم الأخير.</p><h2>🏆 مجمّع فروع الترجي</h2><p>قدم: البنزرتي 2 جانفي برادس. يد: العودة في فيفري 2027. طائرة رجال: صدارة بـ27 نقطة. طائرة سيدات: فوز 3-1 في 26 ديسمبر.</p><h2>📋 ملخّص قبل الصافرة</h2><p>الترجي يستقبل النادي البنزرتي في رادس يوم السبت 2 جانفي 2027 على الساعة 14:00.</p><h2>📺🎧 مركز البثّ والصوت</h2><p><a style="color:gold" href="https://www.youtube.com/@DamWaDhahab" target="_blank" rel="noopener">قناة الترجي الرسمية على يوتيوب</a> — روابط رسمية فقط، دون تضمينات مكسورة.</p>';
 var m=document.querySelector('main')||document.body;m.insertBefore(s,m.firstChild);
}
function run(){try{clean();}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
[500,1500,3000,6000].forEach(function(ms){setTimeout(run,ms);});
})();

(function(){var BAD2=['بيترو','19 ديسمبر','سباحة الترجي: نتائج اليومين','10 ميداليات في اليوم الرابع','برنامج الترجي اليوم وغدًا'];function t(e){return(e.textContent||'').replace(/\s+/g,' ');}function x(){var d=document.getElementById('dw-archive-dec');if(!d)return;d.removeAttribute('open');document.querySelectorAll('details').forEach(function(o){if(o!==d&&/أرشيف ديسمبر|ديسمبر 2026/.test(t(o).slice(0,120)))o.removeAttribute('open');});document.querySelectorAll('article,section,div.reel,div.card').forEach(function(e){if(d.contains(e))return;var h=e.querySelector('h1,h2,h3,h4');var ht=h?t(h):'';if(/البنزرتي|أرقام الترجي المحدثة|مجمّع فروع|ملخّص قبل الصافرة|مركز البث/.test(ht))return;if(BAD2.some(function(b){return ht.indexOf(b)>-1||(e.tagName==='ARTICLE'&&t(e).slice(0,700).indexOf(b)>-1);}))d.appendChild(e);});document.querySelectorAll('button').forEach(function(e){if(!d.contains(e)&&BAD2.some(function(b){return t(e).indexOf(b)>-1;}))e.remove();});}var n=0;var iv=setInterval(function(){try{x();}catch(e){}if(++n>40)clearInterval(iv);},3000);setTimeout(x,800);})();

(function(){functionx(){vard=document.getElementById('dw-archive-dec');document.querySelectorAll('details').forEach(function(o){var s=o.querySelector('summary');if(o===d||(s&&/ديسمبر|أرشيف/.test(s.textContent)))o.removeAttribute('open');});if(d)document.querySelectorAll('div.reel').forEach(function(e){if(!d.contains(e)&&e.textContent.indexOf('بيترو')>-1)d.appendChild(e);});}x();setInterval(x,600);})();

/* dw-final-550: dark system + final residues, keep basics/Bizertin card/numbers */
(function(){
  function dark(){if(document.getElementById('dw-dark-550'))return;var st=document.createElement('style');st.id='dw-dark-550';st.textContent=':root{color-scheme:dark;--dw-bg:#0b1220;--dw-surface:#131c2e;--dw-text:#f3f6fb;--dw-muted:#aeb9cc;--dw-gold:#d9a521;--dw-red:#c8102e}html{background:#0b1220!important}body{background:#0b1220!important;background-image:none!important;color:#f3f6fb!important}';(document.head||document.documentElement).appendChild(st);}
  var R=[['matchdays.js','matchday.js'],['البنزرتي أتليتيكو','بيترو أتلتيكو'],['بيترو أتليتيكو','بيترو أتلتيكو'],['أتليتيكو','أتلتيكو'],['الترجي الرياضي المنافس','المنافس']];
  function keep(t){return /بطاقة البنزرتي|أرقام الترجي|الأساسيات/.test(t);}
  function clean(){
    dark();
    document.querySelectorAll('script[src*="matchdays.js"]').forEach(function(e){e.remove();});
    var w=document.createTreeWalker(document.body||document.documentElement,NodeFilter.SHOW_TEXT);var n;
    while(n=w.nextNode()){var v=n.nodeValue;R.forEach(function(r){v=v.split(r[0]).join(r[1]);});if(/البنزرتي|2 جانفي/.test(v))v=v.split('الجولة 16').join('الجولة 13');v=v.split('الجولة 13: النجم الساحلي').join('الجولة 16: النجم الساحلي');if(v!==n.nodeValue)n.nodeValue=v;}
    var els=[].slice.call(document.querySelectorAll('article,section,details,li,div,p,button,a,span'));
    els.sort(function(a,b){return (a.textContent||'').length-(b.textContent||'').length;});
    els.forEach(function(e){
      if(!e.isConnected)return;var t=(e.textContent||'').replace(/\s+/g,' ').trim();
      var bad=(/صوت المدرجات/.test(t)&&/الجمعة/.test(t)&&/19:00/.test(t))||(/ريل اليوم/.test(t)&&/الجمعة/.test(t))||/اليوم الجمعة/.test(t);
      if(bad&&t.length<260&&!keep(t)){e.remove();return;}
      if(e.tagName==='ARTICLE'&&!e.querySelector('h1,h2,h3')){e.remove();return;}if((e.tagName==='ARTICLE'||e.tagName==='SECTION'||e.tagName==='DETAILS')&&t.length<3&&!e.querySelector('img,video,iframe')){e.remove();return;}
      if(e.hasAttribute&&e.hasAttribute('hidden')&&bad&&!keep(t)){e.remove();}
    });
  }
  var busy=false;function run(){if(busy)return;busy=true;try{clean();}catch(e){}busy=false;}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  var i=0;var iv=setInterval(function(){run();if(++i>30)clearInterval(iv);},1000);
  try{new MutationObserver(function(){setTimeout(run,50);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});}catch(e){}
})();
