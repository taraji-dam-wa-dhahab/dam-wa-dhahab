/* Dam wa Dhahab 626 — comfort, accessibility and speed for app + site. */
(function(){
'use strict';
if(window.__dw626)return;window.__dw626=1;
var css=[
'html{scroll-behavior:smooth;-webkit-tap-highlight-color:rgba(255,196,0,.25)}',
'body{text-rendering:optimizeLegibility;overflow-wrap:break-word}',
'h1,h2,h3{text-wrap:balance}',
'::selection{background:#c8102e;color:#fff}',
':focus-visible{outline:3px solid #ffc400!important;outline-offset:3px;border-radius:8px}',
'#dw626-progress{position:fixed;inset:0 auto auto 0;height:4px;width:0;background:linear-gradient(90deg,#c8102e,#ffc400);z-index:2147483000;pointer-events:none;transition:width .12s linear}',
'#dw626-dock{position:fixed;inset-inline-end:14px;bottom:96px;z-index:2147482999;display:flex;flex-direction:column;gap:8px;align-items:flex-end;font-family:inherit}',
'#dw626-dock button{min-width:48px;min-height:48px;padding:10px 13px;border:2px solid #ffc400;border-radius:999px;background:rgba(8,8,8,.94);color:#ffd84d;font-weight:800;font-size:16px;box-shadow:0 8px 24px rgba(0,0,0,.45);cursor:pointer}',
'#dw626-dock button:active{transform:scale(.96)}',
'#dw626-top{display:none}',
'#dw626-sizes{display:none;gap:6px;background:rgba(8,8,8,.94);border:2px solid #ffc400;border-radius:999px;padding:5px}',
'#dw626-sizes.open{display:flex}',
'#dw626-sizes button{min-width:44px;min-height:44px;padding:6px 10px;border:0;box-shadow:none}',
'#dw626-toast{position:fixed;inset-inline:16px;bottom:96px;margin:auto;max-width:520px;z-index:2147483001;background:#111;color:#ffd84d;border:2px solid #ffc400;border-radius:16px;padding:13px 16px;text-align:center;font-weight:800;box-shadow:0 12px 32px rgba(0,0,0,.5);opacity:0;pointer-events:none;transform:translateY(12px);transition:.25s}',
'#dw626-toast.show{opacity:1;transform:none}',
'img{max-width:100%}',
'@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}',
'@media (max-width:640px){#dw626-dock{bottom:88px;inset-inline-end:10px}#dw626-toast{bottom:150px}}'
].join('\n');
var style=document.createElement('style');style.id='dw626-style';style.textContent=css;document.head.appendChild(style);
function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
ready(function(){
var progress=document.createElement('div');progress.id='dw626-progress';progress.setAttribute('aria-hidden','true');document.body.appendChild(progress);
var dock=document.createElement('div');dock.id='dw626-dock';
dock.innerHTML='<div id="dw626-sizes" role="group" aria-label="حجم الخط"><button type="button" data-dw-size="-1" aria-label="تصغير الخط">A−</button><button type="button" data-dw-size="0" aria-label="حجم الخط العادي">A</button><button type="button" data-dw-size="1" aria-label="تكبير الخط">A+</button></div><button type="button" id="dw626-aa" aria-expanded="false" aria-label="إعدادات حجم الخط">Aa</button><button type="button" id="dw626-top" aria-label="العودة إلى الأعلى">↑ الأعلى</button>';
document.body.appendChild(dock);
var toast=document.createElement('div');toast.id='dw626-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');document.body.appendChild(toast);
var toastTimer=0;
function say(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(function(){toast.classList.remove('show');},3200);}
var scale=100;try{scale=parseInt(localStorage.getItem('dw626-font')||'100',10)||100;}catch(e){}
function applyScale(){scale=Math.max(90,Math.min(130,scale));document.documentElement.style.fontSize=scale+'%';try{localStorage.setItem('dw626-font',String(scale));}catch(e){}}
applyScale();
var aa=dock.querySelector('#dw626-aa'),sizes=dock.querySelector('#dw626-sizes'),top=dock.querySelector('#dw626-top');
aa.addEventListener('click',function(){var open=sizes.classList.toggle('open');aa.setAttribute('aria-expanded',String(open));});
sizes.addEventListener('click',function(ev){var b=ev.target.closest('[data-dw-size]');if(!b)return;var d=parseInt(b.getAttribute('data-dw-size'),10);scale=d===0?100:scale+d*10;applyScale();say('حجم الخط: '+scale+'٪ ★');});
top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
var ticking=false;
function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;progress.style.width=(max>0?Math.min(100,h.scrollTop/max*100):0)+'%';top.style.display=h.scrollTop>600?'block':'none';});}
window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll,{passive:true});onScroll();
function polish(root){
(root||document).querySelectorAll('img').forEach(function(img,i){if(!img.hasAttribute('decoding'))img.decoding='async';var r=img.getBoundingClientRect();if(r.top>window.innerHeight*1.2&&!img.hasAttribute('loading'))img.loading='lazy';if(!img.alt&&img.title)img.alt=img.title;});
(root||document).querySelectorAll('a[target="_blank"]').forEach(function(a){var rel=(a.getAttribute('rel')||'').split(/\s+/);['noopener','noreferrer'].forEach(function(x){if(rel.indexOf(x)<0)rel.push(x);});a.setAttribute('rel',rel.join(' ').trim());});
}
polish(document);
var mo=new MutationObserver(function(list){list.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)polish(n);});});});
mo.observe(document.body,{childList:true,subtree:true});
window.addEventListener('offline',function(){say('أنت خارج الاتصال — دم وذهب يبقى معك، والمحتوى المحفوظ يظهر ★');});
window.addEventListener('online',function(){say('رجع الاتصال ★ حدّث الأخبار لآخر جديد الترجي');});
document.addEventListener('keydown',function(ev){if(ev.altKey&&ev.key==='ArrowUp'){ev.preventDefault();window.scrollTo({top:0,behavior:'smooth'});}});
});
})();
