// Appli téléphone autonome : tous les exercices + vérification + copie au S Pen, sans le PC.
// Les copies et la progression restent sur le téléphone ; l'appli marche hors connexion une fois ouverte via le câble.
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { esc, math } = Exos;
  function toast(t, ms = 2600) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), ms); }

  // ------------------------------------------------------------ copie (enregistrée sur le téléphone)
  const tool = { mode: 'pen', color: '#1d4ed8', size: 3.2 };
  const SIZES = [['F', 2.2], ['M', 3.2], ['G', 4.8]]; let sizeIdx = 1;
  const hub = new LocalHub((m) => { if (m.type === 'remove') board.remove(m); else if (m.type === 'restore') board.restore(m); });
  const board = new Ink.Board($('#board'), $('#overlay'), {
    send: (m) => hub.handle(m),
    onChange: () => $('#emptyHint').classList.toggle('hidden', board.strokes.size > 0 || !!board.cur),
  });
  let lockFingers = false, needFit = true, sheetSeq = 0;
  PadInput.attach($('#board'), board, {
    tool, onUndo: () => undoRedo('undo'), onRedo: () => undoRedo('redo'), onActivity: () => { wake(); $('#emptyHint').classList.add('hidden'); },
    locked: () => lockFingers,
  });
  function undoRedo(kind) {
    const ok = hub.handle({ type: kind, sheet: board.sheet });
    toast(ok ? (kind === 'undo' ? '↶ Annulé' : '↷ Rétabli') : (kind === 'undo' ? 'Rien à annuler' : 'Rien à rétablir'), 1000);
  }
  function fit(keepY = true) {
    if (board.w <= 0) { needFit = true; return; }
    const units = Math.min(Ink.SHEET_W + 40, Math.max(560, board.w / 1.1)); // écriture assez grosse
    const s = board.w / units;
    board.setView(units >= Ink.SHEET_W + 40 ? -20 : -10, keepY ? board.view.y : -20, s);
  }
  new ResizeObserver(() => requestAnimationFrame(() => { if (needFit && board.w > 0) { needFit = false; fit(false); } layoutBar(); })).observe($('#msheet'));

  async function openSheet(id) {
    if (board.cur) board.end();
    const seq = ++sheetSeq;
    const strokes = await hub.open(id);
    if (seq !== sheetSeq) return;
    board.load(id, strokes);
    if (board.w > 0) board.setView(board.view.x, -20, board.view.s); else needFit = true;
  }

  // barre d'outils de la copie
  function setMode(mode) { tool.mode = mode; $('#eraser').classList.toggle('on', mode === 'eraser'); $$('.b.col').forEach((b) => b.classList.toggle('on', mode === 'pen' && b.dataset.color === tool.color)); }
  const tap = (el, fn) => el.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); fn(e); });
  $$('.b.col').forEach((b) => tap(b, () => { tool.color = b.dataset.color; setMode('pen'); }));
  tap($('#size'), () => { sizeIdx = (sizeIdx + 1) % SIZES.length; tool.size = SIZES[sizeIdx][1]; $('#size').textContent = SIZES[sizeIdx][0]; });
  tap($('#eraser'), () => setMode(tool.mode === 'eraser' ? 'pen' : 'eraser'));
  tap($('#undo'), () => undoRedo('undo'));
  tap($('#redo'), () => undoRedo('redo'));
  tap($('#down'), () => { const v = board.view; board.setView(v.x, v.y + (board.h / v.s) * 0.8, v.s); });
  tap($('#fit'), () => fit(true));
  tap($('#lock'), () => { lockFingers = !lockFingers; $('#lock').classList.toggle('on', lockFingers); toast(lockFingers ? 'Défilement au doigt bloqué' : 'Défilement au doigt actif', 1400); });
  tap($('#doc'), () => $('#enonce').classList.toggle('show'));
  tap($('#clear'), () => { if (board.strokes.size && confirm('Effacer toute la copie ? (↶ Annuler reste possible)')) hub.handle({ type: 'clear', sheet: board.sheet }); });
  tap($('#toggle'), () => { $('#bar').classList.toggle('hidden'); layoutBar(); });
  $('#enonce').addEventListener('pointerdown', (e) => e.stopPropagation());
  function layoutBar() { // assez de colonnes pour que la barre tienne en hauteur
    const h = $('#msheet').clientHeight; if (!h) return;
    const n = $$('#bar > .b').filter((b) => b.offsetParent !== null && b.id !== 'toggle').length;
    const perCol = Math.max(3, Math.floor((h - 24 - 40) / 40));
    $('#bar').style.setProperty('--cols', Math.max(1, Math.ceil(n / perCol)));
  }

  // ------------------------------------------------------------ exercices (exos.js, comme sur le PC)
  const ex = Exos.create({
    nav: $('#nav'), prob: $('#prob'), score: $('#score'), chrono: $('#mTimer'), chronoHideIdle: true, toast: (t, ms) => toast(t, ms),
    onLesson: () => {},
    scoreText: (ok, tot) => `✓ ${ok}/${tot}`,
    welcomeText: 'Pendant un exercice, tu rédiges sur la copie <b>avec ton S Pen</b> (◫ ou ✍️ en haut) et tu tapes tes résultats : ils sont vérifiés tout de suite. Tout reste sur ton téléphone et marche <b>sans le PC, même hors connexion</b>. Pour faire corriger ta copie : ⋮ → <b>📤 Faire corriger ma copie</b>.',
    onOpen: (p, opt) => {
      const t = Exos.texts(p), kind = (opt && opt.kind) || (p ? 'prob' : 'home');
      $('#mTitle').textContent = (opt && opt.title) || (p ? p.title : 'Accueil');
      // cours et accueil : toujours la vue « exercices » (lecture) ; en revenant à un exercice, la vue choisie pour les exercices
      if (kind !== 'prob') { if (view !== 'exo') setView('exo', false); } else if (lastKind !== 'prob') setView(defaultView(), false);
      lastKind = kind;
      const en = $('#enonce'); en.innerHTML = `<h3>${esc(t.title)}</h3>${t.html}`; math(en);
      if (p && view === 'copie') en.classList.add('show'); else en.classList.remove('show');
      if (!board.sheet || board.sheet !== (p ? 'p-' + p.id : 'brouillon')) openSheet(p ? 'p-' + p.id : 'brouillon');
      if (!opt || !opt.keepNav) closeNav();
    },
  });

  // ------------------------------------------------------------ vues : 📚 exercices / ◫ les deux / ✍️ copie
  let view = 'exo', lastKind = null;
  const orient = () => (innerWidth > innerHeight ? 'land' : 'port');
  function setView(v, remember = true) {
    view = v;
    document.body.classList.remove('v-exo', 'v-split', 'v-copie'); document.body.classList.add('v-' + v);
    $$('#views button').forEach((b) => b.classList.toggle('on', b.dataset.v === v));
    if (v !== 'copie') $('#enonce').classList.remove('show');
    if (remember) try { localStorage.setItem('appli-view-' + orient(), v); } catch { /* */ }
    requestAnimationFrame(layoutBar);
  }
  const savedView = () => { try { return localStorage.getItem('appli-view-' + orient()); } catch { return null; } };
  const defaultView = () => savedView() || (orient() === 'land' && innerWidth >= 700 ? 'split' : 'exo');
  $$('#views button').forEach((b) => (b.onclick = () => setView(b.dataset.v)));
  let lastOrient = orient();
  addEventListener('resize', () => { if (orient() !== lastOrient && !document.activeElement?.matches('input')) { lastOrient = orient(); setView(defaultView(), false); } });

  // ------------------------------------------------------------ liste (tiroir) et menu ⋮
  function closeNav() { $('#navWrap').classList.add('hidden'); }
  $('#mMenu').onclick = () => { $('#navWrap').classList.remove('hidden'); const on = $('#nav .item.on'); if (on) on.scrollIntoView({ block: 'center' }); };
  $('#navClose').onclick = closeNav;
  $('#navWrap').addEventListener('click', (e) => { if (e.target.id === 'navWrap') closeNav(); });
  $('#mMore').onclick = (e) => { e.stopPropagation(); $('#menu').classList.toggle('hidden'); refreshOffState(); };
  document.addEventListener('click', (e) => { if (!e.target.closest('#menu')) $('#menu').classList.add('hidden'); });
  $('#menu').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $('#menu').classList.add('hidden');
    ({ home: () => ex.home(), calc: () => Calc.toggle(true), theme: () => Theme.pick(), correct: correction, timer: toggleTimer, draft: () => { openSheet('brouillon'); $('#mTitle').textContent = 'Brouillon libre'; setView('copie', false); }, full: fullscreen, install: install, pad: () => { location.href = 'pad'; }, help: help })[b.dataset.act]();
  });

  // ------------------------------------------------------------ clavier maths au-dessus du clavier du téléphone
  const KEYS = [['x', 'x'], ['^', '^'], ['²', '^2'], ['√', 'sqrt(', ')'], ['(', '('], [')', ')'], ['/', '/'], ['×', '*'], ['+', '+'], ['−', '-'], [';', ' ; '], ['=', '='], ['e^', 'e^('], ['ln', 'ln(', ')']];
  const mk = $('#mathkeys');
  mk.innerHTML = KEYS.map(([l], i) => `<button data-i="${i}">${l}</button>`).join('') + '<button class="go" data-go="1">Vérifier ↵</button>';
  let activeInput = null, hideT = 0;
  mk.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('button'); e.preventDefault(); if (!b || !activeInput) return;
    const inp = activeInput;
    if (b.dataset.go) { inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return; }
    const [, ins, close] = KEYS[Number(b.dataset.i)];
    const s0 = inp.selectionStart ?? inp.value.length, s1 = inp.selectionEnd ?? s0;
    inp.setRangeText(ins + (close || ''), s0, s1, 'end');
    if (close) inp.setSelectionRange(s0 + ins.length, s0 + ins.length);
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.focus();
  });
  $('#prob').addEventListener('focusin', (e) => {
    if (!e.target.matches('.ans input')) return;
    activeInput = e.target; clearTimeout(hideT); mk.classList.remove('hidden');
    setTimeout(() => activeInput && activeInput.scrollIntoView({ block: 'center', behavior: 'smooth' }), 350);
  });
  $('#prob').addEventListener('focusout', () => { hideT = setTimeout(() => { if (!document.activeElement?.matches('.ans input')) { mk.classList.add('hidden'); activeInput = null; } }, 200); });

  // ------------------------------------------------------------ correction : partager la copie vers l'appli Claude, le PC, ou l'enregistrer
  let pcOk = false;
  async function checkPC() {
    try {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 2500);
      const r = await fetch('api/info', { cache: 'no-store', signal: ctl.signal }); clearTimeout(t);
      pcOk = r.ok;
    } catch { pcOk = false; }
    $('#menu [data-act="pad"]').classList.toggle('hidden', !pcOk);
    return pcOk;
  }
  function prompted(t) {
    return `Corrige ma copie de maths (1ère spécialité, chapitre Dérivation), écrite au stylet (image jointe).\n` +
      `Vérifie chaque ligne de calcul : pour chaque erreur, cite la ligne, dis ce qui est faux et pourquoi, et donne la bonne étape. ` +
      `Signale les justifications manquantes et ce qui est juste. Si un passage est illisible, dis-le. Termine par une note sur 10 et 2 conseils pour le DS.\n\n` +
      `Exercice : ${t.title}\n\nÉnoncé :\n${t.statement}\n\nCorrigé de référence (pour toi, ne le recopie pas) :\n${t.solution || '(aucun)'}`;
  }
  async function correction() {
    if (board.cur) board.end();
    const png = board.exportPNG();
    if (!png) return toast('Ta copie est vide : écris d\'abord ta rédaction ✍️');
    const t = Exos.texts(ex.current), text = prompted(t);
    const blob = await (await fetch(png)).blob();
    const d = new Date(), z = (n) => String(n).padStart(2, '0');
    const fname = `copie_${(ex.current ? ex.current.id : 'brouillon')}_${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}_${z(d.getHours())}h${z(d.getMinutes())}.png`;
    const file = new File([blob], fname, { type: 'image/png' });
    const canShare = !!(navigator.canShare && navigator.canShare({ files: [file] }));
    await checkPC();
    $('#modalBody').innerHTML = `
      <h3 style="margin:0 0 6px">📤 Faire corriger ma copie</h3>
      <img class="thumb" src="${png}" alt="copie">
      <div class="acts">
        ${canShare ? '<button class="primary" data-a="share">📤 Envoyer à l\'appli Claude (image + consigne)</button>' : ''}
        <button data-a="copy">📋 Copier la consigne (énoncé + corrigé) pour la coller dans Claude</button>
        <button data-a="save">💾 Enregistrer l'image dans le téléphone</button>
        ${pcOk ? '<button data-a="pc">🖥 Envoyer au PC (puis dis « corrige ma copie » à Claude sur le PC)</button>' : ''}
      </div>
      <p class="tip" style="margin:0">Dans l'appli Claude : si seule l'image arrive, colle la consigne copiée (📋) dans le message.</p>`;
    $('#modal').classList.remove('hidden');
    $('#modalBody').onclick = async (e) => {
      const a = e.target.closest('button')?.dataset.a; if (!a) return;
      try {
        if (a === 'share') {
          try { await navigator.clipboard.writeText(text); } catch { /* */ }
          await navigator.share({ files: [file], title: 'Copie à corriger : ' + t.title, text });
        } else if (a === 'copy') {
          await navigator.clipboard.writeText(text); toast('📋 Consigne copiée : colle-la dans Claude avec l\'image');
        } else if (a === 'save') {
          const l = document.createElement('a'); l.href = png; l.download = fname; document.body.appendChild(l); l.click(); l.remove();
          toast('💾 Image enregistrée (dossier Téléchargements)');
        } else if (a === 'pc') {
          const r = await (await fetch('api/export', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sheet: board.sheet, title: t.title, png, statement: t.statement, solution: t.solution }) })).json();
          if (!r.ok) throw new Error('le PC a refusé');
          toast('✅ Copie envoyée au PC : dis « corrige ma copie » à Claude', 4000);
        }
      } catch (err) { if (err && err.name !== 'AbortError') toast('⚠ ' + (err.message || 'Échec')); }
    };
  }
  $('#modalClose').onclick = () => $('#modal').classList.add('hidden');
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') $('#modal').classList.add('hidden'); });

  function help() {
    $('#modalBody').innerHTML = `
      <h3 style="margin-top:0">❔ Aide</h3>
      <ul>
        <li><b>☰</b> menu : cours et exercices de la leçon · <b>📚 / ◫ / ✍️</b> : énoncé seul, les deux côte à côte, copie seule.</li>
        <li>📖 <b>Cours</b> : lis section par section, manipule les graphiques (glisse le doigt dessus) et réussis les « À toi ». Puis « J'ai compris » pour passer à la suite.</li>
        <li>✍️ <b>S Pen</b> : écrire (la pression change l'épaisseur). <b>Bouton du S Pen enfoncé</b> = gomme.</li>
        <li>☝️ 1 doigt : se déplacer sur la copie · ✌️ 2 doigts : zoomer · <b>tap à 2 doigts</b> : annuler · tap à 3 doigts : rétablir.</li>
        <li>📄 (en mode copie seule) affiche l'énoncé par-dessus la copie · ✋ bloque le défilement au doigt.</li>
        <li>🧮 <b>Calculatrice</b> scientifique (calcul, tableau de valeurs, graphique). Le badge de chaque exercice dit si elle est <b>autorisée ou interdite</b>.</li>
        <li>Pour taper les réponses : la barre de touches <code>x ^ ² √ ( ) /</code> apparaît au-dessus du clavier.</li>
        <li>Chaque exercice a sa propre copie, enregistrée sur le téléphone. Ta progression aussi.</li>
        <li><b>Hors connexion</b> : ouvre le site une fois avec internet, puis ⋮ → 📲 Installer l'appli. Ensuite elle marche partout, même sans internet.</li>
      </ul>`;
    $('#modal').classList.remove('hidden');
  }

  // ------------------------------------------------------------ DS blanc (compte à rebours, géré par exos.js)
  const toggleTimer = () => ex.chrono.toggleDS(75);

  // ------------------------------------------------------------ plein écran, écran allumé, installation, hors connexion
  async function fullscreen() {
    try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); else await document.exitFullscreen(); }
    catch { toast('Plein écran indisponible'); }
  }
  let wl = null;
  async function wake() {
    if (wl || !('wakeLock' in navigator)) return;
    try { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); } catch { /* */ }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') hub.flushAll(); else { wl = null; checkPC(); } });
  addEventListener('pagehide', () => hub.flushAll());

  let installEvt = null;
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; $('#menu [data-act="install"]').classList.remove('hidden'); });
  async function install() { if (!installEvt) return toast('Menu ⋮ de Chrome → « Ajouter à l\'écran d\'accueil »'); installEvt.prompt(); await installEvt.userChoice; installEvt = null; $('#menu [data-act="install"]').classList.add('hidden'); }

  let offline = 'unknown';
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { offline = 'ok'; refreshOffState(); }).catch(() => { offline = 'ko'; refreshOffState(); });
  } else offline = 'insecure';
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  function refreshOffState() {
    $('#offState').innerHTML = (offline === 'ok' ? '✅ Disponible hors connexion (sans PC ni internet).'
      : offline === 'insecure' ? '⚠ Hors connexion impossible par cette adresse : ouvre l\'appli via le câble USB (<b>localhost:8770/appli.html</b>) une fois.'
      : '… préparation du mode hors connexion') + (pcOk ? '<br>🖥 PC relié.' : '<br>📴 PC non relié : tout marche quand même.');
  }

  // ------------------------------------------------------------ démarrage
  setView(defaultView(), false);
  ex.route(location.hash, { replace: true });
  checkPC();
  window.appli = { board, hub, ex }; // pour le débogage
})();
