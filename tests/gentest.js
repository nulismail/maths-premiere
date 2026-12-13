// Test des exercices générés (public/gen.js) : chaque générateur est reconstruit avec des centaines de graines.
// Pour chaque tirage : réponses attendues acceptées, pièges refusés, QCM et tableaux bien formés, LaTeX valide (KaTeX),
// et surtout chaque réponse est RECALCULÉE indépendamment (suites simulées terme à terme, dérivées par différences finies,
// signes lus sur la dérivée numérique) : on ne réutilise pas les formules du générateur.
// Usage : node tests/gentest.js public [nombre de graines, 300 par défaut]
const fs = require('fs'), path = require('path'), vm = require('vm');
const PUB = process.argv[2], SEEDS = +process.argv[3] || 300;
const katex = require(path.resolve(PUB, '..', 'node_modules', 'katex'));
const win = {}; win.window = win;
const ctx = vm.createContext(win);
for (const f of ['mathcheck.js', 'lecons.js', 'gen.js']) vm.runInContext(fs.readFileSync(path.join(PUB, f), 'utf8'), ctx, { filename: f });
const MC = win.MathCheck, G = win.Gen, P = win.PROBLEMS.filter((p) => p.gen);

let errs = 0, n = 0, shown = 0;
const fail = (m) => { errs++; if (shown++ < 40) console.log('✗ ' + m); };
const ok = (c, m) => { n++; if (!c) fail(m); };
const near = (a, b, t = 1e-6) => Math.abs(a - b) <= t * Math.max(1, Math.abs(b));
const fnOf = (v, vars = ['x']) => { const t = MC.parse(v, vars); return (env) => MC.ev(t, env); };
const input = (a) => (a.type === 'point' ? '(' + a.v.join(' ; ') + ')' : a.type === 'set' ? a.v.join(' ; ') : a.v);
const SUBD = { '₀': 0, '₁': 1, '₂': 2, '₃': 3, '₄': 4, '₅': 5, '₆': 6, '₇': 7, '₈': 8, '₉': 9 };
const trend = (u, from = 0, N = 80) => { let up = true, down = true; for (let k = from; k < N; k++) { const d = u(k + 1) - u(k); if (d < -1e-9) up = false; if (d > 1e-9) down = false; } return up ? 'c' : down ? 'd' : 'x'; };
const SENS = { c: 'croissante', d: 'décroissante', x: 'ni croissante ni décroissante' };
const iter = (u0, f, k) => { let u = u0; for (let i = 0; i < k; i++) u = f(u, i); return u; };

function checkTex(s, where) {
  s = String(s || '');
  if (/\\n(?![a-z])/.test(s.replace(/\\neq|\\ne\b|\\nu|\\nabla|\\not/g, ''))) fail(where + ' : « \\n » littéral');
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s)) fail(where + ' : caractère de contrôle (échappement JS raté ?)');
  if (/undefined|NaN|Infinity|\[object/.test(s)) fail(where + ' : « undefined / NaN » dans le texte : ' + s.slice(0, 80));
  const segs = [];
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => { segs.push([t, true]); return ''; });
  s.replace(/\$([^$]+?)\$/g, (m, t) => { segs.push([t, false]); return ''; });
  if (s.replace(/\$([^$]+?)\$/g, '').includes('$')) fail(where + ' : « $ » non apparié');
  for (const [t, disp] of segs) {
    try { katex.renderToString(t, { displayMode: disp, throwOnError: true, strict: 'ignore' }); } catch (e) { fail(`${where} : LaTeX « ${t.slice(0, 60)} » → ${e.message.split('\n')[0]}`); }
  }
}

// ---------------------------------------------------------------- contrôles communs à tous les exercices
function generic(p, w) {
  checkTex(p.intro, w + ' intro');
  if (!p.qs || !p.qs.length) fail(w + ' : pas de questions');
  p.qs.forEach((q, qi) => {
    checkTex(q.q, `${w} Q${qi + 1}`); checkTex(q.sol, `${w} Q${qi + 1} corrigé`); (q.hints || []).forEach((h) => checkTex(h, `${w} Q${qi + 1} indice`));
    (q.ans || []).forEach((a, ai) => {
      const wa = `${w} Q${qi + 1}.${ai + 1} (${a.label || a.type})`;
      n++;
      if (a.type === 'tab') { if (a.v.length !== a.xs.length - 1) fail(wa + ' : nb de cases'); a.xs.forEach((x) => checkTex('$' + x + '$', wa)); return; }
      if (a.type === 'choice') {
        a.options.forEach((o) => checkTex(o, wa));
        if (new Set(a.options).size !== a.options.length) fail(wa + ' : options en double');
        if (a.options.length < 2 || a.correct.length !== 1 || a.correct[0] < 0 || a.correct[0] >= a.options.length) fail(wa + ' : choix');
        return;
      }
      if (a.type === 'vf') { if (typeof a.v !== 'boolean') fail(wa + ' : vf'); return; }
      for (let k = 0; k < 3; k++) { const r = MC.check(a, input(a)); if (r.status !== 'ok') { fail(`${wa} : la réponse attendue « ${input(a)} » donne ${r.status} ${r.msg || ''}`); break; } }
      for (const tr of a.traps || []) if (MC.check(a, tr.v).status === 'ok') fail(`${wa} : le piège « ${tr.v} » est accepté`);
    });
  });
}

// ---------------------------------------------------------------- outils de recalcul
const A = (p, qi, ai) => p.qs[qi].ans[ai];
const numv = (a) => fnOf(a.v, [])({});
const val = (p, qi, ai, x, w, t = 1e-9) => { const a = A(p, qi, ai); ok(a && a.type === 'num' && near(numv(a), x, t), `${w} Q${qi + 1}.${ai + 1} : ${a && a.v} ≠ ${x}`); };
const atInts = (p, qi, ai, u, w, from = 0, to = 25) => { const a = A(p, qi, ai), g = fnOf(a.v, ['n']); for (let k = from; k <= to; k++) ok(near(g({ n: k }), u(k), 1e-9), `${w} Q${qi + 1}.${ai + 1} en n=${k} : ${g({ n: k })} vs ${u(k)}`); };
const optOf = (p, qi, ai) => { const a = A(p, qi, ai); return a.options[a.correct[0]]; };
// arrondi : la valeur arrondie est acceptée, les arrondis voisins refusés (sauf cas « pile au milieu »)
const rounding = (p, qi, ai, exact, step, w) => {
  const a = A(p, qi, ai), r = Math.round(exact / step) * step, s = (x) => String(+x.toFixed(6));
  if (Math.abs(Math.abs(exact / step - Math.trunc(exact / step)) - 0.5) < 1e-6) return;
  ok(MC.check(a, s(r)).status === 'ok', `${w} Q${qi + 1}.${ai + 1} : l'arrondi ${s(r)} est refusé (exact ${exact})`);
  for (const x of [r - step, r + step]) ok(MC.check(a, s(x)).status !== 'ok', `${w} Q${qi + 1}.${ai + 1} : le mauvais arrondi ${s(x)} est accepté (exact ${exact})`);
};
const D1 = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
// expression attendue = dérivée numérique de f, en des points du domaine (en évitant les pôles)
function derivOK(a, f, w) {
  const g = fnOf(a.v, a.vars || ['x']), dom = (a.dom && a.dom.x) || [-3.3, 3.3];
  let tested = 0;
  for (let i = 0; i < 40 && tested < 6; i++) {
    const x = dom[0] + ((i * 0.6180339887) % 1) * (dom[1] - dom[0]);
    if (Math.abs(x - Math.round(x)) < 0.08 && !(a.dom && a.dom.x)) continue;
    const d = D1(f, x), e = g({ x });
    if (!isFinite(d) || !isFinite(e) || Math.abs(d) > 1e5) continue;
    tested++;
    ok(near(e, d, 1e-4), `${w} : f' en ${x.toFixed(3)} : ${e} vs ${d}`);
  }
  ok(tested >= 4, `${w} : trop peu de points testés`);
}
const lineOK = (a, m, p0, w) => { const g = fnOf(a.v); for (const x of [-2.3, 0.7, 3.1]) ok(near(g({ x }), m * x + p0, 1e-6), `${w} : tangente en ${x}`); };
const xnum = (s) => (s === '-\\infty' ? -Infinity : s === '+\\infty' ? Infinity : +s);
function tableOK(a, df, w) {
  const xs = a.xs.map(xnum);
  const s = xs.slice(0, -1).map((x, i) => { const y = xs[i + 1]; const mid = isFinite(x) && isFinite(y) ? (x + y) / 2 : isFinite(x) ? x + 1 : y - 1; const d = df(mid); return a.mode === 'var' ? (d > 0 ? 'u' : 'd') : d > 0 ? '+' : '-'; }).join('');
  ok(s === a.v.join(''), `${w} : tableau ${a.v.join('')} ≠ ${s}`);
}
const setVals = (a) => a.v.map((s) => fnOf(s, [])({})).sort((x, y) => x - y);
const roots2 = (A2, B, C) => { const d = B * B - 4 * A2 * C, eps = 1e-5 * Math.max(1, B * B, Math.abs(4 * A2 * C)); if (d < -eps) return []; if (Math.abs(d) <= eps) return [-B / (2 * A2)]; const r = Math.sqrt(d); return [(-B - r) / (2 * A2), (-B + r) / (2 * A2)].sort((x, y) => x - y); };

// ---------------------------------------------------------------- recalculs, générateur par générateur
const V = {
  'gen-s2-arith'(p, w) {
    const { v, k, m } = p.P;
    let u0, r;
    if (v === 'A') { u0 = +p.intro.match(/u_0=(-?\d+)/)[1]; r = +p.intro.match(/r=(-?\d+)/)[1]; }
    else { // on retrouve u0 et r à partir de l'énoncé, par recherche exhaustive
      const pr = [...p.intro.matchAll(/u_\{(\d+)\}=(-?\d+)/g)].map((x) => [+x[1], +x[2]]);
      for (let rr = -20; rr <= 20; rr++) for (let a0 = -200; a0 <= 200; a0++) if (pr.every(([i, x]) => a0 + i * rr === x)) { u0 = a0; r = rr; }
      val(p, 0, 0, r, w); val(p, 0, 1, u0, w);
    }
    const u = (i) => iter(u0, (x) => x + r, i), o = v === 'A' ? 0 : 1;
    ok(p.qs[o].q.includes(`u_{${k}}`) && p.qs[o + 1].q.includes(`u_{${m}}`), w + ' indices');
    atInts(p, o, 0, u, w); val(p, o, 1, u(k), w);
    let S = 0; for (let i = 0; i <= m; i++) S += u(i); val(p, o + 1, 0, S, w);
    if (v === 'A') { const T = +p.qs[2].q.match(/u_n=(-?\d+)/)[1]; let N = 0; while (u(N) !== T && N < 1000) N++; val(p, 2, 0, N, w); }
  },
  'gen-s2-geo'(p, w) {
    const u0 = +p.intro.match(/u_0=(-?\d+)/)[1], q = +p.intro.match(/q=(-?[\d{},]+)\$/)[1].replace('{,}', '.'), { k, m } = p.P;
    const u = (i) => iter(u0, (x) => x * q, i);
    val(p, 0, 0, u(1), w); val(p, 0, 1, u(2), w);
    const mm = optOf(p, 0, 2).match(/^\$u_n=(-?\d+)\\times(?:\\left\()?(-?[\d{},]+)(?:\\right\))?\^n\$$/);
    ok(mm && +mm[1] === u0 && +mm[2].replace('{,}', '.') === q, `${w} : expression choisie ${optOf(p, 0, 2)}`);
    val(p, 1, 0, u(k), w); let S = 0; for (let i = 0; i <= m; i++) S += u(i); val(p, 2, 0, S, w);
    ok(optOf(p, 3, 0) === SENS[trend(u, 0, 30)], `${w} : sens ${optOf(p, 3, 0)}`);
  },
  'gen-s2-pct'(p, w) {
    const { up, t, V0, F } = p.P, c = up ? 1 + t / 100 : 1 - t / 100;
    ok(p.intro.includes(`${t} %`) && p.intro.includes(`v_0=${V0}`), w + ' énoncé');
    const v = (i) => iter(V0, (x) => x * c, i);
    val(p, 0, 0, c, w); ok(optOf(p, 0, 1).startsWith('géométrique') && optOf(p, 0, 1).includes(String(+c.toFixed(6)).replace('.', '{,}')), `${w} : nature ${optOf(p, 0, 1)}`);
    atInts(p, 1, 0, v, w, 0, 15); rounding(p, 1, 1, v(5), 1, w);
    let N = 0; while (up ? v(N) <= F * V0 : v(N) >= F * V0) N++; val(p, 2, 0, N, w);
    rounding(p, 3, 0, (v(3) / V0 - 1) * 100, 0.1, w);
  },
  'gen-s2-ag'(p, w) {
    const { a, b, u0 } = p.P, u = (i) => iter(u0, (x) => a * x + b, i);
    val(p, 0, 0, u(1), w); val(p, 0, 1, u(2), w);
    const l = numv(A(p, 1, 0)); ok(near(a * l + b, l), `${w} : ℓ=${l} n'est pas un point fixe`);
    val(p, 2, 0, (u(5) - l) / (u(4) - l), w, 1e-6); val(p, 2, 1, u0 - l, w); atInts(p, 2, 2, u, w, 0, 30);
    ok(optOf(p, 3, 0) === SENS[trend(u, 0, 60)], `${w} : sens`);
    const cross = [...Array(3000).keys()].some((i) => (u0 < l ? u(i) > l : u(i) < l));
    ok(A(p, 3, 1).v === cross, `${w} : vrai/faux`);
    let N = 0; while (Math.abs(u(N) - l) >= 1 && N < 5000) N++; val(p, 3, 2, N, w);
  },
  'gen-s2-var'(p, w) {
    const { a, b, c } = p.P, u = (i) => a * i * i + b * i + c;
    atInts(p, 0, 0, (i) => u(i + 1) - u(i), w);
    const o = optOf(p, 1, 0), tr = trend(u);
    if (tr !== 'x') ok(o === SENS[tr], `${w} : sens ${o} (monotone ${tr})`);
    else {
      const mm = o.match(/jusqu'à u([₀-₉]+), puis/); const k = mm ? +[...mm[1]].map((d) => SUBD[d]).join('') : -1;
      ok(k > 0 && trend(u, 0, k) === (a > 0 ? 'd' : 'c') && trend(u, k) === (a > 0 ? 'c' : 'd') && o.startsWith(a > 0 ? 'décroissante' : 'croissante'), `${w} : sens ${o}`);
    }
    const vals = [...Array(300).keys()].map(u); val(p, 2, 0, a > 0 ? Math.min(...vals) : Math.max(...vals), w);
  },
  'gen-s2-sum'(p, w) {
    const { N, p: a, q: b, d, s, K, g, M } = p.P; const sum = (lo, hi, f) => { let t = 0; for (let i = lo; i <= hi; i++) t += f(i); return t; };
    val(p, 0, 0, sum(1, N, (i) => i), w); val(p, 1, 0, b - a + 1, w); val(p, 1, 1, sum(a, b, (i) => i), w);
    const last = +p.qs[2].q.match(/\\dots\+(\d+)\$/)[1]; let cnt = 0, tot = 0; for (let x = s; x <= last; x += d) { cnt++; tot += x; } ok(last === s + K * d, w + ' dernier terme');
    val(p, 2, 0, cnt, w); val(p, 2, 1, tot, w); val(p, 3, 0, sum(0, M, (i) => g ** i), w);
  },
  'gen-s2-rec'(p, w) {
    const { a, b, c, k, c0, kind, lam, mu } = p.P, u = (i) => a * i * i + b * i + c;
    val(p, 0, 0, u(0), w); val(p, 0, 1, u(1), w); val(p, 0, 2, u(k), w); atInts(p, 1, 0, (i) => u(i + 1), w);
    const step = kind === 'lin' ? (x) => lam * x + mu : (x) => x * x + mu;
    [1, 2, 3].forEach((i) => val(p, 2, i - 1, iter(c0, step, i), w));
  },
  'gen-d-der'(p, w) { p.P.fs.forEach((s, i) => derivOK(A(p, i, 0), fnOf(s.f) && ((x) => fnOf(s.f)({ x })), `${w} ${String.fromCharCode(97 + i)})`)); },
  'gen-d-tan'(p, w) {
    const f = ((F) => (x) => F({ x }))(fnOf(p.P.f)), { x0, x1, y1, xa } = p.P, m = D1(f, x0), b0 = f(x0) - m * x0;
    val(p, 0, 0, f(x0), w); val(p, 0, 1, m, w, 1e-6); lineOK(A(p, 1, 0), m, b0, w);
    ok(A(p, 2, 0).v === Math.abs(y1 - (m * x1 + b0)) < 1e-6, `${w} : point sur T`); val(p, 3, 0, f(x0) + m * (xa - x0), w, 1e-6);
  },
  'gen-d-cond'(p, w) {
    const f = ((F) => (x) => F({ x }))(fnOf(p.P.f)), df = (x) => D1(f, x);
    derivOK(A(p, 0, 0), f, w);
    const C = df(0), A2 = (df(1) + df(-1) - 2 * C) / 2, B = (df(1) - df(-1)) / 2; // f' est un trinôme
    const hz = roots2(A2, B, C), sh = setVals(A(p, 1, 0)); ok(hz.length === sh.length && hz.every((x, i) => near(x, sh[i], 1e-5)), `${w} : tangentes horizontales {${sh}} vs {${hz}}`);
    const m = +p.P.m, pr = roots2(A2, B, C - m), sp = setVals(A(p, 2, 0)); ok(pr.length === sp.length && pr.every((x, i) => near(x, sp[i], 1e-5)), `${w} : tangentes parallèles {${sp}} vs {${pr}}`);
    lineOK(A(p, 3, 0), df(0), f(0), w);
  },
  'gen-v-cubic'(p, w) {
    const f = ((F) => (x) => F({ x }))(fnOf(p.P.f)), df = (x) => D1(f, x);
    derivOK(A(p, 0, 0), f, w); tableOK(A(p, 1, 0), df, w + ' signes'); tableOK(A(p, 2, 0), df, w + ' variations');
    const xs = A(p, 1, 0).xs.map(xnum), r1 = xs[1], r2 = xs[2];
    ok(Math.abs(df(r1)) < 1e-4 && Math.abs(df(r2)) < 1e-4, `${w} : racines de f'`);
    const isMax = (x) => df(x - 0.01) > 0 && df(x + 0.01) < 0, mx = isMax(r1) ? r1 : r2, mn = mx === r1 ? r2 : r1;
    ok(isMax(mx) && !isMax(mn), w + ' : max/min'); val(p, 3, 0, f(mx), w, 1e-6); val(p, 3, 1, f(mn), w, 1e-6);
  },
  'gen-v-quot'(p, w) {
    const f = ((F) => (x) => F({ x }))(fnOf(p.P.f)), df = (x) => D1(f, x);
    derivOK(A(p, 0, 0), f, w); tableOK(A(p, 1, 0), df, w + ' signes'); tableOK(A(p, 2, 0), df, w + ' variations');
    ok(A(p, 1, 0).bars.includes(1) && +A(p, 1, 0).xs[1] === -p.P.c, w + ' : valeur interdite');
  },
  'gen-v-param'(p, w) {
    const { al, c, fa } = p.P, a = fnOf(A(p, 0, 0).v, [])({}), b = fnOf(A(p, 0, 1).v, [])({}), cc = fnOf(A(p, 0, 2).v, [])({});
    const f = (x) => x ** 3 + a * x * x + b * x + cc, df = (x) => D1(f, x);
    ok(near(f(0), c), w + ' : f(0)'); ok(near(f(al), fa), w + ' : f(al)'); ok(Math.abs(df(al)) < 1e-4, w + " : f'(al) = 0");
    tableOK(A(p, 1, 0), df, w + ' variations'); const ch = A(p, 1, 1), max = df(al - 0.01) > 0;
    ok(/maximum/.test(ch.options[ch.correct[0]]) === max, w + ' : nature'); const be = fnOf(A(p, 1, 2).v, [])({}); ok(be !== al && Math.abs(df(be)) < 1e-4, w + ' : autre extremum');
  },
  'gen-v-aux'(p, w) {
    const f = ((F) => (x) => F({ x }))(fnOf(p.P.f)), g = ((F) => (x) => F({ x }))(fnOf(p.P.g)), { r } = p.P;
    derivOK(A(p, 0, 0), f, w); ok(/ croissante$/.test(A(p, 0, 1).options[A(p, 0, 1).correct[0]]) && [-5, -1, 0, 2].every((x) => D1(f, x) > 0), w + ' : f croissante'); val(p, 0, 2, f(r), w); tableOK(A(p, 0, 3), f, w + ' signe de f');
    derivOK(A(p, 1, 0), g, w); tableOK(A(p, 2, 0), (x) => D1(g, x), w + ' variations de g'); val(p, 2, 1, g(r), w); ok(Math.abs(D1(g, r)) < 1e-4, w + " : g'(r) = 0");
  },
  'gen-v-pos'(p, w) {
    const f = ((F) => (x) => F({ x }))(fnOf(p.P.f)), { a, m } = p.P, T = (x) => f(a) + D1(f, a) * (x - a); lineOK(A(p, 0, 0), D1(f, a), f(a) - a * D1(f, a), w);
    const g = fnOf(A(p, 1, 0).v); [-3.3, -1.1, 0.4, 2.7].forEach((x) => ok(near(g({ x }), f(x) - T(x), 1e-4), w + ' : différence'));
    ok([m - 5, m - 0.013].every((x) => f(x) - T(x) < 1e-4) && [m + 0.013, m + 5].every((x) => f(x) - T(x) > -1e-4), w + ' : position'); const ch = A(p, 2, 0); ok(ch.options[ch.correct[0]].includes('en dessous de $T$ avant $' + m + '$'), w + ' : choix');
  },
  'gen-v-optim'(p, w) {
    const { t, Lg, Vo, c } = p.P, best = (f, lo, hi, s) => { let x = lo, v = -Infinity; for (let i = 1; i < 4000; i++) { const u = lo + ((hi - lo) * i) / 4000, y = s * f(u); if (y > v) { v = y; x = u; } } return x; };
    const eqf = (a, f) => { const g = fnOf(a.v), d = a.dom.x; [0.1, 0.4, 0.8].forEach((k) => { const x = d[0] + k * (d[1] - d[0]); ok(near(g({ x }), f(x), 1e-6), w + ' : ' + a.label); }); };
    const F = { enclos: [(x) => x * (Lg - 2 * x), 0, Lg / 2, 1], boite: [(x) => x * x + (4 * x * Vo) / (x * x), 0, 40, -1], parabole: [(x) => 2 * x * (c - x * x), 0, Math.sqrt(c), 1], feuille: [(x) => x * (c - 2 * x) ** 2, 0, c / 2, 1] }[t], [f, lo, hi, s] = F, x0 = best(f, lo, hi, s);
    const aX = t === 'boite' ? A(p, 1, 1) : A(p, 1, 0), aV = t === 'boite' ? A(p, 1, 3) : A(p, 1, 1), X = fnOf(aX.v, [])({});
    ok(Math.abs(X - x0) <= (hi - lo) / 1000, `${w} : x optimal ${X} vs ${x0}`); ok(near(fnOf(aV.v, [])({}), f(X)), w + ' : valeur optimale');
    if (t === 'boite') { eqf(A(p, 0, 0), (x) => Vo / (x * x)); eqf(A(p, 0, 1), f); derivOK(A(p, 1, 0), f, w); ok(near(fnOf(A(p, 1, 2).v, [])({}), Vo / (X * X)), w + ' : hauteur'); } else { eqf(A(p, 0, 0), f); derivOK(A(p, 0, 1), f, w); }
  },
};

for (const p of P) {
  if (!V[p.id]) { fail('pas de vérification pour ' + p.id); continue; }
  for (let s = 1; s <= SEEDS; s++) {
    const seed = (s * 2654435761) >>> 0;
    try { G.build(p, seed); } catch (e) { fail(`${p.id} graine ${seed} : plantage ${e.message}`); continue; }
    const w = `${p.id} [graine ${seed}]`;
    try { generic(p, w); V[p.id](p, w); } catch (e) { fail(`${w} : ${e.stack.split('\n').slice(0, 2).join(' ')}`); }
  }
}
console.log(`${P.length} générateurs × ${SEEDS} tirages, ${n} vérifications : ${errs ? errs + ' erreur(s)' : 'tout est juste ✓'}`);
process.exitCode = errs ? 1 : 0;
