(function(){
var SRC='https://sw1.tanitweb.net/TunisiaTV/_definst_/watania1/playlist.m3u8?DVR';
function mount(){
  var existing=document.getElementById('dw-live-tv');if(existing&&existing.dataset.wired)return;if(existing)existing.dataset.wired='1';
  var host=null,heads=document.querySelectorAll('h1,h2,h3');
  for(var i=0;i<heads.length;i++){var t=(heads[i].textContent||'').trim();if(t.indexOf('مباشر دم وذهب')>-1||/^[^a-zA-Z0-9]*مباشرة\s*$/.test(t)){host=heads[i];break;}}
  var box=existing||document.createElement('section');box.id='dw-live-tv';box.setAttribute('aria-label','البث الحي');
  box.style.cssText='position:relative;width:100%;max-width:100%;margin:12px auto;background:#000;border:2px solid #d4af37;border-radius:16px;overflow:hidden;aspect-ratio:16/9;box-shadow:0 8px 28px rgba(0,0,0,.45)';
  box.innerHTML='<video id="dw-live-video" controls playsinline preload="none" style="width:100%;height:100%;display:block;background:#000;object-fit:contain"></video>'+
    '<div style="position:absolute;top:10px;inset-inline:10px;display:flex;justify-content:space-between;align-items:center;pointer-events:none;font-family:inherit;font-weight:800">'+
    '<span style="background:#c00;color:#fff;border-radius:999px;padding:4px 12px;font-size:14px">🔴 مباشر</span>'+
    '<span id="dw-live-clock" dir="ltr" style="background:rgba(0,0,0,.65);color:#ffd700;border:1px solid #d4af37;border-radius:999px;padding:4px 12px;font-size:14px">--:--:--</span></div>'+
    '<button id="dw-live-play" type="button" aria-label="تشغيل البث الحي بالصوت" style="position:absolute;inset:0;margin:auto;width:78px;height:78px;border-radius:50%;border:3px solid #ffd700;background:rgba(160,0,0,.88);color:#fff;font-size:34px;cursor:pointer">▶</button>';
  if(host&&host.parentNode){host.parentNode.insertBefore(box,host.nextSibling);}else{var m=document.querySelector('main')||document.body;m.insertBefore(box,m.firstChild);}
  var clock=box.querySelector('#dw-live-clock');
  function tick(){try{clock.textContent=new Intl.DateTimeFormat('fr-FR',{timeZone:'Africa/Tunis',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date());}catch(e){clock.textContent=new Date().toLocaleTimeString();}}
  tick();setInterval(tick,1000);
  var v=box.querySelector('#dw-live-video'),btn=box.querySelector('#dw-live-play'),started=false;
  function go(){v.muted=false;v.volume=1;var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;v.play().catch(function(){});});}
  btn.addEventListener('click',function(){
    btn.style.display='none';
    if(started){go();return;}started=true;
    
    var s=document.createElement('script');s.src='https://taraji-dam-wa-dhahab.github.io/dam-wa-dhahab/hls.min.js?v=449';
    s.onload=function(){if(window.Hls&&window.Hls.isSupported()){var h=new window.Hls({enableWorker:false,lowLatencyMode:false,backBufferLength:30,liveSyncDurationCount:3,maxBufferLength:60,startFragPrefetch:true,testBandwidth:false,manifestLoadingTimeOut:30000,levelLoadingTimeOut:30000,fragLoadingTimeOut:30000,fragLoadingMaxRetry:8,manifestLoadingMaxRetry:8,levelLoadingMaxRetry:8});h.loadSource(SRC);h.attachMedia(v);h.on(window.Hls.Events.MANIFEST_PARSED,go);h.on(window.Hls.Events.ERROR,function(e,d){if(d&&d.fatal){if(d.type===window.Hls.ErrorTypes.NETWORK_ERROR)h.loadSource(SRC+'?t='+Date.now());h.startLoad();else if(d.type===window.Hls.ErrorTypes.MEDIA_ERROR)h.recoverMediaError();}});}else{v.src=SRC;go();}};
    s.onerror=function(){v.src=SRC;go();};document.head.appendChild(s);
  });
  v.addEventListener('pause',function(){if(started)btn.style.display='block';});
  setTimeout(function(){if(!started)btn.click();},800);/*dw-preload*/v.addEventListener('playing',function(){btn.style.display='none';});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
setInterval(mount,2000);
})();

(function(){
function mountLineup(){
  if(document.getElementById('dw-lineup'))return;
  var card=document.createElement('article');card.id='dw-lineup';
  card.style.cssText='margin:12px auto;width:100%;max-width:100%;background:linear-gradient(160deg,#3a0000,#160404);border:2px solid #d4af37;border-radius:16px;overflow:hidden;color:#fff;font-family:inherit;text-align:center;box-shadow:0 8px 28px rgba(0,0,0,.45)';
  card.innerHTML='<h2 style="margin:0;padding:14px 10px 4px;color:#ffd700;font-size:26px">⚽ التشكيلة الرسمية ★</h2>'+
    '<p style="margin:0;padding:0 10px 10px;font-weight:700">الترجي الرياضي التونسي × الترجي الرياضي الجرجيسي — الثلاثاء 22 ديسمبر 2026 · 14:00 · ملعب حمادي العقربي برادس</p>'+
    '<img src="https://taraji-dam-wa-dhahab.github.io/dam-wa-dhahab/assets/lineup-2026-12-22.jpg" alt="التشكيلة الرسمية للترجي" style="width:100%;display:block">'+
    '<p style="margin:0;padding:14px 12px;font-size:19px;font-weight:800;line-height:2">بن سعيد، بن علي، عليلات، الشيخاوي، عرعار، الحاج علي، الحاج محمود، كاستيو، ريبرو، المستوري، البلايلي (قائد) ©</p>'+
    '<p style="margin:0;padding:0 10px 14px;color:#ffd700;font-weight:800">❤️💛 دم وذهب — الطريق إلى النجمة الخامسة ★★★★★</p>';
  var live=document.getElementById('dw-live-tv');
  if(live&&live.parentNode){live.parentNode.insertBefore(card,live.nextSibling);return;}
  var m=document.querySelector('main')||document.body;m.insertBefore(card,m.firstChild);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountLineup);else mountLineup();
setInterval(mountLineup,2000);
})();

(function(){
function mountSheet(){
  if(document.getElementById('dw-match-sheet'))return;
  var card=document.createElement('article');card.id='dw-match-sheet';
  card.style.cssText='margin:12px auto;width:100%;max-width:100%;background:linear-gradient(160deg,#3a0000,#160404);border:2px solid #d4af37;border-radius:16px;overflow:hidden;color:#fff;font-family:inherit;text-align:center;box-shadow:0 8px 28px rgba(0,0,0,.45)';
  card.innerHTML='<h2 style="margin:0;padding:14px 10px 10px;color:#ffd700;font-size:26px">📋 ورقة الماتش كما هي ★</h2>'+
    '<img src="https://taraji-dam-wa-dhahab.github.io/dam-wa-dhahab/assets/match-sheet-2026-12-22.jpg" alt="ورقة الماتش" style="width:100%;display:block">'+
    '<p style="margin:0;padding:12px 10px;color:#ffd700;font-weight:800">❤️💛 دم وذهب — الطريق إلى النجمة الخامسة ★★★★★</p>';
  var anchor=document.getElementById('dw-lineup')||document.getElementById('dw-live-tv');
  if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(card,anchor.nextSibling);return;}
  var m=document.querySelector('main')||document.body;m.insertBefore(card,m.firstChild);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountSheet);else mountSheet();
setInterval(mountSheet,2000);
})();

(function(){
function mountScore(){
  if(document.getElementById('dw-scoreboard'))return;
  var bar=document.createElement('div');bar.id='dw-scoreboard';
  bar.style.cssText='margin:12px auto;width:100%;max-width:100%;background:linear-gradient(90deg,#7a0000,#160404 55%,#7a5a00);border:2px solid #d4af37;border-radius:16px;color:#fff;font-family:inherit;text-align:center;padding:12px 8px;box-shadow:0 8px 28px rgba(0,0,0,.45)';
  bar.innerHTML='<div style="font-weight:800;color:#ffd700">🔴 مباشر لحظة بلحظة — الرابطة المحترفة الأولى · الجولة 11 · رادس</div>'+
    '<div style="display:flex;justify-content:center;align-items:center;gap:14px;font-size:24px;font-weight:900;margin:6px 0"><span>الترجي</span><span dir="ltr" style="background:#000;border:1px solid #d4af37;border-radius:10px;padding:2px 16px">3 - 0</span><span>الجرجيسي</span></div>'+
    '<div dir="ltr" style="font-weight:800"><span id="dw-match-clock">00:00</span> \u00b7 <span id="dw-wall-clock">--:--:--</span></div>';
  var live=document.getElementById('dw-live-tv');
  if(live&&live.parentNode){live.parentNode.insertBefore(bar,live);}else{var m=document.querySelector('main')||document.body;m.insertBefore(bar,m.firstChild);}
  var kick=new Date('2026-12-22T14:00:00+01:00').getTime();
  function tick(){var now=Date.now(),el=Math.max(0,Math.floor((now-kick)/1000));var mm=String(Math.floor(el/60)).padStart(2,'0'),ss=String(el%60).padStart(2,'0');var c=document.getElementById('dw-match-clock');if(c)c.textContent=mm+':'+ss+' \u2032';var w=document.getElementById('dw-wall-clock');if(w){try{w.textContent=new Intl.DateTimeFormat('fr-FR',{timeZone:'Africa/Tunis',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date());}catch(e){}}}
  tick();setInterval(tick,1000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountScore);else mountScore();
setInterval(mountScore,2000);
})();
