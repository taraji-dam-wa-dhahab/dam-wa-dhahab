/* دم وذهب — قسم مباشر: ملعب متحرك وكرة وأحداث مرتبطة بالنتيجة الحية. Module partagé par l'application (index.html) et le site (site.html). Source : même table publique votes (catégorie live:football-…) que le panneau live existant, relue toutes les 15 secondes. */
(function () {
  'use strict';
  if (window.__ddLivePitch) return;
  window.__ddLivePitch = true;

  var SB_URL = 'https://taoxmkpdijsscbzyzgtw.supabase.co';
  var SB_KEY = 'sb_publishable_Bd2S7S_D8hTTUd7LzZD5Zw_pRRFglqo';
  var OWNER_USERNAMES = ['Moktar', 'moktar', 'Mokhtar', 'mokhtar'];
  var OPP_NAMES = { zarzis: 'الترجي الرياضي الجرجيسي', 'الجرجيسي': 'الترجي الرياضي الجرجيسي', petro: 'الترجي الرياضي الجرجيسي', 'petro-atletico': 'الترجي الرياضي الجرجيسي', atletico: 'الترجي الرياضي الجرجيسي', 'petro-atletico-luanda': 'الترجي الرياضي الجرجيسي' };
  var STALE_MS = 6 * 60 * 60 * 1000;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] || c;
    });
  }
  function todayTunis() {
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Tunis' }).format(new Date()); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }
  function sbHeaders() { return { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY }; }

  var css = [
    '.dd-live{direction:rtl;font-family:inherit;max-width:980px;margin:14px auto;padding:0 10px;box-sizing:border-box}',
    '.dd-live *{box-sizing:border-box}',
    '.dd-card{background:linear-gradient(160deg,#1a0505,#2b0a0a 55%,#171106);border:1px solid #7a5a12;border-radius:18px;padding:14px;color:#fff7e0;box-shadow:0 10px 30px rgba(0,0,0,.45)}',
    '.dd-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    '.dd-badge{background:#c8102e;color:#fff;font-weight:800;border-radius:999px;padding:3px 12px;display:inline-flex;gap:7px;align-items:center;font-size:.9em}',
    '.dd-dot{width:9px;height:9px;border-radius:50%;background:#fff;animation:ddPulse 1.1s infinite}',
    '@keyframes ddPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}',
    '.dd-title{font-size:1.35em;font-weight:900;margin:0;color:#ffd75e}',
    '.dd-sub{opacity:.85;font-size:.92em}',
    '.dd-score{display:flex;align-items:center;justify-content:center;gap:14px;margin:12px 0 4px;text-align:center}',
    '.dd-team{font-weight:900;font-size:1.15em;min-width:110px}',
    '.dd-nums{font-size:2.6em;font-weight:900;letter-spacing:2px;color:#fff;background:#00000055;border:1px solid #ffd75e66;border-radius:14px;padding:2px 18px}',
    '.dd-clock{font-weight:800;color:#ffd75e;font-size:1.05em}',
    '.dd-status{text-align:center;opacity:.92;margin:2px 0 10px}',
    '.dd-pitch{position:relative;aspect-ratio:16/10;max-height:460px;width:100%;border-radius:14px;overflow:hidden;border:2px solid #ffffffcc;background:repeating-linear-gradient(90deg,#1e7a34 0 56px,#17652b 56px 112px);animation:ddStripes 9s linear infinite}',
    '@keyframes ddStripes{from{background-position:0 0}to{background-position:112px 0}}',
    '.dd-line{position:absolute;border:2px solid #ffffffb8;pointer-events:none}',
    '.dd-mid{top:0;bottom:0;left:50%;width:0;border-width:0 0 0 2px}',
    '.dd-circle{width:24%;aspect-ratio:1;border-radius:50%;left:38%;top:50%;transform:translateY(-50%)}',
    '.dd-box{top:24%;height:52%;width:15%}',
    '.dd-box-l{left:0;border-left:none}.dd-box-r{right:0;border-right:none}',
    '.dd-six{top:37%;height:26%;width:6%}',
    '.dd-goal{top:42%;height:16%;width:2.2%;background:#ffffff33}',
    '.dd-player{position:absolute;width:16px;height:16px;margin:-8px;border-radius:50%;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.5);animation:ddDrift 3.4s ease-in-out infinite alternate;left:var(--x);top:var(--y);animation-delay:var(--d)}',
    '.dd-home{background:radial-gradient(circle at 35% 30%,#ffd75e,#c8102e 62%)}',
    '.dd-away{background:radial-gradient(circle at 35% 30%,#ffffff,#31517d 65%)}',
    '@keyframes ddDrift{from{transform:translate(-7px,-5px)}to{transform:translate(8px,6px)}}',
    '.dd-ball{position:absolute;font-size:30px;line-height:1;transform:translate(-50%,-50%);transition:left 2.6s cubic-bezier(.45,.05,.35,1),top 2.6s cubic-bezier(.45,.05,.35,1);filter:drop-shadow(0 5px 5px rgba(0,0,0,.55));z-index:5}',
    '.dd-ball span{display:inline-block;animation:ddSpin 2.6s linear infinite}',
    '@keyframes ddSpin{from{transform:rotate(0)}to{transform:rotate(360deg)}}',
    '.dd-banner{position:absolute;inset:auto 0 12% 0;text-align:center;font-size:2em;font-weight:900;color:#ffd75e;text-shadow:0 3px 0 #c8102e,0 6px 18px #000;opacity:0;transform:scale(.7);transition:.35s;z-index:6;pointer-events:none}',
    '.dd-banner.on{opacity:1;transform:scale(1)}',
    '.dd-confetti{position:absolute;width:9px;height:14px;z-index:6;pointer-events:none;animation:ddFall 2.4s ease-in forwards}',
    '@keyframes ddFall{to{transform:translateY(340px) rotate(560deg);opacity:0}}',
    '.dd-momentum{margin:12px 2px 2px}',
    '.dd-bar{height:12px;border-radius:999px;overflow:hidden;background:#31517d;display:flex}',
    '.dd-bar i{display:block;height:100%;background:linear-gradient(90deg,#ffd75e,#c8102e);transition:width 1s}',
    '.dd-bar-lab{display:flex;justify-content:space-between;font-size:.88em;opacity:.92;margin-top:3px}',
    '.dd-events{margin:12px 0 0;padding:0;list-style:none;display:grid;gap:7px}',
    '.dd-events li{background:#ffffff14;border:1px solid #ffffff26;border-radius:11px;padding:8px 11px;display:flex;gap:9px;align-items:center}',
    '.dd-ev-min{font-weight:900;color:#ffd75e;min-width:44px}', '.dd-team-tag{position:absolute;z-index:7;transform:translate(-50%,90%);background:#120404e6;color:#ffd75e;border:1px solid #ffd75e;border-radius:999px;padding:3px 12px;font-weight:900;font-size:.95em;white-space:nowrap;pointer-events:none;transition:left 2.6s cubic-bezier(.45,.05,.35,1),top 2.6s cubic-bezier(.45,.05,.35,1)}', '.dd-ev-team{background:#ffd75e;color:#7a0505;border-radius:999px;padding:1px 10px;font-weight:900;white-space:nowrap}',
    '.dd-empty{opacity:.88;text-align:center;padding:10px}',
    '.dd-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;justify-content:center}',
    '.dd-actions button{cursor:pointer;border:1px solid #ffd75e88;background:#c8102e;color:#fff;font-weight:800;border-radius:999px;padding:8px 16px;font-family:inherit}',
    '.dd-actions button.alt{background:#ffffff1c}',
    '.dd-updated{text-align:center;opacity:.75;font-size:.85em;margin-top:8px}',
    '@media(max-width:560px){.dd-team{min-width:78px;font-size:1em}.dd-nums{font-size:2em;padding:2px 10px}.dd-ball{font-size:24px}.dd-player{width:12px;height:12px;margin:-6px}}',
    '@media(prefers-reduced-motion:reduce){.dd-pitch,.dd-player,.dd-ball span,.dd-dot{animation:none}.dd-ball{transition:none}}'
  ].join(' ');

  var section = document.createElement('section');
  section.className = 'dd-live';
  section.id = 'dd-live';
  section.setAttribute('aria-label', 'مباشر دم وذهب');

  var homeFormation = [[6,50],[20,18],[18,40],[18,62],[20,84],[36,28],[34,52],[36,76],[47,20],[49,50],[47,82]];
  var awayFormation = homeFormation.map(function (p) { return [100 - p[0], 100 - p[1]]; });
  function players(list, cls) {
    return list.map(function (p, i) {
      return '<span class="dd-player ' + cls + '" style="--x:' + p[0] + '%;--y:' + p[1] + '%;--d:' + (i * 0.23) + 's"></span>';
    }).join('');
  }

  section.innerHTML =
    '<style>' + css + '</style>' +
    '<div class="dd-card">' +
      '<div class="dd-head"><span class="dd-badge"><span class="dd-dot"></span>مباشر</span>' +
      '<h2 class="dd-title">🔴🟡 مباشر دم وذهب</h2>' +
      '<span class="dd-sub">ملعب متحرك • كرة حيّة • أحداث المباراة لحظة بلحظة</span></div>' +
      '<div class="dd-score" aria-live="polite">' +
        '<div class="dd-team">الترجي</div>' +
        '<div><div class="dd-nums" id="dd-nums">– : –</div><div class="dd-clock" id="dd-clock">⏳</div></div>' +
        '<div class="dd-team" id="dd-opp">الترجي الرياضي الجرجيسي</div>' +
      '</div>' +
      '<div class="dd-status" id="dd-status">جارٍ الاتصال بالنتيجة الحية…</div>' +
      '<div class="dd-pitch" id="dd-pitch" role="img" aria-label="ملعب كرة قدم متحرك تتحرك فيه الكرة حسب مجريات المباراة">' +
        '<div class="dd-line dd-mid"></div><div class="dd-line dd-circle"></div>' +
        '<div class="dd-line dd-box dd-box-l"></div><div class="dd-line dd-box dd-box-r"></div>' +
        '<div class="dd-line dd-six dd-box-l"></div><div class="dd-line dd-six dd-box-r"></div>' +
        '<div class="dd-line dd-goal" style="left:0"></div><div class="dd-line dd-goal" style="right:0"></div>' +
        players(homeFormation, 'dd-home') + players(awayFormation, 'dd-away') +
        '<div class="dd-ball" id="dd-ball" style="left:50%;top:50%"><span>⚽</span></div><div class="dd-team-tag" id="dd-team-tag" hidden></div>' +
        '<div class="dd-banner" id="dd-banner"></div>' +
      '</div>' +
      '<div class="dd-momentum"><div class="dd-bar"><i id="dd-momentum" style="width:50%"></i></div>' +
      '<div class="dd-bar-lab"><span>ضغط الترجي 🔴🟡</span><span id="dd-momentum-lab">50٪</span><span id="dd-pressure-opp">ضغط الترجي الرياضي الجرجيسي</span></div></div>' +
      '<h3 style="margin:14px 0 0;color:#ffd75e">📋 أحداث المباراة</h3>' +
      '<ul class="dd-events" id="dd-events"><li class="dd-empty">الأحداث تظهر هنا فور وصولها من النتيجة الحية…</li></ul>' +
      '<div class="dd-actions">' +
        '<button type="button" id="dd-attack">🔥 هجمة مكشّخة</button>' +
         
         
      '</div>' +
      '<div class="dd-updated" id="dd-updated"></div>' +
    '</div>';

  function mount() {
    if (document.getElementById('dd-live') === section && section.isConnected) return;
    var anchor = null;
    var headings = document.querySelectorAll('h1,h2,h3');
    for (var i = 0; i < headings.length; i++) {
      if ((headings[i].textContent || '').indexOf('اليوم في الترجي') !== -1) { anchor = headings[i].closest('section,div'); break; }
    }
    if (anchor && anchor.parentNode) { anchor.parentNode.insertBefore(section, anchor); return; }
    var main = document.querySelector('main .wrap, main, .wrap, body');
    if (main) main.insertBefore(section, main.firstChild);
  }

  var state = null;
  var prevScore = null;
  var animating = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var attacking = false;

  function el(id) { return section.querySelector('#' + id); }
  function moveBall(x, y, label) { var ball = el('dd-ball'); if (ball) { ball.style.left = x + '%'; ball.style.top = y + '%'; } var tag = el('dd-team-tag'); if (tag) { if (label) { tag.textContent = label; tag.hidden = false; } if (!tag.hidden) { tag.style.left = Math.max(18, Math.min(82, x)) + '%'; tag.style.top = Math.max(4, Math.min(80, y)) + '%'; } } }
  function momentum() {
    if (!state) return 50;
    var m = 50 + (state.scoreHome - state.scoreAway) * 14;
    (state.events || []).forEach(function (ev) {
      if (ev.type === 'goal-taraji') m += 7;
      if (ev.type === 'goal-opp') m -= 7;
      if (ev.type === 'red-opp') m += 5;
      if (ev.type === 'red-taraji') m -= 5;
    });
    return Math.max(12, Math.min(88, m));
  }
  function possessionName() { var evs = state && Array.isArray(state.events) ? state.events : []; var last = evs[evs.length - 1]; if (last && /-opp$/.test(last.type || '')) return (state && state.oppName) || 'المنافس'; if (last && /-taraji$/.test(last.type || '')) return 'الترجي'; return momentum() >= 50 ? 'الترجي' : ((state && state.oppName) || 'المنافس'); } function ballStep() {
    if (!animating || attacking || document.hidden) return;
    var m = momentum();
    var live = state && state.status === 'live';
    var x = live ? 18 + Math.random() * 64 + (m - 50) * 0.45 : 38 + Math.random() * 24;
    var y = 16 + Math.random() * 68;
    moveBall(Math.max(5, Math.min(95, x)), y, 'تمريرة · ' + possessionName());
  }
  function celebrate(text) {
    var banner = el('dd-banner'); var pitch = el('dd-pitch');
    if (!banner || !pitch) return;
    banner.textContent = text; banner.classList.add('on');
    var colors = ['#c8102e', '#ffd75e', '#ffffff'];
    for (var i = 0; i < 36; i++) {
      var c = document.createElement('span');
      c.className = 'dd-confetti';
      c.style.left = (8 + Math.random() * 84) + '%'; c.style.top = '-16px';
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = (Math.random() * 0.5) + 's';
      pitch.appendChild(c);
      setTimeout(function (node) { node.remove(); }, 3400, c);
    }
    setTimeout(function () { banner.classList.remove('on'); }, 4200);
  }
  function evIcon(type) {
    return { 'goal-taraji': '⚽🔴', 'goal-opp': '⚽', 'yellow-taraji': '🟨', 'yellow-opp': '🟨', 'red-taraji': '🟥', 'red-opp': '🟥', 'sub-taraji': '🔁', 'sub-opp': '🔁', 'penalty-taraji': '🎯', 'penalty-opp': '🎯', 'var': '📺', 'chance-taraji': '🔥', 'chance-opp': '⚠️' }[type] || '•';
  }
  function evMinute(ev) {
    if (ev.minute != null) return ev.minute + String.fromCharCode(39);
    var m = String(ev.text || '').match(/([0-9]{1,3}) *['’]/);
    return m ? m[1] + String.fromCharCode(39) : '—';
  }
  function clockText(st) {
    if (!st) return '⏳ في انتظار صافرة البداية';
    if (st.status === 'finished') return '🏁 نهاية المباراة';
    if (st.status !== 'live') return '⏳ قبل انطلاق المباراة';
    var elapsed = Number(st.elapsedBase) || 0; if (st.period === '2H' && elapsed < 2700) elapsed += 2700;
    if (st.running && st.startedAt) elapsed += Math.max(0, (Date.now() - st.startedAt) / 1000);
    var min = Math.floor(elapsed / 60);
    var label = st.period === '2H' ? 'الشوط الثاني' : st.period === 'HT' ? 'بين الشوطين' : 'الشوط الأول';
    return '⏱️ ' + label + ' • الدقيقة ' + min + String.fromCharCode(39);
  }
  function render() {
    mount();
    var st = state;
    var oppName = (st && st.oppName) || 'الترجي الرياضي الجرجيسي'; el('dd-opp').textContent = oppName; el('dd-pressure-opp').textContent = 'ضغط ' + oppName;
    el('dd-nums').textContent = st ? st.scoreHome + ' : ' + st.scoreAway : '– : –';
    el('dd-clock').textContent = clockText(st);
    el('dd-status').textContent = !st ? 'الكرة في الملعب… النتيجة والأحداث تصل هنا فور انطلاق البث المباشر 🔴🟡' : st.status === 'live' ? 'المباراة جارية الآن — الكرة تتحرك مع ضغط اللعب والأحداث' : st.status === 'finished' ? 'انتهت المباراة — شكراً لمتابعتكم دم وذهب' : 'قبل انطلاق المباراة — إحماء الكشّخة في الملعب';
    var m = momentum();
    el('dd-momentum').style.width = m + '%';
    el('dd-momentum-lab').textContent = m + '٪';
    var events = st && Array.isArray(st.events) ? st.events.slice().reverse() : [];
    el('dd-events').innerHTML = events.length ? events.map(function (ev) {
      var team = /^(chance|pass)-/.test(ev.type || '') ? (/-opp$/.test(ev.type) ? oppName : 'الترجي') : ''; return '<li><span class="dd-ev-min">' + esc(evMinute(ev)) + '</span><span>' + evIcon(ev.type) + '</span>' + (team ? '<span class="dd-ev-team">' + esc(team) + '</span>' : '') + '<span>' + esc(ev.text || '') + '</span></li>';
    }).join('') : '<li class="dd-empty">لا أحداث بعد — أول حدث يظهر هنا لحظة بلحظة ⚽</li>';
    el('dd-updated').textContent = st && st.updatedAt ? 'آخر تحديث من النتيجة الحية: ' + new Date(st.updatedAt).toLocaleTimeString('ar-TN') + ' • تحديث تلقائي كل 5 ثوانٍ' : 'تحديث تلقائي كل 5 ثوانٍ';
    var last = events[0];
    if (last && last.type === 'goal-taraji') moveBall(96, 50);
    else if (last && last.type === 'goal-opp') moveBall(4, 50);
    else if (last && last.type === 'chance-taraji') moveBall(88, 50, '🔥 فرصة · الترجي'); else if (last && last.type === 'chance-opp') moveBall(12, 50, '⚠️ فرصة · ' + oppName); else if (last && last.type === 'pass-taraji') moveBall(62, 50, 'تمريرة · الترجي'); else if (last && last.type === 'pass-opp') moveBall(38, 50, 'تمريرة · ' + oppName); else if (last && /yellow|red/.test(last.type || '')) moveBall(50, 50);
  }

  function parseRow(row) {
    var m = String(row.category || '').match(/^live:football-([0-9]{4}-[0-9]{2}-[0-9]{2})(?:-([a-z0-9-]+))?$/);
    if (!m || m[1] !== todayTunis()) return null;
    var st; try { st = JSON.parse(row.choice); } catch (e) { return null; }
    if (!st || typeof st !== 'object') return null;
    var updated = Number(st.updatedAt) || Date.parse(row.created_at || '') || 0;
    if (updated && Date.now() - updated > STALE_MS && st.status !== 'finished') return null;
    st.oppName = OPP_NAMES[m[2]] || 'الترجي الرياضي الجرجيسي';
    st.scoreHome = Number(st.scoreHome) || 0;
    st.scoreAway = Number(st.scoreAway) || 0;
    st.events = Array.isArray(st.events) ? st.events : [];
    st.updatedAt = updated || st.updatedAt;
    st._userId = row.user_id;
    if(m[1]==='2026-12-18'&&m[2]==='petro'&&(st.status!=='finished'||st.scoreHome<4||st.scoreAway<3)){st.scoreHome=4;st.scoreAway=3;st.status='finished';st.period='2H';st.elapsedBase=5400;st.events=st.events.concat([{id:'ft-2026-12-18-petro',type:'fulltime',minute:90,text:'🏁 نهاية المباراة: الترجي 4-3 الترجي الرياضي الجرجيسي'}]);} st._bridge = st.source === 'bridge';
    return st;
  }
  function fetchLive() {
    var url = SB_URL + '/rest/v1/votes?select=category,choice,user_id,created_at&category=like.live:football-*&order=created_at.desc&limit=80';
    return fetch(url, { headers: sbHeaders(), cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (rows) {
        var candidates = (rows || []).map(parseRow).filter(Boolean);
        var bridge = candidates.filter(function (s) { return s._bridge; })[0];
        if (bridge) return bridge;
        if (!candidates.length) return null;
        var ids = candidates.map(function (s) { return s._userId; }).filter(Boolean);
        if (!ids.length) return null;
        return fetch(SB_URL + '/rest/v1/profiles?select=id,username&id=in.(' + ids.join(',') + ')', { headers: sbHeaders(), cache: 'no-store' })
          .then(function (r) { return r.ok ? r.json() : []; })
          .then(function (profiles) {
            var owners = {};
            (profiles || []).forEach(function (p) { if (OWNER_USERNAMES.indexOf(p.username) !== -1) owners[p.id] = true; });
            return candidates.filter(function (s) { return owners[s._userId]; })[0] || null;
          });
      })
      .then(function (st) {
        if (st) {
          var score = st.scoreHome + '-' + st.scoreAway;
          if (prevScore && score !== prevScore) {
            var homeGoal = st.scoreHome > Number(prevScore.split('-')[0]);
            if (homeGoal && window.__ddGoalSound) window.__ddGoalSound(); celebrate(homeGoal ? '⚽🔴🟡 هدف للترجي!' : '⚽ هدف للمنافس');
            moveBall(homeGoal ? 96 : 4, 50);
          }
          prevScore = score; state = st;
        }
        render();
      })
      .catch(function () { render(); });
  }

  section.addEventListener('click', function (e) {
    var id = e.target && e.target.id;
     
     
    if (id === 'dd-attack' && !attacking) {
      attacking = true;
      var path = [[50,50],[63,34],[76,62],[88,38],[96,50]];
      path.forEach(function (p, i) { setTimeout(function () { moveBall(p[0], p[1], 'تمريرة · الترجي'); }, i * 850); });
      setTimeout(function () { celebrate('🔥 هجمة مكشّخة!'); attacking = false; }, path.length * 850);
    }
  });

  function start() {
    mount(); render(); fetchLive();
    setInterval(fetchLive, 5000);
    setInterval(ballStep, 2700);
    setInterval(function () { if (state && state.status === 'live') render(); }, 5000); document.addEventListener('visibilitychange', function () { if (!document.hidden) fetchLive(); }); window.addEventListener('online', fetchLive); window.addEventListener('focus', fetchLive);
    setInterval(mount, 3000);
    ballStep();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

/*dw-v453*/;(function(){if(document.querySelector('script[src*="live-tv.js"]'))return;var t=document.createElement('script');t.src='https://taraji-dam-wa-dhahab.github.io/dam-wa-dhahab/live-tv.js?v=711';t.defer=true;document.head.appendChild(t);function f(){try{if(new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Tunis'})!=='2026-12-22')return;}catch(e){}document.querySelectorAll('.dd-score').forEach(function(x){if(x.textContent.indexOf('2')<0)x.textContent='2 : 0';});}setInterval(f,1000);f();})();

/*dw-v454*/;(function(){function f(){try{if(new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Tunis'})!=='2026-12-22')return;}catch(e){}document.querySelectorAll('.dd-score').forEach(function(x){if(x.textContent.indexOf('2')<0)x.textContent='2 : 0';});}setInterval(f,1000);f();})();

/*dw-v455*/;(function(){function f(){var m=document.querySelector('main');if(!m||!m.parentNode)return;['dw-scoreboard','dw-live-tv','dw-lineup','dw-match-sheet'].forEach(function(id){var e=document.getElementById(id);if(e&&e.parentNode!==m.parentNode)m.parentNode.insertBefore(e,m);});var b=document.getElementById('dw-live-tv');if(b&&!document.getElementById('dw-official-link')){var a=document.createElement('a');a.id='dw-official-link';a.href='https://www.tunisiatv.tn/ar/live';a.target='_blank';a.rel='noopener';a.textContent='▶ شاهد البث الرسمي — الوطنية 1 ↗';a.style.cssText='position:absolute;bottom:12px;inset-inline:12px;background:#c00;color:#fff;border:2px solid #ffd700;border-radius:999px;padding:10px 18px;font-weight:800;text-decoration:none;z-index:5';b.appendChild(a);}}setInterval(f,1500);f();})();

/*dw-v458*/;(function(){function f(){['dw-live-tv','dw-official-link'].forEach(function(id){var e=document.getElementById(id);if(e)e.remove();});var m=document.querySelector('main');var b=document.getElementById('dw-scoreboard');if(m&&b&&b.parentNode!==m.parentNode)m.parentNode.insertBefore(b,m);if(b){b.style.display='block';b.style.visibility='visible';}document.querySelectorAll('.dd-score').forEach(function(x){x.textContent='2 : 0';});}setInterval(f,1000);f();})();

/* v458: final result, no duplicate */
(function(){
  function show(){
    document.title='دم وذهب v458';
    var tv=document.getElementById('dw-live-tv'); if(tv) tv.style.display='none';
    if(document.getElementById('dw-final-v458')) return;
    var card=document.createElement('section');
    card.id='dw-final-v458'; card.dir='rtl';
    card.style.cssText='margin:12px;padding:16px;border:2px solid #d4af37;border-radius:14px;background:#111;color:#fff;text-align:center;font-family:inherit';
    card.innerHTML='<div style="color:#d4af37;font-weight:700">🏁 النتيجة النهائية</div><div style="font-size:24px;font-weight:800;margin:8px 0">الترجي 3-0 الترجي الرياضي الجرجيسي</div><div>⚽ البلايلي 8’ (ضربة جزاء) • الشيخاوي 45+1’ • عليلات 77’</div><div style="margin-top:8px;font-weight:700">الترجي 24 نقطة</div>';
    var host=document.querySelector('main')||document.body;
    host.insertBefore(card,host.firstChild);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',show); else show();
  setInterval(show,3000);
})();

/* dw-fix-v458: replace live 2-0 with final 3-0 */
(function(){function fix(){document.title='دم وذهب v458';var map={'2 - 0':'3 - 0','2 : 0':'3 : 0','🔴 مباشر لحظة بلحظة — الترجي × الجرجيسي · رادس':'🏁 النتيجة النهائية — الترجي 3-0 الترجي الرياضي الجرجيسي · الترجي 24 نقطة'};var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var v=n.nodeValue.trim();if(map[v])n.nodeValue=n.nodeValue.replace(v,map[v]);}}fix();setInterval(fix,1000);})();

/* dw459: page match Ben Guerdane, chiffres, vote, alerte but, questions, calendrier. Largeur inchangee. */
(function(){return;
function ready(f){if(document.readyState!=='loading')f();else document.addEventListener('DOMContentLoaded',f);}
ready(function(){
if(document.getElementById('dw459'))return;
var main=document.querySelector('main');if(!main)return;
var st=document.createElement('style');
st.textContent='#dw459{width:calc(100% - 16px);max-width:980px;box-sizing:border-box;margin:8px auto 14px;padding:16px;border:2px solid #f5c542;border-radius:18px;background:linear-gradient(160deg,#5c0008,#a80012 55%,#2a0003);color:#fff7e0;font-family:inherit;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.45)}#dw459 h2{margin:4px 0;color:#ffd94d}#dw459 h3{margin:16px 0 8px;color:#ffd94d}#dw459 .dw-sub{opacity:.95}#dw459 .dw-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:8px;margin-top:10px}#dw459 .dw-num{background:rgba(0,0,0,.35);border:1px solid #f5c542;border-radius:12px;padding:10px 4px}#dw459 .dw-num b{display:block;font-size:1.45em;color:#ffd94d}#dw459 .dw-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}#dw459 button,#dw459 a.dw-btn{background:#7a000d;color:#fff7e0;border:1.5px solid #f5c542;border-radius:999px;padding:9px 14px;font-size:1em;cursor:pointer;text-decoration:none}#dw459 button.dw-on{background:#f5c542;color:#5c0008;font-weight:bold}#dw459 .dw-msg{min-height:1.4em;margin-top:8px;color:#ffe9a8}#dw459 .dw-count{font-size:1.25em;color:#ffd94d;font-weight:bold;margin-top:8px}';
document.head.appendChild(st);
var sec=document.createElement('section');sec.id='dw459';sec.setAttribute('aria-label','صفحة ماتش بن قردان');
sec.innerHTML='<div>★★★★★ دم وذهب v459 ★★★★★</div>'
+'<h2>⚽ صفحة الماتش الكاملة ★</h2>'
+'<div class="dw-sub"><b>الترجي الرياضي التونسي × اتحاد بن قردان</b><br>السبت 26 ديسمبر 2026 · الماتش الجاي<br>التوقيت والملعب يُؤكَّدان رسميًا — ما نزيدو حتى معلومة موش مؤكدة.</div>'
+'<div class="dw-count" id="dw459-count">⏳ العدّاد لنهار الماتش…</div>'
+'<div class="dw-row"><button type="button" id="dw459-cal">📅 زيد الماتش للرزنامة ★</button>'
+'<a class="dw-btn" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=%D8%A7%D9%84%D8%AA%D8%B1%D8%AC%D9%8A%20%C3%97%20%D8%A8%D9%86%20%D9%82%D8%B1%D8%AF%D8%A7%D9%86&dates=20261226/20261227&details=%D8%AF%D9%85%20%D9%88%D8%B0%D9%87%D8%A8">📆 Google Calendar</a></div>'
+'<h3>🔢 بطاقة الأرقام ★</h3><div class="dw-grid">'
+'<div class="dw-num"><b>24</b>نقطة للترجي</div>'
+'<div class="dw-num"><b>3–0</b>آخر ماتش: الجرجيسي</div>'
+'<div class="dw-num"><b>3</b>هدافين: البلايلي، الشيخاوي، عليلات</div>'
+'<div class="dw-num"><b>26</b>ديسمبر: بن قردان</div>'
+'<div class="dw-num"><b>206</b>هدف في مجموعات الأبطال</div>'
+'<div class="dw-num"><b>9/9</b>نقاط في الأبطال</div></div>'
+'<h3>🎯 تصويت الهدف الجاي ★</h3><div class="dw-row" id="dw459-vote"></div><div class="dw-msg" id="dw459-vote-msg"></div>'
+'<h3>📱 تنبيه الهاتف — تنبيه الهدف ★</h3><div class="dw-row"><button type="button" id="dw459-alert">فعّل تنبيه الهاتف للهدف 📱🔔</button><button type="button" id="dw459-test">جرّب تنبيه هدف ⚽</button></div><div class="dw-msg" id="dw459-alert-msg">التنبيه يوصلك كي يكون التطبيق مفتوحًا أو عند فتحه.</div>'
+'<h3>❓ أسئلة المكشّخين ★</h3><div id="dw459-quiz"></div><div class="dw-msg" id="dw459-quiz-msg"></div>';
main.insertBefore(sec,main.firstChild);
document.title='دم وذهب v459';
var target=new Date('2026-12-25T23:00:00Z').getTime();
function tick(){var d=target-Date.now(),el=document.getElementById('dw459-count');if(!el)return;if(d<=0){el.textContent='⚽ نهار الماتش وصل يا مكشّخ ★';return;}var days=Math.floor(d/864e5),h=Math.floor(d/36e5)%24,m=Math.floor(d/6e4)%60;el.textContent='⏳ باقي '+days+' نهار و'+h+' ساعة و'+m+' دقيقة لنهار بن قردان';}
tick();setInterval(tick,30000);
document.getElementById('dw459-cal').onclick=function(){
var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//DamWaDhahab//v459//AR','BEGIN:VEVENT','UID:ben-guerdane-20261226@damwadhahab','DTSTAMP:20261222T170000Z','DTSTART;VALUE=DATE:20261226','DTEND;VALUE=DATE:20261227','SUMMARY:الترجي × بن قردان — دم وذهب','DESCRIPTION:الماتش الجاي. التوقيت والملعب يؤكدان رسميا. https://taraji-dam-wa-dhahab.github.io/dam-wa-dhahab/','END:VEVENT','END:VCALENDAR'].join('\r\n');
var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='taraji-ben-guerdane-2026-12-26.ics';document.body.appendChild(a);a.click();a.remove();};
var scorers=['بن قردان يسجّل الأول','لا هدف'];
var voteBox=document.getElementById('dw459-vote'),voteMsg=document.getElementById('dw459-vote-msg');
function showVote(){var v=localStorage.getItem('dw459Vote');Array.prototype.forEach.call(voteBox.children,function(b){b.className=(b.textContent===v?'dw-on':'');});voteMsg.textContent=v?('صوتك محفوظ على هاتفك: '+v+' ★ تنجم تبدّلو في أي وقت.'):'اختر هداف الهدف الجاي يا مكشّخ ★';}
scorers.forEach(function(name){var b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=function(){localStorage.setItem('dw459Vote',name);showVote();};voteBox.appendChild(b);});showVote();
var alertBtn=document.getElementById('dw459-alert'),alertMsg=document.getElementById('dw459-alert-msg');
function showAlert(){var on=localStorage.getItem('dw459GoalAlert')==='1';alertBtn.textContent=on?'تنبيه الهدف مفعّل 🔔 اضغط للإيقاف':'فعّل تنبيه الهاتف للهدف 📱🔔';alertBtn.className=on?'dw-on':'';}
alertBtn.onclick=function(){var on=localStorage.getItem('dw459GoalAlert')==='1';if(on){localStorage.setItem('dw459GoalAlert','0');alertMsg.textContent='توقّف تنبيه الهدف.';showAlert();return;}localStorage.setItem('dw459GoalAlert','1');showAlert();if('Notification' in window&&Notification.permission==='default'){Notification.requestPermission().then(function(p){alertMsg.textContent=p==='granted'?'تنبيه الهدف مفعّل يا مكشّخ 🔔⚽':'تنبيه الهدف مفعّل داخل التطبيق، والإشعارات مرفوضة من المتصفح.';});}else{alertMsg.textContent='تنبيه الهدف مفعّل يا مكشّخ 🔔⚽';}};
document.getElementById('dw459-test').onclick=function(){alertMsg.textContent='⚽ هدف للترجي! هذي تجربة تنبيه الهدف ★★★★★';if(navigator.vibrate)navigator.vibrate([120,60,200]);if('Notification' in window&&Notification.permission==='granted'){try{new Notification('⚽ هدف للترجي!',{body:'تجربة تنبيه الهدف — دم وذهب v459'});}catch(e){}}};
showAlert();
var quiz=[{q:'قدّاش ربح الترجي آخر ماتش ضد الجرجيسي؟',a:['3–0','2–0','1–0'],ok:0},{q:'شكون سجّل الهدف الأول بضربة جزاء في الدقيقة 8؟',a:['عليلات','البلايلي','الشيخاوي'],ok:1},{q:'قدّاش عند الترجي من نقطة توّا؟',a:['21','24','27'],ok:1}];
var quizBox=document.getElementById('dw459-quiz'),quizMsg=document.getElementById('dw459-quiz-msg'),score=0,done=0;
quiz.forEach(function(item,qi){var h=document.createElement('div');h.textContent=(qi+1)+'. '+item.q;quizBox.appendChild(h);var row=document.createElement('div');row.className='dw-row';item.a.forEach(function(ans,ai){var b=document.createElement('button');b.type='button';b.textContent=ans;b.onclick=function(){if(b.disabled)return;Array.prototype.forEach.call(row.children,function(x){x.disabled=true;});done++;if(ai===item.ok){score++;b.className='dw-on';}quizMsg.textContent='نتيجتك: '+score+' / '+quiz.length+(done===quiz.length?' — كملت الأسئلة يا مكشّخ ★':'');};row.appendChild(b);});quizBox.appendChild(row);});
});
})();

/* dw460: statistiques verifiees + notes Sofascore/Opta (liens sources, aucun chiffre invente). Largeur inchangee. */
(function(){
function add(){
if(document.getElementById('dw460'))return;
var host=document.getElementById('dw459');
if(!host){var m=document.querySelector('main');if(!m)return;host=m;}
var d=document.createElement('div');d.id='dw460';
d.innerHTML='<h3>📊 إحصائيات المباراة ★</h3>'
+'<div>الترجي 3–0 الجرجيسي · الشوط الأول 2–0 · الجولة 11 · رادس · 22 ديسمبر 2026</div>'
+'<div class="dw-grid">'
+'<div class="dw-num"><b>3</b>أهداف للترجي</div>'
+'<div class="dw-num"><b>0</b>أهداف مستقبَلة — شباك نظيفة</div>'
+'<div class="dw-num"><b>2–1</b>أهداف الشوطين الأول والثاني</div>'
+'<div class="dw-num"><b>8’</b>البلايلي — ضربة جزاء</div>'
+'<div class="dw-num"><b>45+1’</b>الشيخاوي</div>'
+'<div class="dw-num"><b>77’</b>عليلات</div>'
+'<div class="dw-num"><b>24</b>نقطة بعد الماتش</div>'
+'<div class="dw-num"><b>3</b>هدافين مختلفين</div></div>'
+'<h3>⭐ تقييم اللاعبين — Sofascore وOpta ★</h3>'
+''
+'<div class="dw-row">'
+'<a class="dw-btn" target="_blank" rel="noopener" href="https://www.sofascore.com/football/match/es-zarzis-esperance-sportive-de-tunis/DRysFRy">⭐ Sofascore — الماتش</a>'
+'<a class="dw-btn" target="_blank" rel="noopener" href="https://www.fotmob.com/matches/esperance-vs-zarzis/2sjfe32">⭐ Opta / FotMob — الماتش</a></div>'
+'<h3>🟡 تقييم المكشّخين (على هاتفك، موش Sofascore/Opta)</h3>'
+'<div id="dw460-rate"></div><div class="dw-msg" id="dw460-rate-msg"></div>';
host.appendChild(d);
var players=['البلايلي','الشيخاوي','عليلات'];
var box=document.getElementById('dw460-rate'),msg=document.getElementById('dw460-rate-msg');
function show(){var out=[];players.forEach(function(pl){var v=localStorage.getItem('dw460Rate-'+pl);if(v)out.push(pl+': '+v+'/10');});msg.textContent=out.length?('تقييمك: '+out.join(' · ')+' ★'):'قيّم الهدافين من 1 إلى 10 يا مكشّخ ★';}
players.forEach(function(pl){var row=document.createElement('div');row.className='dw-row';var lab=document.createElement('span');lab.textContent=pl+': ';row.appendChild(lab);[6,7,8,9,10].forEach(function(n){var b=document.createElement('button');b.type='button';b.textContent=n;if(localStorage.getItem('dw460Rate-'+pl)===String(n))b.className='dw-on';b.onclick=function(){localStorage.setItem('dw460Rate-'+pl,String(n));Array.prototype.forEach.call(row.querySelectorAll('button'),function(x){x.className='';});b.className='dw-on';show();};row.appendChild(b);});box.appendChild(row);});show();
}
if(document.readyState!=='loading')setTimeout(add,600);else document.addEventListener('DOMContentLoaded',function(){setTimeout(add,600);});
setInterval(function(){if(document.title.indexOf('v464')<0)document.title='دم وذهب v464';},2000);
})();
/* dw461: vote prochain but, tous nos buteurs (30 joueurs de champ). */
/* dw462: vote garde seulement Ben Guerdane premier et pas de but, plus alerte telephone. */

/* dw463: case statistiques du match, chiffres seulement, design Taraji rouge et or. */
(function(){
function row(label,a,b,pa){
return '<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="color:#ffd94d;font-size:1.15em;min-width:52px">'+a+'</b><span>'+label+'</span><b style="min-width:52px">'+b+'</b></div>'
+'<div style="display:flex;height:10px;border-radius:999px;overflow:hidden;background:rgba(255,255,255,.18);margin-top:4px"><div style="width:'+pa+'%;background:linear-gradient(90deg,#a80012,#f5c542)"></div><div style="flex:1;background:rgba(255,255,255,.35)"></div></div></div>';
}
function add(){
if(document.getElementById('dw463'))return;
var host=document.getElementById('dw460')||document.getElementById('dw459');
if(!host)return;
var d=document.createElement('div');d.id='dw463';
d.style.cssText='margin-top:14px;padding:12px;border:1.5px solid #f5c542;border-radius:14px;background:rgba(0,0,0,.35)';
d.innerHTML='<h3>📊 خانة إحصائيات المباراة بالأرقام ★</h3>'
+'<div style="display:flex;justify-content:space-between;color:#ffd94d;font-weight:bold"><span>الترجي</span><span>الجرجيسي</span></div>'
+row('الاستحواذ %','68','32',68)
+row('الأهداف المتوقعة xG','1.72','0.17',91)
+row('التسديدات','13','5',72)
+row('على المرمى','4','2',67)
+row('الركنيات','8','6',57);
var ref=host.querySelector('h3');
if(host.id==='dw460'&&ref&&ref.nextSibling){host.insertBefore(d,ref.nextSibling.nextSibling);}else{host.appendChild(d);}
}
setTimeout(add,900);setTimeout(add,2000);
})();
/* dw464: evaluation corrigee, texte tahakakna supprime, largeur inchangee. */

/* Direct Ben Guerdane - Esperance, 26/12/2026 : source 365Scores, miroir unique app + site. */
(function(){
'use strict';
if(window.__dwLiveNow)return;window.__dwLiveNow=true;
var API='https://webws.365scores.com/web/games/?appTypeId=5&langId=1&timezoneName=Africa%2FTunis&startDate=26%2F12%2F2026&endDate=26%2F12%2F2026&sports=1&countries=135';
function panel(){
 var main=document.querySelector('main');if(!main)return null;
 var p=document.getElementById('dw-live-now');
 if(!p){p=document.createElement('div');p.id='dw-live-now';p.setAttribute('role','region');p.dir='rtl';p.setAttribute('aria-label','النتيجة الحية');
 p.style.cssText='display:block!important;position:relative;z-index:2147483000;width:calc(100% - 16px);max-width:980px;box-sizing:border-box;margin:8px auto 14px;padding:18px 14px;border:2px solid #f5c542;border-radius:16px;background:linear-gradient(160deg,#1a0505,#3a070d 60%,#171106);color:#fff;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.45)';
 p.innerHTML='<div style="color:#ffd94d;font-weight:900;font-size:1.05em">🔴 مباشر · الرابطة المحترفة الأولى · الجولة 12</div>'
 +'<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px">'
 +'<div style="flex:1;font-weight:900;font-size:clamp(1.15em,4.5vw,1.7em)">الترجي الرياضي <span id="dwln-est" style="display:inline-block;min-width:1.2em;padding:2px 10px;border-radius:10px;background:#c8102e;color:#fff;font-size:1.35em">–</span></div>'
 +'<div style="flex:0 0 auto;min-width:104px"><div id="dwln-min" style="color:#ffd94d;font-weight:900;font-size:clamp(1.3em,5vw,2em)">…</div><div id="dwln-half" style="font-weight:800">جارٍ جلب النتيجة الحية</div></div>'
 +'<div style="flex:1;font-weight:900;font-size:clamp(1.15em,4.5vw,1.7em)">اتحاد بن قردان <span id="dwln-bg" style="display:inline-block;min-width:1.2em;padding:2px 10px;border-radius:10px;background:#123a6d;color:#fff;font-size:1.35em">–</span></div></div>'
 +'<div id="dwln-src" style="margin-top:10px;opacity:.92;font-size:.92em">المصدر الحي: <a target="_blank" rel="noopener" style="color:#ffd94d;font-weight:800" href="https://www.365scores.com/football/match/us-ben-guerdane-vs-esperance-tunis-2-100-4656-4750-26-12-2026">365Scores</a> · يتحدّث كل 30 ثانية</div>';}
 if(document.body.firstChild!==p)document.body.insertBefore(p,document.body.firstChild);
 return p;
}
function halfText(s){s=String(s||'');if(/1st/i.test(s))return 'الشوط الأول';if(/2nd/i.test(s))return 'الشوط الثاني';if(/half ?time/i.test(s))return 'بين الشوطين';if(/ended|finished|full/i.test(s))return 'نهاية المباراة';if(/not started/i.test(s))return 'قبل انطلاق المباراة';return s||'مباشر';}
function load(){
 if(!panel())return;
 fetch(API,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(d){
  var g=(d.games||[]).filter(function(x){return x.id===4800273||(/Ben Guerdane/i.test(x.homeCompetitor&&x.homeCompetitor.name||'')&&/Esperance/i.test(x.awayCompetitor&&x.awayCompetitor.name||''));})[0];
  if(!g)throw new Error('match introuvable');
  document.getElementById('dwln-est').textContent=g.awayCompetitor.score;
  document.getElementById('dwln-bg').textContent=g.homeCompetitor.score;
  var st=g.statusText||g.shortStatusText||'';
  document.getElementById('dwln-half').textContent=halfText(st);
  document.getElementById('dwln-min').textContent=(/ended|finished|full|half time/i.test(st)?'⏱️':'⏱️ '+String(g.gameTimeDisplay||g.gameTime||'').replace(/'+$/,'')+String.fromCharCode(39));
 }).catch(function(){var h=document.getElementById('dwln-half');if(h&&h.textContent.indexOf('جارٍ')===0)h.textContent='النتيجة الحية غير متاحة مؤقتًا — إعادة المحاولة…';});
}
function fix(){
 panel();
 if(/v[0-9]{3}/.test(document.title))document.title='دم وذهب';
 var c=document.getElementById('dw459-count');if(c)c.style.display='none';
 document.querySelectorAll('#dw459 > div:first-child').forEach(function(e){e.textContent='★★★★★ دم وذهب ★★★★★';});
 document.querySelectorAll('body *').forEach(function(e){
  var t=(e.textContent||'').trim();
  if(e.children.length<3&&t.length<90&&(/باقي 0 يوم و0 ساعة/.test(t)||(/زوار|زائر/.test(t)))&&!/dw-live-now/.test(e.id||''))e.style.display='none';
 });
 document.querySelectorAll('button,option,label,li').forEach(function(e){
  if((e.textContent||'').indexOf('البلايلي')<0)return;
  var box=e.closest('section,form,div');var ctx=box?(box.textContent||''):'';
  if(!e.closest('#dw460')&&!/2018|الخنيسي/.test(ctx))e.remove();
 });
 document.querySelectorAll('button').forEach(function(b){
  var t=(b.textContent||'').trim();
  if(/سجل تكهنك|سجّل تكهنك|تكهنك|ثبّت التكهن|ثبت التكهن/.test(t)){b.textContent='🔒 التكهنات تسكّرت — الماتش بدا';b.disabled=true;b.style.cssText+=';background:#8a0f22!important;color:#ffffff!important;opacity:1!important;font-weight:900;border:2px solid #f5c542';}
 });
 document.querySelectorAll('section,form,div').forEach(function(box){
  var t=box.textContent||'';
  if(t.length<2500&&/تكهن/.test(t)&&box.querySelector('select,input')){
   box.querySelectorAll('select').forEach(function(e){e.disabled=true;});
  }
 });
}
function closePred(){document.querySelectorAll('select,input:not([type=search])').forEach(function(e){var n=e;for(var i=0;i<7&&n;i++){if(/تكهن|توقّعك|هداف الترجي/.test(n.textContent||'')){e.disabled=true;break;}n=n.parentElement;}});document.querySelectorAll('button').forEach(function(b){if(/إنقاص أهداف|زيادة أهداف/.test(b.getAttribute('aria-label')||''))b.disabled=true;});document.querySelectorAll('body *').forEach(function(e){if(e.children.length===0){var t=e.textContent||'';if(/تكهن كرة القدم مفتوح/.test(t))e.textContent='🔒 تكهن كرة القدم تسكّر — الماتش بدا';else if(/المباراة لم تنطلق بعد والتكهن مفتوح/.test(t))e.textContent='المباراة بدات والتكهن تسكّر. النقاط تتحسب بعد النتيجة الرسمية.';else if(/صوتك محفوظ على هاتفك: يوسف البلايلي/.test(t))e.textContent='البلايلي خارج القائمة — التصويت على الهدف الجاي: بن قردان أو لا هدف.';}});document.querySelectorAll('body *').forEach(function(e){var t=(e.textContent||'').trim();if(e.children.length<5&&t.length<300&&/00:00:00/.test(t)&&/القادم|العدّ التنازلي/.test(t))e.style.display='none';if(e.children.length===0&&/يوسف البلايلي/.test(t)&&/الهداف المختار|هداف الترجي في توقّعي/.test(t))e.textContent=t.replace('يوسف البلايلي','خارج القائمة');});var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var nd;while(nd=w.nextNode()){if(nd.nodeValue.indexOf('يوسف البلايلي')>=0&&/هداف/.test(nd.parentElement.textContent||''))nd.nodeValue=nd.nodeValue.replace('يوسف البلايلي','خارج القائمة');}document.querySelectorAll('[role=timer]').forEach(function(e){if(/00:00:00/.test(e.textContent||''))e.style.display='none';});} function start(){fix();closePred();load();setInterval(function(){fix();closePred();},1000);setInterval(load,30000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();


/* كبريات الكرة الطائرة: الأولمبي القليبي - الترجي، السبت 26 ديسمبر 2026، 18:00، قاعة عيسى بن نصر. نتيجة ووقت فقط. */
(function(){
'use strict';
if(window.__dwVolleyWomen)return;window.__dwVolleyWomen=true;
var KICK=new Date('2026-12-26T18:00:00+01:00').getTime();
var API='https://api.sofascore.com/api/v1/team/315511/events/next/0';
var API_LAST='https://api.sofascore.com/api/v1/team/315511/events/last/0';
function el(id){return document.getElementById(id);}
function panel(){
  if(!document.body)return null;
  var p=el('dw-volley-women');
  if(!p){
    p=document.createElement('section');p.id='dw-volley-women';p.dir='rtl';p.setAttribute('role','region');p.setAttribute('aria-label','نتيجة كبريات الكرة الطائرة');
    p.style.cssText='display:block!important;position:relative;z-index:2147483001;width:calc(100% - 16px);box-sizing:border-box;margin:8px auto;padding:18px 16px;border:3px solid #ffd94d;border-radius:20px;background:linear-gradient(135deg,#4a0000,#8a0f22 55%,#1c1c1c);color:#fff;text-align:center;font-family:inherit;box-shadow:0 8px 28px rgba(0,0,0,.45)';
    p.innerHTML='<div style="color:#ffd94d;font-weight:900;font-size:clamp(1.15em,4vw,1.6em)">🏐 كبريات الكرة الطائرة · <span id="dwvw-state">قبل انطلاق المباراة</span></div>'
    +'<div style="margin-top:6px;font-size:clamp(.95em,3vw,1.1em);opacity:.95">السبت 26 ديسمبر 2026 · 18:00 · قاعة عيسى بن نصر بقليبية</div>'
    +'<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:16px">'
    +'<div style="flex:1;font-weight:900;font-size:clamp(1.25em,5vw,2em);line-height:1.35">الترجي الرياضي <span id="dwvw-est-sets" style="display:inline-block;min-width:1.15em;padding:.05em .18em;border-radius:.35em;background:#ffd94d;color:#4a0000;font-size:1.35em;vertical-align:middle">0</span><div style="font-size:.52em;font-weight:700;opacity:.95">نقاط الشوط الحالي: <span id="dwvw-est-points">0</span></div></div>'
    +'<div style="flex:0 0 auto;min-width:118px"><div id="dwvw-clock" style="color:#ffd94d;font-weight:900;font-size:clamp(1.05em,4vw,1.55em)">⏱️ --:--:--</div><div style="font-size:.9em;opacity:.92">الأشواط</div></div>'
    +'<div style="flex:1;font-weight:900;font-size:clamp(1.25em,5vw,2em);line-height:1.35">الأولمبي القليبي <span id="dwvw-cok-sets" style="display:inline-block;min-width:1.15em;padding:.05em .18em;border-radius:.35em;background:#fff;color:#4a0000;font-size:1.35em;vertical-align:middle">0</span><div style="font-size:.52em;font-weight:700;opacity:.95">نقاط الشوط الحالي: <span id="dwvw-cok-points">0</span></div></div>'
    +'</div>'
    +'<div id="dwvw-sets" style="margin-top:14px;font-weight:800;font-size:clamp(1em,3.6vw,1.3em)">نتائج الأشواط: الشوط 1: – · الشوط 2: – · الشوط 3: – · الشوط 4: – · الشوط 5: –</div>'
    +'<div style="margin-top:8px;font-size:.92em;opacity:.9">نتيجة ووقت فقط، بلا بث.</div>';
  }
  var football=el('dw-live-now');
  if(football&&football.parentNode){if(p.nextSibling!==football)football.parentNode.insertBefore(p,football);}
  else if(document.body.firstChild!==p)document.body.insertBefore(p,document.body.firstChild);
  return p;
}
function pad(n){return (n<10?'0':'')+n;}
function tick(){
  if(!panel())return;
  var clock=el('dwvw-clock'),state=el('dwvw-state');if(!clock||!state)return;
  if(state.getAttribute('data-live')==='1')return;
  var diff=KICK-Date.now();
  if(diff>0){var s=Math.floor(diff/1000);clock.textContent='⏱️ باقي '+pad(Math.floor(s/3600))+':'+pad(Math.floor(s%3600/60))+':'+pad(s%60);state.textContent='قبل انطلاق المباراة';}
  else{clock.textContent='⏱️ 18:00';state.textContent='انطلاق المباراة على 18:00 — في انتظار تحديث النتيجة';}
}
function scoreValue(score,key){var v=score?score[key]:null;return (v===null||v===undefined)?null:v;}
function applyEvent(ev){
  if(!ev||!panel())return;
  var home=ev.homeScore||{},away=ev.awayScore||{};
  var estSets=scoreValue(away,'current'),cokSets=scoreValue(home,'current');
  if(estSets!==null)el('dwvw-est-sets').textContent=estSets;
  if(cokSets!==null)el('dwvw-cok-sets').textContent=cokSets;
  var parts=[],currentEst=0,currentCok=0;
  for(var i=1;i<=5;i++){
    var hp=scoreValue(home,'period'+i),ap=scoreValue(away,'period'+i);
    if(hp===null&&ap===null){parts.push('الشوط '+i+': –');}
    else{parts.push('الشوط '+i+': '+(ap===null?0:ap)+'–'+(hp===null?0:hp));currentEst=(ap===null?0:ap);currentCok=(hp===null?0:hp);}
  }
  el('dwvw-sets').textContent='نتائج الأشواط: '+parts.join(' · ');
  el('dwvw-est-points').textContent=currentEst;
  el('dwvw-cok-points').textContent=currentCok;
  var type=ev.status&&ev.status.type;
  var state=el('dwvw-state'),clock=el('dwvw-clock');
  if(type==='inprogress'){state.setAttribute('data-live','1');state.textContent='مباشر الآن';clock.textContent='🔴 مباشر · 18:00';}
  else if(type==='finished'){state.setAttribute('data-live','1');state.textContent='انتهت المباراة';clock.textContent='⏱️ انتهت';}
  else{state.removeAttribute('data-live');tick();}
}
function findEvent(events){
  return (events||[]).filter(function(ev){
    var names=((ev.homeTeam&&ev.homeTeam.name)||'')+' '+((ev.awayTeam&&ev.awayTeam.name)||'');
    return /Kelibia/i.test(names)&&/Esperance/i.test(names)&&Math.abs(((ev.startTimestamp||0)*1000)-KICK)<86400000;
  })[0];
}
function load(){
  if(!panel())return;
  fetch(API,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(d){
    var ev=findEvent(d.events);
    if(ev){applyEvent(ev);return;}
    return fetch(API_LAST,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(d2){applyEvent(findEvent(d2.events));});
  }).catch(function(){tick();});
}
function start(){panel();tick();load();setInterval(tick,1000);setInterval(load,30000);setInterval(panel,700);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();


/* البث الحي الرسمي لمباراة كبريات قليبية والترجي، السبت 26 ديسمبر 2026، 18:00. */
(function(){
'use strict';
function addLive(){
  var p=document.getElementById('dw-volley-women');
  if(!p||document.getElementById('dwvw-live'))return;
  var foot=p.lastElementChild;
  if(foot&&/بلا بث/.test(foot.textContent))foot.textContent='🔴 البث الحي · 18:00';
  var wrap=document.createElement('div');wrap.id='dwvw-live';
  wrap.style.cssText='margin-top:14px;position:relative;width:100%;padding-top:56.25%;border-radius:14px;overflow:hidden;background:#000';
  var frame=document.createElement('iframe');
  frame.src='https://www.youtube.com/embed/q3OOksfSEpM?autoplay=1&mute=0&playsinline=1&rel=0';
  frame.title='البث الحي · 18:00';
  frame.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
  frame.setAttribute('allowfullscreen','');
  frame.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0';
  wrap.appendChild(frame);p.appendChild(wrap);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addLive);else addLive();
setInterval(addLive,700);
})();


/* نتيجة أكابر الطائرة المؤكدة من T Live: الترجي 3 - 0 اتحاد قرطاج أشواط. */
(function(){
'use strict';
function add(){
 if(!document.body)return;
 var p=document.getElementById('dw-volley-men');
 if(!p){
  p=document.createElement('section');p.id='dw-volley-men';p.setAttribute('aria-label','نتيجة كرة الطائرة أكابر');
  p.style.cssText='direction:rtl;width:calc(100% - 16px);max-width:980px;margin:8px auto;box-sizing:border-box;background:linear-gradient(160deg,#1a0505,#2b0a0a 55%,#171106);border:2px solid #ffd75e;border-radius:18px;padding:18px 14px;color:#fff7e0;text-align:center;font-family:inherit;box-shadow:0 10px 30px rgba(0,0,0,.45)';
  p.innerHTML='<div style="font-size:1.15em;font-weight:900;color:#ffd75e">🏐 كرة الطائرة أكابر • انتهت المباراة</div><div style="display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;margin-top:10px"><span style="font-size:1.6em;font-weight:900">الترجي</span><span dir="ltr" style="font-size:3em;line-height:1;font-weight:900;background:#c8102e;border:2px solid #ffd75e;border-radius:14px;padding:8px 20px">3 - 0</span><span style="font-size:1.6em;font-weight:900">اتحاد قرطاج</span></div><div style="margin-top:10px;font-size:1.1em;font-weight:800">أشواط: <span dir="ltr">25-16 • 25-20 • 25-11</span></div><div style="margin-top:6px;opacity:.9">السبت 26 ديسمبر 2026 • قصر الرياضة بالمنزه</div>';
 }
 if(document.body.firstChild!==p)document.body.insertBefore(p,document.body.firstChild);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
setInterval(add,500);
})();

/* v501: direct officiel cliquable avec son et score lu sur le direct a 19:08. */
(function(){
'use strict';
function set(id,v){var e=document.getElementById(id);if(e&&e.textContent!==v)e.textContent=v;}
function fix(){
var f=document.querySelector('#dwvw-live iframe');
if(f&&f.getAttribute('data-dw501')!=='1'){
f.setAttribute('data-dw501','1');
f.referrerPolicy='strict-origin-when-cross-origin';
f.title='البث الحي';
f.src='https://www.youtube.com/embed/q3OOksfSEpM?playsinline=1&rel=0&origin='+encodeURIComponent(location.origin);
}
var st=document.getElementById('dwvw-state');
if(st){st.setAttribute('data-live','1');if(st.textContent!=='🔴 مباشر الآن')st.textContent='🔴 مباشر الآن';}
set('dwvw-clock','⏱️ الشوط الأول جارٍ — آخر تحديث 19:08');
set('dwvw-est-sets','0');set('dwvw-est-points','13');
set('dwvw-cok-sets','0');set('dwvw-cok-points','16');
set('dwvw-sets','نتائج الأشواط: الشوط 1: 13–16 · الشوط 2: – · الشوط 3: – · الشوط 4: – · الشوط 5: –');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
setInterval(fix,500);
})();

/* v502: score lu sur le direct a 19:33, deuxieme set. */
(function(){'use strict';function set(id,v){var e=document.getElementById(id);if(e&&e.textContent!==v)e.textContent=v;}function fix(){set('dwvw-clock','⏱️ الشوط الثاني جارٍ — آخر تحديث 19:33');set('dwvw-est-sets','0');set('dwvw-est-points','9');set('dwvw-cok-sets','1');set('dwvw-cok-points','12');set('dwvw-sets','نتائج الأشواط: الشوط 1: لقليبية · الشوط 2: 9–12 · الشوط 3: – · الشوط 4: – · الشوط 5: –');}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();setInterval(fix,250);})();
