// Shoyumaru & Wasabiko offline support. Bump VERSION whenever the site changes.
const VERSION = 'sw-2026-12-30a';
const PRECACHE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "a_grammar.mp3", "a_kana.mp3", "a_kanji.mp3", "a_words.mp3", "apple-touch-icon.png", "book_payday_cover.jpg", "book_pudding_cover.jpg", "book_ramen_cover.jpg", "book_train_cover.jpg", "ic_grammar.png", "ic_kana.png", "ic_kanji.png", "ic_vocab.png", "icon-maskable-512.png", "learn_corner.png", "ptitle1.jpg", "ptitle2.jpg", "ptitle3.jpg", "ptitle4.jpg", "ptitle5.jpg", "ptitle6.jpg", "read_corner.png", "rtitle1.jpg", "rtitle2.jpg", "rtitle3.jpg", "rtitle4.jpg", "rtitle5.jpg", "rtitle6.jpg", "song_birthday_poster.jpg", "song_birthday_th.jpg", "song_makudonarudo_poster.jpg", "song_makudonarudo_th.jpg", "song_reindeer_poster.jpg", "song_reindeer_th.jpg", "songs_corner.png", "story_payday.jpg", "story_pudding.jpg", "story_ramen.jpg", "story_train.jpg", "tan_happy.png", "tan_nervous.png", "tan_proud.png", "tan_stretch.png", "title1.jpg", "title2.jpg", "title3.jpg", "title4.jpg", "title5.jpg", "title6.jpg", "ttitle1.jpg", "ttitle2.jpg", "ttitle3.jpg", "ttitle4.jpg", "ttitle5.jpg", "ttitle6.jpg", "was_amazed.png", "was_cry.png", "was_detective.png", "was_happy.png", "was_joy.png", "was_point.png", "watch_corner.png"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(PRECACHE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;           // Firebase, fonts: straight to network
  if (req.headers.has('range') || url.pathname.endsWith('.mp4')) return;        // videos stream online
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    // pages: newest version when online, saved copy when offline
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); return r; })
      .catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); } return r; })));
});
