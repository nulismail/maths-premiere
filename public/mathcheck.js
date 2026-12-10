// Vérificateur de réponses : lit une expression tapée (« 3x^2-2/x », « y = -3x+7 », « (2;8) »…),
// l'affiche en LaTeX et la compare numériquement à la réponse attendue (formes équivalentes acceptées).
(function (global) {
  'use strict';
  const FN = ['sqrt', 'cbrt', 'abs', 'exp', 'ln'];
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };

  function normalize(s, keepEq) {
    s = String(s || '');
    s = s.replace(/[−–—]/g, '-').replace(/[×·⋅∙✕]/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/∛/g, 'cbrt');
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (m) => '^(' + [...m].map((c) => SUP[c]).join('') + ')');
    s = s.replace(/\*\*/g, '^').replace(/racine|rac/gi, 'sqrt').replace(/\bvaleur ?absolue\b/gi, 'abs');
    s = s.replace(/(\d)\s*,\s*(\d)/g, '$1.$2'); // virgule décimale
    s = s.replace(/[{]/g, '(').replace(/[}]/g, ')');
    if (!keepEq) { const i = s.lastIndexOf('='); if (i >= 0) s = s.slice(i + 1); }
    return s.trim();
  }

  function tokenize(s, vars) {
    const toks = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) {
        let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++;
        const v = Number(s.slice(i, j)); if (!isFinite(v)) throw new Error(`Nombre mal écrit : « ${s.slice(i, j)} »`);
        toks.push({ t: 'num', v }); i = j; continue;
      }
      if (/[a-zA-Z]/.test(c)) {
        let j = i; while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
        splitIdent(s.slice(i, j), vars, toks); i = j; continue;
      }
      if ('+-*/^()|[]'.includes(c)) { toks.push({ t: 'op', v: c === '[' ? '(' : c === ']' ? ')' : c }); i++; continue; }
      if (c === "'" || c === '’') { i++; continue; }
      throw new Error(`Caractère non reconnu : « ${c} »`);
    }
    return toks;
  }
  function splitIdent(id, vars, toks) {
    let k = 0;
    while (k < id.length) {
      const rest = id.slice(k).toLowerCase();
      const f = FN.find((n) => rest.startsWith(n));
      if (f) { toks.push({ t: 'fn', v: f }); k += f.length; continue; }
      if (rest.startsWith('pi')) { toks.push({ t: 'cst', v: 'pi' }); k += 2; continue; }
      const ch = id[k];
      if (vars.includes(ch)) { toks.push({ t: 'var', v: ch }); k++; continue; }
      if (ch === 'e') { toks.push({ t: 'cst', v: 'e' }); k++; continue; }
      throw new Error(vars.length ? `Lettre inconnue « ${ch} » (variable${vars.length > 1 ? 's' : ''} autorisée${vars.length > 1 ? 's' : ''} : ${vars.join(', ')})` : `Ici on attend un nombre, pas la lettre « ${ch} »`);
    }
  }

  function parse(str, vars = [], keepEq = false) {
    const toks = tokenize(normalize(str, keepEq), vars);
    if (!toks.length) throw new Error('Réponse vide');
    let pos = 0, absDepth = 0;
    const peek = () => toks[pos];
    const isOp = (t, v) => t && t.t === 'op' && t.v === v;
    const expect = (v) => { if (isOp(peek(), v)) pos++; else if (pos < toks.length) throw new Error(`« ${v} » attendu`); };
    const startsPrimary = (t) => t && (t.t === 'num' || t.t === 'var' || t.t === 'fn' || t.t === 'cst' || isOp(t, '(') || (isOp(t, '|') && absDepth === 0));
    function expr() {
      let a = term();
      while (isOp(peek(), '+') || isOp(peek(), '-')) { const op = toks[pos++].v; a = { t: 'bin', op, a, b: term() }; }
      return a;
    }
    function term() {
      let a = unary();
      for (;;) {
        const t = peek();
        if (isOp(t, '*') || isOp(t, '/')) { pos++; a = { t: 'bin', op: t.v, a, b: unary() }; }
        else if (startsPrimary(t)) a = { t: 'bin', op: '*', a, b: power(), implicit: true };
        else break;
      }
      return a;
    }
    function unary() {
      if (isOp(peek(), '-')) { pos++; return { t: 'neg', a: unary() }; }
      if (isOp(peek(), '+')) { pos++; return unary(); }
      return power();
    }
    function power() {
      const base = primary();
      if (isOp(peek(), '^')) { pos++; return { t: 'bin', op: '^', a: base, b: unary() }; }
      return base;
    }
    function primary() {
      const t = toks[pos++];
      if (!t) throw new Error('Expression incomplète');
      if (t.t === 'num') return { t: 'num', v: t.v };
      if (t.t === 'var') return { t: 'var', n: t.v };
      if (t.t === 'cst') return { t: 'cst', n: t.v };
      if (t.t === 'fn') {
        let a;
        if (isOp(peek(), '(')) { pos++; a = expr(); expect(')'); } else a = primary();
        return { t: 'fn', f: t.v, a };
      }
      if (isOp(t, '(')) { const e = expr(); expect(')'); return { t: 'par', a: e }; }
      if (isOp(t, '|')) { absDepth++; const e = expr(); absDepth--; expect('|'); return { t: 'fn', f: 'abs', a: e }; }
      throw new Error(`Symbole inattendu : « ${t.v} »`);
    }
    const tree = expr();
    if (pos < toks.length) throw new Error(`Je ne comprends pas la fin : « ${toks.slice(pos).map((t) => t.v).join('')} »`);
    return tree;
  }

  function powReal(a, b) {
    if (a >= 0 || Number.isInteger(b)) return Math.pow(a, b);
    for (const q of [3, 5, 7, 9]) {
      const p = b * q;
      if (Math.abs(p - Math.round(p)) < 1e-9) { const v = Math.pow(-a, b); return Math.round(p) % 2 ? -v : v; }
    }
    return NaN;
  }
  function ev(n, env) {
    switch (n.t) {
      case 'num': return n.v;
      case 'cst': return n.n === 'pi' ? Math.PI : Math.E;
      case 'var': return env[n.n];
      case 'par': return ev(n.a, env);
      case 'neg': return -ev(n.a, env);
      case 'fn': {
        const a = ev(n.a, env);
        switch (n.f) { case 'sqrt': return a < 0 ? NaN : Math.sqrt(a); case 'cbrt': return Math.cbrt(a); case 'abs': return Math.abs(a); case 'exp': return Math.exp(a); case 'ln': return a <= 0 ? NaN : Math.log(a); }
        return NaN;
      }
      case 'bin': {
        const a = ev(n.a, env), b = ev(n.b, env);
        switch (n.op) { case '+': return a + b; case '-': return a - b; case '*': return a * b; case '/': return b === 0 ? NaN : a / b; case '^': return powReal(a, b); }
      }
    }
    return NaN;
  }

  // ---------------------------------------------------------------- LaTeX (aperçu « je lis »)
  const PREC = { num: 9, var: 9, cst: 9, fn: 9, par: 9, neg: 2, '+': 1, '-': 1, '*': 3, '/': 3, '^': 5 };
  const prec = (n) => (n.t === 'bin' ? PREC[n.op] : PREC[n.t]);
  function fmtNum(v) {
    if (Number.isInteger(v)) return String(v);
    return String(+v.toFixed(8)).replace('.', '{,}');
  }
  function tex(n) {
    switch (n.t) {
      case 'num': return fmtNum(n.v);
      case 'cst': return n.n === 'pi' ? '\\pi' : '\\mathrm{e}';
      case 'var': return n.n;
      case 'par': return tex(n.a);
      case 'neg': return '-' + wrap(n.a, 3);
      case 'fn':
        if (n.f === 'sqrt') return `\\sqrt{${tex(n.a)}}`;
        if (n.f === 'cbrt') return `\\sqrt[3]{${tex(n.a)}}`;
        if (n.f === 'abs') return `\\left|${tex(n.a)}\\right|`;
        if (n.f === 'exp') return `\\mathrm{e}^{${tex(n.a)}}`;
        return `\\ln\\left(${tex(n.a)}\\right)`;
      case 'bin': {
        const { op, a, b } = n;
        if (op === '+') return b.t === 'neg' ? `${tex(a)} - ${wrap(b.a, 2)}` : `${tex(a)} + ${tex(b)}`;
        if (op === '-') return `${tex(a)} - ${wrap(b, 2)}`;
        if (op === '/') return `\\dfrac{${tex(strip(a))}}{${tex(strip(b))}}`;
        if (op === '^') {
          const base = strip(a);
          const bt = (base.t === 'var' || (base.t === 'num' && base.v >= 0 && Number.isInteger(base.v)) || base.t === 'cst') ? tex(base) : `\\left(${tex(base)}\\right)`;
          return `${bt}^{${tex(strip(b))}}`;
        }
        // multiplication
        if (strip(a).t === 'neg') return '-' + tex({ t: 'bin', op: '*', a: strip(a).a, b });
        const L = wrap(a, 3), R = wrap(b, 3);
        const rightStartsDigit = /^[0-9-]/.test(R) || (b.t === 'num') || (b.t === 'bin' && b.op === '^' && strip(b.a).t === 'num');
        return rightStartsDigit ? `${L} \\times ${R}` : `${L}${/[a-zA-Z]$/.test(L) && /^[a-zA-Z]/.test(R) ? ' ' : ''}${R}`;
      }
    }
    return '?';
  }
  const strip = (n) => (n.t === 'par' ? strip(n.a) : n);
  function wrap(n, p) { const m = strip(n); return prec(m) < p ? `\\left(${tex(m)}\\right)` : tex(m); }

  // ---------------------------------------------------------------- comparaison
  function rnd(lo, hi) { return lo + Math.random() * (hi - lo); }
  function sample(vars, dom) {
    const env = {};
    for (const v of vars) {
      const d = (dom && dom[v]) || [-3.3, 3.3];
      let x = rnd(d[0], d[1]);
      if (!dom || !dom[v]) while (Math.abs(x - Math.round(x)) < 0.05) x = rnd(d[0], d[1]); // évite les pôles entiers
      env[v] = x;
    }
    return env;
  }
  const close = (u, e, tol) => Math.abs(u - e) <= tol * Math.max(1, Math.abs(e));
  function compare(uTree, eTree, vars, dom, tol = 1e-6) {
    const pairs = []; let tries = 0;
    while (pairs.length < 14 && tries < 200) {
      tries++;
      const env = sample(vars, dom);
      const e = ev(eTree, env); if (!isFinite(e)) continue;
      pairs.push({ env, e, u: ev(uTree, env) });
    }
    if (!pairs.length) return { ok: null, pairs };
    const ok = pairs.every((p) => isFinite(p.u) && close(p.u, p.e, tol));
    return { ok, pairs };
  }

  const fmt = (v) => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : String(+v.toFixed(4)).replace('.', ','));

  function diagnose(cmp, spec) {
    const ps = cmp.pairs.filter((p) => isFinite(p.u) && isFinite(p.e));
    if (ps.length < cmp.pairs.length) return 'Ton expression n\'est pas définie partout où elle devrait l\'être (racine d\'un négatif ? division par 0 ?).';
    if (!ps.length) return '';
    if (ps.every((p) => close(p.u, -p.e, 1e-6)) && ps.some((p) => Math.abs(p.e) > 1e-9)) return 'Erreur de signe : ton résultat est exactement l\'opposé de la bonne réponse.';
    const nz = ps.filter((p) => Math.abs(p.e) > 1e-9);
    if (nz.length >= 3) {
      const k = nz[0].u / nz[0].e;
      if (Math.abs(k - 1) > 1e-6 && nz.every((p) => close(p.u / p.e, k, 1e-6))) return `Presque : ton résultat est proportionnel au bon (il est multiplié par ${fmt(k)}). Un coefficient oublié ou en trop ?`;
    }
    const d = ps[0].u - ps[0].e;
    if (Math.abs(d) > 1e-9 && ps.every((p) => close(p.u - p.e, d, 1e-6))) {
      return spec.kind === 'line' ? `Bon coefficient directeur, mais l'ordonnée à l'origine est fausse (écart de ${fmt(d)}).` : `Presque : il y a un écart constant de ${fmt(d)} avec la bonne réponse.`;
    }
    if (spec.kind === 'line') {
      // ton expression est-elle affine ? compare les pentes
      const v = spec.vars[0];
      const evalAt = (tree, x) => ev(tree, { [v]: x });
      const u0 = evalAt(cmp.uTree, 0), u1 = evalAt(cmp.uTree, 1), u2 = evalAt(cmp.uTree, 2);
      const e0 = evalAt(cmp.eTree, 0), e1 = evalAt(cmp.eTree, 1);
      if (isFinite(u0) && close(u2 - u1, u1 - u0, 1e-6)) {
        const mu = u1 - u0, me = e1 - e0;
        if (!close(mu, me, 1e-6)) return close(u0, e0, 1e-6) ? 'Bonne ordonnée à l\'origine, mais le coefficient directeur est faux. Revois f\'(a).' : `Le coefficient directeur est faux (tu as ${fmt(mu)}). Rappel : $y=f'(a)(x-a)+f(a)$.`;
      }
    }
    return '';
  }

  // spec : { type:'expr'|'num'|'set'|'point'|'choice'|'vf'|'free', v, vars, dom, tol, kind, traps:[{v, m}] }
  function check(spec, input) {
    const vars = spec.vars || (spec.type === 'expr' ? ['x'] : []);
    try {
      if (spec.type === 'expr' || spec.type === 'num') {
        const uTree = parse(input, vars), eTree = parse(spec.v, vars);
        const latex = tex(uTree);
        const cmp = compare(uTree, eTree, vars, spec.dom, spec.tol || 1e-6);
        cmp.uTree = uTree; cmp.eTree = eTree;
        if (cmp.ok) return { status: 'ok', latex };
        for (const tr of spec.traps || []) {
          const c2 = compare(uTree, parse(tr.v, vars), vars, spec.dom, spec.tol || 1e-6);
          if (c2.ok) return { status: 'ko', latex, msg: tr.m };
        }
        return { status: 'ko', latex, msg: spec.type === 'expr' ? diagnose(cmp, { ...spec, vars }) : '' };
      }
      if (spec.type === 'set' || spec.type === 'point') {
        let raw = String(input).trim();
        if (spec.type === 'point') raw = raw.replace(/^[A-Za-z]?\s*\(/, '').replace(/\)\s*$/, '');
        raw = raw.replace(/^\{|\}$/g, '');
        if (!raw.includes(';')) raw = raw.replace(/,\s+/g, ';');
        if (spec.type === 'point' && !raw.includes(';') && (raw.match(/,/g) || []).length === 1) raw = raw.replace(',', ';');
        const parts = raw.split(/;|\bet\b|\bou\b/).map((s) => s.trim()).filter(Boolean);
        const trees = parts.map((p) => parse(p, vars, false));
        const latex = (spec.type === 'point' ? '\\left(' : '\\left\\{') + trees.map(tex).join(' ;\\ ') + (spec.type === 'point' ? '\\right)' : '\\right\\}');
        const exp = spec.v.map((v) => parse(v, vars));
        if (trees.length !== exp.length) return { status: 'ko', latex, msg: `J'attends ${exp.length} valeur${exp.length > 1 ? 's' : ''}, tu en as donné ${trees.length}. Sépare-les avec « ; ».` };
        if (spec.type === 'point') {
          const ok = trees.every((t, i) => compare(t, exp[i], vars, spec.dom, spec.tol || 1e-6).ok);
          return ok ? { status: 'ok', latex } : { status: 'ko', latex, msg: '' };
        }
        const used = new Set();
        for (const t of trees) {
          const j = exp.findIndex((e, k) => !used.has(k) && compare(t, e, vars, spec.dom, spec.tol || 1e-6).ok);
          if (j < 0) return { status: 'ko', latex, msg: '' };
          used.add(j);
        }
        return { status: 'ok', latex };
      }
    } catch (err) {
      return { status: 'invalid', msg: err.message };
    }
    return { status: 'invalid', msg: 'Type de réponse inconnu' };
  }

  function preview(spec, input) {
    const vars = spec.vars || (spec.type === 'expr' ? ['x'] : []);
    try {
      if (!String(input).trim()) return '';
      if (spec.type === 'set' || spec.type === 'point') {
        const r = check(spec, input); return r.latex || '';
      }
      return tex(parse(input, vars));
    } catch { return null; }
  }

  global.MathCheck = { parse, ev, tex, check, preview, normalize };
})(window);
