// Copies enregistrées sur l'appareil (IndexedDB), sans serveur. Comprend les mêmes messages que le serveur
// (begin / pts / end / erase / clear / undo / redo) et renvoie remove / restore à la copie, comme lui.
(function (global) {
  'use strict';
  const idb = (() => {
    let dbp = null;
    const open = () => dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open('derivation-copies', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('sheets');
      r.onsuccess = () => res(r.result);
      r.onerror = () => { dbp = null; rej(r.error); };
    }));
    const run = async (mode, fn) => {
      const db = await open();
      return new Promise((res, rej) => {
        const t = db.transaction('sheets', mode), req = fn(t.objectStore('sheets'));
        t.oncomplete = () => res(req ? req.result : undefined);
        t.onerror = () => rej(t.error);
      });
    };
    return {
      get: (k) => run('readonly', (s) => s.get(k)),
      set: (k, v) => run('readwrite', (s) => s.put(v, k)),
    };
  })();
  const clean = (k, v) => (k && k[0] === '_' ? undefined : v); // on n'enregistre pas les caches de dessin

  class LocalHub {
    constructor(emit) { this.emit = emit; this.sheets = new Map(); this.pending = new Map(); }
    async open(id) {
      let s = this.sheets.get(id);
      if (!s) {
        s = { id, strokes: new Map(), undo: [], redo: [], timer: 0 };
        try {
          const txt = await idb.get(id);
          if (txt) for (const st of JSON.parse(txt)) s.strokes.set(st.id, st);
        } catch (e) { console.warn('lecture copie', e); }
        if (!this.sheets.has(id)) this.sheets.set(id, s); else s = this.sheets.get(id);
      }
      return [...s.strokes.values()];
    }
    has(id) { const s = this.sheets.get(id); return !!(s && s.strokes.size); }
    persist(s, now) {
      clearTimeout(s.timer);
      const write = () => idb.set(s.id, JSON.stringify([...s.strokes.values()], clean)).catch((e) => console.warn('enregistrement copie', e));
      if (now) return write();
      s.timer = setTimeout(write, 700);
    }
    flushAll() { for (const s of this.sheets.values()) if (s.timer) { clearTimeout(s.timer); s.timer = 0; this.persist(s, true); } }
    pushUndo(s, op) { s.undo.push(op); if (s.undo.length > 300) s.undo.shift(); s.redo.length = 0; }
    handle(m) {
      const s = m.sheet ? this.sheets.get(m.sheet) : null;
      switch (m.type) {
        case 'begin':
          if (s) this.pending.set(m.id, { sheet: s.id, stroke: { id: m.id, color: m.color, size: m.size, pts: [] } });
          break;
        case 'pts': {
          const pd = this.pending.get(m.id); if (!pd) return;
          for (const p of m.pts) pd.stroke.pts.push(p);
          break;
        }
        case 'end': {
          const pd = this.pending.get(m.id); if (!pd) return;
          this.pending.delete(m.id);
          const sh = this.sheets.get(pd.sheet); if (!sh || !pd.stroke.pts.length) return;
          sh.strokes.set(pd.stroke.id, pd.stroke);
          this.pushUndo(sh, { kind: 'add', strokes: [pd.stroke] });
          this.persist(sh);
          break;
        }
        case 'erase': {
          if (!s) return;
          const removed = [];
          for (const id of m.ids || []) { const st = s.strokes.get(id); if (st) { removed.push(st); s.strokes.delete(id); } }
          if (removed.length) { this.pushUndo(s, { kind: 'erase', strokes: removed }); this.persist(s); }
          break;
        }
        case 'clear': {
          if (!s || !s.strokes.size) return;
          const removed = [...s.strokes.values()];
          s.strokes.clear(); this.pushUndo(s, { kind: 'erase', strokes: removed }); this.persist(s);
          this.emit({ type: 'remove', sheet: s.id, ids: removed.map((r) => r.id) });
          break;
        }
        case 'undo': case 'redo': {
          if (!s) return false;
          const from = m.type === 'undo' ? s.undo : s.redo, to = m.type === 'undo' ? s.redo : s.undo;
          const op = from.pop(); if (!op) return false;
          to.push(op);
          const removing = (op.kind === 'add') === (m.type === 'undo');
          if (removing) {
            for (const st of op.strokes) s.strokes.delete(st.id);
            this.emit({ type: 'remove', sheet: s.id, ids: op.strokes.map((x) => x.id) });
          } else {
            for (const st of op.strokes) s.strokes.set(st.id, st);
            this.emit({ type: 'restore', sheet: s.id, strokes: op.strokes });
          }
          this.persist(s);
          return true;
        }
      }
    }
  }

  global.LocalHub = LocalHub;
})(window);
