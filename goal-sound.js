/* v280 — Son « gooool » : application uniquement (chargé par index.html, pas par site.html).
   Joué automatiquement et uniquement quand l'Espérance marque.
   Le silence en fin de fichier est coupé à la lecture : on détecte le dernier
   échantillon audible et on arrête la lecture juste après. */
(function () {
  if (window.__ddGoalSound) return;
  var SRC = 'audio/goal-v3-a-goal-only.mp3?v=280';
  var ctx = null, buf = null, endSec = 0, loading = null, lastPlay = 0;

  function trimEnd(b) {
    var peak = 0, last = 0, ch, data, i, v;
    for (ch = 0; ch < b.numberOfChannels; ch++) {
      data = b.getChannelData(ch);
      for (i = 0; i < data.length; i++) { v = Math.abs(data[i]); if (v > peak) peak = v; }
    }
    var seuil = Math.max(0.01, peak * 0.02);
    for (ch = 0; ch < b.numberOfChannels; ch++) {
      data = b.getChannelData(ch);
      for (i = data.length - 1; i > last; i--) {
        if (Math.abs(data[i]) > seuil) { last = i; break; }
      }
    }
    /* +0,10 s de marge pour ne pas couper la fin de la voix, silence retiré. */
    return Math.min(b.duration, (last + 1) / b.sampleRate + 0.10);
  }

  function load() {
    if (loading) return loading;
    loading = fetch(SRC).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
      var AC = window.AudioContext || window.webkitAudioContext;
      var dec = ctx || (window.OfflineAudioContext ? new OfflineAudioContext(1, 1, 44100) : new AC());
      return dec.decodeAudioData(ab);
    }).then(function (b) { buf = b; endSec = trimEnd(b); }).catch(function () {});
    return loading;
  }

  function unlock() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!ctx && AC) { try { ctx = new AC(); } catch (e) {} }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(function () {});
    load();
  }
  ['pointerdown', 'touchend', 'keydown', 'click'].forEach(function (ev) {
    window.addEventListener(ev, unlock, { passive: true });
  });
  load(); /* précharge dès l'ouverture pour jouer sans délai au moment du but */

  function fallback() {
    try {
      var a = new Audio(SRC);
      a.volume = 1;
      var p = a.play();
      if (p && p.catch) p.catch(function () {});
      if (endSec > 0) setTimeout(function () { try { a.pause(); } catch (e) {} }, endSec * 1000);
    } catch (e) {}
  }

  function play() {
    if (!ctx || !buf) { fallback(); return; }
    var start = function () {
      try {
        var src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(ctx.destination);
        src.start(0, 0, endSec > 0 ? endSec : buf.duration); /* fin = silence coupé */
      } catch (e) { fallback(); }
    };
    if (ctx.state === 'suspended') ctx.resume().then(start).catch(fallback);
    else start();
  }

  /* Appelé uniquement pour un but de l'Espérance. Anti-doublon : le but peut
     être signalé par le terrain en direct et par l'événement live, une seule lecture. */
  window.__ddGoalSound = function () {
    var now = Date.now();
    if (now - lastPlay < 15000) return;
    lastPlay = now;
    unlock();
    load().then(play);
  };
  window.__ddGoalSoundInfo = function () {
    return { src: SRC, ready: !!buf, duration: buf ? buf.duration : 0, endSec: endSec };
  };
})();
