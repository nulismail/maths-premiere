// Thèmes de l'appli (PC + téléphone). Chargé dans <head>, avant les styles, pour éviter un flash au démarrage.
// Ajouter un thème : 1) une entrée dans LIST ; 2) ses couleurs dans theme.css sous [data-theme="id"] ;
// 3) ses images dans public/theme/ et dans FILES de sw.js (mode hors ligne). tests/themetest.js vérifie tout ça.
(function (global) {
  'use strict';
  const KEY = 'derivation-theme-v1';
  const LIST = [
    { id: 'clair', name: 'Classique', desc: 'Clair, net et sans décor.', bar: '#ffffff' },
    {
      id: 'philo', name: 'Philosophe médiéval', desc: 'Papyrus, lettres gothiques et peintures anciennes.', bar: '#14261e',
      paper: { desk: '#3a2a18', sheet: '#f6e8c6', grid: '#dcc493', margin: '#c4604a' }, // copie au stylet (l'image envoyée à corriger reste blanche)
      credits: [
        'Philippe de Champaigne, <i>Saint Augustin</i>, vers 1645 (LACMA, Los Angeles)',
        'José de Ribera, <i>La Dispute des philosophes</i>, vers 1612 (musée de Saint-Omer)',
        'Moine à la colombe, sans doute Thomas d\'Aquin : panneau ancien, peintre non identifié',
        'Signes en filigrane : fragment de papyrus égyptien',
      ],
    },
  ];
  const byId = (id) => LIST.find((t) => t.id === id);
  let cur = 'clair';
  try { const s = localStorage.getItem(KEY); if (byId(s)) cur = s; } catch { /* stockage indisponible */ }

  const root = document.documentElement;
  function apply() {
    root.dataset.theme = cur;
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = byId(cur).bar;
  }
  apply();

  function set(id) {
    if (!byId(id)) return;
    cur = id;
    try { localStorage.setItem(KEY, id); } catch { /* */ }
    apply();
    global.dispatchEvent(new CustomEvent('themechange', { detail: id }));
  }

  // ---------------------------------------------------------- fenêtre de choix
  let dlg = null;
  function pick() {
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'thdlg';
      dlg.setAttribute('aria-labelledby', 'thTitle');
      dlg.innerHTML = `<button class="x" data-close title="Fermer" aria-label="Fermer">✕</button><h2 id="thTitle">Choisis ton thème</h2>
        <div class="thlist">${LIST.map((t) => `<button class="thopt" data-th="${t.id}"><span class="thprev p-${t.id}"><i></i><i></i></span><b>${t.name}</b><small>${t.desc}</small></button>`).join('')}</div>
        <div class="thcred"></div>`;
      document.body.appendChild(dlg);
      dlg.addEventListener('click', (e) => {
        const b = e.target.closest('[data-th]');
        if (b) { set(b.dataset.th); mark(); } else if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
      });
    }
    mark();
    if (!dlg.open) dlg.showModal();
  }
  function mark() {
    dlg.querySelectorAll('.thopt').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.th === cur)));
    const c = byId(cur).credits;
    dlg.querySelector('.thcred').innerHTML = c ? `<b>Les œuvres du thème</b><ul>${c.map((x) => `<li>${x}</li>`).join('')}</ul>` : '';
  }
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-theme-pick]')) pick(); });

  // bord déchiré des fragments de papyrus (filtre utilisé par theme.css)
  document.addEventListener('DOMContentLoaded', () => {
    apply(); // la balise theme-color est peut-être placée après ce script
    const d = document.createElement('div');
    d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = '<svg width="0" height="0"><filter id="dechire" x="-3%" y="-6%" width="106%" height="112%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="4" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="11" xChannelSelector="R" yChannelSelector="G"/></filter></svg>';
    document.body.appendChild(d);
  });

  global.Theme = { LIST, set, pick, get id() { return cur; }, get paper() { return byId(cur).paper || null; } };
})(window);
