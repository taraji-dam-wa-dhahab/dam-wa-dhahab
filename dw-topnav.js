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
    if (nav && nav.getAttribute('data-v') !== '664') { nav.remove(); nav = null; }
    if (!nav) {
      nav = document.createElement('div');
      nav.id = 'dwTopNav';
      nav.setAttribute('data-v', '664');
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
