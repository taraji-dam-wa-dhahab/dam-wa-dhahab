/* Dam wa Dhahab 627 — fix overlapping text and cut cards (Taraji video). */
(function(){
'use strict';
if(window.__dw627)return;window.__dw627=1;
var css=[
'*,*::before,*::after{box-sizing:border-box!important}',
'html,body{max-width:100%!important;overflow-x:clip!important}',
'body{padding-bottom:118px!important}',
'main,section,article,header,footer,div{max-width:100%}',
'main{overflow-x:clip}',
'img,video,iframe,canvas,svg{max-width:100%!important;height:auto}',
'h1,h2,h3,h4{line-height:1.5!important;padding-block:.12em!important;overflow-wrap:break-word!important;white-space:normal!important;height:auto!important;min-height:0!important;max-height:none!important}',
'p,li,span,a,button,label,td,th{line-height:1.75!important;overflow-wrap:break-word!important}',
'button,a{white-space:normal!important;height:auto!important;max-height:none!important}',
'section,article{overflow-wrap:break-word}',
'table{display:block;max-width:100%;overflow-x:auto}',
'.dw627-card{width:min(1100px,calc(100% - 24px))!important;max-width:calc(100% - 24px)!important;margin:14px auto!important;padding:22px 18px!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;position:relative!important;inset:auto!important;transform:none!important;text-align:center!important}',
'.dw627-card *{max-width:100%!important;position:relative!important;inset:auto!important;transform:none!important;float:none!important;height:auto!important;min-height:0!important;max-height:none!important;white-space:normal!important;overflow:visible!important}',
'.dw627-card h2{font-size:clamp(24px,6vw,40px)!important;margin:6px 0 10px!important}',
'.dw627-card h3{font-size:clamp(20px,5vw,30px)!important;margin:16px 0 8px!important}',
'.dw627-card p,.dw627-card div{font-size:clamp(16px,4.4vw,21px)!important;margin:6px auto!important}',
'#dw626-dock{inset-inline-end:12px!important;bottom:104px!important;max-width:calc(100vw - 24px)!important}',
'#dw626-top{white-space:nowrap!important}',
'@media (max-width:760px){',
' body{padding-bottom:132px!important}',
' h1{font-size:clamp(26px,8vw,38px)!important}',
' h2{font-size:clamp(22px,6.5vw,32px)!important}',
' h3{font-size:clamp(19px,5.5vw,26px)!important}',
' section,article{width:calc(100% - 16px)!important;max-width:calc(100% - 16px)!important;margin-inline:auto!important;padding-inline:14px!important}',
' #dw626-dock{bottom:112px!important;inset-inline-end:8px!important}',
' #dw626-dock button{min-width:44px!important;min-height:44px!important;padding:8px 10px!important;font-size:15px!important}',
'}'
].join('\n');
var st=document.createElement('style');st.id='dw627-style';st.textContent=css;document.head.appendChild(st);
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
function mark(){
 document.querySelectorAll('h1,h2,h3').forEach(function(h){
  var t=(h.textContent||'').trim();
  if(t.indexOf('بطاقة البنزرتي')>-1||t.indexOf('بطاقة ملخص قبل الصافرة')>-1||t.indexOf('مركز البث والصوت')>-1){
   var el=h;for(var i=0;i<4&&el.parentElement;i++){el=el.parentElement;if(el.tagName==='SECTION'||el.tagName==='ARTICLE'||el.tagName==='DIV'){el.classList.add('dw627-card');break;}}
  }
 });
 document.querySelectorAll('button').forEach(function(b){
  if(b.id==='dw626-top'||b.id==='dw626-aa')return;
  var label=(b.getAttribute('aria-label')||'')+' '+(b.textContent||'');
  if(label.indexOf('الرجوع إلى الأعلى')>-1){b.style.setProperty('display','none','important');}
 });
}
mark();
var mo=new MutationObserver(function(){mark();});
mo.observe(document.body,{childList:true,subtree:true});
setTimeout(function(){mo.disconnect();mark();},8000);
});
})();
