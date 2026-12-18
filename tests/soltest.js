// Test des CORRIGÉS : les calculs écrits dans les corrections sont refaits un par un.
//  1. Égalités « … = … = … » : tous les membres calculables doivent être égaux (nombres, ou expressions en x testées sur des valeurs au hasard).
//  2. Valeurs approchées « ≈ » : l'arrondi affiché doit être correct.
//  3. Tableaux TV(…) : signe de chaque facteur, produit des signes, flèches, valeurs au bout des flèches.
//  4. Chaque exercice a un badge calculatrice cohérent, et le chapitre 4 garde environ 30 % d'applications et 70 % de problèmes.
// Usage : node tests/soltest.js public
const fs = require('fs'), path = require('path'), vm = require('vm');
const PUB = process.argv[2], VERB = process.argv.includes('-v');
const win = {}; win.window = win; const ctx = vm.createContext(win);
for (const f of ['mathcheck.js', 'lecons.js', 'problems.js', 'ch2.js', 'ch2-pb.js', 'ch4.js', 'ch4-pb.js', 'ds.js', 'gen.js']) vm.runInContext(fs.readFileSync(path.join(PUB, f), 'utf8'), ctx, { filename: f });
const MC = win.MathCheck, P = win.PROBLEMS, C = win.CATEGORIES;
const L = String.raw;
let errs = 0, nEq = 0, nTv = 0, shown = 0;
const bad = (m) => { errs++; if (shown++ < 60) console.log('✗ ' + m); };

// ---------------------------------------------------------------- LaTeX → MathCheck (null si ce n'est pas un calcul)
function conv(src) {
  let s = String(src).replace(/(\d)\\[, ](?=\d{3})/g, '$1').replace(/\{,\}/g, '.').replace(/\\(left|right|big|Big|bigl|bigr)\b/g, '').replace(/\\[,;:! ]/g, ' ').replace(/\\times|\\cdot/g, '*').replace(/\\div/g, '/').replace(/\\pi/g, ' pi ').replace(/\[/g, '(').replace(/\]/g, ')');
  if (/\\text|\\mathbb|\\infty|\\pm|\\ldots|\\overline|\\%|_|'|…|\\varphi/.test(s)) return null;
  const arg = (i) => { // argument suivant : {…} ou un seul caractère (ou \sqrt…)
    while (s[i] === ' ') i++;
    if (s[i] === '{') { let d = 0, j = i; for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; } return [s.slice(i + 1, j), j + 1]; }
    if (s[i] === '\\') { const m = /^\\[a-z]+/.exec(s.slice(i)); if (m && m[0] === '\\sqrt') { const [a, e] = arg(i + 5); return [`\\sqrt{${a}}`, e]; } return [null, i]; }
    return [s[i], i + 1];
  };
  for (let guard = 0; guard < 60; guard++) {
    const m = /\\(d?frac|tfrac|sqrt)/.exec(s); if (!m) break;
    const [a, e1] = arg(m.index + m[0].length); if (a == null) return null;
    if (m[1] === 'sqrt') { s = s.slice(0, m.index) + ` sqrt(${a}) ` + s.slice(e1); continue; }
    const [b, e2] = arg(e1); if (b == null) return null;
    s = s.slice(0, m.index) + ` ((${a})/(${b})) ` + s.slice(e2);
  }
  if (/[\\=<>|&~$]/.test(s)) return null;
  s = s.replace(/\^\{([^{}]*)\}/g, '^($1)').replace(/[{}]/g, (c) => (c === '{' ? '(' : ')')).trim();
  return s && /[0-9a-z)]/i.test(s) ? s : null;
}
function expr(tex) {
  const s = conv(tex); if (s == null) return null;
  if (/[a-zA-Z]\s*\(/.test(s.replace(/sqrt\(/g, '(').replace(/\b(pi)\s*\(/g, '(')) && /^\s*[a-zA-Z]\([^()]*\)\s*$/.test(s)) return null; // f(2), g(x)…
  const vars = [...new Set(s.replace(/sqrt|pi/g, ' ').match(/[a-zA-Z]/g) || [])];
  if (vars.some((v) => /[A-Zfghuv]/.test(v) && !/^[SLR]$/.test(v)) || vars.includes('e')) return null;
  try { const t = MC.parse(s, vars); return { vars, f: (env) => MC.ev(t, env) }; } catch { return null; }
}
const NAMED = /^\s*(\\varphi|\\Delta|[a-zA-Z]+)\s*('|_\{?[\w']+\}?)*\s*(\\left)?(\((\\left|\\right|[^=])*\))?\s*$/;
const SAMPLES = [0.37, 0.81, 1.43, 1.79, 2.6, 3.3];
const sample = (vars, k) => Object.fromEntries(vars.map((v, i) => [v, SAMPLES[(k * 2 + i * 3) % 6] + i * 0.11]));
const close = (a, b, t = 1e-7) => Math.abs(a - b) <= t * Math.max(1, Math.abs(a), Math.abs(b));

function chain(clause, where, eqn) {
  const parts = clause.split(/(?<!\\n|\\)=/);
  if (parts.length < 2) return;
  const mem = parts.map((t) => ({ t, e: NAMED.test(t) ? null : expr(t) })), named = NAMED.test(parts[0]);
  const num = mem.filter((m) => m.e && !m.e.vars.length), sym = mem.filter((m) => m.e && m.e.vars.length);
  if (num.length > 1 && !(sym.length && eqn)) for (let i = 1; i < num.length; i++) {
    nEq++; const a = num[0].e.f({}), b = num[i].e.f({});
    if (!close(a, b)) bad(`${where} : ${num[0].t.trim()} = ${a}  mais  ${num[i].t.trim()} = ${b}   dans « ${clause.trim()} »`);
  }
  // identité : mêmes lettres dans tous les membres ; « f(2) = 8a+4b+2 = −2 » est une équation, on ne compare pas les lettres aux nombres
  if (sym.length > 1 && (named || !eqn) && !(num.length && !named)) {
    const all = sym, vars = [...new Set(sym.flatMap((m) => m.e.vars))];
    if (sym.some((m) => m.e.vars.length !== vars.length)) return;
    for (let i = 1; i < all.length; i++) {
      nEq++;
      for (let k = 0; k < 3; k++) {
        const env = sample(vars, k), a = all[0].e.f(env), b = all[i].e.f(env);
        if (isFinite(a) && isFinite(b) && !close(a, b, 1e-6)) { bad(`${where} : ${all[0].t.trim()} ≠ ${all[i].t.trim()}   dans « ${clause.trim()} »`); break; }
      }
    }
  }
}
function approx(seg, where) {
  const p = seg.split('\\approx'); if (p.length < 2) return;
  for (let i = 1; i < p.length; i++) {
    const L0 = p[i - 1].split(/=|\\iff|\\geq|\\leq|<|>/).pop(), R0 = p[i].split(/=|\\iff|\\approx|<|>|,\s|;/)[0], a = expr(L0), b = expr(R0);
    if (!a || !b || a.vars.length || b.vars.length) continue;
    const dec = (R0.split('{,}')[1] || '').replace(/\D.*$/, '').length, d = Math.abs(a.f({}) - b.f({})); nEq++;
    if (d > 0.5001 * 10 ** -dec && d > (/10\^/.test(R0) ? 0.03 : 1e-3) * Math.abs(a.f({}))) bad(`${where} : ${L0.trim()} = ${a.f({})} n'est pas ≈ ${R0.trim()}`);
  }
}

// ---------------------------------------------------------------- 1 et 2 : calculs des corrigés (et des indices)
const SKIP = new Set([L`2a=-\dfrac{1}{a^2}`, L`x^2=36-12x`, L`x^2+36=72-12x`, L`a+2a(q-1)=aq^2`, L`a^2+(aq)^2=(aq^2)^2`, L`1+q^2=q^4`, L`q^{n+2}=\dfrac34q^{n+1}-\dfrac18q^n`]); // corrigés où « = » exprime une équation à résoudre, vérifiés à la main
function scan(html, where) {
  const s = String(html || '').replace(/<table[\s\S]*?<\/table>/g, ' ').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<pre[\s\S]*?<\/pre>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  for (const m of s.matchAll(/\$\$?([^$]+?)\$\$?/g)) {
    const seg = m[1]; if (SKIP.has(seg)) continue;
    approx(seg, where);
    const eqn = /\\iff|\\neq/.test(seg);
    seg.split(/\\iff|\\approx|\\geq|\\leq|\\quad|;|<|>|,(?=\s)/).forEach((c) => chain(c, where, eqn));
  }
}
for (const p of P) p.qs.forEach((q, i) => { scan(q.sol, `${p.id} Q${i + 1}`); (q.hints || []).forEach((h) => scan(h, `${p.id} Q${i + 1} indice`)); });

// ---------------------------------------------------------------- 3 : tableaux des corrigés
const XV = { '-\\infty': -Infinity, '+\\infty': Infinity };
const xnum = (s) => { if (s in XV) return XV[s]; const e = expr(s); return e && !e.vars.length ? e.f({}) : NaN; };
for (const { xs, rows } of win.Lecons.TVLOG) {
  nTv++;
  const w = `tableau ${xs.join(' | ')} / ${rows.map((r) => (r[0] === 'var' ? r[1] : r[0])).join(' / ')}`, X = xs.map(xnum), N = xs.length * 2 - 1;
  X.forEach((x, i) => { if (isNaN(x)) bad(w + ' : valeur de x illisible ' + xs[i]); if (i && !(X[i - 1] < x)) bad(w + ' : valeurs de x non croissantes'); });
  const mid = (i) => { const a = X[i], b = X[i + 1]; return isFinite(a) && isFinite(b) ? (a + b) / 2 : isFinite(a) ? a + 1.3 : isFinite(b) ? b - 1.3 : 0; };
  const signs = []; let der = null;
  const lastSign = rows.filter((r) => r[0] !== 'var').pop();
  for (const r of rows) {
    if (r[0] === 'var') {
      const c = r[2].split('~'); if (c.length !== N) { bad(w + ` : ${c.length} cases pour les variations (attendu ${N})`); continue; }
      const last = signs[signs.length - 1]; der = last && /'/.test(last.label) ? last.t : null;
      for (let j = 1; j < N; j += 2) {
        if (!/^[ud]$/.test(c[j])) bad(w + ' : flèche illisible');
        if (der && (der[j] === '+') !== (c[j] === 'u')) bad(w + ` : flèche ${j} contraire au signe de la dérivée`);
        const a = c[j - 1] && c[j - 1] !== 'B' ? xnum(c[j - 1]) : null, b = c[j + 1] && c[j + 1] !== 'B' ? xnum(c[j + 1]) : null;
        if (Number.isNaN(a) || Number.isNaN(b)) bad(w + ' : valeur illisible ' + c[j - 1] + ' / ' + c[j + 1]);
        if (a != null && b != null && (a < b) !== (c[j] === 'u')) bad(w + ` : ${c[j - 1]} → ${c[j + 1]} ne va pas avec la flèche`);
      }
      continue;
    }
    let t = r[1].trim().split(/\s+/); if (t.length === N - 2) t = ['.', ...t, '.'];
    if (t.length !== N) { bad(w + ` : ligne ${r[0]} de ${t.length} cases (attendu ${N})`); continue; }
    const e = expr(r[0]);
    if (e && e.vars.length <= 1) { // facteur calculable : signe et zéros vérifiés
      const v = e.vars[0] || 'x';
      for (let j = 1; j < N; j += 2) { const y = e.f({ [v]: mid((j - 1) / 2) }); if ((y > 0 ? '+' : '-') !== t[j]) bad(w + ` : signe de ${r[0]} faux sur l'intervalle ${(j + 1) / 2}`); }
      for (let j = 0; j < N; j += 2) if (isFinite(X[j / 2]) && t[j] !== '.') { const y = e.f({ [v]: X[j / 2] }); if ((Math.abs(y) < 1e-9) !== (t[j] === '0')) bad(w + ` : ${r[0]} en ${xs[j / 2]} : « ${t[j]} » mais vaut ${y}`); }
    }
    const fac = signs.filter((s) => s.factor);
    if (!e && r === lastSign && fac.length && fac.length === signs.length) { // ligne résultat = produit des facteurs
      for (let j = 1; j < N; j += 2) { const k = fac.filter((s) => s.t[j] === '-').length % 2 ? '-' : '+'; if (k !== t[j]) bad(w + ` : ${r[0]} n'est pas le produit des facteurs (case ${j})`); }
    }
    signs.push({ label: r[0], t, factor: !!e || /^[a-z]\(x\)$/.test(r[0]) });
  }
}

// ---------------------------------------------------------------- 4 : badges
const ch4 = P.filter((p) => C.find((c) => c.id === p.cat).lesson === 'ch4');
for (const p of P) {
  if (p.calc !== undefined && p.calc !== true) bad(p.id + ' : calc doit valoir true ou être absent');
  if (p.kind !== undefined && !['app', 'pb', 'open'].includes(p.kind)) bad(p.id + ' : kind inconnu');
  p.qs.forEach((q, i) => (q.ans || []).forEach((a) => { if (a.tol && !p.calc) bad(`${p.id} Q${i + 1} : réponse arrondie alors que la calculatrice est interdite`); }));
}
for (const p of ch4) if (!p.kind) bad(p.id + ' : kind manquant (app / pb / open)');
const fixed = ch4.filter((p) => !p.gen), app = fixed.filter((p) => p.kind === 'app').length, part = (100 * app) / fixed.length;
if (part < 24 || part > 36) bad(`ch. 4 : ${part.toFixed(0)} % d'applications (attendu : environ 30 %)`);
for (const c of C.filter((k) => k.ds)) { const t = P.filter((p) => p.cat === c.id).reduce((s, p) => s + (p.time || 0), 0); if (VERB) console.log(`  ${c.id} : ${t} min d'exercices pour ${c.ds} min de DS`); }
console.log(`Corrigés : ${nEq} égalités et ${nTv} tableaux recalculés ; ch. 4 : ${app} applications (${part.toFixed(0)} %) et ${fixed.length - app} problèmes : ${errs ? errs + ' erreur(s)' : 'tout est juste ✓'}`);
process.exitCode = errs ? 1 : 0;
