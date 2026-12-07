/* Keeps the app shell on the phone so it opens instantly, even on a bad signal,
   and shows push notifications (Firebase Cloud Messaging). */
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js", "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
firebase.initializeApp({apiKey: "AIzaSyD7fXPzetnOtNxOhqaTlxmbnHS0vy8mDcM", authDomain: "milarchi-tracker.firebaseapp.com", projectId: "milarchi-tracker", storageBucket: "milarchi-tracker.firebasestorage.app", messagingSenderId: "623228114693", appId: "1:623228114693:web:5f9251a3f590c89c0ac96c"});
firebase.messaging();

const V = "mt-v2", SHELL = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "logo/mil.png", "logo/milk.png", "logo/s316.png"];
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
