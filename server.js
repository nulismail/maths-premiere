// Serveur local : site d'entraînement + synchro temps réel S Pen (téléphone) <-> PC.
// Lancement : node server.js   (ou double-clic sur lancer.bat)
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFile, spawn } = require('child_process');
const { WebSocketServer } = require('ws');
const QRCode = require('qrcode');

const PORT = Number(process.env.PORT) || 8770;
const ROOT = __dirname;
const PUB = path.join(ROOT, 'public');
const KATEX = path.join(ROOT, 'node_modules', 'katex', 'dist');
const SHEETS = path.join(ROOT, 'data', 'sheets');
const COPIES = path.join(ROOT, 'copies');
fs.mkdirSync(SHEETS, { recursive: true });
fs.mkdirSync(COPIES, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.ttf': 'font/ttf', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json',
};

// ---------------------------------------------------------------- réseau
function lanUrls() {
  const out = [{ label: 'USB (câble + adb)', url: `http://localhost:${PORT}/pad`, kind: 'usb' }];
  const ifs = os.networkInterfaces();
  for (const [name, list] of Object.entries(ifs)) {
    for (const a of list || []) {
      if (a.family !== 'IPv4' || a.internal) continue;
      if (a.address.startsWith('169.254') || /vEthernet|WSL|VirtualBox|VMware/i.test(name)) continue;
      const kind = /tailscale/i.test(name) || a.address.startsWith('100.') ? 'tailscale' : 'wifi';
      out.push({ label: kind === 'tailscale' ? `Tailscale (${name})` : `Wi-Fi / réseau local (${name})`, url: `http://${a.address}:${PORT}/pad`, kind });
    }
  }
  return out;
}

// ---------------------------------------------------------------- adb reverse automatique (USB)
let adbOk = false;
const reversed = new Set();
function adbTick() {
  execFile('adb', ['devices'], { timeout: 4000, windowsHide: true }, (err, stdout) => {
    if (err) { adbOk = false; return; }
    adbOk = true;
    const serials = stdout.split(/\r?\n/).slice(1).map(l => l.trim().split(/\s+/)).filter(p => p[1] === 'device').map(p => p[0]);
    for (const s of [...reversed]) if (!serials.includes(s)) reversed.delete(s);
    for (const s of serials) {
      if (reversed.has(s)) continue;
      execFile('adb', ['-s', s, 'reverse', `tcp:${PORT}`, `tcp:${PORT}`], { timeout: 4000, windowsHide: true }, (e2) => {
        if (!e2) { reversed.add(s); console.log(`[USB] Téléphone ${s} relié : ouvre http://localhost:${PORT}/pad dessus.`); }
      });
    }
  });
}
setInterval(adbTick, 4000); adbTick();

// ---------------------------------------------------------------- Claude Code (correction auto des copies)
function findClaude() {
  if (process.env.CLAUDE_CLI && fs.existsSync(process.env.CLAUDE_CLI)) return process.env.CLAUDE_CLI;
  const pathDirs = (process.env.PATH || '').split(path.delimiter);
  for (const d of pathDirs) for (const n of ['claude.exe', 'claude.cmd', 'claude']) {
    const p = path.join(d, n); if (fs.existsSync(p)) return p;
  }
  // Claude Code embarqué dans l'appli Claude Desktop (prend la version la plus récente)
  const base = path.join(process.env.LOCALAPPDATA || '', 'Claude-Data');
  try {
    const found = [];
    for (const inst of fs.readdirSync(base)) {
      const cc = path.join(base, inst, 'claude-code');
      if (!fs.existsSync(cc)) continue;
      for (const ver of fs.readdirSync(cc)) {
        const vdir = path.join(cc, ver);
        for (const h of fs.readdirSync(vdir)) {
          const exe = path.join(vdir, h, 'claude.exe');
          if (fs.existsSync(exe)) found.push({ exe, ver });
        }
      }
    }
    found.sort((a, b) => a.ver.localeCompare(b.ver, undefined, { numeric: true }));
    if (found.length) return found[found.length - 1].exe;
  } catch { /* rien */ }
  return null;
}
const CLAUDE = findClaude();

function runClaude(prompt, cb) {
  if (!CLAUDE) return cb({ ok: false, reason: 'absent' });
  const args = ['-p', prompt, '--allowedTools', 'Read', '--output-format', 'text'];
  const child = spawn(CLAUDE, args, { cwd: ROOT, windowsHide: true });
  let out = '', errOut = '';
  const timer = setTimeout(() => { child.kill(); }, 240000);
  child.stdout.on('data', d => { out += d; });
  child.stderr.on('data', d => { errOut += d; });
  child.on('error', () => { clearTimeout(timer); cb({ ok: false, reason: 'absent' }); });
  child.on('close', (code) => {
    clearTimeout(timer);
    const all = out + '\n' + errOut;
    if (/not logged in|please run \/login|invalid api key|authentication/i.test(all)) return cb({ ok: false, reason: 'login', cli: CLAUDE });
    if (!out.trim()) return cb({ ok: false, reason: 'erreur', detail: errOut.slice(0, 600) });
    cb({ ok: true, text: out.trim() });
  });
}

// ---------------------------------------------------------------- feuilles (copies manuscrites)
const sheets = new Map(); // id -> {strokes: Map, undo: [], redo: [], dirty, timer}
function safeId(id) { return String(id || 'brouillon').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 60); }
function getSheet(id) {
  id = safeId(id);
  if (sheets.has(id)) return sheets.get(id);
  const s = { id, strokes: new Map(), undo: [], redo: [], timer: null };
  try {
    const arr = JSON.parse(fs.readFileSync(path.join(SHEETS, id + '.json'), 'utf8'));
    for (const st of arr) s.strokes.set(st.id, st);
  } catch { /* nouvelle feuille */ }
  sheets.set(id, s);
  return s;
}
function persist(s) {
  clearTimeout(s.timer);
  s.timer = setTimeout(() => {
    fs.writeFile(path.join(SHEETS, s.id + '.json'), JSON.stringify([...s.strokes.values()]), () => {});
  }, 1200);
}
function pushUndo(s, op) { s.undo.push(op); if (s.undo.length > 300) s.undo.shift(); s.redo.length = 0; }

// ---------------------------------------------------------------- HTTP
function send(res, code, body, type = 'application/json; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}
function readBody(req, limit = 40 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > limit) { reject(new Error('trop gros')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}
function serveFile(res, file) {
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, 'Introuvable', 'text/plain; charset=utf-8');
    send(res, 200, data, MIME[path.extname(file).toLowerCase()] || 'application/octet-stream');
  });
}
function inside(base, p) { const r = path.relative(base, p); return r && !r.startsWith('..') && !path.isAbsolute(r); }

let lastCopy = null;
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = decodeURIComponent(url.pathname);
  try {
    if (p === '/' || p === '/index.html') return serveFile(res, path.join(PUB, 'index.html'));
    if (p === '/pad' || p === '/pad/') return serveFile(res, path.join(PUB, 'pad.html'));
    if (p.startsWith('/katex/')) {
      const f = path.join(KATEX, p.slice(7));
      return inside(KATEX, f) ? serveFile(res, f) : send(res, 403, 'Non');
    }
    if (p === '/api/info') {
      return send(res, 200, { port: PORT, urls: lanUrls(), adb: adbOk, usbDevices: [...reversed], claude: !!CLAUDE });
    }
    if (p === '/api/qr') {
      const svg = await QRCode.toString(url.searchParams.get('text') || '', { type: 'svg', margin: 1, width: 180 });
      return send(res, 200, svg, 'image/svg+xml');
    }
    if (p === '/api/export' && req.method === 'POST') {
      const b = await readBody(req);
      const m = /^data:image\/png;base64,(.+)$/.exec(b.png || '');
      if (!m) return send(res, 400, { ok: false });
      const d = new Date(), z = (n) => String(n).padStart(2, '0');
      const stamp = `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}_${z(d.getHours())}h${z(d.getMinutes())}-${z(d.getSeconds())}`;
      const base = `${safeId(b.sheet)}_${stamp}`;
      fs.writeFileSync(path.join(COPIES, base + '.png'), Buffer.from(m[1], 'base64'));
      const md = `# Copie à corriger : ${b.title || b.sheet}\n\nImage : copies/${base}.png\n\n## Énoncé\n\n${b.statement || ''}\n\n## Corrigé de référence\n\n${b.solution || ''}\n`;
      fs.writeFileSync(path.join(COPIES, base + '.md'), md);
      fs.writeFileSync(path.join(COPIES, 'derniere-copie.md'), md);
      lastCopy = { base, title: b.title, statement: b.statement, solution: b.solution };
      return send(res, 200, { ok: true, file: `copies/${base}.png`, abs: path.join(COPIES, base + '.png'), claude: !!CLAUDE });
    }
    if (p === '/api/correct' && req.method === 'POST') {
      const b = await readBody(req, 1024 * 1024);
      const c = lastCopy && (!b.base || b.base === lastCopy.base) ? lastCopy : null;
      if (!c) return send(res, 400, { ok: false, reason: 'pas de copie' });
      const img = path.join(COPIES, c.base + '.png');
      const prompt = [
        'Tu es professeur de mathématiques en classe de 1ère spécialité (France), chapitre Dérivation.',
        `Lis l'image ${img} avec l'outil Read : c'est la copie manuscrite d'un élève, écrite au stylet.`,
        `Exercice : ${c.title}`, `Énoncé :\n${c.statement}`, `Corrigé de référence (pour toi, ne le recopie pas en entier) :\n${c.solution}`,
        "Vérifie chaque ligne de calcul. Pour chaque erreur : cite la ligne (recopie-la), dis ce qui est faux et pourquoi, et donne la bonne étape.",
        "Signale aussi les justifications manquantes (formule utilisée, domaine, « f est dérivable sur… »), et ce qui est juste.",
        "Si un passage est illisible, dis-le au lieu de deviner.",
        "Termine par une note indicative sur 10 et 2 conseils précis pour le DS.",
        "Réponds en français, en markdown concis, formules en LaTeX entre $...$ .",
      ].join('\n\n');
      return runClaude(prompt, r => send(res, 200, r));
    }
    // fichiers statiques
    const f = path.join(PUB, p);
    if (inside(PUB, f) && fs.existsSync(f) && fs.statSync(f).isFile()) return serveFile(res, f);
    send(res, 404, 'Introuvable', 'text/plain; charset=utf-8');
  } catch (e) {
    console.error(e);
    send(res, 500, { ok: false, error: String(e.message || e) });
  }
});

// ---------------------------------------------------------------- WebSocket (temps réel)
const wss = new WebSocketServer({ server, perMessageDeflate: false });
let current = { sheet: 'brouillon', meta: { title: 'Brouillon', question: '' } };
let lastViewport = null;
const pending = new Map(); // id de trait en cours -> {sheet, stroke}

function broadcast(obj, except) {
  const s = JSON.stringify(obj);
  for (const c of wss.clients) if (c !== except && c.readyState === 1) c.send(s);
}
function peers() {
  let pads = 0, pcs = 0;
  for (const c of wss.clients) { if (c.role === 'pad') pads++; else if (c.role === 'pc') pcs++; }
  broadcast({ type: 'peers', pads, pcs });
}
function sheetMsg() {
  const s = getSheet(current.sheet);
  return { type: 'sheet', sheet: s.id, meta: current.meta, strokes: [...s.strokes.values()] };
}

wss.on('connection', (ws) => {
  ws.role = 'unknown';
  ws.on('message', (raw) => {
    let m; try { m = JSON.parse(raw); } catch { return; }
    const s = m.sheet ? getSheet(m.sheet) : null;
    switch (m.type) {
      case 'hello':
        ws.role = m.role === 'pad' ? 'pad' : 'pc';
        ws.send(JSON.stringify(sheetMsg()));
        if (lastViewport && ws.role === 'pc') ws.send(JSON.stringify(lastViewport));
        peers();
        break;
      case 'open':
        current = { sheet: safeId(m.sheet), meta: m.meta || { title: m.sheet, question: '' } };
        broadcast(sheetMsg());
        break;
      case 'meta':
        current.meta = m.meta || current.meta;
        broadcast({ type: 'meta', sheet: current.sheet, meta: current.meta }, ws);
        break;
      case 'begin':
        if (!s) return;
        pending.set(m.id, { sheet: s.id, stroke: { id: m.id, color: m.color, size: m.size, pts: [] } });
        broadcast(m, ws);
        break;
      case 'pts': {
        const pd = pending.get(m.id); if (!pd) return;
        for (const p of m.pts) pd.stroke.pts.push(p);
        broadcast(m, ws);
        break;
      }
      case 'end': {
        const pd = pending.get(m.id); if (!pd) return;
        pending.delete(m.id);
        const sh = getSheet(pd.sheet);
        if (pd.stroke.pts.length) {
          sh.strokes.set(pd.stroke.id, pd.stroke);
          pushUndo(sh, { kind: 'add', strokes: [pd.stroke] });
          persist(sh);
        }
        broadcast(m, ws);
        break;
      }
      case 'erase': {
        if (!s) return;
        const removed = [];
        for (const id of m.ids || []) { const st = s.strokes.get(id); if (st) { removed.push(st); s.strokes.delete(id); } }
        if (removed.length) { pushUndo(s, { kind: 'erase', strokes: removed }); persist(s); broadcast({ type: 'remove', sheet: s.id, ids: removed.map(r => r.id) }); }
        break;
      }
      case 'clear': {
        if (!s) return;
        const removed = [...s.strokes.values()];
        if (!removed.length) return;
        s.strokes.clear(); pushUndo(s, { kind: 'erase', strokes: removed }); persist(s);
        broadcast({ type: 'remove', sheet: s.id, ids: removed.map(r => r.id) });
        break;
      }
      case 'undo': case 'redo': {
        if (!s) return;
        const from = m.type === 'undo' ? s.undo : s.redo;
        const to = m.type === 'undo' ? s.redo : s.undo;
        const op = from.pop(); if (!op) return;
        to.push(op);
        const removing = (op.kind === 'add') === (m.type === 'undo');
        if (removing) {
          for (const st of op.strokes) s.strokes.delete(st.id);
          broadcast({ type: 'remove', sheet: s.id, ids: op.strokes.map(x => x.id) });
        } else {
          for (const st of op.strokes) s.strokes.set(st.id, st);
          broadcast({ type: 'restore', sheet: s.id, strokes: op.strokes });
        }
        persist(s);
        break;
      }
      case 'hover': case 'hoverOff':
        broadcast(m, ws);
        break;
      case 'viewport':
        lastViewport = m;
        broadcast(m, ws);
        break;
      case 'ping':
        ws.send(JSON.stringify({ type: 'pong', t: m.t }));
        break;
    }
  });
  ws.on('close', () => peers());
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('\n  ✏️  Entraînement Dérivation — serveur prêt\n');
  console.log(`  Sur le PC        : http://localhost:${PORT}`);
  for (const u of lanUrls()) console.log(`  Téléphone · ${u.label.padEnd(34)} ${u.url}`);
  console.log(`  Appli autonome (sans PC, à installer une fois via USB) : http://localhost:${PORT}/appli.html`);
  console.log(`\n  Claude Code (correction auto) : ${CLAUDE ? 'trouvé' : 'non trouvé'}`);
  console.log('  Ctrl+C pour arrêter.\n');
});
