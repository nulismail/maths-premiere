// Essai local de la version en ligne : sert _site/ sous /maths-premiere/, comme GitHub Pages.
// Usage : node tools/build-pages.js && node tools/serve-pages.js   → http://localhost:8774/maths-premiere/
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const SITE = path.resolve(__dirname, '..', '_site'), BASE = '/maths-premiere/', PORT = +process.env.PORT || 8774;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith(BASE)) { res.writeHead(302, { Location: BASE }); return res.end(); }
  let f = path.join(SITE, p.slice(BASE.length));
  if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  fs.readFile(f, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('404'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'max-age=600' });
    res.end(data);
  });
}).listen(PORT, () => console.log(`Version en ligne (essai) : http://localhost:${PORT}${BASE}`));
