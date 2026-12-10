// Affichage des sections de cours (contenu : cours-ch2.js, cours-ch3.js, cours-ch4.js, cours-ds.js).
// Les mini-exercices (« À toi ») réutilisent la saisie et la vérification des exercices (exos.js).
(function (global) {
  'use strict';
  const KEY = 'derivation-cours-v1';
  let read = {};
  try { read = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { read = {}; }
  const saveRead = () => { try { localStorage.setItem(KEY, JSON.stringify(read)); } catch { /* */ } };
  const TAGS = { 'Démarrer': 'start', 'Essentiel': 'core', 'Méthode': 'method', 'Aller plus loin': 'plus', 'Résumé': 'sum' };

  // pseudo-exercice pour un bloc « quiz » : sa progression est enregistrée comme celle d'un exercice
  const quizProblem = (sec, b, i) => ({ id: `${sec.id}.q${i}`, title: sec.title, level: 1, qs: [{ q: b.q, ans: b.ans, sol: b.sol, hints: b.hints || [] }], quiz: true });

  function blockHtml(b, i, sec, ctx) {
    const md = global.Exos.md, esc = global.Exos.esc;
    switch (b.t) {
      case 'p': return `<div class="cp">${md(b.html)}</div>`;
      case 'h': return `<h3 class="ch">${md(b.title)}</h3>`;
      case 'def': return `<div class="cbox def"><div class="cbt"><span>📘 Définition</span>${b.title ? ' — ' + md(b.title) : ''}</div><div class="cbd">${md(b.html)}</div></div>`;
      case 'thm': return `<div class="cbox thm"><div class="cbt"><span>⭐ Propriété</span>${b.title ? ' — ' + md(b.title) : ''}</div><div class="cbd">${md(b.html)}</div></div>`;
      case 'ex': return `<div class="cbox ex"><div class="cbt"><span>✍️ Exemple</span>${b.title ? ' — ' + md(b.title) : ''}</div><div class="cbd">${md(b.q)}</div><button class="cbtn reveal">👀 Voir la solution</button><div class="csol hidden">${md(b.sol)}</div></div>`;
      case 'method': return `<div class="cbox method"><div class="cbt"><span>🧭 Méthode</span>${b.title ? ' — ' + md(b.title) : ''}</div><ol class="steps">${b.steps.map((s) => `<li>${md(s)}</li>`).join('')}</ol></div>`;
      case 'warn': return `<div class="cbox warn"><div class="cbt"><span>⚠️ Piège</span></div><div class="cbd">${md(b.html)}</div></div>`;
      case 'tip': return `<div class="cbox tip"><div class="cbt"><span>💡 Astuce</span></div><div class="cbd">${md(b.html)}</div></div>`;
      case 'table': return `<div class="ctable"><table><thead><tr>${b.head.map((h) => `<th>${md(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      case 'graph': return `<div class="cgraph" data-g="${i}"></div>`;
      case 'quiz': return `<div class="cbox quiz"><div class="cbt"><span>🎯 À toi</span></div><ol class="qs">${ctx.quizHtml(quizProblem(sec, b, i))}</ol></div>`;
      case 'go': {
        const btns = b.ids.filter((id) => ctx.problem(id)).map((id) => { const p = ctx.problem(id); return `<button class="cgob" data-go="${id}"><span>${esc(p.title)}</span><small>${'★'.repeat(p.level)}</small></button>`; }).join('');
        return btns ? `<div class="cgo"><div class="cgot">✏️ ${md(b.label || 'S\'entraîner')}</div><div class="cgol">${btns}</div></div>` : '';
      }
      case 'plus': return `<details class="cbox plus"><summary><span>🚀 Pour aller plus loin</span> — ${md(b.title)}</summary><div class="cbd">${md(b.html)}</div></details>`;
      case 'recap': return `<div class="cbox recap"><div class="cbt"><span>✅ À retenir</span></div><ul>${b.items.map((s) => `<li>${md(s)}</li>`).join('')}</ul></div>`;
      case 'code': return `<pre class="py">${esc(b.src)}</pre>`;
      default: return '';
    }
  }

  // ctx = { lesson, sections, problem(id), openProblem(id), openCours(id), lessonHome(), quizHtml(pp), bindQuiz(pp, root), onRead() }
  function render(root, sec, ctx) {
    const list = ctx.sections, i = list.indexOf(sec), prev = list[i - 1], next = list[i + 1];
    const tag = sec.tag || 'Essentiel';
    root.innerHTML = `<article class="cours">
      <div class="chero">
        <button class="crumb" data-home="1">${ctx.lesson.icon} ${global.Exos.esc(ctx.lesson.name)}</button><span class="sep">›</span><span>Cours</span>
        <span class="ctag t-${TAGS[tag] || 'core'}">${tag}</span>${sec.time ? `<span class="cmeta">⏱ ${sec.time} min</span>` : ''}<span class="cmeta">${i + 1} / ${list.length}</span>
      </div>
      <h1 class="ctitle">${sec.icon || ''} ${global.Exos.md(sec.title)}</h1>
      ${sec.blocks.map((b, j) => blockHtml(b, j, sec, ctx)).join('')}
      <div class="cend">
        <button class="primary cread">${read[sec.id] ? '✓ Section terminée' : '✓ J\'ai compris cette section'}</button>
      </div>
      <div class="pnav cnav">
        ${prev ? `<button class="cprev"><small>← Précédent</small><span>${prev.icon || ''} ${global.Exos.md(prev.title)}</span></button>` : '<span></span>'}
        ${next ? `<button class="cnext"><small>Suivant →</small><span>${next.icon || ''} ${global.Exos.md(next.title)}</span></button>` : `<button class="cnext"><small>Fin du cours →</small><span>✏️ Passer aux exercices</span></button>`}
      </div>
    </article>`;
    sec.blocks.forEach((b, j) => {
      if (b.t !== 'graph') return;
      const host = root.querySelector(`.cgraph[data-g="${j}"]`);
      try { global.Graph.mount(host, b.spec); } catch (err) { host.textContent = 'Graphique indisponible : ' + err.message; }
    });
    global.Exos.math(root);
    sec.blocks.forEach((b, j) => { if (b.t === 'quiz') ctx.bindQuiz(quizProblem(sec, b, j), root); });
    root.querySelectorAll('.reveal').forEach((btn) => (btn.onclick = () => {
      const s = btn.nextElementSibling; s.classList.toggle('hidden');
      btn.textContent = s.classList.contains('hidden') ? '👀 Voir la solution' : '🙈 Masquer la solution';
    }));
    root.querySelectorAll('.cgob').forEach((b) => (b.onclick = () => ctx.openProblem(b.dataset.go)));
    root.querySelector('[data-home]').onclick = () => ctx.lessonHome();
    const rb = root.querySelector('.cread');
    rb.onclick = () => {
      read[sec.id] = 1; saveRead(); rb.textContent = '✓ Section terminée'; ctx.onRead(sec);
      if (next) ctx.openCours(next.id);
    };
    const pv = root.querySelector('.cprev'), nx = root.querySelector('.cnext');
    if (pv) pv.onclick = () => ctx.openCours(prev.id);
    nx.onclick = () => (next ? ctx.openCours(next.id) : ctx.lessonHome('exos'));
  }

  global.Cours = {
    render, TAGS,
    isRead: (id) => !!read[id],
    readCount: (secs) => secs.filter((s) => read[s.id]).length,
    quizIds: (sec) => sec.blocks.map((b, j) => (b.t === 'quiz' ? `${sec.id}.q${j}` : null)).filter(Boolean),
  };
})(window);
