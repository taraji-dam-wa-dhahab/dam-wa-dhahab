// دم وذهب — تخزين دون إنترنت، والصفحة من المخزن فورًا مع تحديث في الخلفية حتى لا تظهر شاشة سوداء عند الفتح
const CACHE = "dam-wa-dhahab-v390";
const SHELL = ["./?dw_refresh=390", "./index.html?dw_refresh=390", "./site.html", "./site.html?dw_refresh=390", "./goal-sound.js?v=280", "./audio/goal-v3-a-goal-only.mp3?v=280", "./live-pitch.js?v=357", "./manifest.webmanifest", "./privacy.html", "./images/app-qr-pro.png", "./images/site-qr-pro.png", "./images/facebook-qr-pro.png", "./images/youtube-qr-pro.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png", "./images/opening-bg.jpg", "./images/app-bg.jpg"];

self.addEventListener("install", (event) => {
  /* v280: automatic update, no manual banner. skipWaiting at once so
     tell the user «تحديث جديد ★» and install it from inside when they
     press «ثبّت الآن» (or the refresh button). */
  event.waitUntil(
    caches.open(CACHE).then((cache) => Promise.allSettled(SHELL.map((u) => fetch(u, {cache: "reload"}).then((r) => { if (r && r.ok) return cache.put(u, r); })))).then(() => self.skipWaiting())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "DW_SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => {
        /* v143: navigation preload starts the network fetch in parallel
           with service-worker startup instead of after it. */
        if (self.registration.navigationPreload) {
          return self.registration.navigationPreload.enable().catch(() => {});
        }
      })
      .then(() => self.clients.claim()).then(() => self.clients.matchAll({type: "window"})).then((cs) => Promise.allSettled(cs.filter((c) => c.url.indexOf("dw_refresh=390") < 0).map((c) => c.navigate("./?dw_refresh=390"))))
  );
});

function isPageRequest(req, url) {
  return /* v311: only the app page uses the cached index; site.html and privacy.html load themselves */
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("/index.html");
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // البث والروابط الخارجية من الشبكة مباشرة
  // v126: sw.js نفسه من الشبكة مباشرة دائمًا، حتى يرى فحص النسخة أحدث كاش فورًا ولا يرجع بنسخة مخزنة قديمة
  if (url.pathname.endsWith("/sw.js") || url.pathname.endsWith("/apk-version.json")) return; // v129: فحص نسخة APK من الشبكة دائمًا
  // الصوت والفيديو وطلبات النطاق (Range) من الشبكة مباشرة: اعتراضها وتخزينها يكسر التشغيل في بعض المتصفحات
  if (req.headers.has("range") || req.destination === "audio" || req.destination === "video" ||
      (/\.(mp3|m4a|ogg|wav|mp4|webm)$/i.test(url.pathname) && !url.pathname.endsWith("/audio/goal-v3-a-goal-only.mp3"))) return;

  if (isPageRequest(req, url)) {
    /* v143: cache-first for the page itself. Network-first made every
       cold open wait for the full page download before first paint,
       which showed as a brief black screen (native splash already gone,
       WebView still blank). Now the cached page paints instantly and the
       network copy refreshes the cache in the background; a newer
       version still surfaces through the in-app «تحديث جديد» banner. */
    const network = (async () => {
      let res = null;
      try { res = await event.preloadResponse; } catch (e) { res = null; }
      if (!res || !res.ok) {
        res = await fetch(req.url, { cache: "no-store", credentials: "same-origin" });
      }
      if (res && res.ok) {
        const copy = res.clone();
        const cache = await caches.open(CACHE);
        await cache.put("./index.html", copy);
      }
      return res;
    })();
    event.waitUntil(network.catch(() => {}));
    /* An explicit in-app update/refresh (dw_refresh) must land on the
       newest page, so it stays network-first with cache fallback. */
    if (true) { /* v390 network-first page, cache fallback */
      event.respondWith(network.catch(() =>
        caches.match("./index.html", { ignoreSearch: true })));
      return;
    }
    event.respondWith(
      caches.match("./index.html", { ignoreSearch: true })
        .then((cached) => cached || network)
    );
    return;
  }

  // بقية الملفات: المخزن أولًا مع تحديث في الخلفية
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) return client.focus();
      }
      return self.clients.openWindow("./");
    })
  );
});
