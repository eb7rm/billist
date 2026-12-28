// Network first, with a saved copy for weak signal.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open("billist").then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
