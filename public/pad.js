// Téléphone = tablette graphique. Stylet : écrit (bouton latéral : gomme). Doigts : 1 = défiler, 2 = zoom.
// Tap à 2 doigts = annuler, tap à 3 doigts = rétablir.
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const statusEl = $('status');
  let ws = null, connected = false;

  const tool = { mode: 'pen', color: '#111827', size: 3.2 };
  const SIZES = [['F', 2.2], ['M', 3.2], ['G', 4.8]];
  let sizeIdx = 1;

  const board = new Ink.Board($('board'), $('overlay'), {
    lowLatency: new URLSearchParams(location.search).has('rapide'),
    send: (m) => send(m),
    onView: () => queueViewport(),
  });

  // ------------------------------------------------------------ WebSocket
  function send(m) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); }
  function connect() {
    ws = new WebSocket(`ws://${location.host}`);
    ws.onopen = () => { connected = true; setStatus(); send({ type: 'hello', role: 'pad' }); queueViewport(); };
    ws.onclose = () => { connected = false; setStatus(); setTimeout(connect, 1000); };
    ws.onerror = () => ws.close();
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      switch (m.type) {
        case 'sheet':
          if (board.cur) board.end();
          board.load(m.sheet, m.strokes);
          showMeta(m.meta, true);
          if (m.sheet !== lastSheet) { lastSheet = m.sheet; board.setView(board.view.x, -20, board.view.s); }
          break;
        case 'meta': showMeta(m.meta, false); break;
        case 'begin': board.remoteBegin(m); break;
        case 'pts': board.remotePts(m); break;
        case 'end': board.remoteEnd(m); break;
        case 'remove': board.remove(m); break;
        case 'restore': board.restore(m); break;
        case 'peers': pcCount = m.pcs; setStatus(); break;
      }
    };
  }
  let pcCount = 0, lastSheet = null, sheetTitle = '';
  function setStatus() {
    statusEl.classList.toggle('ok', connected);
    statusEl.textContent = connected ? (sheetTitle || 'connecté') + (pcCount ? '' : ' · PC absent') : 'déconnecté…';
  }
  function showMeta(meta, opened) {
    if (!meta) return;
    sheetTitle = meta.title || '';
    setStatus();
    const box = $('enonce');
    box.innerHTML = `<h3>${meta.title || ''}</h3>${meta.question || ''}`;
    if (window.renderMathInElement) renderMathInElement(box, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
    if (opened && meta.title) hint('📄 ' + meta.title);
  }

  // viewport -> PC (pour que le PC suive)
  let vpQueued = false;
  function queueViewport() {
    if (vpQueued) return; vpQueued = true;
    requestAnimationFrame(() => {
      vpQueued = false;
      const v = board.view;
      send({ type: 'viewport', x: v.x, y: v.y, w: board.w / v.s, h: board.h / v.s });
    });
  }

  // ------------------------------------------------------------ vue initiale : ~60 % de la largeur de la feuille
  function fit() {
    const units = 620;
    const s = board.w / units;
    board.setView(Math.max(-20, Math.min(board.view.x, Ink.SHEET_W - units + 20)), board.view.y, s);
  }
  setTimeout(fit, 0);
  window.addEventListener('orientationchange', () => setTimeout(fit, 300));

  // ------------------------------------------------------------ stylet + doigts (padinput.js)
  let lockFingers = false;
  PadInput.attach($('board'), board, {
    tool,
    onUndo: () => doUndo(),
    onRedo: () => doRedo(),
    onActivity: () => wake(),
    onHover: (x, y) => send({ type: 'hover', x, y, color: tool.mode === 'eraser' ? 'eraser' : tool.color }),
    onHoverOff: () => send({ type: 'hoverOff' }),
    locked: () => lockFingers,
  });

  // ------------------------------------------------------------ barre d'outils
  function hint(text) { const h = $('hint'); h.textContent = text; h.classList.add('show'); clearTimeout(hint.t); hint.t = setTimeout(() => h.classList.remove('show'), 1400); }
  function doUndo() { send({ type: 'undo', sheet: board.sheet }); hint('↶ Annulé'); }
  function doRedo() { send({ type: 'redo', sheet: board.sheet }); hint('↷ Rétabli'); }
  function onTap(el, fn) { el.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); fn(e); }); }
  function setMode(mode) {
    tool.mode = mode;
    $('pen').classList.toggle('on', mode === 'pen');
    $('eraser').classList.toggle('on', mode === 'eraser');
  }
  onTap($('pen'), () => setMode('pen'));
  onTap($('eraser'), () => setMode(tool.mode === 'eraser' ? 'pen' : 'eraser'));
  document.querySelectorAll('[data-color]').forEach((b) => onTap(b, () => {
    tool.color = b.dataset.color; $('penDot').style.background = tool.color; setMode('pen');
  }));
  onTap($('size'), () => { sizeIdx = (sizeIdx + 1) % SIZES.length; tool.size = SIZES[sizeIdx][1]; $('size').textContent = SIZES[sizeIdx][0]; });
  onTap($('undo'), doUndo);
  onTap($('redo'), doRedo);
  onTap($('down'), () => { const v = board.view; board.setView(v.x, v.y + (board.h / v.s) * 0.8, v.s); });
  onTap($('fit'), () => { fit(); const v = board.view; board.setView(-20, v.y, v.s); });
  onTap($('lock'), () => { lockFingers = !lockFingers; $('lock').classList.toggle('on', lockFingers); hint(lockFingers ? 'Défilement au doigt bloqué' : 'Défilement au doigt actif'); });
  onTap($('doc'), () => $('enonce').classList.toggle('show'));
  onTap($('toggle'), () => $('bar').classList.toggle('hidden'));
  onTap($('full'), async () => {
    try {
      if (!document.fullscreenElement) { await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); try { await screen.orientation.lock('landscape'); } catch { /* */ } }
      else await document.exitFullscreen();
    } catch { hint('Plein écran indisponible'); }
  });
  // l'énoncé : le défiler au doigt
  $('enonce').addEventListener('pointerdown', (e) => e.stopPropagation());

  // ------------------------------------------------------------ écran toujours allumé
  let lock = null;
  async function wake() {
    if (lock || !('wakeLock' in navigator)) return;
    try { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } catch { /* http hors localhost */ }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { lock = null; wake(); } });

  connect();
})();
