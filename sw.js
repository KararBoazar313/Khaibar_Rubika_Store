const CACHE = "khaibar-rubika-v12";
const FILES = ["./", "./index.html", "./manifest.json", "./assets/khaibar-logo.svg", "./assets/khaibar-icon-192.png"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Fired by the browser's push service, including when no store tab is open.
self.addEventListener("push", event => {
  event.waitUntil((async () => {
    let payload = {};
    try {
      payload = event.data ? event.data.json() : {};
    } catch {
      payload = { body: event.data ? event.data.text() : "" };
    }

    const title = payload.title || "متجر خيبر";
    const options = {
      body: payload.body || "لديك تحديث جديد بخصوص طلبك.",
      icon: "./assets/khaibar-icon-192.png",
      badge: "./assets/khaibar-icon-192.png",
      tag: payload.tag || "khaibar-update",
      renotify: true,
      data: { url: payload.url || "./" }
    };

    await self.registration.showNotification(title, options);
  })());
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil((async () => {
    const scopeUrl = new URL(self.registration.scope);
    let targetUrl;
    try {
      targetUrl = new URL(event.notification.data?.url || "./", scopeUrl);
    } catch {
      targetUrl = scopeUrl;
    }
    // Never let notification data navigate outside this store's origin.
    if (targetUrl.origin !== scopeUrl.origin) targetUrl = scopeUrl;

    const windows = await self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    });
    for (const client of windows) {
      if ("focus" in client) {
        if ("navigate" in client) await client.navigate(targetUrl.href);
        return client.focus();
      }
    }
    return self.clients.openWindow(targetUrl.href);
  })());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request).then(response => {
      if (response.ok) {
        caches.open(CACHE).then(cache => cache.put(event.request, response.clone()));
      }
      return response;
    }).catch(() =>
      caches.match(event.request).then(cached => cached || caches.match("./index.html"))
    )
  );
});
