/* SİRÂC service worker: uygulama kabuğu önbellekte, API yanıtları ağdan (çevrimdışıysa önbellekten) */
const V = "sirac-v1796452232";
const SHELL = ["./", "index.html", "css/app.css?v=1796452232", "js/data.js?v=1796452232", "js/store.js?v=1796452232", "js/api.js?v=1796452232", "js/scenes.js?v=1796452232", "js/video.js?v=1796452232", "js/app.js?v=1796452232", "icon.png", "img/hero.jpg", "img/icon-512.png", "manifest.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (u.origin === location.origin) {
    e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
  } else if (/alquran\.cloud|jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host)) {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V + "-ext").then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request)));
  }
});
