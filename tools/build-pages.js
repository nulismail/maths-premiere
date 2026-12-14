// Prépare le site en ligne (GitHub Pages) dans _site/ à partir de public/.
// - on garde l'appli autonome (appli.html) : la page d'accueil redirige vers elle ;
// - la page PC (index.html + app.js) et la tablette S Pen (pad.*) ont besoin du serveur du PC : non publiées ;
// - KaTeX est copié depuis node_modules (polices woff2 seulement) ;
// - la VERSION du service worker est tamponnée avec le commit : chaque mise en ligne met à jour l'appli sur le téléphone.
// Usage : node tools/build-pages.js   (après npm ci)
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), PUB = path.join(ROOT, 'public'), OUT = path.join(ROOT, '_site');
const KATEX = path.join(ROOT, 'node_modules', 'katex', 'dist');
const SKIP = new Set(['index.html', 'app.js', 'pad.html', 'pad.js', 'manifest.webmanifest']);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'katex', 'contrib'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'katex', 'fonts'), { recursive: true });

for (const f of fs.readdirSync(PUB)) {
  if (SKIP.has(f) || fs.statSync(path.join(PUB, f)).isDirectory()) continue;
  fs.copyFileSync(path.join(PUB, f), path.join(OUT, f));
}
fs.cpSync(path.join(PUB, 'theme'), path.join(OUT, 'theme'), { recursive: true }); // images des thèmes
for (const f of ['katex.min.css', 'katex.min.js', 'contrib/auto-render.min.js']) fs.copyFileSync(path.join(KATEX, f), path.join(OUT, 'katex', f));
for (const f of fs.readdirSync(path.join(KATEX, 'fonts'))) if (f.endsWith('.woff2')) fs.copyFileSync(path.join(KATEX, 'fonts', f), path.join(OUT, 'katex', 'fonts', f));

// chaque fichier gardé hors ligne par le service worker doit exister
const sw = fs.readFileSync(path.join(OUT, 'sw.js'), 'utf8');
const files = [...sw.matchAll(/'([\w./-]+\.(?:html|css|js|svg|png|webmanifest))'/g)].map((m) => m[1]).filter((f) => f !== 'sw.js');
const fonts = [...sw.match(/\[('AMS-Regular'[\s\S]*?)\]\.map/)[1].matchAll(/'([\w-]+)'/g)].map((m) => `katex/fonts/KaTeX_${m[1]}.woff2`);
const imgs = [...sw.match(/\[('augustin'[\s\S]*?)\]\.map/)[1].matchAll(/'([\w-]+)'/g)].map((m) => `theme/philo-${m[1]}.webp`);
const missing = [...files, ...fonts, ...imgs].filter((f) => !fs.existsSync(path.join(OUT, f)));
if (missing.length) { console.error('Fichiers manquants pour le mode hors ligne : ' + missing.join(', ')); process.exit(1); }

// version du service worker = commit (sinon la date) : le téléphone recharge sa copie à chaque mise en ligne
const stamp = (process.env.GITHUB_SHA || '').slice(0, 8) || new Date().toISOString().replace(/\D/g, '').slice(0, 12);
const sw2 = sw.replace(/const VERSION = '[^']*';/, `const VERSION = 'maths-appli-${stamp}';`);
if (sw2 === sw) { console.error('VERSION introuvable dans sw.js'); process.exit(1); }
fs.writeFileSync(path.join(OUT, 'sw.js'), sw2);

// accueil : redirige vers l'appli (en gardant #… pour les liens directs vers un exercice)
fs.writeFileSync(path.join(OUT, 'index.html'), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Maths 1ère — Entraînement</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>location.replace('appli.html' + location.search + location.hash);</script>
<meta http-equiv="refresh" content="0; url=appli.html">
</head><body style="font-family:system-ui;padding:24px"><a href="appli.html">Ouvrir l'appli d'entraînement</a></body></html>
`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

const count = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? count(path.join(d, e.name)) : 1), 0);
console.log(`_site prêt : ${count(OUT)} fichiers, service worker ${sw2.match(/VERSION = '([^']*)'/)[1]}`);
