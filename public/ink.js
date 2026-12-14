// Moteur d'encre partagé (téléphone + PC) : rendu lissé à pression variable, gomme, export PNG.
(function (global) {
  'use strict';
  const SHEET_W = 1000;      // largeur de la feuille (unités)
  const GRID = 24;           // petits carreaux
  const MARGIN_X = 70;       // marge rouge
  const LEVELS = 12;         // niveaux de pression quantifiés (rendu rapide)

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const widthFor = (size, p) => size * (0.3 + 0.7 * Math.pow(clamp(p, 0, 1), 0.7));
  const levelOf = (p) => Math.round(clamp(p, 0, 1) * (LEVELS - 1));
  const widthOfLevel = (size, l) => widthFor(size, l / (LEVELS - 1));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const r2 = (v) => Math.round(v * 100) / 100;

  function bboxOf(pts, pad) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of pts) { if (p[0] < x0) x0 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[0] > x1) x1 = p[0]; if (p[1] > y1) y1 = p[1]; }
    return { x0: x0 - pad, y0: y0 - pad, x1: x1 + pad, y1: y1 + pad };
  }

  // Construit les chemins (un Path2D par niveau de pression) d'un trait terminé.
  function buildPaths(st) {
    const pts = st.pts, n = pts.length, b = new Array(LEVELS);
    const get = (l) => b[l] || (b[l] = new Path2D());
    if (n === 1) {
      const p = pts[0], path = get(levelOf(p[2]));
      path.moveTo(p[0], p[1]); path.lineTo(p[0] + 0.01, p[1] + 0.01);
    } else if (n > 1) {
      let mx = (pts[0][0] + pts[1][0]) / 2, my = (pts[0][1] + pts[1][1]) / 2;
      let path = get(levelOf((pts[0][2] + pts[1][2]) / 2));
      path.moveTo(pts[0][0], pts[0][1]); path.lineTo(mx, my);
      for (let i = 1; i < n - 1; i++) {
        const nx = (pts[i][0] + pts[i + 1][0]) / 2, ny = (pts[i][1] + pts[i + 1][1]) / 2;
        path = get(levelOf(pts[i][2]));
        path.moveTo(mx, my); path.quadraticCurveTo(pts[i][0], pts[i][1], nx, ny);
        mx = nx; my = ny;
      }
      path = get(levelOf(pts[n - 1][2]));
      path.moveTo(mx, my); path.lineTo(pts[n - 1][0], pts[n - 1][1]);
    }
    st._paths = b;
    st._bb = bboxOf(pts, st.size * 2 + 2);
  }

  function drawStroke(ctx, st) {
    if (!st._paths) buildPaths(st);
    ctx.strokeStyle = st.color;
    for (let l = 0; l < LEVELS; l++) {
      const path = st._paths[l]; if (!path) continue;
      ctx.lineWidth = widthOfLevel(st.size, l);
      ctx.stroke(path);
    }
  }

  // Segment n°i d'un trait en cours (dessin incrémental, même rendu que buildPaths).
  function drawSegment(ctx, st, i) {
    const pts = st.pts;
    ctx.strokeStyle = st.color;
    ctx.beginPath();
    if (i === 0) {
      ctx.lineWidth = widthOfLevel(st.size, levelOf((pts[0][2] + pts[1][2]) / 2));
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo((pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2);
    } else {
      ctx.lineWidth = widthOfLevel(st.size, levelOf(pts[i][2]));
      ctx.moveTo((pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2);
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    }
    ctx.stroke();
  }
  function drawTail(ctx, st) {
    const pts = st.pts, n = pts.length;
    if (n === 1) { const s = { ...st }; buildPaths(s); drawStroke(ctx, s); return; }
    if (n < 2) return;
    ctx.strokeStyle = st.color;
    ctx.lineWidth = widthOfLevel(st.size, levelOf(pts[n - 1][2]));
    ctx.beginPath();
    ctx.moveTo((pts[n - 2][0] + pts[n - 1][0]) / 2, (pts[n - 2][1] + pts[n - 1][1]) / 2);
    ctx.lineTo(pts[n - 1][0], pts[n - 1][1]);
    ctx.stroke();
  }
  function drawLiveFull(ctx, st) {
    const n = st.pts.length;
    for (let i = 0; i < n - 1; i++) drawSegment(ctx, st, i);
  }

  function distSeg(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    let t = l2 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
    t = clamp(t, 0, 1);
    const qx = ax + t * dx - px, qy = ay + t * dy - py;
    return Math.sqrt(qx * qx + qy * qy);
  }
  function hitStroke(st, x, y, r) {
    if (!st._bb) buildPaths(st);
    const bb = st._bb;
    if (x < bb.x0 - r || x > bb.x1 + r || y < bb.y0 - r || y > bb.y1 + r) return false;
    const pts = st.pts, lim = r + st.size / 2;
    if (pts.length === 1) return Math.hypot(pts[0][0] - x, pts[0][1] - y) < lim;
    for (let i = 0; i < pts.length - 1; i++) if (distSeg(x, y, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]) < lim) return true;
    return false;
  }

  function drawPaper(ctx, view, w, h, opts = {}) {
    // w, h en pixels CSS ; ctx déjà en transform "monde"
    const x0 = view.x, y0 = view.y, x1 = view.x + w / view.s, y1 = view.y + h / view.s;
    const th = (!opts.plain && global.Theme && global.Theme.paper) || {}; // couleurs du thème (jamais pour l'image exportée)
    ctx.fillStyle = th.desk || '#e4e8ee';
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    ctx.fillStyle = th.sheet || '#ffffff';
    ctx.fillRect(0, Math.max(y0, -60), SHEET_W, y1 - Math.max(y0, -60));
    if (GRID * view.s >= 5) {
      ctx.beginPath();
      const gx0 = Math.max(0, Math.floor(x0 / GRID) * GRID), gx1 = Math.min(SHEET_W, x1);
      for (let x = gx0; x <= gx1; x += GRID) { ctx.moveTo(x, Math.max(y0, -60)); ctx.lineTo(x, y1); }
      for (let y = Math.max(0, Math.floor(y0 / GRID) * GRID); y <= y1; y += GRID) { ctx.moveTo(0, y); ctx.lineTo(SHEET_W, y); }
      ctx.lineWidth = 1 / view.s;
      ctx.strokeStyle = opts.gridColor || th.grid || '#d5e2f3';
      ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(MARGIN_X, Math.max(y0, -60)); ctx.lineTo(MARGIN_X, y1);
    ctx.lineWidth = 1.4 / view.s; ctx.strokeStyle = th.margin || '#f2a0a8'; ctx.stroke();
  }

  class Board {
    constructor(canvas, overlay, opts = {}) {
      this.canvas = canvas; this.overlay = overlay;
      // NB : le calque transparent ne doit JAMAIS être « desynchronized » : sur Android il s'affiche en noir
      // (calque matériel sans transparence). Le mode basse latence reste optionnel (/pad?rapide) sur la copie opaque.
      this.ctx = canvas.getContext('2d', opts.lowLatency ? { desynchronized: true, alpha: false } : { alpha: false });
      this.octx = overlay ? overlay.getContext('2d') : null;
      this.view = { x: -20, y: -20, s: 1 };
      this.strokes = new Map();
      this.live = new Map();
      this.cur = null; this.out = [];
      this.send = opts.send || (() => {});
      this.sheet = 'brouillon';
      this.onView = opts.onView || (() => {});
      this.onChange = opts.onChange || (() => {});
      this.raf = 0;
      this.w = 0; this.h = 0; this.dpr = 1;
      new ResizeObserver(() => this.resize()).observe(canvas);
      window.addEventListener('themechange', () => this.render());
      this.resize(true);
    }
    resize(silent) {
      const r = this.canvas.getBoundingClientRect();
      this.dpr = Math.min(window.devicePixelRatio || 1, 3);
      this.w = r.width; this.h = r.height;
      for (const c of [this.canvas, this.overlay]) {
        if (!c) continue;
        c.width = Math.max(1, Math.round(r.width * this.dpr));
        c.height = Math.max(1, Math.round(r.height * this.dpr));
      }
      if (!silent) this.onView();
      this.renderNow();
    }
    worldTransform(ctx) {
      const v = this.view, k = v.s * this.dpr;
      ctx.setTransform(k, 0, 0, k, -v.x * k, -v.y * k);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    }
    toWorld(clientX, clientY) {
      const r = this.canvas.getBoundingClientRect();
      return [this.view.x + (clientX - r.left) / this.view.s, this.view.y + (clientY - r.top) / this.view.s];
    }
    toScreen(x, y) { return [(x - this.view.x) * this.view.s, (y - this.view.y) * this.view.s]; }
    render() { if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; this.renderNow(); }); }
    renderNow() {
      const ctx = this.ctx;
      this.worldTransform(ctx);
      drawPaper(ctx, this.view, this.w, this.h);
      const vx0 = this.view.x, vy0 = this.view.y, vx1 = vx0 + this.w / this.view.s, vy1 = vy0 + this.h / this.view.s;
      for (const st of this.strokes.values()) {
        if (!st._bb) buildPaths(st);
        const b = st._bb;
        if (b.x1 < vx0 || b.x0 > vx1 || b.y1 < vy0 || b.y0 > vy1) continue;
        drawStroke(ctx, st);
      }
      for (const st of this.live.values()) drawLiveFull(ctx, st);
      if (this.cur) drawLiveFull(ctx, this.cur);
    }
    setView(x, y, s) { this.view.x = x; this.view.y = y; this.view.s = s; this.render(); this.onView(); }
    fitWidth(units = SHEET_W + 40) {
      const s = this.w / units;
      this.setView(-(units - SHEET_W) / 2, this.view.y, s);
    }
    // ----- feuille
    load(sheet, strokes) {
      this.sheet = sheet; this.cur = null; this.live.clear();
      this.strokes = new Map((strokes || []).map(s => [s.id, s]));
      this.render(); this.onChange();
    }
    contentBottom() { let m = 0; for (const s of this.strokes.values()) { if (!s._bb) buildPaths(s); m = Math.max(m, s._bb.y1); } return m; }
    // ----- tracé local
    begin(clientX, clientY, pressure, color, size) {
      const [x, y] = this.toWorld(clientX, clientY);
      const p = clamp(pressure || 0.5, 0.12, 1);
      this.cur = { id: uid(), color, size, pts: [[r2(x), r2(y), r2(p)]], _p: p };
      this.out = [this.cur.pts[0]];
      this.send({ type: 'begin', sheet: this.sheet, id: this.cur.id, color, size });
      this.worldTransform(this.ctx);
    }
    add(clientX, clientY, pressure) {
      const st = this.cur; if (!st) return;
      const [x, y] = this.toWorld(clientX, clientY);
      const last = st.pts[st.pts.length - 1];
      const raw = clamp(pressure || 0.5, 0.05, 1);
      st._p = st._p * 0.55 + raw * 0.45; // lissage de la pression
      const minD = 0.6 / this.view.s;
      if (Math.abs(x - last[0]) < minD && Math.abs(y - last[1]) < minD) { last[2] = r2(Math.max(last[2], st._p)); return; }
      const p = [r2(x), r2(y), r2(st._p)];
      st.pts.push(p); this.out.push(p);
      const n = st.pts.length;
      drawSegment(this.ctx, st, n - 2);
    }
    flush() {
      if (this.cur && this.out.length) { this.send({ type: 'pts', sheet: this.sheet, id: this.cur.id, pts: this.out }); this.out = []; }
    }
    end() {
      const st = this.cur; if (!st) return;
      this.flush();
      drawTail(this.ctx, st);
      delete st._p;
      buildPaths(st);
      this.strokes.set(st.id, st);
      this.send({ type: 'end', sheet: this.sheet, id: st.id });
      this.cur = null;
      this.clearOverlay();
      this.onChange();
    }
    predict(events, color, size) {
      if (!this.octx || !this.cur) return;
      const o = this.octx;
      o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, this.overlay.width, this.overlay.height);
      if (!events || !events.length) return;
      this.worldTransform(o);
      const last = this.cur.pts[this.cur.pts.length - 1];
      o.strokeStyle = color; o.lineWidth = widthFor(size, last[2]);
      o.beginPath(); o.moveTo(last[0], last[1]);
      for (const ev of events.slice(0, 3)) { const [x, y] = this.toWorld(ev.clientX, ev.clientY); o.lineTo(x, y); }
      o.stroke();
    }
    clearOverlay() {
      if (!this.octx) return;
      this.octx.setTransform(1, 0, 0, 1, 0, 0);
      this.octx.clearRect(0, 0, this.overlay.width, this.overlay.height);
    }
    // ----- gomme
    eraseAt(clientX, clientY, radiusPx = 14) {
      const [x, y] = this.toWorld(clientX, clientY);
      const r = radiusPx / this.view.s, ids = [];
      for (const st of this.strokes.values()) if (hitStroke(st, x, y, r)) ids.push(st.id);
      if (ids.length) {
        for (const id of ids) this.strokes.delete(id);
        this.render(); this.onChange();
        this.send({ type: 'erase', sheet: this.sheet, ids });
      }
    }
    // ----- messages distants
    remoteBegin(m) { if (m.sheet !== this.sheet) return; this.live.set(m.id, { id: m.id, color: m.color, size: m.size, pts: [] }); }
    remotePts(m) {
      const st = this.live.get(m.id); if (!st) return;
      this.worldTransform(this.ctx);
      for (const p of m.pts) { st.pts.push(p); const n = st.pts.length; if (n >= 2) drawSegment(this.ctx, st, n - 2); }
    }
    remoteEnd(m) {
      const st = this.live.get(m.id); if (!st) return;
      this.live.delete(m.id);
      if (!st.pts.length) return;
      this.worldTransform(this.ctx); drawTail(this.ctx, st);
      buildPaths(st); this.strokes.set(st.id, st); this.onChange();
    }
    remove(m) { if (m.sheet !== this.sheet) return; for (const id of m.ids) this.strokes.delete(id); this.render(); this.onChange(); }
    restore(m) { if (m.sheet !== this.sheet) return; for (const st of m.strokes) { delete st._paths; this.strokes.set(st.id, st); } this.render(); this.onChange(); }
    // ----- export
    exportPNG(scale = 1.6) {
      if (!this.strokes.size) return null;
      let y0 = Infinity, y1 = -Infinity;
      for (const s of this.strokes.values()) { if (!s._bb) buildPaths(s); y0 = Math.min(y0, s._bb.y0); y1 = Math.max(y1, s._bb.y1); }
      y0 = Math.max(-40, y0 - 30); y1 = y1 + 30;
      const view = { x: 0, y: y0, s: scale };
      const W = Math.round(SHEET_W * scale), H = Math.round((y1 - y0) * scale);
      const c = document.createElement('canvas'); c.width = W; c.height = Math.min(H, 16000);
      const ctx = c.getContext('2d');
      ctx.setTransform(scale, 0, 0, scale, 0, -y0 * scale);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      drawPaper(ctx, view, W, H, { gridColor: '#e3ebf6', plain: true });
      for (const s of this.strokes.values()) drawStroke(ctx, s);
      return c.toDataURL('image/png');
    }
  }

  global.Ink = { Board, SHEET_W, GRID, widthFor, uid };
})(window);
