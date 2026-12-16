// Partie « exercices », commune au PC (app.js) et à l'appli téléphone (appli.js) :
// liste des problèmes, énoncés, saisie + vérification des réponses, indices, corrections, progression.
(function (global) {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const KX = { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false };
  // **gras** ; dans les formules $…$, < et > sont protégés (sinon « $-2<k<2$ » serait lu comme une balise HTML)
  const md = (s) => String(s || '')
    .replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, (m) => m.replace(/</g, '&lt;').replace(/>/g, '&gt;'))
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const math = (el) => { if (global.renderMathInElement) global.renderMathInElement(el, KX); };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const KEY = 'derivation-progress-v1', LKEY = 'derivation-lesson', TKEY = 'derivation-times-v1';
  const autoAns = (a) => a.type !== 'free';
  const SYM = { '+': '+', '-': '−', u: '↗', d: '↘' };

  // Badges : calculatrice (chaque exercice) et type d'exercice (application / problème guidé ou non)
  const calcBadge = (p) => (p.calc ? '<button class="badge calc yes" data-calc title="Ouvrir la calculatrice">🧮 Calculatrice autorisée</button>' : '<span class="badge calc no" title="Comme au DS : à faire sans calculatrice">🚫 Calculatrice interdite</span>');
  const KINDS = { app: ['✏️ Application', 'app'], pb: ['🧩 Problème guidé', 'pb'], open: ['🔥 Problème non guidé', 'open'] };
  const kindBadge = (p) => (KINDS[p.kind] ? `<span class="badge kind ${KINDS[p.kind][1]}">${KINDS[p.kind][0]}</span>` : '');
  const KICON = { app: '', pb: '🧩 ', open: '🔥 ' };
  // Les propositions d'un QCM sont mélangées (toujours dans le même ordre pour un même exercice) : la place ne donne aucun indice.
  function order(n, key) {
    let h = 2166136261; for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
    const a = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { h = (Math.imul(h ^ (h >>> 15), 2246822519) + i) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // Barre de touches maths (x ^ ² √ …), commune à l'appli et au PC. opt.inline : placée sous la case active (PC) ; sinon en bas de l'écran (téléphone).
  const KEYS = [['x', 'x'], ['^', '^'], ['²', '^2'], ['√', 'sqrt(', ')'], ['(', '('], [')', ')'], ['/', '/'], ['×', '*'], ['+', '+'], ['−', '-'], [';', ' ; '], ['=', '='], ['e^', 'e^('], ['ln', 'ln(', ')']];
  const TIPS = { '²': 'Au carré (^2)', '^': 'Puissance', '√': 'Racine carrée : sélectionne un morceau pour le mettre sous la racine', '/': 'Fraction : mets des parenthèses, (2x+1)/(x-3)', ';': 'Séparer plusieurs valeurs' };
  function mathKeys(mk, prob, opt) {
    const inline = !!(opt && opt.inline);
    mk.innerHTML = KEYS.map(([l], i) => `<button type="button" tabindex="-1" data-i="${i}"${TIPS[l] ? ` title="${TIPS[l]}"` : ''}>${l}</button>`).join('') + '<button type="button" tabindex="-1" class="go" data-go="1">Vérifier ↵</button>';
    let active = null, hideT = 0;
    mk.addEventListener('pointerdown', (e) => {
      const b = e.target.closest('button'); e.preventDefault(); if (!b || !active) return;
      const inp = active;
      if (b.dataset.go) { inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return; }
      const [, ins, close] = KEYS[Number(b.dataset.i)];
      const s0 = inp.selectionStart ?? inp.value.length, s1 = inp.selectionEnd ?? s0, sel = close ? inp.value.slice(s0, s1) : '';
      inp.setRangeText(ins + sel + (close || ''), s0, s1, 'end');
      if (close && !sel) inp.setSelectionRange(s0 + ins.length, s0 + ins.length);
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.focus();
    });
    mk.addEventListener('mousedown', (e) => e.preventDefault()); // la case garde le curseur
    prob.addEventListener('focusin', (e) => {
      if (!e.target.matches('.ans input')) return;
      active = e.target; clearTimeout(hideT); mk.classList.remove('hidden');
      if (inline) { const box = active.closest('.ans'); if (mk.parentNode !== box) box.insertBefore(mk, $('.preview', box)); } // avant l'aperçu : la barre ne bouge pas pendant la saisie
      else setTimeout(() => active && active.scrollIntoView({ block: 'center', behavior: 'smooth' }), 350);
    });
    if (!inline) prob.addEventListener('focusout', () => { hideT = setTimeout(() => { if (!document.activeElement?.matches('.ans input')) { mk.classList.add('hidden'); active = null; } }, 200); });
  }

  // Textes d'un problème pour la copie / la correction.
  function texts(p) {
    if (!p) return { title: 'Brouillon libre', statement: 'Brouillon libre (exercice du manuel, énoncé non fourni : corrige les calculs visibles).', solution: '', html: '<p>Feuille libre : entraîne-toi sur les exercices du manuel.</p>' };
    return {
      title: p.title,
      statement: `(${p.calc ? 'Calculatrice autorisée' : 'Calculatrice interdite'})\n${plain(p.intro)}\n` + p.qs.map((q, i) => `Q${i + 1}. ${plain(q.q)}`).join('\n'),
      solution: p.qs.map((q, i) => `Q${i + 1} : ${plain(q.sol)}`).join('\n'),
      html: `<div>${md(p.intro)}</div><ol>${p.qs.map((q) => `<li>${md(q.q)}</li>`).join('')}</ol>`,
    };
  }

  const fmt = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  // o = { nav, prob, score, chrono (élément), welcomeText, scoreText(ok, tot), toast(texte, ms), onOpen(problème | null, {keepNav}), onLesson(leçon), onDS(actif) }
  function create(o) {
    const P = global.PROBLEMS, CATS = global.CATEGORIES;
    const LESSONS = global.LESSONS && global.LESSONS.length ? global.LESSONS : [{ id: 'all', name: 'Exercices', short: 'Exercices', icon: '📚', desc: '' }];
    const byId = Object.fromEntries(P.map((p) => [p.id, p]));
    const catById = Object.fromEntries(CATS.map((c) => [c.id, c]));
    const lessonOf = (p) => (catById[p.cat] && catById[p.cat].lesson) || LESSONS[0].id;
    const catsOf = (lid) => CATS.filter((c) => (c.lesson || LESSONS[0].id) === lid);
    const probsOf = (lid) => P.filter((p) => lessonOf(p) === lid);
    const toast = (t, ms) => { if (o.toast) o.toast(t, ms); };
    let prog = {};
    try { prog = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { prog = {}; }
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(prog)); } catch { /* stockage plein */ } };
    function stats(p) {
      let tot = 0, ok = 0;
      p.qs.forEach((q, qi) => (q.ans || []).forEach((a, ai) => { if (!autoAns(a)) return; tot++; if (prog[p.id]?.[`${qi}.${ai}`]?.s === 'ok') ok++; }));
      return { tot, ok };
    }

    // ---------------------------------------------------------- leçon courante
    let lesson = null;
    try { lesson = localStorage.getItem(LKEY); } catch { /* */ }
    if (!LESSONS.some((l) => l.id === lesson)) lesson = LESSONS.some((l) => l.id === 'ch4') ? 'ch4' : LESSONS[0].id;
    const curLesson = () => LESSONS.find((l) => l.id === lesson);
    document.documentElement.dataset.lesson = lesson;
    function setLesson(lid) {
      if (lid === lesson || !LESSONS.some((l) => l.id === lid)) return;
      lesson = lid;
      document.documentElement.dataset.lesson = lid;
      try { localStorage.setItem(LKEY, lid); } catch { /* */ }
      if (o.onLesson) o.onLesson(curLesson());
    }

    // ---------------------------------------------------------- chrono : temps passé sur l'exercice + mode DS (compte à rebours)
    let times = {};
    try { times = JSON.parse(localStorage.getItem(TKEY)) || {}; } catch { times = {}; }
    const target = (p) => (p.time || { 1: 8, 2: 12, 3: 20 }[p.level] || 12) * 60000;
    const chrono = {
      pid: null, acc: 0, since: 0, running: false, done: false, autoPaused: false,
      ds: null, // { endAt, min, timer }
      elapsed() { return this.acc + (this.running ? Date.now() - this.since : 0); },
      start(p) {
        this.pid = p ? p.id : null; this.acc = 0; this.done = false; this.autoPaused = false;
        this.running = !!p; this.since = Date.now(); this.render();
      },
      pause() { if (!this.running) return; this.acc = this.elapsed(); this.running = false; this.render(); },
      resume() { if (this.running || !this.pid || this.done) return; this.since = Date.now(); this.running = true; this.render(); },
      toggle() { if (this.running) this.pause(); else this.resume(); },
      finish(p) {
        if (this.pid !== p.id || this.done) return;
        const t = this.elapsed(); this.pause(); this.done = true;
        const r = times[p.id] || { best: 0, n: 0 };
        const rec = !r.best || t < r.best;
        times[p.id] = { best: rec ? t : r.best, last: t, n: (r.n || 0) + 1 };
        try { localStorage.setItem(TKEY, JSON.stringify(times)); } catch { /* */ }
        const tg = target(p);
        toast(`🏁 Exercice fini en ${fmt(t)} (objectif ${Math.round(tg / 60000)} min)${rec && r.best ? ' — nouveau record !' : ''}${t > tg ? ' : encore un peu lent pour le DS.' : ' 👍'}`, 4500);
        this.render(); refreshTimeBadge(p);
      },
      render() {
        const el = o.chrono; if (!el) return;
        el.classList.remove('hidden', 'over', 'pause', 'ds', 'fin');
        if (this.ds) {
          const left = Math.max(0, this.ds.endAt - Date.now());
          el.textContent = left ? `⏱ DS ${fmt(left)}` : '⏱ DS terminé';
          el.classList.add('ds'); if (left < 5 * 60000) el.classList.add('over');
          el.title = 'Mode DS : temps restant (clique pour arrêter)';
          return;
        }
        if (!this.pid) { el.textContent = '⏱'; el.classList.add('pause'); el.title = 'Chronomètre : ouvre un exercice'; if (o.chronoHideIdle) el.classList.add('hidden'); return; }
        const p = byId[this.pid], t = this.elapsed(), tg = target(p);
        el.textContent = `${this.done ? '🏁' : this.running ? '⏱' : '⏸'} ${fmt(t)}`;
        if (t > tg) el.classList.add('over');
        if (!this.running && !this.done) el.classList.add('pause');
        if (this.done) el.classList.add('fin');
        el.title = this.done ? 'Exercice fini' : this.running ? `Temps sur l'exercice (objectif ${Math.round(tg / 60000)} min) — clique pour mettre en pause` : 'En pause — clique pour reprendre';
      },
      startDS(min) {
        min = Number(min) || 75;
        this.stopDS(true);
        this.ds = { min, endAt: Date.now() + min * 60000 };
        this.ds.timer = setInterval(() => {
          this.render();
          if (this.ds && Date.now() >= this.ds.endAt) {
            clearInterval(this.ds.timer); this.ds.timer = 0;
            toast('⏰ Temps écoulé ! Pose le stylo et fais corriger ta copie.', 6000);
            if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 300]);
          }
        }, 1000);
        toast(`⏱ DS blanc lancé : ${min} min. Calculatrice interdite, rédige comme le jour J.`, 3500);
        rule(); this.render(); if (o.onDS) o.onDS(true);
      },
      stopDS(silent) {
        if (!this.ds) return;
        clearInterval(this.ds.timer); this.ds = null; rule();
        if (!silent) { toast('Mode DS arrêté'); this.render(); if (o.onDS) o.onDS(false); }
      },
      toggleDS(defMin) {
        if (this.ds) { this.stopDS(); return; }
        const min = Number(prompt('Durée du DS blanc (minutes) ?\nTon prof : 75 min pour un DS, 25 min pour une évaluation formative.', String(defMin || 75)));
        if (min > 0) this.startDS(min);
      },
    };
    setInterval(() => { if (chrono.running && !chrono.ds) chrono.render(); }, 1000);
    if (o.chrono) o.chrono.addEventListener('click', () => {
      if (chrono.ds) { if (confirm('Arrêter le mode DS ?')) chrono.stopDS(); return; }
      if (chrono.done) { toast('Exercice déjà fini : ↺ Refaire pour relancer le chrono'); return; }
      chrono.toggle(); toast(chrono.running ? '⏱ Chrono relancé' : '⏸ Chrono en pause', 1200);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') { if (chrono.running) { chrono.pause(); chrono.autoPaused = true; } }
      else if (chrono.autoPaused) { chrono.autoPaused = false; chrono.resume(); }
    });
    const rule = () => { if (global.Calc) global.Calc.setRule(cur, !!chrono.ds); }; // calculatrice autorisée ou non
    function timeBadge(p) {
      const r = times[p.id], tg = Math.round(target(p) / 60000);
      return `⏱ objectif ${tg} min${r && r.best ? ` · record ${fmt(r.best)}` : ''}`;
    }
    function refreshTimeBadge(p) { const b = $('.badge.time', o.prob); if (b && cur === p) b.textContent = timeBadge(p); }

    // ---------------------------------------------------------- cours (cours.js + cours-*.js)
    const COURSES = global.COURSES || {};
    const C = global.Cours || { isRead: () => false, readCount: () => 0, TAGS: {}, render: () => {} };
    const secsOf = (lid) => COURSES[lid] || [];
    const secById = {}, courseFor = {}; // courseFor : exercice → section de cours qui y renvoie
    Object.values(COURSES).forEach((list) => list.forEach((s) => {
      secById[s.id] = s;
      s.blocks.forEach((b) => { if (b.t === 'go') b.ids.forEach((id) => { if (!courseFor[id]) courseFor[id] = s; }); });
    }));
    const tagCls = (s) => 't-' + (C.TAGS[s.tag || 'Essentiel'] || 'core');
    function quizState(sec) {
      let ok = 0, tot = 0;
      sec.blocks.forEach((b, j) => {
        if (b.t !== 'quiz') return;
        tot++;
        const pr = prog[`${sec.id}.q${j}`];
        if ((b.ans || []).every((a, ai) => !autoAns(a) || pr?.[`0.${ai}`]?.s === 'ok')) ok++;
      });
      return { ok, tot };
    }
    function lessonStats(lid) {
      let ok = 0, tot = 0, done = 0;
      const list = probsOf(lid);
      list.forEach((p) => { const s = stats(p); ok += s.ok; tot += s.tot; if (s.tot && s.ok === s.tot) done++; });
      const secs = secsOf(lid);
      return { ok, tot, done, n: list.length, read: C.readCount(secs), secs: secs.length };
    }

    // ---------------------------------------------------------- dernière activité + adresse (#…) de la page
    const LAST = 'derivation-last-v1';
    let last = null;
    try { last = JSON.parse(localStorage.getItem(LAST)); } catch { last = null; }
    const remember = (kind, id) => { last = { kind, id }; try { localStorage.setItem(LAST, JSON.stringify(last)); } catch { /* */ } };
    let view = 'home', cur = null, curSec = null;
    function setHash(h, opt) {
      if ((location.hash || '').slice(1) === h) return;
      const url = h ? '#' + h : location.pathname + location.search;
      if (opt && opt.replace) history.replaceState(null, '', url); else history.pushState(null, '', url);
    }
    // #k3-tangente → cours · #g1 → exercice · #L-ch3 / #L-ch3-exos → sommaire d'une leçon · rien → accueil
    function route(hash, opt) {
      const h = decodeURIComponent(String(hash == null ? location.hash : hash).replace(/^#/, ''));
      if (byId[h]) return open(h, opt);
      if (secById[h]) return openCours(h, opt);
      const m = /^L-([a-z0-9]+)(?:-(cours|exos))?$/i.exec(h);
      if (m && LESSONS.some((l) => l.id === m[1])) return lessonHome(m[1], m[2], opt);
      return home(opt);
    }
    global.addEventListener('popstate', () => route(location.hash, { replace: true }));
    const bindGo = (root) => $$('[data-go]', root).forEach((b) => (b.onclick = (e) => { e.stopPropagation(); route(b.dataset.go); }));

    // ---------------------------------------------------------- navigation (colonne de gauche / tiroir du téléphone)
    function lessonTabs() {
      return `<div class="ltabs">${LESSONS.map((l) => `<button class="ltab${l.id === lesson ? ' on' : ''}" data-l="${l.id}"><span>${l.icon}</span> ${esc(l.short || l.name)}</button>`).join('')}</div>`;
    }
    function bindTabs(root) {
      $$('.ltab', root).forEach((b) => (b.onclick = () => lessonHome(b.dataset.l, null, { keepNav: root === o.nav })));
    }
    function renderNav() {
      const nav = o.nav, L = curLesson(), secs = secsOf(lesson), st = lessonStats(lesson);
      nav.innerHTML = lessonTabs() + `<div class="nsec">
        <button class="item nlink${view === 'home' ? ' on' : ''}" data-nav="home"><span class="ic">🏠</span><span class="tt">Accueil</span></button>
        <button class="item nlink${view === 'lesson' ? ' on' : ''}" data-nav="lesson"><span class="ic">${L.icon}</span><span class="tt">Sommaire · ${esc(L.name)}</span></button></div>`;
      if (secs.length) {
        const box = document.createElement('div'); box.className = 'cat ncours';
        box.innerHTML = `<h4>📖 Cours <span class="cnt">${st.read}/${st.secs}</span></h4>`;
        secs.forEach((s, i) => {
          const r = C.isRead(s.id), q = quizState(s);
          const b = document.createElement('button');
          b.className = `item citem${r ? ' read' : q.ok ? ' part' : ''}${view === 'cours' && curSec === s ? ' on' : ''}`;
          b.innerHTML = `<span class="dot">${r ? '✓' : i + 1}</span><span class="tt">${esc(s.title)}</span>${s.tag && s.tag !== 'Essentiel' ? `<span class="ntag ${tagCls(s)}">${esc(s.tag === 'Aller plus loin' ? 'Plus' : s.tag)}</span>` : ''}`;
          b.onclick = () => openCours(s.id);
          box.appendChild(b);
        });
        nav.appendChild(box);
      }
      const head = document.createElement('h4'); head.className = 'nh';
      head.innerHTML = `✏️ Exercices <span class="cnt">${st.ok}/${st.tot}</span>`;
      nav.appendChild(head);
      for (const c of catsOf(lesson)) {
        const list = P.filter((p) => p.cat === c.id);
        const sec = document.createElement('div'); sec.className = 'cat';
        sec.innerHTML = `<h4>${c.icon} ${c.name}</h4>`;
        for (const p of list) {
          const s = stats(p);
          const b = document.createElement('button');
          b.className = 'item' + (view === 'prob' && cur && cur.id === p.id ? ' on' : '');
          b.innerHTML = `<span class="tt">${KICON[p.kind] || ''}${esc(p.title)}${p.calc ? ' <i class="ncalc" title="Calculatrice autorisée">🧮</i>' : ''}</span><span class="lv">${'★'.repeat(p.level)}</span><span class="pg ${s.ok === s.tot && s.tot ? 'full' : ''}">${s.ok}/${s.tot}</span>`;
          b.onclick = () => open(p.id);
          sec.appendChild(b);
        }
        nav.appendChild(sec);
      }
      $$('[data-nav]', nav).forEach((b) => (b.onclick = () => (b.dataset.nav === 'home' ? home() : lessonHome(lesson))));
      bindTabs(nav);
      const on = $('.ltab.on', nav); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (o.score) { o.score.textContent = o.scoreText ? o.scoreText(st.ok, st.tot) : `${st.ok}/${st.tot} réponses justes`; o.score.title = `Réponses justes — ${L.name}`; }
    }
    function done(kind, title, opt) {
      rule();
      o.prob.scrollTop = 0;
      renderNav();
      if (o.onOpen) o.onOpen(null, Object.assign({ kind, title }, opt || {}));
    }

    // ---------------------------------------------------------- accueil (tableau de bord)
    function lessonCard(L) {
      const s = lessonStats(L.id), secs = secsOf(L.id);
      const pc = s.secs ? Math.round((100 * s.read) / s.secs) : 0, pe = s.tot ? Math.round((100 * s.ok) / s.tot) : 0;
      const next = secs.find((x) => !C.isRead(x.id));
      const go = s.secs ? `<button class="primary" data-go="${next ? next.id : 'L-' + L.id}">${!s.read ? '▶ Commencer le cours' : next ? '▶ Continuer le cours' : '📖 Revoir le cours'}</button>` : '';
      return `<article class="lcard c-${L.color || 'blue'}" data-l="${L.id}">
        <div class="lchead"><span class="licon">${L.icon}</span><div><b>${esc(L.name)}</b><small>${esc(L.short || '')}</small></div></div>
        <p>${esc(L.desc || '')}</p>
        ${s.secs ? `<div class="meter"><span>📖 Cours</span><i><u style="width:${pc}%"></u></i><em>${s.read}/${s.secs}</em></div>` : ''}
        <div class="meter"><span>✏️ Exercices</span><i><u style="width:${pe}%"></u></i><em>${pe} %</em></div>
        <div class="lbtns">${go}<button class="ghost" data-go="L-${L.id}-exos">✏️ Exercices</button></div>
      </article>`;
    }
    // recherche : numéro du manuel, page ou mot (Lecons.search) ; only = leçon affichée, ou null pour tout le site
    let lastQ = '';
    const searchBox = (where) => `<div class="sbox"><input type="search" class="sq" autocomplete="off" enterkeyhint="search" aria-label="Rechercher un exercice" placeholder="🔎 N° du manuel, page ou mot${where}" value="${esc(lastQ).replace(/"/g, '&quot;')}"><div class="sres" aria-live="polite"></div></div>`;
    function bindSearch(only) {
      const q = $('.sq', o.prob), res = $('.sres', o.prob); if (!q) return;
      const show = () => {
        lastQ = q.value;
        if (!q.value.trim()) { res.innerHTML = ''; return; }
        const r = global.Lecons.search(q.value, only), list = r.list.slice(0, 30), n = r.list.length;
        const what = r.num == null ? '' : ` pour ${r.page ? 'la page' : 'le n°'} ${r.num}`;
        const head = !n ? `Aucun exercice trouvé${what}.` : r.near ? `Rien${what}. Les plus proches :` : `${n} exercice${n > 1 ? 's' : ''}${what}`;
        res.innerHTML = `<p class="tip">${head}</p>` + list.map((p) => {
          const s = stats(p), L = LESSONS.find((l) => l.id === lessonOf(p));
          return `<button class="item" data-go="${p.id}"><span class="tt">${KICON[p.kind] || ''}${esc(p.title)}<small>${esc(L.short || L.name)} · ${esc(p.ref || '')}</small></span><span class="pg ${s.tot && s.ok === s.tot ? 'full' : ''}">${s.ok}/${s.tot}</span></button>`;
        }).join('');
        bindGo(res);
      };
      q.oninput = show;
      q.onkeydown = (e) => { if (e.key === 'Enter') q.blur(); };
      show();
    }
    function home(opt) {
      cur = null; curSec = null; view = 'home';
      chrono.start(null);
      setHash('', opt);
      let resume = '';
      if (last) {
        const s = last.kind === 'cours' ? secById[last.id] : null, p = last.kind === 'prob' ? byId[last.id] : null;
        const L = s ? LESSONS.find((l) => l.id === s.lesson) : p ? LESSONS.find((l) => l.id === lessonOf(p)) : null;
        if ((s || p) && L) resume = `<button class="resume" data-go="${last.id}"><small>▶ Reprendre</small><b>${s ? '📖 ' : '✏️ '}${esc(s ? s.title : p.title)}</b><span>${L.icon} ${esc(L.name)}</span></button>`;
      }
      o.prob.innerHTML = `<div class="home">
        <section class="hero">
          <div class="htxt">
            <div class="ktop1"><span class="kicker">Maths · 1ère spécialité</span><button class="thbtn" data-theme-pick>🎨 Thème</button></div>
            <h1>Comprendre, s'entraîner, réussir le DS</h1>
            <p>Des cours interactifs pour comprendre, des exercices corrigés instantanément pour s'entraîner, et des DS blancs au format de ton prof.</p>
            ${resume}
          </div>
          <ol class="hsteps">
            <li><b>📖 Comprendre</b><span>Lis le cours section par section, manipule les graphiques et réussis chaque « À toi ».</span></li>
            <li><b>✏️ S'entraîner</b><span>Exercices vérifiés tout de suite, avec indices, correction et chrono.</span></li>
            <li><b>📝 Se tester</b><span>DS blanc chronométré, rédigé au S Pen, puis correction de ta copie.</span></li>
          </ol>
        </section>
        ${searchBox('')}
        <h2 class="hh">Tes chapitres</h2>
        <div class="lgrid">${LESSONS.map(lessonCard).join('')}</div>
        ${o.welcomeText ? `<p class="hnote">${o.welcomeText}</p>` : ''}
        <details class="howto"><summary>⌨️ Comment taper les réponses</summary>
          <p><code>3x^2-2/x</code> · <code>(2x+1)/(x-3)^2</code> · <code>sqrt(x)</code> · <code>y = -3x+7</code> · plusieurs valeurs : <code>-1 ; 3</code> · point : <code>(2 ; 8)</code> · tableaux : touche les cases pour mettre + / − ou ↗ / ↘.</p>
        </details>
      </div>`;
      bindGo(o.prob);
      bindSearch(null);
      $$('.lcard', o.prob).forEach((c) => (c.onclick = () => lessonHome(c.dataset.l)));
      done('home', 'Accueil', opt);
    }

    // ---------------------------------------------------------- sommaire d'une leçon : onglets Cours / Exercices
    const tabPref = {};
    // catégories rangées par groupe (grp: 'app' | 'pb') avec la part d'exercices de chaque groupe
    function groups(cats) {
      if (!cats.some((c) => c.grp)) return [{ k: '', cats }];
      const nb = (k) => P.filter((p) => cats.some((c) => c.id === p.cat && c.grp === k)).length, a = nb('app'), b = nb('pb');
      const pct = (n) => Math.round((100 * n) / (a + b));
      const top = cats.filter((c) => !c.grp); // ex. entraînement illimité
      return [...(top.length ? [{ k: '', cats: top }] : []), { k: 'app', title: `✏️ Application directe <small>${a} exercices · ${pct(a)} %</small>`, cats: cats.filter((c) => c.grp === 'app') },
        { k: 'pb', title: `🧩 Problèmes guidés et non guidés <small>${b} exercices · ${pct(b)} %</small>`, cats: cats.filter((c) => c.grp === 'pb') }];
    }
    function lessonHome(lid, tab, opt) {
      if (lid) setLesson(lid);
      const L = curLesson(), secs = secsOf(lesson), cats = catsOf(lesson), st = lessonStats(lesson);
      tab = secs.length ? tab || tabPref[lesson] || 'cours' : 'exos';
      tabPref[lesson] = tab;
      cur = null; curSec = null; view = 'lesson';
      chrono.start(null);
      setHash(`L-${lesson}${tab === 'exos' ? '-exos' : ''}`, opt);
      const next = secs.find((s) => !C.isRead(s.id));
      const coursTab = () => `<div class="cstart">${next
        ? `<button class="primary big" data-go="${next.id}">${st.read ? '▶ Continuer' : '▶ Commencer'} : ${esc(next.title)}</button><span>${st.read}/${st.secs} sections terminées</span>`
        : '<p class="alldone">🎉 Cours terminé ! Passe aux exercices, ou revois une section.</p>'}</div>
        <ol class="path">${secs.map((s, i) => {
          const r = C.isRead(s.id), q = quizState(s);
          return `<li class="pstep${r ? ' read' : ''}${s === next ? ' next' : ''}" data-go="${s.id}"><span class="pnum">${r ? '✓' : i + 1}</span><div class="pbody">
            <b>${s.icon || ''} ${esc(s.title)}</b>
            <small><span class="ctag ${tagCls(s)}">${esc(s.tag || 'Essentiel')}</span>${s.time ? `<span>⏱ ${s.time} min</span>` : ''}${q.tot ? `<span>🎯 ${q.ok}/${q.tot}</span>` : ''}</small>
            ${s.sum ? `<p>${md(s.sum)}</p>` : ''}</div></li>`;
        }).join('')}</ol>`;
      const exosTab = () => `${searchBox(' (ce chapitre)')}<p class="tip">⏱ Un chrono démarre à l'ouverture de chaque exercice (clique dessus pour le mettre en pause) : vise le temps indiqué, c'est le rythme du DS. Tableaux : touche les cases pour mettre + / − ou ↗ / ↘.</p>
        ${groups(cats).map((g) => `${g.title ? `<h3 class="ghead ${g.k}">${g.title}</h3>` : ''}<div class="cards">${g.cats.map((c) => {
          const list = P.filter((p) => p.cat === c.id); let ok = 0, tot = 0, fin = 0;
          list.forEach((p) => { const s = stats(p); ok += s.ok; tot += s.tot; if (s.tot && s.ok === s.tot) fin++; });
          const pe = tot ? Math.round((100 * ok) / tot) : 0;
          return `<div class="card" data-cat="${c.id}"><b>${c.icon} ${c.name}</b><span class="tip">${c.desc}</span>
            <div class="meter"><i><u style="width:${pe}%"></u></i><em>${fin}/${list.length}</em></div>
            <span class="cprog">${list.length} exercice${list.length > 1 ? 's' : ''} · ${ok}/${tot} réponses justes</span>${c.ds ? `<button class="dsgo" data-cat="${c.id}">⏱ Le faire en DS blanc (${c.ds} min)</button>` : ''}</div>`;
        }).join('') || '<p class="tip">Pas encore d\'exercices ici.</p>'}</div>`).join('')}`;
      o.prob.innerHTML = `<div class="lhome">
        <div class="crumbs"><button data-go="">🏠 Accueil</button><span>›</span><b>${L.icon} ${esc(L.short || L.name)}</b></div>
        <header class="lhero"><span class="licon">${L.icon}</span><div><h1>${esc(L.name)}</h1><p>${esc(L.desc || '')}</p></div></header>
        <div class="segtabs">${secs.length ? `<button data-t="cours" class="${tab === 'cours' ? 'on' : ''}">📖 Cours <small>${st.read}/${st.secs}</small></button>` : ''}<button data-t="exos" class="${tab === 'exos' ? 'on' : ''}">✏️ Exercices <small>${st.ok}/${st.tot}</small></button></div>
        ${tab === 'cours' ? coursTab() : exosTab()}
      </div>`;
      math(o.prob);
      bindGo(o.prob);
      bindSearch(lesson);
      $$('.segtabs button', o.prob).forEach((b) => (b.onclick = () => lessonHome(lesson, b.dataset.t, { replace: true, keepNav: true })));
      $$('.card', o.prob).forEach((c) => (c.onclick = (e) => {
        if (e.target.closest('.dsgo')) return;
        const list = P.filter((q) => q.cat === c.dataset.cat);
        const p = list.find((q) => { const s = stats(q); return !(s.tot && s.ok === s.tot); }) || list[0];
        if (p) open(p.id);
      }));
      $$('.dsgo', o.prob).forEach((b) => (b.onclick = () => { const c = catById[b.dataset.cat]; const p = P.find((q) => q.cat === c.id); if (p) { open(p.id); chrono.startDS(c.ds); } }));
      done('lesson', L.name, opt);
    }
    const welcome = (opt) => lessonHome(lesson, null, Object.assign({ replace: true }, opt));

    // ---------------------------------------------------------- section de cours
    function openCours(id, opt) {
      const sec = secById[id]; if (!sec) return home(opt);
      setLesson(sec.lesson);
      cur = null; curSec = sec; view = 'cours';
      chrono.start(null);
      setHash(id, opt);
      remember('cours', id);
      C.render(o.prob, sec, {
        lesson: curLesson(), sections: secsOf(sec.lesson),
        problem: (pid) => byId[pid], openProblem: (pid) => open(pid), openCours: (sid) => openCours(sid),
        lessonHome: (t) => lessonHome(sec.lesson, t),
        quizHtml: (pp) => qHtml(pp, pp.qs[0], 0), bindQuiz: (pp) => bindQuestion(pp, pp.qs[0], 0),
        onRead: () => renderNav(),
      });
      done('cours', sec.title, opt);
    }

    // ---------------------------------------------------------- problème
    function open(id, opt) {
      const p = byId[id]; if (!p) return home(opt);
      cur = p; curSec = null; view = 'prob';
      setLesson(lessonOf(p));
      setHash(id, opt);
      remember('prob', id);
      const cat = catById[p.cat], L = curLesson(), ks = courseFor[p.id];
      const el = o.prob;
      el.innerHTML = `
        <div class="crumbs"><button data-go="">🏠</button><span>›</span><button data-go="L-${L.id}-exos">${L.icon} ${esc(L.short || L.name)}</button><span>›</span><span>${cat.icon} ${esc(cat.name)}</span></div>
        <div class="phead"><span class="badge lv">${'★'.repeat(p.level)}${'☆'.repeat(3 - p.level)}</span>${kindBadge(p)}${calcBadge(p)}<span class="badge ref">${esc(p.ref || '')}</span><span class="badge time">${timeBadge(p)}</span>${ks ? `<button class="badge kref" data-go="${ks.id}" title="Revoir la partie du cours utile pour cet exercice">📖 Cours : ${esc(ks.title)}</button>` : ''}<button class="redo" title="Effacer tes réponses à cet exercice et relancer le chrono">↺ Refaire</button>${p.gen ? `<button class="regen" title="Un nouvel exercice du même type, avec d'autres nombres">🎲 Nouveaux nombres</button>${global.Gen.wins(p) ? `<span class="badge wins" title="Versions de cet exercice entièrement réussies">🏅 ${global.Gen.wins(p)} réussi${global.Gen.wins(p) > 1 ? 's' : ''}</span>` : ''}` : ''}</div>
        <h2>${esc(p.title)}</h2>
        <div class="intro">${md(p.intro)}</div>
        <div class="tip">Rédige sur la copie (S Pen), puis tape tes résultats. Saisie : <code>3x^2-2/x</code> · <code>sqrt(x)</code> · <code>y=-3x+7</code> · <code>-1 ; 3</code> · <code>(2 ; 8)</code></div>
        <ol class="qs">${p.qs.map((q, qi) => qHtml(p, q, qi)).join('')}</ol>
        <div class="pnav"><button class="prevP">← Précédent</button><button class="nextP">Suivant →</button></div>`;
      math(el);
      bindGo(el);
      p.qs.forEach((q, qi) => bindQuestion(p, q, qi));
      const list = probsOf(lessonOf(p)), i = list.indexOf(p);
      $('.prevP', el).onclick = () => open(list[(i - 1 + list.length) % list.length].id);
      $('.nextP', el).onclick = () => open(list[(i + 1) % list.length].id);
      $('.redo', el).onclick = () => {
        if (!confirm('Effacer tes réponses à cet exercice et recommencer ?')) return;
        delete prog[p.id]; save(); open(p.id, { replace: true });
      };
      const rg = $('.regen', el);
      if (rg) rg.onclick = () => { global.Gen.renew(p); delete prog[p.id]; save(); open(p.id, { replace: true }); };
      el.scrollTop = 0;
      renderNav();
      const st = stats(p);
      chrono.start(p);
      rule();
      if (st.tot && st.ok === st.tot) { chrono.pause(); chrono.done = true; chrono.render(); }
      if (o.onOpen) o.onOpen(p, Object.assign({ kind: 'prob', title: p.title }, opt || {}));
    }

    function tabHtml(a, st) {
      const vals = st ? [...st.v] : [];
      const row = a.row || (a.mode === 'var' ? 'f' : "f'(x)");
      const cells = a.xs.map((x, i) => `<td class="vx">${a.bars.includes(i) ? '<span class="bar">‖</span>' : ''}</td>` +
        (i < a.xs.length - 1 ? `<td class="vc" data-i="${i}">${SYM[vals[i]] || ''}</td>` : '')).join('');
      return `<table class="vt ${a.mode}"><tr><th>$${a.head || 'x'}$</th>${a.xs.map((x, i) => `<td class="vx">$${x}$</td>` + (i < a.xs.length - 1 ? '<td></td>' : '')).join('')}</tr><tr><th>$${row}$</th>${cells}</tr></table>`;
    }

    function qHtml(p, q, qi) {
      const ans = (q.ans || []).map((a, ai) => {
        const key = `${qi}.${ai}`, st = prog[p.id]?.[key];
        if (a.type === 'tab') {
          return `<div class="ans tabans ${st ? st.s : ''}" data-k="${key}"><label>${esc(a.label || '')}</label><div class="vtwrap">${tabHtml(a, st)}</div><button class="chk">Vérifier</button><div class="fb"></div></div>`;
        }
        if (a.type === 'choice') {
          return `<div class="ans" data-k="${key}"><label>${esc(a.label || '')}</label><div class="choices">${order(a.options.length, p.id + key + (p.seed || '')).map((oi) => `<button class="choice" data-oi="${oi}">${md(a.options[oi])}</button>`).join('')}</div><div class="fb"></div></div>`;
        }
        if (a.type === 'vf') {
          return `<div class="ans" data-k="${key}"><div class="vf"><button data-v="1">Vrai</button><button data-v="0">Faux</button></div><div class="fb"></div></div>`;
        }
        return `<div class="ans ${st ? st.s : ''}" data-k="${key}"><label>${esc(a.label || '=')}</label><input type="text" inputmode="text" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" value="${st ? esc(st.v) : ''}" placeholder="${a.type === 'set' ? 'valeurs séparées par ;' : a.type === 'point' ? '(x ; y)' : ''}"><button class="chk">Vérifier</button><div class="preview"></div><div class="fb"></div></div>`;
      }).join('');
      const nh = (q.hints || []).length;
      return `<li class="q" data-pid="${esc(p.id)}" data-qi="${qi}"><div class="qtext">${md(q.q)}</div>${ans || '<div class="tip">Question à rédiger sur ta copie, puis compare avec la correction.</div>'}
        <div class="qact">${nh ? `<button class="bh">💡 Indice (${nh})</button>` : ''}<button class="bs">📖 Correction</button></div>
        <div class="hints"></div><div class="sol hidden">${md(q.sol || '')}</div></li>`;
    }

    function bindQuestion(p, q, qi) {
      const li = $(`.q[data-pid="${p.id}"][data-qi="${qi}"]`, o.prob);
      let hintsShown = 0, fails = 0;
      const bh = $('.bh', li), bs = $('.bs', li);
      if (bh) bh.onclick = () => {
        if (hintsShown >= q.hints.length) return;
        const d = document.createElement('div'); d.className = 'hint'; d.innerHTML = md(q.hints[hintsShown]); math(d);
        $('.hints', li).appendChild(d); hintsShown++;
        bh.textContent = hintsShown >= q.hints.length ? '💡 Plus d\'indice' : `💡 Indice suivant (${q.hints.length - hintsShown})`;
        bh.classList.remove('pulse');
      };
      bs.onclick = () => { $('.sol', li).classList.toggle('hidden'); bs.textContent = $('.sol', li).classList.contains('hidden') ? '📖 Correction' : '📖 Masquer la correction'; };
      const refreshDone = () => {
        const all = (q.ans || []).every((a, ai) => !autoAns(a) || prog[p.id]?.[`${qi}.${ai}`]?.s === 'ok');
        li.classList.toggle('done', !!(q.ans && q.ans.length && all));
      };
      const record = (key, s, v) => {
        prog[p.id] = prog[p.id] || {}; prog[p.id][key] = { s, v }; save(); renderNav(); refreshDone();
        if (s === 'ok') {
          const t = stats(p);
          if (t.tot && t.ok === t.tot) {
            chrono.finish(p);
            if (p.gen && global.Gen.win(p)) toast('🎲 Bravo ! Clique sur « Nouveaux nombres » pour un autre exercice du même type.', 5000);
          }
        }
      };
      const onFail = () => { fails++; if (fails >= 2 && bh) bh.classList.add('pulse'); };

      (q.ans || []).forEach((a, ai) => {
        const key = `${qi}.${ai}`;
        const box = $(`.ans[data-k="${key}"]`, li), fb = $('.fb', box);
        const st = prog[p.id]?.[key];
        if (a.type === 'tab') {
          const cyc = a.mode === 'var' ? ['', 'u', 'd'] : ['', '+', '-'];
          const vals = st ? [...st.v].map((c) => (c === '_' ? '' : c)) : a.v.map(() => '');
          const cellsEl = $$('.vc', box);
          const paint = () => cellsEl.forEach((td, i) => { td.textContent = SYM[vals[i]] || ''; td.classList.remove('good', 'bad'); });
          cellsEl.forEach((td, i) => (td.onclick = () => {
            vals[i] = cyc[(cyc.indexOf(vals[i] || '') + 1) % cyc.length];
            paint(); box.classList.remove('ok', 'ko'); fb.textContent = '';
          }));
          const doCheck = () => {
            if (vals.some((c) => !c)) { fb.className = 'fb invalid'; fb.textContent = '⚠ Remplis toutes les cases (touche une case pour changer).'; return; }
            const wrong = vals.reduce((n, c, i) => n + (c !== a.v[i] ? 1 : 0), 0);
            box.classList.remove('ok', 'ko');
            cellsEl.forEach((td, i) => td.classList.toggle('bad', vals[i] !== a.v[i]));
            if (!wrong) { box.classList.add('ok'); fb.className = 'fb ok'; fb.textContent = '✓ Tableau juste !'; cellsEl.forEach((td) => td.classList.add('good')); record(key, 'ok', vals.join('')); }
            else { box.classList.add('ko'); fb.className = 'fb ko'; fb.textContent = `✗ ${wrong} case${wrong > 1 ? 's' : ''} fausse${wrong > 1 ? 's' : ''} (en rouge). ${a.mode === 'var' ? 'Le sens de variation suit le signe de la dérivée.' : 'Étudie le signe de chaque facteur.'}`; record(key, 'ko', vals.map((c) => c || '_').join('')); onFail(); }
          };
          $('.chk', box).onclick = doCheck;
          if (st) { fb.className = 'fb ' + st.s; fb.textContent = st.s === 'ok' ? '✓ Tableau juste !' : '✗ À revoir.'; }
          return;
        }
        if (a.type === 'choice') {
          const btns = $$('.choice', box).sort((x, y) => x.dataset.oi - y.dataset.oi);
          const show = (oi) => {
            const good = a.correct.includes(oi);
            btns.forEach((b, j) => { b.classList.toggle('good', j === oi && good); b.classList.toggle('bad', j === oi && !good); });
            fb.className = 'fb ' + (good ? 'ok' : 'ko'); fb.textContent = good ? '✓ Juste !' : '✗ Non, relis bien et réessaie.';
            return good;
          };
          if (st) show(Number(st.v));
          btns.forEach((b, oi) => (b.onclick = () => { const g = show(oi); record(key, g ? 'ok' : 'ko', String(oi)); if (!g) onFail(); }));
          return;
        }
        if (a.type === 'vf') {
          const btns = $$('.vf button', box);
          const show = (val) => {
            const good = val === a.v;
            btns.forEach((b) => { const bv = b.dataset.v === '1'; b.classList.toggle('good', bv === val && good); b.classList.toggle('bad', bv === val && !good); });
            fb.className = 'fb ' + (good ? 'ok' : 'ko'); fb.textContent = good ? '✓ Juste ! Vérifie ta justification avec la correction.' : '✗ Non. Cherche un calcul ou un contre-exemple.';
            if (good) { $('.sol', li).classList.remove('hidden'); bs.textContent = '📖 Masquer la correction'; }
            return good;
          };
          if (st) show(st.v === '1');
          btns.forEach((b) => (b.onclick = () => { const v = b.dataset.v === '1'; const g = show(v); record(key, g ? 'ok' : 'ko', v ? '1' : '0'); if (!g) onFail(); }));
          return;
        }
        const input = $('input', box), pv = $('.preview', box);
        const doPreview = () => {
          const lt = global.MathCheck.preview(a, input.value);
          if (lt === '') pv.innerHTML = '';
          else if (lt === null) pv.innerHTML = '<span style="color:var(--warn)">… expression incomplète</span>';
          else { pv.innerHTML = 'Je lis : <span></span>'; try { global.katex.render(lt, pv.lastChild, { throwOnError: false }); } catch { pv.lastChild.textContent = lt; } }
        };
        const doCheck = () => {
          if (!input.value.trim()) return;
          const r = global.MathCheck.check(a, input.value);
          box.classList.remove('ok', 'ko');
          if (r.status === 'ok') { box.classList.add('ok'); fb.className = 'fb ok'; fb.textContent = pick(['✓ Juste !', '✓ Exact.', '✓ Bravo, c\'est ça.', '✓ Parfait.']); record(key, 'ok', input.value); }
          else if (r.status === 'ko') { box.classList.add('ko'); fb.className = 'fb ko'; fb.innerHTML = '✗ Pas encore. ' + md(r.msg || ''); math(fb); record(key, 'ko', input.value); onFail(); }
          else { fb.className = 'fb invalid'; fb.textContent = '⚠ ' + r.msg; }
        };
        let t = 0;
        input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(doPreview, 120); box.classList.remove('ok', 'ko'); fb.textContent = ''; });
        input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doCheck(); } });
        $('.chk', box).onclick = doCheck;
        if (st) { doPreview(); fb.className = 'fb ' + st.s; fb.textContent = st.s === 'ok' ? '✓ Juste !' : '✗ À revoir.'; }
      });
      refreshDone();
    }

    chrono.render();
    if (o.onLesson) o.onLesson(curLesson());
    return { open, openCours, lessonHome, home, route, welcome, renderNav, byId, secById, chrono, setLesson, get lesson() { return curLesson(); }, get current() { return cur; }, get section() { return curSec; }, get view() { return view; } };
  }

  global.Exos = { mathKeys, create, texts, md, esc, math, plain, fmt };
})(window);
