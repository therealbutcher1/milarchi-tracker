/* Keeps the app shell on the phone so it opens instantly, even on a bad signal,
   and shows push notifications sent through Firebase Cloud Messaging (data messages). */
const V = "mt-v14", SHELL = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "logo/mil.png", "logo/milk.png", "logo/s316.png", "studio-poster.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (e.request.mode === "navigate" || u.pathname.endsWith(".html")) {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put("index.html", c)); return r; }).catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
/* Always show the notification, whether the app is open or not (iPhone requires one per push). */
self.addEventListener("push", e => {
  let p = {}; try { p = e.data ? e.data.json() : {}; } catch (x) { p = {data: {body: e.data ? e.data.text() : ""}}; }
  const d = p.data || {}, n = p.notification || {};
  const title = d.title || n.title || "MILarchi Tracker", body = d.body || n.body || "";
  const link = d.link || (p.fcmOptions && p.fcmOptions.link) || "./";
  e.waitUntil(self.registration.showNotification(title, {body, icon: "icon-192.png", badge: "icon-192.png", data: {link}, tag: d.tag || undefined}));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const link = (e.notification.data && e.notification.data.link) || "./";
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(cs => {
    for (const c of cs) { if ("focus" in c) { c.navigate(link).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(link);
  }));
});
