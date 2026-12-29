(function () {
  var LINKS = [
    ['🏠 الرئيسية', './'],
    ['👥 مجتمع المكشخين', 'community.html'],
    ['🔴 المباراة المباشرة', 'live.html'],
    ['🪪 بطاقتي', 'member.html'],
    ['🌍 عالم دم وذهب', 'universe.html']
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
    });
    var nav = document.getElementById('dwTopNav');
    if (!nav) {
      nav = document.createElement('nav');
      nav.id = 'dwTopNav';
      nav.dir = 'rtl';
      nav.setAttribute('aria-label', 'أقسام دم وذهب');
      nav.style.cssText = 'position:relative;z-index:9990;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch;box-sizing:border-box;width:100%;margin:0;padding:10px;background:linear-gradient(135deg,#7a0000,#c40000 55%,#7a0000);border-bottom:3px solid #f5c400;font-family:inherit';
      LINKS.forEach(function (x) {
        var a = document.createElement('a');
        a.href = x[1];
        a.textContent = x[0];
        a.style.cssText = 'flex:1 1 118px;max-width:260px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;min-height:48px;padding:10px 8px;border:2px solid #f5c400;border-radius:14px;background:#160000;color:#ffe27a;font-size:16px;font-weight:800;line-height:1.35;text-decoration:none';
        nav.appendChild(a);
      });
    }
    if (document.body.firstChild !== nav) document.body.insertBefore(nav, document.body.firstChild);
    document.querySelectorAll('a').forEach(function (a) {
      if (nav.contains(a)) return;
      var t = (a.textContent || '').replace(/\s+/g, ' ').trim();
      if (/^(👥\s*)?مجتمع المكشخين$/.test(t) || /^(🔴\s*)?المباراة المباشرة$/.test(t) || /بطاقة العضو/.test(t)) {
        var p = a.parentElement;
        if (p && p !== document.body && p.querySelectorAll('a').length <= 4 && (p.textContent || '').length < 120) p.style.display = 'none';
        else a.style.display = 'none';
      }
    });
  }
  build();
  document.addEventListener('DOMContentLoaded', build);
  [300, 1000, 2500, 5000].forEach(function (ms) { setTimeout(build, ms); });
})();
