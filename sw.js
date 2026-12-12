/* SİRÂC service worker: uygulama kabuğu önbellekte, API yanıtları ağdan (çevrimdışıysa önbellekten).
   Videolar ve parçalı (Range) istekler önbelleğe alınmaz: 206 yanıtı Cache API'ye yazılamaz ve
   büyük MP4'ler telefon depolamasını gereksiz doldurur. */
const V = "sirac-v1796610000";
const SHELL = ["./", "index.html", "css/app.css?v=1796610000", "js/data.js?v=1796610000", "js/store.js?v=1796610000", "js/api.js?v=1796610000", "js/scenes.js?v=1796610000", "js/video.js?v=1796610000", "js/app.js?v=1796610000", "icon.png", "img/hero.jpg", "img/icon-512.png", "manifest.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x !== V + "-ext").map(x => caches.delete(x)))).then(() => self.clients.claim())); });
const put = (name, req, res) => { if (res && res.status === 200) { const c = res.clone(); caches.open(name).then(x => x.put(req, c)).catch(() => { }); } return res; };
self.addEventListener("fetch", e => {
  const req = e.request; const u = new URL(req.url);
  if (req.method !== "GET" || req.headers.has("range")) return;
  if (u.origin === location.origin) {
    if (/\/videos\/|\.(mp4|webm)$/i.test(u.pathname)) return; // video: doğrudan ağ
    e.respondWith(fetch(req, { cache: "no-cache" }).then(r => put(V, req, r)).catch(() => caches.match(req).then(r => r || (req.mode === "navigate" ? caches.match("index.html") : Response.error()))));
  } else if (/alquran\.cloud|jsdelivr\.net|raw\.githubusercontent\.com|raw\.githubusercontent\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host)) {
    e.respondWith(fetch(req).then(r => put(V + "-ext", req, r)).catch(() => caches.match(req).then(r => r || Response.error())));
  }
});
