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
      desc: 'Manuel p. 150 à 167 : variations, tableaux, extremums, lecture graphique, inégalités, paramètres, optimisation, problèmes guidés et non guidés.' },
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
    // head : nom de la variable si ce n'est pas x.
    tab: (label, xs, mode, v, row, bars, head) => ({ label, type: 'tab', xs: xs.split('|'), mode, v: [...v], row, bars: bars || [], head }),
    TR: {
      quot: (v) => ({ v, m: L`Tu as dérivé le numérateur et le dénominateur séparément : $\left(\frac uv\right)' \neq \frac{u'}{v'}$.` }),
      inv: (v) => ({ v, m: L`Signe : la formule est $\dfrac{u'v-uv'}{v^2}$ (c'est $u'v$ qui vient en premier).` }),
      prod: (v) => ({ v, m: L`$(uv)' \neq u'v'$ ! La bonne formule est $(uv)'=u'v+uv'$.` }),
    },
  };

  // ---------------------------------------------------------------- corrections détaillées, tableaux et figures
  // D(L`…`) : une ligne = un bloc ; le premier caractère donne le type :
  //   # titre d'une étape numérotée      ? pourquoi (explication du cours)     ! piège à éviter
  //   ~ vérification rapide              > phrase modèle à écrire sur la copie  • élément de liste     (rien) texte
  h.D = (src) => {
    const out = []; let n = 0, step = false, list = false;
    const endList = () => { if (list) { out.push('</ul>'); list = false; } };
    const endStep = () => { endList(); if (step) { out.push('</div></div>'); step = false; } };
    const box = (cls, t, x) => out.push('<div class="' + cls + '"><b>' + t + '</b> ' + x + '</div>');
    String(src).split('\n').map((l) => l.trim()).filter(Boolean).forEach((l) => {
      const k = l[0], x = l.slice(1).trim();
      if (k !== '•') endList();
      if (k === '#') { endStep(); n++; out.push('<div class="st"><span class="sn">' + n + '</span><div class="sb"><b class="sh">' + x + '</b>'); step = true; }
      else if (k === '?') box('why', '🤔 Pourquoi ?', x);
      else if (k === '!') box('trap', '⚠️ Piège :', x);
      else if (k === '~') box('verif', '🔎 Vérifie :', x);
      else if (k === '>') { endStep(); box('copy', '✍️ Sur ta copie :', x); }
      else if (k === '•') { if (!list) { out.push('<ul>'); list = true; } out.push('<li>' + x + '</li>'); }
      else if (k === '<') out.push(l);
      else out.push('<p>' + l + '</p>');
    });
    endStep();
    return '<div class="dsol">' + out.join('') + '</div>';
  };

  // Tableau complet (signes + variations) pour les corrections.
  // TV(L`-\infty|-1|2|+\infty`, [[L`x+1`, '- 0 + | +'], …, [L`f'(x)`, '+ 0 - 0 +'], ['var', 'f', L`~u~8~d~-1~u~`]])
  //  signes : un symbole par colonne (intervalle, valeur, intervalle…), « 0 » s'annule, « | » ne s'annule pas, « B » double barre ;
  //           on peut ajouter les deux bornes (« . » = rien). variations : valeur~flèche~valeur… (u = monte, d = descend, B = double barre).
  // Chaque tableau est noté dans Lecons.TVLOG : tests/mathverif.js vérifie leur cohérence.
  const TVLOG = [];
  h.TV = (xs, rows) => {
    const X = xs.split('|'), n = X.length, N = 2 * n - 1;
    TVLOG.push({ xs: X, rows });
    // la variable de l'en-tête est celle de la dérivée : V'(h) → h
    const vr = rows.map((r) => /'\((\w)\)/.exec(r[0])).find(Boolean);
    let t = '<div class="tvw"><table class="tv"><tr><th>$' + (vr ? vr[1] : 'x') + '$</th>' + X.map((x, i) => '<td class="tx">$' + x + '$</td>' + (i < n - 1 ? '<td></td>' : '')).join('') + '</tr>';
    rows.forEach((r) => {
      if (r[0] === 'var') {
        const c = r[2].split('~');
        t += '<tr class="tvar"><th>$' + r[1] + '$</th>' + c.map((v, j) => {
          if (j % 2) return '<td class="ar">' + (v === 'u' ? '↗' : '↘') + '</td>';
          if (v === 'B') return '<td class="tb">‖</td>';
          const hi = c[j - 1] === 'u' || (j === 0 && c[1] === 'd'), lo = c[j - 1] === 'd' || (j === 0 && c[1] === 'u');
          const mid = j > 0 && j < N - 1 && c[j - 1] === c[j + 1];
          return '<td class="tval ' + (mid ? 'mid' : hi ? 'hi' : lo ? 'lo' : 'mid') + '">' + (v ? '$' + v + '$' : '') + '</td>';
        }).join('') + '</tr>';
        return;
      }
      let c = r[1].trim().split(/\s+/);
      if (c.length === N - 2) c = ['.', ...c, '.'];
      t += '<tr><th>$' + r[0] + '$</th>' + c.map((v, j) => (j % 2 ? '<td class="sg">' + (v === '-' ? '−' : v) + '</td>'
        : v === 'B' ? '<td class="tb">‖</td>' : '<td class="tz' + (v === '.' ? '' : ' ln') + '">' + (v === '0' ? '<i>0</i>' : '') + '</td>')).join('') + '</tr>';
    });
    return t + '</table></div>';
  };

  // Courbe fixe (SVG) pour les lectures graphiques. Expressions en syntaxe MathCheck.
  // FIG({ v: [xmin, xmax, ymin, ymax], f: [{ e: 'x^2', c: couleur, d: [a, b] }], l: [[x1, y1, x2, y2, couleur, pointillés]],
  //       p: [[x, y, 'A', dx, dy]], t: [[x, y, 'texte', couleur]], gx, gy : pas du quadrillage, nx, ny : pas des graduations écrites, w, h, cap })
  h.FIG = (o) => {
    const [x0, x1, y0, y1] = o.v, w = o.w || 340, hh = o.h || Math.round(Math.min(340, (w * (y1 - y0)) / (x1 - x0)));
    const X = (x) => +(((x - x0) / (x1 - x0)) * w).toFixed(2), Y = (y) => +(((y1 - y) / (y1 - y0)) * hh).toFixed(2);
    const gx = o.gx || 1, gy = o.gy || 1, nx = o.nx || gx, ny = o.ny || gy, fr = (v) => String(+v.toFixed(4)).replace('.', ',').replace('-', '−');
    let s = '<rect width="' + w + '" height="' + hh + '" fill="#fff"/>';
    const multi = (a, b, st, fn) => { for (let k = Math.ceil(a / st - 1e-9); k * st <= b + 1e-9; k++) fn(+(k * st).toFixed(6)); };
    multi(x0, x1, gx, (x) => { s += '<path d="M' + X(x) + ' 0V' + hh + '" stroke="#e4e7ec"/>'; });
    multi(y0, y1, gy, (y) => { s += '<path d="M0 ' + Y(y) + 'H' + w + '" stroke="#e4e7ec"/>'; });
    if (y0 <= 0 && y1 >= 0) s += '<path d="M0 ' + Y(0) + 'H' + w + 'm-7 -4l7 4l-7 4" stroke="#475467" stroke-width="1.4" fill="none"/>';
    if (x0 <= 0 && x1 >= 0) s += '<path d="M' + X(0) + ' ' + hh + 'V0m-4 7l4 -7l4 7" stroke="#475467" stroke-width="1.4" fill="none"/>';
    const ax = y0 <= 0 && y1 >= 0 ? Y(0) : hh, ay = x0 <= 0 && x1 >= 0 ? X(0) : 0;
    multi(x0 + gx * 0.4, x1 - gx * 0.4, nx, (x) => { if (x) s += '<text x="' + X(x) + '" y="' + Math.min(hh - 3, ax + 13) + '" text-anchor="middle" class="ft">' + fr(x) + '</text>'; });
    multi(y0 + gy * 0.4, y1 - gy * 0.4, ny, (y) => { if (y) s += '<text x="' + (ay + (ay < 24 ? 5 : -5)) + '" y="' + (Y(y) + 4) + '" text-anchor="' + (ay < 24 ? 'start' : 'end') + '" class="ft">' + fr(y) + '</text>'; });
    (o.l || []).forEach((l) => { s += '<path d="M' + X(l[0]) + ' ' + Y(l[1]) + 'L' + X(l[2]) + ' ' + Y(l[3]) + '" stroke="' + (l[4] || '#ea580c') + '" stroke-width="1.8"' + (l[5] ? ' stroke-dasharray="5 4"' : '') + ' fill="none"/>'; });
    (o.f || []).forEach((g) => {
      const tr = global.MathCheck.parse(g.e, ['x']), d = g.d || [x0, x1], M = 240; let pth = '', pen = false;
      for (let i = 0; i <= M; i++) {
        const x = d[0] + ((d[1] - d[0]) * i) / M, y = global.MathCheck.ev(tr, { x });
        if (!isFinite(y) || y > y1 + (y1 - y0) || y < y0 - (y1 - y0)) { pen = false; continue; }
        pth += (pen ? 'L' : 'M') + X(x) + ' ' + Y(y); pen = true;
      }
      s += '<path d="' + pth + '" stroke="' + (g.c || '#2563eb') + '" stroke-width="2.2" fill="none" stroke-linejoin="round"/>';
    });
    (o.p || []).forEach((q) => { s += '<circle cx="' + X(q[0]) + '" cy="' + Y(q[1]) + '" r="3.6" fill="#101828"/>' + (q[2] ? '<text x="' + (X(q[0]) + (q[3] == null ? 8 : q[3])) + '" y="' + (Y(q[1]) + (q[4] == null ? -8 : q[4])) + '" class="fp">' + q[2] + '</text>' : ''); });
    (o.t || []).forEach((q) => { s += '<text x="' + X(q[0]) + '" y="' + Y(q[1]) + '" class="fp" fill="' + (q[3] || '#101828') + '">' + q[2] + '</text>'; });
    return '<figure class="fig"><svg viewBox="0 0 ' + w + ' ' + hh + '" width="' + w + '" role="img" aria-label="' + (o.alt || 'Graphique') + '">' + s + '</svg>' + (o.cap ? '<figcaption>' + o.cap + '</figcaption>' : '') + '</figure>';
  };
  // Figure de géométrie dessinée à la main (contenu SVG)
  h.GEO = (w, hh, inner, cap) => '<figure class="fig geo"><svg viewBox="0 0 ' + w + ' ' + hh + '" width="' + w + '" role="img" aria-label="Figure">' + inner.replace(/\s*\n\s*/g, '') + '</svg>' + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>';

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
    TVLOG,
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

  // ---------------------------------------------------------- recherche par numéro du manuel, page ou mot
  // « type manuel ex. 74 à 76, 81 » → ex [[74, 76], [81, 81]] ; « n° 137 p. 163 » → ex [[137, 137]], pages [[163, 163]]
  const spans = (t) => [...t.matchAll(/(\d+)(?:\s*(?:à|-)\s*(\d+))?/g)].map((m) => [+m[1], +(m[2] || m[1])]);
  function refNums(ref) {
    let s = String(ref || '').replace(/TP\s*\d+/g, ''); const pages = [];
    s = s.replace(/p\.\s*(\d+(?:\s*(?:à|-)\s*\d+)?)/g, (_, r) => { pages.push(...spans(r)); return ''; });
    const m = /DS|formative/.test(s) ? null : /(?:ex\.|n°)\s*(.*)/.exec(s);
    return { ex: m ? spans(m[1]) : [], pages };
  }
  const flat = (t) => String(t).toLowerCase().replace(/œ/g, 'oe').replace(/’/g, "'").normalize('NFD').replace(/[̀-ͯ]/g, '');
  // Résultat : { num, page, near, list } ; near = aucun numéro exact, on propose les numéros les plus proches.
  global.Lecons.search = (query, only) => {
    let s = flat(query).trim(), les = only || null;
    s = s.replace(/\bch(?:ap(?:itre)?)?\.?\s*(\d)\b/, (_, d) => { les = 'ch' + d; return ''; }).trim();
    const catOf = (p) => global.CATEGORIES.find((c) => c.id === p.cat);
    const all = global.PROBLEMS.filter((p) => !les || catOf(p).lesson === les);
    const m = /^(p(?:age|\.)?|n[°o]?\.?|ex(?:ercice|o)?s?\.?|numero)?\s*(?:n°\s*)?(\d+)(?:\s*p(?:age|\.)?\s*\d+)?$/.exec(s);
    if (m) {
      const num = +m[2], page = /^p/.test(m[1] || ''), gap = (r) => (num < r[0] ? r[0] - num : num > r[1] ? num - r[1] : 0);
      const rows = all.map((p) => {
        const a = refNums(p.ref)[page ? 'pages' : 'ex'].map((r) => [gap(r), r[1] - r[0]]).sort((x, y) => x[0] - y[0] || x[1] - y[1])[0];
        return a && { p, d: a[0], w: a[1] };
      }).filter(Boolean).sort((x, y) => x.d - y.d || x.w - y.w);
      const exact = rows.filter((r) => !r.d);
      return { num, page, near: !exact.length, list: (exact.length ? exact : rows.filter((r) => r.d <= 5).slice(0, 5)).map((r) => r.p) };
    }
    const w = s.split(/\s+/).filter(Boolean);
    if (!w.length) return { list: les && !only ? all : [] };
    const score = (p) => {
      const t = flat(p.title), c = flat(catOf(p).name + ' ' + (p.ref || '')), b = flat(p.intro + ' ' + p.qs.map((q) => q.q).join(' '));
      let n = 0;
      for (const x of w) { if (t.includes(x)) n += 4; else if (c.includes(x)) n += 2; else if (b.includes(x)) n += 1; else return 0; }
      return n;
    };
    return { list: all.map((p) => ({ p, n: score(p) })).filter((r) => r.n).sort((a, b) => b.n - a.n).map((r) => r.p) };
  };
})(window);
