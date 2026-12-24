// Một tuần ở Bắc Kinh — bộ máy trò chơi (bản đồ, nhân vật, hội thoại, điểm, mạng). Các ải nằm ở levels.js.
(function () {
  const GID = location.pathname.split('/')[2];
  const $app = document.getElementById('app');
  const DIFF = {
    easy: { name: 'Dễ', lives: 5, mult: 1, timer: 1.3, py: 'show', vi: true },
    normal: { name: 'Vừa', lives: 3, mult: 1.5, timer: 1, py: 'tap', vi: false },
    hard: { name: 'Khó', lives: 2, mult: 2, timer: .8, py: 'hide', vi: false }
  };
  const S = { state: null, avatar: null, diffKey: 'easy', showPy: true, showVi: true };
  if (localStorage.getItem('bk_debug') === '1') Object.values(DIFF).forEach(d => d.lives = 99);
  const LESSON_NAME = { 11: 'Bài 11 · Ốm ở Bắc Kinh', 12: 'Bài 12 · Trời đổi, đi tàu điện', 13: 'Bài 13 · Tiệc năm mới', 0: 'Ải trùm' };

  // ---------- tiện ích ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const stripTone = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ü/g, 'v').toLowerCase().replace(/[^a-zv]/g, '');
  const cleanZh = s => String(s).replace(/[，。！？、：“”"'\s,.!?:…（）()—]/g, '');
  async function api(url, opts) {
    opts = opts || {};
    const r = await fetch(url, { method: opts.method || 'GET', headers: opts.body ? { 'Content-Type': 'application/json' } : {}, body: opts.body ? JSON.stringify(opts.body) : undefined });
    const d = await r.json().catch(() => ({}));
    if (r.status === 401) { location.href = '/'; throw new Error('login'); }
    if (!r.ok) throw new Error(d.error || 'Lỗi ' + r.status);
    return d;
  }
  const word = zh => { const v = VOCAB[zh] || EXTRA[zh]; return v ? { zh, py: v[0], vi: v[1], lesson: v[2] || 0 } : { zh, py: '', vi: '' }; };
  const lessonWords = n => Object.keys(VOCAB).filter(k => VOCAB[k][2] === n).map(word);
  const avSvg = o => Avatar.render(S.avatar, o);
  // thú cưng đứng cạnh, không đè lên nhân vật (nhân vật rộng ~13%, thú cưng ~7%)
  const petX = (x, right) => { let p = right || x < 14 ? x + 10.5 : x - 10.5; if (p > 96) p = x - 10.5; return Math.max(4, Math.min(96, p)); };
  const styleName = () => (S.avatar && S.avatar.artStyle) === 'dongho' ? 'dongho' : 'chibi';
  function applyStyle() { document.body.classList.toggle('dongho', styleName() === 'dongho'); }
  const npcCfg = (who, extra) => Object.assign({ artStyle: styleName() }, NPC_CFG[who] || NPC_CFG['同学'], extra || {});
  const npcSvg = (who, head, extra) => Avatar.render(npcCfg(who, extra), { head: !!head });
  function modal(html, cls) {
    const bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal ${cls || ''}">${html}</div>`; document.body.appendChild(bg);
    bg.addEventListener('click', e => { if (e.target.hasAttribute('data-close')) bg.remove(); });
    return bg;
  }
  const D = () => DIFF[S.diffKey];
  const pyHtml = (py, cls) => {
    if (!py) return '';
    if (D().py === 'show' || S.showPy) return `<div class="${cls || 'q-py'}">${esc(py)}</div>`;
    if (D().py === 'tap') return `<div class="${cls || 'q-py'}"><button class="spk" onclick="this.outerHTML='${esc(py).replace(/'/g, '&#39;')}'">Hiện pinyin</button></div>`;
    return '';
  };
  const viHtml = vi => !vi ? '' : (D().vi || S.showVi) ? `<div class="q-vi">${esc(vi)}</div>` : `<div class="q-vi"><button class="spk" onclick="this.outerHTML='${esc(vi).replace(/'/g, '&#39;')}'">Nghĩa tiếng Việt</button></div>`;
  function particles(items, n, mode) {
    const fx = document.getElementById('fx');
    for (let i = 0; i < n; i++) {
      const p = document.createElement('div'); p.className = 'fx-p'; p.textContent = items[i % items.length];
      if (mode === 'rain') { p.style.left = Math.random() * 100 + 'vw'; p.style.top = '-8vh'; p.style.animation = `fall ${2 + Math.random() * 2}s linear ${Math.random() * 1.2}s forwards`; }
      else { p.style.left = (30 + Math.random() * 40) + 'vw'; p.style.top = (20 + Math.random() * 30) + 'vh'; p.style.setProperty('--dx', (Math.random() * 400 - 200) + 'px'); p.style.setProperty('--dy', (Math.random() * 400 - 200) + 'px'); p.style.animation = `burst 1.3s ease-out ${Math.random() * .8}s forwards`; }
      fx.appendChild(p); setTimeout(() => p.remove(), 5000);
    }
  }

  // ---------- khởi động ----------
  async function boot() {
    S.state = await api(`/api/games/${GID}/state`);
    S.avatar = S.state.avatar;
    const d = S.state.difficulty;
    S.diffKey = d === 'free' ? (S.state.chosenDifficulty || 'easy') : d;
    if (!DIFF[S.diffKey]) S.diffKey = 'easy';
    S.showPy = D().py === 'show'; S.showVi = D().vi;
    applyStyle();
    document.addEventListener('pointerdown', () => { Sound.unlock(); Sound.startMusic(); }, { once: true });
    if (!S.avatar) creator(true); else map();
  }

  // ========== TẠO NHÂN VẬT ==========
  const GROUPS = [
    { k: 'base', icon: '🧍', name: 'Cơ bản', zh: '基本', items: [['style', 'Phong cách vẽ', '画风'], ['gender', 'Giới tính', '性别'], ['skin', 'Màu da', '肤色']] },
    { k: 'face', icon: '😊', name: 'Khuôn mặt', zh: '脸', items: [['face', 'Dáng mặt', '脸型'], ['eyes', 'Mắt', '眼睛'], ['mouth', 'Miệng', '嘴巴'], ['nose', 'Mũi', '鼻子'], ['faceAcc', 'Trang điểm & kính', '脸饰']] },
    { k: 'hair', icon: '💇', name: 'Tóc', zh: '头发', items: [['hair', 'Kiểu tóc', '发型'], ['hairColor', 'Màu tóc', '发色']] },
    { k: 'outfit', icon: '🧥', name: 'Trang phục', zh: '衣服', items: [['outfit', 'Bộ đồ', '衣服'], ['outfitColor', 'Màu áo', '颜色']] },
    { k: 'acc', icon: '🧣', name: 'Phụ kiện', zh: '配饰', items: [['headAcc', 'Trên đầu', '头饰'], ['handAcc', 'Cầm trên tay', '手持'], ['pet', 'Thú cưng đi cùng', '宠物']] }
  ];
  const WINTER = { f: { outfit: 'parka', outfitColor: 3, headAcc: 'earmuffs', handAcc: 'naicha' }, m: { outfit: 'parka', outfitColor: 2, headAcc: 'beanie', handAcc: 'phone' } };
  function creator(first) {
    let cfg = Object.assign({}, S.avatar || Object.assign({}, Avatar.DEFAULTS.f, WINTER.f, { pet: 'panda' }));
    if (!cfg.artStyle) cfg.artStyle = 'chibi';
    let grp = 'base';
    $app.innerHTML = `<div class="hud"><div class="title">✨ Tạo nhân vật du học sinh <small class="zh">创造你的角色 · 越南留学生</small></div>${first ? '' : '<button id="back">↩ Bản đồ</button>'}</div>
      <div class="wrap"><div class="creator"><div class="preview"><div class="big"><div id="pv"></div><div class="pv-pet" id="pvpet"></div></div>
      <div class="row" style="justify-content:center;margin-top:6px"><button class="white" id="rnd">🎲 Ngẫu nhiên</button><button class="green" id="save">✔ Xong</button></div>
      <p class="note" style="text-align:center">Bắc Kinh tháng 12 rất lạnh — thử áo phao, mũ len nhé! 🧣</p></div>
      <div class="panel cr-panel"><div class="gtabs" id="gtabs"></div><div id="choices"></div></div></div></div>`;
    const pv = () => {
      const el = document.getElementById('pv'); el.innerHTML = Avatar.render(cfg);
      document.getElementById('pvpet').innerHTML = Avatar.pet(cfg);
      el.animate([{ transform: 'scale(.96)' }, { transform: 'scale(1)' }], 200);
      document.body.classList.toggle('dongho', cfg.artStyle === 'dongho');
    };
    const drawTabs = () => document.getElementById('gtabs').innerHTML = GROUPS.map(g => `<button data-g="${g.k}" class="${g.k === grp ? 'on' : ''}"><span class="gi">${g.icon}</span>${g.name}<small class="zh">${g.zh}</small></button>`).join('');
    const section = ([cat, name, zh]) => {
      const headOnly = ['face', 'eyes', 'nose', 'mouth', 'faceAcc', 'hair', 'hairColor', 'skin'].includes(cat);
      let h = `<div class="sec"><div class="sec-h">${name} <span class="zh">${zh}</span></div>`;
      if (cat === 'style') {
        h += `<div class="choices two">${[['chibi', 'Chibi dễ thương', 'Q版'], ['dongho', 'Tranh Đông Hồ', '东湖年画']].map(([k, v, z]) =>
          `<div class="choice ${cfg.artStyle === k ? 'on' : ''}" data-c="style" data-v="${k}">${Avatar.render(Object.assign({}, cfg, { artStyle: k }))}<b>${v}</b><span class="zh">${z}</span></div>`).join('')}</div>`;
      } else if (cat === 'skin' || cat === 'hairColor' || cat === 'outfitColor') {
        const list = cat === 'skin' ? (cfg.artStyle === 'dongho' ? Avatar.DH_SKIN : Avatar.SKINS) : cat === 'hairColor' ? Avatar.HAIR_COLORS : (cfg.artStyle === 'dongho' ? Avatar.DH_OUTFIT : Avatar.OUTFIT_COLORS);
        h += `<div class="row">${list.map((c, i) => `<div class="swatch ${cfg[cat] === i ? 'on' : ''}" data-c="${cat}" data-v="${i}" style="background:${c}"></div>`).join('')}</div>` + (cat === 'hairColor' && cfg.artStyle === 'dongho' ? '<p class="note">Tranh Đông Hồ luôn vẽ tóc đen.</p>' : '');
      } else if (cat === 'pet') {
        h += `<div class="choices">${Avatar.OPTIONS.pet.map(([k, v, z]) => `<div class="choice ${(cfg.pet || 'none') === k ? 'on' : ''}" data-c="pet" data-v="${k}"><div class="petbig">${k === 'none' ? '🚫' : Avatar.petSvg(k, { style: cfg.artStyle })}</div>${v}<span class="zh">${z}</span></div>`).join('')}</div>`;
      } else {
        h += `<div class="choices">${Avatar.OPTIONS[cat].map(([k, v, z]) => `<div class="choice ${cfg[cat] === k ? 'on' : ''}" data-c="${cat}" data-v="${k}">${Avatar.render(Object.assign({}, cfg, cat === 'gender' ? Object.assign({}, Avatar.DEFAULTS[k], WINTER[k], { artStyle: cfg.artStyle, skin: cfg.skin }) : { [cat]: k }), { head: headOnly })}${v}<span class="zh">${z}</span></div>`).join('')}</div>`;
      }
      return h + '</div>';
    };
    const drawChoices = () => {
      const el = document.getElementById('choices');
      el.innerHTML = GROUPS.find(g => g.k === grp).items.map(section).join('');
      el.querySelectorAll('[data-v]').forEach(x => x.onclick = () => {
        Sound.sfx('click'); const cat = x.dataset.c; let v = x.dataset.v;
        if (['skin', 'hairColor', 'outfitColor'].includes(cat)) v = Number(v);
        if (cat === 'style') cfg.artStyle = v;
        else if (cat === 'gender' && v !== cfg.gender) cfg = Object.assign({}, Avatar.DEFAULTS[v], WINTER[v], { skin: cfg.skin, artStyle: cfg.artStyle, pet: cfg.pet });
        else cfg[cat] = v;
        const sc = el.scrollTop; pv(); drawChoices(); el.scrollTop = sc;
      });
    };
    document.getElementById('gtabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; grp = b.dataset.g; Sound.sfx('click'); drawTabs(); drawChoices(); };
    document.getElementById('rnd').onclick = () => { cfg = Object.assign(Avatar.randomize(), { artStyle: cfg.artStyle }); pv(); drawChoices(); Sound.sfx('pop'); };
    document.getElementById('save').onclick = async () => { S.avatar = cfg; await api(`/api/games/${GID}/avatar`, { method: 'PUT', body: { avatar: cfg } }); applyStyle(); Sound.sfx('win'); map(); };
    if (!first) document.getElementById('back').onclick = () => { applyStyle(); map(); };
    drawTabs(); drawChoices(); pv();
  }

  // ========== BẢN ĐỒ ==========
  function unlocked(n) { return n === 1 || S.state.user.role === 'admin' || (S.state.levels[n - 1] && S.state.levels[n - 1].passed); }
  function map() {
    stopAll();
    const st = S.state; const sm = st.summary; const free = st.difficulty === 'free';
    const cur = LEVELS.find(l => !(st.levels[l.n] && st.levels[l.n].passed) && unlocked(l.n));
    const groups = [11, 12, 13, 0].map(ls => ({ ls, items: LEVELS.filter(l => l.lesson === ls) }));
    $app.innerHTML = `<div class="hud"><div class="title">❄️ Một tuần ở Bắc Kinh <small class="zh">北京的一个星期 · HSK2 第11–13课</small></div>
      <button id="snd" title="Nhạc nền">${Sound.music ? '🔊' : '🔈'}</button><button id="style" title="Đổi đồ hoạ">🎨 ${styleName() === 'dongho' ? 'Đông Hồ' : 'Chibi'}</button><button id="home" title="Về cổng">🏠</button></div>
      <div class="wrap"><div class="map-head"><div class="av" id="av" title="Sửa nhân vật">${avSvg()}<span class="pet-mini">${Avatar.pet(S.avatar)}</span></div>
      <div class="who"><h2>${esc(st.user.displayName)}</h2>
        <div class="pills"><span class="pill2">🏅 ${sm.totalScore}</span><span class="pill2">⭐ ${sm.stars}/${LEVELS.length * 3}</span><span class="pill2">🗺️ ${sm.completed}/${LEVELS.length}</span>
        ${free ? `<select id="dsel" class="pill2">${Object.entries(DIFF).map(([k, v]) => `<option value="${k}" ${S.diffKey === k ? 'selected' : ''}>${v.name} · ${'❤️'.repeat(v.lives)}</option>`).join('')}</select>` : `<span class="pill2">${D().name} · ${'❤️'.repeat(D().lives)}</span>`}</div></div>
      <div class="toolbar"><button class="white" id="edit">🧥 Nhân vật</button><button class="gold" id="rank">🏆 Xếp hạng</button></div></div>
      ${cur ? `<button class="green bigplay" id="play">▶ Chơi tiếp: Ải ${cur.n} · ${esc(cur.title)}</button>` : ''}<button class="bothu-big" id="bothu"><span class="bi">🀄</span><span class="bt"><b>Học bộ thủ <span class="zh">部首</span></b><small>Dễ: bài bộ thủ · Khó: ghép chữ thành từ</small></span><span class="ba">▶</span></button>
      ${groups.map(g => `<div class="lesson-row"><div class="lesson-h">${LESSON_NAME[g.ls]}</div><div class="road r${g.items.length}">${g.items.map(l => { const L = st.levels[l.n]; const ok = unlocked(l.n); const stars = L ? L.stars : 0;
        return `<div class="node ${ok ? '' : 'locked'} ${l.boss ? 'boss' : ''} ${cur && cur.n === l.n ? 'current' : ''}" data-n="${l.n}" title="${esc(l.day)} · ${esc(l.title)}">
        ${cur && cur.n === l.n ? `<div class="me-av">${avSvg({ head: true })}</div>` : ''}
        <div class="disk"><span class="ico">${ok ? l.icon : '🔒'}</span><span class="num">${l.n}</span></div>
        <div class="st">${L && L.passed ? '⭐'.repeat(stars) + '<span class="off">' + '⭐'.repeat(3 - stars) + '</span>' : ''}</div>
        <div class="nm">${esc(l.title)}</div><div class="dt">${esc(l.day)}</div></div>`; }).join('')}</div></div>`).join('')}<p class="note" style="text-align:center">Giọng đọc: <a href="https://github.com/hugolpz/audio-cmn/" target="_blank" rel="noopener">Audio-CMN</a> (CC BY-SA 4.0: Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez) · Kokoro</p></div>`;
    document.querySelectorAll('.node').forEach(n => n.onclick = () => { const k = Number(n.dataset.n); if (unlocked(k)) { Sound.sfx('click'); level(LEVELS[k - 1]); } else { Sound.sfx('bad'); n.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 300); } });
    const pl = document.getElementById('play'); if (pl) pl.onclick = () => level(cur);
    document.getElementById('edit').onclick = document.getElementById('av').onclick = () => creator(false);
    document.getElementById('style').onclick = async () => { S.avatar.artStyle = styleName() === 'dongho' ? 'chibi' : 'dongho'; applyStyle(); await api(`/api/games/${GID}/avatar`, { method: 'PUT', body: { avatar: S.avatar } }); map(); };
    document.getElementById('rank').onclick = showRank;
    document.getElementById('bothu').onclick = () => { Sound.sfx('click'); BoThu.open({ set: 'bk', speak: Sound.speak, sfx: Sound.sfx }); };
    document.getElementById('home').onclick = () => location.href = '/';
    document.getElementById('snd').onclick = () => { Sound.music = !Sound.music; map(); };
    const ds = document.getElementById('dsel');
    if (ds) ds.onchange = async () => { S.diffKey = ds.value; S.showPy = D().py === 'show'; S.showVi = D().vi; await api(`/api/games/${GID}/difficulty`, { method: 'PUT', body: { difficulty: ds.value } }); map(); };
  }
  async function showRank() {
    const r = await api('/api/leaderboard?game=' + GID);
    modal(`<h2>🏆 Bảng xếp hạng <span class="zh">排行榜</span></h2>${rankTable(r.rows.slice(0, 30), r.me)}<p><button data-close>Đóng</button></p>`);
  }
  function rankTable(rows, me) {
    if (!rows.length) return '<p>Chưa có ai ghi điểm. Hãy là người đầu tiên!</p>';
    return `<table><tr><th>#</th><th></th><th>Tên</th><th>Điểm</th><th>⭐</th><th>Ải</th></tr>${rows.map(x => `<tr class="${x.userId === me ? 'me' : ''}"><td>${x.rank <= 3 ? ['🥇', '🥈', '🥉'][x.rank - 1] : x.rank}</td>
      <td><span class="mini">${x.avatar ? Avatar.render(x.avatar, { head: true }) : '🙂'}</span></td><td>${esc(x.displayName)}</td><td><b>${x.score}</b></td><td>${x.stars}</td><td>${x.completed}</td></tr>`).join('')}</table>`;
  }

  // ========== SÂN KHẤU ==========
  function stageHtml(scene, opts) {
    opts = opts || {};
    return `<div class="stage ${opts.cls || ''}" id="stage"><svg class="scene" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice">${SCENES[scene]()}</svg>
      <div class="layer" id="props"></div><div class="layer" id="npcs"></div><div class="layer" id="targets"></div><div class="layer" id="bubbles"></div>
      ${opts.noMe ? '' : `<div class="pet" id="pet" style="left:${petX(opts.meX || 14)}%">${Avatar.pet(S.avatar)}</div><div class="avatar" id="me" style="left:${opts.meX || 14}%">${avSvg(opts.meCfg ? { } : undefined)}</div>`}</div>`;
  }
  const meEl = () => document.getElementById('me');
  async function walkTo(x) {
    const m = meEl(); if (!m) return;
    const cur = parseFloat(m.style.left);
    if (Math.abs(cur - x) < .5) return;
    m.classList.toggle('flip', x < cur); m.classList.add('walk'); m.style.left = x + '%';
    const pt = document.getElementById('pet'); if (pt) { pt.style.left = petX(x, x < cur) + '%'; pt.classList.toggle('flip', x < cur); pt.classList.add('hop'); setTimeout(() => pt.classList.remove('hop'), 1200); }
    await sleep(820); m.classList.remove('walk');
  }
  function anim(cls, el) { const m = el || meEl(); if (!m) return; m.classList.remove('jump', 'act', 'sad'); void m.offsetWidth; m.classList.add(cls); setTimeout(() => m.classList.remove(cls), 800); }
  function sparkleAt(x, y, e) { const st = document.getElementById('stage'); if (!st) return; for (let i = 0; i < 3; i++) { const s = document.createElement('div'); s.className = 'sparkle'; s.textContent = e || '✨'; s.style.left = (x + (i - 1) * 4) + '%'; s.style.top = (y - i * 3) + '%'; s.style.animationDelay = i * .12 + 's'; st.appendChild(s); setTimeout(() => s.remove(), 1500); } }
  function say(html, side, x, top) {
    const b = document.getElementById('bubbles'); if (!b) return;
    b.innerHTML = html ? `<div class="bubble" style="${side === 'left' ? 'left' : 'right'}:${x}%;top:${top == null ? 6 : top}%">${html}</div>` : '';
  }
  function addNpc(who, x, extra, cls) {
    const box = document.getElementById('npcs'); if (!box) return null;
    const n = document.createElement('div'); n.className = 'npc ' + (cls || ''); n.dataset.who = who; n.style.left = x + '%';
    n.innerHTML = npcSvg(who, false, extra); box.appendChild(n); return n;
  }
  function setMe(cfgExtra) { const m = meEl(); if (m) m.innerHTML = Avatar.render(Object.assign({}, S.avatar, cfgExtra || {})); }

  // ========== MỘT ẢI ==========
  let G = null;
  class Abort extends Error { }
  class Dead extends Error { }
  const timers = new Set();
  function stopAll() { timers.forEach(t => { clearInterval(t); clearTimeout(t); }); timers.clear(); Sound.stopSpeak(); }
  function level(L) {
    stopAll();
    G = { L, lives: D().lives, score: 0, combo: 0, maxCombo: 0, correct: 0, mistakes: 0, total: 0, start: Date.now(), id: Math.random() };
    intro(L);
  }
  const alive = g => { if (G !== g) throw new Abort(); };
  function hud(label) {
    return `<div class="hud"><button id="quit">✖</button><div class="title">Ải ${G.L.n}: ${esc(G.L.title)} <small><span class="zh">${G.L.zh}</span> · ${esc(G.L.py)} · ${esc(G.L.day)}</small></div>
      ${label ? `<span class="stat" id="lbl">${label}</span>` : ''}<span class="stat hearts" id="hearts"></span><span class="stat" id="score"></span><span class="stat" id="combo"></span><span class="stat timer" id="timer" style="display:none"></span></div>`;
  }
  function bindQuit() { const q = document.getElementById('quit'); if (q) q.onclick = () => { if (confirm('Thoát ải? Kết quả ải này sẽ không được lưu.')) { G = null; stopAll(); map(); } }; }
  function updHud() {
    const h = document.getElementById('hearts'); if (!h || !G) return;
    h.innerHTML = Array.from({ length: D().lives }, (_, i) => `<span class="${i < G.lives ? '' : 'lost'}">❤️</span>`).join('');
    document.getElementById('score').textContent = `🏅 ${G.score}`;
    document.getElementById('combo').textContent = G.combo > 1 ? `🔥 x${G.combo}` : '🔥 0';
  }
  function setLabel(t) { const l = document.getElementById('lbl'); if (l) l.textContent = t; }
  function setProgress(f) { const p = document.getElementById('prog'); if (p) p.style.width = Math.round(Math.max(0, Math.min(1, f)) * 100) + '%'; }

  // --- Mở đầu: hội thoại kể chuyện ---
  function intro(L) {
    let k = 0;
    $app.innerHTML = hud('📖 Câu chuyện') + `<div class="wrap">${stageHtml(L.scene, { meX: 22 })}
      <div class="panel story"><div class="story-top"><span class="q-kind">📅 ${esc(L.day)}</span><span class="note">${esc(L.story)}</span></div>
      <div id="line"></div>
      <div class="story-nav"><button class="white icon" id="prev">◀</button><div class="dots" id="dots"></div><button class="white icon" id="again">🔊</button><button class="gold" id="nextl">Tiếp ▶</button></div>
      <div class="row story-opts"><label><input type="checkbox" id="tpy" ${S.showPy ? 'checked' : ''}> Pinyin</label><label><input type="checkbox" id="tvi" ${S.showVi ? 'checked' : ''}> Tiếng Việt</label>
      ${L.lesson ? '<button class="white small" id="vocab">📚 Từ mới & ngữ pháp</button>' : ''}<span style="flex:1"></span><button class="green" id="go">▶ Vào chơi</button></div></div></div>`;
    bindQuit(); updHud();
    const npcs = [...new Set(L.dialogue.filter(d => !d.me).map(d => d.who))];
    const xs = npcs.map((_, i) => npcs.length > 1 ? 62 + i * (28 / (npcs.length - 1)) : 74);
    npcs.forEach((w, i) => addNpc(w, xs[i]));
    const face = d => d.me ? avSvg({ head: true }) : npcSvg(d.who, true);
    const show = (i, speak) => {
      k = Math.max(0, Math.min(L.dialogue.length - 1, i)); const d = L.dialogue[k];
      document.getElementById('line').innerHTML = `<div class="line big ${d.me ? 'me' : ''}"><div class="face">${face(d)}</div><div class="say"><div class="name">${d.me ? esc(S.state.user.displayName) + ' (bạn)' : `${d.who} · ${esc(NPC_VI[d.who] || '')}`}</div>
        <div class="zh">${esc(d.zh)}</div>${S.showPy ? `<div class="q-py">${esc(d.py)}</div>` : ''}${S.showVi ? `<div class="q-vi">${esc(d.vi)}</div>` : ''}</div></div>`;
      document.getElementById('dots').innerHTML = L.dialogue.map((_, j) => `<span class="${j === k ? 'on' : j < k ? 'done' : ''}"></span>`).join('');
      document.querySelectorAll('.npc').forEach(n => n.classList.toggle('talk', !d.me && n.dataset.who === d.who));
      const b = `<div class="zh">${esc(d.zh)}</div>${S.showPy ? `<div class="py">${esc(d.py)}</div>` : ''}`;
      if (d.me) { anim('jump'); say(b, 'left', 12); } else { const lx = xs[npcs.indexOf(d.who)]; say(b, 'right', Math.max(2, 100 - lx - 8)); }
      document.getElementById('nextl').textContent = k === L.dialogue.length - 1 ? 'Nghe lại ↺' : 'Tiếp ▶';
      document.getElementById('go').classList.toggle('pulse', k === L.dialogue.length - 1);
      if (speak) Sound.speak(d.zh);
    };
    document.getElementById('prev').onclick = () => show(k - 1, true);
    document.getElementById('nextl').onclick = () => show(k === L.dialogue.length - 1 ? 0 : k + 1, true);
    document.getElementById('again').onclick = () => Sound.speak(L.dialogue[k].zh);
    document.getElementById('tpy').onchange = e => { S.showPy = e.target.checked; show(k); };
    document.getElementById('tvi').onchange = e => { S.showVi = e.target.checked; show(k); };
    const vb = document.getElementById('vocab'); if (vb) vb.onclick = () => vocabModal(L.lesson);
    document.getElementById('go').onclick = () => play(L);
    show(0, false);
    const g = G; setTimeout(() => { if (G === g && document.getElementById('line')) Sound.speak(L.dialogue[0].zh); }, 900);
    if (!Sound.hasVoice()) setTimeout(() => { const c = document.getElementById('line'); if (c) c.insertAdjacentHTML('afterend', '<p class="note">⚠️ Máy chưa có giọng đọc tiếng Trung. Hãy dùng Chrome hoặc Edge để nghe phát âm.</p>'); }, 1500);
  }
  function vocabModal(ls) {
    const words = lessonWords(ls); const gr = GRAMMAR[ls];
    const m = modal(`<h2>📚 Từ mới Bài ${ls} <span class="zh">生词</span></h2><p class="note">Bấm vào thẻ để nghe.</p><div class="cards">${words.map(w => `<div class="vcard" data-zh="${esc(w.zh)}">${IMG[w.zh] ? `<img src="img/${IMG[w.zh]}.jpg" alt="" loading="lazy">` : ''}<div class="zh">${esc(w.zh)}</div><div class="py">${esc(w.py)}</div><div class="vi">${esc(w.vi)}</div></div>`).join('')}</div>
      ${gr ? `<div class="grammar"><h3>📐 ${esc(gr.title)}</h3><p>${esc(gr.vi)}</p>${gr.ex.map((e, i) => `<div class="ex"><button class="spk" data-ex="${i}">🔊</button><div><div class="zh">${esc(e.zh)}</div><div class="q-py">${esc(e.py)}</div><div class="q-vi">${esc(e.vi)}</div></div></div>`).join('')}</div>` : ''}
      <p><button data-close>Đóng</button></p>`, 'wide');
    m.querySelectorAll('.vcard').forEach(c => c.onclick = () => { Sound.speak(c.dataset.zh); c.animate([{ transform: 'scale(1.08)' }, { transform: 'scale(1)' }], 300); });
    m.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => Sound.speak(gr.ex[b.dataset.ex].zh));
  }

  // --- Chạy trò chơi của ải ---
  async function play(L) {
    stopAll();
    const g = G; G.start = Date.now();
    $app.innerHTML = hud('⚔️') + `<div class="wrap"><div class="progress"><div id="prog"></div></div><div id="game"></div></div>`;
    bindQuit(); updHud();
    try {
      await PLAY[L.kind](L, E);
      alive(g);
      await win();
    } catch (e) {
      if (e instanceof Abort) return;
      if (e instanceof Dead) { if (G === g) fail(); return; }
      console.error(e);
      if (G === g) $app.querySelector('#game').insertAdjacentHTML('beforeend', `<p class="note">⚠️ Lỗi: ${esc(e.message)}</p>`);
    }
  }

  // --- Chấm điểm ---
  function ok(factor, x, y) {
    G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo); G.correct++; G.total++;
    const pts = Math.round(100 * D().mult * (factor == null ? 1 : factor)) + Math.min(G.combo - 1, 5) * 20;
    G.score += pts; Sound.sfx('ok'); updHud(); floatText('+' + pts, 'ok', x, y);
    return pts;
  }
  function bad(x, y, noLife) {
    G.combo = 0; G.mistakes++; G.total++;
    if (!noLife) G.lives--;
    Sound.sfx('bad'); anim('sad'); updHud(); floatText(noLife ? '✗' : '−1 ❤️', 'no', x, y);
    if (G.lives <= 0) { const g = G; setTimeout(() => { if (G === g) { } }, 0); return true; }
    return false;
  }
  function floatText(t, cls, x, y) {
    const el = document.createElement('div'); el.className = 'floatpt ' + cls; el.textContent = t;
    el.style.left = (x == null ? 50 : x) + 'vw'; el.style.top = (y == null ? 30 : y) + 'vh';
    document.body.appendChild(el); setTimeout(() => el.remove(), 1200);
  }
  const checkDead = () => { if (G && G.lives <= 0) throw new Dead(); };

  // --- Các khối câu hỏi dùng chung (trả về Promise) ---
  const speakBtn = (zh, label) => `<button class="spk" data-say="${esc(zh)}">🔊 ${label || 'Nghe'}</button>`;
  function bindSay(p) { p.querySelectorAll('[data-say]').forEach(b => b.onclick = () => Sound.speak(b.dataset.say)); }
  const fullLine = (zh, py, vi) => `<span class="zh" style="font-size:20px">${esc(zh)}</span> ${speakBtn(zh)}${py ? `<div class="q-py">${esc(py)}</div>` : ''}${vi ? `<div class="q-vi">${esc(vi)}</div>` : ''}`;
  function feedback(p, good, html, waitBtn) {
    const g = G;
    return new Promise(res => {
      p.insertAdjacentHTML('beforeend', `<div class="feedback ${good ? 'ok' : 'no'}">${good ? '✅ Đúng rồi! <span class="zh">太棒了！</span>' : (G.lives <= 0 ? '💔 Hết mạng rồi!' : '❌ Chưa đúng — mất 1 ❤️ <span class="zh">再试试！</span>')}${html ? `<div style="margin-top:6px">${html}</div>` : ''}</div>`);
      bindSay(p);
      if (!waitBtn && good) { const t = setTimeout(() => { timers.delete(t); if (G === g) res(); }, 1000); timers.add(t); return; }
      p.insertAdjacentHTML('beforeend', `<div class="row" style="justify-content:flex-end;margin-top:10px"><button class="contbtn">${G.lives <= 0 ? 'Xem kết quả' : 'Tiếp tục →'}</button></div>`);
      const b = p.querySelector('.contbtn:last-of-type'); b.focus(); b.onclick = () => { b.disabled = true; res(); };
    }).then(() => { alive(g); checkDead(); });
  }
  // Trắc nghiệm: { kind, q, zh, py, vi, img, options:[{html, ok}], explain, say }
  function ask(p, o) {
    const g = G;
    return new Promise(res => {
      p.innerHTML = `${o.kind ? `<div class="q-kind">${o.kind}</div>` : ''}${o.img ? `<img class="qimg" src="img/${o.img}.jpg" alt="">` : ''}${o.q ? `<div class="q-sub">${o.q}</div>` : ''}
        ${o.zh ? `<div class="q-main">${o.hideZh ? '<span style="opacity:.35">？？？</span>' : esc(o.zh)} ${speakBtn(o.say || o.zh)}</div>${o.hideZh ? '' : pyHtml(o.py)}${viHtml(o.vi)}` : ''}<div class="opts ${o.cols ? 'c' + o.cols : ''}"></div>`;
      bindSay(p);
      if (o.zh && o.autoSpeak !== false) Sound.speak(o.say || o.zh);
      const box = p.querySelector('.opts');
      const opts = o.keepOrder ? o.options : shuffle(o.options);
      let stopT = null;
      const pick = (i, btn) => {
        if (stopT) stopT();
        box.querySelectorAll('button').forEach(b => b.disabled = true);
        const right = i >= 0 && opts[i].ok;
        if (btn) btn.classList.add(right ? 'right' : 'wrong');
        box.querySelectorAll('button').forEach((b, j) => { if (opts[j].ok) b.classList.add('right'); });
        if (o.onPick) o.onPick(right, i >= 0 ? opts[i] : null);
        if (right) { ok(o.factor); feedback(p, true, o.explainOk ? o.explain : '', !!o.explainOk).then(() => res(true)); }
        else { bad(); const a = opts.find(x => x.ok); const ans = a && a.zh && (a.py || a.vi) ? `<div>Đáp án: ${fullLine(a.zh, a.py, a.vi)}</div>` : ''; feedback(p, false, (i < 0 ? '⏱ Hết giờ! ' : '') + (o.explain || '') + ans, true).then(() => res(false)); }
      };
      opts.forEach((op, i) => { const b = document.createElement('button'); b.className = 'opt'; b.innerHTML = op.html; b.onclick = () => { Sound.sfx('click'); pick(i, b); }; box.appendChild(b); });
      if (o.time) stopT = countdown(Math.round(o.time * D().timer), () => { if (G === g) pick(-1); });
    });
  }
  // Sắp xếp câu: { tiles:[], answers:[str], vi, py }
  function order(p, o) {
    const g = G;
    return new Promise(res => {
      const tiles = shuffle(o.tiles.map((t, i) => ({ t, i })));
      let picked = [];
      p.innerHTML = `<div class="q-kind">${o.kind || '🧩 Sắp xếp câu · 排序'}</div>${o.img ? `<img class="qimg small" src="img/${o.img}.jpg" alt="">` : ''}<div class="q-sub">${o.q || `Xếp thành câu: <i>${esc(o.vi)}</i>`}</div>
        <div class="tiles answer" id="ans"></div><div class="tiles" id="pool"></div>
        <div class="row" style="justify-content:flex-end"><button class="white" id="clr">↺ Làm lại</button><button id="chk" disabled>Kiểm tra</button></div>`;
      const draw = () => {
        p.querySelector('#ans').innerHTML = picked.map((x, k) => `<button class="tile" data-k="${k}">${esc(x.t)}</button>`).join('');
        p.querySelector('#pool').innerHTML = tiles.filter(x => !picked.includes(x)).map(x => `<button class="tile" data-i="${x.i}">${esc(x.t)}</button>`).join('');
        p.querySelectorAll('#pool .tile').forEach(b => b.onclick = () => { Sound.sfx('click'); picked.push(tiles.find(x => x.i == b.dataset.i)); draw(); });
        p.querySelectorAll('#ans .tile').forEach(b => b.onclick = () => { picked.splice(Number(b.dataset.k), 1); draw(); });
        p.querySelector('#chk').disabled = picked.length !== tiles.length;
      };
      draw();
      p.querySelector('#clr').onclick = () => { picked = []; draw(); };
      p.querySelector('#chk').onclick = () => {
        const got = cleanZh(picked.map(x => x.t).join(''));
        const good = o.answers.some(a => cleanZh(a) === got);
        p.querySelector('#chk').disabled = true; p.querySelector('#clr').disabled = true;
        p.querySelectorAll('.tile').forEach(b => b.disabled = true);
        Sound.speak(good ? picked.map(x => x.t).join('') : o.answers[0]);
        const info = fullLine(o.answers[0], o.py, o.vi) + (o.answers.length > 1 ? `<div class="note">Cũng đúng: ${o.answers.slice(1).map(esc).join(' / ')}</div>` : '');
        if (good) { ok(1.2); feedback(p, true, info, true).then(() => res(true)); } else { bad(); feedback(p, false, 'Câu đúng: ' + info, true).then(() => res(false)); }
      };
    }).then(r => { alive(g); return r; });
  }
  // Luyện nói
  function speakTask(p, t) {
    const g = G;
    return new Promise(res => {
      p.innerHTML = `<div class="q-kind">🎤 Luyện nói · 说</div><div class="q-sub">${t.q || 'Nghe mẫu rồi đọc to'}</div>
        <div class="q-main">${esc(t.zh)} ${speakBtn(t.zh, 'Nghe mẫu')}</div><div class="q-py">${esc(t.py)}</div><div class="q-vi">${esc(t.vi)}</div>
        <div class="row" style="margin-top:12px">${Sound.canListen ? '<button class="mic" id="mic">🎤 Bấm và đọc</button>' : ''}<button class="white" id="self">${Sound.canListen ? 'Không dùng micro được? Tự đọc to rồi bấm đây' : '✔ Tôi đã đọc to 3 lần'}</button></div><div id="heard" class="note" style="margin-top:8px"></div>`;
      bindSay(p); Sound.speak(t.zh);
      const finish = (f, msg) => { p.querySelectorAll('#mic,#self').forEach(b => b.disabled = true); anim('jump'); ok(f); feedback(p, true, msg, true).then(() => res(true)); };
      const mic = p.querySelector('#mic');
      if (mic) mic.onclick = async () => {
        mic.classList.add('on'); mic.textContent = '🎙️ Đang nghe…'; Sound.stopMusic();
        try {
          const alts = await Sound.listen(); if (G !== g) return;
          const best = Math.max(...alts.map(a => similarity(cleanZh(a), cleanZh(t.zh))));
          p.querySelector('#heard').innerHTML = `Máy nghe được: <span class="zh">${esc(alts[0])}</span> · khớp ${Math.round(best * 100)}%`;
          if (best >= .6) finish(1.5, `Phát âm tốt! (${Math.round(best * 100)}%)`); else { Sound.sfx('bad'); mic.textContent = '🎤 Đọc lại'; }
        } catch (e) { const h = p.querySelector('#heard'); if (h) h.textContent = e.message === 'not-allowed' ? 'Bạn chưa cho phép dùng micro. Hãy tự đọc to rồi bấm nút bên cạnh.' : 'Không nghe rõ, hãy thử lại hoặc tự đọc rồi bấm nút bên cạnh.'; mic.textContent = '🎤 Thử lại'; }
        mic.classList.remove('on'); if (Sound.music) Sound.startMusic();
      };
      p.querySelector('#self').onclick = () => finish(.5, 'Đã tự luyện đọc (nhận nửa điểm). Lần sau thử dùng micro để được trọn điểm nhé!');
    }).then(r => { alive(g); return r; });
  }
  function similarity(a, b) {
    if (!a || !b) return 0;
    const m = a.length, n = b.length; const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    return dp[m][n] / Math.max(m, n);
  }
  // Đồng hồ đếm ngược trên HUD. Trả về hàm dừng.
  function countdown(secs, onEnd, onTick) {
    const t = document.getElementById('timer'); let left = secs;
    const tick = () => { if (t) { t.style.display = ''; t.textContent = `⏱ ${left}s`; t.classList.toggle('low', left <= 5); } if (onTick) onTick(left); };
    tick();
    const id = setInterval(() => { left--; tick(); if (left <= 0) { stop(); onEnd(); } }, 1000); timers.add(id);
    function stop() { clearInterval(id); timers.delete(id); if (t) t.style.display = 'none'; }
    stop.add = s => { left += s; tick(); };
    stop.left = () => left;
    return stop;
  }
  // Chuyển cảnh
  function transition(text, ms) {
    const g = G;
    return new Promise(res => {
      const o = document.createElement('div'); o.className = 'transit'; o.innerHTML = `<div>${text}</div>`; document.body.appendChild(o);
      Sound.sfx('step');
      const t = setTimeout(() => { o.classList.add('out'); setTimeout(() => o.remove(), 500); timers.delete(t); res(); }, ms || 1700); timers.add(t);
    }).then(() => alive(g));
  }
  function wait(ms) { const g = G; return new Promise(r => { const t = setTimeout(() => { timers.delete(t); r(); }, ms); timers.add(t); }).then(() => alive(g)); }
  // Nút bấm chờ người chơi
  function button(p, label, cls) { const g = G; return new Promise(res => { p.insertAdjacentHTML('beforeend', `<div class="row" style="justify-content:center;margin-top:10px"><button class="${cls || 'green'} waitbtn">${label}</button></div>`); const b = p.querySelector('.waitbtn:last-of-type'); b.onclick = () => { b.disabled = true; res(); }; }).then(() => alive(g)); }
  // Hội thoại ngắn trong trò chơi (từng câu, bấm để tiếp)
  async function talk(p, lines) {
    for (const d of lines) {
      const g = G;
      p.innerHTML = `<div class="line big ${d.me ? 'me' : ''}"><div class="face">${d.me ? avSvg({ head: true }) : npcSvg(d.who, true)}</div><div class="say"><div class="name">${d.me ? 'Bạn' : `${d.who} · ${esc(NPC_VI[d.who] || '')}`}</div>
        <div class="zh">${esc(d.zh)} ${speakBtn(d.zh)}</div>${pyHtml(d.py)}${viHtml(d.vi)}</div></div>`;
      bindSay(p); Sound.speak(d.zh);
      if (d.me) { anim('jump'); say(`<div class="zh">${esc(d.zh)}</div>`, 'left', 10); } else say(`<div class="zh">${esc(d.zh)}</div>`, 'right', d.bx || 8);
      await button(p, 'Tiếp ▶', 'gold'); alive(g);
    }
    say('');
  }

  // --- Kết thúc ải ---
  async function win() {
    stopAll();
    const g = G; const L = G.L;
    const secs = Math.round((Date.now() - G.start) / 1000);
    const stars = G.mistakes === 0 ? 3 : G.mistakes <= 2 ? 2 : 1;
    const bonus = Math.round(G.lives * 60 * D().mult);
    G.score += bonus; updHud(); setProgress(1);
    Sound.sfx('win'); if (L.boss || L.kind === 'card') Sound.sfx('pop');
    particles(L.boss || L.kind === 'card' ? ['🎆', '🎇', '✨', '🧧'] : ['❄️', '⭐', '✨', '🎉'], 28, L.boss ? 'burst' : 'rain');
    let res = null;
    try { res = await api(`/api/games/${GID}/result`, { method: 'POST', body: { level: L.n, score: G.score, passed: true, stars, correct: G.correct, total: G.total, mistakes: G.mistakes, seconds: secs } }); } catch (e) { console.warn(e); }
    S.state = await api(`/api/games/${GID}/state`).catch(() => S.state);
    const lb = await api('/api/leaderboard?game=' + GID).catch(() => ({ rows: [] }));
    if (G !== g) return;
    const nextL = LEVELS[L.n];
    const m = modal(`<div style="font-size:60px">${L.boss ? '🏆' : '🎉'}</div><h2>Qua ải ${L.n}! <span class="zh">过关了！</span></h2>
      <div class="stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? '' : 'off'}">⭐</span>`).join('')}</div>
      <p style="font-size:20px">🏅 <b>${G.score}</b> điểm <span class="note">(gồm thưởng còn ${G.lives} ❤️: +${bonus})</span></p>
      <p>✅ Đúng ${G.correct} · ❌ Sai ${G.mistakes} · 🔥 Chuỗi dài nhất ${G.maxCombo} · ⏱ ${Math.floor(secs / 60)} phút ${secs % 60} giây</p>
      ${res && res.level && res.level.best > G.score ? `<p class="note">Kỷ lục của bạn ở ải này: ${res.level.best} điểm</p>` : (res ? '<p class="note">🎊 Kỷ lục mới của bạn!</p>' : '<p class="note">⚠️ Chưa lưu được điểm (mất mạng internet?)</p>')}
      <h3>🏆 Top 5</h3>${rankTable(lb.rows.slice(0, 5), lb.me)}
      <div class="row" style="justify-content:center;margin-top:14px"><button class="white" id="again">↺ Chơi lại</button><button class="white" id="tomap">🗺️ Bản đồ</button>${nextL ? `<button class="green" id="nx">Ải ${nextL.n} →</button>` : ''}</div>
      ${!nextL ? '<p style="margin-top:12px">🎊 Bạn đã hoàn thành một tuần ở Bắc Kinh! 新年快乐！</p>' : ''}`);
    m.querySelector('#again').onclick = () => { m.remove(); level(L); };
    m.querySelector('#tomap').onclick = () => { m.remove(); map(); };
    if (nextL) m.querySelector('#nx').onclick = () => { m.remove(); level(nextL); };
  }
  function fail(reason) {
    stopAll(); Sound.sfx('lose'); anim('sad');
    const L = G.L; const secs = Math.round((Date.now() - G.start) / 1000);
    api(`/api/games/${GID}/result`, { method: 'POST', body: { level: L.n, score: G.score, passed: false, correct: G.correct, total: G.total, mistakes: G.mistakes, seconds: secs } }).catch(() => { });
    const m = modal(`<div style="font-size:60px">💔</div><h2>${esc(reason || 'Hết mạng rồi!')} <span class="zh">加油！</span></h2>
      <p>Bạn đã làm đúng ${G.correct} lần. Ôn lại từ mới rồi thử lại nhé!</p>
      <div class="row" style="justify-content:center"><button class="white" id="tomap">🗺️ Bản đồ</button>${L.lesson ? '<button class="white" id="rev">📚 Ôn từ</button>' : ''}<button class="green" id="again">↺ Chơi lại</button></div>`);
    m.querySelector('#again').onclick = () => { m.remove(); level(L); play(L); };
    const rv = m.querySelector('#rev'); if (rv) rv.onclick = () => vocabModal(L.lesson);
    m.querySelector('#tomap').onclick = () => { m.remove(); map(); };
  }
  // Hết giờ ở trò chơi có đồng hồ tổng
  function timeUp() { throw new Dead(); }

  const E = {
    get G() { return G; }, S, D, DIFF, esc, shuffle, sample, sleep, wait, word, lessonWords, stripTone, cleanZh, avSvg, npcSvg, npcCfg, styleName,
    stageHtml, walkTo, anim, sparkleAt, say, addNpc, setMe, meEl, particles, modal,
    ok, bad, checkDead, alive, Abort, Dead, timeUp, feedback, ask, order, speakTask, countdown, transition, button, talk,
    pyHtml, viHtml, speakBtn, bindSay, fullLine, setLabel, setProgress, updHud, floatText, timers, failWith: r => { fail(r); throw new Abort(); }
  };
  window.E = E;
  window.PLAY = window.PLAY || {};
  boot().catch(e => { if (e.message !== 'login') $app.innerHTML = `<div class="loading">⚠️ ${esc(e.message)}</div>`; });
})();
