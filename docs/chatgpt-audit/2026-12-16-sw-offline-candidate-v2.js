// [ChatGPT] 2026-12-16 — offline candidate v2; isolated, NOT deployed.
// Based on main 0a563cedb7fb49cb04ed22e3321f8d9e228f12c5, sw.js blob 5899b4c301945f84cffa199b6112442999f2db19.
// Preserve this list from PWA 162. Before a production release: rebase list, bump asset version and switch audit cache namespace deliberately.
const ASSET_VERSION = '162';
const VERSION = 'kf-pwa-audit-162-v2';
const OWN_CACHE = /^kf-pwa-audit-\d+-v\d+$/;
const FILES = ['./', 'index.html', 'privacy.html', 'styles.css', 'fonts.css', 'fonts/fredoka-latin.woff2', 'fonts/fredoka-latin-ext.woff2', 'fonts/nunito-latin.woff2', 'fonts/nunito-latin-ext.woff2', 'i18n.js', 'signs.js', 'signs-b3.js', 'signs-b7.js', 'signs-official.js', 'signs-b11.js', 'marks-b12.js', 'signs-b14.js', 'signs-b15.js', 'signs-b17.js', 'questions.js', 'questions-b1.js', 'questions-b2.js', 'questions-b3.js', 'questions-b4.js', 'questions-b5.js', 'questions-b6.js', 'questions-b7.js', 'questions-b8.js', 'questions-b9.js', 'questions-b10.js', 'questions-b11.js', 'questions-b12.js', 'questions-b13.js', 'questions-b14.js', 'questions-b15.js', 'questions-b16.js', 'questions-b17.js', 'questions-b18.js', 'questions-b19.js', 'questions-b20.js', 'questions-b21.js', 'questions-b22.js', 'questions-b23.js', 'questions-b24.js', 'questions-b25.js', 'questions-b26.js', 'questions-b27.js', 'questions-b28.js', 'questions-b29.js', 'questions-b30.js', 'questions-b31.js', 'questions-b32.js', 'questions-b33.js', 'questions-b34.js', 'questions-photos.js', 'photos/mv120.jpg', 'photos/mve4.jpg', 'photos/mvpafart.jpg', 'photos/rbtorp.jpg', 'photos/rbvast.jpg', 'photos/gravel.jpg', 'photos/huvudled.jpg', 'photos/kisa.jpg', 'photos/level.jpg', 'photos/levelq.jpg', 'photos/moose.jpg', 'photos/roadworks.jpg', 'photos/slush.jpg', 'photos/snowpole.jpg', 'photos/wintercurve.jpg', 'photos/svag.jpg', 'photos/korsning.jpg', 'photos/raddning.jpg', 'photos/hornsgatan.jpg', 'photos/pdatum.jpg', 'photos/pavgift.jpg', 'photos/pskola.jpg', 'photos/plast.jpg', 'photos/pstopp.jpg', 'photos/ppaav.jpg', 'photos/pcykel.jpg', 'photos/ptaxi.jpg', 'photos/pvand.jpg', 'photos/phandi.jpg', 'photos/putryck.jpg', 'photos/pzebra.jpg', 'photos/pgrind.jpg', 'photos/pkudde.jpg', 'photos/pbussgang.jpg', 'photos/ptillstand.jpg', 'photos/pcykov.jpg', 'photos/pledcykel.jpg', 'photos/psidvind.jpg', 'photos/pmc.jpg', 'photos/ptid4.jpg', 'photos/ptid30.jpg', 'photos/pavgalla.jpg', 'areas.js', 'theory.js', 'theory-deep.js', 'scenes.js', 'scenes2.js', 'videos2.js', 'videos3.js', 'videos4.js', 'questions-scenes.js',
  'laws.js', 'firebase-config.js', 'core.js', 'sfx.js', 'home.js', 'learn.js', 'play.js', 'family.js', 'boost.js', 'boost.css', 'simple.js', 'simple2.js', 'help.js', 'inbox.js', 'legal.js', 'trust.js', 'install.js', 'credits.html', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/logo-mark.png', 'icons/logo-full.png'];

const SCOPE = new URL(self.registration.scope);
const PRECACHED = new Set(FILES.map(path => new URL(path, SCOPE).href));
const SHELL = new URL('index.html', SCOPE).href;
const STATIC_DESTINATIONS = new Set(['script', 'style', 'image', 'font', 'manifest', 'worker', 'audio', 'video']);

function inScope(url) {
  return url.origin === SCOPE.origin && url.pathname.startsWith(SCOPE.pathname);
}
function externalAsset(url) {
  return url.protocol === 'https:' &&
    (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com' ||
      (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')));
}
function canonicalAsset(url) {
  const clean = new URL(url.href);
  clean.search = '';
  clean.hash = '';
  // Only release-version query can reuse an unversioned precache entry.
  if (url.search && (url.searchParams.size !== 1 || url.searchParams.get('v') !== ASSET_VERSION)) return null;
  return PRECACHED.has(clean.href) ? clean.href : null;
}
function usable(response, request) {
  if (!response || !response.ok || response.status !== 200 || response.type === 'opaque' || response.redirected) return false;
  const type = (response.headers.get('content-type') || '').toLowerCase();
  // Never save an HTML page in place of a non-navigation resource.
  return request.mode === 'navigate' || !type.includes('text/html');
}
async function openCache() {
  try { return await caches.open(VERSION); } catch (_) { return null; }
}
async function match(cache, key) {
  if (!cache || !key) return undefined;
  try { return await cache.match(key); } catch (_) { return undefined; }
}
async function save(cache, request, response) {
  if (!cache || !usable(response, request)) return;
  try { await cache.put(request, response.clone()); } catch (_) { /* online use still works */ }
}
async function fallback(cache, request, canonical, navigation) {
  const exact = await match(cache, request);
  if (usable(exact, request)) return exact;
  const precached = await match(cache, canonical);
  if (usable(precached, request)) return precached;
  if (navigation) {
    const shell = await match(cache, SHELL);
    if (usable(shell, request)) return shell;
  }
  return undefined;
}
function offlineUnavailable() {
  return new Response('Offline resource unavailable', {status: 503, headers: {'Content-Type':'text/plain'}});
}
self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => OWN_CACHE.test(key) && key !== VERSION)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  const navigation = request.mode === 'navigate';
  const canonical = canonicalAsset(url);
  if (inScope(url) && (navigation || canonical || STATIC_DESTINATIONS.has(request.destination))) {
    event.respondWith((async () => {
      const cache = await openCache();
      let response;
      try {
        response = await fetch(request, {cache:'no-cache'});
      } catch (_) {
        return (await fallback(cache, request, canonical, navigation)) || offlineUnavailable();
      }
      if (usable(response, request)) {
        await save(cache, request, response);
        return response;
      }
      if (response.status >= 500 || (response.ok && response.status === 200)) {
        return (await fallback(cache, request, canonical, navigation)) || response;
      }
      // Preserve actual 4xx status, redirects and partial responses.
      return response;
    })());
  } else if (externalAsset(url)) {
    event.respondWith((async () => {
      const cache = await openCache();
      const saved = await match(cache, request);
      if (usable(saved, request)) return saved;
      try {
        const response = await fetch(request);
        await save(cache, request, response);
        return response;
      } catch (_) {
        return offlineUnavailable();
      }
    })());
  }
});
