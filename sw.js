// 離線用：自家檔案「先網路、失敗用快取」，CDN 資源「先快取」。資料 (POST) 不經過這裡。
const CACHE = "pr6-shell-v1";
const SHELL = ["./", "index.html", "app.js", "sync.js", "extra.js", "config.js", "manifest.json"];
const CDN = [
  "https://cdn.tailwindcss.com/",
  "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js"
];
const CDN_HOSTS = ["cdn.tailwindcss.com", "cdn.sheetjs.com", "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(SHELL);
    await Promise.all(CDN.map(u => fetch(u, { mode: "no-cors" }).then(r => c.put(u, r)).catch(() => {})));
    await self.skipWaiting();
  }));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const keep = res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy));
    return res;
  };
  if (CDN_HOSTS.includes(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(keep)));
  } else if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => (res.ok ? keep(res) : res)).catch(() => caches.match(req).then(hit => hit || caches.match("index.html"))));
  }
});
