// Garde une copie de l'app dans le téléphone pour l'ouvrir sans réseau
const CACHE = "espagnol-v1";
const FICHIERS = ["./", "index.html", "manifest.json", "icone-192.png", "icone-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)));
});

// On sert la copie tout de suite, puis on la met à jour si le réseau répond
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const copie = await c.match(e.request);
    const reseau = fetch(e.request).then(r => {
      if (r.ok) c.put(e.request, r.clone());
      return r;
    });
    if (copie) { e.waitUntil(reseau.catch(() => {})); return copie; }
    return reseau;
  }));
});
