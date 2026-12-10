// Vérification mathématique indépendante des réponses attendues (nouvelles leçons ch2, ch4 et DS) :
// dérivées comparées aux différences finies de la fonction de l'énoncé, tangentes recalculées,
// valeurs recalculées, tableaux de signes/variations recalculés, suites calculées terme à terme.
const fs = require('fs'), path = require('path'), vm = require('vm');
const PUB = process.argv[2];
const win = {}; win.window = win; const ctx = vm.createContext(win);
for (const f of ['mathcheck.js', 'lecons.js', 'problems.js', 'ch2.js', 'ch4.js', 'ds.js']) vm.runInContext(fs.readFileSync(path.join(PUB, f), 'utf8'), ctx);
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
console.log(`${n} vérifications mathématiques : ${errs ? errs + ' erreur(s)' : 'tout est juste ✓'}`);
process.exitCode = errs ? 1 : 0;
