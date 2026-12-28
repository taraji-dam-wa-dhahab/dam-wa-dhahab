/* Dam wa Dhahab 630 — no card is cut, especially on phones. */
(function(){
'use strict';
if(window.__dw630)return;window.__dw630=1;
var vp=document.querySelector('meta[name="viewport"]');
if(!vp){vp=document.createElement('meta');vp.name='viewport';document.head.appendChild(vp);}
vp.setAttribute('content','width=device-width, initial-scale=1, viewport-fit=cover');
var css=[
'html,body{width:100%!important;max-width:100vw!important;overflow-x:clip!important;margin-inline:0!important}',
'*,*::before,*::after{box-sizing:border-box!important;min-width:0!important}',
'main{width:100%!important;max-width:1180px!important;margin-inline:auto!important;padding-inline:10px!important;overflow-x:clip!important}',
'main section,main article,main>div,main>region{width:auto!important;max-width:calc(100vw - 20px)!important;margin-inline:auto!important;overflow:hidden!important;overflow-wrap:anywhere!important;word-break:break-word!important;transform:none!important;left:auto!important;right:auto!important}',
'main section *,main article *{max-width:100%!important;overflow-wrap:anywhere!important;word-break:break-word!important}',
'main img,main video,main iframe,main canvas{width:100%!important;max-width:100%!important;height:auto!important;object-fit:cover!important;display:block!important;margin-inline:auto!important}',
'h1{font-size:clamp(28px,8vw,52px)!important}h2{font-size:clamp(22px,6.2vw,36px)!important}h3{font-size:clamp(19px,5.4vw,28px)!important}',
'h1,h2,h3,p,li,span,a,button{white-space:normal!important;text-overflow:clip!important}',
'table,pre{max-width:100%!important;overflow-x:auto!important;display:block!important}',
'[style*="width:"]{max-width:calc(100vw - 20px)!important}',
'.dw630-shrink{width:auto!important;max-width:calc(100vw - 16px)!important;margin-inline:auto!important;left:auto!important;right:auto!important;transform:none!important;overflow:hidden!important}',
'@media (max-width:760px){',
' main{padding-inline:8px!important}',
' main section,main article{max-width:calc(100vw - 16px)!important;padding-inline:14px!important;border-radius:18px!important}',
' nav[aria-label="التنقل الرئيسي"]{left:6px!important;right:6px!important;width:calc(100vw - 12px)!important;max-width:calc(100vw - 12px)!important;margin-inline:auto!important}',
' nav[aria-label="التنقل الرئيسي"] button{flex:1 1 0!important;min-width:0!important;padding:6px 2px!important;font-size:11px!important;line-height:1.35!important}',
' #dw626-dock{inset-inline-end:8px!important;bottom:108px!important}',
' #dw626-top{max-width:calc(100vw - 24px)!important}',
'}'
].join('\n');
var st=document.createElement('style');st.id='dw630-style';st.textContent=css;document.head.appendChild(st);
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
function shrink(){
 var w=window.innerWidth;
 document.querySelectorAll('main section,main article,main div').forEach(function(el){
  if(el.closest('nav')||el.id==='dw626-dock')return;
  var r=el.getBoundingClientRect();
  if(r.width>w+2||r.left<-2||r.right>w+2)el.classList.add('dw630-shrink');
 });
}
shrink();
window.addEventListener('resize',shrink,{passive:true});
window.addEventListener('orientationchange',function(){setTimeout(shrink,250);});
var mo=new MutationObserver(function(){shrink();});
mo.observe(document.body,{childList:true,subtree:true});
setTimeout(function(){mo.disconnect();shrink();},12000);
});
})();
