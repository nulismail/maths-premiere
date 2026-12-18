// Service worker de l'appli téléphone : garde une copie de l'appli pour qu'elle marche sans PC ni internet.
// Réseau d'abord (le site en ligne ou le PC donnent toujours la dernière version), sinon la copie gardée.
// Chemins RELATIFS : marche en local (http://PC:8770/appli.html) comme sur GitHub Pages (…/maths-premiere/appli.html).
// ⚠️ Change VERSION à chaque mise à jour du site : c'est ce qui fait recharger la copie gardée sur le téléphone.
'use strict';
const VERSION = 'maths-appli-v5';
const FILES = [
  'appli.html', 'appli.css', 'app.css', 'appli.js', 'exos.js', 'ink.js', 'padinput.js', 'localhub.js',
  'mathcheck.js', 'lecons.js', 'problems.js', 'ch2.js', 'ch2-pb.js', 'ch4.js', 'ch4-pb.js', 'ds.js', 'gen.js', 'calc.js', 'cours-ch2.js', 'cours-ch3.js', 'cours-ch4.js', 'cours-ds.js', 'graph.js', 'cours.js',
  'theme.js', 'theme.css', ...['augustin', 'dispute', 'thomas', 'plume', 'coeur', 'livre', 'papyrus', 'signes'].map((f) => `theme/philo-${f}.webp`), 'theme/philo-dechire.svg',
  'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'appli.webmanifest',
  'katex/katex.min.css', 'katex/katex.min.js', 'katex/contrib/auto-render.min.js',
  ...['AMS-Regular', 'Caligraphic-Bold', 'Caligraphic-Regular', 'Fraktur-Bold', 'Fraktur-Regular', 'Main-Bold', 'Main-BoldItalic', 'Main-Italic', 'Main-Regular',
    'Math-BoldItalic', 'Math-Italic', 'SansSerif-Bold', 'SansSerif-Italic', 'SansSerif-Regular', 'Script-Regular',
    'Size1-Regular', 'Size2-Regular', 'Size3-Regular', 'Size4-Regular', 'Typewriter-Regular'].map((f) => `katex/fonts/KaTeX_${f}.woff2`),
];
const BASE = new URL('./', self.location.href).href; // dossier du service worker
const CORE = FILES.map((f) => BASE + f);
const KEEP = new Set(CORE);
const APP = BASE + 'appli.html';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(BASE) || url.href.startsWith(BASE + 'api/')) return;
  const key = url.origin + url.pathname;
  const isPage = req.mode === 'navigate';
  // Seule l'appli autonome est gardée ; la page PC et la tablette du PC (/pad) n'ont de sens qu'avec le serveur.
  if (!KEEP.has(key) && !isPage) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    try {
      // revalide auprès du serveur : jamais de vieille version en cache HTTP (une navigation ne peut pas recevoir d'options)
      const res = await (isPage ? fetch(req) : fetch(req, { cache: 'no-cache' }));
      if (res.ok && KEEP.has(key)) cache.put(key, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(key);
      if (hit) return hit;
      if (isPage) { const app = await cache.match(APP); if (app) return app; }
      throw err;
    }
  })());
});
