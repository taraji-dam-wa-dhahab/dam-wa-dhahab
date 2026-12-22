(function(){
var SRC='https://sw1.tanitweb.net/TunisiaTV/_definst_/watania1/playlist.m3u8?DVR';
function mount(){
  if(document.getElementById('dw-live-tv'))return;
  var host=null,heads=document.querySelectorAll('h1,h2,h3');
  for(var i=0;i<heads.length;i++){var t=(heads[i].textContent||'').trim();if(t.indexOf('مباشر دم وذهب')>-1||/^[^a-zA-Z0-9]*مباشرة\s*$/.test(t)){host=heads[i];break;}}
  var box=document.createElement('section');box.id='dw-live-tv';box.setAttribute('aria-label','البث الحي');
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
  function go(){v.muted=false;v.volume=1;var p=v.play();if(p&&p.catch)p.catch(function(){});}
  btn.addEventListener('click',function(){
    btn.style.display='none';
    if(started){go();return;}started=true;
    if(v.canPlayType('application/vnd.apple.mpegurl')){v.src=SRC;go();return;}
    var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js';
    s.onload=function(){if(window.Hls&&window.Hls.isSupported()){var h=new window.Hls({enableWorker:true});h.loadSource(SRC);h.attachMedia(v);h.on(window.Hls.Events.MANIFEST_PARSED,go);h.on(window.Hls.Events.ERROR,function(e,d){if(d&&d.fatal){if(d.type===window.Hls.ErrorTypes.NETWORK_ERROR)h.startLoad();else if(d.type===window.Hls.ErrorTypes.MEDIA_ERROR)h.recoverMediaError();}});}else{v.src=SRC;go();}};
    s.onerror=function(){v.src=SRC;go();};document.head.appendChild(s);
  });
  v.addEventListener('pause',function(){if(started)btn.style.display='block';});
  v.addEventListener('playing',function(){btn.style.display='none';});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
setTimeout(mount,1500);
})();
