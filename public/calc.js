// Calculatrice scientifique de l'appli (PC + téléphone) : calcul, tableau de valeurs, graphique.
// Moteur : CalcCore (sans page web, testé par tests/calctest.js). Interface : Calc.toggle(), Calc.setRule(problème, modeDS).
// Dans un exercice « calculatrice interdite », elle prévient d'abord ; pendant un DS blanc, elle reste bloquée.
(function (global) {
  'use strict';

  // ================================================================ moteur de calcul
  const FN = ['arcsin', 'arccos', 'arctan', 'asin', 'acos', 'atan', 'sin', 'cos', 'tan', 'sqrt', 'cbrt', 'abs', 'exp', 'log', 'ln'];
  const ALIAS = { arcsin: 'asin', arccos: 'acos', arctan: 'atan' };
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
  const err = (m) => { throw new Error(m); };

  function tokenize(src) {
    let s = String(src || '').replace(/[−–—]/g, '-').replace(/[×·⋅]/g, '*').replace(/[÷:]/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/∛/g, 'cbrt').replace(/\*\*/g, '^');
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (m) => '^(' + [...m].map((c) => SUP[c]).join('') + ')').replace(/(\d)\s+(?=\d)/g, '$1').replace(/,/g, '.');
    const out = [];
    for (let i = 0; i < s.length;) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) {
        const m = /^[0-9]*\.?[0-9]*/.exec(s.slice(i))[0];
        if (m === '.' || /^\.?$/.test(m) || s[i + m.length] === '.') err('Nombre mal écrit');
        out.push({ t: 'num', v: Number(m) }); i += m.length; continue;
      }
      if (/[a-zA-Z]/.test(c)) {
        const rest = s.slice(i), low = rest.toLowerCase(), f = FN.find((n) => low.startsWith(n));
        if (f) { out.push({ t: 'fn', v: ALIAS[f] || f }); i += f.length; continue; }
        if (low.startsWith('ans')) { out.push({ t: 'var', v: 'Ans' }); i += 3; continue; }
        if (low.startsWith('pi')) { out.push({ t: 'num', v: Math.PI, name: 'pi' }); i += 2; continue; }
        if (c === 'x' || c === 'X') { out.push({ t: 'var', v: 'x' }); i++; continue; }
        if (c === 'e') { out.push({ t: 'num', v: Math.E, name: 'e' }); i++; continue; }
        err(`Je ne connais pas « ${c} »`);
      }
      if ('+-*/^()!%|'.includes(c)) { out.push({ t: c }); i++; continue; }
      err(`Symbole non reconnu : « ${c} »`);
    }
    return out;
  }

  // Grammaire : somme → produit (× ÷ et multiplication sous-entendue) → signe → puissance → ! % → nombre, fonction, parenthèses
  function parse(src) {
    const k = tokenize(src); let i = 0, bars = 0;
    if (!k.length) err('Écris un calcul');
    const is = (t) => k[i] && k[i].t === t;
    const starts = () => k[i] && (['num', 'var', 'fn', '('].includes(k[i].t) || (k[i].t === '|' && !bars));
    function sum() { let a = prod(); while (is('+') || is('-')) { const o = k[i++].t; a = [o, a, prod()]; } return a; }
    function prod() {
      let a = sign();
      for (;;) {
        if (is('*') || is('/')) { const o = k[i++].t; a = [o, a, sign()]; } else if (starts()) a = ['*', a, pow(), 'sous-entendu']; else return a;
      }
    }
    function sign() { if (is('-')) { i++; return ['neg', sign()]; } if (is('+')) { i++; return sign(); } return pow(); }
    function pow() { const a = post(); if (is('^')) { i++; return ['^', a, sign()]; } return a; }
    function post() { let a = prim(); while (is('!') || is('%')) a = [k[i++].t, a]; return a; }
    function prim() {
      const t = k[i++];
      if (!t) err('Calcul incomplet');
      if (t.t === 'num') return t.name ? ['cst', t.v, t.name] : ['num', t.v];
      if (t.t === 'var') return ['var', t.v];
      if (t.t === 'fn') { if (is('(')) { i++; const a = sum(); close(); return ['fn', t.v, a]; } return ['fn', t.v, is('-') ? sign() : pow()]; }
      if (t.t === '(') { const a = sum(); close(); return ['par', a]; }
      if (t.t === '|') { bars++; const a = sum(); bars--; if (!is('|')) err('Il manque une barre « | »'); i++; return ['fn', 'abs', a]; }
      return err('Calcul incomplet');
    }
    function close() { if (is(')')) i++; else if (i < k.length) err('Parenthèse mal placée'); } // parenthèse finale oubliée : acceptée
    const a = sum();
    if (i < k.length) err(k[i].t === ')' ? 'Parenthèse « ) » en trop' : 'Je ne comprends pas la fin du calcul');
    return a;
  }

  const tidy = (v) => (Math.abs(v) < 1e-14 ? 0 : v);
  // env : { x, Ans, deg }
  function ev(n, env) {
    switch (n[0]) {
      case 'num': case 'cst': return n[1];
      case 'var': { const v = env[n[1]]; if (v === undefined) err(n[1] === 'x' ? '« x » sert dans Tableau et Graphique' : 'Pas encore de résultat précédent (Ans)'); return v; }
      case 'par': return ev(n[1], env);
      case 'neg': return -ev(n[1], env);
      case '+': return clean(ev(n[1], env), ev(n[2], env), 1);
      case '-': return clean(ev(n[1], env), ev(n[2], env), -1);
      case '*': return ev(n[1], env) * ev(n[2], env);
      case '/': { const b = ev(n[2], env); if (b === 0) err('Division par 0 : impossible'); return ev(n[1], env) / b; }
      case '^': {
        const a = ev(n[1], env), b = ev(n[2], env);
        if (a === 0 && b < 0) err('Division par 0 : impossible');
        if (a < 0 && !Number.isInteger(b)) {
          for (const q of [3, 5, 7, 9]) { const p = b * q; if (Math.abs(p - Math.round(p)) < 1e-12) { const r = Math.pow(-a, b); return Math.round(p) % 2 ? -r : r; } }
          err('Puissance non entière d\'un nombre négatif');
        }
        return Math.pow(a, b);
      }
      case '%': return ev(n[1], env) / 100;
      case '!': { const a = ev(n[1], env); if (a < 0 || !Number.isInteger(a)) err('Factorielle : entier positif seulement'); if (a > 170) err('Nombre trop grand'); let r = 1; for (let j = 2; j <= a; j++) r *= j; return r; }
      case 'fn': {
        const a = ev(n[2], env), k = env.deg ? Math.PI / 180 : 1;
        switch (n[1]) {
          case 'sin': return tidy(Math.sin(a * k));
          case 'cos': return tidy(Math.cos(a * k));
          case 'tan': if (Math.abs(Math.cos(a * k)) < 1e-14) err('tan n\'est pas définie ici'); return tidy(Math.tan(a * k));
          case 'asin': case 'acos': if (a < -1 || a > 1) err(`${n[1] === 'asin' ? 'arcsin' : 'arccos'} : nombre entre −1 et 1`); return Math[n[1]](a) / k;
          case 'atan': return Math.atan(a) / k;
          case 'sqrt': if (a < 0) err('Racine d\'un nombre négatif : impossible'); return Math.sqrt(a);
          case 'cbrt': return Math.cbrt(a);
          case 'abs': return Math.abs(a);
          case 'exp': return Math.exp(a);
          case 'ln': if (a <= 0) err('ln : nombre strictement positif'); return Math.log(a);
          case 'log': if (a <= 0) err('log : nombre strictement positif'); return Math.log10(a);
        }
      }
    }
    return err('Calcul impossible');
  }
  // addition : efface les restes d'arrondi (0,1 + 0,2 − 0,3 donne bien 0)
  function clean(a, b, sg) { const r = a + sg * b; return Math.abs(r) < 1e-15 * 8 * (Math.abs(a) + Math.abs(b)) ? 0 : r; }

  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  function frac(v, maxDen = 9999, eps = 1e-12) { // fraction irréductible p/q (fractions continues) ou null
    const s = v < 0 ? -1 : 1; v = Math.abs(v);
    let h0 = 0, h1 = 1, k0 = 1, k1 = 0, x = v;
    for (let it = 0; it < 40; it++) {
      const a = Math.floor(x), h2 = a * h1 + h0, k2 = a * k1 + k0;
      if (k2 > maxDen || h2 > 1e9) return null;
      if (Math.abs(v - h2 / k2) <= eps * Math.max(1, v)) return { p: s * h2, q: k2 };
      [h0, h1, k0, k1] = [h1, h2, k1, k2];
      const f = x - a; if (f < 1e-13) return null; x = 1 / f;
    }
    return null;
  }
  function sqf(n) { let s = 1, r = n; for (let d = 2; d * d <= r; d++) while (r % (d * d) === 0) { r /= d * d; s *= d; } return { s, r }; } // n = s²·r
  // écriture exacte si on la reconnaît : fraction, a√b/c ou fraction de π. { tex, txt (syntaxe des réponses) } ou null
  function exact(v) {
    if (!isFinite(v) || Math.abs(v) > 1e7 || Math.abs(v) < 1e-6 || Number.isInteger(v)) return null;
    const sg = v < 0 ? '-' : '';
    const f = frac(v, 1000, 3e-13); // dénominateur ≤ 1000 : au-delà, une « fraction » serait souvent une coïncidence
    if (f) return f.q === 1 ? null : { tex: `${sg}\\dfrac{${Math.abs(f.p)}}{${f.q}}`, txt: `${f.p}/${f.q}`, kind: 'frac' };
    const g = frac(v * v, 2500, 4e-13);
    if (g && g.p * g.q < 1e7) {
      const { s, r } = sqf(g.p * g.q), d = gcd(s, g.q), a = s / d, c = g.q / d;
      if (r > 1 && c <= 60 && r < 5000) return { tex: `${sg}${c > 1 ? '\\dfrac{' : ''}${a > 1 ? a : ''}\\sqrt{${r}}${c > 1 ? `}{${c}}` : ''}`, txt: `${sg}${a > 1 ? a + '*' : ''}sqrt(${r})${c > 1 ? '/' + c : ''}`, kind: 'rac' };
    }
    const h = frac(v / Math.PI, 60);
    if (h && Math.abs(h.p) < 500) { const a = Math.abs(h.p); return { tex: `${sg}${h.q > 1 ? '\\dfrac{' : ''}${a > 1 ? a : ''}\\pi${h.q > 1 ? `}{${h.q}}` : ''}`, txt: `${sg}${a > 1 ? a + '*' : ''}pi${h.q > 1 ? '/' + h.q : ''}`, kind: 'pi' }; }
    return null;
  }
  // écriture décimale à la française, 10 chiffres significatifs comme sur une vraie calculatrice
  function fmt(v, dig = 10) {
    if (!isFinite(v)) return 'trop grand';
    if (v === 0) return '0';
    const a = Math.abs(v);
    if (a >= 1e10 || a < 1e-5) { const [m, e] = v.toExponential(dig - 1).split('e'); return `${String(Number(m)).replace('.', ',').replace('-', '−')} × 10^${Number(e)}`.replace('^-', '^−'); }
    return String(Number(v.toPrecision(dig))).replace('.', ',').replace('-', '−');
  }
  // LaTeX du calcul lu (pour voir tout de suite une parenthèse oubliée)
  const P = { '+': 1, '-': 1, neg: 1.5, '*': 2, '/': 9, '^': 3 };
  const strip = (n) => (n[0] === 'par' ? strip(n[1]) : n);
  const wrap = (n, p) => { const m = strip(n); return (P[m[0]] || 9) < p ? `\\left(${tex(m)}\\right)` : tex(m); };
  const NAMES = { asin: '\\arcsin', acos: '\\arccos', atan: '\\arctan', sin: '\\sin', cos: '\\cos', tan: '\\tan', ln: '\\ln', log: '\\log' };
  function tex(n) {
    switch (n[0]) {
      case 'num': return String(n[1]).includes('e') ? fmt(n[1]).replace('×', '\\times').replace(/\^(.+)/, '^{$1}').replace('−', '-').replace(',', '{,}') : String(n[1]).replace('.', '{,}');
      case 'cst': return n[2] === 'pi' ? '\\pi' : '\\mathrm{e}';
      case 'var': return n[1] === 'x' ? 'x' : '\\text{Ans}';
      case 'par': return tex(n[1]);
      case 'neg': return '-' + wrap(n[1], 2);
      case '+': return `${tex(n[1])}+${wrap(n[2], 1.6)}`;
      case '-': return `${tex(n[1])}-${wrap(n[2], 1.6)}`;
      case '*': { const a = wrap(n[1], 2), b = wrap(n[2], 2); return n[3] && !/^[\d-]/.test(b) ? a + b : `${a}\\times ${b}`; }
      case '/': return `\\dfrac{${tex(strip(n[1]))}}{${tex(strip(n[2]))}}`;
      case '^': { const b = strip(n[1]); return `${['num', 'var', 'cst'].includes(b[0]) ? tex(b) : `\\left(${tex(b)}\\right)`}^{${tex(strip(n[2]))}}`; }
      case '%': return wrap(n[1], 9) + '\\,\\%';
      case '!': return (['num', 'var'].includes(strip(n[1])[0]) ? tex(n[1]) : `\\left(${tex(strip(n[1]))}\\right)`) + '!';
      case 'fn': {
        const a = tex(strip(n[2]));
        if (n[1] === 'sqrt') return `\\sqrt{${a}}`; if (n[1] === 'cbrt') return `\\sqrt[3]{${a}}`;
        if (n[1] === 'abs') return `\\left|${a}\\right|`; if (n[1] === 'exp') return `\\mathrm{e}^{${a}}`;
        return `${NAMES[n[1]]}\\left(${a}\\right)`;
      }
    }
    return '?';
  }
  const calc = (src, env = {}) => ev(parse(src), env);
  const compile = (src, env = {}) => { const t = parse(src); return (x) => { try { const y = ev(t, Object.assign({}, env, { x })); return isFinite(y) ? y : NaN; } catch { return NaN; } }; };
  global.CalcCore = { parse, ev, calc, compile, exact, frac, fmt, tex };

  if (!global.document) return; // tests : moteur seul

  // ================================================================ interface
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const KEY = 'derivation-calc-v1';
  let st = { deg: false, hist: [], fx: 'x^3-3x', from: '-3', step: '0.5', x0: '-4', x1: '4', y0: '', y1: '' };
  try { st = Object.assign(st, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* */ } };
  let Ans, box = null, tab = 'calc', second = false, dec = false, last = null, active = null, target = null;
  let rule = { allowed: true, ds: false, id: null }, unlocked = null;
  const K = (t, o) => { try { global.katex.render(t, o, { throwOnError: false }); } catch { o.textContent = t; } };

  // [texte, insertion] · [texte, insertion, texte 2nde, insertion 2nde] · insertion « @… » = action
  const KEYS = [
    ['2nde', '@2nd', '2nde', '@2nd', 'f'], ['x', 'x', '|x|', 'abs(', 'f'], ['π', 'π', 'e', 'e', 'f'], ['(', '(', '(', '(', 'f'], [')', ')', ')', ')', 'f'], ['⌫', '@del', '⌫', '@del', 'd'],
    ['sin', 'sin(', 'sin⁻¹', 'arcsin(', 'f'], ['cos', 'cos(', 'cos⁻¹', 'arccos(', 'f'], ['tan', 'tan(', 'tan⁻¹', 'arctan(', 'f'], ['√', '√(', '∛', '∛(', 'f'], ['x²', '²', 'x⁻¹', '^(-1)', 'f'], ['xⁿ', '^', 'n!', '!', 'f'],
    ['ln', 'ln(', 'eˣ', 'exp(', 'f'], ['7', '7', '7', '7', 'n'], ['8', '8', '8', '8', 'n'], ['9', '9', '9', '9', 'n'], ['÷', '÷', '÷', '÷', 'o'], ['AC', '@ac', 'AC', '@ac', 'd'],
    ['log', 'log(', '10ˣ', '10^(', 'f'], ['4', '4', '4', '4', 'n'], ['5', '5', '5', '5', 'n'], ['6', '6', '6', '6', 'n'], ['×', '×', '×', '×', 'o'], ['%', '%', '%', '%', 'o'],
    ['◀', '@left', '◀', '@left', 'f'], ['1', '1', '1', '1', 'n'], ['2', '2', '2', '2', 'n'], ['3', '3', '3', '3', 'n'], ['−', '−', '−', '−', 'o'], ['×10ⁿ', '×10^', '×10ⁿ', '×10^', 'o'],
    ['▶', '@right', '▶', '@right', 'f'], ['0', '0', '0', '0', 'n'], [',', ',', ',', ',', 'n'], ['Ans', 'Ans', 'Ans', 'Ans', 'n'], ['+', '+', '+', '+', 'o'], ['=', '@eq', '=', '@eq', 'e'],
  ];

  function build() {
    box = document.createElement('div');
    box.id = 'kalc'; box.className = 'hidden'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Calculatrice scientifique');
    const inp = (id, ph, cls = '') => `<input id="${id}" class="kin ${cls}" inputmode="none" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${ph}">`;
    box.innerHTML = `
      <div class="ktop"><div class="ktabs"><button data-t="calc">Calcul</button><button data-t="table">Tableau</button><button data-t="graph">Graphique</button></div>
        <button class="kang" title="Unité d'angle : radians ou degrés"></button><button class="kx" title="Fermer">✕</button></div>
      <div class="klock hidden"></div>
      <div class="kbody">
        <div class="kpane" data-p="calc">
          <div class="khist"></div>
          ${inp('kexpr', 'Ton calcul')}
          <div class="kout"><span class="kread"></span><span class="kres"></span></div>
          <div class="kacts"><button class="kfd hidden" title="Passer de la valeur exacte à la valeur décimale">exact ⇄ décimal</button><button class="kput hidden">↧ Mettre dans ma réponse</button></div>
        </div>
        <div class="kpane hidden" data-p="table">
          <div class="kfx"><label>f(x) =</label>${inp('kfx', 'x^2-3x')}</div>
          <div class="krow"><label>début</label>${inp('kfrom', '-3', 's')}<label>pas</label>${inp('kstep', '0,5', 's')}<button class="kgo">Calculer</button></div>
          <div class="ktable"></div>
        </div>
        <div class="kpane hidden" data-p="graph">
          <div class="kfx"><label>f(x) =</label>${inp('kgx', 'x^2-3x')}</div>
          <div class="krow"><label>x de</label>${inp('kx0', '-4', 's')}<label>à</label>${inp('kx1', '4', 's')}<button class="kgo">Tracer</button></div>
          <div class="kgraph"></div><div class="ktrace">Glisse le doigt sur la courbe pour lire ses points.</div>
        </div>
        <div class="kkeys">${KEYS.map((k, i) => `<button class="kk k${k[4]}" data-i="${i}">${k[0]}</button>`).join('')}</div>
      </div>`;
    document.body.appendChild(box);

    $$('.ktabs button', box).forEach((b) => (b.onclick = () => show(b.dataset.t)));
    $('.kx', box).onclick = () => toggle(false);
    $('.kang', box).onclick = () => { st.deg = !st.deg; save(); paintAng(); preview(); if (tab !== 'calc') run(); };
    const ids = { kfx: 'fx', kgx: 'fx', kfrom: 'from', kstep: 'step', kx0: 'x0', kx1: 'x1' };
    Object.entries(ids).forEach(([id, k]) => { const e = $('#' + id, box); e.value = String(st[k]).replace('.', ','); e.addEventListener('input', () => { st[k] = e.value; if (k === 'fx') $$('#kfx,#kgx', box).forEach((o) => { if (o !== e) o.value = e.value; }); save(); }); });
    $$('.kin', box).forEach((e) => {
      e.addEventListener('focus', () => { active = e; });
      e.addEventListener('keydown', (ev2) => { if (ev2.key === 'Enter') { ev2.preventDefault(); equal(); } else if (ev2.key === 'Escape') toggle(false); ev2.stopPropagation(); });
    });
    $('#kexpr', box).addEventListener('input', preview);
    const keys = $('.kkeys', box);
    keys.addEventListener('pointerdown', (e) => { e.preventDefault(); const b = e.target.closest('.kk'); if (b) press(KEYS[Number(b.dataset.i)], b); });
    keys.addEventListener('click', (e) => { if (e.detail === 0) { const b = e.target.closest('.kk'); if (b) press(KEYS[Number(b.dataset.i)], b); } }); // clavier (Entrée / Espace)
    $$('.kgo', box).forEach((b) => (b.onclick = run));
    $('.kfd', box).onclick = () => { dec = !dec; paintRes(); };
    $('.kput', box).onclick = put;
    $('.khist', box).onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const h = st.hist[Number(b.dataset.h)]; if (h) setExpr(b.classList.contains('hr') ? $('#kexpr', box).value + h[1] : h[0]); };
    drag();
    paintAng(); paintHist();
    active = $('#kexpr', box);
  }
  const paintAng = () => { $('.kang', box).textContent = st.deg ? 'DEG' : 'RAD'; };
  function paintHist() { $('.khist', box).innerHTML = st.hist.slice(-12).map((h, i, a) => { const j = st.hist.length - a.length + i; return `<div><button data-h="${j}">${esc(h[0])}</button><button class="hr" data-h="${j}">= ${esc(h[1])}</button></div>`; }).join(''); const e = $('.khist', box); e.scrollTop = e.scrollHeight; }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function setExpr(v) { const e = $('#kexpr', box); e.value = v; e.focus({ preventScroll: true }); e.setSelectionRange(v.length, v.length); preview(); }
  function press(k, b) {
    if (navigator.vibrate) navigator.vibrate(6);
    b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 90);
    const ins = k[second ? 3 : 1], e = active && box.contains(active) && active.offsetParent ? active : $(tab === 'calc' ? '#kexpr' : tab === 'table' ? '#kfx' : '#kgx', box);
    active = e;
    let a = e.selectionStart == null ? e.value.length : e.selectionStart, z = e.selectionEnd == null ? a : e.selectionEnd;
    const at = (p) => { e.focus({ preventScroll: true }); e.setSelectionRange(p, p); };
    if (ins === '@2nd') { second = !second; return paintKeys(); }
    if (ins === '@eq') return equal();
    if (ins === '@left') return at(Math.max(0, a - 1));
    if (ins === '@right') return at(Math.min(e.value.length, z + 1));
    if (ins === '@ac') { e.value = ''; last = null; e.dispatchEvent(new Event('input')); paintRes(); return at(0); }
    if (ins === '@del') {
      if (a === z) { const m = /(?:arc(?:sin|cos|tan)|sin|cos|tan|ln|log|exp|abs|√|∛)\($|Ans$|×10\^$/.exec(e.value.slice(0, a)); a = Math.max(0, a - (m ? m[0].length : 1)); }
      e.value = e.value.slice(0, a) + e.value.slice(z); e.dispatchEvent(new Event('input')); return at(a);
    }
    // après « = », une opération repart du résultat, un chiffre commence un nouveau calcul
    if (e.id === 'kexpr' && last && e.value === last.src) { if (/^[+−×÷²^%!]/.test(ins)) { e.value = 'Ans'; a = z = 3; } else { e.value = ''; a = z = 0; } last = null; }
    e.value = e.value.slice(0, a) + ins + e.value.slice(z); e.dispatchEvent(new Event('input')); at(a + ins.length);
    if (second) { second = false; paintKeys(); }
  }
  function paintKeys() { $$('.kk', box).forEach((b, i) => { b.textContent = KEYS[i][second ? 2 : 0]; b.classList.toggle('on', second && i === 0); }); }

  function preview() {
    const src = $('#kexpr', box).value, rd = $('.kread', box);
    if (last && src !== last.src) last = null;
    if (!src.trim()) { rd.textContent = ''; paintRes(); return; }
    try { const t = parse(src); K(tex(t), rd); rd.classList.remove('kerr'); } catch { rd.textContent = '…'; }
    paintRes();
  }
  function equal() {
    if (tab !== 'calc') return run();
    const e = $('#kexpr', box), src = e.value; if (!src.trim()) return;
    try {
      const v = calc(src, { Ans, deg: st.deg });
      if (!isFinite(v)) err('Nombre trop grand');
      Ans = v; last = { src, v, ex: exact(v) }; dec = false;
      const h = [src, fmt(v)]; const p = st.hist[st.hist.length - 1];
      if (!p || p[0] !== h[0] || p[1] !== h[1]) st.hist = st.hist.concat([h]).slice(-40);
      save(); paintHist(); K(tex(parse(src)), $('.kread', box)); paintRes();
    } catch (x) { last = null; paintRes(); const r = $('.kres', box); r.textContent = '⚠ ' + x.message; r.classList.add('kerr'); }
  }
  function paintRes() {
    const r = $('.kres', box), fd = $('.kfd', box), pt = $('.kput', box);
    r.classList.remove('kerr');
    if (!last) { r.textContent = ''; fd.classList.add('hidden'); pt.classList.add('hidden'); return; }
    fd.classList.toggle('hidden', !last.ex);
    pt.classList.toggle('hidden', !(target && document.contains(target)));
    if (last.ex && !dec) K('=' + last.ex.tex, r);
    else r.textContent = (Math.abs(Number(last.v.toPrecision(10)) - last.v) > 1e-13 * Math.abs(last.v) ? '≈ ' : '= ') + fmt(last.v);
  }
  function put() {
    if (!last || !target || !document.contains(target)) return;
    target.value = last.ex && !dec ? last.ex.txt : String(Number(last.v.toPrecision(12))).replace('.', ',');
    target.dispatchEvent(new Event('input', { bubbles: true }));
    target.scrollIntoView({ block: innerWidth <= 700 ? 'start' : 'nearest' }); // au-dessus de la calculatrice
  }

  // ---------------------------------------------------------------- tableau de valeurs et graphique
  const val = (id) => calc($('#' + id, box).value, { Ans, deg: st.deg });
  function run() {
    const g = tab === 'graph', out = $(g ? '.kgraph' : '.ktable', box);
    try {
      const f = compile($(g ? '#kgx' : '#kfx', box).value, { Ans, deg: st.deg });
      if (g) return plot(out, f, val('kx0'), val('kx1'));
      const a = val('kfrom'), h = val('kstep'); if (!h) err('Le pas ne peut pas être 0');
      let rows = '';
      for (let i = 0; i < 31; i++) { const x = Number((a + i * h).toPrecision(12)), y = f(x); rows += `<tr><td>${fmt(x, 8)}</td><td>${isNaN(y) ? '<i>non définie</i>' : fmt(y, 8)}</td></tr>`; }
      out.innerHTML = `<table><thead><tr><th>x</th><th>f(x)</th></tr></thead><tbody>${rows}</tbody></table>`; out.scrollTop = 0;
    } catch (x) { out.innerHTML = `<p class="kerr">⚠ ${esc(x.message)}</p>`; }
  }
  const nice = (span) => { const p = 10 ** Math.floor(Math.log10(span / 6)), m = span / 6 / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
  function plot(out, f, a, b) {
    if (!(b > a)) err('Il faut que « de » soit plus petit que « à »');
    const W = 320, H = innerWidth <= 700 ? 160 : 210, N = 320, ys = []; // moins haut sur téléphone : le clavier reste visible
    for (let i = 0; i <= N; i++) ys.push(f(a + ((b - a) * i) / N));
    const ok = ys.filter((y) => !isNaN(y)).sort((p, q) => p - q); if (!ok.length) err('f n\'est pas définie sur cet intervalle');
    const lo0 = ok[Math.floor(ok.length * 0.02)], hi0 = ok[Math.floor(ok.length * 0.98)], big = (ok[ok.length - 1] - ok[0]) > 8 * (hi0 - lo0 || 1);
    let lo = big ? lo0 : ok[0], hi = big ? hi0 : ok[ok.length - 1]; if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
    const m = (hi - lo) * 0.08; lo -= m; hi += m;
    const X = (x) => ((x - a) / (b - a)) * W, Y = (y) => ((hi - y) / (hi - lo)) * H;
    let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    const sx = nice(b - a), sy = nice(hi - lo), y0 = Math.min(H, Math.max(0, Y(0))), x0 = Math.min(W, Math.max(0, X(0)));
    for (let k = Math.ceil(a / sx); k * sx <= b; k++) { const x = k * sx; s += `<path d="M${X(x)} 0V${H}" stroke="#e8ecf2"/>`; if (k) s += `<text x="${X(x)}" y="${Math.min(H - 3, y0 + 11)}" text-anchor="middle" class="ft">${fmt(x, 4)}</text>`; }
    for (let k = Math.ceil(lo / sy); k * sy <= hi; k++) { const y = k * sy; s += `<path d="M0 ${Y(y)}H${W}" stroke="#e8ecf2"/>`; if (k) s += `<text x="${Math.min(W - 26, x0 + 4)}" y="${Y(y) + 3}" class="ft">${fmt(y, 4)}</text>`; }
    s += `<path d="M0 ${y0}H${W}M${x0} 0V${H}" stroke="#667085" stroke-width="1.2"/>`;
    let d = '', pen = false, prev = 0;
    ys.forEach((y, i) => { if (isNaN(y) || y > hi + 3 * (hi - lo) || y < lo - 3 * (hi - lo) || (pen && Math.abs(y - prev) > 1.5 * (hi - lo))) pen = false; else { d += `${pen ? 'L' : 'M'}${X(a + ((b - a) * i) / N).toFixed(1)} ${Y(y).toFixed(1)}`; pen = true; } prev = y; });
    s += `<path d="${d}" stroke="#2563eb" stroke-width="2.2" fill="none" stroke-linejoin="round"/><circle class="kpt" r="4.5" fill="#ea580c" cx="-20" cy="-20"/>`;
    out.innerHTML = `<svg viewBox="0 0 ${W} ${H}">${s}</svg>`;
    const svg = $('svg', out), pt = $('.kpt', out), tr = $('.ktrace', box); tr.textContent = 'Glisse le doigt sur la courbe pour lire ses points.';
    const mv = (e) => { const r = svg.getBoundingClientRect(), step = 10 ** Math.floor(Math.log10((b - a) / 100)), x = Math.round((a + ((e.clientX - r.left) / r.width) * (b - a)) / step) * step, y = f(x); pt.setAttribute('cx', X(x)); pt.setAttribute('cy', isNaN(y) ? -20 : Y(y)); tr.textContent = `x = ${fmt(x, 5)}   f(x) ${isNaN(y) ? 'non définie' : '≈ ' + fmt(y, 6)}`; };
    svg.onpointerdown = (e) => { svg.setPointerCapture(e.pointerId); mv(e); }; svg.onpointermove = (e) => { if (e.buttons || e.pointerType === 'mouse') mv(e); };
  }

  // ---------------------------------------------------------------- affichage, règle de l'exercice, déplacement (PC)
  function show(t) {
    tab = t;
    $$('.ktabs button', box).forEach((b) => b.classList.toggle('on', b.dataset.t === t));
    $$('.kpane', box).forEach((p) => p.classList.toggle('hidden', p.dataset.p !== t));
    active = $(t === 'calc' ? '#kexpr' : t === 'table' ? '#kfx' : '#kgx', box);
    if (t !== 'calc') run();
  }
  function paintLock() {
    if (!box) return;
    const no = rule.allowed === false, locked = no && (rule.ds || unlocked !== rule.id), l = $('.klock', box);
    l.classList.toggle('hidden', !no); $('.kbody', box).classList.toggle('hidden', locked);
    l.innerHTML = !no ? '' : rule.ds ? '<b>🚫 DS blanc : calculatrice interdite.</b> Elle reviendra à la fin du DS.'
      : locked ? '<b>🚫 Calculatrice interdite dans cet exercice</b>, comme au DS. Cherche d\'abord à la main : les nombres tombent juste.<button class="kun">L\'ouvrir quand même pour vérifier</button>'
        : '🚫 Interdite au DS pour cet exercice : sers-t\'en seulement pour vérifier.';
    const u = $('.kun', l); if (u) u.onclick = () => { unlocked = rule.id; paintLock(); };
  }
  function setRule(p, ds) { rule = { allowed: p ? !!p.calc : true, ds: !!ds && !!p, id: p ? p.id : null }; paintLock(); }
  function toggle(on) {
    if (!box) build();
    const open = on == null ? box.classList.contains('hidden') : on;
    box.classList.toggle('hidden', !open); document.body.classList.toggle('kalc-on', open);
    $$('[data-calc]').forEach((b) => b.classList.toggle('on', open));
    if (open) { paintLock(); show(tab); preview(); if (innerWidth > 700 && matchMedia('(pointer: fine)').matches) $('#kexpr', box).focus({ preventScroll: true }); }
  }
  function drag() {
    const top = $('.ktop', box); let o = null;
    top.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || innerWidth <= 700) return; const r = box.getBoundingClientRect(); o = [e.clientX - r.left, e.clientY - r.top]; top.setPointerCapture(e.pointerId); });
    top.addEventListener('pointermove', (e) => { if (!o) return; box.style.left = Math.max(0, Math.min(innerWidth - box.offsetWidth, e.clientX - o[0])) + 'px'; box.style.top = Math.max(0, Math.min(innerHeight - 60, e.clientY - o[1])) + 'px'; box.style.right = box.style.bottom = 'auto'; });
    top.addEventListener('pointerup', () => { o = null; });
  }
  addEventListener('resize', () => { if (box) box.style.left = box.style.top = box.style.right = box.style.bottom = ''; });
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-calc]'); if (b) toggle(b.classList.contains('badge') ? true : undefined); });
  // dernière case de réponse utilisée : « Mettre dans ma réponse »
  document.addEventListener('focusin', (e) => { if (e.target.matches && e.target.matches('.ans input')) { target = e.target; if (box) paintRes(); } });
  global.Calc = { toggle, setRule };
})(typeof window === 'undefined' ? globalThis : window);
