// Saisie sur une copie au téléphone, commune à la tablette du PC (pad.js) et à l'appli autonome (appli.js).
// S Pen : écrire (bouton latéral enfoncé : gomme). Doigts : 1 = défiler, 2 = zoomer,
// tap à 2 doigts = annuler, tap à 3 doigts = rétablir. Rejet de la paume.
(function (global) {
  'use strict';
  // o = { tool: {mode, color, size}, onUndo, onRedo, onHover(x, y) (coordonnées feuille), onHoverOff, onActivity, locked() }
  function attach(canvas, board, o) {
    let penId = null, penMode = null, lastPenTime = 0;
    const eraserRadius = 12;
    const tool = o.tool;

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (o.onActivity) o.onActivity();
      if (e.pointerType === 'touch') return touchDown(e);
      if (penId !== null) return;
      penId = e.pointerId;
      lastPenTime = performance.now();
      cancelTouches();
      try { canvas.setPointerCapture(e.pointerId); } catch { /* */ }
      if (o.onHoverOff) o.onHoverOff();
      const erasing = tool.mode === 'eraser' || (e.buttons & 32) || (e.buttons & 2) || e.button === 5 || e.button === 2;
      if (erasing) { penMode = 'erase'; board.eraseAt(e.clientX, e.clientY, eraserRadius); }
      else { penMode = 'draw'; board.begin(e.clientX, e.clientY, e.pointerType === 'mouse' ? 0.5 : e.pressure, tool.color, tool.size); }
    }, { passive: false });

    canvas.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return touchMove(e);
      if (e.pointerId === penId) {
        lastPenTime = performance.now();
        const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
        const list = evs.length ? evs : [e];
        if (penMode === 'draw') {
          for (const ev of list) board.add(ev.clientX, ev.clientY, e.pointerType === 'mouse' ? 0.5 : ev.pressure);
          board.flush();
          board.predict(e.getPredictedEvents ? e.getPredictedEvents() : null, tool.color, tool.size);
        } else if (penMode === 'erase') {
          for (const ev of list) board.eraseAt(ev.clientX, ev.clientY, eraserRadius);
        }
        return;
      }
      if (e.pointerType === 'pen' && penId === null) { // survol du S Pen
        lastPenTime = performance.now();
        if (o.onHover) queueHover(e.clientX, e.clientY);
      }
    }, { passive: false });

    function penUp(e) {
      if (e.pointerType === 'touch') return touchUp(e);
      if (e.pointerId !== penId) return;
      if (penMode === 'draw') board.end();
      penId = null; penMode = null;
      lastPenTime = performance.now();
    }
    canvas.addEventListener('pointerup', penUp);
    canvas.addEventListener('pointercancel', penUp);
    canvas.addEventListener('pointerleave', (e) => { if (e.pointerType === 'pen' && penId === null && o.onHoverOff) o.onHoverOff(); });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    let hoverQueued = null;
    function queueHover(x, y) {
      const first = !hoverQueued; hoverQueued = [x, y];
      if (first) requestAnimationFrame(() => {
        const [hx, hy] = hoverQueued; hoverQueued = null;
        const [wx, wy] = board.toWorld(hx, hy);
        o.onHover(wx, wy);
      });
    }

    // ---------------------------------------------------------- doigts (défilement / zoom / taps)
    const touches = new Map();
    let gesture = null;
    function cancelTouches() { touches.clear(); gesture = null; }
    function touchDown(e) {
      // rejet de la paume : stylet proche, ou grande surface de contact
      if (performance.now() - lastPenTime < 450 || penId !== null) return;
      if ((e.width || 0) > 40 || (e.height || 0) > 40) return;
      try { canvas.setPointerCapture(e.pointerId); } catch { /* */ }
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
      const n = touches.size;
      gesture = { start: performance.now(), maxN: Math.max(n, gesture ? gesture.maxN : 0), moved: false, base: snapshot() };
    }
    function snapshot() {
      const pts = [...touches.values()];
      const cx = pts.reduce((a, p) => a + p.x, 0) / pts.length, cy = pts.reduce((a, p) => a + p.y, 0) / pts.length;
      const d = pts.length > 1 ? Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) : 0;
      return { cx, cy, d, view: { ...board.view } };
    }
    function touchMove(e) {
      const t = touches.get(e.pointerId); if (!t || !gesture) return;
      t.x = e.clientX; t.y = e.clientY;
      if (Math.hypot(t.x - t.x0, t.y - t.y0) > 10) gesture.moved = true;
      if ((o.locked && o.locked()) || !gesture.moved) return;
      const now = snapshot(), b = gesture.base;
      const r = canvas.getBoundingClientRect();
      let s = b.view.s;
      if (touches.size >= 2 && b.d > 0 && now.d > 0) s = Math.min(8, Math.max(0.35, b.view.s * now.d / b.d));
      // le point de la feuille sous le centre initial reste sous le centre actuel
      const wx = b.view.x + (b.cx - r.left) / b.view.s, wy = b.view.y + (b.cy - r.top) / b.view.s;
      let x = wx - (now.cx - r.left) / s, y = wy - (now.cy - r.top) / s;
      x = Math.max(-400, Math.min(global.Ink.SHEET_W + 400 - board.w / s, x));
      y = Math.max(-200, y);
      board.setView(x, y, s);
    }
    function touchUp(e) {
      if (!touches.has(e.pointerId)) return;
      touches.delete(e.pointerId);
      if (gesture && touches.size === 0) {
        const dt = performance.now() - gesture.start;
        if (!gesture.moved && dt < 320) {
          if (gesture.maxN === 2 && o.onUndo) o.onUndo();
          else if (gesture.maxN === 3 && o.onRedo) o.onRedo();
        }
        gesture = null;
      } else if (gesture) gesture.base = snapshot();
    }

    return { cancel: cancelTouches, get drawing() { return penId !== null; } };
  }

  global.PadInput = { attach };
})(window);
