// Exercices générés : de nouveaux nombres à chaque fois (bouton « 🎲 Nouveaux nombres »).
// Un générateur make(R) fabrique { intro, qs, P } à partir d'un tirage R reproductible : même graine, même exercice,
// donc la progression enregistrée reste valable après un rechargement.
// P garde les paramètres tirés : tests/gentest.js s'en sert pour tout recalculer indépendamment, sur des centaines de tirages.
(function (global) {
  'use strict';
  const { L, num, vf, choice, fx, line, set, tab, TR, TV, D: det } = Lecons.h;
  const en = (v, label, dom = [0.5, 6], traps) => ({ label, type: 'expr', v, vars: ['n'], dom: { n: dom }, traps });

  // ------------------------------------------------------------ tirage reproductible (mulberry32)
  function rng(seed) {
    let s = seed >>> 0;
    const f = () => {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const R = {
      f,
      int: (lo, hi) => lo + Math.floor(f() * (hi - lo + 1)),
      pick: (arr) => arr[Math.floor(f() * arr.length)],
      nz: (lo, hi) => { let x = 0; while (!x) x = R.int(lo, hi); return x; },
      shuffle: (arr) => { const b = [...arr]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; },
    };
    return R;
  }

  // ------------------------------------------------------------ écriture des nombres et des expressions
  const clean = (x) => +(+x).toFixed(9); // efface les erreurs d'arrondi des flottants (0.1 + 0.2)
  const fr = (x) => String(clean(x)).replace('.', '{,}'); // LaTeX : 0{,}85
  const js = (x) => String(clean(x)); // pour MathCheck : 0.85
  const par = (x) => (clean(x) < 0 ? L`\left(${fr(x)}\right)` : fr(x));
  const pm = (x) => (clean(x) < 0 ? '-' + fr(-x) : '+' + fr(x)); // « +3 » ou « -3 »
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (k) => String(k).replace(/\d/g, (d) => SUB[d]);
  const cv = (a, v) => (clean(a) === 1 ? v : clean(a) === -1 ? '-' + v : fr(a) + v); // a·v sans « 1 »
  const fac = (r) => (r === 0 ? 'x' : `(x${pm(-r)})`); // (x − r)
  // polynôme, coefficients du plus haut degré au plus bas
  function poly(cs, v = 'x') {
    const d = cs.length - 1;
    let s = '';
    cs.forEach((c, i) => {
      c = clean(c);
      if (!c) return;
      const k = d - i, abs = Math.abs(c);
      s += (c < 0 ? '-' : s ? '+' : '') + (abs === 1 && k ? '' : fr(abs)) + (k === 0 ? '' : k === 1 ? v : `${v}^{${k}}`);
    });
    return s || '0';
  }
  const polyJS = (cs, v = 'x') => cs.map((c, i) => `(${js(c)})*${v}^${cs.length - 1 - i}`).join('+');
  const pval = (cs, x) => cs.reduce((s, c) => s * x + c, 0);
  const dpoly = (cs) => cs.slice(0, -1).map((c, i) => c * (cs.length - 1 - i));
  // valeur approchée affichée, avec assez de décimales pour ne pas se confondre avec le seuil
  const approx = (x, avoid) => { for (let d = 3; d < 9; d++) { const s = +x.toFixed(d); if (avoid === undefined || s !== avoid) return fr(s); } return fr(x); };
  // QCM mélangé : la bonne réponse et des distracteurs différents
  const mix = (R, label, good, bad) => {
    const opts = [good];
    bad.forEach((b) => { if (!opts.includes(b) && opts.length < 4) opts.push(b); });
    const all = R.shuffle(opts);
    return choice(label, all, all.indexOf(good));
  };
  const SENS = { c: 'croissante', d: 'décroissante', x: 'ni croissante ni décroissante' };
  const sensChoice = (R, label, good) => mix(R, label, SENS[good], Object.keys(SENS).filter((k) => k !== good).map((k) => SENS[k]));

  // =================================================================== CH. 2 : SUITES
  const S2 = [
    {
      id: 'gen-s2-arith', cat: 's2-inf', level: 1, time: 8, title: 'Suite arithmétique',
      make(R) {
        const v = R.f() < 0.5 ? 'A' : 'B';
        const r = R.nz(-6, 7), u0 = R.int(-9, 15), m = R.int(9, 20), k = R.int(8, 30);
        const u = (n) => u0 + n * r, S = ((m + 1) * (u0 + u(m))) / 2;
        const qExpr = {
          q: L`Exprimer $u_n$ en fonction de $n$, puis calculer $u_{${k}}$.`,
          ans: [en(`${u0}+(${r})*n`, 'uₙ =', [0.5, 6], r > 1 ? [{ v: `${u0 || 1}*${r}^n`, m: L`Ça, c'est une formule de suite **géométrique**. Arithmétique : on **ajoute** $r$ à chaque fois, donc $u_n=u_0+nr$.` }] : undefined), num(`u${sub(k)} =`, js(u(k)))],
          sol: L`$u_n=u_0+nr=${poly([r, u0], 'n')}$, donc $u_{${k}}=${u0}${pm(k * r)}=${u(k)}$.`,
        };
        const qSum = {
          q: L`Calculer $S=u_0+u_1+\dots+u_{${m}}$.`,
          ans: [{ ...num('S =', js(S)), traps: [{ v: js((m * (u0 + u(m))) / 2), m: L`Compte les termes : de $u_0$ à $u_{${m}}$, il y en a $${m + 1}$ (pas $${m}$).` }] }],
          hints: [L`Somme $=$ (nombre de termes) $\times\dfrac{\text{premier}+\text{dernier}}{2}$.`],
          sol: L`$${m + 1}$ termes, de $u_0=${u0}$ à $u_{${m}}=${u(m)}$ : $S=${m + 1}\times\dfrac{${u0}${pm(u(m))}}{2}=${js(S)}$.`,
        };
        if (v === 'A') {
          const N = R.int(15, 60), T = u(N);
          return {
            P: { v, u0, r, k, m, N },
            intro: L`$(u_n)$ est la suite arithmétique de premier terme $u_0=${u0}$ et de raison $r=${r}$.`,
            qs: [qExpr, qSum, {
              q: L`Pour quel entier $n$ a-t-on $u_n=${T}$ ?`, ans: [num('n =', String(N))],
              sol: L`$${poly([r, u0], 'n')}=${T}\iff ${cv(r, 'n')}=${T - u0}\iff n=${N}$.`,
            }],
          };
        }
        const p = R.int(1, 5), q = p + R.int(3, 8);
        return {
          P: { v, u0, r, k, m, p, q },
          intro: L`$(u_n)$ est une suite arithmétique telle que $u_{${p}}=${u(p)}$ et $u_{${q}}=${u(q)}$.`,
          qs: [{
            q: L`Calculer la raison $r$ et le premier terme $u_0$.`, ans: [num('r =', String(r)), num('u₀ =', String(u0))],
            hints: [L`Entre $u_{${p}}$ et $u_{${q}}$, on ajoute $${q - p}$ fois la raison.`],
            sol: L`$u_{${q}}=u_{${p}}+${q - p}r$, donc $${q - p}r=${u(q) - u(p)}$ et $r=${r}$. Puis $u_0=u_{${p}}-${p}r=${u(p)}${pm(-p * r)}=${u0}$.`,
          }, qExpr, qSum],
        };
      },
    },
    {
      id: 'gen-s2-geo', cat: 's2-inf', level: 1, time: 8, title: 'Suite géométrique',
      make(R) {
        const u0 = R.pick([1, 2, 3, 4, 5, -1, -2, -3]), q = R.pick([2, 3, 4, -2, -3, 0.5]);
        const k = R.int(4, Math.abs(q) >= 3 ? 6 : 8), m = R.int(4, 7);
        const u = (n) => clean(u0 * q ** n), S = clean((u0 * (1 - q ** (m + 1))) / (1 - q)), Sbad = clean((u0 * (1 - q ** m)) / (1 - q));
        const sens = q < 0 ? 'x' : (q > 1) === (u0 > 0) ? 'c' : 'd';
        const why = q < 0 ? L`$q<0$ : les termes changent de signe à chaque rang, la suite n'est ni croissante ni décroissante.`
          : L`$${q > 1 ? 'q>1' : '0<q<1'}$ et $u_0${u0 > 0 ? '>' : '<'}0$ : la suite est **${SENS[sens]}**.`;
        return {
          P: { u0, q, k, m },
          intro: L`$(u_n)$ est la suite géométrique de premier terme $u_0=${u0}$ et de raison $q=${fr(q)}$.`,
          qs: [
            {
              q: L`Calculer $u_1$ et $u_2$, puis choisir l'expression de $u_n$.`,
              ans: [num('u₁ =', js(u(1))), num('u₂ =', js(u(2))),
                mix(R, 'Expression', L`$u_n=${u0}\times${par(q)}^n$`, [L`$u_n=${u0}${pm(q)}n$`, L`$u_n=${par(q)}\times${par(u0)}^n$`, L`$u_n=${u0}\times${par(q)}^{n+1}$`, L`$u_n=${u0}\times n^{${fr(q)}}$`])],
              sol: L`$u_1=${u0}\times${par(q)}=${fr(u(1))}$ et $u_2=${fr(u(2))}$ ; $u_n=u_0\times q^n=${u0}\times${par(q)}^n$.`,
            },
            { q: L`Calculer $u_{${k}}$.`, ans: [num(`u${sub(k)} =`, js(u(k)))], sol: L`$u_{${k}}=${u0}\times${par(q)}^{${k}}=${fr(u(k))}$.` },
            {
              q: L`Calculer $S=u_0+u_1+\dots+u_{${m}}$ (valeur exacte).`,
              ans: [{ ...num('S =', js(S)), traps: [{ v: js(Sbad), m: L`Il y a $${m + 1}$ termes de $u_0$ à $u_{${m}}$ : l'exposant est $${m + 1}$.` }] }],
              hints: [L`$u_0+\dots+u_n=u_0\times\dfrac{1-q^{n+1}}{1-q}$.`],
              sol: L`$S=u_0\times\dfrac{1-q^{${m + 1}}}{1-q}=${u0}\times\dfrac{1-${par(q)}^{${m + 1}}}{1-${par(q)}}=${fr(S)}$.`,
            },
            { q: L`Sens de variation de $(u_n)$ ?`, ans: [sensChoice(R, '(uₙ) est', sens)], sol: why },
          ],
        };
      },
    },
    {
      id: 'gen-s2-pct', calc: true, cat: 's2-inf', level: 2, time: 10, title: 'Évolutions en pourcentage',
      make(R) {
        const up = R.f() < 0.5, t = R.pick([2, 3, 4, 5, 8, 10, 12, 15, 20, 25]), c = clean(up ? 1 + t / 100 : 1 - t / 100);
        const C = R.pick(up
          ? [['Une ville compte', 'habitants', [12000, 25000, 40000, 50000]], ['Une chaîne vidéo compte', 'abonnés', [1200, 2500, 5000, 8000]], ['Un capital placé vaut', '€', [1000, 2000, 5000]]]
          : [['Une voiture vaut', '€', [12000, 18000, 24000, 30000]], ['Un lac contient', 'poissons', [4000, 6000, 10000]], ['Une usine rejette', 'tonnes de déchets par an', [800, 1500, 2000]]]);
        const V0 = R.pick(C[2]), v = (n) => V0 * c ** n, F = R.pick(up ? [1.5, 2, 3] : [0.5, 0.25]), lim = clean(F * V0);
        let N = 0;
        while (up ? c ** N <= F : c ** N >= F) N++;
        const g = (c ** 3 - 1) * 100, v5 = v(5);
        return {
          P: { up, t, c, V0, F, N },
          intro: L`${C[0]} ${V0} ${C[1]}. Chaque année, ce nombre ${up ? 'augmente' : 'diminue'} de ${t} %. On note $v_n$ la valeur après $n$ années ($v_0=${V0}$). Calculatrice autorisée.`,
          qs: [
            {
              q: L`Par quel nombre multiplie-t-on chaque année ? Quelle est la nature de $(v_n)$ ?`,
              ans: [num('coefficient multiplicateur =', js(c)),
                mix(R, '(vₙ) est', L`géométrique de raison $${fr(c)}$`, [L`arithmétique de raison $${up ? t : -t}$`, L`géométrique de raison $${fr(t / 100)}$`, L`arithmétique de raison $${fr(c)}$`])],
              sol: L`${up ? 'Augmenter' : 'Baisser'} de ${t} % revient à multiplier par $1${up ? '+' : '-'}\dfrac{${t}}{100}=${fr(c)}$ : $(v_n)$ est géométrique de raison $${fr(c)}$.`,
            },
            {
              q: L`Exprimer $v_n$ en fonction de $n$, puis donner $v_5$ arrondi à l'unité.`,
              ans: [en(`${V0}*${js(c)}^n`, 'vₙ ='), num('v₅ ≈', `${V0}*${js(c)}^5`, 0.5 / v5)],
              sol: L`$v_n=${V0}\times${fr(c)}^n$ et $v_5=${V0}\times${fr(c)}^5\approx${Math.round(v5)}$.`,
            },
            {
              q: up ? L`Au bout de combien d'années la valeur dépasse-t-elle ${lim} ${C[1]} ?` : L`Au bout de combien d'années la valeur passe-t-elle sous ${lim} ${C[1]} ?`,
              ans: [num('n =', String(N))],
              hints: [L`On cherche le plus petit $n$ tel que $${fr(c)}^n${up ? '>' : '<'}${fr(F)}$ : utilise le mode tableau de la calculatrice.`],
              sol: L`$${fr(c)}^{${N - 1}}\approx${approx(c ** (N - 1), F)}$ et $${fr(c)}^{${N}}\approx${approx(c ** N, F)}$ : c'est au bout de **${N} ans**.`,
            },
            {
              q: L`Taux d'évolution global sur 3 ans, en %, arrondi à 0,1 (négatif si c'est une baisse).`,
              ans: [{ ...num('taux (%) ≈', js(g), 0.05 / Math.max(1, Math.abs(g))), traps: [{ v: String(3 * (up ? t : -t)), m: L`Les pourcentages ne s'additionnent pas : on multiplie les coefficients, $${fr(c)}^3$.` }] }],
              sol: L`$${fr(c)}^3\approx${approx(c ** 3)}$, soit un taux global d'environ $${fr(Math.round(g * 10) / 10)}$ % (et pas $3\times${up ? t : -t}$ %).`,
            },
          ],
        };
      },
    },
    {
      id: 'gen-s2-ag', calc: true, cat: 's2-inf', level: 3, time: 15, title: 'Suite arithmético-géométrique',
      make(R) {
        let a, l, u0, d0, N;
        for (;;) { // évite les cas limites où |v_n| tombe pile sur 1
          a = R.pick([0.5, 0.8, 0.9, 0.75, 0.6, 0.2]); l = R.pick([10, 20, 40, 50, 100, 200, 300, 500, 1000]);
          u0 = R.pick([0, l / 2, 2 * l, 3 * l]); d0 = u0 - l;
          N = 0; while (Math.abs(d0) * a ** N >= 1) N++;
          if ([...Array(N + 2).keys()].every((n) => Math.abs(Math.abs(d0) * a ** n - 1) > 1e-6)) break;
        }
        const b = clean(l * (1 - a)), up = d0 < 0;
        const u1 = clean(a * u0 + b), u2 = clean(a * u1 + b);
        return {
          P: { a, b, l, u0, N },
          intro: L`$u_0=${u0}$ et $u_{n+1}=${fr(a)}\,u_n${pm(b)}$ pour tout $n\in\mathbb N$.`,
          qs: [
            { q: L`Calculer $u_1$ et $u_2$.`, ans: [num('u₁ =', js(u1)), num('u₂ =', js(u2))], sol: L`$u_1=${fr(a)}\times${u0}${pm(b)}=${fr(u1)}$ ; $u_2=${fr(u2)}$.` },
            { q: L`Déterminer le réel $\ell$ tel que $\ell=${fr(a)}\,\ell${pm(b)}$.`, ans: [num('ℓ =', String(l))], sol: L`$\ell-${fr(a)}\ell=${fr(b)}\iff ${fr(1 - a)}\,\ell=${fr(b)}\iff\ell=${l}$.` },
            {
              q: L`On pose $v_n=u_n-${l}$. Montrer que $(v_n)$ est géométrique, puis exprimer $u_n$ en fonction de $n$.`,
              ans: [num('raison =', js(a)), num('v₀ =', String(d0)), en(`${l}+(${d0})*${js(a)}^n`, 'uₙ =')],
              hints: [L`$v_{n+1}=u_{n+1}-${l}=${fr(a)}\,u_n${pm(b)}-${l}$ : factorise par $${fr(a)}$.`],
              sol: L`$v_{n+1}=${fr(a)}\,u_n${pm(b)}-${l}=${fr(a)}(u_n-${l})=${fr(a)}\,v_n$ : géométrique de raison $${fr(a)}$ et $v_0=${d0}$. Donc $v_n=${d0}\times${fr(a)}^n$ et $u_n=${l}${pm(d0)}\times${fr(a)}^n$.`,
            },
            {
              q: L`Sens de variation de $(u_n)$ ? « La suite finit par ${up ? 'dépasser' : 'passer sous'} $${l}$. » À partir de quel rang a-t-on $u_n${up ? '>' : '<'}${up ? l - 1 : l + 1}$ ?`,
              ans: [sensChoice(R, '(uₙ) est', up ? 'c' : 'd'), vf(false), num('n =', String(N))],
              sol: L`$v_n=${d0}\times${fr(a)}^n$ avec $0<${fr(a)}<1$ : $|v_n|$ diminue et $v_n$ garde le signe de $v_0$, donc $(u_n)$ est **${up ? 'croissante' : 'décroissante'}** et reste ${up ? 'inférieure' : 'supérieure'} à $${l}$ (**Faux**). $|v_n|<1$ : $${Math.abs(d0)}\times${fr(a)}^{${N - 1}}\approx${approx(Math.abs(d0) * a ** (N - 1), 1)}$ et $${Math.abs(d0)}\times${fr(a)}^{${N}}\approx${approx(Math.abs(d0) * a ** N, 1)}$ : à partir du rang $${N}$.`,
            },
          ],
        };
      },
    },
    {
      id: 'gen-s2-var', cat: 's2-inf', level: 2, time: 8, title: 'Sens de variation avec uₙ₊₁ − uₙ',
      make(R) {
        const a = R.pick([1, 2, 3, -1, -2, -3]), b = R.int(-14, 14), c = R.int(-6, 9);
        const u = (n) => a * n * n + b * n + c, d = (n) => 2 * a * n + a + b;
        let k0 = 0;
        while (a > 0 ? d(k0) < 0 : d(k0) > 0) k0++;
        const k1 = k0 + 2 + R.int(0, 1);
        const turn = (k, A, B) => `${A} jusqu'à u${sub(k)}, puis ${B}`;
        const good = a > 0 ? (k0 ? turn(k0, 'décroissante', 'croissante') : 'croissante') : (k0 ? turn(k0, 'croissante', 'décroissante') : 'décroissante');
        const bad = ['croissante', 'décroissante', turn(k1, 'décroissante', 'croissante'), turn(k1, 'croissante', 'décroissante'), turn(Math.max(1, k0), a > 0 ? 'croissante' : 'décroissante', a > 0 ? 'décroissante' : 'croissante')];
        const D = poly([2 * a, a + b], 'n');
        return {
          P: { a, b, c, k0 },
          intro: L`$u_n=${poly([a, b, c], 'n')}$ pour tout $n\in\mathbb N$.`,
          qs: [
            {
              q: L`Calculer $u_{n+1}-u_n$ (forme réduite).`, ans: [en(`${2 * a}*n+(${a + b})`, 'uₙ₊₁ − uₙ =')],
              hints: [L`$u_{n+1}=${a === 1 ? '' : a === -1 ? '-' : a}(n+1)^2${b ? pm(b) + '(n+1)' : ''}${c ? pm(c) : ''}$ : développe, puis soustrais $u_n$.`],
              sol: L`$u_{n+1}-u_n=${a === 1 ? '' : a === -1 ? '-' : a}\big[(n+1)^2-n^2\big]${b ? pm(b) + L`\big[(n+1)-n\big]` : ''}=${a === 1 ? '' : a === -1 ? '-' : a}(2n+1)${b ? pm(b) : ''}=${D}$.`,
            },
            {
              q: L`En déduire le sens de variation de $(u_n)$.`, ans: [mix(R, '(uₙ) est', good, bad)],
              sol: k0 ? L`$${D}$ est ${a > 0 ? 'négatif' : 'positif'} pour $n<${k0}$ et ${a > 0 ? 'positif ou nul' : 'négatif ou nul'} pour $n\geq${k0}$ : $u_0${a > 0 ? '>' : '<'}u_1${a > 0 ? '>' : '<'}\dots${a > 0 ? '>' : '<'}u_{${k0}}$, puis la suite est ${a > 0 ? 'croissante' : 'décroissante'}.`
                : L`$${D}${a > 0 ? L`\geq` : L`\leq`}0$ pour tout $n\in\mathbb N$ : $(u_n)$ est **${a > 0 ? 'croissante' : 'décroissante'}**.`,
            },
            {
              q: L`Quel est le plus ${a > 0 ? 'petit' : 'grand'} terme de la suite ?`, ans: [num(a > 0 ? 'plus petit terme =' : 'plus grand terme =', String(u(k0)))],
              sol: L`C'est $u_{${k0}}=${u(k0)}$.`,
            },
          ],
        };
      },
    },
    {
      id: 'gen-s2-sum', cat: 's2-inf', level: 2, time: 10, title: 'Calculs de sommes',
      make(R) {
        const N = R.int(20, 200), p = R.int(5, 40), q = p + R.int(10, 60), d = R.int(2, 7), s = R.int(1, 15), K = R.int(10, 30), last = s + K * d;
        const g = R.pick([2, 3, 5]), M = R.int(4, g === 5 ? 6 : 9);
        return {
          P: { N, p, q, d, s, K, g, M },
          intro: L`Rappels : $1+2+\dots+n=\dfrac{n(n+1)}{2}$ ; somme de termes consécutifs d'une suite arithmétique $=$ (nombre de termes) $\times\dfrac{\text{premier}+\text{dernier}}{2}$ ; $1+q+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$.`,
          qs: [
            { q: L`$1+2+3+\dots+${N}$`, ans: [num('somme =', String((N * (N + 1)) / 2))], sol: L`$\dfrac{${N}\times${N + 1}}{2}=${(N * (N + 1)) / 2}$.` },
            {
              q: L`$${p}+${p + 1}+${p + 2}+\dots+${q}$ : nombre de termes, puis somme.`,
              ans: [{ ...num('nombre de termes =', String(q - p + 1)), traps: [{ v: String(q - p), m: L`De $${p}$ à $${q}$, il y a $${q}-${p}+1$ termes : on compte les deux bouts.` }] }, num('somme =', String(((q - p + 1) * (p + q)) / 2))],
              sol: L`$${q}-${p}+1=${q - p + 1}$ termes : $${q - p + 1}\times\dfrac{${p}+${q}}{2}=${((q - p + 1) * (p + q)) / 2}$.`,
            },
            {
              q: L`$${s}+${s + d}+${s + 2 * d}+\dots+${last}$ : nombre de termes, puis somme.`,
              ans: [num('nombre de termes =', String(K + 1)), num('somme =', String(((K + 1) * (s + last)) / 2))],
              hints: [L`Raison $${d}$ : $${last}=${s}+${d}k$ donne $k$, et il y a $k+1$ termes.`],
              sol: L`$${last}=${s}+${d}\times${K}$ : il y a $${K + 1}$ termes. Somme $=${K + 1}\times\dfrac{${s}+${last}}{2}=${((K + 1) * (s + last)) / 2}$.`,
            },
            {
              q: L`$1+${g}+${g}^2+\dots+${g}^{${M}}$`,
              ans: [{ ...num('somme =', String((g ** (M + 1) - 1) / (g - 1))), traps: [{ v: String((g ** M - 1) / (g - 1)), m: L`De $${g}^0$ à $${g}^{${M}}$ il y a $${M + 1}$ termes : l'exposant est $${M + 1}$.` }] }],
              sol: L`$${M + 1}$ termes : $\dfrac{1-${g}^{${M + 1}}}{1-${g}}=\dfrac{${g ** (M + 1)}-1}{${g - 1}}=${(g ** (M + 1) - 1) / (g - 1)}$.`,
            },
          ],
        };
      },
    },
    {
      id: 'gen-s2-rec', cat: 's2-inf', level: 1, time: 8, title: 'Calculer des termes',
      make(R) {
        const a = R.nz(-3, 3), b = R.int(-8, 8), c = R.int(-9, 9), k = R.int(5, 12);
        const u = (n) => a * n * n + b * n + c;
        let c0, step, recTex, kind, lam = 0, mu = 0;
        if (R.f() < 0.6) {
          kind = 'lin';
          lam = R.pick([2, 3, -1, -2, 0.5]); mu = R.nz(-6, 6);
          c0 = R.int(-3, 5); step = (x) => clean(lam * x + mu); recTex = L`v_{n+1}=${cv(lam, 'v_n')}${pm(mu)}`;
        } else {
          kind = 'sq';
          mu = R.int(-3, 2);
          c0 = R.int(-2, 2); step = (x) => x * x + mu; recTex = L`v_{n+1}=v_n^2${mu ? pm(mu) : ''}`;
        }
        const v1 = step(c0), v2 = step(v1), v3 = step(v2);
        const U = poly([a, b, c], 'n');
        return {
          P: { a, b, c, k, c0, kind, lam, mu },
          intro: L`$u_n=${U}$ pour tout $n\in\mathbb N$ ; $v_0=${c0}$ et $${recTex}$.`,
          qs: [
            { q: L`Calculer $u_0$, $u_1$ et $u_{${k}}$.`, ans: [num('u₀ =', String(u(0))), num('u₁ =', String(u(1))), num(`u${sub(k)} =`, String(u(k)))], sol: L`On remplace $n$ : $u_0=${u(0)}$, $u_1=${u(1)}$, $u_{${k}}=${u(k)}$.` },
            {
              q: L`Exprimer $u_{n+1}$ en fonction de $n$.`,
              ans: [en(`(${a})*(n+1)^2+(${b})*(n+1)+(${c})`, 'uₙ₊₁ =', [0.5, 6], [{ v: `(${a})*n^2+(${b})*n+(${c})+1`, m: L`Ça, c'est $u_n+1$ : il faut remplacer $n$ par $(n+1)$ **dans la formule**.` }])],
              sol: L`$u_{n+1}=${a === 1 ? '' : a === -1 ? '-' : a}(n+1)^2${b ? pm(b) + '(n+1)' : ''}${c ? pm(c) : ''}=${poly([a, 2 * a + b, a + b + c], 'n')}$.`,
            },
            { q: L`Calculer $v_1$, $v_2$ et $v_3$.`, ans: [num('v₁ =', js(v1)), num('v₂ =', js(v2)), num('v₃ =', js(v3))], sol: L`De proche en proche : $v_1=${fr(v1)}$, $v_2=${fr(v2)}$, $v_3=${fr(v3)}$.` },
          ],
        };
      },
    },
  ];

  // =================================================================== CH. 3 : DÉRIVATION
  const D3 = [
    {
      id: 'gen-d-der', cat: 'd-inf', level: 2, time: 14, title: 'Dérivées en série (a → e)',
      make(R) {
        const fs = [];
        const qs = [];
        // a) polynôme de degré 3
        const cs = [R.nz(-4, 4), R.int(-6, 6), R.int(-9, 9), R.int(-9, 9)];
        fs.push({ f: polyJS(cs) });
        qs.push({ q: L`a) $f(x)=${poly(cs)}$ sur $\mathbb R$.`, ans: [fx(polyJS(dpoly(cs)))], sol: L`$f'(x)=${poly(dpoly(cs))}$.` });
        // b) inverse ou racine
        if (R.f() < 0.5) {
          const a = R.nz(-4, 4), b = R.nz(-6, 6);
          fs.push({ f: `(${a})*x^2+(${b})/x` });
          qs.push({
            q: L`b) $g(x)=${poly([a, 0, 0])}${b < 0 ? '-' : '+'}\dfrac{${Math.abs(b)}}{x}$ sur $]0;+\infty[$.`, ans: [fx(`${2 * a}*x-(${b})/x^2`, [0.2, 5], undefined, "g'(x) =")],
            sol: L`$\left(\dfrac1x\right)'=-\dfrac1{x^2}$, donc $g'(x)=${poly([2 * a, 0])}${b > 0 ? '-' : '+'}\dfrac{${Math.abs(b)}}{x^2}$.`,
          });
        } else {
          const a = R.nz(-5, 5), b = R.nz(-6, 6);
          fs.push({ f: `(${a})*x+(${b})*sqrt(x)`, dom: [0.2, 6] });
          qs.push({
            q: L`b) $g(x)=${poly([a, 0])}${b < 0 ? '-' : '+'}${Math.abs(b) === 1 ? '' : Math.abs(b)}\sqrt{x}$ sur $]0;+\infty[$.`, ans: [fx(`${a}+(${b})/(2*sqrt(x))`, [0.2, 6], undefined, "g'(x) =")],
            sol: L`$\left(\sqrt x\right)'=\dfrac1{2\sqrt x}$, donc $g'(x)=${a}${b < 0 ? '-' : '+'}\dfrac{${Math.abs(b)}}{2\sqrt{x}}$.`,
          });
        }
        // c) produit
        {
          const a = R.nz(-3, 3), b = R.nz(-5, 5), c = R.nz(-3, 3), d = R.int(-5, 5);
          const U = poly([a, b]), V = poly([c, 0, d]);
          fs.push({ f: `((${a})*x+(${b}))*((${c})*x^2+(${d}))` });
          qs.push({
            q: L`c) $h(x)=(${U})(${V})$ sur $\mathbb R$.`,
            ans: [fx(`(${a})*((${c})*x^2+(${d}))+((${a})*x+(${b}))*(2*(${c})*x)`, undefined, [TR.prod(`(${a})*(2*(${c})*x)`)], "h'(x) =")],
            sol: L`$u=${U}$, $v=${V}$ : $h'=u'v+uv'=${par(a)}(${V})+(${U})\times${poly([2 * c, 0])}=${poly([3 * a * c, 2 * b * c, a * d])}$.`,
          });
        }
        // d) quotient
        {
          let a, b, c, D;
          do { a = R.nz(-4, 4); b = R.int(-6, 6); c = R.nz(-5, 5); D = a * c - b; } while (!D);
          fs.push({ f: `((${a})*x+(${b}))/(x+(${c}))` });
          qs.push({
            q: L`d) $k(x)=\dfrac{${poly([a, b])}}{${poly([1, c])}}$ sur $\mathbb R\setminus\{${-c}\}$.`,
            ans: [fx(`(${D})/(x+(${c}))^2`, undefined, [TR.quot(String(a)), TR.inv(`(${-D})/(x+(${c}))^2`)], "k'(x) =")],
            sol: L`$k'(x)=\dfrac{${par(a)}(${poly([1, c])})-(${poly([a, b])})\times1}{(${poly([1, c])})^2}=\dfrac{${D}}{(${poly([1, c])})^2}$.`,
          });
        }
        // e) composée
        if (R.f() < 0.5) {
          const a = R.nz(-4, 4), b = R.nz(-6, 6);
          fs.push({ f: `((${a})*x+(${b}))^2` });
          qs.push({
            q: L`e) $m(x)=(${poly([a, b])})^2$ sur $\mathbb R$.`,
            ans: [fx(`2*(${a})*((${a})*x+(${b}))`, undefined, [{ v: `2*((${a})*x+(${b}))`, m: L`Il manque le facteur $u'$ : $(u^2)'=2u'u$.` }], "m'(x) =")],
            sol: L`$(u^2)'=2u'u$ : $m'(x)=2\times${par(a)}\times(${poly([a, b])})=${poly([2 * a * a, 2 * a * b])}$.`,
          });
        } else {
          const a = R.int(1, 4), x0 = R.int(-4, 4), b = -a * x0;
          fs.push({ f: `sqrt((${a})*x+(${b}))`, dom: [x0 + 0.2, x0 + 6] });
          qs.push({
            q: L`e) $m(x)=\sqrt{${poly([a, b])}}$, dérivable sur $\left]${x0};+\infty\right[$.`,
            ans: [fx(`(${a})/(2*sqrt((${a})*x+(${b})))`, [x0 + 0.2, x0 + 6], a === 1 ? undefined : [{ v: `1/(2*sqrt((${a})*x+(${b})))`, m: L`Il manque le facteur $u'$ : $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$.` }], "m'(x) =")],
            sol: L`$(\sqrt u)'=\dfrac{u'}{2\sqrt u}$ : $m'(x)=\dfrac{${a}}{2\sqrt{${poly([a, b])}}}$.`,
          });
        }
        return { P: { fs }, intro: L`Calculer la dérivée de chaque fonction (on précise où elle est dérivable, comme au DS).`, qs };
      },
    },
    {
      id: 'gen-d-tan', cat: 'd-inf', level: 2, time: 10, title: 'Équation de tangente',
      make(R) {
        const cs = R.f() < 0.5 ? [R.nz(-3, 3), R.int(-6, 6), R.int(-6, 6)] : [R.pick([1, -1]), R.int(-3, 3), R.int(-5, 5), R.int(-5, 5)];
        const x0 = R.int(-3, 3), f0 = pval(cs, x0), m = pval(dpoly(cs), x0), p = f0 - m * x0;
        const on = R.f() < 0.5, x1 = x0 + R.nz(-3, 3), y1 = m * x1 + p + (on ? 0 : R.nz(-3, 3));
        const h = R.pick([0.1, -0.1, 0.01, 0.2, -0.2]), xa = clean(x0 + h), ya = clean(f0 + m * h);
        const X = x0 === 0 ? 'x' : `(x${pm(-x0)})`;
        return {
          P: { f: polyJS(cs), x0, x1, y1, xa, on },
          intro: L`$f(x)=${poly(cs)}$ sur $\mathbb R$. On note $T$ la tangente à la courbe de $f$ au point d'abscisse $${x0}$.`,
          qs: [
            { q: L`Calculer $f(${x0})$ et $f'(${x0})$.`, ans: [num(`f(${x0}) =`, String(f0)), num(`f'(${x0}) =`, String(m))], sol: L`$f'(x)=${poly(dpoly(cs))}$ ; $f(${x0})=${f0}$ et $f'(${x0})=${m}$.` },
            { q: L`Donner l'équation réduite de $T$.`, ans: [line(`(${m})*x+(${p})`, 'T : y =')], sol: L`$y=f'(${x0})${X}+f(${x0})=${m}${X}${pm(f0)}$, soit $y=${poly([m, p])}$.` },
            { q: L`Le point $A(${x1}\,;\,${y1})$ appartient-il à $T$ ?`, ans: [vf(on)], sol: L`$${m}\times${par(x1)}${pm(p)}=${m * x1 + p}$ ${on ? '' : L`$\neq${y1}$`} : ${on ? L`**oui**, $A\in T$` : '**non**'}.` },
            { q: L`En déduire une valeur approchée de $f(${fr(xa)})$ (approximation affine).`, ans: [num(`f(${js(xa).replace('.', ',')}) ≈`, js(ya))], sol: L`$f(${x0}+h)\approx f(${x0})+f'(${x0})\,h$ avec $h=${fr(h)}$ : $f(${fr(xa)})\approx${f0}${pm(m * h)}=${fr(ya)}$.` },
          ],
        };
      },
    },
    {
      id: 'gen-d-cond', cat: 'd-inf', level: 2, time: 12, title: 'Tangentes horizontales ou parallèles',
      make(R) {
        let al, be;
        do { al = R.int(-4, 4); be = R.int(-4, 4); } while (al === be || (al + be) % 2);
        const s = al + be, P = al * be, r = R.int(-5, 5);
        const cs = [1, (-3 * s) / 2, 3 * P, r], d = dpoly(cs); // f'(x) = 3(x − α)(x − β)
        let x1;
        do { x1 = R.int(-4, 4); } while (x1 === al || x1 === be);
        const m = pval(d, x1), x2 = s - x1, k = R.int(-6, 6);
        const sols = x1 === x2 ? [String(x1)] : [String(x1), String(x2)];
        return {
          P: { f: polyJS(cs), m, n: sols.length },
          intro: L`$f(x)=${poly(cs)}$ sur $\mathbb R$.`,
          qs: [
            { q: L`Calculer $f'(x)$ et la factoriser.`, ans: [fx(polyJS(d))], sol: L`$f'(x)=${poly(d)}=3${fac(Math.min(al, be))}${fac(Math.max(al, be))}$.` },
            { q: L`En quelles abscisses la courbe a-t-elle une tangente horizontale ?`, ans: [set('x =', [String(al), String(be)])], sol: L`Tangente horizontale $\iff f'(x)=0\iff x=${Math.min(al, be)}$ ou $x=${Math.max(al, be)}$.` },
            {
              q: L`En quelles abscisses la tangente est-elle parallèle à la droite $y=${poly([m, k])}$ ?`, ans: [set('x =', sols)],
              hints: [L`Parallèles $\iff$ même coefficient directeur : résoudre $f'(x)=${m}$.`],
              sol: L`$f'(x)=${m}\iff ${poly([3, -3 * s, 3 * P - m])}=0\iff ${poly([1, -s, P - m / 3])}=0\iff x=${sols.join('$ ou $x=')}$.`,
            },
            { q: L`Équation de la tangente au point d'abscisse 0.`, ans: [line(`(${3 * P})*x+(${r})`, 'y =')], sol: L`$f(0)=${r}$ et $f'(0)=${3 * P}$ : $y=${poly([3 * P, r])}$.` },
          ],
        };
      },
    },
  ];

  // =================================================================== CH. 4 : VARIATIONS
  // fraction irréductible en LaTeX
  const frac = (p, q) => { const g = (a, b) => (b ? g(b, a % b) : Math.abs(a)), d = g(p, q) * (q < 0 ? -1 : 1); p /= d; q /= d; return q === 1 ? String(p) : L`${p < 0 ? '-' : ''}\dfrac{${Math.abs(p)}}{${q}}`; };
  const V4 = [
    {
      id: 'gen-v-cubic', cat: 'v-inf', kind: 'app', level: 3, time: 15, title: 'Étude complète d\'un polynôme de degré 3',
      make(R) {
        let al, be;
        do { al = R.int(-4, 3); be = R.int(al + 1, 4); } while ((al + be) % 2);
        const k = R.pick([1, -1]), s = al + be, P = al * be, dd = R.int(-5, 5);
        const cs = [k, (-3 * k * s) / 2, 3 * k * P, dd], d = dpoly(cs);
        const xs = L`-\infty|${al}|${be}|+\infty`, fa = pval(cs, al), fb = pval(cs, be);
        const up = k > 0, tri = poly([1, -s, P]), Dl = s * s - 4 * P;
        return {
          P: { f: polyJS(cs), al, be, k },
          intro: L`$f(x)=${poly(cs)}$ sur $\mathbb R$.`,
          qs: [
            { q: L`Calculer $f'(x)$ et la factoriser.`, ans: [fx(polyJS(d))], sol: det(L`
              # Dériver terme à terme
              $f'(x)=${poly(d)}$ (la constante disparaît).
              # Mettre $${3 * k}$ en facteur
              $f'(x)=${3 * k}(${tri})$.
              # Trouver les racines
              $\Delta=${Dl}$, donc $\sqrt\Delta=${be - al}$ et les racines sont $\dfrac{${s}-${be - al}}2=${al}$ et $\dfrac{${s}+${be - al}}2=${be}$.
              $f'(x)=${3 * k}${fac(al)}${fac(be)}$.`) },
            { q: L`Dresser le tableau de signes de $f'(x)$.`, ans: [tab("Signe de f'(x)", xs, 'sign', up ? '+-+' : '-+-')], sol: det(L`
              # Une ligne par facteur
              ${TV(xs, [[String(3 * k), up ? '+ | + | +' : '- | - | -'], [al === 0 ? 'x' : `x${pm(-al)}`, '- 0 + | +'], [be === 0 ? 'x' : `x${pm(-be)}`, '- | - 0 +'], [L`f'(x)`, up ? '+ 0 - 0 +' : '- 0 + 0 -']])}
              ? Plus rapide : un trinôme est du signe de $a$ à l'extérieur de ses racines. Ici $a=${3 * k}$.`) },
            { q: L`En déduire le tableau de variations de $f$.`, ans: [tab('Variations de f', xs, 'var', up ? 'udu' : 'dud', 'f')], sol: det(L`
              # $+$ donne ↗ et $-$ donne ↘
              ${TV(xs, [[L`f'(x)`, up ? '+ 0 - 0 +' : '- 0 + 0 -'], ['var', 'f', up ? `~u~${fr(fa)}~d~${fr(fb)}~u~` : `~d~${fr(fa)}~u~${fr(fb)}~d~`]])}`) },
            {
              q: L`Donner le maximum local et le minimum local de $f$.`, ans: [num('maximum local =', String(up ? fa : fb)), num('minimum local =', String(up ? fb : fa))],
              sol: det(L`
              # Calculer les deux images
              $f(${al})=${fr(fa)}$ et $f(${be})=${fr(fb)}$.
              # Regarder le changement de signe de $f'$
              En $x=${up ? al : be}$, $f'$ passe de $+$ à $-$ : **maximum** local $${fr(up ? fa : fb)}$.
              En $x=${up ? be : al}$, $f'$ passe de $-$ à $+$ : **minimum** local $${fr(up ? fb : fa)}$.
              ! Garde les parenthèses quand tu remplaces $x$ par un nombre négatif.`),
            },
          ],
        };
      },
    },
    {
      id: 'gen-v-quot', cat: 'v-inf', kind: 'app', level: 2, time: 10, title: 'Variations d\'une fonction quotient',
      make(R) {
        let a, b, c, N;
        do { a = R.nz(-4, 4); b = R.int(-6, 6); c = R.nz(-4, 4); N = a * c - b; } while (!N);
        const xs = L`-\infty|${-c}|+\infty`, sg = N > 0 ? '+' : '-';
        return {
          P: { f: `((${a})*x+(${b}))/(x+(${c}))`, c },
          intro: L`$f(x)=\dfrac{${poly([a, b])}}{${poly([1, c])}}$ sur $\mathbb R\setminus\{${-c}\}$.`,
          qs: [
            { q: L`Calculer $f'(x)$.`, ans: [fx(`(${N})/(x+(${c}))^2`, undefined, [TR.quot(String(a)), TR.inv(`(${-N})/(x+(${c}))^2`)])], sol: det(L`
              # Poser $u$ et $v$
              $u=${poly([a, b])}$, $u'=${a}$ ; $v=${poly([1, c])}$, $v'=1$.
              # Appliquer $\dfrac{u'v-uv'}{v^2}$
              $f'(x)=\dfrac{${par(a)}(${poly([1, c])})-(${poly([a, b])})}{(${poly([1, c])})^2}=\dfrac{${N}}{(${poly([1, c])})^2}$.
              ~ Pour $\dfrac{ax+b}{x+c}$, les termes en $x$ du numérateur se simplifient **toujours** : il reste un nombre.`) },
            { q: L`Tableau de signes de $f'(x)$ (la double barre marque la valeur interdite).`, ans: [tab("Signe de f'(x)", xs, 'sign', sg + sg, undefined, [1])], sol: det(L`
              # Signe du quotient
              $(${poly([1, c])})^2>0$ pour $x\neq${-c}$ : $f'(x)$ a le signe de $${N}$, donc ${N > 0 ? 'positif' : 'négatif'} partout où elle existe.
              ${TV(xs, [[L`f'(x)`, `${sg} B ${sg}`]])}`) },
            { q: L`Variations de $f$.`, ans: [tab('Variations de f', xs, 'var', N > 0 ? 'uu' : 'dd', 'f', [1])], sol: det(L`
              # Lire le tableau
              ${TV(xs, [[L`f'(x)`, `${sg} B ${sg}`], ['var', 'f', N > 0 ? '~u~B~u~' : '~d~B~d~']])}
              > « $f$ est ${N > 0 ? 'croissante' : 'décroissante'} sur $]-\infty;${-c}[$ et sur $]${-c};+\infty[$. »
              ! N'écris jamais « sur $\mathbb R\setminus\{${-c}\}$ » : les variations se donnent sur des **intervalles**.`) },
          ],
        };
      },
    },
    {
      id: 'gen-v-param', cat: 'v-inf', kind: 'pb', level: 3, time: 15, title: 'Retrouver a, b, c avec un extremum',
      make(R) {
        let al, be;
        do { al = R.nz(-3, 3); be = R.int(-5, 5); } while (al === be || (al + be) % 2);
        const a = (-3 * (al + be)) / 2, b = 3 * al * be, c = R.int(-6, 6), cs = [1, a, b, c], fa = pval(cs, al), mx = al < be;
        const lo = Math.min(al, be), hi = Math.max(al, be), xs = L`-\infty|${lo}|${hi}|+\infty`, v1 = 2 * al, a3 = al ** 3, a2 = al * al;
        return {
          P: { al, c, fa },
          intro: L`$f(x)=x^3+ax^2+bx+c$ sur $\mathbb R$. Sa courbe coupe l'axe des ordonnées au point $(0;${c})$, et $f$ admet en $x=${al}$ un extremum local égal à $${fa}$.`,
          qs: [
            { q: L`Traduire l'énoncé par trois équations et trouver $a$, $b$ et $c$.`, ans: [num('a =', String(a)), num('b =', String(b)), num('c =', String(c))],
              hints: [L`$f(0)=${c}$, $f(${al})=${fa}$ et $f'(${al})=0$.`, L`$f'(x)=3x^2+2ax+b$.`],
              sol: det(L`
              # Le point de l'axe des ordonnées
              $f(0)=c$, donc $c=${c}$.
              # L'extremum : la dérivée s'annule
              $f'(x)=3x^2+2ax+b$ et $f'(${al})=0$ : $${3 * a2}${v1 < 0 ? '' : '+'}${v1}a+b=0$, donc $b=${-3 * a2}${-v1 < 0 ? '' : '+'}${-v1}a$.
              # La valeur de l'extremum
              $f(${al})=${fa}$ : $${a3}+${a2 === 1 ? '' : a2}a${al < 0 ? '' : '+'}${cv(al, 'b')}${c ? pm(c) : ''}=${fa}$.
              # Résoudre
              On remplace $b$ : $${a3}+${a2 === 1 ? '' : a2}a+${par(al)}\times(${-3 * a2}${-v1 < 0 ? '' : '+'}${-v1}a)${c ? pm(c) : ''}=${fa}$, soit $${-a2 === -1 ? '-' : -a2}a=${fa - c + 2 * a3}$ et $a=${fr(a)}$. Puis $b=${fr(b)}$.
              $f(x)=${poly(cs)}$.
              ! « Extremum égal à $${fa}$ en $${al}$ » donne **deux** équations : une sur $f$, une sur $f'$.`) },
            { q: L`Vérifier avec le tableau de variations : est-ce un maximum ou un minimum local ? En quelle autre abscisse $f$ a-t-elle un extremum ?`, ans: [tab('Variations de f', xs, 'var', 'udu', 'f'), mix(R, L`L'extremum en $${al}$ est un`, mx ? 'maximum local' : 'minimum local', [mx ? 'minimum local' : 'maximum local']), num('autre extremum en x =', String(be))],
              sol: det(L`
              # Factoriser $f'$
              $f'(x)=${poly(dpoly(cs))}=3${fac(al)}${fac(be)}$ : on connaît déjà la racine $${al}$.
              # Tableau
              ${TV(xs, [[L`f'(x)`, '+ 0 - 0 +'], ['var', 'f', `~u~${fr(pval(cs, lo))}~d~${fr(pval(cs, hi))}~u~`]])}
              En $${al}$, $f'$ ${mx ? 'passe de $+$ à $-$ : **maximum**' : 'passe de $-$ à $+$ : **minimum**'} local. L'autre extremum est en $x=${be}$.`) },
          ],
        };
      },
    },
    {
      id: 'gen-v-aux', cat: 'v-inf', kind: 'pb', level: 3, time: 18, title: 'Fonction auxiliaire : le signe de f donne g′',
      make(R) {
        let r, p;
        do { r = R.int(1, 3); p = R.int(1, 7); } while ((r ** 3 + p * r) % 2);
        const q = -(r ** 3 + p * r), g0 = frac(3 * r * r - p, 2 * r), gn = poly([1, 0, -p, -q / 2]), fT = poly([1, 0, p, q]);
        return {
          P: { f: `x^3+${p}x-${-q}`, g: `(x^3-${p}x+${-q / 2})/x^2`, r },
          intro: L`**A.** $f(x)=${fT}$ sur $\mathbb R$. **B.** $g(x)=\dfrac{${gn}}{x^2}$ sur $]0;+\infty[$.`,
          qs: [
            { q: L`A. Calculer $f'(x)$, donner le sens de variation de $f$, puis $f(${r})$ et le signe de $f(x)$.`, ans: [fx(`3x^2+${p}`), mix(R, 'f est', 'strictement croissante', ['strictement décroissante', 'décroissante puis croissante']), num(`f(${r}) =`, '0'), tab('Signe de f(x)', L`-\infty|${r}|+\infty`, 'sign', '-+', 'f(x)')],
              sol: det(L`
              # Variations de $f$
              $f'(x)=3x^2+${p}\geq${p}>0$ : $f$ est strictement croissante sur $\mathbb R$.
              # Valeur en $${r}$
              $f(${r})=${r ** 3}+${p * r}-${-q}=0$.
              # Signe de $f$
              $f$ est croissante et s'annule en $${r}$ : elle est négative avant, positive après.
              ${TV(L`-\infty|${r}|+\infty`, [['var', 'f', '~u~0~u~'], ['f(x)', '- 0 +']])}`) },
            { q: L`B. Montrer que $g'(x)=\dfrac{f(x)}{x^3}$.`, ans: [fx(`(x^3+${p}x-${-q})/x^3`, [0.5, 5], null, "g'(x) =")],
              hints: [L`Mets $x$ en facteur au numérateur avant de simplifier par $x$.`],
              sol: det(L`
              # Dériver le quotient
              $u=${gn}$, $u'=3x^2-${p}$ ; $v=x^2$, $v'=2x$.
              $g'(x)=\dfrac{(3x^2-${p})x^2-2x(${gn})}{x^4}$.
              # Simplifier par $x$
              $g'(x)=\dfrac{3x^3-${p === 1 ? '' : p}x-2(${gn})}{x^3}=\dfrac{${fT}}{x^3}=\dfrac{f(x)}{x^3}$.`) },
            { q: L`B. Tableau de variations de $g$ sur $]0;+\infty[$ et valeur exacte du minimum.`, ans: [tab('Variations de g', L`0|${r}|+\infty`, 'var', 'du', 'g', [0]), num('minimum =', `(${3 * r * r - p})/${2 * r}`)],
              sol: det(L`
              # Signe de $g'$
              Pour $x>0$, $x^3>0$ : $g'(x)$ a le signe de $f(x)$, trouvé en partie A.
              ${TV(L`0|${r}|+\infty`, [['f(x)', '. - 0 + .'], [L`g'(x)`, 'B - 0 + .'], ['var', 'g', `B~d~${g0}~u~`]])}
              $g(${r})=\dfrac{${r ** 3}-${p * r}+${-q / 2}}{${r * r}}=${g0}$.
              ? On ne sait pas étudier le signe de $${fT}$ avec $\Delta$ (ce n'est pas un trinôme) : on passe par les variations de $f$.`) },
          ],
        };
      },
    },
    {
      id: 'gen-v-pos', cat: 'v-inf', kind: 'pb', level: 3, time: 15, title: 'Courbe et tangente : position relative',
      make(R) {
        const a = R.int(-2, 2); let m; do { m = R.int(-4, 4); } while (m === a);
        const p = R.int(-5, 5), q = R.int(-4, 4), cs = [1, -(2 * a + m), a * a + 2 * a * m + p, -a * a * m + q];
        const T = poly([p, q]), df = poly([1, -(2 * a + m), a * a + 2 * a * m, -a * a * m]), lo = Math.min(a, m), hi = Math.max(a, m), sq = a === 0 ? 'x^2' : `${fac(a)}^2`;
        const good = L`$\mathcal C$ en dessous de $T$ avant $${m}$, au-dessus après`;
        return {
          P: { f: polyJS(cs), a, m },
          intro: L`$f(x)=${poly(cs)}$ sur $\mathbb R$. $\mathcal C$ est sa courbe, $T$ sa tangente au point d'abscisse $${a}$.`,
          qs: [
            { q: L`Équation réduite de $T$.`, ans: [line(polyJS([p, q]))], sol: det(L`
              # Calculer $f(${a})$ et $f'(${a})$
              $f(${a})=${pval(cs, a)}$. $f'(x)=${poly(dpoly(cs))}$, donc $f'(${a})=${p}$.
              # Formule
              $y=f'(${a})(x${a ? pm(-a) : '-0'})+f(${a})$, ce qui donne $y=${T}$.`) },
            { q: L`Montrer que $f(x)-(${T})=${sq}${fac(m)}$.`, ans: [fx(`(x-(${a}))^2*(x-(${m}))`, undefined, null, 'f(x) − T(x) =')], sol: det(L`
              # Faire la différence
              $f(x)-(${T})=${df}$.
              # Développer la forme proposée
              $${sq}${fac(m)}=${a === 0 ? '' : `(${poly([1, -2 * a, a * a])})${fac(m)}=`}${df}$ ✓
              ? $${a}$ est racine **double** : la courbe touche sa tangente en ce point.`) },
            { q: L`Position relative de $\mathcal C$ et $T$.`, ans: [mix(R, '', good, [L`$\mathcal C$ au-dessus de $T$ avant $${m}$, en dessous après`, L`$\mathcal C$ toujours au-dessus de $T$`, L`$\mathcal C$ en dessous de $T$ avant $${a}$, au-dessus après`])], sol: det(L`
              # Signe de la différence
              $${sq}\geq0$ : la différence a le signe de $x${m ? pm(-m) : ''}$.
              ${TV(L`-\infty|${lo}|${hi}|+\infty`, [[sq, a < m ? '+ 0 + | +' : '+ | + 0 +'], [m ? `x${pm(-m)}` : 'x', a < m ? '- | - 0 +' : '- 0 + | +'], [L`f(x)-(${T})`, a < m ? '- 0 - 0 +' : '- 0 + 0 +']])}
              > « $\mathcal C$ est en dessous de $T$ avant $${m}$, au-dessus après, et elle touche $T$ en $x=${a}$. »`) },
          ],
        };
      },
    },
    {
      id: 'gen-v-optim', cat: 'v-inf', kind: 'pb', level: 2, time: 15, title: 'Optimisation : problème concret',
      make(R) {
        const t = R.pick(['enclos', 'boite', 'parabole', 'feuille']);
        if (t === 'enclos') {
          const k = R.int(4, 40), Lg = 4 * k;
          return { P: { t, Lg }, intro: L`Un terrain rectangulaire est bordé par un mur. On dispose de ${Lg} m de grillage pour les **trois** autres côtés. On note $x$ la longueur (en m) des deux côtés perpendiculaires au mur.`, qs: [
            { q: L`Exprimer l'aire $A(x)$ et calculer $A'(x)$.`, ans: [fx(`x*(${Lg}-2x)`, [1, 2 * k - 0.5], null, 'A(x) ='), fx(`${Lg}-4x`, null, null, "A'(x) =")], sol: det(L`
              # Le troisième côté
              Il reste $${Lg}-2x$ mètres pour le côté parallèle au mur, avec $x\in]0;${2 * k}[$.
              # L'aire
              $A(x)=x(${Lg}-2x)=${Lg}x-2x^2$, donc $A'(x)=${Lg}-4x$.`) },
            { q: L`Pour quelle valeur de $x$ l'aire est-elle maximale ? Quelle est cette aire ?`, ans: [num('x (m) =', String(k)), num('aire max (m²) =', String(2 * k * k))], sol: det(L`
              # Signe de $A'$
              $${Lg}-4x=0\iff x=${k}$ ; positif avant, négatif après.
              ${TV(`0|${k}|${2 * k}`, [[L`A'(x)`, '+ 0 -'], ['var', 'A', `0~u~${2 * k * k}~d~0`]])}
              $A(${k})=${k}\times${2 * k}=${2 * k * k}$ m².`) }] };
        }
        if (t === 'boite') {
          const x0 = R.pick([2, 4, 6, 8, 10]), Vo = x0 ** 3 / 2;
          return { P: { t, Vo }, intro: L`Une boîte **sans couvercle** a une base carrée de côté $x$ (en cm) et un volume de ${Vo} cm³. On veut utiliser le moins de carton possible.`, qs: [
            { q: L`Exprimer la hauteur $h$, puis la surface $S(x)$, en fonction de $x$.`, ans: [fx(`${Vo}/x^2`, [1, 15], null, 'h ='), fx(`x^2+${4 * Vo}/x`, [1, 15], null, 'S(x) =')], sol: det(L`
              # Hauteur
              $x^2h=${Vo}$, donc $h=\dfrac{${Vo}}{x^2}$.
              # Surface : un fond et quatre côtés
              $S(x)=x^2+4x\times\dfrac{${Vo}}{x^2}=x^2+\dfrac{${4 * Vo}}x$.`) },
            { q: L`Calculer $S'(x)$, puis donner les dimensions et la surface minimale.`, ans: [fx(`(2x^3-${4 * Vo})/x^2`, [1, 15], null, "S'(x) ="), num('x (cm) =', String(x0)), num('h (cm) =', String(x0 / 2)), num('S min (cm²) =', String(3 * x0 * x0))], sol: det(L`
              # Dériver
              $S'(x)=2x-\dfrac{${4 * Vo}}{x^2}=\dfrac{2(x^3-${2 * Vo})}{x^2}$.
              # Signe
              $x^3>${2 * Vo}\iff x>${x0}$, car $${x0}^3=${2 * Vo}$ et la fonction cube est croissante.
              ${TV(L`0|${x0}|+\infty`, [[L`S'(x)`, 'B - 0 + .'], ['var', 'S', `B~d~${3 * x0 * x0}~u~`]])}
              # Conclure
              $h=\dfrac{${Vo}}{${x0 * x0}}=${x0 / 2}$ et $S(${x0})=${x0 * x0}+${(4 * Vo) / x0}=${3 * x0 * x0}$ cm².`) }] };
        }
        if (t === 'parabole') {
          const k = R.int(1, 5), c = 3 * k * k, rt = k === 1 ? L`\sqrt3` : L`${k}\sqrt3`;
          return { P: { t, c }, intro: L`Un rectangle a deux sommets sur l'axe des abscisses, en $(-x;0)$ et $(x;0)$, et les deux autres sur la parabole $y=${c}-x^2$, avec $0<x<${rt}$.`, qs: [
            { q: L`Exprimer l'aire $A(x)$ du rectangle et calculer $A'(x)$.`, ans: [fx(`2x*(${c}-x^2)`, [0.1, k * 1.7], null, 'A(x) ='), fx(`${2 * c}-6x^2`, null, null, "A'(x) =")], sol: det(L`
              # Largeur et hauteur
              Largeur : de $-x$ à $x$, donc $2x$. Hauteur : l'ordonnée du point de la parabole, $${c}-x^2$.
              $A(x)=2x(${c}-x^2)=${2 * c}x-2x^3$ et $A'(x)=${2 * c}-6x^2$.
              ! La largeur est $2x$, pas $x$.`) },
            { q: L`Valeur de $x$ qui rend l'aire maximale, et aire maximale.`, ans: [num('x =', String(k)), num('aire max =', String(4 * k ** 3))], sol: det(L`
              # Signe de $A'$
              $A'(x)=6(${k * k}-x^2)=6(${k}-x)(${k}+x)$, du signe de $${k}-x$ car $x>0$.
              ${TV(L`0|${k}|${rt}`, [[L`A'(x)`, '+ 0 -'], ['var', 'A', `0~u~${4 * k ** 3}~d~0`]])}
              $A(${k})=${2 * k}\times(${c}-${k * k})=${2 * k}\times${2 * k * k}=${4 * k ** 3}$.`) }] };
        }
        const k = R.int(1, 6), c = 6 * k;
        return { P: { t, c }, intro: L`Dans une feuille carrée de ${c} cm de côté, on découpe un carré de côté $x$ à chaque coin, puis on plie pour obtenir une boîte sans couvercle.`, qs: [
          { q: L`Exprimer le volume $V(x)$ de la boîte et factoriser $V'(x)$.`, ans: [fx(`x*(${c}-2x)^2`, [0.1, 3 * k - 0.1], null, 'V(x) ='), fx(`12(x-${k})(x-${3 * k})`, null, null, "V'(x) =")], sol: det(L`
            # Dimensions
            Fond carré de côté $${c}-2x$, hauteur $x$, avec $x\in]0;${3 * k}[$.
            $V(x)=x(${c}-2x)^2=4x^3-${4 * c}x^2+${c * c}x$.
            # Dériver et factoriser
            $V'(x)=12x^2-${8 * c}x+${c * c}=12(x^2-${4 * k}x+${3 * k * k})=12(x-${k})(x-${3 * k})$.`) },
          { q: L`Côté des carrés à découper et volume maximal.`, ans: [num('x (cm) =', String(k)), num('V max (cm³) =', String(16 * k ** 3))], sol: det(L`
            # Signe sur $]0;${3 * k}[$
            $x-${3 * k}<0$ sur cet intervalle : $V'(x)$ a le signe contraire de $x-${k}$, donc $+$ puis $-$.
            ${TV(`0|${k}|${3 * k}`, [[L`V'(x)`, '+ 0 -'], ['var', 'V', `0~u~${16 * k ** 3}~d~0`]])}
            $V(${k})=${k}\times${4 * k}^2=${16 * k ** 3}$ cm³.
            ~ Pour une feuille carrée, il faut toujours découper un sixième du côté : $\dfrac{${c}}6=${k}$ ✓`) }] };
      },
    },
  ];

  // =================================================================== moteur
  const KEY = 'derivation-gen-v1';
  let store = {};
  try { store = JSON.parse(global.localStorage.getItem(KEY)) || {}; } catch { store = {}; }
  const persist = () => { try { global.localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* stockage indisponible */ } };
  const newSeed = () => Math.floor(Math.random() * 4294967296);

  function build(p, seed) {
    let out = null, s = seed >>> 0;
    for (let tries = 0; !out && tries < 8; tries++, s = (s + 1) >>> 0) {
      try { out = p.gen(rng(s)); } catch (e) { out = null; if (tries === 7) throw e; }
    }
    p.seed = s - 1 >>> 0; p.intro = out.intro; p.qs = out.qs; p.P = out.P;
    // un « piège » égal à la bonne réponse n'en est pas un
    if (global.MathCheck) {
      p.qs.forEach((q) => (q.ans || []).forEach((a) => {
        if (!a.traps) return;
        a.traps = a.traps.filter((t) => { try { return global.MathCheck.check(a, t.v).status !== 'ok'; } catch { return false; } });
        if (!a.traps.length) delete a.traps;
      }));
    }
    return p;
  }
  function renew(p) { const s = newSeed(); store[p.id] = Object.assign(store[p.id] || {}, { s }); persist(); return build(p, s); }
  function win(p) { const st = (store[p.id] = store[p.id] || {}); if (st.ws === p.seed) return false; st.ws = p.seed; st.w = (st.w || 0) + 1; persist(); return true; }
  const wins = (p) => (store[p.id] && store[p.id].w) || 0;
  function register(lesson, cat, defs) {
    const probs = defs.map((d) => {
      const p = Object.assign({ ref: '🎲 nombres au hasard' }, d, { gen: d.make });
      delete p.make;
      let st = store[p.id];
      if (!st || st.s == null) st = store[p.id] = Object.assign(st || {}, { s: newSeed() });
      return build(p, st.s);
    });
    Lecons.add(lesson, [cat], probs);
  }

  const DESC = 'Exercices fabriqués au hasard : à chaque clic sur « 🎲 Nouveaux nombres », un nouvel exercice du même type. Idéal pour s\'entraîner sans fin.';
  register('ch2', { id: 's2-inf', name: 'Entraînement illimité', icon: '🎲', first: true, desc: DESC }, S2);
  register('ch3', { id: 'd-inf', name: 'Entraînement illimité', icon: '🎲', first: true, desc: DESC }, D3);
  register('ch4', { id: 'v-inf', name: 'Entraînement illimité', icon: '🎲', first: true, desc: DESC }, V4);
  persist();

  global.Gen = { rng, build, renew, win, wins, poly, polyJS, pval, dpoly };
})(window);
