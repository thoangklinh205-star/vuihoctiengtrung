// Cổng trò chơi học tiếng Trung — máy chủ Node.js không cần cài thêm thư viện.
// Chạy: node server.js   (mặc định cổng 3000, đổi bằng biến môi trường PORT)
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const PUBLIC_DIR = path.join(ROOT, 'public');
const GAMES_DIR = path.join(ROOT, 'games');
const SESSION_DAYS = 14;
const DIFFICULTIES = ['easy', 'normal', 'hard'];

// ---------- Lưu trữ dữ liệu ----------
// Mặc định: file data/db.json. Nếu có biến môi trường DATABASE_URL (PostgreSQL, ví dụ Neon/Supabase miễn phí)
// thì lưu vào bảng portal_store để không mất dữ liệu trên máy chủ miễn phí (Render…).
fs.mkdirSync(DATA_DIR, { recursive: true });
let db = { users: [], sessions: {}, games: {}, progress: {}, results: [], classes: [] };
let pgPool = null;
async function loadDb() {
  if (process.env.DATABASE_URL) {
    let pg; try { pg = require('pg'); } catch { console.error('Thiếu thư viện pg: hãy chạy "npm install"'); process.exit(1); }
    pgPool = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL) ? false : { rejectUnauthorized: false } });
    await pgPool.query('CREATE TABLE IF NOT EXISTS portal_store (id TEXT PRIMARY KEY, data JSONB NOT NULL, updated_at TIMESTAMPTZ DEFAULT now())');
    const r = await pgPool.query("SELECT data FROM portal_store WHERE id='main'");
    if (r.rows.length) db = Object.assign(db, r.rows[0].data);
    console.log('Đang lưu dữ liệu vào PostgreSQL');
  } else if (fs.existsSync(DB_FILE)) {
    try { db = Object.assign(db, JSON.parse(fs.readFileSync(DB_FILE, 'utf8'))); }
    catch (e) { console.error('Không đọc được db.json:', e.message); process.exit(1); }
  }
}
let saveTimer = null, saving = false, dirty = false;
function save() {
  dirty = true;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, pgPool ? 800 : 200);
}
async function flush() {
  if (!dirty) return;
  if (pgPool) {
    if (saving) { saveTimer = setTimeout(flush, 500); return; }
    saving = true; dirty = false;
    try { await pgPool.query("INSERT INTO portal_store (id, data, updated_at) VALUES ('main', $1, now()) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()", [JSON.stringify(db)]); }
    catch (e) { console.error('Lỗi lưu PostgreSQL:', e.message); dirty = true; saveTimer = setTimeout(flush, 3000); }
    finally { saving = false; }
    return;
  }
  dirty = false;
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, DB_FILE);
}
async function shutdown() { clearTimeout(saveTimer); try { await flush(); } catch { } process.exit(0); }
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

// ---------- Trò chơi (tự quét thư mục games/) ----------
function loadGames() {
  const list = [];
  if (!fs.existsSync(GAMES_DIR)) return list;
  for (const dir of fs.readdirSync(GAMES_DIR)) {
    const mf = path.join(GAMES_DIR, dir, 'manifest.json');
    if (!fs.existsSync(mf)) continue;
    try {
      const m = JSON.parse(fs.readFileSync(mf, 'utf8'));
      m.id = dir;
      list.push(m);
      if (!db.games[dir]) { db.games[dir] = { enabled: true, openToAll: true, defaultDifficulty: 'free' }; save(); }
    } catch (e) { console.error('manifest lỗi:', dir, e.message); }
  }
  return list.sort((a, b) => (a.order || 99) - (b.order || 99));
}
let GAMES = [];
function gameById(id) { return GAMES.find(g => g.id === id); }

// ---------- Lớp học ----------
function syncClasses() {
  db.classes = db.classes || [];
  for (const u of db.users) {
    const c = (u.className || '').trim();
    if (c && !db.classes.some(x => x.name === c)) db.classes.push({ name: c, note: '', createdAt: Date.now() });
  }
  // Chuyển quyền chơi cũ (giao cho từng học viên) thành quyền của lớp, nếu cả lớp giống nhau
  for (const c of db.classes) {
    if (c.accessMigrated) continue;
    const mem = db.users.filter(u => u.role === 'student' && u.className === c.name);
    c.access = c.access || {};
    const gids = new Set(mem.flatMap(u => Object.keys(u.access || {})));
    for (const gid of gids) {
      if (c.access[gid]) continue;
      const vals = mem.map(u => JSON.stringify((u.access || {})[gid] || null));
      if (vals[0] !== 'null' && vals.every(v => v === vals[0])) { c.access[gid] = JSON.parse(vals[0]); for (const u of mem) delete u.access[gid]; }
    }
    c.accessMigrated = true;
  }
}
function ensureClass(name) {
  name = String(name || '').trim().slice(0, 40);
  if (!name) return '';
  db.classes = db.classes || [];
  if (!db.classes.some(x => x.name === name)) db.classes.push({ name, note: '', createdAt: Date.now() });
  return name;
}

// ---------- Tiện ích ----------
function hashPassword(pw, salt) {
  salt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(pw), salt, 64).toString('hex');
  return { salt, hash };
}
function checkPassword(user, pw) {
  const { hash } = hashPassword(pw, user.salt);
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(user.hash, 'hex'));
}
function newId() { return crypto.randomBytes(8).toString('hex'); }
function randomPassword() {
  const c = 'abcdefghjkmnpqrstuvwxyz23456789';
  let s = ''; for (let i = 0; i < 6; i++) s += c[crypto.randomInt(c.length)];
  return s;
}
function cleanUsername(u) { return String(u || '').trim().toLowerCase(); }
function validUsername(u) { return /^[a-z0-9._-]{3,32}$/.test(u); }
function publicUser(u) {
  return { id: u.id, username: u.username, displayName: u.displayName, role: u.role,
    className: u.className || '', createdAt: u.createdAt, lastLogin: u.lastLogin || null,
    access: u.access || {}, disabled: !!u.disabled };
}
function parseCookies(req) {
  const out = {};
  (req.headers.cookie || '').split(';').forEach(p => {
    const i = p.indexOf('='); if (i > 0) out[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim());
  });
  return out;
}
function currentUser(req) {
  const tok = parseCookies(req).sid;
  if (!tok) return null;
  const s = db.sessions[tok];
  if (!s || s.exp < Date.now()) { if (s) { delete db.sessions[tok]; save(); } return null; }
  const u = db.users.find(x => x.id === s.uid);
  if (!u || u.disabled) return null;
  return u;
}
function send(res, code, data, headers) {
  const body = typeof data === 'string' ? data : JSON.stringify(data);
  res.writeHead(code, Object.assign({ 'Content-Type': typeof data === 'string' ? 'text/plain; charset=utf-8' : 'application/json; charset=utf-8',
    'Cache-Control': 'no-store' }, headers || {}));
  res.end(body);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > 30e6) { reject(new Error('too big')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); } catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };
function serveFile(res, base, rel) {
  const p = path.normalize(path.join(base, rel));
  if (!p.startsWith(base)) return send(res, 403, 'Forbidden');
  fs.stat(p, (err, st) => {
    if (err) return send(res, 404, 'Không tìm thấy');
    if (st.isDirectory()) return serveFile(res, base, path.join(rel, 'index.html'));
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    fs.createReadStream(p).pipe(res);
  });
}

// Quyền chơi: trả về null nếu không được chơi, ngược lại trả về độ khó ('easy'|'normal'|'hard'|'free')
function accessFor(user, gameId) {
  const g = db.games[gameId];
  if (!g || !gameById(gameId)) return null;
  if (user.role === 'admin') return 'free';
  if (!g.enabled) return null;
  const a = (user.access || {})[gameId];
  if (a) return a.allowed ? (a.difficulty || g.defaultDifficulty || 'free') : null;
  // Theo lớp: giáo viên tick trò chơi cho cả lớp
  const cls = user.className && (db.classes || []).find(c => c.name === user.className);
  const ca = cls && cls.access && cls.access[gameId];
  if (ca) return ca.allowed ? (ca.difficulty || g.defaultDifficulty || 'free') : null;
  return g.openToAll ? (g.defaultDifficulty || 'free') : null;
}

function getProgress(uid, gid) {
  db.progress[uid] = db.progress[uid] || {};
  db.progress[uid][gid] = db.progress[uid][gid] || { avatar: null, levels: {}, totalScore: 0, chosenDifficulty: null };
  return db.progress[uid][gid];
}
function summarize(p) {
  const lv = Object.values(p.levels || {});
  return { totalScore: lv.reduce((s, l) => s + (l.best || 0), 0), stars: lv.reduce((s, l) => s + (l.stars || 0), 0),
    completed: lv.filter(l => l.passed).length };
}

function leaderboard(gameId, className) {
  const rows = [];
  for (const u of db.users) {
    if (u.role !== 'student' || u.disabled) continue;
    if (className && (u.className || '') !== className) continue;
    const per = db.progress[u.id] || {};
    let score = 0, stars = 0, completed = 0;
    const ids = gameId ? [gameId] : Object.keys(per);
    for (const gid of ids) { if (!per[gid]) continue; const s = summarize(per[gid]); score += s.totalScore; stars += s.stars; completed += s.completed; }
    if (score === 0 && completed === 0) continue;
    const av = gameId && per[gameId] ? per[gameId].avatar : null;
    rows.push({ userId: u.id, displayName: u.displayName, className: u.className || '', score, stars, completed, avatar: av });
  }
  rows.sort((a, b) => b.score - a.score || b.stars - a.stars);
  rows.forEach((r, i) => r.rank = i + 1);
  return rows;
}

// Giới hạn đăng nhập sai
const loginFails = {};
function tooMany(key) {
  const f = loginFails[key];
  return f && f.count >= 8 && Date.now() - f.t < 5 * 60 * 1000;
}
function noteFail(key) {
  const f = loginFails[key] || { count: 0, t: Date.now() };
  if (Date.now() - f.t > 5 * 60 * 1000) { f.count = 0; f.t = Date.now(); }
  f.count++; loginFails[key] = f;
}

// ---------- Định tuyến ----------
async function handleApi(req, res, url) {
  const m = req.method;
  const p = url.pathname;
  const user = currentUser(req);
  let body = {};
  if (m === 'POST' || m === 'PUT' || m === 'PATCH') {
    try { body = await readBody(req); } catch { return send(res, 400, { error: 'Dữ liệu không hợp lệ' }); }
  }
  const needAdmin = () => { if (!user || user.role !== 'admin') { send(res, 403, { error: 'Chỉ giáo viên (quản trị) mới làm được việc này' }); return false; } return true; };

  // --- Cài đặt lần đầu ---
  if (p === '/api/setup-status' && m === 'GET') return send(res, 200, { needsSetup: !db.users.some(u => u.role === 'admin') });
  if (p === '/api/setup' && m === 'POST') {
    if (db.users.some(u => u.role === 'admin')) return send(res, 400, { error: 'Đã có tài khoản quản trị' });
    const username = cleanUsername(body.username);
    if (!validUsername(username)) return send(res, 400, { error: 'Tên đăng nhập 3–32 ký tự: chữ thường không dấu, số, . _ -' });
    if (String(body.password || '').length < 6) return send(res, 400, { error: 'Mật khẩu tối thiểu 6 ký tự' });
    const { salt, hash } = hashPassword(body.password);
    db.users.push({ id: newId(), username, displayName: String(body.displayName || 'Giáo viên').slice(0, 60), role: 'admin', salt, hash, createdAt: Date.now(), access: {} });
    save();
    return send(res, 200, { ok: true });
  }

  // --- Đăng nhập ---
  if (p === '/api/login' && m === 'POST') {
    const username = cleanUsername(body.username);
    const key = username + '|' + (req.socket.remoteAddress || '');
    if (tooMany(key)) return send(res, 429, { error: 'Sai quá nhiều lần, thử lại sau 5 phút' });
    const u = db.users.find(x => x.username === username);
    if (!u || u.disabled || !checkPassword(u, body.password || '')) { noteFail(key); return send(res, 401, { error: 'Sai tên đăng nhập hoặc mật khẩu' }); }
    delete loginFails[key];
    const tok = crypto.randomBytes(32).toString('hex');
    db.sessions[tok] = { uid: u.id, exp: Date.now() + SESSION_DAYS * 864e5 };
    u.lastLogin = Date.now();
    for (const [k, s] of Object.entries(db.sessions)) if (s.exp < Date.now()) delete db.sessions[k];
    save();
    const secure = (req.headers['x-forwarded-proto'] === 'https') ? '; Secure' : '';
    return send(res, 200, { ok: true, user: publicUser(u) },
      { 'Set-Cookie': `sid=${tok}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${SESSION_DAYS * 86400}${secure}` });
  }
  if (p === '/api/logout' && m === 'POST') {
    const tok = parseCookies(req).sid; if (tok) { delete db.sessions[tok]; save(); }
    return send(res, 200, { ok: true }, { 'Set-Cookie': 'sid=; HttpOnly; Path=/; Max-Age=0' });
  }

  if (!user) return send(res, 401, { error: 'Bạn cần đăng nhập' });

  if (p === '/api/me' && m === 'GET') return send(res, 200, { user: publicUser(user) });
  if (p === '/api/me/password' && m === 'POST') {
    if (!checkPassword(user, body.oldPassword || '')) return send(res, 400, { error: 'Mật khẩu cũ không đúng' });
    if (String(body.newPassword || '').length < 6) return send(res, 400, { error: 'Mật khẩu mới tối thiểu 6 ký tự' });
    Object.assign(user, hashPassword(body.newPassword)); delete user.pw; user.pwChangedBySelf = true; save();
    return send(res, 200, { ok: true });
  }

  // --- Danh sách trò chơi của người dùng ---
  if (p === '/api/games' && m === 'GET') {
    const out = [];
    for (const g of GAMES) {
      const diff = accessFor(user, g.id);
      if (!diff) continue;
      const pr = (db.progress[user.id] || {})[g.id];
      out.push({ id: g.id, title: g.title, subtitle: g.subtitle, description: g.description, cover: g.cover, levels: g.levels,
        tags: g.tags || [], difficulty: diff, summary: pr ? summarize(pr) : { totalScore: 0, stars: 0, completed: 0 } });
    }
    return send(res, 200, { games: out });
  }

  let mm;
  // --- Trạng thái game ---
  if ((mm = p.match(/^\/api\/games\/([\w-]+)\/state$/)) && m === 'GET') {
    const gid = mm[1]; const diff = accessFor(user, gid);
    if (!diff) return send(res, 403, { error: 'Bạn chưa được giao trò chơi này' });
    const pr = getProgress(user.id, gid);
    return send(res, 200, { user: { displayName: user.displayName, role: user.role }, difficulty: diff,
      chosenDifficulty: pr.chosenDifficulty, avatar: pr.avatar, levels: pr.levels, summary: summarize(pr) });
  }
  if ((mm = p.match(/^\/api\/games\/([\w-]+)\/avatar$/)) && m === 'PUT') {
    const gid = mm[1]; if (!accessFor(user, gid)) return send(res, 403, { error: 'Không có quyền' });
    const s = JSON.stringify(body.avatar || {}); if (s.length > 4000) return send(res, 400, { error: 'Quá lớn' });
    const pr = getProgress(user.id, gid); pr.avatar = body.avatar; save();
    return send(res, 200, { ok: true });
  }
  if ((mm = p.match(/^\/api\/games\/([\w-]+)\/difficulty$/)) && m === 'PUT') {
    const gid = mm[1]; const diff = accessFor(user, gid);
    if (diff !== 'free') return send(res, 403, { error: 'Độ khó do giáo viên chọn' });
    if (!DIFFICULTIES.includes(body.difficulty)) return send(res, 400, { error: 'Độ khó không hợp lệ' });
    getProgress(user.id, gid).chosenDifficulty = body.difficulty; save();
    return send(res, 200, { ok: true });
  }
  if ((mm = p.match(/^\/api\/games\/([\w-]+)\/result$/)) && m === 'POST') {
    const gid = mm[1]; const diff = accessFor(user, gid); const game = gameById(gid);
    if (!diff) return send(res, 403, { error: 'Không có quyền' });
    const level = Number(body.level);
    if (!Number.isInteger(level) || level < 1 || level > (game.levels || 100)) return send(res, 400, { error: 'Ải không hợp lệ' });
    const pr = getProgress(user.id, gid);
    const played = diff === 'free' ? (pr.chosenDifficulty || 'easy') : diff;
    const maxScore = (game.maxScorePerLevel || 5000);
    const score = Math.max(0, Math.min(maxScore, Math.round(Number(body.score) || 0)));
    const passed = !!body.passed;
    const stars = passed ? Math.max(1, Math.min(3, Number(body.stars) || 1)) : 0;
    // Không cho nhảy cóc: chỉ chơi được ải đã mở
    if (level > 1 && !(pr.levels[level - 1] && pr.levels[level - 1].passed) && user.role !== 'admin')
      return send(res, 400, { error: 'Ải này chưa mở' });
    const L = pr.levels[level] = pr.levels[level] || { best: 0, stars: 0, passed: false, attempts: 0 };
    L.attempts++; L.lastPlayed = Date.now(); L.lastDifficulty = played;
    if (passed) { L.passed = true; if (score > L.best) L.best = score; if (stars > L.stars) L.stars = stars; if (!L.firstPassed) L.firstPassed = Date.now(); }
    db.results.push({ uid: user.id, gid, level, score, passed, stars, difficulty: played,
      correct: Number(body.correct) || 0, total: Number(body.total) || 0, mistakes: Number(body.mistakes) || 0,
      seconds: Number(body.seconds) || 0, t: Date.now() });
    if (db.results.length > 50000) db.results.splice(0, db.results.length - 50000);
    save();
    return send(res, 200, { ok: true, level: L, summary: summarize(pr) });
  }
  if (p === '/api/leaderboard' && m === 'GET') {
    const gid = url.searchParams.get('game') || '';
    const cls = url.searchParams.get('class') || '';
    if (gid && !accessFor(user, gid)) return send(res, 403, { error: 'Không có quyền' });
    // Học viên chỉ thấy bảng xếp hạng lớp mình (nếu có lớp)
    const filterClass = user.role === 'admin' ? cls : (user.className || '');
    return send(res, 200, { rows: leaderboard(gid, filterClass).slice(0, 100), me: user.id });
  }

  // ---------- Quản trị ----------
  if (p.startsWith('/api/admin/')) {
    if (!needAdmin()) return;
    if (p === '/api/admin/users' && m === 'GET') {
      return send(res, 200, { users: db.users.map(u => {
        const pu = publicUser(u); pu.pw = u.role === 'student' ? (u.pw || '') : ''; pu.pwSelf = !!u.pwChangedBySelf; pu.progress = {}; pu.effective = {}; for (const g of GAMES) pu.effective[g.id] = accessFor(u, g.id);
        for (const [gid, pr] of Object.entries(db.progress[u.id] || {})) pu.progress[gid] = summarize(pr);
        return pu; }) });
    }
    if (p === '/api/admin/users' && m === 'POST') {
      // body.users: [{username, displayName, password?, className?}] hoặc một người
      const items = Array.isArray(body.users) ? body.users : [body];
      const created = [], errors = [];
      for (const it of items) {
        const username = cleanUsername(it.username);
        if (!validUsername(username)) { errors.push(`${it.username || '(trống)'}: tên đăng nhập không hợp lệ`); continue; }
        if (db.users.some(u => u.username === username)) { errors.push(`${username}: đã tồn tại`); continue; }
        const pw = it.password && String(it.password).length >= 4 ? String(it.password) : randomPassword();
        const { salt, hash } = hashPassword(pw);
        const u = { id: newId(), username, displayName: String(it.displayName || username).slice(0, 60), role: it.role === 'admin' ? 'admin' : 'student',
          className: ensureClass(it.className), salt, hash, createdAt: Date.now(), access: {} };
        if (u.role === 'student') u.pw = pw; // giáo viên xem lại được mật khẩu do mình cấp
        db.users.push(u); created.push({ username, displayName: u.displayName, className: u.className, password: pw });
      }
      save();
      return send(res, 200, { created, errors });
    }
    if ((mm = p.match(/^\/api\/admin\/users\/(\w+)$/))) {
      const u = db.users.find(x => x.id === mm[1]); if (!u) return send(res, 404, { error: 'Không thấy' });
      if (m === 'PATCH') {
        if (body.displayName !== undefined) u.displayName = String(body.displayName).slice(0, 60);
        if (body.className !== undefined) u.className = ensureClass(body.className);
        if (body.disabled !== undefined && u.id !== user.id) u.disabled = !!body.disabled;
        if (body.access && typeof body.access === 'object') {
          u.access = u.access || {};
          for (const [gid, a] of Object.entries(body.access)) {
            if (!gameById(gid)) continue;
            if (a === null) { delete u.access[gid]; continue; }
            const d = ['free', ...DIFFICULTIES].includes(a.difficulty) ? a.difficulty : 'free';
            u.access[gid] = { allowed: !!a.allowed, difficulty: d };
          }
        }
        save(); return send(res, 200, { user: publicUser(u) });
      }
      if (m === 'DELETE') {
        if (u.id === user.id) return send(res, 400, { error: 'Không thể xoá chính mình' });
        db.users = db.users.filter(x => x.id !== u.id); delete db.progress[u.id];
        for (const [k, s] of Object.entries(db.sessions)) if (s.uid === u.id) delete db.sessions[k];
        save(); return send(res, 200, { ok: true });
      }
    }
    if ((mm = p.match(/^\/api\/admin\/users\/(\w+)\/reset-password$/)) && m === 'POST') {
      const u = db.users.find(x => x.id === mm[1]); if (!u) return send(res, 404, { error: 'Không thấy' });
      const pw = body.password && String(body.password).length >= 4 ? String(body.password) : randomPassword();
      Object.assign(u, hashPassword(pw));
      if (u.role === 'student') u.pw = pw; else delete u.pw; delete u.pwChangedBySelf;
      for (const [k, s] of Object.entries(db.sessions)) if (s.uid === u.id) delete db.sessions[k];
      save(); return send(res, 200, { password: pw });
    }
    if ((mm = p.match(/^\/api\/admin\/users\/(\w+)\/reset-progress$/)) && m === 'POST') {
      const u = db.users.find(x => x.id === mm[1]); if (!u) return send(res, 404, { error: 'Không thấy' });
      if (body.game) { if (db.progress[u.id]) delete db.progress[u.id][body.game]; } else delete db.progress[u.id];
      save(); return send(res, 200, { ok: true });
    }
    if (p === '/api/admin/classes' && m === 'GET') {
      syncClasses();
      const out = db.classes.map(c => {
        const members = db.users.filter(u => u.role === 'student' && (u.className || '') === c.name);
        const games = {};
        for (const g of GAMES) {
          const allowed = members.filter(u => accessFor(u, g.id));
          if (!allowed.length) continue;
          const diffs = [...new Set(allowed.map(u => accessFor(u, g.id)))];
          let done = 0, score = 0;
          for (const u of allowed) { const pr = (db.progress[u.id] || {})[g.id]; if (pr) { const s2 = summarize(pr); done += s2.completed; score += s2.totalScore; } }
          games[g.id] = { allowed: allowed.length, difficulties: diffs, avgCompleted: +(done / allowed.length).toFixed(1), avgScore: Math.round(score / allowed.length) };
        }
        return Object.assign({}, c, { count: members.length, games });
      });
      return send(res, 200, { classes: out, unassigned: db.users.filter(u => u.role === 'student' && !u.className).length });
    }
    if (p === '/api/admin/classes' && m === 'POST') {
      const name = String(body.name || '').trim().slice(0, 40);
      if (!name) return send(res, 400, { error: 'Nhập tên lớp' });
      db.classes = db.classes || [];
      if (db.classes.some(c => c.name === name)) return send(res, 400, { error: 'Lớp này đã có' });
      db.classes.push({ name, note: String(body.note || '').slice(0, 200), createdAt: Date.now() });
      save(); return send(res, 200, { ok: true });
    }
    if ((mm = p.match(/^\/api\/admin\/classes\/([^/]+)$/))) {
      const name = decodeURIComponent(mm[1]);
      const c = (db.classes || []).find(x => x.name === name);
      if (!c) return send(res, 404, { error: 'Không thấy lớp' });
      if (m === 'PATCH') {
        if (body.note !== undefined) c.note = String(body.note).slice(0, 200);
        if (body.newName !== undefined) {
          const nn = String(body.newName).trim().slice(0, 40);
          if (!nn) return send(res, 400, { error: 'Tên lớp không được trống' });
          if (nn !== name && db.classes.some(x => x.name === nn)) return send(res, 400, { error: 'Đã có lớp tên này' });
          for (const u of db.users) if (u.className === name) u.className = nn;
          c.name = nn;
        }
        save(); return send(res, 200, { ok: true });
      }
      if (m === 'DELETE') {
        for (const u of db.users) if (u.className === name) u.className = '';
        db.classes = db.classes.filter(x => x.name !== name);
        save(); return send(res, 200, { ok: true });
      }
    }
    if ((mm = p.match(/^\/api\/admin\/classes\/([^/]+)\/members$/)) && m === 'POST') {
      const name = decodeURIComponent(mm[1]);
      if (!(db.classes || []).some(x => x.name === name)) return send(res, 404, { error: 'Không thấy lớp' });
      const add = new Set(body.add || []), remove = new Set(body.remove || []);
      let n = 0;
      for (const u of db.users) {
        if (u.role !== 'student') continue;
        if (add.has(u.id)) { u.className = name; n++; }
        else if (remove.has(u.id) && u.className === name) { u.className = ''; n++; }
      }
      save(); return send(res, 200, { updated: n });
    }
    if ((mm = p.match(/^\/api\/admin\/classes\/([^/]+)\/access$/)) && m === 'PUT') {
      // {game, allowed, difficulty}: tick trò chơi cho cả lớp; học viên trong lớp bỏ cài đặt riêng để theo lớp
      const name = decodeURIComponent(mm[1]);
      const c = (db.classes || []).find(x => x.name === name);
      if (!c) return send(res, 404, { error: 'Không thấy lớp' });
      if (!gameById(body.game)) return send(res, 400, { error: 'Game không tồn tại' });
      c.access = c.access || {};
      c.access[body.game] = { allowed: !!body.allowed, difficulty: ['free', ...DIFFICULTIES].includes(body.difficulty) ? body.difficulty : 'free' };
      let n = 0;
      for (const u of db.users) if (u.role === 'student' && u.className === name) { if (u.access && u.access[body.game]) delete u.access[body.game]; n++; }
      save(); return send(res, 200, { ok: true, members: n });
    }
    if (p === '/api/admin/bulk-access' && m === 'POST') {
      // {className, game, allowed, difficulty}
      if (!gameById(body.game)) return send(res, 400, { error: 'Game không tồn tại' });
      let n = 0;
      for (const u of db.users) {
        if (u.role !== 'student') continue;
        if (body.className && (u.className || '') !== body.className) continue;
        u.access = u.access || {};
        u.access[body.game] = { allowed: !!body.allowed, difficulty: ['free', ...DIFFICULTIES].includes(body.difficulty) ? body.difficulty : 'free' };
        n++;
      }
      save(); return send(res, 200, { updated: n });
    }
    if (p === '/api/admin/games' && m === 'GET') {
      GAMES = loadGames();
      return send(res, 200, { games: GAMES.map(g => Object.assign({}, g, db.games[g.id])) });
    }
    if ((mm = p.match(/^\/api\/admin\/games\/([\w-]+)$/)) && m === 'PATCH') {
      const g = db.games[mm[1]]; if (!g) return send(res, 404, { error: 'Không thấy' });
      if (body.enabled !== undefined) g.enabled = !!body.enabled;
      if (body.openToAll !== undefined) g.openToAll = !!body.openToAll;
      if (body.defaultDifficulty && ['free', ...DIFFICULTIES].includes(body.defaultDifficulty)) g.defaultDifficulty = body.defaultDifficulty;
      save(); return send(res, 200, { game: g });
    }
    if (p === '/api/admin/progress' && m === 'GET') {
      const gid = url.searchParams.get('game');
      const game = gameById(gid); if (!game) return send(res, 400, { error: 'Chọn game' });
      const rows = db.users.filter(u => u.role === 'student').map(u => {
        const pr = (db.progress[u.id] || {})[gid];
        return { id: u.id, displayName: u.displayName, username: u.username, className: u.className || '',
          difficulty: accessFor(u, gid), levels: pr ? pr.levels : {}, summary: pr ? summarize(pr) : null, avatar: pr ? pr.avatar : null };
      });
      return send(res, 200, { game: { id: game.id, title: game.title, levels: game.levels, levelNames: game.levelNames || [] }, rows });
    }
    if (p === '/api/admin/results' && m === 'GET') {
      const uid = url.searchParams.get('user');
      const rows = db.results.filter(r => !uid || r.uid === uid).slice(-500).reverse();
      return send(res, 200, { rows });
    }
    if (p === '/api/admin/backup' && m === 'GET') {
      const data = Object.assign({}, db, { sessions: {}, backupAt: Date.now(), format: 'hanyu-portal-1' });
      const d = new Date().toISOString().slice(0, 10);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Disposition': `attachment; filename="sao-luu-${d}.json"` });
      return res.end(JSON.stringify(data));
    }
    if (p === '/api/admin/restore' && m === 'POST') {
      const d = body.data;
      if (!d || d.format !== 'hanyu-portal-1' || !Array.isArray(d.users) || !d.users.some(u => u.role === 'admin'))
        return send(res, 400, { error: 'File sao lưu không hợp lệ' });
      if (!pgPool && fs.existsSync(DB_FILE)) { await flush(); fs.copyFileSync(DB_FILE, DB_FILE + '.before-restore-' + Date.now()); }
      db = { users: d.users, sessions: {}, games: d.games || {}, progress: d.progress || {}, results: d.results || [], classes: d.classes || [] }; syncClasses();
      // giữ phiên đăng nhập hiện tại nếu tài khoản vẫn tồn tại
      const tok = parseCookies(req).sid; if (tok && db.users.some(u => u.id === user.id)) db.sessions[tok] = { uid: user.id, exp: Date.now() + SESSION_DAYS * 864e5 };
      GAMES = loadGames(); dirty = true; await flush();
      return send(res, 200, { ok: true, users: db.users.length });
    }
    if (p === '/api/admin/export.csv' && m === 'GET') {
      const gid = url.searchParams.get('game'); const game = gameById(gid);
      if (!game) return send(res, 400, 'Chọn game');
      const head = ['Họ tên', 'Tên đăng nhập', 'Lớp', 'Tổng điểm', 'Tổng sao', 'Số ải qua'];
      for (let i = 1; i <= game.levels; i++) head.push(`Ải ${i} (điểm)`);
      const lines = [head];
      for (const u of db.users.filter(x => x.role === 'student')) {
        const pr = (db.progress[u.id] || {})[gid]; const s = pr ? summarize(pr) : { totalScore: 0, stars: 0, completed: 0 };
        const row = [u.displayName, u.username, u.className || '', s.totalScore, s.stars, s.completed];
        for (let i = 1; i <= game.levels; i++) row.push(pr && pr.levels[i] ? pr.levels[i].best : '');
        lines.push(row);
      }
      const csv = '\ufeff' + lines.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
      res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="tien-do-${gid}.csv"` });
      return res.end(csv);
    }
  }
  return send(res, 404, { error: 'Không tìm thấy' });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const p = decodeURIComponent(url.pathname);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    if (p.startsWith('/api/')) return await handleApi(req, res, url);
    let mm;
    if ((mm = p.match(/^\/games\/([\w-]+)(\/.*)?$/))) {
      const gid = mm[1];
      const user = currentUser(req);
      if (!user) { res.writeHead(302, { Location: '/' }); return res.end(); }
      if (!accessFor(user, gid)) return send(res, 403, 'Bạn chưa được giáo viên giao trò chơi này.');
      if (!mm[2]) { res.writeHead(302, { Location: `/games/${gid}/` }); return res.end(); }
      return serveFile(res, path.join(GAMES_DIR, gid), mm[2]);
    }
    if (p === '/admin') return serveFile(res, PUBLIC_DIR, 'admin.html');
    return serveFile(res, PUBLIC_DIR, p === '/' ? 'index.html' : p);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) send(res, 500, { error: 'Lỗi máy chủ' });
  }
});
// Quên mật khẩu giáo viên: đặt biến môi trường DAT_LAI_MAT_KHAU = mật khẩu mới (ít nhất 6 ký tự),
// khởi động lại, đăng nhập, rồi xoá biến đó đi.
function resetAdminFromEnv() {
  const pw = String(process.env.DAT_LAI_MAT_KHAU || '').trim();
  if (!pw) return;
  if (pw.length < 6) { console.log('DAT_LAI_MAT_KHAU quá ngắn (cần ít nhất 6 ký tự), bỏ qua.'); return; }
  const admins = db.users.filter(u => u.role === 'admin');
  for (const u of admins) { const { salt, hash } = hashPassword(pw); u.salt = salt; u.hash = hash; u.disabled = false; }
  if (admins.length) { save(); console.log('Đã đặt lại mật khẩu cho tài khoản giáo viên: ' + admins.map(u => u.username).join(', ') + '. Nhớ xoá biến DAT_LAI_MAT_KHAU sau khi đăng nhập.'); }
}
loadDb().then(() => { syncClasses(); resetAdminFromEnv(); GAMES = loadGames(); server.listen(PORT, () => {
  console.log(`Cổng trò chơi đang chạy: http://localhost:${PORT}`);
  if (!db.users.some(u => u.role === 'admin')) console.log('Chưa có tài khoản giáo viên. Mở trang web để tạo tài khoản quản trị lần đầu.');
});
}).catch(e => { console.error('Không khởi động được:', e); process.exit(1); });
