self.addEventListener("install", function(event) {
  event.waitUntil(
    caches.open("sobriety-app").then(function(cache) {
      return cache.addAll([
        "index.html",
        "manifest.json",
        "icon.png"
      ]);
    })
  );
});
