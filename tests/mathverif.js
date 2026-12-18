// Vérification mathématique indépendante des réponses attendues (nouvelles leçons ch2, ch4 et DS) :
// dérivées comparées aux différences finies de la fonction de l'énoncé, tangentes recalculées,
// valeurs recalculées, tableaux de signes/variations recalculés, suites calculées terme à terme.
const fs = require('fs'), path = require('path'), vm = require('vm');
const PUB = process.argv[2];
const win = {}; win.window = win; const ctx = vm.createContext(win);
for (const f of ['mathcheck.js', 'lecons.js', 'problems.js', 'ch2.js', 'ch2-pb.js', 'ch4.js', 'ch4-pb.js', 'ds.js']) vm.runInContext(fs.readFileSync(path.join(PUB, f), 'utf8'), ctx);
const MC = win.MathCheck, P = Object.fromEntries(win.PROBLEMS.map((p) => [p.id, p]));
let errs = 0, n = 0;
const near = (a, b, t = 1e-6) => Math.abs(a - b) <= t * Math.max(1, Math.abs(b));
const ok = (c, m) => { n++; if (!c) { errs++; console.log('✗ ' + m); } };
const A = (id, qi, ai) => { const a = P[id] && P[id].qs[qi] && P[id].qs[qi].ans[ai]; if (!a) throw new Error(`réponse absente ${id} ${qi} ${ai}`); return a; };
const fnOf = (v, vars) => { const t = MC.parse(v, vars); return (env) => MC.ev(t, env); };
const Dn = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const pts = (dom) => { const [a, b] = dom || [-3, 3]; return [0.13, 0.31, 0.52, 0.77, 0.94].map((t) => a + t * (b - a)); };
const tag = (id, qi, ai) => `${id} Q${qi + 1}.${ai + 1} (${A(id, qi, ai).label || A(id, qi, ai).type})`;

// f' attendue = dérivée numérique de f
function deriv(id, qi, ai, f) {
  const a = A(id, qi, ai), v = (a.vars || ['x'])[0], g = fnOf(a.v, a.vars || ['x']);
  for (const x of pts(a.dom && a.dom[v])) ok(near(g({ [v]: x }), Dn(f, x), 1e-4), `${tag(id, qi, ai)} en ${x.toFixed(3)} : ${g({ [v]: x })} vs ${Dn(f, x)}`);
}
// expression attendue = fonction indépendante (variables quelconques)
function same(id, qi, ai, h, dom) {
  const a = A(id, qi, ai), vars = a.vars || ['x'], g = fnOf(a.v, vars);
  for (let k = 0; k < 6; k++) {
    const env = {}; vars.forEach((v) => { const d = (dom && dom[v]) || (a.dom && a.dom[v]) || [-3, 3]; env[v] = d[0] + Math.random() * (d[1] - d[0]); });
    ok(near(g(env), h(env), 1e-6), `${tag(id, qi, ai)} en ${JSON.stringify(env)} : ${g(env)} vs ${h(env)}`);
  }
}
const tang = (id, qi, ai, f, x0) => same(id, qi, ai, ({ x }) => f(x0) + Dn(f, x0) * (x - x0));
const val = (id, qi, ai, value, tol = 1e-6) => { const a = A(id, qi, ai); const v = fnOf(a.v, [])({}); ok(near(v, value, tol), `${tag(id, qi, ai)} : ${v} ≠ ${value}`); };
const setv = (id, qi, ai, values) => { const a = A(id, qi, ai); const v = a.v.map((s) => fnOf(s, [])({})).sort((p, q) => p - q); const w = [...values].sort((p, q) => p - q); ok(v.length === w.length && v.every((x, i) => near(x, w[i])), `${tag(id, qi, ai)} : {${v}} ≠ {${w}}`); };
const XV = { '-\\infty': -Infinity, '+\\infty': Infinity };
const xnum = (s) => (s in XV ? XV[s] : fnOf(s.replace(/\\frac(\d)(\d)/g, '($1/$2)').replace(/\\sqrt(\d)/g, 'sqrt($1)'), [])({}));
function table(id, qi, ai, g) { // g = dérivée (signe) ; tableau de variations : u si g>0
  const a = A(id, qi, ai), xs = a.xs.map(xnum);
  const s = xs.slice(0, -1).map((x, i) => { const y = xs[i + 1]; const m = isFinite(x) && isFinite(y) ? (x + y) / 2 : isFinite(x) ? x + 1 : y - 1; return g(m) > 0 ? (a.mode === 'var' ? 'u' : '+') : (a.mode === 'var' ? 'd' : '-'); }).join('');
  ok(s === a.v.join(''), `${tag(id, qi, ai)} : tableau ${a.v.join('')} ≠ ${s}`);
}
const sum = (a, b, f) => { let s = 0; for (let k = a; k <= b; k++) s += f(k); return s; };
const seq = (u0, rec, k) => { let u = u0; for (let i = 0; i < k; i++) u = rec(u, i); return u; };

// ================================================================ DS — formative A
{ const f = (x) => x * x; val('ds-f1-1', 0, 0, (f(3) - f(2)) / 1); same('ds-f1-1', 1, 0, ({ h }) => (f(2 + h) - f(2)) / h); val('ds-f1-1', 2, 0, Dn(f, 2), 1e-6); }
{ val('ds-f1-2', 1, 0, (2 - 1) / (4 - 2)); same('ds-f1-2', 2, 0, ({ x }) => 1 + 0.5 * (x - 2)); }
{ const g = (x) => x ** 3; same('ds-f1-3', 0, 1, ({ h }) => (g(1 + h) - g(1)) / h); val('ds-f1-3', 0, 2, Dn(g, 1)); tang('ds-f1-3', 1, 0, g, 1); ok(near(3 * 2 - 2, 4), 'C sur T'); }
{ const u = Math.sqrt; same('ds-f1-4', 0, 0, ({ h }) => u(4) + Dn(u, 4) * h); tang('ds-f1-4', 0, 1, u, 4); val('ds-f1-4', 1, 0, 2 + 0.04 / 4); }
// ================================================================ DS — sommatif B
{ const f = (x) => x * x + 2 * x + 2; same('ds-s1-1', 0, 0, ({ h }) => (f(-1 + h) - f(-1)) / h); val('ds-s1-1', 1, 0, Dn(f, -1), 1e-6); tang('ds-s1-1', 2, 0, f, 1); val('ds-s1-1', 3, 0, f(1) + Dn(f, 1) * 0.02, 1e-6); }
deriv('ds-s1-2', 0, 1, (x) => 2 * x ** 5 - 4 / x ** 3 + 3 * Math.sqrt(x));
deriv('ds-s1-2', 1, 0, (x) => (x * x + 2) * (3 * x - 1));
deriv('ds-s1-2', 2, 1, (x) => (x * x - 4) / (x + 1));
deriv('ds-s1-2', 3, 0, (x) => (2 * Math.sqrt(x) - x) ** 2);
deriv('ds-s1-2', 4, 1, (x) => Math.sqrt(x / (x - 1)));
{ const g = (x) => x ** 3 + 3 * x * x - 1; const gp = (x) => 3 * x * x + 6 * x;
  setv('ds-s1-3', 0, 0, [0, -2]); A('ds-s1-3', 0, 0).v.forEach((s) => ok(near(gp(+s), 0), 'g\'=0 en ' + s));
  A('ds-s1-3', 1, 0).v.forEach((s) => ok(near(gp(+s), 9), 'g\'=9 en ' + s)); setv('ds-s1-3', 1, 0, [1, -3]); tang('ds-s1-3', 2, 0, g, -1); }
{ const p = (x) => (x - 1) ** 2, q = (x) => -((x - 1) ** 2) - 18;
  same('ds-s1-4', 0, 0, ({ x, a }) => p(a) + Dn(p, a) * (x - a)); same('ds-s1-4', 1, 0, ({ x, b }) => q(b) + Dn(q, b) * (x - b));
  for (const s of A('ds-s1-4', 2, 0).v) { const a = +s, b = 2 - a; ok(near(Dn(p, a), Dn(q, b), 1e-6) && near(p(a) - a * Dn(p, a), q(b) - b * Dn(q, b), 1e-5), 'tangente commune a=' + a); }
  const L = A('ds-s1-4', 3, 0).v.map((s) => fnOf(s, ['x'])); for (const a of [4, -2]) ok(L.some((l) => [0, 1, 2].every((x) => near(l({ x }), p(a) + Dn(p, a) * (x - a), 1e-5))), 'droite pour a=' + a); }
{ const a = 12, b = -5, F = (x) => a / (x + b); val('ds-s1-5', 0, 0, F(3)); val('ds-s1-5', 0, 1, Dn(F, 3), 1e-6); ok(near(F(3), -3 * 3 + 3) && near(Dn(F, 3), -3, 1e-6), 'F tangent'); val('ds-s1-5', 1, 0, 12); val('ds-s1-5', 1, 1, -5); }
// ================================================================ DS — version C
{ const f = (x) => 2 * x * x - 3 * x + 1; same('ds-c1-1', 0, 0, ({ h }) => (f(1 + h) - f(1)) / h); val('ds-c1-1', 0, 1, Dn(f, 1), 1e-6);
  const pt = A('ds-c1-1', 1, 0).v.map((s) => fnOf(s, [])({})); ok(near(Dn(f, pt[0]), 0, 1e-6) && near(f(pt[0]), pt[1]), 'sommet C1');
  tang('ds-c1-1', 2, 0, f, 2); val('ds-c1-1', 2, 1, f(2) + Dn(f, 2) * (-0.02), 1e-6); }
deriv('ds-c1-2', 0, 1, (x) => 3 * x ** 4 - 2 / x ** 2 + 5 * Math.sqrt(x));
deriv('ds-c1-2', 1, 0, (x) => (2 * x * x - 1) * (x + 3));
deriv('ds-c1-2', 2, 1, (x) => (x * x + 3) / (x - 2));
deriv('ds-c1-2', 3, 0, (x) => (Math.sqrt(x) + 2 * x) ** 2);
deriv('ds-c1-2', 4, 1, (x) => Math.sqrt(x / (x + 1)));
{ const g = (x) => x ** 3 - 3 * x * x + 2; A('ds-c1-3', 0, 0).v.forEach((s) => ok(near(Dn(g, +s), 0, 1e-6), 'C3 horiz ' + s)); A('ds-c1-3', 1, 0).v.forEach((s) => ok(near(Dn(g, +s), 9, 1e-6), 'C3 par ' + s)); tang('ds-c1-3', 2, 0, g, 1); }
{ const p = (x) => (x + 1) ** 2, q = (x) => -((x + 1) ** 2) - 8;
  same('ds-c1-4', 0, 0, ({ x, a }) => p(a) + Dn(p, a) * (x - a)); same('ds-c1-4', 0, 1, ({ x, b }) => q(b) + Dn(q, b) * (x - b));
  for (const s of A('ds-c1-4', 1, 0).v) { const a = +s, b = -2 - a; ok(near(Dn(p, a), Dn(q, b), 1e-6) && near(p(a) - a * Dn(p, a), q(b) - b * Dn(q, b), 1e-5), 'C4 commune a=' + a); }
  const L = A('ds-c1-4', 1, 1).v.map((s) => fnOf(s, ['x'])); for (const a of [1, -3]) ok(L.some((l) => [0, 1, 2].every((x) => near(l({ x }), p(a) + Dn(p, a) * (x - a), 1e-5))), 'C4 droite a=' + a); }
{ const F = (x) => -8 / (x + 1); val('ds-c1-5', 0, 0, F(1)); val('ds-c1-5', 0, 1, Dn(F, 1), 1e-6); ok(near(F(1), 2 - 6) && near(Dn(F, 1), 2, 1e-6), 'C5'); }
// ================================================================ DS — formative C
{ const f = (x) => 3 * x * x; val('ds-cf-1', 0, 0, f(2) - f(1)); same('ds-cf-1', 0, 1, ({ h }) => (f(1 + h) - f(1)) / h); val('ds-cf-1', 0, 2, Dn(f, 1), 1e-6); }
{ val('ds-cf-2', 0, 1, (-1 - 3) / (1 + 1)); same('ds-cf-2', 0, 2, ({ x }) => 3 - 2 * (x + 1)); }
{ const g = (x) => 1 / x; same('ds-cf-3', 0, 0, ({ h }) => (g(2 + h) - g(2)) / h); val('ds-cf-3', 0, 1, Dn(g, 2), 1e-6); tang('ds-cf-3', 1, 0, g, 2); ok(near(-4 / 4 + 1, 0), 'C sur T'); }
{ const u = Math.sqrt; same('ds-cf-4', 0, 0, ({ h }) => (u(9 + h) - 3) / h); val('ds-cf-4', 0, 1, Dn(u, 9), 1e-6); tang('ds-cf-4', 1, 0, u, 9); val('ds-cf-4', 1, 1, 3 + 0.06 / 6); ok(3.01 ** 2 !== 9.06, 'non exact'); }
// ================================================================ DS prédit
{ const f = (x) => x ** 3 - 3 * x * x - 9 * x + 5, fp = (x) => Dn(f, x); deriv('ds-p4-1', 0, 0, f); table('ds-p4-1', 1, 0, fp); table('ds-p4-1', 1, 1, fp);
  val('ds-p4-1', 2, 0, f(-1)); val('ds-p4-1', 2, 1, f(3)); tang('ds-p4-1', 3, 0, f, 0); val('ds-p4-1', 3, 1, Math.min(f(0), f(3), f(5))); val('ds-p4-1', 3, 2, Math.max(f(0), f(3), f(5))); }
{ deriv('ds-p4-2', 0, 0, (x) => (2 * x - 1) / (x + 3));
  const b = (x) => (x * x + 5) / (x - 2); deriv('ds-p4-2', 1, 0, b); table('ds-p4-2', 1, 1, (x) => Dn(b, x)); val('ds-p4-2', 1, 2, b(5));
  const c = (x) => x - 2 * Math.sqrt(x); deriv('ds-p4-2', 2, 0, c); val('ds-p4-2', 2, 1, c(1));
  const d = (x) => x ** 4 - 2 * x * x + 3; deriv('ds-p4-2', 3, 0, d); table('ds-p4-2', 3, 1, (x) => Dn(d, x)); val('ds-p4-2', 3, 2, d(1));
  const e = (x) => x + 1 + 4 / (x - 1); deriv('ds-p4-2', 4, 0, e); val('ds-p4-2', 4, 1, e(3)); }
{ const h = (x) => x ** 3 - 3 * x + 2; deriv('ds-p4-3', 0, 0, h); table('ds-p4-3', 0, 1, (x) => Dn(h, x)); val('ds-p4-3', 0, 2, h(1)); }
{ const Ar = (x) => 2 * x * (12 - x * x); same('ds-p4-4', 0, 0, ({ x }) => Ar(x)); val('ds-p4-4', 1, 0, 2); ok(near(Dn(Ar, 2), 0, 1e-5), 'A\'(2)=0'); val('ds-p4-4', 1, 1, Ar(2)); }
{ const fab = ({ x, a, b }) => { const f = (t) => (a * t + b) / (t * t + 1); return Dn(f, x); }; same('ds-p4-5', 0, 0, fab, { x: [-3, 3], a: [-3, 3], b: [-3, 3] });
  const f = (t) => 4 * t / (t * t + 1); ok(near(Dn(f, 1), 0, 1e-6) && near(f(1), 2), 'p4-5 extremum'); }
// ================================================================ CH. 4
{ const f = (x) => 2 * x * x + 8 * x - 10; deriv('v4-e1', 0, 0, f); table('v4-e1', 1, 0, (x) => Dn(f, x)); table('v4-e1', 1, 1, (x) => Dn(f, x)); val('v4-e1', 2, 1, f(-2)); }
{ const f = (x) => -(x ** 3) + 12 * x * x - 36 * x - 24, fp = (x) => Dn(f, x); deriv('v4-e2', 0, 0, f); table('v4-e2', 1, 0, fp); table('v4-e2', 1, 1, fp);
  [0, 2, 6, 10].forEach((x, i) => val('v4-e2', 2, i, f(x))); }
{ const f = (x) => x ** 3 - 4 * x * x - 3 * x + 5, fp = (x) => Dn(f, x); deriv('v4-e3', 0, 0, f); table('v4-e3', 1, 0, fp); table('v4-e3', 1, 1, fp);
  [-1, -1 / 3, 3, 4].forEach((x, i) => val('v4-e3', 2, i, f(x))); val('v4-e3', 2, 4, f(-1 / 3)); val('v4-e3', 2, 5, f(3)); }
{ const a = (x) => x + 4 / x, b = (x) => x / (x * x + 3), c = (x) => x * x / (x + 1);
  deriv('v4-e4', 0, 0, a); table('v4-e4', 0, 1, (x) => Dn(a, x)); val('v4-e4', 0, 2, a(2));
  deriv('v4-e4', 1, 0, b); table('v4-e4', 1, 1, (x) => Dn(b, x)); val('v4-e4', 1, 2, b(Math.sqrt(3)));
  deriv('v4-e4', 2, 0, c); table('v4-e4', 2, 1, (x) => Dn(c, x)); val('v4-e4', 2, 2, c(0)); }
{ const f = (x) => (x * x + 7 * x + 1) / (x - 1); deriv('v4-e5', 0, 0, f); table('v4-e5', 1, 0, (x) => Dn(f, x)); val('v4-e5', 1, 1, f(4)); val('v4-e5', 1, 2, Math.max(f(2), f(6))); val('v4-e5', 1, 3, f(4)); }
{ const f = (x) => x ** 4 - 8 * x * x + 10, fp = (x) => Dn(f, x); deriv('v4-x1', 0, 0, f); table('v4-x1', 1, 0, fp); table('v4-x1', 1, 1, fp);
  val('v4-x1', 2, 0, f(2)); val('v4-x1', 2, 1, f(0)); val('v4-x1', 2, 2, f(2)); val('v4-x1', 2, 3, f(3)); val('v4-x1', 3, 0, f(7)); }
{ const f = (x) => 3 * Math.sqrt(x) - x * Math.sqrt(x); deriv('v4-x2', 0, 0, f); table('v4-x2', 0, 1, (x) => Dn(f, x)); val('v4-x2', 0, 2, f(1));
  const g = (x) => x ** 3 - 3 * x; table('v4-x2', 1, 0, (x) => Dn(g, x)); val('v4-x2', 1, 1, Math.min(g(-2), g(1))); val('v4-x2', 1, 2, Math.max(g(-1), g(3)));
  const k = (x) => x / (x * x + 4); deriv('v4-x2', 2, 0, k); val('v4-x2', 2, 1, k(-2)); val('v4-x2', 2, 2, k(2)); }
{ const f = (x) => x ** 3 + x * x - x - 1; tang('v4-i1', 0, 0, f, 1); same('v4-i1', 1, 0, ({ x }) => f(x) - (4 * x - 4)); }
{ same('v4-i2', 0, 0, ({ x }) => x - (-x * x + 2 * x + 1) / (x * x + 1)); const u = (x) => 2 * x ** 3 - x * x + 2; table('v4-i2', 1, 0, (x) => Dn(u, x)); val('v4-i2', 1, 1, u(1 / 3));
  deriv('v4-i2', 2, 0, (x) => x * x - x - 2 / x); }
{ same('v4-o1', 0, 0, ({ x }) => x * (120 - 2 * x)); val('v4-o1', 0, 2, 30 * 60);
  same('v4-o1', 1, 0, ({ p }) => 10000 - 50 * (p - 50)); same('v4-o1', 1, 1, ({ p }) => p * (10000 - 50 * (p - 50))); val('v4-o1', 1, 3, 10000 - 50 * 75); }
{ same('v4-o2', 0, 0, ({ x }) => 48 - x * (8 - x) - x * (6 - x)); const Ar = (x) => 2 * x * x - 14 * x + 48; ok(near(Dn(Ar, 3.5), 0, 1e-6), 'o2'); val('v4-o2', 1, 1, Ar(3.5)); }
{ same('v4-o3', 0, 1, ({ x }) => 2 * x * x + 4 * x * (1 / x ** 2)); const S = (x) => 2 * x * x + 4 / x; ok(near(Dn(S, 1), 0, 1e-6), 'o3'); val('v4-o3', 0, 3, S(1));
  const Pw = (R) => 9 * R / (R + 0.5) ** 2; same('v4-o3', 1, 0, ({ R }) => Dn(Pw, R)); ok(near(Dn(Pw, 0.5), 0, 1e-6), 'P max'); val('v4-o3', 1, 2, Pw(0.5)); }
{ const f = (x) => -2 * x ** 3 + 3 * x * x + 12 * x + 15; deriv('v4-s1', 0, 0, f); table('v4-s1', 1, 0, (x) => Dn(f, x)); val('v4-s1', 1, 1, f(-1)); val('v4-s1', 1, 2, f(2));
  tang('v4-s1', 2, 0, f, 1); val('v4-s1', 2, 1, f(1) + 12 * 0.01, 1e-6); same('v4-s1', 3, 0, ({ x }) => f(x) - (12 * x + 16)); }
{ const f = (x) => x * x - 720; tang('v4-s2', 0, 0, f, 26); val('v4-s2', 0, 1, 26 - f(26) / 52); same('v4-s2', 1, 0, ({ u }) => u - f(u) / (2 * u));
  const x1 = 26 - f(26) / 52, x2 = x1 - f(x1) / (2 * x1); val('v4-s2', 2, 0, x2, 1e-4); }
{ const f = (x) => (5 * x - 12) / (x * x + 1); ok([0, 1, 2, 3, 4, 4.9].every((x) => Dn(f, x) > 0) === !A('v4-vf1', 3, 0).v, 'vf 76'); }
// ================================================================ CH. 4 — nouveaux exercices (ch4.js, ch4-pb.js)
// best : maximum (s = 1) ou minimum (s = −1) d'une fonction trouvé par balayage, sans dérivée. at : réponse numérique attendue.
const at = (id, q, a) => fnOf(A(id, q, a).v, [])({});
const best = (f, lo, hi, s) => { let x = lo, v = -Infinity; const N = 200000; for (let i = 1; i < N; i++) { const u = lo + ((hi - lo) * i) / N, y = s * f(u); if (y > v) { v = y; x = u; } } return { x, y: s * v }; };
const optim = (id, qx, ax, qv, av, f, lo, hi, s) => { const b = best(f, lo, hi, s); if (qx != null) ok(Math.abs(at(id, qx, ax) - b.x) < (hi - lo) * 1e-3, `${tag(id, qx, ax)} : ${at(id, qx, ax)} ≠ optimum ${b.x}`); if (qv != null) ok(near(at(id, qv, av), b.y, 1e-6), `${tag(id, qv, av)} : ${at(id, qv, av)} ≠ ${b.y}`); };
const good = (id, q, a) => { const c = A(id, q, a); return c.options[c.correct[0]]; };
{ const f = (x) => (x - 6) * Math.sqrt(x), fp = (x) => Dn(f, x); deriv('v4-e6', 0, 0, f); table('v4-e6', 1, 0, fp); optim('v4-e6', 1, 1, 1, 2, f, 0, 9, -1); setv('v4-e6', 2, 0, [0, 6]); ok([0.5, 3, 5.9].every((x) => f(x) < 0) && good('v4-e6', 2, 1) === 'négatif', 'e6 signe'); }
{ const a = (x) => Math.sqrt(8 - 2 * x), b = (x) => (3 * x - 6) ** 4, c = (x) => 12 / (x * x + 3); deriv('v4-e7', 0, 0, a); ok(a(-3) > a(0) && a(0) > a(3) && /^décroissante sur/.test(good('v4-e7', 0, 1)), 'e7 a'); val('v4-e7', 0, 2, a(4));
  deriv('v4-e7', 1, 0, b); table('v4-e7', 1, 1, (x) => Dn(b, x)); val('v4-e7', 1, 2, b(2)); deriv('v4-e7', 2, 0, c); table('v4-e7', 2, 1, (x) => Dn(c, x)); optim('v4-e7', null, 0, 2, 2, c, -5, 5.1, 1); }
{ const f = (x) => (x ** 3 - 3 * x * x - 9 * x + 11) / 4, fp = (x) => Dn(f, x); val('v4-g1', 0, 0, fp(-1), 1e-5); val('v4-g1', 0, 1, fp(3), 1e-5); val('v4-g1', 0, 2, fp(1)); table('v4-g1', 1, 0, fp); table('v4-g1', 1, 1, fp);
  ok(near(f(-3), -4) && near(f(5), 4) && near(f(1), 0), 'g1 points'); val('v4-g1', 2, 0, Math.max(f(-1), f(5))); setv('v4-g1', 2, 1, [-1, 5]); val('v4-g1', 2, 2, Math.min(f(3), f(-3))); setv('v4-g1', 2, 3, [-3, 3]);
  const nb = (k) => { let c = 0; for (let i = 0; i < 80000; i++) { const a = f(-3 + i / 1e4) - k, b = f(-3 + (i + 1) / 1e4) - k; if (a * b < 0) c++; } return c; }; val('v4-g1', 3, 0, nb(2)); val('v4-g1', 3, 2, nb(5)); val('v4-g1', 3, 1, [-3, 3].filter((x) => near(f(x), -4)).length); tang('v4-g1', 4, 0, f, 1); }
{ const fp = (x) => ((x + 2) * (x - 3)) / 2; val('v4-g2', 0, 0, fp(0)); setv('v4-g2', 0, 1, [-2, 3]); table('v4-g2', 1, 0, fp); table('v4-g2', 1, 1, fp); ok(fp(-2.1) > 0 && fp(-1.9) < 0 && fp(2.9) < 0 && fp(3.1) > 0 && at('v4-g2', 2, 0) === -2 && at('v4-g2', 2, 1) === 3, 'g2 extremums'); ok(fp(2) < 0 && A('v4-g2', 3, 0).v === false, 'g2 vf'); same('v4-g2', 4, 1, ({ x }) => fp(0) * x + 2); }
{ // automatismes : chaque bonne réponse recalculée
  const g = (q) => good('v4-a1', q, 0), r2 = 3 * Math.SQRT2; ok(4.2 < r2 && [Math.sqrt(19), 4.5, 13 / 3].every((v) => v > r2) && g(0).includes('4{,}2'), 'a1-1'); ok(near((2 + 2) / (2 + 2 + 12), 1 / 4) && g(1).includes('\\dfrac14'), 'a1-2');
  const s = [[1, 4], [2, 6], [3, 5], [4, 3], [5, 2]].flatMap(([v, k]) => Array(k).fill(v)); ok(s.length === 20 && s[4] === 2 && (s[9] + s[10]) / 2 === 2.5 && s[14] === 3 && g(3).includes('Q_1=2$') && g(3).includes('2{,}5') && g(3).includes('Q_3=3'), 'a1-4');
  ok(Math.hypot(1, 2, 2) === 3 && g(4) === '$3$', 'a1-5'); ok(near(360 / 600, 0.6) && g(5).includes('60'), 'a1-6'); ok(near(0.6 * 0.5 + 0.4 * 0.8, 0.62) && g(6).includes('0{,}62'), 'a1-7'); ok(near(2 / 2.5, 4 / 5) && g(7).includes('\\dfrac52'), 'a1-8');
  ok([-2, 0, 0.3, 0.4, 2].every((x) => (3 * x - 1) * (9 * x - 3) >= 0) && near((3 / 3 - 1) * (9 / 3 - 3), 0), 'a1-9'); ok(80000 * 0.85 === 68000 && g(9).includes('68'), 'a1-10'); ok(-7 / 3 > -3 && -7 / 3 < -2 && g(10).includes('-3$ et $-2'), 'a1-11'); ok((1 + 3 - 1) / (1 + 2) === 1 && g(11).includes('(1\\,;1)'), 'a1-12'); ok(-2 * (2 - 1) * (2 - 4) > 0 && -2 * -1 * -4 < 0 && g(12).includes('[1\\,;4]'), 'a1-13');
  const c = (x) => x ** 3 - 3 * x; ok(c(2) === 2 && c(-2.5) < 1 && c(-1) > 1 && c(1) < 1 && c(3) > 1 && g(2).startsWith('1 a trois'), 'a1-3'); }
{ ok(A('v4-vf2', 0, 0).v === false && A('v4-vf2', 1, 0).v === true && A('v4-vf2', 2, 0).v === false && A('v4-vf2', 3, 0).v === false && A('v4-vf2', 5, 0).v === true && A('v4-vf2', 6, 0).v === false, 'vf2'); const f = (x) => x + 1 / x; ok(best(f, -5, 0, 1).y < best(f, 0, 5, -1).y && A('v4-vf2', 4, 0).v === false, 'vf2 local'); }
{ const f = (x) => x ** 3 - 12 * x + 5, fp = (x) => Dn(f, x), T = (x) => f(-1) + fp(-1) * (x + 1); deriv('v4-i3', 0, 0, f); table('v4-i3', 0, 1, fp); val('v4-i3', 1, 0, Math.max(f(-3), f(-2), f(4))); ok(f(-2) === f(4), 'i3 double'); val('v4-i3', 1, 2, f(2)); tang('v4-i3', 2, 0, f, -1); same('v4-i3', 3, 0, ({ x }) => f(x) - (-9 * x + 7));
  ok([-2.9, -1.5, 0, 1.9].every((x) => f(x) < T(x)) && [2.1, 3.9].every((x) => f(x) > T(x)) && good('v4-i3', 4, 0).includes('en dessous de $T$ sur $[-3;2]$'), 'i3 position'); }
{ const f = (x) => Math.sqrt(x) / (x + 4); deriv('v4-i4', 0, 0, f); table('v4-i4', 1, 0, (x) => Dn(f, x)); optim('v4-i4', 2, 1, 1, 1, f, 0, 30, 1); ok([0, 1, 4, 9, 50].every((x) => 4 * Math.sqrt(x) <= x + 4) && good('v4-i4', 2, 0).includes('4\\sqrt x\\leq x+4'), 'i4'); same('v4-i4', 3, 0, ({ x }) => (Math.sqrt(x) - 2) ** 2); ok(near(1 / Math.sqrt(at('v4-i4', 4, 0)), 0.01) && f(10000) <= 0.01, 'i4 A'); }
{ val('v4-i5', 0, 1, 0); val('v4-i5', 2, 0, 1); val('v4-i5', 2, 1, 1); deriv('v4-i5', 2, 2, (x) => Math.sqrt(1 + x)); val('v4-i5', 2, 3, 0.5); ok([0, 0.1, 1, 5, 40].every((x) => Math.sqrt(1 + x) <= 1 + x / 2) && good('v4-i5', 3, 0).includes('\\leq'), 'i5'); val('v4-i5', 3, 1, 1 + 0.1 / 2); const k = (x) => (1 + x) ** 3 - 1 - 3 * x; deriv('v4-i5', 4, 0, k); ok([0, 0.2, 1, 7].every((x) => k(x) >= 0) && at('v4-i5', 4, 1) === k(0), 'i5 k'); }
{ tang('v4-i6', 2, 0, (x) => x ** 4, 1); ok([-3, -1, 0, 0.9, 1, 1.1, 4].every((x) => x ** 4 >= 4 * x - 3) && good('v4-i6', 2, 1) === '$x^4\\geq4x-3$', 'i6'); tang('v4-i6', 3, 0, (x) => 1 / x, 1); same('v4-i6', 3, 1, ({ x }) => 1 / x - (2 - x)); ok([0.1, 1, 3, 9].every((x) => Math.sqrt(x) <= x / 2 + 0.5) && /^en dessous/.test(good('v4-i6', 4, 0)), 'i6 racine'); }
{ const a = at('v4-p1', 0, 0), b = at('v4-p1', 0, 1), c = at('v4-p1', 0, 2), f = (x) => a * x ** 3 + b * x + c, g = (x) => (x ** 3 - 3 * x + 2) / x ** 2; ok(near(f(-1), -8) && near(f(0), -4) && near(Dn(f, -1), 6) && 6 * -1 - 2 === -8, 'p1 conditions'); val('v4-p1', 1, 1, f(1)); table('v4-p1', 1, 2, f);
  same('v4-p1', 2, 0, ({ x }) => Dn(g, x)); table('v4-p1', 3, 0, (x) => Dn(g, x)); optim('v4-p1', null, 0, 3, 1, g, 0.1, 6.001, -1); const x = at('v4-p1', 4, 0); ok(near(Dn(g, x), 1, 1e-5), 'p1 parallèle'); val('v4-p1', 4, 1, g(x)); }
{ const f = (x) => x ** 3 - 12 * x, nb = (m) => { const c = new Set(); for (let i = -6000; i < 6000; i++) { const a = f(i / 1000) - m, b = f((i + 1) / 1000) - m; if (Math.abs(a) < 1e-9) c.add(i); else if (a * b < 0 && Math.abs(b) > 1e-9) c.add(i); } return c.size; }; table('v4-p2', 0, 0, (x) => Dn(f, x)); val('v4-p2', 0, 1, f(-2)); val('v4-p2', 0, 2, f(2)); [0, 16, 20].forEach((m, i) => val('v4-p2', 1, i, nb(m)));
  ok([-15.9, 3, 15.9].every((m) => nb(m) === 3) && [-17, 17].every((m) => nb(m) === 1) && good('v4-p2', 2, 0) === '$-16<m<16$', 'p2 m'); setv('v4-p2', 3, 0, [0, Math.sqrt(12), -Math.sqrt(12)]); setv('v4-p2', 3, 1, [-2, 4]); ok(f(-2) === 16 && f(4) === 16, 'p2 16'); }
{ same('v4-p3', 0, 0, ({ x, a, b }) => Dn((t) => (a * t + b) / (t * t + 3), x)); const a = at('v4-p3', 1, 0), b = at('v4-p3', 1, 1), f = (x) => (a * x + b) / (x * x + 3), m = best(f, -20, 20, 1); ok(near(m.y, 1) && Math.abs(m.x - 1) < 1e-3, 'p3 max'); deriv('v4-p3', 2, 0, f); table('v4-p3', 2, 1, (x) => Dn(f, x)); optim('v4-p3', null, 0, 2, 2, f, -20, 20, -1); ok(f(-1) === 0 && f(-1.1) < 0 && f(-0.9) > 0 && good('v4-p3', 3, 0) === '$x\\geq-1$', 'p3 signe'); }
{ // o4 : aires recalculées avec le point d'intersection P de (DM) et (AC)
  const aire = (x) => { const t = x / (x + 6), Py = 6 * t; return (x * Py) / 2 + (6 * (6 - Py)) / 2; }; // A(0;0) C(6;6) D(0;6) M(x;0) : P = t·C
  [1, 2.5, 5].forEach((x) => { const t = x / (x + 6), Px = 6 * t, Py = 6 * t; ok(near((Py - 6) * x, -6 * Px), 'o4 P sur (DM)'); }); same('v4-o4', 0, 0, ({ x }) => 6 - (6 * x) / (x + 6)); same('v4-o4', 0, 1, ({ x }) => (6 * x) / (x + 6)); same('v4-o4', 1, 0, ({ x }) => aire(x)); deriv('v4-o4', 2, 0, aire); table('v4-o4', 3, 1, (x) => Dn(aire, x)); optim('v4-o4', 3, 0, 4, 0, aire, 0, 6, -1); }
{ const R = (x) => x * (36 - x * x); same('v4-o5', 0, 0, ({ L }) => 36 - L * L); same('v4-o5', 0, 1, ({ x }) => R(x)); deriv('v4-o5', 1, 0, R); optim('v4-o5', 1, 1, 2, 0, R, 0, 6, 1); const l = at('v4-o5', 1, 1), H = at('v4-o5', 1, 2); ok(near(l * l + H * H, 36), 'o5 diag'); val('v4-o5', 2, 1, H / l); }
{ const S = (x) => { const y = 36 / (3 * x * x); return 2 * (3 * x * x + x * y + 3 * x * y); }; same('v4-o6', 0, 0, ({ x }) => 36 / (3 * x * x)); same('v4-o6', 1, 0, ({ x }) => S(x)); deriv('v4-o6', 2, 0, S); table('v4-o6', 3, 1, (x) => Dn(S, x)); optim('v4-o6', 3, 2, 3, 4, S, 1, 4, -1); val('v4-o6', 3, 3, 36 / (3 * 4)); }
{ const C = (x) => 5 * Math.hypot(x, 3) + 4 * (10 - x); same('v4-o7', 0, 0, ({ x }) => Math.hypot(x, 3)); same('v4-o7', 0, 1, ({ x }) => C(x)); deriv('v4-o7', 1, 0, C); optim('v4-o7', 2, 1, 2, 2, C, 0, 10, -1); ok(C(10) > 49 && C(0) === 55 && 5 * 4.1 > 4 * Math.hypot(4.1, 3) && 5 * 3.9 < 4 * Math.hypot(3.9, 3) && good('v4-o7', 2, 0) === '$x>4$', 'o7'); }
{ const f = (x) => (x * x * (x + 1)) / 2; ok(f(0) === 0 && f(1) === 1, 'c1'); deriv('v4-c1', 0, 0, f); same('v4-c1', 1, 0, ({ x }) => f(x) - x); ok([0.1, 0.5, 0.9].every((x) => f(x) < x) && good('v4-c1', 1, 1).includes('\\leq'), 'c1 inégalité'); val('v4-c1', 2, 0, 100 * f(0.5)); val('v4-c1', 2, 1, 100 * (1 - f(0.8))); let x = 0; while (f(x) < 0.6) x += 0.01; ok(x.toFixed(2) === '0.82' && good('v4-c1', 4, 0) === '0,82', 'c1 python'); ok(f(0.81) < 0.6 && f(0.82) > 0.6 && near(at('v4-c1', 3, 0), 0.8137, 0.005), 'c1 balayage'); }
{ const C = (x) => 0.5 * x * x + 4 * x + 200, M = (x) => C(x) / x, B = (x) => 34 * x - C(x); same('v4-c2', 0, 0, ({ x }) => M(x)); deriv('v4-c2', 0, 1, M); table('v4-c2', 1, 0, (x) => Dn(M, x)); optim('v4-c2', 1, 1, 1, 2, M, 1, 60, -1); same('v4-c2', 2, 0, ({ x }) => C(x + 1) - C(x)); deriv('v4-c2', 2, 1, C);
  let s = 1; while (M(s) > C(s + 1) - C(s)) s += 1e-4; ok(Math.abs(s - at('v4-c2', 3, 0)) < 0.051, 'c2 égalité ' + s); ok(near(M(20), Dn(C, 20), 1e-5) && at('v4-c2', 3, 1) === 20, "c2 C'"); same('v4-c2', 4, 0, ({ x }) => B(x)); optim('v4-c2', 4, 1, 4, 2, B, 1, 60, 1); val('v4-c2', 5, 0, Dn(C, 30), 1e-5); const r = [...Array(61).keys()].filter((k) => k && B(k) >= 0); val('v4-c2', 6, 0, r[0]); val('v4-c2', 6, 1, r[r.length - 1]); }
{ const C = (t) => (20 * t) / (t * t + 4); same('v4-c3', 0, 0, ({ t }) => Dn(C, t)); optim('v4-c3', 1, 0, 1, 1, C, 0, 12, 1); const z = []; for (let i = 1; i < 12000; i++) if (C(i / 1000) >= 4 - 1e-12) z.push(i / 1000); val('v4-c3', 2, 0, z[0]); val('v4-c3', 2, 1, z[z.length - 1]); val('v4-c3', 2, 2, z[z.length - 1] - z[0]); val('v4-c3', 3, 0, Dn(C, 4), 1e-5); }
{ const f = (x) => (4 - 4 * x) / (x * x + 8), fp = (x) => Dn(f, x); val('v4-s3', 0, 0, f(1)); val('v4-s3', 0, 1, fp(-2), 1e-5); val('v4-s3', 0, 2, fp(4), 1e-5); table('v4-s3', 0, 3, f); deriv('v4-s3', 1, 0, f); table('v4-s3', 2, 0, fp); optim('v4-s3', 5, 1, 2, 1, f, -30, 30, 1); optim('v4-s3', null, 0, 2, 2, f, -30, 30, -1); tang('v4-s3', 3, 0, f, 1); table('v4-s3', 4, 0, f); val('v4-s3', 4, 1, 1); val('v4-s3', 5, 0, f(-2)); }
{ // s4 : K et N recalculés à partir du cercle et de la droite
  const K = (m) => { const x = (-4 * m) / (1 + m * m); return [x, m * x + 4]; }; [0.5, 1, 3].forEach((m) => { const [x, y] = K(m); ok(near(x * x + (y - 2) ** 2, 4), 's4 K sur le cercle'); }); same('v4-s4', 1, 1, ({ m }) => -4 / m); same('v4-s4', 2, 0, ({ m }) => K(m)[0]); same('v4-s4', 2, 1, ({ m }) => K(m)[1]); same('v4-s4', 3, 0, ({ x }) => K(-4 / x)[1]);
  const f = (x) => K(-4 / x)[1], g = (x) => (4 * x * x) / (x * x + 16); deriv('v4-s4', 4, 0, g); table('v4-s4', 4, 1, (x) => Dn(g, x)); val('v4-s4', 4, 2, g(0)); tang('v4-s4', 5, 0, f, 4); }
{ const p = (x) => x * x + 4 * x + 16; optim('v4-s5', 0, 0, 0, 1, p, -10, 10, -1); tang('v4-s5', 1, 0, p, 0); const S = (x) => x * x + 4 * x * (32 / (x * x)); same('v4-s5', 2, 0, ({ x }) => 32 / (x * x)); same('v4-s5', 2, 1, ({ x }) => S(x)); deriv('v4-s5', 3, 0, S); table('v4-s5', 3, 1, (x) => Dn(S, x)); optim('v4-s5', 4, 0, 4, 2, S, 0.5, 12, -1); val('v4-s5', 4, 1, 32 / 16); }
{ const u = (k) => seq(3, (x) => 4 - 4 / x, k), v = (k) => 1 / (u(k) - 2), f = (x) => (2 * x + 6) / (x + 2); [1, 2, 3].forEach((k, i) => val('v4-s6', 0, i, u(k))); val('v4-s6', 2, 0, v(0)); val('v4-s6', 2, 1, v(5) - v(4)); [0, 3, 9].forEach((k) => { ok(near(fnOf(A('v4-s6', 3, 0).v, ['n'])({ n: k }), v(k)), 's6 v'); ok(near(fnOf(A('v4-s6', 3, 1).v, ['n'])({ n: k }), u(k)), 's6 u'); }); deriv('v4-s6', 4, 0, f); let k = 0; while (!((2 * k + 6) / (k + 2) < 2.01 - 1e-12)) k++; val('v4-s6', 5, 0, k); }
{ const d2 = (x) => x * x + (x * x - 4.5) ** 2; same('v4-s7', 0, 0, ({ x }) => d2(x)); deriv('v4-s7', 1, 0, d2); table('v4-s7', 1, 1, (x) => Dn(d2, x)); optim('v4-s7', null, 0, 1, 2, d2, -4, 4, -1); val('v4-s7', 2, 0, Math.sqrt(best(d2, 0, 4, -1).y)); setv('v4-s7', 2, 1, [-2, 2]); tang('v4-s7', 3, 0, (x) => x * x, 2); val('v4-s7', 3, 1, -4); val('v4-s7', 4, 0, 4 + 0.25); val('v4-s7', 4, 1, 4 + 64); val('v4-s7', 4, 2, 8.5 ** 2); ok(4.25 + 68 === 72.25, 's7 Pythagore'); }
{ [8, 20, 34].forEach((p) => { const b = best((x) => x * (p / 2 - x), 0, p / 2, 1); ok(Math.abs(fnOf(A('v4-n1', 0, 0).v, ['p'])({ p }) - b.x) < 1e-3 && near(fnOf(A('v4-n1', 0, 1).v, ['p'])({ p }), b.y), 'n1 a'); }); [2, 9, 25].forEach((S) => { const b = best((x) => 2 * x + (2 * S) / x, 0, 12, -1); ok(Math.abs(fnOf(A('v4-n1', 1, 0).v, ['S'])({ S }) - b.x) < 1e-3 && near(fnOf(A('v4-n1', 1, 1).v, ['S'])({ S }), b.y), 'n1 b'); }); }
{ const V = (r) => Math.PI * r * r * (12 - 2 * r); optim('v4-n2', 0, 0, 0, 2, V, 0, 6, 1); val('v4-n2', 0, 1, 12 - 2 * 4); const W = (h) => Math.PI * (81 - (h * h) / 4) * h; optim('v4-n3', 0, 0, 0, 2, W, 0, 18, 1); val('v4-n3', 0, 1, Math.sqrt(81 - at('v4-n3', 0, 0) ** 2 / 4)); optim('v4-n4', 0, 0, 0, 1, (x) => x * (16 - 2 * x) * (10 - 2 * x), 0, 5, 1);
  const aire = (a) => { const m = -2 * a, y0 = 4 - a * a - m * a; return (y0 * (-y0 / m)) / 2; }; optim('v4-n5', 0, 0, 0, 1, aire, 0.05, 2, -1); }
// ================================================================ ch. 4 : types repérés dans des DS et sujets de bac
{ const f = (x) => (x * x + 3 * x + 16) / x; deriv('v4-e8', 0, 0, f); table('v4-e8', 1, 0, (x) => Dn(f, x)); let m = 1; for (let x = 0.5; x < 20; x += 0.001) if (f(x) < f(m)) m = x; val('v4-e8', 1, 1, f(m), 1e-5); val('v4-e8', 1, 2, m, 1e-3);
  let sup = -1e9; for (let x = 0.1; x < 1000; x += 0.1) sup = Math.max(sup, Dn(f, x)); ok(sup < 1.01 && good('v4-e8', 2, 0) === 'Non, aucune', 'e8 pente 2'); const x0 = at('v4-e8', 3, 0); ok(x0 > 0 && near(Dn(f, x0), -3, 1e-5), 'e8 pente -3'); val('v4-e8', 3, 1, f(x0)); }
{ const f = (x) => (6 * x) / (x * x + 9); ok([0.5, 2, 7].every((x) => near(f(-x), -f(x))) && good('v4-s8', 0, 0) === 'impaire', 's8 parité'); deriv('v4-s8', 1, 0, f); table('v4-s8', 1, 1, (x) => Dn(f, x)); tang('v4-s8', 2, 0, f, 0); ok([0.5, 2, 9].every((x) => f(x) < (2 * x) / 3 && f(-x) > (-2 * x) / 3) && good('v4-s8', 3, 0).includes('au-dessus de $T$ pour $x<0$'), 's8 position'); }
{ const f = (x) => x ** 3 - 3 * x + 1; ok([-2, 0, 2].every((x) => near(Dn(f, x), 3 * x * x - 3, 1e-5)) && good('v4-s9', 0, 0).includes('Gamma_1'), 's9 dérivée'); val('v4-s9', 1, 0, f(0)); val('v4-s9', 1, 1, Dn(f, 0), 1e-5); tang('v4-s9', 1, 2, f, 0); const a = at('v4-s9', 2, 0), b = at('v4-s9', 2, 1); ok([-2, 1, 3].every((x) => near(x ** 3 + a * x + b, f(x))), 's9 a, b'); setv('v4-s9', 3, 0, [-2, 2]); ok(near(Dn(f, 2), 9, 1e-5) && near(Dn(f, -2), 9, 1e-5), 's9 pente 9'); }
{ const f = (x) => x * x - 2 * x + 4, g = (x) => x ** 3 + 3 * x * x + 5, T = (h, a, x) => h(a) + Dn(h, a) * (x - a); same('v4-s10', 0, 0, ({ x, a }) => T(f, a, x)); setv('v4-s10', 1, 0, [-2, 2]); ok(near(T(f, 2, 0), 0, 1e-5) && near(T(f, -2, 0), 0, 1e-5), 's10 A'); same('v4-s10', 2, 0, ({ a }) => T(g, a, 0));
  const ph = (a) => -2 * a ** 3 - 3 * a * a + 5; table('v4-s10', 3, 0, (x) => Dn(ph, x)); val('v4-s10', 3, 1, ph(-1)); val('v4-s10', 3, 2, ph(0)); val('v4-s10', 4, 0, T(g, 1, 0), 1e-5); let c = 0; for (let i = -10000; i < 10000; i++) if (T(g, (i + 0.5) / 1000, 0) * T(g, (i + 1.5) / 1000, 0) < 0) c++; val('v4-s10', 4, 1, c); tang('v4-s10', 4, 2, g, 1); }
{ const F = (m) => (x) => x ** 3 + 3 * x * x + m * x + 1; same('v4-p4', 0, 0, ({ x, m }) => Dn(F(m), x)); same('v4-p4', 0, 1, ({ m }) => 6 * 6 - 4 * 3 * m); const cr = (m) => { for (let x = -5; x < 5; x += 0.01) if (F(m)(x + 0.01) < F(m)(x) - 1e-12) return false; return true; }; ok(cr(3) && cr(5) && !cr(2.9) && !cr(0) && good('v4-p4', 1, 0) === '$m\\geq3$', 'p4 croissante');
  const f = F(-9); [[0, 1], [2, 3]].forEach(([v, x]) => { const x0 = at('v4-p4', 2, x); ok(near(Dn(f, x0), 0, 1e-4), 'p4 extremum'); val('v4-p4', 2, v, f(x0)); }); const m = at('v4-p4', 3, 0), z = at('v4-p4', 3, 1); ok(near(Dn(F(m), -2), 0, 1e-4) && near(Dn(F(m), z), 0, 1e-4) && z !== -2, 'p4 m'); ok([-4, 0, 7].every((k) => F(k)(at('v4-p4', 4, 0)) === at('v4-p4', 4, 1)), 'p4 point fixe'); }
{ const S = (x) => 2 * x * (12 - x * x); let m = 1; for (let x = 0; x < 3.46; x += 0.0005) if (S(x) > S(m)) m = x; val('v4-n6', 0, 0, S(m), 1e-5); val('v4-n6', 0, 1, 2 * m, 1e-3); val('v4-n6', 0, 2, 12 - m * m, 1e-3); }
{ const f = (x) => 2 * x ** 3 + 3 * x * x - 12 * x + 1, fp = (x) => Dn(f, x); deriv('v4-ds-1', 0, 0, f); table('v4-ds-1', 1, 0, fp); table('v4-ds-1', 1, 1, fp); val('v4-ds-1', 2, 0, Math.max(...[-3, -2, 1, 2].map(f))); val('v4-ds-1', 2, 1, Math.min(...[-3, -2, 1, 2].map(f))); tang('v4-ds-1', 3, 0, f, 0); }
{ const a = (x) => (3 * x + 1) / (x - 2), b = (x) => (x * x + 8) / (x - 1), c = (x) => 4 * Math.sqrt(x) - x, d = (x) => -(x ** 4) + 2 * x * x + 1, e = (x) => Math.sqrt(6 * x - x * x); [a, b, c, d, e].forEach((f, i) => deriv('v4-ds-2', i, 0, f)); ok(a(3) > a(4) && a(4) > a(9), 'ds2 a');
  table('v4-ds-2', 1, 1, (x) => Dn(b, x)); optim('v4-ds-2', null, 0, 1, 2, b, 1.01, 20, -1); table('v4-ds-2', 2, 1, (x) => Dn(c, x)); optim('v4-ds-2', null, 0, 2, 2, c, 0, 20, 1); table('v4-ds-2', 3, 1, (x) => Dn(d, x)); optim('v4-ds-2', null, 0, 3, 2, d, -2, 2, 1); table('v4-ds-2', 4, 1, (x) => Dn(e, x)); optim('v4-ds-2', null, 0, 4, 2, e, 0, 6, 1); }
{ const h = (x) => x ** 3 - 12 * x + 16; deriv('v4-ds-3', 0, 0, h); table('v4-ds-3', 0, 1, (x) => Dn(h, x)); optim('v4-ds-3', 1, 1, 0, 2, h, 0, 6, -1); same('v4-ds-3', 2, 0, ({ x }) => h(x)); ok(h(-5) < 0 && A('v4-ds-3', 2, 1).v === false, 'ds3'); }
{ const S = (r) => 2 * Math.PI * r * r + 2 * Math.PI * r * (16 / (r * r)); same('v4-ds-4', 0, 0, ({ r }) => 16 / (r * r)); same('v4-ds-4', 0, 1, ({ r }) => S(r)); same('v4-ds-4', 1, 0, ({ r }) => Dn(S, r)); table('v4-ds-4', 1, 1, (r) => Dn(S, r)); optim('v4-ds-4', 2, 0, 2, 2, S, 0.3, 9, -1); val('v4-ds-4', 2, 1, 16 / 4); }
{ same('v4-ds-5', 0, 0, ({ x, a, b }) => Dn((t) => a * t + b / t, x)); const a = at('v4-ds-5', 0, 1), b = at('v4-ds-5', 0, 2), f = (x) => a * x + b / x, m = best(f, 0.2, 12, -1); ok(near(m.y, 12) && Math.abs(m.x - 3) < 1e-3, 'ds5'); deriv('v4-ds-5', 1, 0, f); table('v4-ds-5', 1, 1, (x) => Dn(f, x)); }
// aucun exercice fixe du chapitre 4 ne doit échapper à cette vérification
{ const src = fs.readFileSync(__filename, 'utf8'); for (const p of win.PROBLEMS) if (/^v4-/.test(p.id)) ok(src.includes(`'${p.id}'`), 'pas de vérification pour ' + p.id); }
// ================================================================ CH. 2
{ [1, 2, 4].forEach((k, i) => val('s2-g1', 0, i, 3 * k - 2)); [1, 2, 3, 4].forEach((k, i) => val('s2-g1', 1, i, seq(-2, (v) => 3 * v - 2, k))); val('s2-g1', 2, 0, 298); }
{ same('s2-g2', 0, 0, ({ n }) => 2 * (n + 1) ** 2 - 1); val('s2-g2', 1, 0, 2 * 16 - 1); [1, 2, 3].forEach((k, i) => val('s2-g2', 1, i + 1, seq(2, (v) => 2 * v * v - 1, k)));
  [1, 2, 3].forEach((k, i) => val('s2-g2', 2, i, seq(3, (w) => 0.5 * w - 7, k))); }
{ [1, 2, 3].forEach((k, i) => val('s2-g3', 0, i, seq(4, (u) => 2 * u - 3, k))); same('s2-g3', 1, 1, ({ n }) => 2 ** n + 3); val('s2-g3', 1, 2, seq(4, (u) => 2 * u - 3, 15));
  [1, 2, 3, 100].forEach((k, i) => val('s2-g3', 2, i, seq(2, (a) => 1 / (1 - a), k), 1e-9)); }
{ same('s2-a1', 0, 0, ({ n }) => 3 + 2 * n); val('s2-a1', 0, 1, 15); val('s2-a1', 0, 2, sum(0, 10, (k) => 3 + 2 * k));
  val('s2-a1', 1, 2, 13 - 70); val('s2-a1', 1, 3, sum(0, 12, (k) => 13 - 5 * k)); ok(13 - 5 === 8 && 13 - 25 === -12, 'a1 b'); val('s2-a1', 2, 0, (1006 + 2) / 7); }
{ val('s2-a2', 0, 0, sum(1, 10, (k) => k)); val('s2-a2', 0, 1, sum(1, 99, (k) => k)); val('s2-a2', 1, 0, sum(1, 13, (k) => 7 - 2 * k)); same('s2-a2', 2, 0, ({ n }) => n * n); ok(sum(1, 7, (k) => 2 * k - 1) === 49, 'impairs'); }
{ val('s2-a3', 0, 2, 30 + 11 * 1.5); val('s2-a3', 1, 0, sum(1, 24, (k) => 30 + 1.5 * (k - 1))); }
{ [1, 2, 3].forEach((k, i) => val('s2-q1', 0, i, 3 * 4 ** k)); val('s2-q1', 1, 0, 2 * 3 ** 9); val('s2-q1', 1, 1, sum(0, 8, (k) => 2 * 3 ** k)); val('s2-q1', 1, 2, sum(1, 9, (k) => 2 * 3 ** k)); val('s2-q1', 2, 0, sum(0, 12, (k) => (1 / 3) ** k), 1e-12); }
{ val('s2-q2', 0, 0, sum(1, 10, (k) => 4 * (1 / 3) ** (k - 1)), 1e-12); val('s2-q2', 1, 0, sum(0, 11, (k) => 5 ** k)); same('s2-q2', 2, 0, ({ n }) => (3 ** n - 1) / 2); ok(sum(0, 4, (k) => 3 ** k) === (3 ** 5 - 1) / 2, '3^k'); }
{ [1, 2, 3].forEach((k, i) => val('s2-q3', 0, i, 2000 * 1.1 ** k, 1e-9)); val('s2-q3', 1, 0, sum(0, 19, (k) => 2000 * 1.1 ** k), 1e-9); val('s2-q3', 2, 0, sum(0, 63, (k) => 2 ** k)); }
{ val('s2-v1', 0, 0, 2); val('s2-v1', 0, 1, 101 / 100); same('s2-v1', 0, 2, ({ n }) => (n + 3) / (n + 2) - (n + 2) / (n + 1)); same('s2-v1', 1, 0, ({ n }) => (n + 1) ** 2 - 5 * (n + 1) - (n * n - 5 * n)); }
{ val('s2-al1', 0, 0, seq(4, (u) => 2 * u - 3, 3)); let u = 2000, k = 0; while (u < 5000) { u *= 1.1; k++; } val('s2-al1', 1, 0, k);
  [2, 3, 5].forEach((m, i) => val('s2-al1', 2, i, seq(1, (h) => 2 * h + 1, m - 1))); same('s2-al1', 2, 3, ({ n }) => 2 ** n - 1); }
{ val('s2-p1', 0, 0, seq(400, (a) => 0.75 * a + 400, 1)); val('s2-p1', 0, 1, seq(400, (a) => 0.75 * a + 400, 2)); val('s2-p1', 1, 1, 400 - 1600);
  same('s2-p1', 1, 2, ({ n }) => 1600 - 1200 * 0.75 ** n); for (const k of [3, 7]) ok(near(seq(400, (a) => 0.75 * a + 400, k), 1600 - 1200 * 0.75 ** k), 'p1 formule ' + k);
  let a = 400, d = 0; while (a < 1500) { a = 0.75 * a + 400; d++; } val('s2-p1', 2, 1, d); }

// ================================================================ CH. 2 — ajouts : tout est recalculé terme à terme (simulation)
const first = (cond, from = 0, max = 100000) => { for (let k = from; k <= max; k++) if (cond(k)) return k; return NaN; };
const opt = (id, qi, ai) => { const a = A(id, qi, ai); return a.options[a.correct[0]]; };
const trend = (u, from = 0, N = 60) => { let up = true, down = true; for (let k = from; k < N; k++) { const d = u(k + 1) - u(k); if (d < -1e-12) up = false; if (d > 1e-12) down = false; } return up ? 'c' : down ? 'd' : 'x'; };
const isArith = (u) => { const r = u(1) - u(0); for (let k = 0; k < 30; k++) if (!near(u(k + 1) - u(k), r, 1e-9)) return false; return true; };
const isGeo = (u) => { const q = u(1) / u(0); for (let k = 0; k < 30; k++) if (!near(u(k + 1) / u(k), q, 1e-9)) return false; return true; };
// expression attendue en n comparée à une suite calculée, sur les entiers
const atInts = (id, qi, ai, u, from = 0, to = 20) => { const a = A(id, qi, ai), g = fnOf(a.v, a.vars || ['n']); for (let k = from; k <= to; k++) ok(near(g({ n: k }), u(k), 1e-9), `${tag(id, qi, ai)} en n=${k} : ${g({ n: k })} vs ${u(k)}`); };
// arrondi : la valeur arrondie est acceptée, l'arrondi voisin est refusé
const rounding = (id, qi, ai, exact, step) => { const a = A(id, qi, ai), r = Math.round(exact / step) * step, s = (x) => String(+x.toFixed(6));
  ok(MC.check(a, s(r)).status === 'ok', `${tag(id, qi, ai)} : l'arrondi ${s(r)} est refusé`);
  for (const w of [r - step, r + step]) ok(MC.check(a, s(w)).status !== 'ok', `${tag(id, qi, ai)} : le mauvais arrondi ${s(w)} est accepté`); };
const TR3 = { c: 'croissante', d: 'décroissante', x: 'ni croissante ni décroissante' };
{ const f = (x) => (2 * x + 1) / (x + 3); [0, 1, 5].forEach((k, i) => val('s2-g4', 0, i, f(k))); same('s2-g4', 1, 0, ({ n }) => f(n + 1)); same('s2-g4', 1, 1, ({ n }) => f(2 * n)); val('s2-g4', 2, 0, first((k) => near(f(k), 19 / 12))); }
{ const u = (k) => seq(1, (v, i) => v + 2 * i + 3, k); [1, 2, 3, 4].forEach((k, i) => val('s2-g5', 0, i, u(k))); atInts('s2-g5', 1, 0, u, 0, 40); val('s2-g5', 2, 0, u(99)); }
{ const m = (k) => seq(4, (v) => v + 3, k - 1); val('s2-g6', 0, 0, m(4)); val('s2-g6', 0, 1, m(10)); ok(opt('s2-g6', 1, 0).includes('a_n+3'), 's2-g6 relation'); atInts('s2-g6', 1, 1, m, 1, 30); val('s2-g6', 2, 0, first((k) => m(k) === 301, 1)); }
{ const u = (k) => k * k - 4 * k + 1; same('s2-g7', 0, 0, ({ n }) => u(n - 1)); same('s2-g7', 0, 1, ({ n }) => u(n + 1)); same('s2-g7', 1, 0, ({ n }) => u(n + 1) - u(n)); same('s2-g7', 1, 1, ({ n }) => u(2 * n));
  let mi = Infinity, am = -1; for (let k = 0; k < 200; k++) if (u(k) < mi) { mi = u(k); am = k; } val('s2-g7', 2, 0, mi); val('s2-g7', 2, 1, am); }
{ const yes = (id, qi, ai, b) => ok((A(id, qi, ai).correct[0] === 0) === b, `${tag(id, qi, ai)} : nature`);
  yes('s2-a4', 0, 0, isArith((k) => 5 - 3 * k)); val('s2-a4', 0, 1, -3); yes('s2-a4', 1, 0, isArith((k) => k * k + 1));
  same('s2-a4', 2, 0, ({ n }) => (n + 1) ** 2 - n * n); yes('s2-a4', 2, 1, isArith((k) => (k + 1) ** 2 - k * k)); val('s2-a4', 2, 2, 2); val('s2-a4', 3, 0, -0.5); val('s2-a4', 3, 1, seq(2, (w) => w - 0.5, 10)); }
{ let s = null; for (let r = -50; r <= 50; r++) for (let u0 = -100; u0 <= 100; u0++) if (u0 + 3 * r === 11 && u0 + 10 * r === 32) s = { r, u0 };
  val('s2-a5', 0, 0, s.r); val('s2-a5', 0, 1, s.u0); const u = (k) => s.u0 + k * s.r; atInts('s2-a5', 1, 0, u); val('s2-a5', 1, 1, u(50));
  val('s2-a5', 2, 0, first((k) => u(k) === 2024)); ok(A('s2-a5', 2, 1).v === !isNaN(first((k) => u(k) === 2025, 0, 5000)), 's2-a5 2025'); val('s2-a5', 3, 0, sum(0, 20, u)); }
{ val('s2-a6', 0, 0, sum(1, 100, (k) => 2 * k)); val('s2-a6', 1, 0, sum(10, 50, () => 1)); val('s2-a6', 1, 1, sum(10, 50, (k) => k)); val('s2-a6', 2, 0, sum(1, 100, (k) => 3 * k)); val('s2-a6', 3, 0, first((k) => sum(1, k, (j) => j) >= 1000)); }
{ const u = (k) => seq(20, (v) => v + 5, k - 1); atInts('s2-a7', 0, 0, u, 1, 30); val('s2-a7', 0, 1, u(10)); val('s2-a7', 1, 0, sum(1, 10, u)); val('s2-a7', 2, 0, first((k) => sum(1, k, u) >= 1000, 1)); }
{ const p = (k) => seq(16, (v) => v + 3, k - 1); val('s2-a8', 0, 0, p(20)); val('s2-a8', 0, 1, sum(1, 20, p)); val('s2-a8', 1, 0, first((k) => sum(1, k, p) >= 1500, 1)); }
{ const yes = (id, qi, ai, b) => ok((A(id, qi, ai).correct[0] === 0) === b, `${tag(id, qi, ai)} : nature`);
  yes('s2-q4', 0, 0, isGeo((k) => 3 * 2 ** k)); val('s2-q4', 0, 1, 2); const v = (k) => 5 ** k / 3 ** (k + 1); yes('s2-q4', 1, 0, isGeo(v)); val('s2-q4', 1, 1, v(1) / v(0)); val('s2-q4', 1, 2, v(0));
  yes('s2-q4', 2, 0, isGeo((k) => 2 ** k + 1)); const t = (k) => -2 / 3 ** k; val('s2-q4', 3, 0, t(1) / t(0)); val('s2-q4', 3, 1, t(0)); }
{ const q = Math.cbrt(324 / 12), u0 = 12 / q ** 2; val('s2-q5', 0, 0, q); val('s2-q5', 0, 1, u0); atInts('s2-q5', 0, 2, (k) => u0 * q ** k); ok(near(u0 * q ** 5, 324), 's2-q5 u5');
  const r = Math.sqrt(2 / 8), v0 = 8 / r; val('s2-q5', 1, 0, r); val('s2-q5', 1, 1, v0); val('s2-q5', 1, 2, sum(0, 7, (k) => v0 * r ** k)); }
{ const v = (k) => seq(24000, (x) => 0.85 * x, k); val('s2-q6', 0, 0, v(1), 1e-9); val('s2-q6', 0, 1, v(2), 1e-9); atInts('s2-q6', 0, 2, v); rounding('s2-q6', 1, 0, v(5), 1);
  val('s2-q6', 2, 0, first((k) => v(k) < 6000)); rounding('s2-q6', 3, 0, 100 * (1 - v(3) / v(0)), 0.1); }
{ const a = (k) => seq(1000, (x) => x + 40, k), b = (k) => seq(1000, (x) => 1.03 * x, k); atInts('s2-q7', 0, 0, a); atInts('s2-q7', 0, 1, b); ok(opt('s2-q7', 0, 2).startsWith('(aₙ) arithmétique'), 's2-q7 nature');
  val('s2-q7', 1, 0, a(10)); rounding('s2-q7', 1, 1, b(10), 0.01); const N = first((k) => b(k) > a(k), 1); val('s2-q7', 2, 0, N); ok([...Array(200).keys()].every((j) => b(N + j) > a(N + j)), 's2-q7 reste devant'); }
{ const h = (k) => seq(10, (x) => 0.6 * x, k); [1, 2, 3].forEach((k, i) => val('s2-q8', 0, i, h(k), 1e-9)); atInts('s2-q8', 0, 3, h); let d = 10; for (let k = 1; k <= 4; k++) d += 2 * h(k); val('s2-q8', 1, 0, d, 1e-9); val('s2-q8', 2, 0, first((k) => h(k) < 0.01)); }
{ const u = (k) => 2 ** k / k, v = (k) => k / 2 ** k; [1, 2, 3].forEach((k, i) => val('s2-v2', 0, i, u(k))); same('s2-v2', 1, 0, ({ n }) => (2 ** (n + 1) / (n + 1)) / (2 ** n / n));
  ok(opt('s2-v2', 1, 1).startsWith(TR3[trend(u, 1)]), 's2-v2 u'); same('s2-v2', 2, 0, ({ n }) => ((n + 1) / 2 ** (n + 1)) / (n / 2 ** n)); ok(opt('s2-v2', 2, 1).startsWith(TR3[trend(v, 1)]), 's2-v2 v'); }
{ const f = (x) => (3 * x - 1) / (x + 2); deriv('s2-v3', 0, 0, f); ok(opt('s2-v3', 1, 0) === TR3[trend(f)], 's2-v3 sens'); same('s2-v3', 2, 0, ({ n }) => 3 - f(n)); ok(A('s2-v3', 2, 1).v === [...Array(1000).keys()].every((k) => f(k) < 3), 's2-v3 vf'); }
{ const u = (k) => seq(1, (v, i) => v - 2 * i + 5, k); [1, 2, 3, 4].forEach((k, i) => val('s2-v4', 0, i, u(k))); atInts('s2-v4', 1, 0, (k) => u(k + 1) - u(k));
  let mx = -Infinity, am = -1; for (let k = 0; k < 100; k++) if (u(k) > mx) { mx = u(k); am = k; } ok(trend(u, 0, am) === 'c' && trend(u, am) === 'd' && opt('s2-v4', 1, 1).includes('u₃') && am === 3, 's2-v4 sens'); val('s2-v4', 2, 0, mx); }
{ [[5, 0.9], [-2, 3], [-4, 0.5], [7, -0.5], [0.5, 1.5]].forEach(([u0, q], i) => ok(opt('s2-v5', i, 0) === TR3[trend((k) => u0 * q ** k)], `s2-v5 ${i}`)); }
{ const run = (lim) => { let v = 24000, k = 0; while (v >= lim) { v = 0.85 * v; k++; } return k; }; ok(opt('s2-al2', 0, 0) === 'v >= 6000', 's2-al2 condition'); val('s2-al2', 1, 0, run(6000)); val('s2-al2', 2, 0, run(12000)); }
{ const somme = (m) => { let s = 0, u = 3; for (let i = 0; i < m + 1; i++) { s += u; u += 4; } return s; }; ok(opt('s2-al3', 0, 0).startsWith('u₀ + u₁'), 's2-al3 sens');
  val('s2-al3', 1, 0, somme(2)); val('s2-al3', 1, 1, somme(10)); atInts('s2-al3', 2, 0, somme, 0, 30); }
{ ok(opt('s2-al4', 0, 0) === '1, 2, 3, 4', 's2-al4 range'); let u = 1; const t = []; for (let i = 1; i < 5; i++) { u = u * i + 1; t.push(u); } [0, 1, 2].forEach((j) => val('s2-al4', 1, j, t[j])); val('s2-al4', 1, 3, u); }
{ const Lst = [0, 1, 2, 3, 4, 5].map((k) => 2 * 3 ** k); ok(opt('s2-al5', 0, 0).includes('u₀ à u₅'), 's2-al5 liste'); val('s2-al5', 0, 1, Lst.length); val('s2-al5', 0, 2, Lst[5]); val('s2-al5', 1, 0, Lst.reduce((s, x) => s + x, 0)); }
{ const a = (k) => seq(1000, (x) => 0.9 * x + 300, k); val('s2-p2', 0, 0, a(1), 1e-9); val('s2-p2', 0, 1, a(2), 1e-9); ok(opt('s2-p2', 0, 2).includes('0{,}9'), 's2-p2 relation');
  val('s2-p2', 1, 0, (a(2) - 3000) / (a(1) - 3000), 1e-9); val('s2-p2', 1, 1, a(0) - 3000); atInts('s2-p2', 1, 2, a, 0, 40); ok(A('s2-p2', 2, 0).v === [...Array(500).keys()].some((k) => a(k) > 3000), 's2-p2 vf'); val('s2-p2', 2, 1, first((k) => a(k) >= 2500)); }
{ const u = (k) => seq(1, (x) => x / (1 + 2 * x), k); [1, 2, 3].forEach((k, i) => val('s2-p3', 0, i, u(k), 1e-9)); val('s2-p3', 1, 0, 1 / u(1) - 1 / u(0), 1e-9); atInts('s2-p3', 1, 1, (k) => 1 / u(k)); atInts('s2-p3', 1, 2, u);
  val('s2-p3', 2, 0, u(100), 1e-9); ok(opt('s2-p3', 2, 1) === TR3[trend(u)], 's2-p3 sens'); }
{ const p = (k) => seq(200, (x) => 0.8 * x + 10, k); val('s2-p4', 0, 0, p(1), 1e-9); val('s2-p4', 0, 1, p(2), 1e-9); ok(near(0.8 * 50 + 10, 50), 'point fixe'); val('s2-p4', 1, 0, 50); val('s2-p4', 1, 1, 0.8); val('s2-p4', 1, 2, p(0) - 50); atInts('s2-p4', 1, 3, p, 0, 40);
  ok(A('s2-p4', 2, 0).v === [...Array(500).keys()].some((k) => p(k) <= 0), 's2-p4 vf'); val('s2-p4', 2, 1, first((k) => p(k) < 60)); }
{ const a = (k) => seq(50, (x) => x + 2, k - 1), b = (k) => seq(40, (x) => 1.04 * x, k - 1); atInts('s2-p5', 0, 0, a, 1, 30); atInts('s2-p5', 0, 1, b, 1, 30); val('s2-p5', 1, 0, sum(1, 12, a)); rounding('s2-p5', 1, 1, sum(1, 12, b), 0.01);
  const N = first((k) => b(k) > a(k), 1); val('s2-p5', 2, 0, N); ok([...Array(200).keys()].every((j) => b(N + j) > a(N + j)), 's2-p5 reste devant'); }
{ const F = [0, 1, 1]; for (let k = 3; k <= 20; k++) F[k] = F[k - 1] + F[k - 2]; val('s2-p6', 0, 0, F[6]); val('s2-p6', 0, 1, F[10]); val('s2-p6', 0, 2, F[12]); val('s2-p6', 1, 0, sum(1, 10, (k) => F[k]));
  val('s2-p6', 2, 0, F[13] / F[12], 1e-9); rounding('s2-p6', 2, 0, F[13] / F[12], 0.001); const Fu = (k) => F[k + 1]; ok(opt('s2-p6', 2, 1).startsWith('ni') && !isArith(Fu) && !isGeo(Fu), 's2-p6 nature'); }
{ const T = (k) => sum(1, k, (j) => j); val('s2-p7', 0, 0, T(10)); val('s2-p7', 0, 1, T(100)); atInts('s2-p7', 0, 2, T, 1, 40); atInts('s2-p7', 1, 0, (k) => T(k + 1) - T(k), 1, 40); atInts('s2-p7', 1, 1, (k) => T(k) + T(k - 1), 1, 40); val('s2-p7', 2, 0, first((k) => T(k) === 210, 1)); }
{ ok(A('s2-vf2', 1, 0).v === false && trend((k) => -1 / (k + 1)) === 'c', 's2-vf2 contre-exemple 1'); ok(A('s2-vf2', 2, 0).v === false && trend((k) => -(2 ** k)) === 'd', 's2-vf2 contre-exemple 2');
  ok(A('s2-vf2', 4, 0).v === (trend((k) => seq(0, (v, i) => v + i - 3, k), 3) === 'c'), 's2-vf2 rang 3'); }
{ ok(opt('s2-vf3', 0, 0) === `$${sum(1, 50, (k) => k)}$`, 's2-vf3 a'); ok(opt('s2-vf3', 1, 0) === `$${4 + 20 * 3}$`, 's2-vf3 b'); ok(opt('s2-vf3', 2, 0) === `$${5 * 2 ** 6}$`, 's2-vf3 c'); ok(opt('s2-vf3', 3, 0) === `$${sum(5, 20, () => 1)}$`, 's2-vf3 d'); ok(opt('s2-vf3', 4, 0).includes('q^{n+1}}{1-q}'), 's2-vf3 e'); }
{ const u = (k) => (k + 3) / (2 * k + 1); [0, 1, 2].forEach((k, i) => val('s2-ds1', 0, i, u(k))); same('s2-ds1', 0, 3, ({ n }) => u(n + 1)); const v = (k) => seq(2, (x) => x / 2 + 3, k); [1, 2, 3].forEach((k, i) => val('s2-ds1', 1, i, v(k))); }
{ atInts('s2-ds2', 0, 0, (k) => -3 + 4 * k); val('s2-ds2', 0, 1, -3 + 4 * 25); val('s2-ds2', 0, 2, sum(0, 25, (k) => -3 + 4 * k)); atInts('s2-ds2', 1, 0, (k) => 3 * 2 ** k); val('s2-ds2', 1, 1, 3 * 2 ** 8); val('s2-ds2', 1, 2, sum(0, 8, (k) => 3 * 2 ** k));
  val('s2-ds2', 2, 0, sum(0, 7, (k) => 3 ** k)); let c = 0, s = 0; for (let x = 7; x <= 100; x += 3) { c++; s += x; } val('s2-ds2', 3, 0, c); val('s2-ds2', 3, 1, s); val('s2-ds2', 4, 0, sum(0, 10, (k) => (-2) ** k)); }
{ const u = (k) => 2 * k * k - 9 * k + 1; same('s2-ds3', 0, 0, ({ n }) => u(n + 1) - u(n)); ok(u(0) > u(1) && u(1) > u(2) && trend(u, 2) === 'c' && opt('s2-ds3', 0, 1).includes('u₂'), 's2-ds3 a');
  ok(opt('s2-ds3', 1, 0) === TR3[trend((k) => -3 * 0.5 ** k)], 's2-ds3 b'); const w = (k) => k / (k + 1); same('s2-ds3', 2, 0, ({ n }) => w(n + 1) - w(n)); ok(opt('s2-ds3', 2, 1) === TR3[trend(w)], 's2-ds3 c'); }
{ const u = (k) => seq(5, (x) => 3 * x - 4, k); val('s2-ds4', 0, 0, u(1)); val('s2-ds4', 0, 1, u(2)); val('s2-ds4', 0, 2, 2); ok(2 === 3 * 2 - 4, 'ds4 l'); val('s2-ds4', 1, 0, (u(2) - 2) / (u(1) - 2)); val('s2-ds4', 1, 1, u(0) - 2);
  atInts('s2-ds4', 1, 2, u, 0, 15); val('s2-ds4', 1, 3, u(4)); val('s2-ds4', 2, 0, sum(0, 3, u)); }
{ let s = null; for (let r = -50; r <= 50; r++) for (let u0 = -100; u0 <= 100; u0++) if (u0 + 4 * r === 17 && 2 * u0 + 9 * r === 37) s = { r, u0 }; val('s2-ds5', 0, 0, s.u0); val('s2-ds5', 0, 1, s.r);
  const q = (-1 + Math.sqrt(1 + 4 * 12)) / 2; ok(near(6 * (1 + q + q * q), 78), 'ds5 q'); val('s2-ds5', 1, 0, q); val('s2-ds5', 1, 1, 6 / q); }
// ================================================================ CH. 2 — deuxième banque (ch2-pb.js) : simulations, sans reprendre les formules des corrigés
{ const at2 = (id, qi, ai) => fnOf(A(id, qi, ai).v, [])({});
  const nums = (id, qi, ai, vs, t) => vs.forEach((v, i) => val(id, qi, ai + i, v, t));
  const vfq = (id, qi, b, ai = 0) => ok(A(id, qi, ai).v === b, `${id} Q${qi + 1} : vrai/faux`);
  const sens = (id, qi, ai, u, from = 0) => ok(opt(id, qi, ai) === TR3[trend(u, from)], `${tag(id, qi, ai)} : sens de variation`);
  const nat = (id, qi, ai, u) => { const o = opt(id, qi, ai), y = isGeo(u), z = isArith(u); ok(/^oui/.test(o) ? y || z : o === 'non' && !y && !z, `${tag(id, qi, ai)} : nature (${o})`); const m = /^oui, (?:de )?raison \$?(.*?)\$?$/.exec(o); if (m) { const r = fnOf(m[1].replace('−', '-').replace(/\\dfrac(\d)(\d)/, '$1/$2'), [])({}); ok(near(r, y ? u(1) / u(0) : u(1) - u(0)), `${tag(id, qi, ai)} : raison ${r}`); } };
  const U = (u0, rec) => (k) => seq(u0, rec, k);
  // --- réactiver
  { const f = (x) => 16 - x * x, h = (x) => (x - 2) ** 2 + 5; same('s2-r1', 1, 0, ({ n }) => f(n - 1)); ok(near((2.3 + 3) * (5 - 2.3), f(1.3)), 'r1 factorisée'); same('s2-r1', 2, 0, ({ n }) => h(n + 1)); same('s2-r1', 2, 1, ({ n }) => h(n + 1) - h(n)); }
  { const f = (x) => 2 * x * x - 3 * x + 1, g = (x) => (2 * x + 1) / (3 * x + 4); same('s2-r2', 0, 0, ({ n }) => f(n + 1)); same('s2-r2', 0, 1, ({ n }) => f(2 * n)); same('s2-r2', 1, 0, ({ n }) => g(n - 1)); same('s2-r2', 1, 1, ({ n }) => g(n + 1)); }
  vfq('s2-r3', 0, first((k) => 3 * k + 5 >= 200) === 66); vfq('s2-r3', 1, first((k) => 2 - 7 * k <= -500) === 72); nums('s2-r3', 2, 0, [1 / 3 - 1 / 5, 1 / (1 / 3 - 1 / 5)]); same('s2-r3', 3, 0, ({ n }) => 1 / n - 1 / (n + 2)); same('s2-r3', 3, 1, ({ n }) => 1 / (1 / n - 1 / (n + 2)));
  val('s2-r4', 0, 1, 5 * 2 ** 3); val('s2-r4', 1, 0, 7 ** 5 / 7 ** 3); same('s2-r4', 1, 1, ({ n }) => 3 ** n * 3 ** 5); same('s2-r4', 1, 2, ({ n }) => (2 ** 3) ** n); val('s2-r4', 1, 3, 10 ** -5 * 10 ** 3); same('s2-r4', 1, 4, ({ n }) => 4 ** n * 5 ** n);
  vfq('s2-r4', 2, [0, 1, 2, 5].every((k) => 5 ** (k + 1) - 5 ** k === 4 * 5 ** k)); vfq('s2-r4', 3, [0, 1, 2, 5].every((k) => 2 ** (k + 1) + 2 ** k === 2 ** (2 * k + 1))); nums('s2-r4', 4, 0, [2 ** 12 / 2 ** 9, 3 ** 9 / 3 ** 7]); ok(near((1 - (1 / 3) ** 4) / (1 - 1 / 3), 1.5 * (1 - 1 / 81)), 'r4 quotient');
  nums('s2-r5', 1, 0, [1 - 0.12, 1 + 3.5 / 100, (0.7 - 1) * 100]); val('s2-r5', 2, 0, (100 * 250) / 2500); vfq('s2-r5', 3, near(20000 * 1.1 * 1.1, 24000)); vfq('s2-r5', 4, near(1.25 * 0.8, 1)); ok(near(at2('s2-r5', 5, 0) * 1.25, 60), 'r5 prix');
  // --- modes de génération
  { const v = [5, 9, 2, 7, 9, 0, -3, 12]; nums('s2-g8', 0, 0, [v[2], v[5]]); setv('s2-g8', 0, 2, v.map((x, i) => (x === 9 ? i + 1 : 0)).filter(Boolean)); nums('s2-g8', 1, 0, [3, 19, 20]); nums('s2-g8', 2, 0, [1, 2, 3].map(U(2, (x) => x * x))); atInts('s2-g8', 3, 0, U(0, (x) => x + 4)); val('s2-g8', 3, 2, U(0, (x) => x + 4)(6)); }
  nums('s2-g9', 0, 1, [1, 2, 3].map(U(-2, (x) => 3 * x + 7))); nums('s2-g9', 1, 0, [1, 2, 3].map(U(4, (x) => 3 * x - 5))); atInts('s2-g9', 2, 0, (k) => k * k * k - 2); nums('s2-g9', 2, 1, [-2, 25]); nums('s2-g9', 3, 0, [2, 6, 8].map((k) => k / 4 + 3));
  { const a = (k) => { let c = 0; for (let r = 1; r <= k; r++) for (let j = 0; j < r; j++) c++; return c; }, b = (k) => { let c = 0; for (let i = 0; i <= k; i++) for (let j = 0; j <= k; j++) if (i || j < k) c++; return c; }; nums('s2-g10', 0, 0, [a(4), a(5)]); ok([1, 2, 3, 7].every((k) => a(k + 1) === a(k) + k + 1), 'g10 relation'); val('s2-g10', 1, 0, a(20)); val('s2-g10', 2, 0, b(4)); atInts('s2-g10', 2, 1, b, 1, 12); }
  { const tours = (j) => { let t = 0, m = 0; while (j > 1) { m += j / 2; j /= 2; t++; } return [t, m]; }; nums('s2-g12', 0, 0, [2, 4, 8]); ok([2, 4, 8].every((j, i) => tours(j)[0] === i + 1), 'g12 tours'); atInts('s2-g12', 1, 1, U(1, (x) => 2 * x), 1, 12); nums('s2-g12', 2, 0, [first((k) => tours(2 ** k)[0] === 6, 1) === 6 ? 64 : 0, tours(128)[0]]); val('s2-g12', 3, 0, tours(128)[1]); }
  { const f = (k) => 1 + 3 * sum(2, k, () => 1), p = (k) => { let c = 0; for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) c++; return c; }; nums('s2-g13', 0, 0, [f(5), f(6)]); atInts('s2-g13', 0, 3, f, 1, 15); nums('s2-g13', 1, 0, [1, 2, 3, 4].map(p)); ok([1, 2, 5].every((k) => p(k + 1) === p(k) + k), 'g13 relation'); val('s2-g13', 2, 1, p(10)); atInts('s2-g13', 3, 0, p, 1, 15); }
  { let Q = [[0, 0], [8, 0], [8, 8], [0, 8]]; const ar = [], pe = [], co = []; for (let k = 0; k < 8; k++) { let a = 0, p = 0; Q.forEach((q, i) => { const r = Q[(i + 1) % 4]; a += q[0] * r[1] - r[0] * q[1]; p += Math.hypot(q[0] - r[0], q[1] - r[1]); }); ar.push(Math.abs(a) / 2); pe.push(p); co.push(p / 4); Q = Q.map((q, i) => { const r = Q[(i + 1) % 4]; return [(q[0] + r[0]) / 2, (q[1] + r[1]) / 2]; }); }
    nums('s2-g14', 0, 0, ar.slice(0, 3)); atInts('s2-g14', 1, 1, (k) => ar[k - 1], 1, 8); nums('s2-g14', 2, 0, [co[1] / co[0], co[1], pe[2]]); nums('s2-g14', 3, 0, [36, 18, 9]); atInts('s2-g14', 4, 0, (k) => k * (k + 1)); val('s2-g14', 4, 1, 11 * 12); }
  { const x = [0, 6]; for (let k = 2; k < 60; k++) x[k] = (x[k - 1] + x[k - 2]) / 2; nums('s2-g15', 1, 0, x.slice(2, 6)); val('s2-g15', 2, 0, (x[3] - x[2]) / (x[2] - x[1])); val('s2-g15', 2, 1, x[1] - x[0]); val('s2-g15', 3, 0, x[59]); ok([0, 1, 4, 9].every((k) => near(x[k], 4 * (1 - (-0.5) ** k))), 'g15 formule'); }
  nums('s2-g16', 1, 0, [4, 16, 64]); atInts('s2-g16', 1, 3, U(1, (x) => 4 * x), 0, 10); val('s2-g16', 2, 0, U(1, (x) => 4 * x)(5));
  { const v = U(10000, (x) => 1.04 * x - 500); nums('s2-g17', 0, 0, [v(1), v(2)]); ok(!isArith(v) && !isGeo(v), 'g17 nature'); val('s2-g17', 2, 0, (v(2) - 12500) / (v(1) - 12500)); val('s2-g17', 2, 1, v(0) - 12500); atInts('s2-g17', 2, 2, v, 0, 45); val('s2-g17', 3, 0, first((k) => v(k) < 0)); }
  nums('s2-g18', 0, 0, [1, 2, 3].map(U(3, (x) => x * x - 5))); nums('s2-g18', 1, 0, [1, 2].map(U(1, (x) => Math.sqrt(3 * x * x + 1)))); nums('s2-g18', 2, 0, [0, 3].map((k) => Math.sqrt(k * k + 16) - k)); nums('s2-g18', 3, 0, [0, 1, 100].map((k) => (-1) ** k + 3)); nums('s2-g18', 4, 0, [0, 2, 10].map((k) => (k + 6) / (k * k + 2)));
  { const dis = (s) => s.replace(/(\d)\1*/g, (g) => g.length + g[0]); ok(['1', '11', '21', '1211'].every((s, i) => dis(s) === ['11', '21', '1211', '111221'][i]), 'g19 règle'); nums('s2-g19', 0, 0, [+dis('111221'), +dis(dis('111221'))]); let t = '1', q = false; for (let i = 0; i < 25; i++) { t = dis(t); if (t.includes('4')) q = true; } vfq('s2-g19', 1, q); }
  // --- limites
  nums('s2-l1', 0, 0, [1, 10, 100].map((k) => 2 + 3 / k ** 2)); nums('s2-l1', 1, 0, [0, 10, 100].map((k) => k * k - 20 * k + 30)); nums('s2-l1', 2, 0, [0, 1, 2, 3].map((k) => (-2) ** k)); val('s2-l1', 4, 0, first((k) => 3 / k ** 2 < 0.001, 1));
  { const u = U(10, (x) => Math.sqrt(x + 6)); val('s2-l2', 0, 1, [0, 1, 2, 3, 4, 5].length); nums('s2-l2', 1, 0, [u(1), u(2), u(3), u(60)]); rounding('s2-l2', 1, 1, u(2), 0.001); rounding('s2-l2', 1, 2, u(3), 0.001); ok(near(3, Math.sqrt(9)) && !near(-2, Math.sqrt(4)), 'l2 équation'); setv('s2-l2', 2, 0, [3]); }
  // --- variations
  { const u = (k) => 3 * k * k + k - 2, v = (k) => 1 / (3 * k + 2), w = U(7, (x, i) => x - (i + 1) ** 2), t = U(1, (x) => x + Math.sqrt(x * x + 1)), s = (k) => 4 * k + (-1) ** k; same('s2-v6', 0, 0, ({ n }) => u(n + 1) - u(n)); same('s2-v6', 1, 0, ({ n }) => v(n + 1) - v(n)); sens('s2-v6', 0, 1, u); sens('s2-v6', 1, 1, v); sens('s2-v6', 2, 0, w); ok(opt('s2-v6', 3, 0) === TR3[trend(t, 0, 25)], 'v6 d'); sens('s2-v6', 4, 1, s); setv('s2-v6', 4, 0, [...new Set([0, 1, 2, 3, 4].map((k) => s(k + 1) - s(k)))]); }
  deriv('s2-v7', 0, 0, (x) => 5 * x * x - 3); sens('s2-v7', 0, 1, (k) => 5 * k * k - 3); deriv('s2-v7', 1, 0, (x) => -3 * x + 7); sens('s2-v7', 1, 1, (k) => -3 * k + 7); deriv('s2-v7', 2, 0, (x) => x * x - 6 * x + 2); val('s2-v7', 2, 1, first((r) => trend((k) => k * k - 6 * k + 2, r) === 'c')); vfq('s2-v7', 3, trend((k) => k * k - k) !== 'c');
  nums('s2-v8', 0, 0, [0, 1, 2, 3, 4].map((k) => k ** 3 - 6 * k ** 2 + 9 * k)); val('s2-v8', 1, 0, first((k) => 2.5 * k - 3 > 400)); { const w = (k) => -k * k + 4 * k + 25; val('s2-v8', 2, 0, first((k) => w(k) < -20)); vfq('s2-v8', 3, [...Array(500).keys()].every((j) => w(10 + j) < -20)); }
  { const u = (k) => (6 * k - 3) / (k + 1), v = U(0, (x) => 0.5 * x + 2.5); same('s2-v9', 0, 0, ({ n }) => u(n + 1) - u(n)); sens('s2-v9', 0, 1, u); nums('s2-v9', 1, 0, [u(1), v(1), u(2), v(2)]); ok(first((k) => u(k) >= v(k)) === 8, 'v9 programme'); val('s2-v9', 2, 1, u(8)); nums('s2-v9', 3, 0, [u(1e9), v(200)]); }
  // --- arithmétiques
  val('s2-a9', 0, 0, 9); ok(opt('s2-a9', 1, 0) === '$u_n=-4+7n$', 'a9 QCM'); { const v = (k) => 5 - 3 * sum(2, k, () => 1); nums('s2-a9', 2, 0, [v(2), v(3)]); atInts('s2-a9', 2, 2, v, 1, 15); val('s2-a9', 2, 3, v(10)); } nums('s2-a9', 3, 0, [10 - 6, 6 - 4, 6 - 12]);
  [5 + 6 * 4, 8, 15, sum(0, 6, (k) => 4 - 2 * k), sum(1, 100, (k) => 10 + ((k - 1) * 30) / 99)].forEach((v, i) => ok(opt('s2-a10', i, 0) === `$${Math.round(v * 1e6) / 1e6}$`, `a10 Q${i + 1}`)); [(k) => 2 - k / 3, U(1, (x) => 6 - x), U(1, (x, i) => x + 2 * i), (k) => (k + 2) ** 2 - k * k].forEach((u, i) => { const o = opt('s2-a10', 5, i); ok(isArith(u) === /^oui/.test(o), `a10 nature ${i}`); if (/^oui/.test(o)) ok(near(u(1) - u(0), [-1 / 3, 0, 0, 4][i]), `a10 raison ${i}`); });
  { const a = first((k) => k % 2 === 0 && sum(0, 10, (i) => k + 2 * i) === 374); nums('s2-a11', 0, 0, [a, a + 20]); let e = false; for (let k = -999; k < 999; k += 2) if (sum(0, 11, (i) => k + 2 * i) === 1000) e = true; vfq('s2-a11', 1, e); }
  { const tot = (k) => { let c = 0; for (let i = -k; i <= k; i++) for (let j = -k; j <= k; j++) c++; return c; }, u = (k) => tot(k) - tot(k - 1); nums('s2-a12', 0, 0, [u(1), u(2), u(3)]); atInts('s2-a12', 1, 0, u, 1, 12); val('s2-a12', 1, 1, u(10)); atInts('s2-a12', 2, 0, (k) => tot(k) - 1, 1, 12); val('s2-a12', 3, 0, first((k) => tot(k) === 961, 0, 50)); }
  { const u = U(60, (x) => x - 2.5), c = U(160, (x) => x - 3); nums('s2-a13', 0, 0, [u(0), u(1), u(2)]); atInts('s2-a13', 1, 0, u); val('s2-a13', 1, 1, first((k) => u(k) < 20)); ok((7 + first((k) => u(k) < 20)) % 24 === 0 && opt('s2-a13', 1, 2) === 'minuit', 'a13 heure'); atInts('s2-a13', 2, 0, c); val('s2-a13', 2, 1, first((k) => c(k) < 148)); }
  { const u = (k) => 80 + 15 * sum(2, k, () => 1), C = (k) => sum(1, k, u); atInts('s2-a14', 0, 1, u, 1, 30); val('s2-a14', 1, 0, C(20)); atInts('s2-a14', 2, 0, C, 1, 30); val('s2-a14', 3, 0, first((k) => C(k) > 10000, 1) - 1); }
  { const u = U(5, (x, i) => x + 3 - 2 * i); vfq('s2-vf4', 0, sum(1, 20, (k) => k) === 210); vfq('s2-vf4', 1, first((k) => 4 + 0.5 * k >= 500) === 992); vfq('s2-vf4', 2, isArith(u)); vfq('s2-vf4', 3, u(4) === 5); vfq('s2-vf4', 4, trend(u, 2) === 'd'); vfq('s2-vf4', 5, 50 + 12 * 4 >= 100); }
  // --- géométriques
  val('s2-q9', 0, 0, 10); ok(opt('s2-q9', 1, 0) === '$v_n=2\\times7^n$', 'q9 QCM'); nums('s2-q9', 2, 0, [1, 2, 3].map(U(5, (x) => -2 * x))); ok(near(5 * (-2) ** 3, U(5, (x) => -2 * x)(3)), 'q9 formule'); nums('s2-q9', 3, 0, [18 / 12, 12 / (18 / 12)]);
  { const v = U(2, (x) => -3 * x), w = (k) => -0.5 * 2 ** (k - 1), u = (k) => 4 * 3 ** (k - 1); sens('s2-q10', 0, 0, v); val('s2-q10', 0, 1, sum(0, 6, v)); atInts('s2-q10', 1, 0, w, 1, 15); ok(opt('s2-q10', 1, 1) === TR3[trend(w, 1)], 'q10 sens'); val('s2-q10', 1, 2, sum(1, 10, w)); val('s2-q10', 2, 0, sum(1, 6, u)); val('s2-q10', 3, 0, sum(7, 10, u)); }
  [U(5, (x) => -2 * x), (k) => 5 ** (k + 1) / 2 ** (2 * k), (k) => (2 * k + 1) ** 2, U(4, (x, i) => (i + 1) * x), (k) => 3 ** k + 3 ** (k + 1), (k) => 2 ** k + 3 ** k].forEach((u, i) => nat('s2-q11', i, 0, u));
  { const t = U(1200, (x) => 0.85 * x); atInts('s2-q12', 1, 0, t); rounding('s2-q12', 1, 1, t(8), 1); val('s2-q12', 2, 0, first((k) => t(k) < 100)); rounding('s2-q12', 3, 0, 100 * (1 - t(3) / t(0)), 0.1); }
  { const d = (k) => seq(40, (x) => 0.98 * x, k - 1), L2 = (k) => sum(1, k, d); nums('s2-q13', 0, 0, [d(2), d(3)]); atInts('s2-q13', 0, 2, d, 1, 30); atInts('s2-q13', 1, 0, L2, 1, 40); vfq('s2-q13', 2, L2(1500) >= 2000); val('s2-q13', 3, 0, first((k) => L2(k) >= 1900, 1)); }
  { const I = U(512, (x) => x - x / 8); nums('s2-q14', 0, 0, [I(1), I(2)]); atInts('s2-q14', 1, 1, I); val('s2-q14', 2, 0, first((k) => I(k) < 256)); }
  { const u = U(500, (x) => (x * 515) / 500), T = sum(0, 10, u); val('s2-q15', 0, 0, (100 * 15) / 500); atInts('s2-q15', 0, 2, u); rounding('s2-q15', 1, 0, u(2050 - 2024), 1); rounding('s2-q15', 2, 0, T, 1); rounding('s2-q15', 3, 0, T * 0.3 * 0.4, 1); }
  // --- logique
  [false, true, false, true, true, false].forEach((b, i) => vfq('s2-vf5', i, b)); ok([0, 1, 2, 3, 4].every((k) => k - 5 < 0) && 6 - 5 > 0 && !isArith((k) => k * k), 'vf5 contre-exemples');
  { const v = (k) => seq(640, (x) => 1.25 * x, k - 1); vfq('s2-vf6', 0, isGeo(U(1, (x) => 3 * x * x < 1e100 ? 3 * x * x : 1))); vfq('s2-vf6', 1, true); vfq('s2-vf6', 2, near((0.25 + 1) / 0.25, 5)); vfq('s2-vf6', 3, trend((k) => -5 * 2 ** k) === 'c'); vfq('s2-vf6', 4, near(sum(0, 7, (k) => 6 ** k), (6 ** 8 - 1) / 5)); vfq('s2-vf6', 5, near(v(1), 640 * 1.25)); vfq('s2-vf6', 6, first((k) => v(k) > 1000, 1) === 4); }
  // --- algorithmes
  { const u = U(4, (x) => -2 * x + 3), S = (k) => sum(0, k, (j) => 3 * j - 1); nums('s2-al6', 3, 0, [u(1), u(2), -2 * 4 + 3]); nums('s2-al6', 4, 0, [S(1), S(2)]); }
  { const terme = (a, N) => { let t = 0; for (let i = 1; i < N; i++) { a = 3 * a - 4; t++; } return [t, a]; }; nums('s2-al7', 0, 0, terme(3, 4)); ok(terme(3, 7)[0] === 6, 'al7 appel'); const lst = (N) => { let u = 1; const l = [u]; for (let i = 1; i <= N; i++) { u = 2 * u + 3; l.push(u); } return l; }; ok(opt('s2-al7', 2, 0) === `[${lst(3).join(', ')}]`, 'al7 liste'); val('s2-al7', 3, 0, first((N) => lst(N).length === 15, 0, 50)); }
  { let u = 2, n2 = 0; while (u <= 5000) { n2++; u = 4 * u - 3; } val('s2-al8', 2, 1, n2); const t = U(2, (x) => 4 * x - 3); ok([0, 1, 2, 3].every((k) => t(k) === 4 ** k + 1), 'al8 formule'); val('s2-al8', 3, 0, t(5)); }
  { const a = U(1, (x) => Math.sqrt(x * x + 2)), b = U(1, (x) => x / (1 + x * x)), c = U(-3, (x) => x * x - 2); nums('s2-al9', 1, 0, [1, 2, 3, 4].map(a)); atInts('s2-al9', 1, 4, a); nums('s2-al9', 2, 0, [b(1), b(2)]); ok(near(b(100), 0.07, 0.01) && b(10000) < 0.0072 && b(10000) > 0.0069, 'al9 valeurs'); nums('s2-al9', 3, 0, [1, 2, 3].map(c)); }
  val('s2-al10', 1, 0, 5 + (5 + 2 / 5)); val('s2-al10', 3, 0, sum(0, 3, U(2, (x) => 5 * x)));
  { const syr = (s) => { let m = s, k = 0; while (s !== 1) { s = s % 2 ? 3 * s + 1 : s / 2; m = Math.max(m, s); k++; } return [k, m]; }; nums('s2-al11', 0, 0, syr(6)); nums('s2-al11', 1, 0, syr(7)); let p = 1; const F = []; for (let i = 1; i <= 6; i++) { p *= i; F[i] = p; } nums('s2-al11', 3, 0, [F[5], F[6]]); }
  // --- problèmes
  { const u = U(50, (x) => 1.26 * x), v = U(50, (x) => 0.9 * x + 20), vrai = [50, 64, 80, 101], ec = (w) => Math.max(...vrai.map((y, k) => Math.abs(y - w(k)))); val('s2-p8', 0, 0, u(1)); rounding('s2-p8', 0, 1, u(2), 0.1); rounding('s2-p8', 0, 2, u(3), 0.1); nums('s2-p8', 0, 3, [v(1), v(2)]); ok(MC.check(A('s2-p8', 0, 5), '90,7').status === 'ok' && near(v(3), 90.65), 'p8 v3'); ok(ec(u) <= 1.001 && ec(v) > 10, 'p8 modèle'); val('s2-p8', 2, 0, 1.26); atInts('s2-p8', 2, 1, u); const N = first((k) => u(k) >= 300); nums('s2-p8', 3, 0, [N, 2021 + N]); val('s2-p8', 4, 0, v(400)); }
  { const p = U(3000, (x) => x + 100), c = U(3000, (x) => 1.03 * x); nums('s2-p9', 0, 0, [p(1), c(1)]); atInts('s2-p9', 1, 2, p); atInts('s2-p9', 1, 3, c); ok(first((k) => c(k) > p(k), 1) === 8, 'p9 programme'); val('s2-p9', 3, 0, sum(0, 11, p)); vfq('s2-p9', 3, sum(0, 11, p) > sum(0, 11, c), 1); ok(Math.round(sum(0, 11, c)) === 42576, 'p9 commandes'); }
  { const r = U(100, (x) => x + 7), p = U(100, (x) => 1.03 * x), q = (k) => r(k) / p(k); nums('s2-p10', 0, 0, [r(1), p(1)]); rounding('s2-p10', 0, 2, q(1), 0.001); atInts('s2-p10', 0, 3, r); atInts('s2-p10', 0, 4, p); let m = 0; for (let k = 1; k < 300; k++) if (q(k) > q(m)) m = k; val('s2-p10', 2, 0, m); nums('s2-p10', 3, 0, [first((k) => q(k) < 1), q(100)]); rounding('s2-p10', 3, 1, q(100), 0.01); }
  { const deplace = (k) => { let c = 0; const go = (m, a, b, x) => { if (!m) return; go(m - 1, a, x, b); c++; go(m - 1, x, b, a); }; go(k, 'C', 'A', 'B'); return c; }; nums('s2-p11', 0, 0, [1, 2, 3].map(deplace)); atInts('s2-p11', 2, 2, deplace, 1, 12); nums('s2-p11', 2, 0, [(deplace(3) + 1) / (deplace(2) + 1), deplace(1) + 1]); nums('s2-p11', 3, 0, [deplace(6), first((k) => deplace(k) >= 1000, 1) - 1]); rounding('s2-p11', 4, 0, Number((2n ** 64n - 1n) / 31557600n) / 1e9, 1); }
  { const u = U(2000, (x) => 1.04 * x - 60); ok(near(u(1), 2020), 'p12 u1'); val('s2-p12', 0, 0, u(2)); val('s2-p12', 2, 0, (u(2) - 1500) / (u(1) - 1500)); val('s2-p12', 2, 1, u(0) - 1500); atInts('s2-p12', 2, 2, u); rounding('s2-p12', 3, 0, u(20), 1); val('s2-p12', 3, 1, 2025 + first((k) => u(k) > 2200)); ok(near(1.04 * 2000 - at2('s2-p12', 4, 0), 2000), 'p12 équilibre'); }
  { const u = (k) => (2 * k + 5) / (k + 1); nums('s2-p13', 0, 0, [0, 1, 2, 99].map(u)); same('s2-p13', 1, 0, ({ n }) => u(n + 1)); same('s2-p13', 1, 1, ({ n }) => u(n + 1) - u(n)); sens('s2-p13', 1, 2, u); val('s2-p13', 2, 1, u(1e12)); val('s2-p13', 3, 0, (u(4) - 2) * 5); val('s2-p13', 3, 1, first((k) => 3 / (k + 1) < 0.01 - 1e-12)); }
  { const u = U(800000, (x) => 1.05 * x), se = (S) => { let x = 800000, k = 0; while (x < S) { x *= 1.05; k++; } return k; }; nums('s2-p14', 0, 0, [u(1), u(2)]); atInts('s2-p14', 1, 1, u); rounding('s2-p14', 1, 2, u(6), 1); val('s2-p14', 2, 0, se(1200000)); ok(opt('s2-p14', 2, 1).includes(String(2025 + se(1200000))), 'p14 année'); val('s2-p14', 3, 0, se(700000)); }
  { const q2 = at2('s2-p15', 1, 0); ok(near(1 + q2, q2 * q2) && q2 > 1, 'p15 nombre d\'or'); const t = []; for (let r = 1; r < 10; r++) { const b = 20 - r, a = 20 - 2 * r; if (a > 0 && a * a + b * b === 400) t.push(a, b, 20); } setv('s2-p15', 2, 0, t); }
  { ok(near(sum(0, 5, (k) => (-1) ** k), 0), 'p16 q'); const x = 0.5, q = (3 * x) / (x - 2); ok(near(q, -1), 'p16 x'); setv('s2-p16', 1, 0, [0.5]); setv('s2-p16', 0, 0, [-1]); const g = (t) => sum(0, 5, (k) => t ** k); let z = 0; for (let t = -5; t < 5; t += 0.001) if (g(t) * g(t + 0.001) <= 0) z++; ok(z <= 2 && g(1) === 6, 'p16 unique'); }
  { const T = (k) => sum(1, k, (j) => j); val('s2-p17', 0, 0, T(6)); val('s2-p17', 1, 0, first((k) => T(k) === 120)); val('s2-p17', 2, 0, first((k) => T(k) >= 200)); }
  { atInts('s2-p18', 0, 0, (k) => k * (k + 1) * (k + 2) - (k - 1) * k * (k + 1)); val('s2-p18', 1, 0, sum(1, 10, (k) => k * (k + 1))); atInts('s2-p18', 2, 0, (k) => sum(1, k, (j) => j * j), 1, 25); val('s2-p18', 2, 1, sum(1, 10, (j) => j * j)); atInts('s2-p18', 3, 0, (k) => k * k * (k + 1) ** 2 - (k - 1) ** 2 * k * k); atInts('s2-p18', 3, 1, (k) => sum(1, k, (j) => j ** 3), 1, 25); }
  { const u = [6, 2]; for (let k = 2; k < 60; k++) u[k] = (3 / 4) * u[k - 1] - u[k - 2] / 8; nums('s2-p19', 0, 0, [u[2], u[3]]); A('s2-p19', 2, 0).v.forEach((s) => { const q = fnOf(s, [])({}); ok(near(q * q, (3 / 4) * q - 1 / 8), 'p19 q'); }); const al = at2('s2-p19', 3, 0), be = at2('s2-p19', 3, 1); ok([0, 1, 2, 5, 9].every((k) => near(al / 2 ** k + be / 4 ** k, u[k])), 'p19 formule'); ok(u[59] < 1e-9, 'p19 limite'); }
  { let s = null; for (let m = 1; m < 60; m++) for (let r = 1; r < 30; r++) { const p = [m - 2 * r, m - r, m, m + r, m + 2 * r]; if (p[0] > 0 && p.reduce((a, b) => a + b) === 60 && 4 * (p[0] + p[1]) === p[2] + p[3] + p[4]) s = p; } setv('s2-p20', 0, 0, s); }
  { const noir = (k) => { let b = 1, c = 0; for (let i = 0; i < k; i++) { c += b; b *= 8; } return c; }; nums('s2-p21', 0, 0, [1, 2, 3].map(noir)); atInts('s2-p21', 1, 0, noir, 0, 12); atInts('s2-p21', 2, 0, U(1, (x) => x - x / 9)); val('s2-p21', 2, 1, first((k) => U(1, (x) => x - x / 9)(k) < 0.5)); }
  { const f = (x) => (x - 1) / (x + 1), v = U(3, f); nums('s2-p22', 0, 0, [1, 2, 3, 4].map(v)); same('s2-p22', 1, 0, ({ n }) => f(f(n))); ok([2.7, 5.1, -3.3].every((a) => near(f(f(f(f(a)))), a) && !near(f(f(a)), a)), 'p22 période'); let x = 3; for (let i = 0; i < 2026 % 4; i++) x = f(x); val('s2-p22', 3, 0, x); }
  // --- automatismes
  ok(near(0.3 * 0.6 + 0.7 * 0.2, 0.32) && near((1000 - 250) / 250, 3) && near(0.5 + 3 / (4 * -2), 1 / 8) && near(Math.sqrt(10) - 3, 1 / (Math.sqrt(10) + 3)) && near(5 * 4 - 4, 2 * 4 + 8) && near(3 * (7 - 2) * (7 + 1), 3 * 49 - 21 - 6), 'b1'); ok(near(47.3e-5, 4.73e-4) && near(0.6 * 0.25, 0.15), 'b2'); }
console.log(`${n} vérifications mathématiques : ${errs ? errs + ' erreur(s)' : 'tout est juste ✓'}`);
process.exitCode = errs ? 1 : 0;
