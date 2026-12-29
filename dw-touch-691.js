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
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[aria-label="حسابي"]');if(!b)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();location.href='member.html?v=694';},true);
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
