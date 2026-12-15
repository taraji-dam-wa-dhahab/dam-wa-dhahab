// دم وذهب — تخزين دون إنترنت، والصفحة من الشبكة أولًا حتى تصل التحديثات فورًا
const CACHE = "dam-wa-dhahab-v133";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./privacy.html", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png", "./images/opening-bg.jpg", "./images/app-bg.jpg"];

self.addEventListener("install", (event) => {
  /* v126: do NOT skipWaiting here. The new version waits so the app can
     tell the user «تحديث جديد ★» and install it from inside when they
     press «ثبّت الآن» (or the refresh button). */
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL))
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
      .then(() => self.clients.claim())
  );
});

function isPageRequest(req, url) {
  return req.mode === "navigate" ||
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
      /\.(mp3|m4a|ogg|wav|mp4|webm)$/i.test(url.pathname)) return;

  if (isPageRequest(req, url)) {
    // network-first للصفحة: أحدث نسخة دائمًا، والتخزين احتياطي دون إنترنت فقط
    event.respondWith(
      fetch(req.url,{cache:"no-store",credentials:"same-origin"})
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html", { ignoreSearch: true }))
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
