/* dw-touch-691 */
(function(){
  var css=document.createElement('style');
  css.textContent='button,a,[role="button"],input,select,textarea,label,summary{touch-action:manipulation!important;pointer-events:auto}dialog:not([open]){display:none!important;pointer-events:none!important}[aria-hidden="true"]{pointer-events:none!important}button[aria-label="حسابي"]{position:relative!important;z-index:2147483646!important;pointer-events:auto!important;cursor:pointer!important}button[aria-label="حسابي"] *{pointer-events:none!important}@media(max-width:760px){button[aria-label="حسابي"]{margin-left:60px!important;min-width:44px!important;min-height:44px!important}}';
  document.head.appendChild(css);
  function clean(){
    document.querySelectorAll('body *').forEach(function(el){
      var st=getComputedStyle(el);
      if(st.position==='fixed'||st.position==='absolute'){
        var r=el.getBoundingClientRect();
        var full=r.width>innerWidth*0.9&&r.height>innerHeight*0.85;
        var invisible=st.opacity==='0'||st.visibility==='hidden';
        var empty=!el.querySelector('button,a,input,select,textarea')&&!(el.textContent||'').trim();
        if(full&&(invisible||empty))el.style.pointerEvents='none';
      }
    });
    document.querySelectorAll('button[aria-label="حسابي"]').forEach(function(b){var el=b;while(el&&el!==document.body){if(getComputedStyle(el).position!=='static')el.style.zIndex='2147483000';el=el.parentElement;}});
  }
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[aria-label="حسابي"]');if(!b)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();location.href='member.html?v=695';},true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',clean);else clean();
  setInterval(clean,2000);
})();

/* dw-dialog-692: menu/account dialogs were opening off-screen */
(function(){var css=document.createElement('style');css.textContent='dialog[open]{position:fixed!important;top:72px!important;left:12px!important;right:12px!important;bottom:auto!important;margin:0 auto!important;width:auto!important;max-width:560px!important;max-height:calc(100dvh - 96px)!important;overflow:auto!important;z-index:2147483647!important;pointer-events:auto!important}nav{z-index:2147482000}';document.head.appendChild(css);})();

/* dw-dialog-693 */
(function(){var css=document.createElement('style');css.textContent='dialog[open]{position:fixed!important;inset:72px 12px auto 12px!important;transform:none!important;translate:none!important;scale:none!important;animation:none!important;transition:none!important;margin:0 auto!important;width:min(560px,calc(100vw - 24px))!important;max-width:560px!important;max-height:calc(100dvh - 96px)!important;overflow:auto!important;z-index:2147483647!important;pointer-events:auto!important;opacity:1!important;visibility:visible!important}';document.head.appendChild(css);})();

/* dw-header-694: decorative layers were intercepting header taps */
(function(){
  var css=document.createElement('style');
  css.textContent='header button,header a{position:relative!important;z-index:2147483646!important;pointer-events:auto!important}header button *,header a *{pointer-events:none!important}nav[aria-label="التنقل الرئيسي"],nav[aria-label="أقسام دم وذهب"]{z-index:2147482500!important;pointer-events:auto!important}';
  document.head.appendChild(css);
  function raise(){document.querySelectorAll('header button,header a,nav button,nav a').forEach(function(b){var el=b;while(el&&el!==document.body){if(getComputedStyle(el).position!=='static')el.style.zIndex='2147483000';el=el.parentElement;}});}
  raise();setInterval(raise,2000);
})();

/* dw-webview-695: menu fallback + SW update for installed WebView */
(function(){
  if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js?v=695').then(function(r){r.update();}).catch(function(){});var reloaded=false;navigator.serviceWorker.addEventListener('controllerchange',function(){if(reloaded||sessionStorage.getItem('dw696'))return;reloaded=true;sessionStorage.setItem('dw696','1');location.reload();});}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[aria-label="dw-disabled-menu"]');if(!b)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var ds=document.querySelectorAll('dialog');var d=null;for(var i=0;i<ds.length;i++){if((ds[i].textContent||'').indexOf('حسابي والتطبيق')>-1){d=ds[i];break;}}if(!d)d=ds[0];if(!d)return;if(d.open){try{d.close();}catch(_){d.removeAttribute('open');}}else{try{if(d.showModal)d.showModal();else d.setAttribute('open','');}catch(_){d.setAttribute('open','');}d.style.cssText+=';position:fixed!important;top:72px!important;left:12px!important;right:12px!important;bottom:auto!important;margin:0 auto!important;width:min(560px,calc(100vw - 24px))!important;max-height:calc(100dvh - 96px)!important;overflow:auto!important;transform:none!important;z-index:2147483647!important;opacity:1!important;visibility:visible!important;pointer-events:auto!important';}},true);
})();

/* dw-menu-696: guaranteed menu overlay, no native dialog needed */
(function(){
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button[aria-label="dw-disabled-menu"]');
    if(!b)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
    var old=document.getElementById('dw-menu-696');if(old){old.remove();return;}
    var m=document.createElement('div');m.id='dw-menu-696';
    m.style.cssText='position:fixed;top:64px;right:12px;left:12px;max-width:460px;margin:0 auto;background:#140505;border:2px solid #f2c94c;border-radius:18px;padding:16px;z-index:2147483647;box-shadow:0 18px 50px rgba(0,0,0,.7);direction:rtl;font-family:inherit';
    var links=[['الرئيسية','./?v=696'],['مجتمع المكشّخين','community.html?v=696'],['بطاقتي','member.html?v=696'],['لوحة المكشّخ','profile.html?v=696'],['مركز المكشّخ','hub.html?v=696'],['ترتيب المكشّخين','fan-rank.html?v=696']];
    var h='<div style="display:flex;justify-content:space-between;align-items:center;color:#f2c94c;font-weight:800;font-size:20px;margin-bottom:10px"><span>قائمة دم وذهب</span><button id="dw-menu-close" style="background:#c8102e;color:#fff;border:0;border-radius:50%;width:38px;height:38px;font-size:18px">×</button></div>';
    links.forEach(function(l){h+='<a href="'+l[1]+'" style="display:block;color:#fff;text-decoration:none;background:#2a0a0a;border:1px solid #7a5a12;border-radius:12px;padding:13px 14px;margin:8px 0;font-size:17px;font-weight:700">'+l[0]+'</a>';});
    m.innerHTML=h;document.body.appendChild(m);
    document.getElementById('dw-menu-close').onclick=function(){m.remove();};
  },true);
})();

/* dw-header-698: horizontal title, no new badge, no install card in app */
(function(){
  var css=document.createElement('style');
  css.textContent='header h1,header h2,header [class*="title"],header [class*="brand"]{white-space:nowrap!important;writing-mode:horizontal-tb!important;word-break:normal!important;overflow-wrap:normal!important;letter-spacing:0!important}header{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:6px!important}header button,header a{flex:0 0 auto!important}@media(max-width:760px){header h1,header h2{font-size:clamp(18px,6vw,26px)!important;line-height:1.15!important}header img{max-height:44px!important;width:auto!important}}';
  document.head.appendChild(css);
  function clean(){
    document.querySelectorAll('body *').forEach(function(el){
      if(el.children.length===0){
        var t=(el.textContent||'').trim();
        if(t==='دم وذهب - جديد'||t==='دم وذهب - جديد ★'||t.indexOf('دم وذهب - جديد')===0){var x=el;for(var i=0;i<3&&x.parentElement;i++){if((x.parentElement.textContent||'').trim().length<40)x=x.parentElement;else break;}x.style.display='none';}
      }
    });
    var inApp=!!(window.Capacitor)||/dw69[0-9]=/.test(location.search)||matchMedia('(display-mode: standalone)').matches;
    if(inApp){document.querySelectorAll('section,article,div').forEach(function(el){var t=el.textContent||'';if(t.indexOf('ثبّت دم وذهب على هاتفك')>-1||t.indexOf('ثبت دم وذهب على هاتفك')>-1){if(t.length<600)el.style.display='none';}});}
  }
  clean();setInterval(clean,2500);
})();

/* dw-account-unified-699 */
(function(){
  var css=document.createElement('style');
  css.textContent='button[aria-label="حسابي"],button[aria-label="حسابي"] img,img[class*="avatar"],[class*="avatar"] img{aspect-ratio:1/1!important;border-radius:50%!important;object-fit:cover!important}button[aria-label="حسابي"]{width:44px!important;height:44px!important;min-width:44px!important;overflow:hidden!important}';
  document.head.appendChild(css);
  function killLocal(){document.querySelectorAll('dialog').forEach(function(d){if((d.textContent||'').indexOf('حساب المشجع')>-1&&(d.textContent||'').indexOf('اللاعب المفضل')>-1){try{d.close();}catch(_){}d.removeAttribute('open');d.style.display='none';}});}
  setInterval(killLocal,800);
  document.addEventListener('click',function(e){
    var el=e.target.closest&&e.target.closest('button,a');if(!el)return;
    var t=(el.textContent||'').trim();
    var go=null;
    if(t.indexOf('لوحة المكش')===0)go='profile.html?v=699';
    else if(t.indexOf('بطاقتي')===0)go='member.html?v=699';
    else if(t.indexOf('تسجيل')===0||t.indexOf('دخول بحسابي')>-1||t.indexOf('عندي حساب')===0||t.indexOf('إنشاء حساب')===0||t.indexOf('حساب المشجع')===0)go='member.html?v=699';
    if(go&&location.pathname.indexOf(go.split('?')[0])===-1){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();location.href=go;}
  },true);
})();

/* dw-stable-700 */
(function(){
  function hideInstall(){document.querySelectorAll('section,article,div').forEach(function(el){var t=el.textContent||'';if(t.indexOf('ثبّت دم وذهب على هاتفك')>-1||t.indexOf('ثبت دم وذهب على هاتفك')>-1){var x=el;while(x.parentElement&&x.parentElement!==document.body&&(x.parentElement.textContent||'').length<1500)x=x.parentElement;x.style.setProperty('display','none','important');}});}
  hideInstall();setInterval(hideInstall,700);
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[aria-label="فتح قائمة العناوين"]');if(!b)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var old=document.getElementById('dw-menu-stable');if(old){old.remove();return;}var m=document.createElement('div');m.id='dw-menu-stable';m.style.cssText='position:fixed;top:64px;right:12px;left:12px;max-width:460px;margin:0 auto;background:#140505;border:2px solid #f2c94c;border-radius:18px;padding:16px;z-index:2147483647;direction:rtl';var links=[['الرئيسية','./?v=700'],['المجتمع','community.html?v=700'],['بطاقة المكشّخ','member.html?v=700'],['لوحة المكشّخ','profile.html?v=700'],['مركز المكشّخ','hub.html?v=700'],['ترتيب المكشّخين','fan-rank.html?v=700']];var h='<div style="display:flex;justify-content:space-between;color:#f2c94c;font-weight:800;font-size:20px;margin-bottom:10px"><span>قائمة دم وذهب</span><button id="dw-menu-stable-close" style="background:#c8102e;color:#fff;border:0;border-radius:50%;width:38px;height:38px">×</button></div>';links.forEach(function(l){h+='<a href="'+l[1]+'" style="display:block;color:#fff;text-decoration:none;background:#2a0a0a;border:1px solid #7a5a12;border-radius:12px;padding:13px;margin:8px 0;font-weight:700">'+l[0]+'</a>';});m.innerHTML=h;document.body.appendChild(m);document.getElementById('dw-menu-stable-close').onclick=function(){m.remove();};},true);
})();

/* dw-splash-701: splash hides itself, never blocks controls */
(function(){
  var done=false;
  function kill(){
    document.querySelectorAll('body > div,body > section').forEach(function(el){
      var st=getComputedStyle(el);var r=el.getBoundingClientRect();
      var full=r.width>innerWidth*0.92&&r.height>innerHeight*0.8;
      var fixed=st.position==='fixed'||st.position==='absolute';
      var noControls=!el.querySelector('button,a,input,select,textarea');
      if(full&&fixed&&noControls&&(el.textContent||'').indexOf('الطريق إلى النجمة الخامسة')>-1){el.style.setProperty('display','none','important');el.style.setProperty('pointer-events','none','important');}
    });
    document.querySelectorAll('[class*="splash"],[id*="splash"],[class*="intro"],[id*="intro"]').forEach(function(el){el.style.setProperty('display','none','important');el.style.setProperty('pointer-events','none','important');});
  }
  setTimeout(kill,900);setTimeout(kill,1800);setTimeout(kill,3000);
  setInterval(kill,1500);
  ['touchstart','click','pointerdown'].forEach(function(ev){document.addEventListener(ev,function(){kill();},{capture:true,passive:true});});
})();

/* dw-nohero-703: no splash, no fullscreen hero, normal scroll */
(function(){
  var css=document.createElement('style');
  css.textContent='html,body{overflow-y:auto!important;height:auto!important;max-height:none!important;position:static!important}main{display:block!important;visibility:visible!important;opacity:1!important}[class*="splash"],[id*="splash"],[class*="hero"],[id*="hero"]{display:none!important;pointer-events:none!important}';
  document.head.appendChild(css);
  function clean(){
    document.querySelectorAll('section,article,div').forEach(function(el){
      var t=el.textContent||'';
      if((t.indexOf('الطريق إلى النجمة الخامسة')>-1||t.indexOf('ثبّت دم وذهب على هاتفك')>-1||t.indexOf('ثبت دم وذهب على هاتفك')>-1)&&t.length<2500&&!el.querySelector('nav')){
        el.style.setProperty('display','none','important');
      }
    });
    document.documentElement.style.setProperty('overflow-y','auto','important');
    document.body.style.setProperty('overflow-y','auto','important');
  }
  clean();setInterval(clean,800);
})();

/* dw-restore-704 */
(function(){var css=document.createElement('style');css.textContent='body{background:#0d0202!important;background-image:none!important}body::before,body::after{display:none!important;content:none!important}main,header{display:block!important;visibility:visible!important;opacity:1!important;position:relative!important;z-index:2!important}';document.head.appendChild(css);function r(){document.querySelectorAll('main,header').forEach(function(el){el.style.setProperty('display','block','important');el.style.setProperty('visibility','visible','important');el.style.setProperty('opacity','1','important');});}r();setInterval(r,1000);})();
