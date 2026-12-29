(function () {
  var LINKS = [
    ['الرئيسية', './', 'الرئيسية'],
    ['المجتمع', 'community.html', 'مجتمع المكشخين'],
    ['المباشر', 'live.html', 'المباراة المباشرة'],
    ['بطاقتي', 'member.html', 'بطاقتي'],
    ['العالم', 'universe.html', 'عالم دم وذهب']
  ];
  var INTERNAL = /خطة دم وذهب|خطة موقع|خطة الموقع|خطة المنصة|نظام المحتوى الموحد|نظام إدارة المحتوى|لوحة قيادة|غرفة قيادة|حزمة دم وذهب|كل الملفات مستعملة|منصة دم وذهب الموحدة|تقدم الدمج|تقدم المنصة|تقدم المجتمع|تقدم الأعضاء/;
  function cleanInternal() {
    if (document.title) document.title = document.title.replace(/\s*4\.[0-9]+/g, '');
    document.querySelectorAll('h1,h2,h3,h4').forEach(function (h) {
      var t = (h.textContent || '').replace(/\s+/g, ' ').trim();
      if (INTERNAL.test(t)) {
        var box = h.closest('section,article') || h.parentElement;
        if (box && box !== document.body) box.style.setProperty('display', 'none', 'important');
        return;
      }
      if (/4\.[0-9]+/.test(t)) {
        h.childNodes.forEach(function (n) {
          if (n.nodeType === 3) n.textContent = n.textContent.replace(/\s*4\.[0-9]+/g, '');
        });
      }
    });
    document.querySelectorAll('body *').forEach(function (el) {
      if (!el.children.length) {
        var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (/^(تقدم|تقدم الدمج|تقدم المنصة|تقدم المجتمع|تقدم الأعضاء)[^%]{0,30}%/.test(t) || (t.length <= 40 && t.indexOf('4.2') > -1 && t.indexOf('جديد') > -1)) {
          el.style.setProperty('display', 'none', 'important');
        }
      }
    });
    document.querySelectorAll('body *').forEach(function (el) { if (!el.children.length && el.textContent) { var t2 = el.textContent.replace(/تقدم[^٪%]*[٪%]/g, '').replace(/\s*4\.[0-9]+/g, ''); if (t2 !== el.textContent) el.textContent = t2; } });
    document.querySelectorAll('body *').forEach(function (el) {
      var t = el.textContent || '';
      if (t.indexOf('إذاعة') > -1 && t.indexOf('أكاديمية') > -1 && t.length < 120) {
        var p = getComputedStyle(el).position;
        if (p === 'fixed') {
          el.style.setProperty('transform', 'translateY(-28px)', 'important');
          el.style.setProperty('z-index', '9980', 'important');el.style.setProperty('pointer-events', 'none', 'important');el.querySelectorAll('a,button').forEach(function(x){x.style.setProperty('pointer-events','auto','important');});
        }
      }
    });
    var tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var tn;while(tn=tw.nextNode()){var tv=tn.textContent.replace(/تقدم[^٪%]*[٪%]/g,'').replace(/\s*4\.[0-9]+/g,'');if(tv!==tn.textContent)tn.textContent=tv;}
    document.querySelectorAll('button,a').forEach(function(b){var bt=(b.textContent||'').replace(/\s+/g,'').trim();var bl=(b.getAttribute('aria-label')||'')+(b.title||'');if(bt==='Aa'||bt==='A+'||bt==='A-'||bl.indexOf('حجم الخط')>-1){b.style.setProperty('display','none','important');}if(bt.indexOf('⚙')>-1||bl.indexOf('الإعدادات')>-1){b.style.setProperty('position','fixed','important');b.style.setProperty('top','auto','important');b.style.setProperty('bottom','92px','important');b.style.setProperty('left','8px','important');b.style.setProperty('right','auto','important');b.style.setProperty('width','34px','important');b.style.setProperty('height','34px','important');b.style.setProperty('font-size','16px','important');b.style.setProperty('z-index','9985','important');}});var seenInstall=0;document.querySelectorAll('h1,h2,h3,h4').forEach(function(h){var ht=(h.textContent||'');if(ht.indexOf('ثبّت دم وذهب على هاتفك')>-1||ht.indexOf('ثبت دم وذهب على هاتفك')>-1){seenInstall++;if(seenInstall>1){var box=h.closest('section,article')||h.parentElement;if(box&&box!==document.body)box.style.setProperty('display','none','important');}}});
    var main = document.querySelector('main');
    if (main && window.innerWidth < 900) {
      main.style.setProperty('padding-left', '74px', 'important');
      main.style.setProperty('box-sizing', 'border-box', 'important');
    }
  }
  function build() {
    if (!document.body) return;
    cleanInternal();
    var old = document.getElementById('dwPlatformLinks');
    if (old) old.remove();
    document.querySelectorAll('a').forEach(function (a) {
      var t = (a.textContent || '').trim();
      var h = a.getAttribute('href') || '';
      if (h.indexOf('dw-admin') > -1 || t.indexOf('لوحة إعداد') > -1 || t.indexOf('لوحة الإدارة') > -1) { a.remove(); return; }
      if (/رجوع|العودة/.test(t) && /(community|live|member|universe)/.test(location.pathname)) a.setAttribute('href', './');
      if (location.hostname.indexOf('neocities') > -1 && /site\.html/.test(h)) a.setAttribute('href', './');
    });
    var nav = document.getElementById('dwTopNav');
    if (nav && nav.getAttribute('data-v') !== '675') { nav.remove(); nav = null; }
    if (!nav) {
      nav = document.createElement('div');
      nav.id = 'dwTopNav';
      nav.setAttribute('data-v', '675');
      nav.dir = 'rtl';
      nav.setAttribute('role', 'navigation');
      nav.setAttribute('aria-label', 'أقسام دم وذهب');
      nav.style.cssText = 'position:relative!important;top:auto!important;bottom:auto!important;left:auto!important;right:auto!important;transform:none!important;z-index:9990!important;display:flex!important;flex-wrap:nowrap!important;overflow:hidden!important;gap:4px;justify-content:space-between;align-items:center;box-sizing:border-box;width:100%!important;max-width:none!important;height:auto!important;min-height:0!important;margin:0!important;padding:6px 6px 6px 46px!important;background:linear-gradient(135deg,#7a0000,#c40000 55%,#7a0000);border-bottom:2px solid #f5c400;font-family:inherit';
      LINKS.forEach(function (x) {
        var a = document.createElement('a');
        a.href = x[1];
        a.textContent = x[0];
        a.setAttribute('aria-label', x[2]);
        a.title = x[2];
        a.style.cssText = 'flex:1 1 0!important;min-width:0!important;box-sizing:border-box;display:inline-flex!important;align-items:center;justify-content:center;text-align:center;white-space:nowrap;overflow:hidden;min-height:36px!important;height:36px;padding:6px 2px!important;border:1.5px solid #f5c400;border-radius:999px;background:#160000;color:#ffe27a!important;font-size:13px!important;font-weight:800;line-height:1.2;text-decoration:none!important';
        nav.appendChild(a);
      });
    }
    if (document.body.firstChild !== nav) document.body.insertBefore(nav, document.body.firstChild);
    document.querySelectorAll('a').forEach(function (a) {
      if (nav.contains(a)) return;
      var t = (a.textContent || '').replace(/\s+/g, ' ').trim();
      var p = a.parentElement;
      if (/مجتمع المكشخين$/.test(t) || /المباراة المباشرة$/.test(t) || /بطاقة العضو/.test(t) || (p && p.tagName === 'NAV' && /عالم دم وذهب/.test(t) && p.querySelectorAll('a').length <= 2)) {
        if (p && p !== document.body && p.querySelectorAll('a').length <= 4 && (p.textContent || '').length < 120) p.style.display = 'none';
        else a.style.display = 'none';
      }
    });
  }
  build();
  document.addEventListener('DOMContentLoaded', build);
  [300, 1000, 2500, 5000, 9000, 15000, 25000].forEach(function (ms) { setTimeout(build, ms); });
  if (!window.__dwProgressObs && window.MutationObserver && document.body) { window.__dwProgressObs = 1; var dwT = null; var dwObs = new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var m = ms[i]; var txt = (m.type === 'characterData' ? m.target.nodeValue : ((m.addedNodes && m.addedNodes[0] && m.addedNodes[0].textContent) || '')) || ''; if (txt.indexOf('تقدم') > -1) { clearTimeout(dwT); dwT = setTimeout(function () { dwObs.disconnect(); cleanInternal(); dwObs.observe(document.body, {childList:true, subtree:true, characterData:true}); }, 250); break; } } }); dwObs.observe(document.body, {childList:true, subtree:true, characterData:true}); }
  
})();
;(function(){if(window.__dwGallery)return;window.__dwGallery=1;function dwMarkGallery(){document.querySelectorAll('h1,h2,h3').forEach(function(h){if(!/معرض/.test(h.textContent||''))return;var n=h.nextElementSibling;var hops=0;while(n&&hops<40&&!/^H[12]$/.test(n.tagName)){if(n.querySelectorAll)n.querySelectorAll('img').forEach(function(i){i.setAttribute('data-dw-gallery','1');});if(n.tagName==='IMG')n.setAttribute('data-dw-gallery','1');n=n.nextElementSibling;hops++;}});}[300,1000,2500,5000,9000,15000].forEach(function(ms){setTimeout(dwMarkGallery,ms);});
function closeLb(fromPop){var o=document.getElementById('dwLightbox');if(o)o.remove();document.documentElement.style.overflow='';if(!fromPop&&history.state&&history.state.dwLb)history.back();}
window.addEventListener('popstate',function(){closeLb(true);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb(false);});
document.addEventListener('click',function(e){
var t=e.target;if(!t||!t.closest)return;
if(t.closest('#dwLightbox'))return;
var img=t.closest('img');var src='';var alt='';
if(img){src=img.currentSrc||img.src;alt=img.alt||'';}
var holder=img||t;
var gal=holder.closest('[data-dw-gallery],#gallery,[id*="gallery" i],[class*="gallery" i],[id*="photos" i],[class*="photos" i]');
if(!gal){var sec=holder.closest('section,article');var h=sec?sec.querySelector('h1,h2,h3'):null;if(h&&/معرض/.test(h.textContent||''))gal=sec;}
if(!gal)return;
if(!src){var bgEl=t.closest('[style*="background"]');var m=bgEl?(bgEl.getAttribute('style')||'').match(/url\(['"]?([^'")]+)/):null;if(m)src=m[1];}
if(!src)return;
e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
closeLb(true);
var o=document.createElement('div');o.id='dwLightbox';o.dir='rtl';
o.style.cssText='position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;box-sizing:border-box';
var btn=document.createElement('button');btn.type='button';btn.textContent='✕ إغلاق';btn.setAttribute('aria-label','إغلاق الصورة');
btn.style.cssText='position:absolute;top:14px;inset-inline-end:14px;z-index:2;background:#c40000;color:#ffe27a;border:2px solid #f5c400;border-radius:999px;padding:10px 18px;font-size:17px;font-weight:800;cursor:pointer;touch-action:manipulation';
btn.addEventListener('click',function(ev){ev.stopPropagation();closeLb(false);});
var msg=document.createElement('div');msg.textContent='جاري تحميل الصورة…';msg.style.cssText='color:#ffe27a;font-size:17px;font-weight:700;text-align:center';
var big=document.createElement('img');big.alt=alt||'صورة من معرض دم وذهب';
big.style.cssText='max-width:100%;max-height:82vh;object-fit:contain;border:2px solid #f5c400;border-radius:12px;background:#111';
big.onload=function(){msg.remove();};
big.onerror=function(){big.remove();msg.textContent='تعذّر تحميل الصورة. اضغط إغلاق للرجوع إلى المعرض.';};
big.src=src;
o.appendChild(btn);o.appendChild(msg);o.appendChild(big);
o.addEventListener('click',function(ev){if(ev.target===o)closeLb(false);});
document.body.appendChild(o);
document.documentElement.style.overflow='hidden';
try{history.pushState({dwLb:1},'');}catch(_){}
},true);
})();
;(function(){if(window.__dwGapFix)return;window.__dwGapFix=1;
var st=document.createElement('style');st.id='dwGapFix';st.textContent='main section,main article{min-height:0!important}main section:empty,main article:empty{display:none!important}';(document.head||document.documentElement).appendChild(st);
function collapse(){document.querySelectorAll('main img').forEach(function(im){if(im.complete&&im.naturalWidth===0){im.setAttribute('data-dw-broken','1');im.style.display='none';}});
document.querySelectorAll('a').forEach(function(a){if(/الأرشيف المعزول/.test(a.textContent||'')){a.style.display='none';var p=a.parentElement;if(p&&((p.textContent||'').replace(/الأرشيف المعزول عن الرئيسية|الأرشيف المعزول|🗄️|\s/g,'').length<3))p.style.display='none';}});
document.querySelectorAll('main section,main article,main>div').forEach(function(el){
if(el.closest('#dwTopNav,#dwLightbox'))return;
var txt=(el.innerText||'').replace(/\s+/g,'').replace(/[★☆•·-]/g,'');
var media=null;el.querySelectorAll('img,video,canvas,iframe,input,textarea,select,button').forEach(function(m){var r=m.getBoundingClientRect();var cs=getComputedStyle(m);if(r.height>10&&r.width>10&&cs.display!=='none'&&cs.visibility!=='hidden'&&(m.tagName!=='IMG'||m.naturalWidth>0))media=m;});
var h=el.getBoundingClientRect?el.getBoundingClientRect().height:0;
if(txt.length<3&&!media){el.setAttribute('data-dw-gap','1');el.style.display='none';return;}
if(h>500&&txt.length<40&&!media){el.setAttribute('data-dw-gap','1');el.style.display='none';return;}
if(el.getAttribute('data-dw-gap')&&txt.length>=3){el.removeAttribute('data-dw-gap');el.style.display='';}
});
}
[400,1200,3000,6000,12000,20000,30000,45000].forEach(function(ms){setTimeout(collapse,ms);});if(window.MutationObserver&&document.body&&!window.__dwGapObs){window.__dwGapObs=1;var gt=null;var go=new MutationObserver(function(){if(gt)return;gt=setTimeout(function(){gt=null;go.disconnect();collapse();go.observe(document.body,{childList:true,subtree:true});},800);});go.observe(document.body,{childList:true,subtree:true});}
})();
