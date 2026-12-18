// Tết Việt – Hành trình Hán ngữ: bộ máy trò chơi
(function () {
  const GID = location.pathname.split('/')[2];
  const $app = document.getElementById('app');
  const DIFF = {
    easy: { name: 'Dễ', lives: 5, mult: 1, timer: 0, py: 'show', vi: true },
    normal: { name: 'Vừa', lives: 3, mult: 1.5, timer: 0, py: 'tap', vi: false },
    hard: { name: 'Khó', lives: 2, mult: 2, timer: 30, py: 'hide', vi: false }
  };
  // Nhân vật phụ vẽ cùng phong cách với nhân vật chính
  const NPC_CFG = {
    '妈妈': { gender: 'f', skin: 1, face: 'oval', hair: 'bun', hairColor: 1, eyes: 'smile', mouth: 'smile', outfit: 'aodai', outfitColor: 3, headAcc: 'none', faceAcc: 'blush', handAcc: 'none' },
    '爸爸': { gender: 'm', skin: 2, face: 'square', hair: 'side', hairColor: 0, eyes: 'round', mouth: 'grin', outfit: 'modern', outfitColor: 2, headAcc: 'none', faceAcc: 'none', handAcc: 'none' },
    '奶奶': { gender: 'f', skin: 2, face: 'round', hair: 'bun', hairColor: 5, eyes: 'smile', mouth: 'smile', outfit: 'baba', outfitColor: 5, headAcc: 'khanvan', faceAcc: 'glasses', handAcc: 'quat' },
    '爷爷': { gender: 'm', skin: 2, face: 'oval', hair: 'buzz', hairColor: 5, eyes: 'smile', mouth: 'smile', outfit: 'gam', outfitColor: 7, headAcc: 'khandong', faceAcc: 'mustache', handAcc: 'none' },
    '哥哥': { gender: 'm', skin: 1, face: 'oval', hair: 'spiky', hairColor: 1, eyes: 'big', mouth: 'grin', outfit: 'hoodie', outfitColor: 4, headAcc: 'none', faceAcc: 'none', handAcc: 'none' },
    '姐姐': { gender: 'f', skin: 0, face: 'heart', hair: 'ponytail', hairColor: 2, eyes: 'big', mouth: 'grin', outfit: 'modern', outfitColor: 3, headAcc: 'bow', faceAcc: 'blush', handAcc: 'none' },
    '阿姨': { gender: 'f', skin: 2, face: 'round', hair: 'bob', hairColor: 1, eyes: 'smile', mouth: 'grin', outfit: 'baba', outfitColor: 1, headAcc: 'nonla', faceAcc: 'blush', handAcc: 'none' },
    '老先生': { gender: 'm', skin: 2, face: 'oval', hair: 'topknot', hairColor: 5, eyes: 'smile', mouth: 'smile', outfit: 'gam', outfitColor: 5, headAcc: 'khandong', faceAcc: 'mustache', handAcc: 'quat' },
    '叔叔': { gender: 'm', skin: 3, face: 'square', hair: 'short', hairColor: 0, eyes: 'round', mouth: 'grin', outfit: 'baba', outfitColor: 4, headAcc: 'none', faceAcc: 'mustache', handAcc: 'none' },
    '姑姑': { gender: 'f', skin: 1, face: 'oval', hair: 'wavy', hairColor: 2, eyes: 'almond', mouth: 'smile', outfit: 'aodai', outfitColor: 1, headAcc: 'hoamai', faceAcc: 'none', handAcc: 'none' },
    '白家月': { gender: 'f', skin: 0, face: 'heart', hair: 'twinbuns', hairColor: 0, eyes: 'big', mouth: 'small', outfit: 'modern', outfitColor: 5, headAcc: 'none', faceAcc: 'blush', handAcc: 'none' },
    '安妮': { gender: 'f', skin: 0, face: 'oval', hair: 'curly', hairColor: 3, eyes: 'round', mouth: 'grin', outfit: 'hoodie', outfitColor: 1, headAcc: 'headband', faceAcc: 'freckles', handAcc: 'none' },
    '王老师': { gender: 'f', skin: 1, face: 'oval', hair: 'bob', hairColor: 0, eyes: 'almond', mouth: 'smile', outfit: 'aodai', outfitColor: 7, headAcc: 'none', faceAcc: 'glasses', handAcc: 'none' },
    '李文': { gender: 'm', skin: 1, face: 'round', hair: 'curly', hairColor: 1, eyes: 'round', mouth: 'grin', outfit: 'modern', outfitColor: 0, headAcc: 'none', faceAcc: 'glasses', handAcc: 'none' },
    '朋友': { gender: 'm', skin: 2, face: 'round', hair: 'spiky', hairColor: 0, eyes: 'big', mouth: 'teeth', outfit: 'hoodie', outfitColor: 2, headAcc: 'none', faceAcc: 'none', handAcc: 'none' },
    '王一飞': { gender: 'm', skin: 1, face: 'oval', hair: 'side', hairColor: 0, eyes: 'round', mouth: 'smile', outfit: 'modern', outfitColor: 7, headAcc: 'none', faceAcc: 'glasses', handAcc: 'none' }
  };
  const npcCfg = who => Object.assign({ artStyle: (S.avatar && S.avatar.artStyle) || 'chibi' }, NPC_CFG[who] || NPC_CFG['朋友']);
  const npcSvg = (who, head) => Avatar.render(npcCfg(who), { head: !!head });
  const NPC = new Proxy({}, { get: (_, who) => npcSvg(who, true) });
  const S = { state: null, avatar: null, diffKey: 'easy', showPy: true, showVi: true };

  // ---------- tiện ích ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const stripTone = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ü/g, 'v').toLowerCase().replace(/[^a-zv]/g, '');
  const cleanZh = s => s.replace(/[，。！？、：“”"'\s,.!?:…（）()]/g, '');
  async function api(url, opts) {
    opts = opts || {};
    const r = await fetch(url, { method: opts.method || 'GET', headers: opts.body ? { 'Content-Type': 'application/json' } : {}, body: opts.body ? JSON.stringify(opts.body) : undefined });
    const d = await r.json().catch(() => ({}));
    if (r.status === 401) { location.href = '/'; throw new Error('login'); }
    if (!r.ok) throw new Error(d.error || 'Lỗi ' + r.status);
    return d;
  }
  const word = zh => { const v = VOCAB[zh] || EXTRA[zh]; return v ? { zh, py: v[0], vi: v[1], lesson: v[2] } : { zh, py: '', vi: '' }; };
  const avSvg = (o) => Avatar.render(S.avatar, o);
  const styleName = () => (S.avatar && S.avatar.artStyle) === 'dongho' ? 'dongho' : 'chibi';
  function applyStyle() { document.body.classList.toggle('dongho', styleName() === 'dongho'); }
  function modal(html, cls) {
    const bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal ${cls || ''}">${html}</div>`; document.body.appendChild(bg);
    bg.addEventListener('click', e => { if (e.target.hasAttribute('data-close')) bg.remove(); });
    return bg;
  }
  const pyHtml = (py, cls) => {
    const mode = DIFF[S.diffKey].py;
    if (!py) return '';
    if (mode === 'show' || S.showPy) return `<div class="${cls || 'q-py'}">${esc(py)}</div>`;
    if (mode === 'tap') return `<div class="${cls || 'q-py'}"><button class="spk" onclick="this.outerHTML='${esc(py).replace(/'/g, '&#39;')}'">Hiện pinyin</button></div>`;
    return '';
  };
  const viHtml = (vi) => vi && (DIFF[S.diffKey].vi || S.showVi) ? `<div class="q-vi">${esc(vi)}</div>` : (vi ? `<div class="q-vi"><button class="spk" onclick="this.outerHTML='${esc(vi).replace(/'/g, '&#39;')}'">Nghĩa tiếng Việt</button></div>` : '');
  function particles(emojis, n, mode) {
    const fx = document.getElementById('fx');
    for (let i = 0; i < n; i++) {
      const p = document.createElement('div'); p.className = 'fx-p'; p.textContent = emojis[i % emojis.length];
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
    S.showPy = DIFF[S.diffKey].py === 'show'; S.showVi = DIFF[S.diffKey].vi;
    applyStyle();
    document.addEventListener('pointerdown', () => { Sound.unlock(); Sound.startMusic(); }, { once: true });
    if (!S.avatar) creator(true); else map();
  }

  // ========== TẠO NHÂN VẬT ==========
  const GROUPS = [
    { k: 'base', icon: '🧍', name: 'Cơ bản', zh: '基本', items: [['style', 'Phong cách vẽ', '画风'], ['gender', 'Giới tính', '性别'], ['skin', 'Màu da', '肤色']] },
    { k: 'face', icon: '😊', name: 'Khuôn mặt', zh: '脸', items: [['face', 'Dáng mặt', '脸型'], ['eyes', 'Mắt', '眼睛'], ['mouth', 'Miệng', '嘴巴'], ['nose', 'Mũi', '鼻子'], ['faceAcc', 'Trang điểm & kính', '脸饰']] },
    { k: 'hair', icon: '💇', name: 'Tóc', zh: '头发', items: [['hair', 'Kiểu tóc', '发型'], ['hairColor', 'Màu tóc', '发色']] },
    { k: 'outfit', icon: '👘', name: 'Trang phục', zh: '衣服', items: [['outfit', 'Bộ đồ', '衣服'], ['outfitColor', 'Màu áo', '颜色']] },
    { k: 'acc', icon: '🎀', name: 'Phụ kiện', zh: '配饰', items: [['headAcc', 'Trên đầu', '头饰'], ['handAcc', 'Cầm trên tay', '手持'], ['pet', 'Thú cưng đi cùng', '宠物']] }
  ];
  function creator(first) {
    let cfg = Object.assign({}, S.avatar || Avatar.DEFAULTS.f);
    if (!cfg.artStyle) cfg.artStyle = 'chibi';
    let grp = 'base';
    $app.innerHTML = `<div class="hud"><div class="title">✨ Tạo nhân vật <small class="zh">创造你的角色</small></div>${first ? '' : '<button id="back">↩ Bản đồ</button>'}</div>
      <div class="wrap"><div class="creator"><div class="preview"><div class="big"><div id="pv"></div><div class="pv-pet" id="pvpet"></div></div>
      <div class="row" style="justify-content:center;margin-top:6px"><button class="white" id="rnd">🎲 Ngẫu nhiên</button><button class="green" id="save">✔ Xong</button></div></div>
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
        h += `<div class="choices">${Avatar.OPTIONS[cat].map(([k, v, z]) => `<div class="choice ${cfg[cat] === k ? 'on' : ''}" data-c="${cat}" data-v="${k}">${Avatar.render(Object.assign({}, cfg, cat === 'gender' ? Object.assign({}, Avatar.DEFAULTS[k], { artStyle: cfg.artStyle, skin: cfg.skin }) : { [cat]: k }), { head: headOnly })}${v}<span class="zh">${z}</span></div>`).join('')}</div>`;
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
        else if (cat === 'gender' && v !== cfg.gender) cfg = Object.assign({}, Avatar.DEFAULTS[v], { skin: cfg.skin, artStyle: cfg.artStyle, pet: cfg.pet });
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
    const st = S.state; const sm = st.summary;
    const free = st.difficulty === 'free';
    const cur = LEVELS.find(l => !(st.levels[l.n] && st.levels[l.n].passed) && unlocked(l.n));
    $app.innerHTML = `<div class="hud"><div class="title">🧧 Tết Việt <small class="zh">过越南春节 · Bài 14–15</small></div>
      <button id="snd" title="Nhạc nền">${Sound.music ? '🔊' : '🔈'}</button><button id="style" title="Đổi đồ hoạ">🎨 ${styleName() === 'dongho' ? 'Đông Hồ' : 'Chibi'}</button><button id="home" title="Về cổng">🏠</button></div>
      <div class="wrap"><div class="map-head"><div class="av" id="av" title="Sửa nhân vật">${avSvg()}<span class="pet-mini">${Avatar.pet(S.avatar)}</span></div>
      <div class="who"><h2>${esc(st.user.displayName)}</h2>
        <div class="pills"><span class="pill2">🏅 ${sm.totalScore}</span><span class="pill2">⭐ ${sm.stars}/30</span><span class="pill2">🗺️ ${sm.completed}/10</span>
        ${free ? `<select id="dsel" class="pill2">${Object.entries(DIFF).map(([k, v]) => `<option value="${k}" ${S.diffKey === k ? 'selected' : ''}>${v.name} · ${'❤️'.repeat(v.lives)}</option>`).join('')}</select>` : `<span class="pill2">${DIFF[S.diffKey].name} · ${'❤️'.repeat(DIFF[S.diffKey].lives)}</span>`}</div></div>
      <div class="toolbar"><button class="white" id="edit">👗 Nhân vật</button><button class="gold" id="rank">🏆 Xếp hạng</button></div></div>
      ${cur ? `<button class="green bigplay" id="play">▶ Chơi tiếp: Ải ${cur.n} · ${esc(cur.title)}</button>` : ''}<button class="bothu-big" id="bothu"><span class="bi">🀄</span><span class="bt"><b>Học bộ thủ <span class="zh">部首</span></b><small>Dễ: bài bộ thủ · Khó: ghép chữ thành từ</small></span><span class="ba">▶</span></button>
      <div class="road">${LEVELS.map((l, i) => { const L = st.levels[l.n]; const ok = unlocked(l.n); const stars = L ? L.stars : 0;
        return `<div class="node ${ok ? '' : 'locked'} ${l.boss ? 'boss' : ''} ${cur && cur.n === l.n ? 'current' : ''} ${i % 2 ? 'down' : ''}" data-n="${l.n}" title="${esc(l.date)} · ${esc(l.title)}">
        ${cur && cur.n === l.n ? `<div class="me-av">${avSvg({ head: true })}</div>` : ''}
        <div class="disk"><span class="ico">${ok ? LEVEL_ICON[l.n - 1] : '🔒'}</span><span class="num">${l.n}</span></div>
        <div class="st">${L && L.passed ? '⭐'.repeat(stars) + '<span class="off">' + '⭐'.repeat(3 - stars) + '</span>' : ''}</div>
        <div class="nm">${esc(l.title)}</div></div>`; }).join('')}</div></div>`;
    document.querySelectorAll('.node').forEach(n => n.onclick = () => { const k = Number(n.dataset.n); if (unlocked(k)) { Sound.sfx('click'); level(LEVELS[k - 1]); } else { Sound.sfx('bad'); n.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 300); } });
    const pl = document.getElementById('play'); if (pl) pl.onclick = () => level(cur);
    document.getElementById('edit').onclick = document.getElementById('av').onclick = () => creator(false);
    document.getElementById('style').onclick = async () => { S.avatar.artStyle = styleName() === 'dongho' ? 'chibi' : 'dongho'; applyStyle(); await api(`/api/games/${GID}/avatar`, { method: 'PUT', body: { avatar: S.avatar } }); map(); };
    document.getElementById('rank').onclick = showRank;
    document.getElementById('bothu').onclick = () => { Sound.sfx('click'); BoThu.open({ set: 'tet', speak: Sound.speak, sfx: Sound.sfx }); };
    document.getElementById('home').onclick = () => location.href = '/';
    document.getElementById('snd').onclick = () => { Sound.music = !Sound.music; map(); };
    const ds = document.getElementById('dsel');
    if (ds) ds.onchange = async () => { S.diffKey = ds.value; S.showPy = DIFF[S.diffKey].py === 'show'; S.showVi = DIFF[S.diffKey].vi; await api(`/api/games/${GID}/difficulty`, { method: 'PUT', body: { difficulty: ds.value } }); map(); };
  }
  const LEVEL_ICON = ['🚂', '✈️', '🧹', '🐟', '🛒', '🟩', '🖌️', '🌸', '🎆', '🧧'];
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
  function stageHtml(L) {
    return `<div class="stage" id="stage"><svg class="scene" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice">${SCENES[L.scene]()}</svg>
      <div class="layer" id="props">${L.props.map((p, i) => `<div class="prop ${p.vanish ? '' : 'hidden'}" data-i="${i}" style="left:${p.x}%;top:${p.y}%">${p.e}</div>`).join('')}</div>
      <div class="layer" id="targets"></div><div class="layer" id="bubbles"></div>
      <div class="pet" id="pet" style="left:5%">${Avatar.pet(S.avatar)}</div><div class="avatar" id="me" style="left:12%">${avSvg()}</div></div>`;
  }
  const meEl = () => document.getElementById('me');
  async function walkTo(x) {
    const m = meEl(); if (!m) return;
    const cur = parseFloat(m.style.left);
    m.classList.toggle('flip', x < cur); m.classList.add('walk'); m.style.left = x + '%';
    const pt = document.getElementById('pet'); if (pt) { pt.style.left = (x < cur ? x + 8 : x - 8) + '%'; pt.classList.add('hop'); setTimeout(() => pt.classList.remove('hop'), 1200); }
    await sleep(820); m.classList.remove('walk');
  }
  // Chỗ đứng gần vị trí mong muốn nhất mà không che thẻ nào trong cảnh
  function freeX(prefer, xs) {
    let best = null, bestCost = 1e9;
    for (let x = 6; x <= 94; x += 1) {
      const gap = Math.min(...xs.map(t => Math.abs(t - x)), 99);
      const cost = gap >= 12 ? Math.abs(x - prefer) : 1000 - gap * 10;
      if (cost < bestCost) { bestCost = cost; best = x; }
    }
    return best;
  }
  function anim(cls) { const m = meEl(); if (!m) return; const pt = document.getElementById('pet'); if (pt && cls !== 'sad') { pt.classList.remove('hop'); void pt.offsetWidth; pt.classList.add('hop'); } m.classList.remove('jump', 'act', 'sad'); void m.offsetWidth; m.classList.add(cls); setTimeout(() => m.classList.remove(cls), 800); }
  function sparkleAt(x, y, e) { const st = document.getElementById('stage'); if (!st) return; for (let i = 0; i < 3; i++) { const s = document.createElement('div'); s.className = 'sparkle'; s.textContent = e || '✨'; s.style.left = (x + (i - 1) * 4) + '%'; s.style.top = (y - i * 3) + '%'; s.style.animationDelay = i * .12 + 's'; st.appendChild(s); setTimeout(() => s.remove(), 1500); } }
  function say(text, side, x) {
    const b = document.getElementById('bubbles'); if (!b) return;
    b.innerHTML = `<div class="bubble" style="${side === 'left' ? 'left' : 'right'}:${x}%;top:8%">${text}</div>`;
  }

  // ========== MỘT ẢI ==========
  let G = null; // trạng thái ải
  function level(L) {
    G = { L, lives: DIFF[S.diffKey].lives, score: 0, combo: 0, maxCombo: 0, correct: 0, mistakes: 0, idx: 0, start: Date.now(), tasks: buildTasks(L), propStep: 0, timer: null, pyUsed: 0 };
    intro();
  }
  function hud(extra) {
    const D = DIFF[S.diffKey];
    return `<div class="hud"><button id="quit">✖</button><div class="title">Ải ${G.L.n}: ${esc(G.L.title)} <small><span class="zh">${G.L.zh}</span> · ${esc(G.L.py)} · ${esc(G.L.date)}</small></div>
      ${extra || ''}</div>`;
  }
  function bindQuit() { const q = document.getElementById('quit'); if (q) q.onclick = () => { stopTimer(); if (confirm('Thoát ải? Kết quả ải này sẽ không được lưu.')) map(); }; }

  // --- Phần 1: Hội thoại (kể chuyện từng câu) ---
  function intro() {
    const L = G.L;
    let k = 0, full = false;
    $app.innerHTML = hud(`<span class="stat">📖 1/3 Hội thoại</span>`) + `<div class="wrap">${stageHtml(L)}
      <div class="panel story"><div class="story-top"><span class="q-kind">📜 ${esc(L.date)}</span><span class="note">${esc(L.story)}</span></div>
      <div id="line"></div>
      <div class="story-nav"><button class="white icon" id="prev">◀</button><div class="dots" id="dots"></div><button class="white icon" id="again">🔊</button><button class="gold" id="nextl">Tiếp ▶</button></div>
      <div class="row story-opts"><label><input type="checkbox" id="tpy" ${S.showPy ? 'checked' : ''}> Pinyin</label><label><input type="checkbox" id="tvi" ${S.showVi ? 'checked' : ''}> Tiếng Việt</label>
      <button class="white small" id="full">📜 Xem cả đoạn</button><span style="flex:1"></span><button class="green" id="next">Học từ mới →</button></div>
      <div class="chat" id="chat" style="display:none"></div></div></div>`;
    bindQuit();
    const npcs = [...new Set(L.dialogue.filter(d => !d.me).map(d => d.who))];
    const st = document.getElementById('stage');
    npcs.forEach((w, i) => { const n = document.createElement('div'); n.className = 'npc'; n.dataset.who = w; n.style.left = (npcs.length > 2 ? 60 + i * (32 / (npcs.length - 1)) : 72 + i * 14) + '%'; n.innerHTML = npcSvg(w); st.appendChild(n); });
    walkTo(36);
    const face = d => d.me ? avSvg({ head: true }) : (NPC[d.who] || '🙂');
    const show = (i, speak) => {
      k = Math.max(0, Math.min(L.dialogue.length - 1, i)); const d = L.dialogue[k];
      document.getElementById('line').innerHTML = `<div class="line big ${d.me ? 'me' : ''}"><div class="face">${face(d)}</div><div class="say"><div class="name">${d.me ? esc(S.state.user.displayName) + ' (bạn)' : `${d.who} · ${esc(d.whoVi)}`}</div>
        <div class="zh">${esc(d.zh)}</div>${S.showPy ? `<div class="q-py">${esc(d.py)}</div>` : ''}${S.showVi ? `<div class="q-vi">${esc(d.vi)}</div>` : ''}</div></div>`;
      document.getElementById('dots').innerHTML = L.dialogue.map((_, j) => `<span class="${j === k ? 'on' : j < k ? 'done' : ''}"></span>`).join('');
      document.querySelectorAll('.npc').forEach(n => n.classList.toggle('talk', !d.me && n.dataset.who === d.who));
      const b = `<div class="zh">${esc(d.zh)}</div>${S.showPy ? `<div class="py">${esc(d.py)}</div>` : ''}`;
      if (d.me) { anim('jump'); say(b, 'left', 26); } else { const idx = npcs.indexOf(d.who); const lx = npcs.length > 2 ? 60 + idx * (32 / (npcs.length - 1)) : 72 + idx * 14; say(b, 'right', Math.max(2, 100 - lx - 6)); }
      document.getElementById('nextl').textContent = k === L.dialogue.length - 1 ? 'Nghe lại ↺' : 'Tiếp ▶';
      document.getElementById('next').classList.toggle('pulse', k === L.dialogue.length - 1);
      if (speak) Sound.speak(d.zh);
    };
    const drawChat = () => {
      document.getElementById('chat').innerHTML = L.dialogue.map((d, i) => `<div class="line ${d.me ? 'me' : ''}"><div class="face">${face(d)}</div>
        <div class="say"><div class="zh">${esc(d.zh)} <button class="spk" data-i="${i}">🔊</button></div>${S.showPy ? `<div class="q-py">${esc(d.py)}</div>` : ''}${S.showVi ? `<div class="q-vi">${esc(d.vi)}</div>` : ''}</div></div>`).join('');
      document.querySelectorAll('#chat .spk').forEach(b => b.onclick = () => { show(+b.dataset.i, true); });
    };
    document.getElementById('prev').onclick = () => show(k - 1, true);
    document.getElementById('nextl').onclick = () => show(k === L.dialogue.length - 1 ? 0 : k + 1, true);
    document.getElementById('again').onclick = () => Sound.speak(L.dialogue[k].zh);
    document.getElementById('full').onclick = () => { full = !full; document.getElementById('chat').style.display = full ? '' : 'none'; if (full) drawChat(); };
    document.getElementById('tpy').onchange = e => { S.showPy = e.target.checked; show(k); if (full) drawChat(); };
    document.getElementById('tvi').onchange = e => { S.showVi = e.target.checked; show(k); if (full) drawChat(); };
    document.getElementById('next').onclick = learn;
    show(0, false);
    setTimeout(() => { if (document.getElementById('line')) Sound.speak(L.dialogue[0].zh); }, 900);
    if (!Sound.hasVoice()) setTimeout(() => { const c = document.getElementById('line'); if (c) c.insertAdjacentHTML('afterend', '<p class="note">⚠️ Máy chưa có giọng đọc tiếng Trung. Hãy dùng Chrome hoặc Edge để nghe phát âm.</p>'); }, 1500);
  }

  // --- Phần 2: Học từ & ngữ pháp ---
  function learn() {
    const L = G.L; speechSynthesis && speechSynthesis.cancel();
    const words = L.vocab.map(word);
    $app.innerHTML = hud(`<span class="stat">📚 2/3 Học từ</span>`) + `<div class="wrap"><div class="panel">
      <div class="q-kind">Từ mới · 生词 — bấm vào thẻ để nghe</div><div class="cards">${words.map(w => `<div class="vcard" data-zh="${esc(w.zh)}">${IMG[w.zh] ? `<img src="img/${IMG[w.zh]}.jpg" alt="" loading="lazy">` : ''}<div class="zh">${esc(w.zh)}</div><div class="py">${esc(w.py)}</div><div class="vi">${esc(w.vi)}</div><span class="tag">Bài ${w.lesson}</span></div>`).join('')}</div>
      <div class="grammar"><h3>📐 ${esc(L.grammar.title)}</h3><p>${esc(L.grammar.vi)}</p>${L.grammar.ex.map((e, i) => `<div class="ex"><button class="spk" data-ex="${i}">🔊</button><div><div class="zh">${esc(e.zh)}</div><div class="q-py">${esc(e.py)}</div><div class="q-vi">${esc(e.vi)}</div></div></div>`).join('')}</div>
      <div class="row" style="justify-content:space-between;margin-top:14px"><button class="white" id="back">← Xem lại hội thoại</button>
      <button class="green" id="go">⚔️ Bắt đầu thử thách (${G.tasks.length} câu · ${G.lives} ❤️)</button></div></div></div>`;
    bindQuit();
    document.querySelectorAll('.vcard').forEach(c => c.onclick = () => { Sound.speak(c.dataset.zh); c.animate([{ transform: 'scale(1.08)' }, { transform: 'scale(1)' }], 300); });
    document.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => Sound.speak(L.grammar.ex[b.dataset.ex].zh));
    document.getElementById('back').onclick = intro;
    document.getElementById('go').onclick = () => { G.start = Date.now(); challenge(); };
  }

  // --- Sinh câu hỏi tự động ---
  function buildTasks(L) {
    const custom = L.tasks.slice();
    const speak = custom.pop();
    const pool = L.vocab.map(word);
    const allLesson = Object.keys(VOCAB).map(word);
    const distinct = (w, list, n) => sample(list.filter(x => x.zh !== w.zh && stripTone(x.py) !== stripTone(w.py) && x.vi !== w.vi), n);
    const pickW = (avoid) => { const c = shuffle(pool.filter(w => !avoid.includes(w.zh))); return c[0] || pool[0]; };
    const used = [];
    const mk = {
      match: () => ({ t: 'match', pairs: sample(pool.filter((w, i, a) => a.findIndex(x => x.vi === w.vi) === i), Math.min(4, pool.length)) }),
      listen: () => { const w = pickW(used); used.push(w.zh); return { t: 'listen', w, options: shuffle([w, ...distinct(w, pool.length > 4 ? pool : allLesson, 3)]) }; },
      meaning: () => { const w = pickW(used); used.push(w.zh); return { t: 'meaning', w, options: shuffle([w, ...distinct(w, allLesson, 3)]) }; },
      tone: () => { const w = pickW(used.concat(pool.filter(x => !/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(x.py)).map(x => x.zh))); used.push(w.zh); return { t: 'tone', w, options: shuffle([w.py, ...toneVariants(w.py)]) }; },
      see: () => { const c = pool.filter(w => IMG[w.zh] && !used.includes(w.zh)); if (!c.length) return null; const w = sample(c, 1)[0]; used.push(w.zh);
        return { t: 'see', w, options: shuffle([w, ...sample(allLesson.filter(x => x.zh !== w.zh && IMG[x.zh] !== IMG[w.zh] && x.vi !== w.vi), 2)]) }; },
      type: () => { const c = pool.filter(w => w.zh.length >= 2 && !used.includes(w.zh)); const w = c.length ? sample(c, 1)[0] : pickW(used); used.push(w.zh); return { t: 'type', w }; }
    };
    const autos = ['match', 'listen', 'meaning', 'tone'];
    const out = [];
    custom.forEach((c, i) => { out.push(c); if (autos[i]) out.push(mk[autos[i]]()); });
    const see = mk.see(); if (see) out.splice(Math.min(out.length, 5), 0, see);
    out.push(mk.type()); out.push(speak);
    return out;
  }
  function toneVariants(py) {
    const T = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
    const chars = [...py]; const idx = [];
    chars.forEach((c, i) => { for (const [b, s] of Object.entries(T)) if (s.includes(c)) idx.push([i, b, s.indexOf(c)]); });
    const res = new Set();
    for (let tries = 0; tries < 40 && res.size < 3; tries++) {
      const cc = chars.slice();
      if (!idx.length) break;
      const k = idx[Math.random() * idx.length | 0]; let nt; do { nt = Math.random() * 4 | 0; } while (nt === k[2]);
      cc[k[0]] = T[k[1]][nt];
      if (idx.length > 1 && Math.random() < .4) { const k2 = idx[Math.random() * idx.length | 0]; if (k2 !== k) { let n2; do { n2 = Math.random() * 4 | 0; } while (n2 === k2[2]); cc[k2[0]] = T[k2[1]][n2]; } }
      const s = cc.join(''); if (s !== py) res.add(s);
    }
    return [...res].slice(0, 3);
  }

  // --- Phần 3: Thử thách ---
  function challenge() {
    const L = G.L;
    $app.innerHTML = hud(`<span class="stat">⚔️ 3/3</span><span class="stat hearts" id="hearts"></span><span class="stat" id="score"></span><span class="stat" id="combo"></span><span class="stat timer" id="timer" style="display:none"></span>`) +
      `<div class="wrap"><div class="progress"><div id="prog"></div></div>${stageHtml(L)}<div class="panel" id="panel"></div></div>`;
    bindQuit();
    const st = document.getElementById('stage');
    const npc = L.dialogue.find(d => !d.me);
    if (npc) { const n = document.createElement('div'); n.className = 'npc'; n.style.left = '88%'; n.innerHTML = npcSvg(npc.who); st.appendChild(n); }
    meEl().style.left = '12%';
    updHud(); nextTask();
  }
  function updHud() {
    const D = DIFF[S.diffKey];
    const h = document.getElementById('hearts'); if (!h) return;
    h.innerHTML = Array.from({ length: D.lives }, (_, i) => `<span class="${i < G.lives ? '' : 'lost'}">❤️</span>`).join('');
    document.getElementById('score').textContent = `🏅 ${G.score}`;
    document.getElementById('combo').textContent = G.combo > 1 ? `🔥 x${G.combo}` : '🔥 0';
    document.getElementById('prog').style.width = (100 * G.idx / G.tasks.length) + '%';
  }
  function stopTimer() { clearInterval(G && G.timer); if (G) G.timer = null; const t = document.getElementById('timer'); if (t) t.style.display = 'none'; }
  function startTimer(onTimeout) {
    const D = DIFF[S.diffKey]; if (!D.timer) return;
    G.timeLeft = D.timer; const t = document.getElementById('timer'); t.style.display = '';
    const tick = () => { t.textContent = `⏱ ${G.timeLeft}s`; t.classList.toggle('low', G.timeLeft <= 5); };
    tick();
    G.timer = setInterval(() => { G.timeLeft--; tick(); if (G.timeLeft <= 0) { stopTimer(); onTimeout(); } }, 1000);
  }
  function nextTask() {
    stopTimer();
    if (G.lives <= 0) return fail();
    if (G.idx >= G.tasks.length) return win();
    updHud();
    const task = G.tasks[G.idx];
    document.getElementById('targets').innerHTML = '';
    const p = document.getElementById('panel');
    p.innerHTML = ''; p.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], 250);
    RENDER[task.t](task, p);
  }
  // kết quả một câu
  function correct(p, info, opts) {
    opts = opts || {};
    stopTimer();
    const D = DIFF[S.diffKey];
    G.combo++; G.maxCombo = Math.max(G.maxCombo, G.combo); G.correct++;
    let pts = Math.round(100 * D.mult * (opts.factor || 1)) + Math.min(G.combo - 1, 5) * 20 + (D.timer && G.timeLeft ? G.timeLeft * 3 : 0);
    G.score += pts;
    Sound.sfx('ok'); stageReward();
    p.insertAdjacentHTML('beforeend', `<div class="feedback ok">✅ Đúng rồi! +${pts} <span class="zh">太棒了！</span>${info ? `<div style="margin-top:6px">${info}</div>` : ''}</div>`);
    advance(p, info ? 0 : 1100);
  }
  function wrong(p, info) {
    stopTimer();
    G.lives--; G.combo = 0; G.mistakes++;
    Sound.sfx('bad'); anim('sad');
    p.insertAdjacentHTML('beforeend', `<div class="feedback no">❌ Chưa đúng — mất 1 ❤️ <span class="zh">再试试！</span>${info ? `<div style="margin-top:6px">${info}</div>` : ''}</div>`);
    updHud();
    advance(p, 0);
  }
  function advance(p, autoMs) {
    p.querySelectorAll('button.opt, .tile, .target').forEach(b => b.style.pointerEvents = 'none');
    const go = () => { G.idx++; nextTask(); };
    if (autoMs) { setTimeout(go, autoMs); return; }
    p.insertAdjacentHTML('beforeend', `<div class="row" style="justify-content:flex-end;margin-top:10px"><button id="cont">${G.lives <= 0 ? 'Xem kết quả' : 'Tiếp tục →'}</button></div>`);
    const b = document.getElementById('cont'); b.focus(); b.onclick = go;
  }
  async function stageReward() {
    const L = G.L; const props = L.props; if (!props.length) { anim('jump'); return; }
    const k = Math.min(props.length - 1, Math.floor(G.correct * props.length / (G.tasks.length)));
    const el = document.querySelector(`.prop[data-i="${k}"]`);
    const pr = props[k];
    await walkTo(Math.max(8, Math.min(88, pr.x)));
    anim('act');
    if (el) { if (pr.vanish) el.classList.add('hidden'); else { el.classList.remove('hidden'); el.classList.add('pop'); } }
    sparkleAt(pr.x, pr.y, pr.vanish ? '✨' : '⭐');
  }
  const speakBtn = (zh, label) => `<button class="spk" data-say="${esc(zh)}">🔊 ${label || 'Nghe'}</button>`;
  function bindSay(p) { p.querySelectorAll('[data-say]').forEach(b => b.onclick = () => Sound.speak(b.dataset.say)); }
  const fullLine = (zh, py, vi) => `<span class="zh" style="font-size:20px">${esc(zh)}</span> ${speakBtn(zh)}<div class="q-py">${esc(py || '')}</div><div class="q-vi">${esc(vi || '')}</div>`;
  const KIND = { scene: '🎬 Hành động · 行动', fill: '✏️ Điền vào chỗ trống · 填空', order: '🧩 Sắp xếp câu · 排序', dialog: '💬 Đối đáp · 对话', mcq: '📝 Trắc nghiệm · 选择', pic: '🖼️ Nhìn tranh · 看图',
    char: '🖌️ Nhận mặt chữ · 认字', speak: '🎤 Luyện nói · 说', match: '🔗 Nối từ · 连线', listen: '👂 Nghe chọn chữ · 听', see: '🖼️ Nhìn tranh đoán từ · 看图', meaning: '📖 Hiểu nghĩa · 词义', tone: '🎵 Thanh điệu · 声调', type: '⌨️ Gõ pinyin · 拼音' };

  function optButtons(p, items, isRight, onPick) {
    const box = document.createElement('div'); box.className = 'opts'; p.appendChild(box);
    items.forEach((it, i) => { const b = document.createElement('button'); b.className = 'opt'; b.innerHTML = it.html; box.appendChild(b);
      b.onclick = () => { Sound.sfx('click'); const ok = isRight(i); b.classList.add(ok ? 'right' : 'wrong'); if (!ok) { const ri = items.findIndex((_, j) => isRight(j)); box.children[ri] && box.children[ri].classList.add('right'); } onPick(ok, i); }; });
    return box;
  }

  const RENDER = {
    // Hành động trong khung cảnh: nghe lệnh rồi bấm đúng đồ vật/người
    scene(task, p) {
      let step = 0;
      const tg = document.getElementById('targets');
      const showVi = DIFF[S.diffKey].vi;
      walkTo(freeX(parseFloat(meEl().style.left) || 12, task.targets.map(x => x.x)));
      tg.innerHTML = task.targets.map(t => `<div class="target" data-id="${t.id}" style="left:${t.x}%;top:${t.y}%">${t.big ? `<div class="big">${t.big}</div>` : `<div class="e">${t.e}</div><div class="l">${esc(t.zh)}</div>`}${DIFF[S.diffKey].py === 'show' && !t.big ? `<div class="p">${esc(t.py)}</div>` : ''}${showVi ? `<div class="v">${esc(t.vi)}</div>` : ''}</div>`).join('');
      const drawPrompt = () => {
        const s = task.steps[step];
        p.innerHTML = `<div class="q-kind">${KIND.scene} ${task.steps.length > 1 ? `(${step + 1}/${task.steps.length})` : ''}</div>
          <div class="q-sub">👆 Nghe lệnh rồi bấm vào đúng đồ vật trong tranh</div>
          <div class="q-main">${S.diffKey === 'hard' ? '<span style="opacity:.35">？？？</span>' : esc(s.zh)} ${speakBtn(s.zh, 'Nghe lệnh')}</div>${S.diffKey !== 'hard' ? pyHtml(s.py) : ''}${viHtml(s.vi)}`;
        bindSay(p); Sound.speak(s.zh);
      };
      drawPrompt(); startTimer(() => wrong(p, `Đáp án: ${fullLine(task.steps[step].zh, task.steps[step].py, task.steps[step].vi)}`));
      let busy = false;
      tg.querySelectorAll('.target').forEach(el => el.onclick = async () => {
        if (busy) return; busy = true;
        const id = el.dataset.id; const t = task.targets.find(x => x.id === id);
        await walkTo(freeX(t.x, task.targets.map(x => x.x)));
        if (id === task.answers[step]) {
          el.classList.add('right'); anim('act'); sparkleAt(t.x, t.y - 10, '✨'); Sound.sfx('step');
          if (t.zh) Sound.speak(t.zh);
          await sleep(500); el.classList.remove('right'); el.classList.add('done');
          step++;
          if (step >= task.steps.length) { const s = task.steps[task.steps.length - 1]; correct(p, null); }
          else { drawPrompt(); }
        } else {
          el.classList.add('wrong'); setTimeout(() => el.classList.remove('wrong'), 450);
          const ans = task.targets.find(x => x.id === task.answers[step]);
          tg.querySelector(`[data-id="${ans.id}"]`).classList.add('right');
          wrong(p, `"${esc(task.steps[step].zh)}" — cần chọn <b class="zh">${esc(ans.zh)}</b> (${esc(ans.py)}, ${esc(ans.vi)}). Bạn chọn <b class="zh">${esc(t.zh)}</b> (${esc(t.vi)}).`);
        }
        busy = false;
      });
    },
    fill(task, p) {
      const parts = task.zh.split('___');
      p.innerHTML = `<div class="q-kind">${KIND.fill}</div>${task.img ? `<img class="qimg small" src="img/${task.img}.jpg" alt="">` : ''}<div class="q-main">${esc(parts[0])}<span class="blank" id="blank">？</span>${esc(parts[1] || '')}</div>${viHtml(task.vi)}`;
      const done = () => { document.getElementById('blank').textContent = task.answer; Sound.speak(task.zh.replace('___', task.answer)); };
      const info = fullLine(task.zh.replace('___', task.answer), task.py, task.vi);
      optButtons(p, task.options.map(o => ({ html: `<span class="zh">${esc(o)}</span>${S.showPy && word(o).py ? `<small>${esc(word(o).py)}</small>` : ''}` })), i => task.options[i] === task.answer,
        (ok) => { done(); ok ? correct(p, null) : wrong(p, info); });
      shuffleOpts(p); bindSay(p);
      startTimer(() => { done(); wrong(p, 'Hết giờ! ' + info); });
    },
    order(task, p) {
      const tiles = shuffle(task.tiles.map((t, i) => ({ t, i })));
      let picked = [];
      p.innerHTML = `<div class="q-kind">${KIND.order}</div><div class="q-sub">Xếp thành câu: <i>${esc(task.vi)}</i></div>
        <div class="tiles answer" id="ans"></div><div class="tiles" id="pool"></div>
        <div class="row" style="justify-content:flex-end"><button class="white" id="clr">↺ Làm lại</button><button id="chk" disabled>Kiểm tra</button></div>`;
      const draw = () => {
        document.getElementById('ans').innerHTML = picked.map((x, k) => `<button class="tile" data-k="${k}">${esc(x.t)}</button>`).join('');
        document.getElementById('pool').innerHTML = tiles.filter(x => !picked.includes(x)).map(x => `<button class="tile" data-i="${x.i}">${esc(x.t)}${S.showPy && word(x.t).py ? `<small>${esc(word(x.t).py)}</small>` : ''}</button>`).join('');
        p.querySelectorAll('#pool .tile').forEach(b => b.onclick = () => { Sound.sfx('click'); picked.push(tiles.find(x => x.i == b.dataset.i)); draw(); });
        p.querySelectorAll('#ans .tile').forEach(b => b.onclick = () => { picked.splice(Number(b.dataset.k), 1); draw(); });
        document.getElementById('chk').disabled = picked.length !== tiles.length;
      };
      draw();
      document.getElementById('clr').onclick = () => { picked = []; draw(); };
      const info = fullLine(task.answer, task.py, task.vi);
      const check = () => {
        const got = picked.map(x => x.t).join('');
        Sound.speak(task.answer);
        document.getElementById('chk').disabled = true; document.getElementById('clr').disabled = true;
        cleanZh(got) === cleanZh(task.answer) ? correct(p, info) : wrong(p, 'Câu đúng: ' + info);
        bindSay(p);
      };
      document.getElementById('chk').onclick = check;
      startTimer(() => { document.getElementById('chk').disabled = true; wrong(p, 'Hết giờ! Câu đúng: ' + info); bindSay(p); });
    },
    dialog(task, p) {
      const a = task.a;
      p.innerHTML = `<div class="q-kind">${KIND.dialog}</div><div class="line"><div class="face">${NPC[a.who] || '🙂'}</div><div class="say"><div class="name">${a.who} · ${esc(a.whoVi)}</div>
        <div class="zh">${esc(a.zh)} ${speakBtn(a.zh)}</div>${pyHtml(a.py)}${viHtml(a.vi)}</div></div><div class="q-sub" style="margin-top:10px">Bạn sẽ đáp lại thế nào?</div>`;
      bindSay(p); Sound.speak(a.zh);
      say(`<div class="zh">${esc(a.zh)}</div>`, 'right', 6);
      const ans = task.options[task.answer];
      optButtons(p, task.options.map(o => ({ html: `<span class="zh">${esc(o)}</span>` })), i => i === task.answer, (ok) => {
        Sound.speak(ans); say(`<div class="zh">${esc(ans)}</div>`, 'left', 18); anim('jump');
        const info = `<b class="zh">${esc(ans)}</b> — ${esc(task.explain || '')}`;
        ok ? correct(p, task.explain ? info : null) : wrong(p, info);
      });
      shuffleOpts(p);
      startTimer(() => wrong(p, `Hết giờ! Đáp án: <b class="zh">${esc(ans)}</b>. ${esc(task.explain || '')}`));
    },
    mcq(task, p) {
      p.innerHTML = `<div class="q-kind">${KIND.mcq}</div><div class="q-sub" style="font-size:18px">${esc(task.q)}</div>${task.qpy ? pyHtml(task.qpy) : ''}`;
      const ans = task.options[task.answer];
      optButtons(p, task.options.map(o => ({ html: `<span class="zh">${esc(o)}</span>` })), i => i === task.answer, ok => { Sound.speak(ans); ok ? correct(p, null) : wrong(p, `Đáp án: <b class="zh">${esc(ans)}</b>`); });
      shuffleOpts(p);
      startTimer(() => wrong(p, `Hết giờ! Đáp án: <b class="zh">${esc(ans)}</b>`));
    },
    pic(task, p) {
      p.innerHTML = `<div class="q-kind">${KIND.pic}</div>${task.img ? `<img class="qimg" src="img/${task.img}.jpg" alt="">` : `<div style="font-size:56px;text-align:center;background:#fff3dc;border-radius:16px;padding:10px">${task.pic}</div>`}<div class="q-sub">${esc(task.q)}</div>`;
      const ans = task.options[task.answer];
      optButtons(p, task.options.map(o => ({ html: `<span class="zh" style="font-size:19px">${esc(o)}</span>` })), i => i === task.answer, ok => { Sound.speak(ans); ok ? correct(p, null) : wrong(p, fullLine(ans, task.py, '')); bindSay(p); });
      shuffleOpts(p);
      startTimer(() => { wrong(p, 'Hết giờ! ' + fullLine(ans, task.py, '')); bindSay(p); });
    },
    char(task, p) {
      p.innerHTML = `<div class="q-kind">${KIND.char}</div><div class="q-sub" style="font-size:18px">${esc(task.q)} ${speakBtn(task.answer)}</div><div class="q-py">Pinyin: ${esc(task.py)}</div>`;
      bindSay(p);
      optButtons(p, task.options.map(o => ({ html: `<span class="zh" style="font-size:48px">${esc(o)}</span>` })), i => task.options[i] === task.answer, ok => ok ? correct(p, null) : wrong(p, `Chữ đúng là <b class="zh" style="font-size:26px">${esc(task.answer)}</b>. Chú ý các nét để không nhầm với chữ gần giống nhé!`));
      startTimer(() => wrong(p, `Hết giờ! Chữ đúng là <b class="zh">${esc(task.answer)}</b>`));
    },
    match(task, p) {
      p.innerHTML = `<div class="q-kind">${KIND.match}</div><div class="q-sub">Bấm chữ Hán, rồi bấm nghĩa của nó</div><div class="match"><div id="L" style="display:grid;gap:8px"></div><div id="R" style="display:grid;gap:8px"></div></div>`;
      const left = shuffle(task.pairs), right = shuffle(task.pairs);
      document.getElementById('L').innerHTML = left.map(w => `<button class="opt" data-z="${esc(w.zh)}"><span class="zh">${esc(w.zh)}</span>${S.showPy ? `<small>${esc(w.py)}</small>` : ''}</button>`).join('');
      document.getElementById('R').innerHTML = right.map(w => `<button class="opt" data-v="${esc(w.zh)}">${esc(w.vi)}</button>`).join('');
      let sel = null, done = 0, errs = 0;
      p.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { p.querySelectorAll('[data-z]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; Sound.speak(b.dataset.z); });
      p.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
        if (!sel) return;
        if (sel.dataset.z === b.dataset.v) { sel.classList.remove('sel'); sel.classList.add('right'); b.classList.add('right'); sel.disabled = b.disabled = true; done++; Sound.sfx('step'); sel = null;
          if (done === task.pairs.length) { if (errs) { G.combo = 0; } correct(p, null, { factor: errs ? .5 : 1 }); } }
        else { errs++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 400); G.lives--; G.mistakes++; G.combo = 0; Sound.sfx('bad'); anim('sad'); updHud();
          if (G.lives <= 0) { stopTimer(); wrong(p, 'Hết mạng rồi!'); G.lives = 0; } }
      });
      startTimer(() => wrong(p, 'Hết giờ!'));
    },
    listen(task, p) {
      p.innerHTML = `<div class="q-kind">${KIND.listen}</div><div class="q-sub">Nghe và chọn chữ Hán đúng.</div><div style="text-align:center"><button class="gold mic" id="play">🔊 Nghe</button> <button class="white" id="slow">🐢 Nghe chậm</button></div>`;
      document.getElementById('play').onclick = () => Sound.speak(task.w.zh);
      document.getElementById('slow').onclick = () => Sound.speak(task.w.zh, .55);
      setTimeout(() => Sound.speak(task.w.zh), 300);
      optButtons(p, task.options.map(o => ({ html: `<span class="zh">${esc(o.zh)}</span>${S.diffKey === 'easy' ? `<small>${esc(o.vi)}</small>` : ''}` })), i => task.options[i].zh === task.w.zh,
        ok => ok ? correct(p, null) : wrong(p, fullLine(task.w.zh, task.w.py, task.w.vi)) || bindSay(p));
      shuffleOpts(p);
      startTimer(() => { wrong(p, 'Hết giờ! ' + fullLine(task.w.zh, task.w.py, task.w.vi)); bindSay(p); });
    },
    see(task, p) {
      p.innerHTML = `<div class="q-kind">${KIND.see}</div><img class="qimg" src="img/${IMG[task.w.zh]}.jpg" alt=""><div class="q-sub">Bức tranh này nói về từ nào?</div>`;
      optButtons(p, task.options.map(o => ({ html: `<span class="zh">${esc(o.zh)}</span>${S.showPy ? `<small>${esc(o.py)}</small>` : ''}` })), i => task.options[i].zh === task.w.zh, ok => { Sound.speak(task.w.zh); ok ? correct(p, null) : wrong(p, `${esc(task.w.zh)} (${esc(task.w.py)}) = <b>${esc(task.w.vi)}</b>`); });
      startTimer(() => wrong(p, `Hết giờ! Đáp án: ${esc(task.w.zh)}`));
    },
    meaning(task, p) {
      p.innerHTML = `<div class="q-kind">${KIND.meaning}</div><div class="q-main" style="text-align:center;font-size:48px">${esc(task.w.zh)} ${speakBtn(task.w.zh)}</div>${pyHtml(task.w.py)}<div class="q-sub">Từ này nghĩa là gì?</div>`;
      bindSay(p);
      optButtons(p, task.options.map(o => ({ html: esc(o.vi) })), i => task.options[i].zh === task.w.zh, ok => ok ? correct(p, null) : wrong(p, `${esc(task.w.zh)} (${esc(task.w.py)}) = <b>${esc(task.w.vi)}</b>`));
      startTimer(() => wrong(p, `Hết giờ! ${esc(task.w.zh)} = ${esc(task.w.vi)}`));
    },
    tone(task, p) {
      p.innerHTML = `<div class="q-kind">${KIND.tone}</div><div class="q-main" style="text-align:center;font-size:48px">${esc(task.w.zh)} ${speakBtn(task.w.zh)}</div><div class="q-sub">Chọn pinyin có thanh điệu đúng (${esc(task.w.vi)}).</div>`;
      bindSay(p);
      optButtons(p, task.options.map(o => ({ html: `<span style="font-size:22px">${esc(o)}</span>` })), i => task.options[i] === task.w.py, ok => { Sound.speak(task.w.zh); ok ? correct(p, null) : wrong(p, `Đúng là <b>${esc(task.w.py)}</b>`); });
      startTimer(() => wrong(p, `Hết giờ! Đúng là ${esc(task.w.py)}`));
    },
    type(task, p) {
      p.innerHTML = `<div class="q-kind">${KIND.type}</div><div class="q-main" style="text-align:center;font-size:48px">${esc(task.w.zh)} ${speakBtn(task.w.zh)}</div><div class="q-sub">Gõ pinyin, không cần dấu (${esc(task.w.vi)})</div>
        <div class="row"><input class="typein" id="ti" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="vd: huoche"><button id="ok">Kiểm tra</button></div>${S.diffKey === 'easy' ? `<p class="note">Gợi ý: bắt đầu bằng "${esc(stripTone(task.w.py).slice(0, 2))}…"</p>` : ''}`;
      bindSay(p);
      const ti = document.getElementById('ti'); ti.focus();
      const check = () => { const v = stripTone(ti.value); if (!v) return; ti.disabled = true; document.getElementById('ok').disabled = true; Sound.speak(task.w.zh);
        v === stripTone(task.w.py) ? correct(p, null) : wrong(p, `Đáp án: <b>${esc(task.w.py)}</b> (gõ: ${esc(stripTone(task.w.py))})`); };
      document.getElementById('ok').onclick = check; ti.onkeydown = e => { if (e.key === 'Enter') check(); };
      startTimer(() => { ti.disabled = true; wrong(p, `Hết giờ! Đáp án: <b>${esc(task.w.py)}</b>`); });
    },
    speak(task, p) {
      p.innerHTML = `<div class="q-kind">${KIND.speak}</div><div class="q-sub">Nghe mẫu rồi đọc to</div>
        <div class="q-main">${esc(task.zh)} ${speakBtn(task.zh, 'Nghe mẫu')}</div><div class="q-py">${esc(task.py)}</div><div class="q-vi">${esc(task.vi)}</div>
        <div class="row" style="margin-top:12px">${Sound.canListen ? '<button class="mic" id="mic">🎤 Bấm và đọc</button>' : ''}<button class="white" id="self">${Sound.canListen ? 'Không dùng micro được? Tự đọc to rồi bấm đây' : '✔ Tôi đã đọc to 3 lần'}</button></div><div id="heard" class="note" style="margin-top:8px"></div>
        ${Sound.canListen ? '' : '<p class="note">Trình duyệt này chưa hỗ trợ nhận dạng giọng nói (nên dùng Chrome hoặc Edge). Bạn hãy nghe mẫu và tự đọc to 3 lần nhé.</p>'}`;
      bindSay(p); Sound.speak(task.zh);
      say(`<div class="zh">${esc(task.zh)}</div>`, 'left', 18);
      let tries = 0;
      const finish = (factor, msg) => { p.querySelectorAll('#mic,#self').forEach(b => b.disabled = true); anim('jump'); correct(p, msg, { factor }); };
      const mic = document.getElementById('mic');
      if (mic) mic.onclick = async () => {
        mic.classList.add('on'); mic.textContent = '🎙️ Đang nghe…'; Sound.stopMusic();
        try {
          const alts = await Sound.listen(); tries++;
          const target = cleanZh(task.zh);
          const best = Math.max(...alts.map(a => similarity(cleanZh(a), target)));
          document.getElementById('heard').innerHTML = `Máy nghe được: <span class="zh">${esc(alts[0])}</span> · khớp ${Math.round(best * 100)}%`;
          if (best >= .6) finish(1, `Phát âm tốt! (${Math.round(best * 100)}%)`);
          else { Sound.sfx('bad'); mic.textContent = tries >= 2 ? '🎤 Thử lại' : '🎤 Đọc lại'; }
        } catch (e) { document.getElementById('heard').textContent = e.message === 'not-allowed' ? 'Bạn chưa cho phép dùng micro. Hãy tự đọc to rồi bấm nút bên cạnh.' : 'Không nghe rõ, hãy thử lại hoặc tự đọc rồi bấm nút bên cạnh.'; mic.textContent = '🎤 Thử lại'; }
        mic.classList.remove('on'); if (Sound.music) Sound.startMusic();
      };
      document.getElementById('self').onclick = () => finish(.5, 'Đã tự luyện đọc (nhận nửa điểm). Lần sau thử dùng micro để được trọn điểm nhé!');
    }
  };
  function shuffleOpts(p) { const box = p.querySelector('.opts'); if (!box) return; [...box.children].sort(() => Math.random() - .5).forEach(c => box.appendChild(c)); }
  function similarity(a, b) {
    if (!a || !b) return 0;
    const m = a.length, n = b.length; const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    return dp[m][n] / Math.max(m, n);
  }

  // --- Kết thúc ải ---
  const FINALE = { train: ['🚂', '✨', '🎉'], plane: ['✈️', '🎉', '💐'], sparkle: ['✨', '🌟', '🧹'], fish: ['🐟', '💧', '✨'], basket: ['🍎', '🍉', '🍌', '🌸'], pot: ['🟩', '♨️', '✨'],
    fu: ['福', '🖌️', '✨'], decorate: ['🏮', '🧧', '🌸', '🌼'], fireworks: ['🎆', '🎇', '✨'], lixi: ['🧧', '💰', '🌸', '🎉'] };
  async function win() {
    stopTimer();
    const secs = Math.round((Date.now() - G.start) / 1000);
    const total = G.tasks.length;
    const stars = G.mistakes === 0 ? 3 : G.mistakes <= 2 ? 2 : 1;
    const bonus = G.lives * 50 * DIFF[S.diffKey].mult | 0;
    G.score += bonus;
    updHud();
    document.getElementById('prog').style.width = '100%';
    Sound.sfx('win'); if (G.L.finale === 'fireworks' || G.L.finale === 'lixi') Sound.sfx('pop');
    await walkTo(50); anim('jump');
    document.querySelectorAll('.prop').forEach(e => e.classList.toggle('hidden', !!G.L.props[e.dataset.i].vanish));
    particles(FINALE[G.L.finale] || ['🎉'], 28, ['fireworks', 'sparkle'].includes(G.L.finale) ? 'burst' : 'rain');
    let res = null;
    try { res = await api(`/api/games/${GID}/result`, { method: 'POST', body: { level: G.L.n, score: G.score, passed: true, stars, correct: G.correct, total, mistakes: G.mistakes, seconds: secs } }); } catch (e) { console.warn(e); }
    S.state = await api(`/api/games/${GID}/state`).catch(() => S.state);
    const lb = await api('/api/leaderboard?game=' + GID).catch(() => ({ rows: [] }));
    await sleep(900);
    const nextL = LEVELS[G.L.n];
    const m = modal(`<div style="font-size:60px">${G.L.boss ? '🏆' : '🎉'}</div><h2>Qua ải ${G.L.n}! <span class="zh">过关了！</span></h2>
      <div class="stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? '' : 'off'}">⭐</span>`).join('')}</div>
      <p style="font-size:20px">🏅 <b>${G.score}</b> điểm <span class="note">(gồm thưởng còn ${G.lives} ❤️: +${bonus})</span></p>
      <p>✅ Đúng ${G.correct}/${total} · ❌ Sai ${G.mistakes} · 🔥 Chuỗi dài nhất ${G.maxCombo} · ⏱ ${Math.floor(secs / 60)} phút ${secs % 60} giây</p>
      ${res && res.level && res.level.best > G.score ? `<p class="note">Kỷ lục của bạn ở ải này: ${res.level.best} điểm</p>` : (res ? '<p class="note">🎊 Kỷ lục mới của bạn!</p>' : '<p class="note">⚠️ Chưa lưu được điểm (mất mạng internet?)</p>')}
      <h3>🏆 Top 5</h3>${rankTable(lb.rows.slice(0, 5), lb.me)}
      <div class="row" style="justify-content:center;margin-top:14px"><button class="white" id="again">↺ Chơi lại</button><button class="white" id="tomap">🗺️ Bản đồ</button>${nextL ? `<button class="green" id="nx">Ải ${nextL.n} →</button>` : ''}</div>
      ${!nextL ? '<p style="margin-top:12px">🎊 Chúc mừng bạn đã hoàn thành hành trình Tết! 新年快乐！</p>' : ''}`);
    m.querySelector('#again').onclick = () => { m.remove(); level(G.L); };
    m.querySelector('#tomap').onclick = () => { m.remove(); map(); };
    if (nextL) m.querySelector('#nx').onclick = () => { m.remove(); level(nextL); };
  }
  async function fail() {
    stopTimer(); Sound.sfx('lose'); anim('sad');
    const secs = Math.round((Date.now() - G.start) / 1000);
    api(`/api/games/${GID}/result`, { method: 'POST', body: { level: G.L.n, score: G.score, passed: false, correct: G.correct, total: G.tasks.length, mistakes: G.mistakes, seconds: secs } }).catch(() => { });
    const m = modal(`<div style="font-size:60px">💔</div><h2>Hết mạng rồi! <span class="zh">加油！</span></h2>
      <p>Bạn đã làm đúng ${G.correct}/${G.tasks.length} câu. Ôn lại từ mới và ngữ pháp rồi thử lại nhé!</p>
      <div class="row" style="justify-content:center"><button class="white" id="tomap">🗺️ Bản đồ</button><button class="white" id="rev">📚 Ôn lại</button><button class="green" id="again">↺ Chơi lại</button></div>`);
    m.querySelector('#again').onclick = () => { m.remove(); level(G.L); G.start = Date.now(); challenge(); };
    m.querySelector('#rev').onclick = () => { m.remove(); level(G.L); learn(); };
    m.querySelector('#tomap').onclick = () => { m.remove(); map(); };
  }

  window.__tet = { get G() { return G; } };
  boot().catch(e => { if (e.message !== 'login') $app.innerHTML = `<div class="loading">⚠️ ${esc(e.message)}</div>`; });
})();
