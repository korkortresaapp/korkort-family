// [ChatGPT] 2026-12-16 — isolated candidate, not deployed. Source blob 5899b4c301945f84cffa199b6112442999f2db19
// Körkort Family: funciona sin conexión. Cambia VERSION cada vez que publiques cambios, y el mismo número en los ?v= de index.html.
const VERSION = 'kf-pwa-162';
const FILES = ['./', 'index.html', 'privacy.html', 'styles.css', 'fonts.css', 'fonts/fredoka-latin.woff2', 'fonts/fredoka-latin-ext.woff2', 'fonts/nunito-latin.woff2', 'fonts/nunito-latin-ext.woff2', 'i18n.js', 'signs.js', 'signs-b3.js', 'signs-b7.js', 'signs-official.js', 'signs-b11.js', 'marks-b12.js', 'signs-b14.js', 'signs-b15.js', 'signs-b17.js', 'questions.js', 'questions-b1.js', 'questions-b2.js', 'questions-b3.js', 'questions-b4.js', 'questions-b5.js', 'questions-b6.js', 'questions-b7.js', 'questions-b8.js', 'questions-b9.js', 'questions-b10.js', 'questions-b11.js', 'questions-b12.js', 'questions-b13.js', 'questions-b14.js', 'questions-b15.js', 'questions-b16.js', 'questions-b17.js', 'questions-b18.js', 'questions-b19.js', 'questions-b20.js', 'questions-b21.js', 'questions-b22.js', 'questions-b23.js', 'questions-b24.js', 'questions-b25.js', 'questions-b26.js', 'questions-b27.js', 'questions-b28.js', 'questions-b29.js', 'questions-b30.js', 'questions-b31.js', 'questions-b32.js', 'questions-b33.js', 'questions-b34.js', 'questions-photos.js', 'photos/mv120.jpg', 'photos/mve4.jpg', 'photos/mvpafart.jpg', 'photos/rbtorp.jpg', 'photos/rbvast.jpg', 'photos/gravel.jpg', 'photos/huvudled.jpg', 'photos/kisa.jpg', 'photos/level.jpg', 'photos/levelq.jpg', 'photos/moose.jpg', 'photos/roadworks.jpg', 'photos/slush.jpg', 'photos/snowpole.jpg', 'photos/wintercurve.jpg', 'photos/svag.jpg', 'photos/korsning.jpg', 'photos/raddning.jpg', 'photos/hornsgatan.jpg', 'photos/pdatum.jpg', 'photos/pavgift.jpg', 'photos/pskola.jpg', 'photos/plast.jpg', 'photos/pstopp.jpg', 'photos/ppaav.jpg', 'photos/pcykel.jpg', 'photos/ptaxi.jpg', 'photos/pvand.jpg', 'photos/phandi.jpg', 'photos/putryck.jpg', 'photos/pzebra.jpg', 'photos/pgrind.jpg', 'photos/pkudde.jpg', 'photos/pbussgang.jpg', 'photos/ptillstand.jpg', 'photos/pcykov.jpg', 'photos/pledcykel.jpg', 'photos/psidvind.jpg', 'photos/pmc.jpg', 'photos/ptid4.jpg', 'photos/ptid30.jpg', 'photos/pavgalla.jpg', 'areas.js', 'theory.js', 'theory-deep.js', 'scenes.js', 'scenes2.js', 'videos2.js', 'videos3.js', 'videos4.js', 'questions-scenes.js',
  'laws.js', 'firebase-config.js', 'core.js', 'sfx.js', 'home.js', 'learn.js', 'play.js', 'family.js', 'boost.js', 'boost.css', 'simple.js', 'simple2.js', 'help.js', 'inbox.js', 'legal.js', 'trust.js', 'install.js', 'credits.html', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/logo-mark.png', 'icons/logo-full.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === location.origin) {
    // Red primero, sin la caché HTTP del navegador (para ver cambios), caché propia si no hay conexión.
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try {
        const response = await fetch(e.request, { cache: 'no-cache' });
        if (response.ok && response.status !== 206) {
          try { await cache.put(e.request, response.clone()); } catch (_) { /* network response remains usable */ }
        }
        if (response.status < 500) return response;
        return (await cache.match(e.request, { ignoreSearch: true })) || response;
      } catch (_) {
        const saved = await cache.match(e.request, { ignoreSearch: true });
        if (saved) return saved;
        if (e.request.mode === 'navigate') {
          const shell = await cache.match('index.html');
          if (shell) return shell;
        }
        return new Response('Offline resource unavailable', { status: 503, headers: { 'Content-Type': 'text/plain' } });
      }
    })());
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/'))) {
    // Tipografías y librería de Firebase: caché primero.
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const c = res.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return res; })));
  }
});
