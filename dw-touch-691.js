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
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[aria-label="حسابي"]');if(!b)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();location.href='member.html?v=721';},true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',clean);else clean();
  setTimeout(clean,2000);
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
  raise();setTimeout(raise,2000);
})();

/* dw-webview-695: menu fallback + SW update for installed WebView */
(function(){
  if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js?v=721').then(function(r){r.update();}).catch(function(){});var reloaded=false;navigator.serviceWorker.addEventListener('controllerchange',function(){if(reloaded||sessionStorage.getItem('dw721'))return;reloaded=true;sessionStorage.setItem('dw721','1');location.reload();});}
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
    var links=[['الرئيسية','./?v=696'],['مجتمع المكشّخين','community.html?v=721'],['بطاقتي','member.html?v=721'],['لوحة المكشّخ','profile.html?v=721'],['مركز المكشّخ','hub.html?v=721'],['ترتيب المكشّخين','fan-rank.html?v=721']];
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
    if(inApp){document.querySelectorAll('section,article,div').forEach(function(el){var t=el.textContent||'';if(t.indexOf('ثبّت دم وذهب على هاتفك')>-1||t.indexOf('دم وذهب على هاتفك')>-1){if(t.length<600)el.style.display='none';}});}
  }
  clean();setTimeout(clean,2500);
})();

/* dw-account-unified-699 */
(function(){
  var css=document.createElement('style');
  css.textContent='button[aria-label="حسابي"],button[aria-label="حسابي"] img,img[class*="avatar"],[class*="avatar"] img{aspect-ratio:1/1!important;border-radius:50%!important;object-fit:cover!important}button[aria-label="حسابي"]{width:44px!important;height:44px!important;min-width:44px!important;overflow:hidden!important}';
  document.head.appendChild(css);
  function killLocal(){document.querySelectorAll('dialog').forEach(function(d){if((d.textContent||'').indexOf('حساب المشجع')>-1&&(d.textContent||'').indexOf('اللاعب المفضل')>-1){try{d.close();}catch(_){}d.removeAttribute('open');d.style.display='none';}});}
  setTimeout(killLocal,800);
  document.addEventListener('click',function(e){
    var el=e.target.closest&&e.target.closest('button,a');if(!el)return;
    var t=(el.textContent||'').trim();
    var go=null;
    if(t.indexOf('لوحة المكش')===0)go='profile.html?v=721';
    else if(t.indexOf('بطاقتي')===0)go='member.html?v=721';
    else if(t.indexOf('تسجيل')===0||t.indexOf('دخول بحسابي')>-1||t.indexOf('عندي حساب')===0||t.indexOf('إنشاء حساب')===0||t.indexOf('حساب المشجع')===0)go='member.html?v=721';
    if(go&&location.pathname.indexOf(go.split('?')[0])===-1){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();location.href=go;}
  },true);
})();

/* dw-touch-705: one layer, no interval, no capture tap handlers */
(function(){if(window.__dw721)return;window.__dw721=1;
var st=document.createElement('style');st.id='dw-touch-705';
st.textContent='html,body,main{background-image:none!important}'+'body::before,body::after{pointer-events:none!important}'+'[class*="splash"],[id*="splash"],[class*="install-card"],[id*="install-card"],[class*="dw-install"],[id*="dw-install"]{display:none!important}'+'main,header,nav{pointer-events:auto!important}'+'button,a,input,select,textarea,[role="button"]{pointer-events:auto!important;touch-action:manipulation}'+'.dw721-decor{pointer-events:none!important}.dw721-decor button,.dw721-decor a,.dw721-decor input,.dw721-decor [role="button"]{pointer-events:auto!important}';
(document.head||document.documentElement).appendChild(st);
function once(){
 document.querySelectorAll('main,header,nav').forEach(function(el){var n=el;while(n&&n!==document.body){if(n.style&&n.style.display==='none')n.style.removeProperty('display');n=n.parentElement}el.style.pointerEvents='auto'});
 document.querySelectorAll('body *').forEach(function(el){var c=getComputedStyle(el);if(c.position!=='fixed')return;var r=el.getBoundingClientRect();if(r.width<innerWidth*.9||r.height<innerHeight*.85)return;if(el.querySelector('main,header,nav'))return;el.classList.add('dw721-decor')});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',once);else once();
setTimeout(once,800);
})();

/* dw-touch-706: install card only */
(function(){function hide(){document.querySelectorAll('h1,h2,h3').forEach(function(h){if(h.textContent.indexOf('دم وذهب على هاتفك')<0)return;var c=h.closest('section,article')||h.parentElement;if(c&&c.tagName!=='MAIN')c.style.display='none'})}hide();document.addEventListener('DOMContentLoaded',hide);setTimeout(hide,800);setTimeout(hide,2500);try{new MutationObserver(hide).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}})();

/* dw-touch-710: cards bar must not cover bottom nav; hero capped */
(function(){var st=document.createElement('style');st.textContent='main>img:first-of-type{max-height:42vh;object-fit:cover;width:100%}';document.head.appendChild(st);
function fix(){document.querySelectorAll('a,button').forEach(function(a){if(a.textContent.indexOf('مركز المكش')<0&&a.textContent.indexOf('المباراة القادمة')<0&&a.textContent.indexOf('بطاقة المكش')<0)return;var n=a;for(var i=0;i<4&&n;i++){var c=getComputedStyle(n);if(c.position==='fixed'){n.style.setProperty('position','static','important');n.style.setProperty('margin-bottom','96px','important');break}n=n.parentElement}})}
fix();document.addEventListener('DOMContentLoaded',fix);setTimeout(fix,800);setTimeout(fix,2500);try{new MutationObserver(fix).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}})();

/* dw-touch-711: hero image capped by JS, bottom nav on top */
(function(){function fix(){var m=document.querySelector('main');if(m){var im=m.querySelector('img');if(im){im.style.setProperty('max-height','42vh','important');im.style.setProperty('object-fit','cover','important');im.style.setProperty('width','100%','important')}}document.querySelectorAll('nav').forEach(function(n){if(n.getAttribute('aria-label')&&n.textContent.indexOf('الأخبار')>=0&&n.textContent.indexOf('الرئيسية')>=0){n.style.setProperty('z-index','9999','important')}})}
fix();document.addEventListener('DOMContentLoaded',fix);setTimeout(fix,800);setTimeout(fix,2500)})();

/* dw-touch-712: only small card bars unstick; bottom nav pinned; no interval/observer */
(function(){function fix(){
 document.querySelectorAll('div,nav,section').forEach(function(el){var t=(el.textContent||'').replace(/\s+/g,' ');if(t.length<300&&t.indexOf('المباراة القادمة')>=0&&t.indexOf('بطاقة المكش')>=0){var cs=getComputedStyle(el);var r=el.getBoundingClientRect();if((cs.position==='fixed'||cs.position==='sticky')&&r.height>0&&r.height<180){el.style.setProperty('position','static','important');el.style.setProperty('margin-bottom','84px','important');}}});
 document.querySelectorAll('nav').forEach(function(n){var t=n.textContent||'';if((n.getAttribute('aria-label')||'').indexOf('التنقل')>=0||(t.indexOf('الرئيسية')>=0&&t.indexOf('الأخبار')>=0&&t.indexOf('المباريات')>=0)){n.style.setProperty('position','fixed','important');n.style.setProperty('bottom','0','important');n.style.setProperty('left','0','important');n.style.setProperty('right','0','important');n.style.setProperty('top','auto','important');n.style.setProperty('transform','none','important');n.style.setProperty('z-index','10000','important');n.style.setProperty('display','flex','important');n.style.setProperty('visibility','visible','important');n.style.setProperty('opacity','1','important');n.style.setProperty('pointer-events','auto','important');n.querySelectorAll('button,a').forEach(function(b){b.style.setProperty('pointer-events','auto','important');b.style.setProperty('flex','1 1 0','important');});}});
 var m=document.querySelector('main');if(m){var im=m.querySelector('img');if(im){im.style.setProperty('max-height','42vh','important');im.style.setProperty('width','100%','important');im.style.setProperty('object-fit','cover','important');im.style.setProperty('display','block','important');var par=im.parentElement;if(par&&par!==m){par.style.setProperty('max-height','42vh','important');par.style.setProperty('overflow','hidden','important');}}}
 document.querySelectorAll('[aria-label*="سكة"],[role="group"]').forEach(function(g){if((g.getAttribute('aria-label')||'').indexOf('سكة')>=0){g.style.setProperty('transform','none','important');g.style.setProperty('z-index','9999','important');g.style.setProperty('pointer-events','auto','important');}});
}
fix();document.addEventListener('DOMContentLoaded',fix);setTimeout(fix,300);setTimeout(fix,1200);setTimeout(fix,3000);})();

/* dw-touch-713: fixed bars moved to body so transformed ancestors cannot trap them */
(function(){function fix(){if(!document.body)return;
 document.querySelectorAll('nav').forEach(function(n){var t=n.textContent||'';var al=n.getAttribute('aria-label')||'';
  if(al.indexOf('التنقل')>=0||(t.indexOf('الرئيسية')>=0&&t.indexOf('الأخبار')>=0&&t.indexOf('المباريات')>=0)){if(n.parentElement!==document.body)document.body.appendChild(n);n.style.setProperty('position','fixed','important');n.style.setProperty('bottom','0','important');n.style.setProperty('left','0','important');n.style.setProperty('right','0','important');n.style.setProperty('top','auto','important');n.style.setProperty('transform','none','important');n.style.setProperty('z-index','10000','important');n.style.setProperty('display','flex','important');n.style.setProperty('background','#160404','important');n.style.setProperty('pointer-events','auto','important');}
  else if(t.length<220&&t.indexOf('نادي 1919')>=0&&t.indexOf('مركز المكش')>=0){if(n.parentElement!==document.body)document.body.appendChild(n);n.style.setProperty('position','fixed','important');n.style.setProperty('bottom','76px','important');n.style.setProperty('left','50%','important');n.style.setProperty('transform','translateX(-50%)','important');n.style.setProperty('z-index','9998','important');n.style.setProperty('pointer-events','auto','important');}});
 document.querySelectorAll('[role="group"]').forEach(function(g){if((g.getAttribute('aria-label')||'').indexOf('سكة')>=0){if(g.parentElement!==document.body)document.body.appendChild(g);g.style.setProperty('position','fixed','important');g.style.setProperty('left','0','important');g.style.setProperty('top','38%','important');g.style.setProperty('transform','none','important');g.style.setProperty('z-index','9999','important');g.style.setProperty('pointer-events','auto','important');}});
 document.querySelectorAll('button').forEach(function(b){if((b.getAttribute('aria-label')||'').indexOf('الإعدادات')>=0){if(b.parentElement!==document.body)document.body.appendChild(b);b.style.setProperty('position','fixed','important');b.style.setProperty('bottom','150px','important');b.style.setProperty('right','10px','important');b.style.setProperty('z-index','10001','important');b.style.setProperty('pointer-events','auto','important');}});
 var m=document.querySelector('main');if(m){var im=m.querySelector('img');if(im){var par=im.parentElement;var guard=0;while(par&&par!==m&&guard<6){par.style.setProperty('max-height','42vh','important');par.style.setProperty('overflow','hidden','important');par=par.parentElement;guard++;}}}
}
fix();document.addEventListener('DOMContentLoaded',fix);setTimeout(fix,300);setTimeout(fix,1200);setTimeout(fix,3000);setTimeout(fix,6000);})();

/* dw-touch-714: html/body transform traps fixed bars at document bottom; remove it, dedupe nav, cap hero */
(function(){function fix(){if(!document.body)return;
 [document.documentElement,document.body].forEach(function(el){el.style.setProperty('transform','none','important');el.style.setProperty('filter','none','important');el.style.setProperty('will-change','auto','important');el.style.setProperty('perspective','none','important');});
 var seen=0;document.querySelectorAll('nav').forEach(function(n){var t=n.textContent||'';var al=n.getAttribute('aria-label')||'';
  if(al.indexOf('التنقل')>=0){seen++;if(seen>1){n.style.setProperty('display','none','important');return;}if(n.parentElement!==document.body)document.body.appendChild(n);n.style.setProperty('position','fixed','important');n.style.setProperty('bottom','0','important');n.style.setProperty('left','0','important');n.style.setProperty('right','0','important');n.style.setProperty('top','auto','important');n.style.setProperty('transform','none','important');n.style.setProperty('z-index','10000','important');n.style.setProperty('display','flex','important');n.style.setProperty('background','#160404','important');n.style.setProperty('pointer-events','auto','important');n.querySelectorAll('button,a').forEach(function(b){b.style.setProperty('pointer-events','auto','important');b.style.setProperty('flex','1 1 0','important');b.style.setProperty('min-height','56px','important');});}});
 document.querySelectorAll('[role="group"]').forEach(function(g){if((g.getAttribute('aria-label')||'').indexOf('سكة')>=0){if(g.parentElement!==document.body)document.body.appendChild(g);g.style.setProperty('position','fixed','important');g.style.setProperty('left','6px','important');g.style.setProperty('right','auto','important');g.style.setProperty('top','38%','important');g.style.setProperty('transform','none','important');g.style.setProperty('z-index','9999','important');g.style.setProperty('pointer-events','auto','important');}});
 var m=document.querySelector('main');if(m&&m.firstElementChild){var h=m.firstElementChild;h.style.setProperty('max-height','42vh','important');h.style.setProperty('overflow','hidden','important');var im=m.querySelector('img');if(im){im.style.setProperty('max-height','42vh','important');im.style.setProperty('height','auto','important');im.style.setProperty('width','100%','important');im.style.setProperty('object-fit','cover','important');}}
}
fix();document.addEventListener('DOMContentLoaded',fix);setTimeout(fix,300);setTimeout(fix,1200);setTimeout(fix,3000);setTimeout(fix,6000);})();

/* dw-touch-715: hide guest invite when logged in, round avatar, scrollable drawer */
(function(){var busy=false;
function logged(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i)||'';var v=localStorage.getItem(k)||'';if((/auth|token|session|user|member|supabase/i.test(k))&&v.length>20&&/access_token|refresh_token|@|user/i.test(v))return true;}}catch(e){}
 var found=false;document.querySelectorAll('button,a').forEach(function(b){var t=(b.textContent||'').replace(/\s+/g,' ').trim();if(t==='خروج'||t.indexOf('تسجيل الخروج')>=0)found=true;});return found;}
function fix(){if(busy||!document.body)return;busy=true;try{
 document.querySelectorAll('img').forEach(function(im){var alt=im.getAttribute('alt')||'';var sec=im.closest('section,article,div');var st=sec?(sec.textContent||''):'';if(alt.indexOf('حساب')>=0||alt.indexOf('مكش')>=0||st.indexOf('أول 100')>=0){im.style.setProperty('width','min(180px,50vw)','important');im.style.setProperty('height','auto','important');im.style.setProperty('aspect-ratio','1/1','important');im.style.setProperty('border-radius','50%','important');im.style.setProperty('object-fit','cover','important');im.style.setProperty('display','block','important');im.style.setProperty('margin','12px auto','important');}});
 if(logged()){
  
  document.querySelectorAll('button,a').forEach(function(b){var t=(b.textContent||'').replace(/\s+/g,' ').trim();if(t.indexOf('سجّل وخذ')>=0||t.indexOf('سجل وخذ')>=0||t==='سجّل توّا'||t.indexOf('عندي حساب')>=0||t.indexOf('تسجيل / دخول بحسابي')>=0)b.style.setProperty('display','none','important');});
 }
 document.querySelectorAll('dialog,[role="dialog"]').forEach(function(d){d.style.setProperty('max-height','calc(100dvh - 96px)','important');d.style.setProperty('overflow-y','auto','important');d.style.setProperty('-webkit-overflow-scrolling','touch','important');d.style.setProperty('touch-action','pan-y','important');d.style.setProperty('pointer-events','auto','important');d.querySelectorAll('button,a').forEach(function(b){b.style.setProperty('pointer-events','auto','important');b.style.setProperty('min-height','48px','important');b.style.setProperty('touch-action','manipulation','important');});});
 document.querySelectorAll('nav,header').forEach(function(n){n.style.setProperty('pointer-events','auto','important');n.querySelectorAll('button,a').forEach(function(b){b.style.setProperty('pointer-events','auto','important');b.style.setProperty('touch-action','manipulation','important');});});
}catch(e){}busy=false;}
fix();document.addEventListener('DOMContentLoaded',fix);[300,1200,3000,6000,9000].forEach(function(ms){setTimeout(fix,ms);});
try{var mo=new MutationObserver(function(){setTimeout(fix,50);});mo.observe(document.documentElement,{childList:true,subtree:true});setTimeout(function(){mo.disconnect();},20000);}catch(e){}
})();

/* dw-touch-716: avatar is a stretched block, make it a circle; close button round */
(function(){function fix(){if(!document.body)return;
 document.querySelectorAll('dialog,[role="dialog"]').forEach(function(d){
  d.querySelectorAll('div,span,button,a').forEach(function(el){var t=(el.textContent||'').replace(/\s+/g,' ').trim();var r=el.getBoundingClientRect();
   if(t.length===1&&r.width>120&&r.height>30&&r.height<140){el.style.setProperty('width','76px','important');el.style.setProperty('height','76px','important');el.style.setProperty('aspect-ratio','1/1','important');el.style.setProperty('border-radius','50%','important');el.style.setProperty('margin','10px auto','important');el.style.setProperty('display','flex','important');el.style.setProperty('align-items','center','important');el.style.setProperty('justify-content','center','important');el.style.setProperty('flex','0 0 auto','important');}
   if((el.getAttribute('aria-label')||'').indexOf('إغلاق القائمة')>=0){el.style.setProperty('width','46px','important');el.style.setProperty('height','46px','important');el.style.setProperty('min-width','46px','important');el.style.setProperty('border-radius','50%','important');el.style.setProperty('flex','0 0 auto','important');}});
  d.style.setProperty('overflow-y','auto','important');d.style.setProperty('touch-action','pan-y','important');});
 document.querySelectorAll('img').forEach(function(im){var alt=im.getAttribute('alt')||'';if(alt.indexOf('حساب')>=0){im.style.setProperty('width','76px','important');im.style.setProperty('height','76px','important');im.style.setProperty('aspect-ratio','1/1','important');im.style.setProperty('border-radius','50%','important');im.style.setProperty('object-fit','cover','important');}});
}
fix();document.addEventListener('DOMContentLoaded',fix);[300,1200,3000,6000,9000].forEach(function(ms){setTimeout(fix,ms);});
document.addEventListener('click',function(){setTimeout(fix,80);setTimeout(fix,400);},true);
})();

/* dw-touch-717: cap avatar/close size (min-width rules inflated them) */
(function(){function cap(el,px){['width','height','max-width','max-height','min-width','min-height'].forEach(function(k){el.style.setProperty(k,px+'px','important');});el.style.setProperty('flex','0 0 '+px+'px','important');el.style.setProperty('padding','0','important');el.style.setProperty('border-radius','50%','important');el.style.setProperty('aspect-ratio','1/1','important');}
function fix(){if(!document.body)return;document.querySelectorAll('dialog,[role="dialog"]').forEach(function(d){d.querySelectorAll('div,span,button,a').forEach(function(el){var t=(el.textContent||'').replace(/\s+/g,' ').trim();var r=el.getBoundingClientRect();if(t.length===1&&r.width>90&&r.height>60){cap(el,76);el.style.setProperty('margin','10px auto','important');el.style.setProperty('display','flex','important');el.style.setProperty('align-items','center','important');el.style.setProperty('justify-content','center','important');}if((el.getAttribute('aria-label')||'').indexOf('إغلاق القائمة')>=0)cap(el,46);});});}
fix();document.addEventListener('DOMContentLoaded',fix);[300,1200,3000,6000,9000].forEach(function(ms){setTimeout(fix,ms);});document.addEventListener('click',function(){setTimeout(fix,80);setTimeout(fix,400);setTimeout(fix,1000);},true);})();

/* dw-touch-718: strict invite hide, restore dashboard, compact logo/today, remove dim veil */
(function(){function T(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim();}
function logged(){try{for(var i=0;i<localStorage.length;i++){var v=localStorage.getItem(localStorage.key(i))||'';if(/access_token|refresh_token/.test(v))return true;}}catch(e){}var f=false;document.querySelectorAll('button,a,div,span').forEach(function(el){var t=T(el);if(t==='خروج'||t==='تسجيل الخروج')f=true;});return f;}
function show(el){var n=el;while(n&&n!==document.body){if(n.style&&n.style.display==='none')n.style.setProperty('display','block','important');n=n.parentElement;}el.style.setProperty('pointer-events','auto','important');el.style.setProperty('visibility','visible','important');el.style.setProperty('opacity','1','important');}
function fix(){if(!document.body)return;
 document.querySelectorAll('button,a').forEach(function(b){if(T(b).indexOf('لوحة المكش')>=0)show(b);});
 if(logged()){
  document.querySelectorAll('h1,h2,h3,h4,p,div,span').forEach(function(el){var t=T(el);if(t.length<170&&t.indexOf('أول 100')>=0){var n=el;for(var i=0;i<5;i++){var par=n.parentElement;if(!par||par===document.body||par.tagName==='MAIN'||par.tagName==='DIALOG')break;var pt=T(par);if(pt.length>520||pt.indexOf('لوحة المكش')>=0||pt.indexOf('خروج')>=0)break;n=par;}n.style.setProperty('display','none','important');}});
  document.querySelectorAll('button,a').forEach(function(b){var t=T(b);if(t==='تسجيل / دخول'||t.indexOf('سجّل توّا')>=0||t.indexOf('عندي حساب')>=0||t.indexOf('سجّل وخذ')>=0)b.style.setProperty('display','none','important');if(t.indexOf('لوحة المكش')>=0)show(b);});
 }
 var m=document.querySelector('main');
 if(m){var im=m.querySelector('img');if(im){im.style.setProperty('max-height','150px','important');im.style.setProperty('width','auto','important');im.style.setProperty('max-width','70%','important');im.style.setProperty('object-fit','contain','important');im.style.setProperty('display','block','important');im.style.setProperty('margin','6px auto','important');var par=im.parentElement;if(par&&par!==m){par.style.setProperty('max-height','190px','important');par.style.setProperty('overflow','hidden','important');par.style.setProperty('padding','8px','important');}}
  m.querySelectorAll('section,article,div').forEach(function(sec){var t=T(sec);if(t.length<700&&t.indexOf('مركز اليوم')>=0){sec.style.setProperty('padding','10px','important');sec.querySelectorAll('h1,h2,h3').forEach(function(h){h.style.setProperty('font-size','20px','important');h.style.setProperty('margin','4px 0','important');});sec.querySelectorAll('img').forEach(function(i2){i2.style.setProperty('max-height','80px','important');i2.style.setProperty('width','auto','important');});sec.querySelectorAll('button,a').forEach(function(b){b.style.setProperty('min-height','44px','important');b.style.setProperty('padding','6px 10px','important');b.style.setProperty('pointer-events','auto','important');});}});}
 document.querySelectorAll('body>div,body>section').forEach(function(el){var cs=getComputedStyle(el);var r=el.getBoundingClientRect();if(cs.position==='fixed'&&r.width>=innerWidth*0.9&&r.height>=innerHeight*0.85&&!el.querySelector('button,a,input')){el.style.setProperty('pointer-events','none','important');el.style.setProperty('display','none','important');}});
 document.querySelectorAll('nav,[role="group"]').forEach(function(n){var al=n.getAttribute('aria-label')||'';if(al.indexOf('التنقل')>=0||al.indexOf('سكة')>=0||al.indexOf('أقسام')>=0){n.style.setProperty('z-index','2147483000','important');n.style.setProperty('opacity','1','important');n.style.setProperty('filter','none','important');n.style.setProperty('pointer-events','auto','important');n.querySelectorAll('button,a').forEach(function(b){b.style.setProperty('pointer-events','auto','important');b.style.setProperty('opacity','1','important');b.style.setProperty('touch-action','manipulation','important');});}});
}
fix();document.addEventListener('DOMContentLoaded',fix);[300,1200,3000,6000,9000].forEach(function(ms){setTimeout(fix,ms);});document.addEventListener('click',function(){setTimeout(fix,120);setTimeout(fix,600);},true);})();

/* dw-touch-719: rail fully on-screen, bottom bar full width, both bright and tappable */
(function(){function fix(){if(!document.body)return;
 document.querySelectorAll('[role="group"]').forEach(function(g){if((g.getAttribute('aria-label')||'').indexOf('سكة')>=0){if(g.parentElement!==document.body)document.body.appendChild(g);g.style.setProperty('position','fixed','important');g.style.setProperty('left','6px','important');g.style.setProperty('right','auto','important');g.style.setProperty('top','34%','important');g.style.setProperty('transform','none','important');g.style.setProperty('margin','0','important');g.style.setProperty('width','60px','important');g.style.setProperty('max-width','60px','important');g.style.setProperty('z-index','2147483000','important');g.style.setProperty('opacity','1','important');g.style.setProperty('pointer-events','auto','important');g.querySelectorAll('button,a').forEach(function(b){b.style.setProperty('width','56px','important');b.style.setProperty('max-width','56px','important');b.style.setProperty('min-height','48px','important');b.style.setProperty('pointer-events','auto','important');b.style.setProperty('opacity','1','important');});}});
 document.querySelectorAll('nav').forEach(function(n){if((n.getAttribute('aria-label')||'').indexOf('التنقل')>=0){if(n.parentElement!==document.body)document.body.appendChild(n);n.style.setProperty('position','fixed','important');n.style.setProperty('left','0','important');n.style.setProperty('right','0','important');n.style.setProperty('bottom','0','important');n.style.setProperty('width','100%','important');n.style.setProperty('transform','none','important');n.style.setProperty('z-index','2147483000','important');n.style.setProperty('opacity','1','important');n.style.setProperty('pointer-events','auto','important');}});
}
fix();document.addEventListener('DOMContentLoaded',fix);[300,1200,3000,6000,9000].forEach(function(ms){setTimeout(fix,ms);});document.addEventListener('click',function(){setTimeout(fix,150);},true);})();

/* dw-touch-720: no install card, no huge lion, slogan horizontal */
(function(){function T(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim();}
function fix(){if(!document.body)return;
 document.querySelectorAll('section,article,div').forEach(function(el){var t=T(el);if(t.length<420&&(t.indexOf('ثبّت دم وذهب على هاتفك')>=0||t.indexOf('ثبت دم وذهب على هاتفك')>=0||t.indexOf('تثبيت التطبيق على هاتفك')>=0))el.style.setProperty('display','none','important');});
 var m=document.querySelector('main');if(m){var imgs=m.querySelectorAll('img');imgs.forEach(function(im,i){var alt=im.getAttribute('alt')||'';var r=im.getBoundingClientRect();if(i<2&&(alt.indexOf('أسد')>=0||r.height>320))im.style.setProperty('display','none','important');});}
 document.querySelectorAll('h1,h2,h3,p,div,span').forEach(function(el){var t=T(el);if(t.length<90&&t.indexOf('الطريق إلى النجمة الخامسة')>=0){el.style.setProperty('writing-mode','horizontal-tb','important');el.style.setProperty('white-space','normal','important');el.style.setProperty('word-break','normal','important');el.style.setProperty('overflow-wrap','normal','important');el.style.setProperty('width','auto','important');el.style.setProperty('max-width','92%','important');el.style.setProperty('min-width','220px','important');el.style.setProperty('font-size','16px','important');el.style.setProperty('line-height','1.5','important');el.style.setProperty('text-align','center','important');el.style.setProperty('display','block','important');el.style.setProperty('margin','6px auto','important');}});
}
fix();document.addEventListener('DOMContentLoaded',fix);[300,1200,3000,6000].forEach(function(ms){setTimeout(fix,ms);});})();

/* dw-touch-721: one bottom bar, logged invite hidden, dashboard restored, close inside drawer */
(function(){function T(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim();}
function logged(){try{for(var i=0;i<localStorage.length;i++){var v=localStorage.getItem(localStorage.key(i))||'';if(/access_token|refresh_token/.test(v))return true;}}catch(e){}var f=false;document.querySelectorAll('button,a,div,span,li').forEach(function(el){var t=T(el);if(t.length<34&&t.indexOf('خروج')>=0)f=true;});return f;}
function fix(){if(!document.body)return;
 document.querySelectorAll('nav').forEach(function(n){var al=n.getAttribute('aria-label')||'';var t=T(n);
  if(al.indexOf('التنقل')>=0){n.querySelectorAll('button,a').forEach(function(b){b.style.setProperty('white-space','nowrap','important');b.style.setProperty('word-break','keep-all','important');b.style.setProperty('font-size','12px','important');b.style.setProperty('flex','1 1 0','important');b.style.setProperty('min-width','0','important');});}
  else if(t.indexOf('الرئيسية')>=0&&t.indexOf('الأخبار')>=0&&t.indexOf('المباريات')>=0&&t.length<160){n.style.setProperty('display','none','important');}});
 document.querySelectorAll('dialog,[role="dialog"]').forEach(function(d){d.style.setProperty('position','fixed','important');d.querySelectorAll('button').forEach(function(b){if((b.getAttribute('aria-label')||'').indexOf('إغلاق القائمة')>=0){b.style.setProperty('position','absolute','important');b.style.setProperty('top','10px','important');b.style.setProperty('right','10px','important');b.style.setProperty('left','auto','important');b.style.setProperty('transform','none','important');b.style.setProperty('margin','0','important');b.style.setProperty('z-index','5','important');}});});
 if(logged()){
  var cands=[];document.querySelectorAll('section,article,div').forEach(function(el){var t=T(el);if(t.length<700&&t.indexOf('أول 100')>=0&&t.indexOf('خروج')<0&&t.indexOf('لوحة المكش')<0)cands.push(el);});
  cands.sort(function(a,b){return T(a).length-T(b).length;});cands.slice(0,3).forEach(function(el){el.style.setProperty('display','none','important');});
  document.querySelectorAll('button,a').forEach(function(b){var t=T(b);if(t.length<34&&t.indexOf('تسجيل')>=0&&t.indexOf('دخول')>=0)b.style.setProperty('display','none','important');});
  var dash=null,card=null;document.querySelectorAll('button,a').forEach(function(b){var t=T(b);if(t.indexOf('لوحة المكش')>=0)dash=b;if(t==='بطاقتي'||t.indexOf('بطاقتي')>=0&&t.length<20)card=b;});
  if(dash){var n=dash;while(n&&n!==document.body){if(n.style&&n.style.display==='none')n.style.setProperty('display','block','important');n=n.parentElement;}dash.style.setProperty('display','block','important');dash.style.setProperty('visibility','visible','important');dash.style.setProperty('opacity','1','important');dash.style.setProperty('pointer-events','auto','important');}
  else if(card&&card.parentElement&&!document.getElementById('dw-dash-721')){var a=document.createElement('a');a.id='dw-dash-721';a.href='member.html?v=721';a.textContent='لوحة المكشّخ';a.style.cssText='display:block;margin:8px 0;padding:12px;text-align:center;border-radius:12px;background:#f5c542;color:#160404;font-weight:700;text-decoration:none;pointer-events:auto;';card.parentElement.insertBefore(a,card.nextSibling);}
 }
}
fix();document.addEventListener('DOMContentLoaded',fix);[300,1200,3000,6000,9000].forEach(function(ms){setTimeout(fix,ms);});document.addEventListener('click',function(){setTimeout(fix,150);setTimeout(fix,700);},true);})();
