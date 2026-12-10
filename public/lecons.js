// Leçons du site + outils communs pour écrire les banques d'exercices (problems.js = ch. 3, ch2.js, ch4.js, ds.js).
// Chaque banque appelle Lecons.add('id de la leçon', catégories, problèmes).
// Les identifiants de catégories et de problèmes doivent être uniques sur tout le site.
(function (global) {
  'use strict';
  global.LESSONS = [
    { id: 'ch2', name: 'Suites numériques', short: 'Ch. 2 Suites', icon: '🔢', color: 'violet',
      desc: 'Manuel p. 72 à 103 : modes de génération, suites arithmétiques et géométriques, sommes, sens de variation, algorithmes.' },
    { id: 'ch3', name: 'Dérivation', short: 'Ch. 3 Dérivation', icon: '📐', color: 'blue',
      desc: 'Manuel p. 108 à 136 : nombre dérivé, tangente, dérivées usuelles, opérations, problèmes de synthèse.' },
    { id: 'ch4', name: 'Variations et courbes', short: 'Ch. 4 Variations', icon: '📈', color: 'teal',
      desc: 'Manuel p. 150 à 164 : signe de la dérivée et variations, tableaux, extremums, inégalités, positions relatives, optimisation.' },
    { id: 'ds', name: 'Mes DS', short: 'Mes DS', icon: '📝', color: 'orange',
      desc: 'Tes vrais DS corrigés, un exercice du même type pour chaque exercice du DS, et un DS prédit pour le prochain chapitre (même format que ton prof).' },
  ];
  global.CATEGORIES = [];
  global.PROBLEMS = [];

  const L = String.raw;
  const h = {
    L,
    X: (dom) => ({ x: dom }),
    line: (v, label = 'y =') => ({ label, type: 'expr', v, kind: 'line' }),
    num: (label, v, tol) => ({ label, type: 'num', v, tol }),
    fx: (v, dom, traps, label = "f'(x) =", vars = ['x']) => ({ label, type: 'expr', v, vars, dom: dom ? { [vars[0]]: dom } : undefined, traps: traps || undefined }),
    set: (label, v, vars) => ({ label, type: 'set', v, vars }),
    lines: (label, v) => ({ label, type: 'set', v, vars: ['x'] }), // plusieurs droites « y = … ; y = … »
    pt: (label, v) => ({ label, type: 'point', v }),
    vf: (v) => ({ type: 'vf', v }),
    choice: (label, options, correct) => ({ label, type: 'choice', options, correct: [].concat(correct) }),
    // Tableau de signes ('sign', v = '+-+') ou de variations ('var', v = 'udu' : u = croissante ↗, d = décroissante ↘).
    // xs = valeurs de x en LaTeX séparées par |, ex. L`-\infty|-1|3|+\infty`. bars = indices des valeurs interdites (double barre).
    tab: (label, xs, mode, v, row, bars) => ({ label, type: 'tab', xs: xs.split('|'), mode, v: [...v], row, bars: bars || [] }),
    TR: {
      quot: (v) => ({ v, m: L`Tu as dérivé le numérateur et le dénominateur séparément : $\left(\frac uv\right)' \neq \frac{u'}{v'}$.` }),
      inv: (v) => ({ v, m: L`Signe : la formule est $\dfrac{u'v-uv'}{v^2}$ (c'est $u'v$ qui vient en premier).` }),
      prod: (v) => ({ v, m: L`$(uv)' \neq u'v'$ ! La bonne formule est $(uv)'=u'v+uv'$.` }),
    },
  };

  // ---------------------------------------------------------------- cours (cours-ch2.js, cours-ch3.js…)
  // Une section : { id: 'k3-…', title, icon, tag: 'Démarrer'|'Essentiel'|'Méthode'|'Aller plus loin'|'Résumé', time (min), blocks: [...] }
  // Les identifiants de sections commencent par « k » pour ne jamais se confondre avec ceux des exercices.
  global.COURSES = {};
  const c = {
    p: (html) => ({ t: 'p', html }),
    h: (title) => ({ t: 'h', title }),
    def: (title, html) => ({ t: 'def', title, html }),
    thm: (title, html) => ({ t: 'thm', title, html }),
    ex: (title, q, sol) => ({ t: 'ex', title, q, sol }),
    method: (title, steps) => ({ t: 'method', title, steps }),
    warn: (html) => ({ t: 'warn', html }),
    tip: (html) => ({ t: 'tip', html }),
    table: (head, rows) => ({ t: 'table', head, rows }),
    graph: (spec) => ({ t: 'graph', spec }),
    // mini-exercice vérifié (mêmes types de réponses que les exercices)
    quiz: (q, ans, sol, hints) => ({ t: 'quiz', q, ans, sol, hints }),
    go: (ids, label) => ({ t: 'go', ids, label }),
    plus: (title, html) => ({ t: 'plus', title, html }),
    recap: (items) => ({ t: 'recap', items }),
    code: (src) => ({ t: 'code', src }),
  };

  global.Lecons = {
    h,
    c,
    add(lesson, cats, probs) {
      // first : la catégorie passe en tête (ex. « Entraînement illimité »)
      cats.forEach((cat) => { cat.lesson = lesson; global.CATEGORIES[cat.first ? 'unshift' : 'push'](cat); });
      probs.forEach((p) => global.PROBLEMS.push(p));
    },
    cours(lesson, sections) {
      sections.forEach((s) => { s.lesson = lesson; });
      global.COURSES[lesson] = (global.COURSES[lesson] || []).concat(sections);
    },
  };
})(window);
