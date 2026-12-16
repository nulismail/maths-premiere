// Interface PC : énoncés + vérification des réponses + copie manuscrite synchronisée avec le S Pen.
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { esc, math } = Exos;
  function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2200); }

  // ------------------------------------------------------------ exercices (exos.js, commun avec l'appli téléphone)
  const ex = Exos.create({
    nav: $('#nav'), prob: $('#prob'), score: $('#score'), chrono: $('#chrono'), toast: (t) => toast(t),
    onLesson: (l) => { $('#lessonName').textContent = l.name; },
    onDS: (on) => { const b = $('#timerBtn'); b.classList.toggle('run', on); b.textContent = on ? '⏹ Arrêter le DS' : '📝 DS blanc'; },
    welcomeText: 'Pendant un exercice, tu rédiges sur la copie à droite <b>avec ton S Pen</b> (bouton en haut à droite pour connecter le téléphone, <b>✍️ Copie</b> pour l’afficher ou la masquer) et tu tapes tes résultats : ils sont vérifiés tout de suite. <b>📸 Faire corriger ma copie</b> envoie ton manuscrit à Claude pour une correction ligne par ligne.',
    onOpen: (p, opt) => {
      const kind = (opt && opt.kind) || (p ? 'prob' : 'home');
      const t = Exos.texts(p), id = p ? 'p-' + p.id : 'brouillon';
      if (id !== sheetId || !sheetLoaded) openSheet(id, t.title, t.html);
      document.title = `${(opt && opt.title) || t.title} — Maths 1ère`;
      showSheetFor(kind);
    },
  });

  // touches maths sous la case où l'on tape
  const mathbar = document.createElement('div'); mathbar.className = 'mathbar';
  Exos.mathKeys(mathbar, $('#prob'), { inline: true });

  // ------------------------------------------------------------ copie (board + WebSocket)
  let ws = null, pads = 0, sheetId = 'brouillon', sheetLoaded = false, sheetMeta = { title: 'Brouillon', question: '' };
  const tool = { color: '#1d4ed8', size: 3.2, eraser: false };
  const SIZES = [['F', 2.2], ['M', 3.2], ['G', 4.8]]; let sizeIdx = 1;
  let follow = true, phoneVp = null, hover = null;

  const board = new Ink.Board($('#board'), $('#overlay'), {
    send: (m) => send(m),
    onView: () => drawCursor(),
    onChange: () => { $('#emptyHint').classList.toggle('hidden', board.strokes.size > 0 || board.live.size > 0); },
  });
  function send(m) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); }
  function connect() {
    ws = new WebSocket(`ws://${location.host}`);
    ws.onopen = () => { send({ type: 'hello', role: 'pc' }); send({ type: 'open', sheet: sheetId, meta: sheetMeta }); };
    ws.onclose = () => { setPhone(0); setTimeout(connect, 1000); };
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      switch (m.type) {
        case 'sheet': if (m.sheet === sheetId) { board.load(m.sheet, m.strokes); if (!follow || !phoneVp) fitTop(); } break;
        case 'begin': board.remoteBegin(m); $('#emptyHint').classList.add('hidden'); break;
        case 'pts': board.remotePts(m); break;
        case 'end': board.remoteEnd(m); break;
        case 'remove': board.remove(m); break;
        case 'restore': board.restore(m); break;
        case 'viewport': phoneVp = m; if (follow) followPhone(); else drawCursor(); break;
        case 'hover': hover = m; drawCursor(); break;
        case 'hoverOff': hover = null; drawCursor(); break;
        case 'peers': setPhone(m.pads); break;
      }
    };
  }
  function setPhone(n) {
    pads = n;
    const b = $('#phoneBtn');
    b.classList.toggle('on', n > 0); b.classList.toggle('off', n === 0);
    $('#phoneTxt').textContent = n > 0 ? 'S Pen connecté' : 'Téléphone non connecté';
    if (!n) { hover = null; drawCursor(); }
  }
  function openSheet(id, title, question) {
    sheetId = id; sheetLoaded = true; sheetMeta = { title, question };
    $('#sheetName').textContent = '✏️ Copie : ' + title;
    board.load(id, []);
    send({ type: 'open', sheet: id, meta: sheetMeta });
  }
  let needFit = false;
  function fitTop() { if (board.w < 60) { needFit = true; return; } needFit = false; const s = board.w / (Ink.SHEET_W + 40); board.setView(-20, -20, s); }
  new ResizeObserver(() => { if (board.w >= 60 && (needFit || !(board.view.s > 0.05))) { if (follow && phoneVp) followPhone(); else fitTop(); } }).observe($('#canvasWrap'));
  function followPhone() {
    if (!phoneVp || board.w < 60) return;
    const W = board.w, H = board.h, vp = phoneVp;
    const s = Math.min(W / vp.w, H / vp.h) * 0.94;
    board.setView(vp.x + vp.w / 2 - W / (2 * s), vp.y + vp.h / 2 - H / (2 * s), s);
  }
  function setFollow(on) { follow = on; $('#tFollow').classList.toggle('on', on); if (on) followPhone(); }

  // curseur du S Pen (survol) + cadre de la zone visible sur le téléphone
  const cur2 = $('#cursor'), cctx = cur2.getContext('2d');
  function drawCursor() {
    const dpr = board.dpr, W = Math.round(board.w * dpr), H = Math.round(board.h * dpr);
    if (cur2.width !== W || cur2.height !== H) { cur2.width = W; cur2.height = H; }
    cctx.setTransform(1, 0, 0, 1, 0, 0); cctx.clearRect(0, 0, W, H);
    cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (phoneVp && pads) {
      const [x, y] = board.toScreen(phoneVp.x, phoneVp.y);
      cctx.setLineDash([6, 5]); cctx.strokeStyle = 'rgba(37,99,235,.45)'; cctx.lineWidth = 1.5;
      cctx.strokeRect(x, y, phoneVp.w * board.view.s, phoneVp.h * board.view.s); cctx.setLineDash([]);
    }
    if (hover) {
      const [x, y] = board.toScreen(hover.x, hover.y);
      cctx.beginPath();
      if (hover.color === 'eraser') { cctx.arc(x, y, 12 * board.view.s / ((phoneVp && board.w / phoneVp.w) || 1), 0, 7); cctx.strokeStyle = '#64748b'; cctx.lineWidth = 1.5; cctx.stroke(); }
      else { cctx.arc(x, y, 3.5, 0, 7); cctx.fillStyle = hover.color; cctx.fill(); cctx.beginPath(); cctx.arc(x, y, 9, 0, 7); cctx.strokeStyle = 'rgba(37,99,235,.5)'; cctx.lineWidth = 1.5; cctx.stroke(); }
    }
  }

  // dessin au PC (souris / stylet branché au PC)
  const cv = $('#board');
  let penId = null, mode = null, pan = null;
  cv.addEventListener('pointerdown', (e) => {
    if (e.button === 1 || (e.button === 0 && e.altKey) || e.pointerType === 'touch') { pan = { x: e.clientX, y: e.clientY, v: { ...board.view } }; cv.setPointerCapture(e.pointerId); setFollow(false); return; }
    if (penId !== null || (e.button !== 0 && e.button !== 5 && e.button !== 2)) return;
    e.preventDefault(); cv.setPointerCapture(e.pointerId); penId = e.pointerId;
    const erase = tool.eraser || e.button === 5 || e.button === 2 || (e.buttons & 32);
    mode = erase ? 'erase' : 'draw';
    if (erase) board.eraseAt(e.clientX, e.clientY, 10);
    else board.begin(e.clientX, e.clientY, e.pointerType === 'pen' ? e.pressure : 0.5, tool.color, tool.size);
  });
  cv.addEventListener('pointermove', (e) => {
    if (pan) { const s = board.view.s; board.setView(pan.v.x - (e.clientX - pan.x) / s, pan.v.y - (e.clientY - pan.y) / s, s); return; }
    if (e.pointerId !== penId) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of evs.length ? evs : [e]) {
      if (mode === 'draw') board.add(ev.clientX, ev.clientY, e.pointerType === 'pen' ? ev.pressure : 0.5);
      else board.eraseAt(ev.clientX, ev.clientY, 10);
    }
    if (mode === 'draw') { board.flush(); board.predict(e.getPredictedEvents ? e.getPredictedEvents() : null, tool.color, tool.size); }
  });
  const up = (e) => { if (pan) { pan = null; return; } if (e.pointerId !== penId) return; if (mode === 'draw') board.end(); penId = null; mode = null; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('contextmenu', (e) => e.preventDefault());
  cv.addEventListener('wheel', (e) => {
    e.preventDefault(); setFollow(false);
    const v = board.view;
    if (e.ctrlKey) {
      const [wx, wy] = board.toWorld(e.clientX, e.clientY);
      const s = Math.min(6, Math.max(0.25, v.s * Math.exp(-e.deltaY * 0.0015)));
      const r = cv.getBoundingClientRect();
      board.setView(wx - (e.clientX - r.left) / s, wy - (e.clientY - r.top) / s, s);
    } else board.setView(v.x + e.deltaX / v.s, Math.max(-200, v.y + e.deltaY / v.s), v.s);
  }, { passive: false });

  // barre d'outils
  $$('.t.col').forEach((b) => (b.onclick = () => { tool.color = b.dataset.color; tool.eraser = false; $$('.t.col').forEach((x) => x.classList.toggle('on', x === b)); $('#tEraser').classList.remove('on'); }));
  $('#tSize').onclick = () => { sizeIdx = (sizeIdx + 1) % 3; tool.size = SIZES[sizeIdx][1]; $('#tSize').textContent = SIZES[sizeIdx][0]; };
  $('#tEraser').onclick = () => { tool.eraser = !tool.eraser; $('#tEraser').classList.toggle('on', tool.eraser); };
  $('#tUndo').onclick = () => send({ type: 'undo', sheet: sheetId });
  $('#tRedo').onclick = () => send({ type: 'redo', sheet: sheetId });
  $('#tClear').onclick = () => { if (board.strokes.size && confirm('Effacer toute la copie ? (Annuler ↶ reste possible)')) send({ type: 'clear', sheet: sheetId }); };
  $('#tFollow').onclick = () => setFollow(!follow);
  $('#tFit').onclick = () => { setFollow(false); const s = board.w / (Ink.SHEET_W + 40); board.setView(-20, board.view.y, s); };
  const zoom = (k) => { setFollow(false); const v = board.view, cx = v.x + board.w / (2 * v.s), cy = v.y + board.h / (2 * v.s), s = Math.min(6, Math.max(0.25, v.s * k)); board.setView(cx - board.w / (2 * s), cy - board.h / (2 * s), s); };
  $('#tZoomIn').onclick = () => zoom(1.25); $('#tZoomOut').onclick = () => zoom(0.8);
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.ctrlKey && e.key.toLowerCase() === 'z') { e.preventDefault(); send({ type: 'undo', sheet: sheetId }); }
    if (e.ctrlKey && e.key.toLowerCase() === 'y') { e.preventDefault(); send({ type: 'redo', sheet: sheetId }); }
    if (e.key.toLowerCase() === 'e' && !e.ctrlKey) $('#tEraser').click();
  });

  // séparateur redimensionnable
  $('#splitter').addEventListener('pointerdown', (e) => {
    const sp = e.currentTarget; sp.setPointerCapture(e.pointerId);
    const move = (ev) => { const navW = $('#nav').getBoundingClientRect().width; const w = Math.max(320, Math.min(window.innerWidth - navW - 320, ev.clientX - navW)); document.documentElement.style.setProperty('--prob-w', w + 'px'); };
    const stop = () => { sp.removeEventListener('pointermove', move); sp.removeEventListener('pointerup', stop); };
    sp.addEventListener('pointermove', move); sp.addEventListener('pointerup', stop);
  });

  // ------------------------------------------------------------ correction par Claude
  $('#correctBtn').onclick = async () => {
    const png = board.exportPNG();
    if (!png) return toast('Ta copie est vide : écris d\'abord ta rédaction ✍️');
    const { title, statement, solution } = Exos.texts(ex.current);
    const btn = $('#correctBtn'); btn.disabled = true;
    const body = $('#drawerBody'); $('#drawer').classList.remove('hidden');
    body.innerHTML = `<img class="thumb" src="${png}" alt="copie"><div class="spinner"></div><p style="text-align:center;color:var(--muted)">Claude lit ta copie et vérifie chaque calcul… (30 s à 1 min)</p>`;
    try {
      const ex = await (await fetch('api/export', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sheet: sheetId, title, png, statement, solution }) })).json();
      if (!ex.ok) throw new Error('export');
      const base = ex.file.replace(/^copies\//, '').replace(/\.png$/, '');
      const r = await (await fetch('api/correct', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ base }) })).json();
      if (r.ok) { body.innerHTML = `<img class="thumb" src="${png}" alt="copie">` + mdBlock(r.text); math(body); }
      else body.innerHTML = fallbackHtml(png, ex, r);
    } catch (err) {
      body.innerHTML = `<p>⚠ Impossible de joindre le serveur (${esc(err.message)}).</p>`;
    } finally { btn.disabled = false; }
  };
  $('#drawerClose').onclick = () => $('#drawer').classList.add('hidden');
  function fallbackHtml(png, ex, r) {
    const login = r.reason === 'login';
    return `<img class="thumb" src="${png}" alt="copie">
      <p>✅ Copie enregistrée : <b>${esc(ex.file)}</b></p>
      <p><b>Pour la faire corriger maintenant :</b> dans l'appli Claude (la conversation où on a créé ce site), écris simplement :</p>
      <div class="codebox">corrige ma copie</div>
      <p>Claude ouvrira <code>copies/derniere-copie.md</code> et l'image, et te corrigera ligne par ligne.</p>
      ${login ? `<hr><p><b>Correction automatique dans le site (optionnel)</b> : Claude Code est installé mais pas connecté en ligne de commande. Une seule fois, dans PowerShell :</p>
      <div class="codebox">&amp; "${esc(r.cli || 'claude')}"</div><p>puis tape <code>/login</code>, connecte-toi, et quitte avec <code>/exit</code>. Ensuite ce bouton corrigera directement ici.</p>` : ''}
      ${r.reason === 'erreur' ? `<p class="tip">Détail : ${esc(r.detail || '')}</p>` : ''}`;
  }
  function mdBlock(t) {
    const lines = esc(t).split(/\r?\n/);
    let html = '', list = null;
    const inline = (s) => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>').replace(/`([^`]+)`/g, '<code>$1</code>');
    for (const l of lines) {
      const h = /^(#{1,4})\s+(.*)/.exec(l), li = /^\s*(?:[-*•]|\d+[.)])\s+(.*)/.exec(l);
      if (li) { if (!list) { html += '<ul>'; list = true; } html += `<li>${inline(li[1])}</li>`; continue; }
      if (list) { html += '</ul>'; list = null; }
      if (h) html += `<h3>${inline(h[2])}</h3>`;
      else if (l.trim()) html += `<p>${inline(l)}</p>`;
    }
    if (list) html += '</ul>';
    return html;
  }

  // ------------------------------------------------------------ connexion du téléphone
  $('#phoneBtn').onclick = async () => {
    const info = await (await fetch('api/info')).json();
    const usb = info.urls.find((u) => u.kind === 'usb'), others = info.urls.filter((u) => u.kind !== 'usb');
    $('#modalBody').innerHTML = `
      <h2 style="margin-top:0">📱 Utiliser le S25 Ultra comme tablette graphique</h2>
      <p>Ouvre l'adresse dans <b>Chrome</b> sur le téléphone, puis tourne-le en paysage. Ce que tu écris au S Pen apparaît en direct ici.</p>
      <div class="conn">
        <div class="box best"><b>⭐ Par câble USB (le plus fluide)</b>
          <p class="${info.usbDevices.length ? 'ok-dot' : 'ko-dot'}">${info.usbDevices.length ? 'Téléphone détecté, tunnel USB actif' : (info.adb ? 'Aucun téléphone détecté pour l\'instant' : 'adb introuvable')}</p>
          <ol><li>Branche le téléphone en USB.</li><li>Débogage USB activé (comme pour scrcpy) : accepte la fenêtre « Autoriser le débogage ».</li><li>Sur le téléphone, ouvre :</li></ol>
          <span class="url">${esc(usb.url)}</span>
          <p class="tip">Latence minimale, aucun réglage réseau. L'écran reste allumé.</p></div>
        ${others.map((u) => `<div class="box"><b>${esc(u.label)}</b><img src="api/qr?text=${encodeURIComponent(u.url)}" alt="QR"><span class="url">${esc(u.url)}</span>
          ${u.kind === 'wifi' ? '<p class="tip">Téléphone sur le même réseau. Si la page ne charge pas : le pare-feu Windows bloque (ton réseau est en « Public »). Autorise Node.js quand Windows le demande, ou utilise l\'USB.</p>' : '<p class="tip">Si Tailscale est installé et connecté sur le téléphone.</p>'}</div>`).join('')}
      </div>
      <h3>Gestes sur le téléphone</h3>
      <ul>
        <li>✍️ <b>S Pen</b> : écrire (la pression change l'épaisseur). <b>Bouton du S Pen enfoncé</b> = gomme.</li>
        <li>☝️ 1 doigt : se déplacer sur la copie · ✌️ 2 doigts : zoomer · <b>tap à 2 doigts</b> : annuler · tap à 3 doigts : rétablir.</li>
        <li>⛶ plein écran, 📄 affiche l'énoncé, ✋ bloque le défilement au doigt (si ta paume fait bouger la feuille).</li>
        <li>Astuce : menu ⋮ de Chrome → « Ajouter à l'écran d'accueil » : la tablette s'ouvre ensuite en plein écran comme une appli.</li>
        <li>Si le bouton du S Pen ouvre le menu Air Command, désactive-le dans Paramètres → Fonctions avancées → S Pen, ou utilise le bouton ⌫.</li>
      </ul>
      <h3>📚 S'entraîner sans le PC (hors de chez toi)</h3>
      <p>Téléphone branché en USB, ouvre une fois <span class="url">http://localhost:${info.port}/appli.html</span> puis menu ⋮ → <b>📲 Installer l'appli</b>. Ensuite elle marche partout, <b>sans PC ni internet</b> : tous les exercices, la vérification des réponses, une copie S Pen par exercice, et l'envoi de ta copie à l'appli Claude pour la correction.</p>`;
    $('#modal').classList.remove('hidden');
  };
  $('#modalClose').onclick = () => $('#modal').classList.add('hidden');
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') $('#modal').classList.add('hidden'); });
  // ------------------------------------------------------------ menu de gauche et copie : afficher / masquer
  // La copie est affichée pendant les exercices et masquée pendant les cours (plus de place pour lire) ; chaque choix est retenu.
  const PREF = 'derivation-layout-v1';
  let pref = { prob: true, read: false, nav: true };
  try { pref = Object.assign(pref, JSON.parse(localStorage.getItem(PREF)) || {}); } catch { /* */ }
  const savePref = () => { try { localStorage.setItem(PREF, JSON.stringify(pref)); } catch { /* */ } };
  let group = 'read';
  function showSheetFor(kind) {
    group = kind === 'prob' ? 'prob' : 'read';
    document.body.classList.toggle('nosheet', !pref[group]);
    $('#sheetToggle').classList.toggle('on', !!pref[group]);
  }
  $('#sheetToggle').onclick = () => { pref[group] = !pref[group]; savePref(); showSheetFor(group === 'prob' ? 'prob' : 'read'); };
  const applyNav = () => { document.body.classList.toggle('nonav', !pref.nav); $('#navToggle').classList.toggle('on', pref.nav); };
  $('#navToggle').onclick = () => { pref.nav = !pref.nav; savePref(); applyNav(); };
  applyNav();
  $('#brand').onclick = () => ex.home();

  // ------------------------------------------------------------ DS blanc (compte à rebours, géré par exos.js)
  $('#timerBtn').onclick = () => ex.chrono.toggleDS(75);

  // ------------------------------------------------------------ démarrage
  connect();
  ex.route(location.hash, { replace: true });
  window.addEventListener('resize', () => { if (follow && phoneVp) followPhone(); });
})();
