// Auto-test des cours : identifiants, blocs, mini-exercices (MathCheck), renvois vers les exercices,
// expressions des graphiques, et toutes les formules LaTeX (KaTeX en mode strict).
// Usage : node coursetest.js <dossier public>
const fs = require('fs'), path = require('path'), vm = require('vm');
const PUB = process.argv[2];
const katex = require(path.resolve(PUB, '..', 'node_modules', 'katex'));
const win = {}; win.window = win;
const ctx = vm.createContext(win);
for (const f of ['mathcheck.js', 'lecons.js', 'problems.js', 'ch2.js', 'ch2-pb.js', 'ch4.js', 'ch4-pb.js', 'ds.js', 'gen.js', 'cours-ch2.js', 'cours-ch3.js', 'cours-ch4.js', 'cours-ds.js']) {
  vm.runInContext(fs.readFileSync(path.join(PUB, f), 'utf8'), ctx, { filename: f });
}
const MC = win.MathCheck, P = win.PROBLEMS, LS = win.LESSONS, CO = win.COURSES;
const pids = new Set(P.map((p) => p.id));
let errs = 0, nq = 0, nm = 0, ng = 0, ns = 0;
const bad = (m) => { errs++; console.log('✗ ' + m); };
const input = (a) => (a.type === 'point' ? '(' + a.v.join(' ; ') + ')' : a.type === 'set' ? a.v.join(' ; ') : a.v);

// LaTeX : $$…$$ puis $…$
function checkTex(s, where) {
  s = String(s || '');
  if (/\\n(?![a-z])/.test(s.replace(/\\neq|\\ne\b|\\nu|\\nabla|\\not/g, ''))) bad(where + ' : « \\n » littéral');
  const segs = [];
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => { segs.push([t, true]); return ''; });
  s.replace(/\$([^$]+?)\$/g, (m, t) => { segs.push([t, false]); return ''; });
  const rest = s.replace(/\$([^$]+?)\$/g, '');
  if (rest.includes('$')) bad(where + ' : « $ » non apparié');
  for (const [t, disp] of segs) {
    nm++;
    try { katex.renderToString(t, { displayMode: disp, throwOnError: true, strict: 'ignore' }); }
    catch (e) { bad(`${where} : LaTeX « ${t.slice(0, 60)} » → ${e.message.split('\n')[0]}`); }
  }
}
const seen = new Set();
for (const l of LS) {
  const secs = CO[l.id] || [];
  for (const s of secs) {
    ns++;
    const w = s.id;
    if (seen.has(s.id)) bad(w + ' : id en double'); seen.add(s.id);
    if (!/^k/.test(s.id)) bad(w + ' : id doit commencer par k');
    if (pids.has(s.id)) bad(w + ' : même id qu\'un exercice');
    if (s.title.includes('$')) bad(w + ' : pas de LaTeX dans le titre (affiché dans le menu)');
    if (!['Démarrer', 'Essentiel', 'Méthode', 'Aller plus loin', 'Résumé'].includes(s.tag)) bad(w + ' : tag ' + s.tag);
    checkTex(s.sum, w + ' sum');
    s.blocks.forEach((b, j) => {
      const wb = `${w} bloc ${j} (${b.t})`;
      if (!b.t) bad(wb + ' : type manquant');
      ['html', 'title', 'q', 'sol', 'label'].forEach((k) => b[k] && checkTex(b[k], wb + '.' + k));
      (b.steps || []).forEach((x, i) => checkTex(x, wb + ' étape ' + i));
      (b.items || []).forEach((x, i) => checkTex(x, wb + ' item ' + i));
      (b.head || []).forEach((x) => checkTex(x, wb + ' entête'));
      (b.rows || []).forEach((r, i) => { r.forEach((x) => checkTex(x, wb + ' ligne ' + i)); if (b.head && r.length !== b.head.length) bad(wb + ` : ligne ${i} a ${r.length} cases au lieu de ${b.head.length}`); });
      (b.hints || []).forEach((x) => checkTex(x, wb + ' indice'));
      if (b.t === 'go') b.ids.forEach((id) => { if (!pids.has(id)) bad(wb + ' : exercice inconnu ' + id); });
      if (b.t === 'quiz') {
        if (!b.sol) bad(wb + ' : pas de correction');
        b.ans.forEach((a, ai) => {
          const wa = `${wb} réponse ${ai} (${a.label || a.type})`;
          nq++;
          if (a.label) checkTex(a.label, wa);
          if (a.type === 'tab') { if (a.v.length !== a.xs.length - 1) bad(wa + ' : nb de cases'); a.xs.forEach((x) => checkTex('$' + x + '$', wa)); return; }
          if (a.type === 'choice') { a.options.forEach((o) => checkTex(o, wa)); if (!a.correct.length || a.correct.some((i) => i < 0 || i >= a.options.length)) bad(wa + ' : choix'); return; }
          if (a.type === 'vf') { if (typeof a.v !== 'boolean') bad(wa + ' : vf'); return; }
          const r = MC.check(a, input(a));
          if (r.status !== 'ok') bad(`${wa} : la réponse attendue « ${input(a)} » donne ${r.status} ${r.msg || ''}`);
          for (const tr of a.traps || []) { if (MC.check(a, tr.v).status === 'ok') bad(`${wa} : piège « ${tr.v} » accepté`); checkTex(tr.m, wa + ' piège'); }
          if (a.type === 'num' && /\./.test(String(a.v))) { const r2 = MC.check(a, String(a.v).replace('.', ',')); if (r2.status !== 'ok') bad(`${wa} : « ${String(a.v).replace('.', ',')} » (virgule) refusé`); }
        });
      }
      if (b.t === 'graph') {
        ng++;
        const g = b.spec, pn = (g.params || []).map((q) => q.name);
        checkTex(g.caption, wb + ' légende');
        const env0 = Object.fromEntries((g.params || []).map((q) => [q.name, q.value]));
        const test = (expr, vars, sample) => {
          let t;
          try { t = MC.parse(String(expr), vars); } catch (e) { bad(`${wb} : « ${expr} » illisible : ${e.message}`); return; }
          const ok = sample.filter((env) => { try { return isFinite(MC.ev(t, Object.assign({}, env0, env))); } catch { return false; } }).length;
          if (!ok) bad(`${wb} : « ${expr} » ne donne aucune valeur`);
        };
        const vw = g.view || [-5, 5]; const xs = Array.from({ length: 21 }, (_, i) => ({ x: vw[0] + ((vw[1] - vw[0]) * i) / 20 }));
        if (g.f) test(g.f, ['x', ...pn], xs);
        (g.fs || []).forEach((c) => test(c.f, ['x', ...pn], xs));
        if (g.u) test(g.u, ['n', ...pn], [0, 1, 2, 5].map((n) => ({ n })));
        if (g.rec) test(g.rec, ['u', 'n', ...pn], [{ u: 1, n: 0 }, { u: 2, n: 1 }]);
        if (pn.includes('a') || pn.includes('h') || pn.includes('e')) bad(wb + ' : paramètre réservé (a, h ou e)');
        if (g.a && !(g.a.min <= g.a.value && g.a.value <= g.a.max)) bad(wb + ' : curseur a hors bornes');
      }
    });
  }
}
// les exercices aussi : LaTeX des énoncés, corrections, indices, propositions, tableaux et messages de pièges
for (const p of P) {
  checkTex(p.intro, p.id + ' intro');
  p.qs.forEach((q, i) => {
    const w = `${p.id} Q${i + 1}`;
    checkTex(q.q, w); checkTex(q.sol, `${p.id} sol${i + 1}`);
    (q.hints || []).forEach((t) => checkTex(t, w + ' indice'));
    (q.ans || []).forEach((a) => {
      (a.options || []).forEach((t) => checkTex(t, w + ' proposition'));
      (a.xs || []).forEach((t) => checkTex(`$${t}$`, w + ' tableau'));
      (a.traps || []).forEach((t) => checkTex(t.m, w + ' piège'));
    });
  });
}
console.log(`${ns} sections de cours, ${nq} réponses de mini-exercices, ${ng} graphiques, ${nm} formules LaTeX : ${errs ? errs + ' erreur(s)' : 'tout est bon ✓'}`);
for (const l of LS) console.log(`  ${l.id} : ${(CO[l.id] || []).length} sections, ${(CO[l.id] || []).reduce((n, s) => n + s.blocks.filter((b) => b.t === 'quiz').length, 0)} « À toi »`);
process.exitCode = errs ? 1 : 0;
