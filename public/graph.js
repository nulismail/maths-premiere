// Graphiques interactifs des cours (SVG, sans bibliothèque) :
//  'plot'       plusieurs courbes            'tangent'  courbe + tangente en a (point déplaçable)
//  'secant'     sécante (a ; a+h) → tangente 'variations' courbe colorée selon le signe de f′, extremums
//  'suite'      points (n ; uₙ)              'cobweb'   toile d'araignée de uₙ₊₁ = f(uₙ)
// Les expressions sont écrites comme les réponses (syntaxe MathCheck) : 'x^3-3x', 'sqrt(x)', 'a*q^n'…
(function (global) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (n) => String(n).replace(/\d/g, (d) => SUB[d]);
  const fr = (v, d = 2) => {
    if (!isFinite(v)) return '—';
    const r = Math.round(v * 10 ** d) / 10 ** d;
    return (Object.is(r, -0) ? 0 : r).toString().replace('.', ',').replace('-', '−');
  };
  const compile = (expr, vars) => {
    const t = global.MathCheck.parse(String(expr), vars);
    return (env) => { try { const y = global.MathCheck.ev(t, env); return typeof y === 'number' ? y : NaN; } catch { return NaN; } };
  };
  const nice = (span, target) => {
    const raw = span / Math.max(1, target), p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  };
  const lineEq = (m, p) => {
    const mm = Math.abs(m) < 5e-4 ? 0 : m, pp = Math.abs(p) < 5e-4 ? 0 : p;
    let s = mm === 0 ? '' : (mm === 1 ? 'x' : mm === -1 ? '−x' : `${fr(mm)}x`);
    if (pp !== 0 || !s) s += s ? (pp > 0 ? ` + ${fr(pp)}` : ` − ${fr(-pp)}`) : fr(pp);
    return 'y = ' + s;
  };
  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const COL = { curve: '#2563eb', up: '#16a34a', down: '#dc2626', tan: '#ea580c', sec: '#7c3aed', grid: '#eef1f6', axis: '#98a2b3', text: '#475467', pt: '#101828' };

  function mount(host, spec) {
    spec = Object.assign({ kind: 'plot', view: [-5, 5, -5, 5] }, spec);
    host.classList.add('gwrap');
    host.innerHTML = '<div class="gsvg"></div><div class="gctl"></div><div class="gout"></div>' + (spec.caption ? `<div class="gcap">${global.Exos ? global.Exos.md(spec.caption) : spec.caption}</div>` : '');
    const box = host.querySelector('.gsvg'), ctl = host.querySelector('.gctl'), out = host.querySelector('.gout');

    // ---------------------------------------------------------- curseurs
    const sliders = [];
    if (spec.a) sliders.push(Object.assign({ name: 'a', label: spec.kind === 'cobweb' || spec.kind === 'suite' ? 'u₀' : 'a', step: 0.01 }, spec.a));
    if (spec.h) sliders.push(Object.assign({ name: 'h', label: 'h', step: 0.01 }, spec.h));
    (spec.params || []).forEach((p) => sliders.push(Object.assign({ step: 0.1 }, p, { param: true })));
    const S = {};
    sliders.forEach((s) => {
      S[s.name] = s.value;
      const row = document.createElement('label'); row.className = 'gsl';
      row.innerHTML = `<span class="gname">${s.label || s.name}</span><input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.value}"><b class="gval">${fr(s.value)}</b>`;
      const inp = row.querySelector('input'), val = row.querySelector('.gval');
      inp.addEventListener('input', () => { S[s.name] = Number(inp.value); val.textContent = fr(S[s.name]); draw(); });
      s.inp = inp; s.val = val;
      ctl.appendChild(row);
    });
    const setSlider = (name, v) => { const s = sliders.find((q) => q.name === name); if (!s) return; v = Math.min(s.max, Math.max(s.min, Math.round(v / s.step) * s.step)); S[name] = v; s.inp.value = v; s.val.textContent = fr(v); draw(); };
    const pnames = (spec.params || []).map((p) => p.name);
    const penv = () => Object.fromEntries(pnames.map((n) => [n, S[n]]));

    // ---------------------------------------------------------- fonctions
    const F = spec.f ? compile(spec.f, ['x', ...pnames]) : null;
    const f = (x) => (F ? F(Object.assign({ x }, penv())) : NaN);
    const fp = (x) => { const e = 1e-5; return (f(x + e) - f(x - e)) / (2 * e); };
    const extra = (spec.fs || []).map((c) => Object.assign({}, c, { fn: compile(c.f, ['x', ...pnames]) }));
    const U = spec.u ? compile(spec.u, ['n', ...pnames]) : null;
    const R = spec.rec ? compile(spec.rec, ['u', 'n', ...pnames]) : null;
    function terms(N) {
      const t = [];
      if (U) for (let n = 0; n <= N; n++) t.push(U(Object.assign({ n }, penv())));
      else if (R) { let u = S.a; for (let n = 0; n <= N; n++) { t.push(u); u = R(Object.assign({ u, n }, penv())); } }
      return t;
    }

    // ---------------------------------------------------------- dessin
    let svg = null, geo = null;
    function draw() {
      const W = Math.max(260, Math.round(box.clientWidth || 600));
      const H = Math.round(Math.min(spec.maxH || 340, Math.max(200, W * (spec.ratio || 0.56))));
      let [x0, x1, y0, y1] = spec.view;
      let tt = null;
      if (spec.kind === 'suite') {
        tt = terms(spec.n || 15);
        x0 = -0.6; x1 = (spec.n || 15) + 0.6;
        if (spec.autoY) {
          const fin = tt.filter(isFinite); let lo = Math.min(0, ...fin), hi = Math.max(0, ...fin);
          if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
          const m = (hi - lo) * 0.08; y0 = lo - m; y1 = hi + m;
        }
      }
      const pad = 6;
      const X = (x) => pad + ((x - x0) / (x1 - x0)) * (W - 2 * pad);
      const Y = (y) => H - pad - ((y - y0) / (y1 - y0)) * (H - 2 * pad);
      geo = { X, Y, x0, x1, y0, y1, W, H, pad };
      box.innerHTML = '';
      svg = el('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'gsv' }, box);
      const defs = el('defs', {}, svg), cid = 'c' + Math.random().toString(36).slice(2, 8);
      const cp = el('clipPath', { id: cid }, defs); el('rect', { x: pad, y: pad, width: W - 2 * pad, height: H - 2 * pad }, cp);
      // quadrillage et axes
      const sx = spec.stepX || nice(x1 - x0, W / 64), sy = spec.stepY || nice(y1 - y0, H / 48);
      const gg = el('g', {}, svg);
      for (let x = Math.ceil(x0 / sx) * sx; x <= x1 + 1e-9; x += sx) el('line', { x1: X(x), x2: X(x), y1: pad, y2: H - pad, stroke: COL.grid }, gg);
      for (let y = Math.ceil(y0 / sy) * sy; y <= y1 + 1e-9; y += sy) el('line', { y1: Y(y), y2: Y(y), x1: pad, x2: W - pad, stroke: COL.grid }, gg);
      const ax = Math.min(Math.max(0, y0), y1), ay = Math.min(Math.max(0, x0), x1);
      el('line', { x1: pad, x2: W - pad, y1: Y(ax), y2: Y(ax), stroke: COL.axis, 'stroke-width': 1.2 }, gg);
      el('line', { y1: pad, y2: H - pad, x1: X(ay), x2: X(ay), stroke: COL.axis, 'stroke-width': 1.2 }, gg);
      const lab = (x, y, s, anchor = 'middle') => { const t = el('text', { x, y, 'text-anchor': anchor, class: 'gt' }, svg); t.textContent = s; return t; };
      const evx = Math.max(1, Math.ceil(28 / (X(sx) - X(0))));
      let k = 0;
      for (let x = Math.ceil(x0 / sx) * sx; x <= x1 + 1e-9; x += sx, k++) { if (Math.abs(x) < 1e-9 || k % evx) continue; const yy = Y(ax) + 14; lab(X(x), yy > H - 2 ? Y(ax) - 5 : yy, fr(x, 3)); }
      const evy = Math.max(1, Math.ceil(18 / (Y(0) - Y(sy))));
      k = 0;
      for (let y = Math.ceil(y0 / sy) * sy; y <= y1 + 1e-9; y += sy, k++) { if (Math.abs(y) < 1e-9 || k % evy) continue; const xx = X(ay) - 5; lab(xx < 14 ? X(ay) + 5 : xx, Y(y) + 4, fr(y, 3), xx < 14 ? 'start' : 'end'); }
      const plotG = el('g', { 'clip-path': `url(#${cid})` }, svg);
      const curve = (fn, color, opts = {}) => {
        const N = 500, span = y1 - y0; let d = '', prev = null;
        for (let i = 0; i <= N; i++) {
          const x = x0 + ((x1 - x0) * i) / N, y = fn(x);
          if (!isFinite(y) || Math.abs(y - (y0 + y1) / 2) > 50 * span) { prev = null; continue; }
          if (prev !== null && Math.abs(y - prev) > 3 * span) { prev = null; }
          d += (prev === null ? 'M' : 'L') + X(x).toFixed(1) + ' ' + Math.max(-1e4, Math.min(1e4, Y(y))).toFixed(1) + ' ';
          prev = y;
        }
        el('path', { d, fill: 'none', stroke: color, 'stroke-width': opts.w || 2.4, 'stroke-dasharray': opts.dash || '', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, plotG);
      };
      const lineThrough = (m, x, y, color, dash) => { const l = (t) => m * (t - x) + y; el('line', { x1: X(x0), y1: Y(l(x0)), x2: X(x1), y2: Y(l(x1)), stroke: color, 'stroke-width': 2, 'stroke-dasharray': dash || '' }, plotG); };
      const dot = (x, y, color, r = 5) => { if (isFinite(y)) el('circle', { cx: X(x), cy: Y(y), r, fill: color, stroke: '#fff', 'stroke-width': 2 }, plotG); };
      const tag = (x, y, s, color, dy = -10) => { if (!isFinite(y)) return; const t = lab(Math.min(W - 40, Math.max(40, X(x))), Math.min(H - 8, Math.max(16, Y(y) + dy)), s); t.setAttribute('class', 'gt gtag'); if (color) t.setAttribute('fill', color); };
      const legend = (items) => { let yy = 18; items.forEach(([s, c]) => { el('rect', { x: W - 150, y: yy - 9, width: 14, height: 4, rx: 2, fill: c }, svg); const t = lab(W - 130, yy - 3, s, 'start'); t.setAttribute('class', 'gt gleg'); yy += 17; }); };

      const kind = spec.kind;
      let html = '';
      if (kind === 'plot') {
        extra.forEach((c) => curve((x) => c.fn(Object.assign({ x }, penv())), c.color || COL.curve, { dash: c.dash }));
        if (F) curve(f, COL.curve);
        legend(extra.filter((c) => c.label).map((c) => [c.label, c.color || COL.curve]));
        html = spec.out ? spec.out(S) : '';
      }
      if (kind === 'tangent' || kind === 'variations') {
        if (kind === 'variations') {
          // courbe colorée : vert si f′ > 0, rouge si f′ < 0
          const N = 400; let seg = null, sgn = 0, prev = null;
          const flush = () => { if (seg && seg.length > 1) el('path', { d: seg.join(' '), fill: 'none', stroke: sgn > 0 ? COL.up : COL.down, 'stroke-width': 3, 'stroke-linecap': 'round' }, plotG); };
          for (let i = 0; i <= N; i++) {
            const x = x0 + ((x1 - x0) * i) / N, y = f(x), s = fp(x) >= 0 ? 1 : -1;
            if (!isFinite(y) || (prev !== null && Math.abs(y - prev) > 3 * (y1 - y0))) { flush(); seg = null; prev = null; continue; }
            const pt = X(x).toFixed(1) + ' ' + Math.max(-1e4, Math.min(1e4, Y(y))).toFixed(1);
            if (!seg) { seg = ['M' + pt]; sgn = s; } else if (s !== sgn) { seg.push('L' + pt); flush(); seg = ['M' + pt]; sgn = s; } else seg.push('L' + pt);
            prev = y;
          }
          flush();
          if (spec.showDeriv) curve(fp, '#98a2b3', { w: 1.6, dash: '5 4' });
          // extremums : changements de signe de f′
          const ext = [];
          for (let i = 0; i < 400; i++) {
            let a = x0 + ((x1 - x0) * i) / 400, b = x0 + ((x1 - x0) * (i + 1)) / 400;
            const fa = fp(a), fb = fp(b);
            if (!isFinite(fa) || !isFinite(fb) || fa * fb >= 0 || !isFinite(f(a)) || !isFinite(f(b))) continue;
            for (let j = 0; j < 40; j++) { const m = (a + b) / 2; if (fp(a) * fp(m) <= 0) b = m; else a = m; }
            const xm = (a + b) / 2; ext.push({ x: xm, y: f(xm), max: fa > 0 });
          }
          ext.forEach((e) => { dot(e.x, e.y, e.max ? COL.up : COL.down, 5); tag(e.x, e.y, `${e.max ? 'max' : 'min'} (${fr(e.x)} ; ${fr(e.y)})`, COL.pt, e.max ? -12 : 20); });
          legend([['croissante (f′ > 0)', COL.up], ['décroissante (f′ < 0)', COL.down]].concat(spec.showDeriv ? [['courbe de f′', '#98a2b3']] : []));
        } else {
          extra.forEach((c) => curve((x) => c.fn(Object.assign({ x }, penv())), c.color || '#98a2b3', { dash: c.dash, w: 1.8 }));
          curve(f, COL.curve);
        }
        if (spec.a) {
          const a = S.a, ya = f(a), m = fp(a);
          if (isFinite(ya) && isFinite(m)) {
            lineThrough(m, a, ya, COL.tan);
            dot(a, ya, COL.tan, 6);
            const sense = Math.abs(m) < 5e-3 ? ' : tangente horizontale' : m > 0 ? ' > 0 : la courbe monte' : ' < 0 : la courbe descend';
            html = `<span><i>a</i> = ${fr(a)}</span><span><i>f</i>(<i>a</i>) = ${fr(ya)}</span><span><i>f′</i>(<i>a</i>) ≈ ${fr(m)}${kind === 'variations' ? sense : ''}</span><span class="geq">tangente : ${lineEq(m, ya - m * a)}</span>`;
          } else html = `<span><i>a</i> = ${fr(a)} : <i>f</i> n'est pas définie (ou pas dérivable) ici.</span>`;
        }
      }
      if (kind === 'secant') {
        curve(f, COL.curve);
        const a = S.a, h = S.h, ya = f(a), yh = f(a + h), m = fp(a);
        if (spec.showTangent !== false) lineThrough(m, a, ya, COL.tan, '6 5');
        if (Math.abs(h) > 1e-9 && isFinite(yh)) {
          const t = (yh - ya) / h;
          lineThrough(t, a, ya, COL.sec);
          dot(a + h, yh, COL.sec, 5); tag(a + h, yh, 'M', COL.sec, -10);
          html = `<span><i>h</i> = ${fr(h)}</span><span>taux de variation <i>τ</i>(<i>h</i>) = (<i>f</i>(<i>a</i>+<i>h</i>) − <i>f</i>(<i>a</i>)) / <i>h</i> = <b>${fr(t, 3)}</b></span><span class="geq">quand <i>h</i> → 0 : <i>τ</i>(<i>h</i>) → <i>f′</i>(<i>a</i>) = ${fr(m, 3)}</span>`;
        } else html = '<span><i>h</i> = 0 : pas de sécante (division par 0).</span>';
        dot(a, ya, COL.pt, 5); tag(a, ya, 'A', COL.pt, 20);
        legend([['sécante (AM)', COL.sec], ['tangente en A', COL.tan]]);
      }
      if (kind === 'suite') {
        tt.forEach((u, n) => { if (isFinite(u)) { el('line', { x1: X(n), x2: X(n), y1: Y(0), y2: Y(u), stroke: '#c7d7fe', 'stroke-width': 1.5 }, plotG); dot(n, u, COL.curve, 4.5); } });
        const show = tt.slice(0, 5).map((u, n) => `<span><i>u</i>${sub(n)} = ${fr(u, 3)}</span>`).join('');
        let more = '';
        if (spec.show === 'diff') more = `<span class="geq">u₁ − u₀ = ${fr(tt[1] - tt[0], 3)} ; u₂ − u₁ = ${fr(tt[2] - tt[1], 3)} ; u₃ − u₂ = ${fr(tt[3] - tt[2], 3)}</span>`;
        if (spec.show === 'ratio') more = `<span class="geq">u₁ / u₀ = ${fr(tt[1] / tt[0], 3)} ; u₂ / u₁ = ${fr(tt[2] / tt[1], 3)} ; u₃ / u₂ = ${fr(tt[3] / tt[2], 3)}</span>`;
        html = show + more + `<span>… <i>u</i>${sub(tt.length - 1)} = ${fr(tt[tt.length - 1], 3)}</span>`;
      }
      if (kind === 'cobweb') {
        curve((x) => x, '#98a2b3', { w: 1.6 });
        curve(f, COL.curve);
        let u = S.a, d = `M${X(u)} ${Y(0)}`;
        const seq = [u];
        for (let i = 0; i < (spec.n || 12); i++) { const v = f(u); if (!isFinite(v) || Math.abs(v) > 1e6) break; d += ` L${X(u)} ${Y(v)} L${X(v)} ${Y(v)}`; u = v; seq.push(u); }
        el('path', { d, fill: 'none', stroke: COL.tan, 'stroke-width': 1.8 }, plotG);
        seq.slice(0, 6).forEach((v, i) => { el('circle', { cx: X(v), cy: Y(0), r: 3.5, fill: COL.tan }, plotG); if (i < 4) { const t = lab(X(v), Y(0) + 15, 'u' + sub(i)); t.setAttribute('fill', COL.tan); } });
        legend([['y = f(x)', COL.curve], ['y = x', '#98a2b3']]);
        html = seq.slice(0, 6).map((v, n) => `<span><i>u</i>${sub(n)} = ${fr(v, 3)}</span>`).join('') + `<span>… <i>u</i>${sub(seq.length - 1)} ≈ ${fr(seq[seq.length - 1], 4)}</span>`;
      }
      out.innerHTML = html;
    }

    // ---------------------------------------------------------- déplacer le point au doigt / à la souris
    if (spec.a && ['tangent', 'variations', 'secant'].includes(spec.kind)) {
      box.classList.add('drag');
      let on = false;
      const move = (e) => {
        if (!geo) return;
        const r = svg.getBoundingClientRect(), px = ((e.clientX - r.left) / r.width) * geo.W;
        setSlider('a', geo.x0 + ((px - geo.pad) / (geo.W - 2 * geo.pad)) * (geo.x1 - geo.x0));
      };
      box.addEventListener('pointerdown', (e) => { on = true; box.setPointerCapture(e.pointerId); move(e); });
      box.addEventListener('pointermove', (e) => { if (on) move(e); });
      ['pointerup', 'pointercancel'].forEach((t) => box.addEventListener(t, () => { on = false; }));
    }
    let rw = 0;
    const ro = new ResizeObserver(() => { const w = box.clientWidth; if (Math.abs(w - rw) > 4) { rw = w; draw(); } });
    ro.observe(box);
    draw();
    return { draw, S };
  }

  global.Graph = { mount, fr };
})(window);
