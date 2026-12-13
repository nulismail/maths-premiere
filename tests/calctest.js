// Test du moteur de la calculatrice (public/calc.js) : priorités, fonctions, valeurs exactes, erreurs.
// Usage : node tests/calctest.js public
const fs = require('fs'), path = require('path'), vm = require('vm');
const win = {}; win.window = win;
vm.runInContext(fs.readFileSync(path.join(process.argv[2], 'calc.js'), 'utf8'), vm.createContext(win));
const C = win.CalcCore; let n = 0, errs = 0;
const ok = (c, m) => { n++; if (!c) { errs++; console.log('✗ ' + m); } };
const eq = (src, v, env) => { let r; try { r = C.calc(src, env); } catch (e) { r = 'erreur : ' + e.message; } ok(typeof r === 'number' && Math.abs(r - v) <= 1e-11 * Math.max(1, Math.abs(v)), `${src} → ${r} (attendu ${v})`); };
const bad = (src, re, env) => { let m = null; try { m = 'résultat ' + C.calc(src, env); } catch (e) { m = e.message; } ok(re.test(m), `${src} → ${m} (erreur attendue ${re})`); };
// priorités et saisie
eq('2+3×4', 14); eq('(2+3)×4', 20); eq('−3²', -9); eq('(−3)²', 9); eq('2^3^2', 512); eq('2^−1', 0.5); eq('10÷4', 2.5); eq('10−4−3', 3); eq('100÷10÷2', 5); eq('1 000+1', 1001);
eq('2,5×4', 10); eq('2(3+4)', 14); eq('(1+2)(3+4)', 21); eq('2√(9)', 6); eq('√(16)+1', 5); eq('√16+1', 5); eq('√(2)²', 2); eq('3×10^5', 300000); eq('−2^4', -16); eq('5−−3', 8); eq('0,1+0,2−0,3', 0); eq('2³+3²', 17); eq('(2+3', 5); eq('|−7|+1', 8); eq('abs(−7)', 7);
eq('5!', 120); eq('20%', 0.2); eq('150000×(1−20%)', 120000); eq('∛(27)', 3); eq('(−8)^(1÷3)', -2); eq('4^(−1)', 0.25); eq('4^(1/2)', 2);
// fonctions, angles
eq('sin(π÷6)', 0.5); eq('cos(π)', -1); eq('sin(π)', 0); eq('cos(π÷2)', 0); eq('tan(π÷4)', 1); eq('sin(30)', 0.5, { deg: true }); eq('cos(60)', 0.5, { deg: true }); eq('tan(45)', 1, { deg: true }); eq('arcsin(1)', 90, { deg: true }); eq('arctan(1)', Math.PI / 4); eq('arccos(0)', Math.PI / 2);
eq('ln(e)', 1); eq('log(1000)', 3); eq('exp(0)', 1); eq('e^2', Math.E ** 2); eq('ln(1)', 0); eq('2π', 2 * Math.PI); eq('Ans+1', 6, { Ans: 5 }); eq('2Ans', 10, { Ans: 5 }); eq('x²−3x', -2, { x: 1 }); eq('3sin(π÷2)', 3); eq('√(3)/2', Math.sqrt(3) / 2);
// erreurs claires
bad('1÷0', /Division par 0/); bad('√(−4)', /négatif/); bad('ln(0)', /strictement positif/); bad('2+', /incomplet/); bad('2)', /trop/); bad('3x', /Tableau/); bad('Ans', /précédent/); bad('2..3', /mal écrit/); bad('arcsin(2)', /entre/); bad('tan(90)', /définie/, { deg: true }); bad('foo', /connais pas/); bad('2,5!', /entier/); bad('', /Écris/);
// valeurs exactes
const ex = (src, txt) => { const r = C.exact(C.calc(src)); ok((r ? r.txt : null) === txt, `exact(${src}) = ${r ? r.txt : null} (attendu ${txt})`); };
ex('1÷3', '1/3'); ex('1÷3+1÷6', '1/2'); ex('0,75', '3/4'); ex('−5÷2', '-5/2'); ex('149÷27', '149/27'); ex('4÷2', null); ex('√(8)', '2*sqrt(2)'); ex('√(2)÷2', 'sqrt(2)/2'); ex('√(3)/6', 'sqrt(3)/6'); ex('√(17)/2', 'sqrt(17)/2'); ex('−√(12)', '-2*sqrt(3)'); ex('π÷3', 'pi/3'); ex('324π√(3)', null); ex('e', null); ex('sin(1)', null); ex('0,85^5', null); ex('1÷7', '1/7'); ex('√(720)', '12*sqrt(5)'); ex('64π', '64*pi');
for (let k = 0; k < 20000; k++) { const v = Math.random() * 10 + Math.random() * 1e-9, r = C.exact(v); ok(!r, `faux exact : ${v} → ${r && r.txt}`); }
for (let q = 2; q < 200; q++) for (let p = 1; p < 40; p += 3) { const r = C.exact(p / q); const g = (a, b) => (b ? g(b, a % b) : a), d = g(p, q); ok(q / d === 1 ? r === null : r && r.txt === `${p / d}/${q / d}`, `fraction ${p}/${q} → ${r && r.txt}`); }
// affichage
const f = (v, s) => ok(C.fmt(v) === s, `fmt(${v}) = ${C.fmt(v)} (attendu ${s})`);
f(0.1 + 0.2, '0,3'); f(-2.5, '−2,5'); f(1 / 3, '0,3333333333'); f(120000, '120000'); f(1e12, '1 × 10^12'); f(0.0000012, '1,2 × 10^−6'); f(2 / 3 * 100, '66,66666667');
// dérivée lue au tableau : compile() rend NaN hors du domaine au lieu de planter
{ const g = C.compile('√(x)'); ok(g(4) === 2 && isNaN(g(-1)), 'compile'); const h = C.compile('1/x'); ok(isNaN(h(0)) && h(2) === 0.5, 'compile 1/x'); }
for (const s of ['2+3×4', '√(8)/2', 'sin(π÷6)', '(x+1)/(x−2)²', '2^(x+1)', '−(3+4)', '5!', '|x|', '3×10^5', '∛(27)', 'ln(2)', '20%']) ok(!/undefined|\?/.test(C.tex(C.parse(s))), 'tex ' + s + ' → ' + C.tex(C.parse(s)));
console.log(`Calculatrice : ${n} vérifications, ${errs ? errs + ' erreur(s)' : 'tout est juste ✓'}`);
process.exitCode = errs ? 1 : 0;
