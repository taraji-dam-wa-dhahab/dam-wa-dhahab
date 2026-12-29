(function () {
  var LINKS = [
    ['الرئيسية', './', 'الرئيسية'],
    ['المجتمع', 'community.html', 'مجتمع المكشخين'],
    ['المباشر', 'live.html', 'المباراة المباشرة'],
    ['بطاقتي', 'member.html', 'بطاقتي'],
    ['العالم', 'universe.html', 'عالم دم وذهب']
  ];
  function build() {
    if (!document.body) return;
    var old = document.getElementById('dwPlatformLinks');
    if (old) old.remove();
    document.querySelectorAll('a').forEach(function (a) {
      var t = (a.textContent || '').trim();
      var h = a.getAttribute('href') || '';
      if (h.indexOf('dw-admin') > -1 || t.indexOf('لوحة إعداد') > -1 || t.indexOf('لوحة الإدارة') > -1) { a.remove(); return; }
      if (/رجوع|العودة/.test(t) && /(community|live|member|universe)/.test(location.pathname)) a.setAttribute('href', './');
      if (location.hostname.indexOf('neocities') > -1 && /site\.html/.test(h)) a.setAttribute('href', './');
    });
    document.querySelectorAll('body *').forEach(function (el) {
      if (el.id === 'dwTopNav' || (el.closest && el.closest('#dwTopNav'))) return;
      var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length <= 40 && t.indexOf('4.2') > -1 && t.indexOf('جديد') > -1) {
        var p = getComputedStyle(el).position;
        if (p === 'fixed' || p === 'absolute' || p === 'sticky') el.style.setProperty('display', 'none', 'important');
      }
    });
    var nav = document.getElementById('dwTopNav');
    if (nav && nav.getAttribute('data-v') !== '657') { nav.remove(); nav = null; }
    if (!nav) {
      nav = document.createElement('div');
      nav.id = 'dwTopNav';
      nav.setAttribute('data-v', '657');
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
  [300, 1000, 2500, 5000, 9000].forEach(function (ms) { setTimeout(build, ms); });
})();
