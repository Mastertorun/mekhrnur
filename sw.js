// Работа без интернета. Своё берём из сети, а без связи из сохранённой копии. Фото и книги сюда не попадают: они лежат в памяти браузера.
const C = 'mekhrnur-27b', FILES = ['./', 'app.css', 'app.js', 'scenes.js', 'tpl.js', 'qr.js', 'gallery.js', 'words.js', 'geo.js', 'faces.js', 'theme.js', 'pwa.js', 'web.js', 'supabase.js', 'config.js', 'server.js', 'icons/icon-192.png'];
const LIBS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com', 'cdn.jsdelivr.net'];
let off = 0; // страница открылась из копии: остальные файлы тоже берём из копии, чтобы не смешать две версии
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => Promise.all(FILES.map(f => fetch(f, { cache: 'reload' }).then(r => r.ok && c.put(f, r)).catch(() => 0))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mekhrnur-') && x != C).map(x => caches.delete(x)))).then(() => clients.claim())));
const keep = async (q, r) => { if (r.ok || r.type == 'opaque') await (await caches.open(C)).put(q, r.clone()).catch(() => 0); return r; };
const hit = async (q, o) => (await caches.open(C)).match(q, o);
async function own(q) {
  const nav = q.mode == 'navigate', old = await hit(q, { ignoreSearch: true });
  if (!nav && old && Date.now() - off < 20000) return old;
  const net = fetch(q).then(r => keep(q, r));
  try {
    const r = await (nav && old ? Promise.race([net, new Promise((_, n) => setTimeout(n, 4000))]) : net);
    if (nav) off = 0;
    return r;
  } catch (e) { net.catch(() => 0); if (!old) throw e; if (nav) off = Date.now(); return old; }
}
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method != 'GET') return;
  if (u.origin == location.origin) e.respondWith(own(q));
  else if (LIBS.includes(u.hostname)) e.respondWith(hit(q).then(r => r || fetch(q).then(r => keep(q, r))));
});
