// Auto-test des banques d'exercices : chaque réponse attendue doit être acceptée par MathCheck,
// chaque piège refusé, les tableaux bien formés, les identifiants uniques.
// Usage : node selftest.js <dossier public>
const fs = require('fs'), path = require('path'), vm = require('vm');
const PUB = process.argv[2];
const win = {};
win.window = win;
const ctx = vm.createContext(win);
for (const f of ['mathcheck.js', 'lecons.js', 'problems.js', 'ch2.js', 'ch2-pb.js', 'ch4.js', 'ch4-pb.js', 'ds.js', 'gen.js']) {
  const p = path.join(PUB, f);
  if (!fs.existsSync(p)) { console.log('(absent) ' + f); continue; }
  vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f });
}
const MC = win.MathCheck, P = win.PROBLEMS, C = win.CATEGORIES, LS = win.LESSONS;
let errs = 0, n = 0;
const bad = (m) => { errs++; console.log('✗ ' + m); };
// Recherche par numéro, page et mot
const find = (q, l) => { const r = win.Lecons.search(q, l); return (r.near ? '~' : '') + r.list.map((p) => p.id).join(' '); };
const a137 = find('137', 'ch4');
[[/^v4-/.test(a137) && a137.includes('v4-i3') && a137.includes('v4-s1'), 'n° 137'], [['n° 137', 'ex 137', 'n°137 p. 163'].every((q) => find(q, 'ch4') === a137) && find('ch4 137') === a137, 'façons d\'écrire'],
  [/\bv4-vf1\b/.test(find('75', 'ch4')), 'intervalle « 74 à 76 »'], [find('p. 163', 'ch4').includes('v4-p1'), 'page'], [find('143', 'ch4') === 'v4-n1', 'n° 143'], [find('9999', 'ch4') === '~', 'numéro absent'],
  [find('Lorenz') === 'v4-c1', 'mot'], [find('1', 'ds').startsWith('~'), 'numéros de DS ignorés'], [find('', 'ch4') === '', 'vide']].forEach((t) => { if (!t[0]) bad('recherche : ' + t[1]); });
// Suites : chaque numéro du manuel (13 à 163, p. 72 à 103) doit avoir au moins un exercice du même type
for (let k = 13; k <= 163; k++) { const r = win.Lecons.search('n° ' + k, 'ch2'); if (r.near || !r.list.length) bad('Suites : aucun exercice pour le n° ' + k); }
if (!find('p. 103', 'ch2').includes('s2-p18') || !find('134', 'ch2').includes('s2-p8')) bad('recherche Suites');
const ids = new Set(), cids = new Set();
for (const c of C) { if (cids.has(c.id)) bad('catégorie en double ' + c.id); cids.add(c.id); if (!LS.some((l) => l.id === c.lesson)) bad('leçon inconnue ' + c.lesson); }
for (const c of C) if (!P.some((p) => p.cat === c.id)) bad('catégorie vide ' + c.id);
const input = (a) => (a.type === 'point' ? '(' + a.v.join(' ; ') + ')' : a.type === 'set' ? a.v.join(' ; ') : a.v);
for (const p of P) {
  if (ids.has(p.id)) bad('id en double ' + p.id); ids.add(p.id);
  if (!cids.has(p.cat)) bad(p.id + ' : catégorie inconnue ' + p.cat);
  if (![1, 2, 3].includes(p.level)) bad(p.id + ' : niveau');
  if (!p.title || !p.qs || !p.qs.length) bad(p.id + ' : titre/questions');
  p.qs.forEach((q, qi) => (q.ans || []).forEach((a, ai) => {
    const where = `${p.id} Q${qi + 1}.${ai + 1} (${a.label || a.type})`;
    n++;
    if (a.type === 'tab') {
      if (a.v.length !== a.xs.length - 1) bad(where + ` : ${a.v.length} cases pour ${a.xs.length} valeurs de x`);
      const ok = a.mode === 'var' ? /^[ud]+$/ : /^[+-]+$/;
      if (!ok.test(a.v.join(''))) bad(where + ' : symboles ' + a.v.join(''));
      return;
    }
    if (a.type === 'choice') { if (!a.correct.length || a.correct.some((i) => i < 0 || i >= a.options.length)) bad(where + ' : choix'); return; }
    if (a.type === 'vf') { if (typeof a.v !== 'boolean') bad(where + ' : vf'); return; }
    if (a.type === 'free') return;
    for (let k = 0; k < 3; k++) {
      const r = MC.check(a, input(a));
      if (r.status !== 'ok') { bad(where + ` : la réponse attendue « ${input(a)} » donne ${r.status} ${r.msg || ''}`); break; }
    }
    for (const tr of a.traps || []) {
      const r = MC.check(a, tr.v);
      if (r.status === 'ok') bad(where + ` : le piège « ${tr.v} » est accepté`);
    }
  }));
}
console.log(`${LS.length} leçons, ${C.length} catégories, ${P.length} problèmes, ${n} réponses testées : ${errs ? errs + ' erreur(s)' : 'tout est bon ✓'}`);
for (const l of LS) console.log(`  ${l.id} : ${C.filter((c) => c.lesson === l.id).length} catégories, ${P.filter((p) => C.find((c) => c.id === p.cat)?.lesson === l.id).length} problèmes`);
process.exitCode = errs ? 1 : 0;
