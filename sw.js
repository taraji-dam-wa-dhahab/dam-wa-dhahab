/* dw-sw-720: one stable version, network-first navigation, no cache race, no client navigate */
const CACHE='dam-wa-dhahab-v733';
const CORE=['./index.html?v=730','./community.html?v=730','./member.html?v=730','./hub.html?v=730','./profile.html?v=730','./fan-rank.html?v=730','./dw-touch-691.js?v=730','./dw-account-678.js?v=730','./dw-topnav.js?v=730','./royal-identity.css?v=730','./royal-home.js?v=730','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})());});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{try{const fresh=await fetch(r,{cache:'no-store'});const c=await caches.open(CACHE);c.put('./index.html?v=730',fresh.clone());return fresh;}catch(_){return (await caches.match('./index.html?v=730'))||Response.error();}})());return;}
 if(/\.(?:html|js|css|json|webmanifest)$/.test(u.pathname)){e.respondWith(fetch(r,{cache:'no-store'}).then(async res=>{const c=await caches.open(CACHE);c.put(r,res.clone());return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));return;}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(async res=>{const c=await caches.open(CACHE);c.put(r,res.clone());return res;})));});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{};}catch(_){}e.waitUntil(self.registration.showNotification(d.title||'دم وذهب',{body:d.body||'خبر جديد من دم وذهب',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow((e.notification.data&&e.notification.data.url)||'./'));});
