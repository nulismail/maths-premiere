// Vérifie les thèmes : images présentes et gardées hors ligne, pages branchées, contrastes lisibles (WCAG AA).
// Usage : node tests/themetest.js public
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const PUB = path.resolve(process.argv[2] || 'public');
const read = (f) => fs.readFileSync(path.join(PUB, f), 'utf8');
const errs = []; let n = 0;
const ok = (c, m) => { n++; if (!c) errs.push(m); };

// ---------- liste des thèmes (theme.js exécuté avec un faux navigateur)
const root = { dataset: {} }, w = { addEventListener() {}, dispatchEvent() {} };
const doc = { documentElement: root, querySelector: () => null, addEventListener() {} };
vm.runInNewContext(read('theme.js'), { window: w, document: doc, localStorage: { getItem: () => 'inconnu', setItem() {} }, CustomEvent: class {} });
const T = w.Theme;
ok(root.dataset.theme === 'clair', 'un thème inconnu doit retomber sur « clair »');
T.set('philo'); ok(root.dataset.theme === 'philo' && T.id === 'philo' && T.paper, 'Theme.set(philo)');
T.set('nimporte'); ok(T.id === 'philo', 'Theme.set doit ignorer un identifiant inconnu');

// ---------- pages et mode hors ligne
for (const p of ['appli.html', 'index.html']) {
  const h = read(p);
  ok(h.indexOf('theme.js') > 0 && h.indexOf('theme.js') < h.indexOf('app.css'), p + ' : theme.js doit être chargé avant app.css');
  ok(h.indexOf('theme.css') > h.indexOf('app.css'), p + ' : theme.css doit être chargé après app.css');
}
const css = read('theme.css'), sw = read('sw.js');
const files = vm.runInNewContext(sw.slice(sw.indexOf('const FILES'), sw.indexOf('const BASE')) + ';FILES');
const used = new Set([...css.matchAll(/url\((theme\/[\w.-]+)\)/g)].map((m) => m[1]));
for (const f of ['theme.js', 'theme.css', ...used]) ok(files.includes(f), f + ' absent de FILES (sw.js) : il manquerait hors connexion');
for (const f of files.filter((x) => x.startsWith('theme'))) ok(fs.existsSync(path.join(PUB, f)), f + ' : fichier introuvable');
const size = fs.readdirSync(path.join(PUB, 'theme')).reduce((s, f) => s + fs.statSync(path.join(PUB, 'theme', f)).size, 0);
ok(size < 600e3, `images des thèmes trop lourdes : ${Math.round(size / 1e3)} ko`);

// ---------- contrastes
const vars = (txt) => Object.fromEntries([...txt.matchAll(/(--[\w-]+):\s*([^;}]+)/g)].map((m) => [m[1], m[2].trim()]));
const block = (src, sel) => { const i = src.indexOf(sel + ' {'); if (i < 0) { errs.push('bloc introuvable : ' + sel); return {}; } return vars(src.slice(i, src.indexOf('}', i))); };
const hex = (V, v) => { let k = 0; while (/^var\(/.test(v) && k++ < 9) v = V[v.slice(4, -1)] || ''; v = v.trim(); if (/^#\w{3}$/.test(v)) v = '#' + [...v.slice(1)].map((c) => c + c).join(''); return /^#\w{6}$/.test(v) ? v : null; };
const lum = (h) => { const f = [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
function pairs(name, V, list) {
  for (const [fg, bg] of list) {
    const a = hex(V, `var(--${fg})`), b = hex(V, `var(--${bg})`);
    if (!a || !b) { errs.push(`${name} : --${fg} ou --${bg} n'est pas une couleur simple`); continue; }
    const r = ratio(a, b); ok(r >= 4.5, `${name} : --${fg} sur --${bg} = ${r.toFixed(2)} (il faut 4,5)`);
  }
}
const surfaces = ['bg', 'panel', 'surf', 'surf2', 'field', 'hover'];
const PAGE = [...['ink', 'ink2', 'muted'].flatMap((c) => surfaces.map((s) => [c, s])), ['ok', 'ok-soft'], ['ko', 'ko-soft'], ['warn', 'warn-soft'], ['on', 'accent'], ['accent-ink', 'accent-soft'], ['on', 'ds']];
const base = block(read('app.css'), ':root');
for (const t of T.LIST.filter((x) => x.id !== 'clair')) {
  const s = `[data-theme="${t.id}"]`, V = { ...base, ...block(css, s) };
  for (const l of ['ch2', 'ch3', 'ch4', 'ds']) pairs(`${t.id}/${l}`, { ...V, ...block(css, `${s}[data-lesson="${l}"]`) }, PAGE);
  pairs(`${t.id}/menus`, { ...V, ...block(css, `${s} :is(#mtop, #top, #nav, #navPanel, #menu)`) }, [...['ink', 'ink2', 'muted', 'accent-ink'].flatMap((c) => ['panel', 'surf', 'hover'].map((b) => [c, b])), ['on', 'accent'], ['accent-ink', 'accent-soft'], ['ok', 'ok-soft']]);
}
if (errs.length) { console.error(errs.map((e) => '✗ ' + e).join('\n')); process.exit(1); }
console.log(`Thèmes : ${T.LIST.length} thèmes, ${n} vérifications (contrastes, images, hors ligne) : tout est bon ✓`);
