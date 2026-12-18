// Lộ trình Bắc Kinh (HSK2 Bài 11–13) — bản dành cho điện thoại: lộ trình kiểu "từng chặng",
// xen màn Ném bóng tuyết và Tàu điện ngầm. Chỉ cần chạm, không kéo thả.
(function () {
  const GID = location.pathname.split('/')[2];
  const $app = document.getElementById('app');
  const DIFF = {
    easy: { name: 'Dễ', lives: 5, mult: 1, speed: 1, timer: 25, py: 'show' },
    normal: { name: 'Vừa', lives: 3, mult: 1.5, speed: 1.3, timer: 18, py: 'tap' },
    hard: { name: 'Khó', lives: 3, mult: 2, speed: 1.7, timer: 12, py: 'hide' }
  };
  const S = { state: null, avatar: null, diffKey: 'easy', pyOn: null };
  const DEBUG = localStorage.getItem('lt_debug') === '1';
  if (DEBUG) Object.values(DIFF).forEach(d => d.lives = 99);

  // ---------- tiện ích ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const D = () => DIFF[S.diffKey];
  const showPy = () => S.pyOn != null ? S.pyOn : D().py === 'show';
  async function api(url, opts) {
    opts = opts || {};
    const r = await fetch(url, { method: opts.method || 'GET', headers: opts.body ? { 'Content-Type': 'application/json' } : {}, body: opts.body ? JSON.stringify(opts.body) : undefined });
    const d = await r.json().catch(() => ({}));
    if (r.status === 401) { location.href = '/'; throw new Error('login'); }
    if (!r.ok) throw new Error(d.error || 'Lỗi ' + r.status);
    return d;
  }
  const word = zh => { const v = VOCAB[zh] || EXTRA[zh]; return v ? { zh, py: v[0], vi: v[1], lesson: v[2] || 0 } : { zh, py: '', vi: '' }; };
  const lessonWords = n => Object.keys(VOCAB).filter(k => !n || VOCAB[k][2] === n).map(word);
  const allWords = () => lessonWords(0);
  const head = cfg => Avatar.render(Object.assign({ artStyle: 'chibi' }, cfg), { head: true });
  const body = cfg => Avatar.render(Object.assign({ artStyle: 'chibi' }, cfg));
  const isAdmin = () => S.state && S.state.user && S.state.user.role === 'admin';
  const lvState = n => (S.state && S.state.levels && S.state.levels[n]) || null;
  const unlocked = n => n === 1 || isAdmin() || !!(lvState(n - 1) && lvState(n - 1).passed);
  const pyLine = py => {
    if (!py) return '';
    if (showPy()) return `<div class="py">${esc(py)}</div>`;
    if (D().py === 'tap') return `<button class="py-tap" data-py="${esc(py)}">pinyin</button>`;
    return '';
  };
  function bindPy(root) { root.querySelectorAll('.py-tap').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const d = document.createElement('div'); d.className = 'py'; d.textContent = b.dataset.py; b.replaceWith(d); })); }

  function sheet(html, cls) {
    const bg = document.createElement('div'); bg.className = 'sheet-bg';
    bg.innerHTML = `<div class="sheet ${cls || ''}">${html}</div>`;
    document.body.appendChild(bg);
    bg.addEventListener('click', e => { if (e.target === bg || e.target.hasAttribute('data-close')) bg.remove(); });
    return bg;
  }
  function confetti(items, n) {
    const fx = document.getElementById('fx');
    for (let i = 0; i < n; i++) {
      const p = document.createElement('div'); p.className = 'fx-p'; p.textContent = items[i % items.length];
      p.style.left = Math.random() * 100 + 'vw'; p.style.animationDelay = Math.random() * .8 + 's';
      fx.appendChild(p); setTimeout(() => p.remove(), 4000);
    }
  }

  // ---------- khởi động ----------
  async function boot() {
    S.state = await api(`/api/games/${GID}/state`);
    S.avatar = S.state.avatar;
    const d = S.state.difficulty;
    S.diffKey = d === 'free' ? (S.state.chosenDifficulty || 'easy') : d;
    if (!DIFF[S.diffKey]) S.diffKey = 'easy';
    const saved = localStorage.getItem('lt_py'); if (saved != null) S.pyOn = saved === '1';
    document.addEventListener('pointerdown', () => { Sound.unlock(); Sound.startMusic(); }, { once: true });
    if (!S.avatar) pick(true); else path();
  }

  // ========== CHỌN NHÂN VẬT (1 chạm) ==========
  function pick(first) {
    let sel = S.avatar ? PRESETS.findIndex(p => p.name === S.avatar.name) : 0; if (sel < 0) sel = 0;
    $app.innerHTML = `<div class="screen">
      <div class="top"><div class="ttl">Chọn bạn đồng hành <span class="zh">选择角色</span></div>${first ? '' : '<button class="icon" id="x" aria-label="Đóng">✕</button>'}</div>
      <div class="body center"><p class="lead">Bạn là du học sinh Việt Nam ở Bắc Kinh mùa đông. Chọn một nhân vật nhé!</p>
      <div class="presets">${PRESETS.map((p, i) => `<button class="preset ${i === sel ? 'on' : ''}" data-i="${i}">${body(p)}<b>${esc(p.name)}</b></button>`).join('')}</div></div>
      <div class="foot"><button class="btn green big" id="ok">Chọn ✓</button></div></div>`;
    $app.querySelectorAll('.preset').forEach(b => b.addEventListener('click', () => {
      sel = Number(b.dataset.i); Sound.sfx('click');
      $app.querySelectorAll('.preset').forEach(x => x.classList.toggle('on', x === b));
    }));
    const x = document.getElementById('x'); if (x) x.addEventListener('click', path);
    document.getElementById('ok').addEventListener('click', async () => {
      S.avatar = Object.assign({ artStyle: 'chibi' }, PRESETS[sel]);
      Sound.sfx('win');
      await api(`/api/games/${GID}/avatar`, { method: 'PUT', body: { avatar: S.avatar } }).catch(() => { });
      path();
    });
  }

  // ========== LỘ TRÌNH ==========
  const ZIG = [0, 26, 40, 26, 0, -26, -40, -26];
  function path() {
    stopGame();
    const sum = (S.state && S.state.summary) || {};
    const total = Object.values(S.state.levels || {}).reduce((a, l) => a + (l.best || 0), 0);
    const stars = Object.values(S.state.levels || {}).reduce((a, l) => a + (l.stars || 0), 0);
    let cur = LEVELS.find(L => unlocked(L.n) && !(lvState(L.n) && lvState(L.n).passed));
    let html = '', k = 0;
    [11, 12, 13, 0].forEach(lesson => {
      const ls = LEVELS.filter(L => L.lesson === lesson);
      if (lesson) {
        const I = LESSONS[lesson];
        html += `<div class="unit" style="--c:${I.color}"><div><b>${esc(I.name)}</b><span class="zh">${I.zh}</span><small>${esc(I.grammar)}</small></div><button class="icon light" data-vocab="${lesson}" aria-label="Từ vựng">📚</button></div>`;
      } else html += `<div class="unit gold"><div><b>Ôn tập cả 3 bài</b><span class="zh">复习</span><small>Trả lời nhanh, ghi điểm lên bảng xếp hạng</small></div></div>`;
      ls.forEach(L => {
        const st = lvState(L.n), open = unlocked(L.n), done = st && st.passed;
        const col = lesson ? LESSONS[lesson].color : '#e0a100';
        html += `<div class="node-row" style="--x:${ZIG[k++ % ZIG.length]}px">
          <button class="node ${done ? 'done' : open ? 'open' : 'lock'} ${L === cur ? 'cur' : ''}" data-n="${L.n}" style="--c:${col}" aria-label="${esc(L.title)}">
            ${L === cur ? '<span class="start">BẮT ĐẦU</span>' : ''}<span class="ic">${open ? L.icon : '🔒'}</span></button>
          <div class="nlab">${esc(L.title)}${done ? `<span class="st">${'★'.repeat(st.stars)}${'☆'.repeat(3 - st.stars)}</span>` : ''}</div></div>`;
      });
    });
    $app.innerHTML = `<div class="screen">
      <div class="top"><button class="meb" id="me" aria-label="Đổi nhân vật">${head(S.avatar)}</button>
        <div class="stat">⭐ ${stars}</div><div class="stat">🏅 ${total}</div>
        <button class="icon" id="bothu2" aria-label="Ôn bộ thủ">🀄</button><button class="icon" id="rank" aria-label="Bảng xếp hạng">🏆</button><button class="icon" id="set" aria-label="Cài đặt">⚙️</button></div>
      <div class="body path" id="pathbody"><div class="hero"><b>Lộ trình Bắc Kinh</b> <span class="zh">北京之路</span><small>HSK2 · Bài 11–13 · Mức ${D().name}</small></div><button class="bothu-big" id="bothu"><span class="bi">🀄</span><span class="bt"><b>Học bộ thủ <span class="zh">部首</span></b><small>Dễ: bài bộ thủ · Khó: ghép chữ thành từ</small></span><span class="ba">▶</span></button>${html}<div class="pad"></div></div></div>`;
    $app.querySelectorAll('.node').forEach(b => b.addEventListener('click', () => {
      const L = LEVELS[Number(b.dataset.n) - 1];
      if (!unlocked(L.n)) { Sound.sfx('bad'); b.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 250); return; }
      Sound.sfx('click'); intro(L);
    }));
    ['bothu', 'bothu2'].forEach(id => document.getElementById(id).addEventListener('click', () => { Sound.sfx('click'); BoThu.open({ set: 'bk', speak: Sound.speak, sfx: Sound.sfx }); }));
    $app.querySelectorAll('[data-vocab]').forEach(b => b.addEventListener('click', () => vocabSheet(Number(b.dataset.vocab))));
    document.getElementById('me').addEventListener('click', () => pick(false));
    document.getElementById('rank').addEventListener('click', showRank);
    document.getElementById('set').addEventListener('click', settings);
    const c = $app.querySelector('.node.cur'); if (c) c.scrollIntoView({ block: 'center' });
  }

  function vocabSheet(lesson) {
    const ws = lessonWords(lesson);
    const s = sheet(`<h2>📚 ${esc(LESSONS[lesson].name)}</h2><p class="note">Chạm vào từ để nghe đọc.</p>
      <div class="vlist">${ws.map(w => `<button class="vw" data-zh="${esc(w.zh)}"><b class="zh">${esc(w.zh)}</b><span class="py">${esc(w.py)}</span><span>${esc(w.vi)}</span></button>`).join('')}</div>
      <button class="btn big" data-close>Đóng</button>`);
    s.querySelectorAll('.vw').forEach(b => b.addEventListener('click', () => Sound.speak(b.dataset.zh)));
  }
  const KIND_TXT = {
    words: 'Học từ mới: nhìn, nghe và chọn đáp án đúng. 10 câu.',
    snow: 'Bóng tuyết mang chữ Hán đang rơi! Chạm đúng quả bóng có nghĩa ở trên. Để rơi mất hoặc chạm nhầm là mất tim.',
    grammar: 'Điền từ vào câu và chạm từng ô để sắp xếp thành câu đúng. 10 câu.',
    metro: 'Tàu chạy qua 8 ga. Mỗi ga trả lời 1 câu trước khi hết giờ để tàu chạy tiếp.',
    rush: 'Giờ cao điểm! 12 ga, trộn cả 3 bài, thời gian ngắn hơn. Trả lời càng nhanh càng nhiều điểm.'
  };
  function intro(L) {
    const st = lvState(L.n);
    const s = sheet(`<div class="big-ic">${L.icon}</div><h2>${esc(L.title)}</h2>
      <p class="sub">${L.lesson ? esc(LESSONS[L.lesson].name) : 'Ôn tập Bài 11–13'}</p>
      <p>${KIND_TXT[L.kind]}</p>
      ${L.kind === 'grammar' ? `<p class="note">Ngữ pháp: ${esc(LESSONS[L.lesson].grammar)}</p>` : ''}
      ${st && st.passed ? `<p class="note">Kỷ lục: ${st.best} điểm · ${'★'.repeat(st.stars)}</p>` : ''}
      <div class="row">${L.lesson ? '<button class="btn white" id="vb">📚 Xem từ</button>' : ''}<button class="btn green big" id="go">Bắt đầu ▶</button></div>`);
    const vb = s.querySelector('#vb'); if (vb) vb.addEventListener('click', () => { s.remove(); vocabSheet(L.lesson); });
    s.querySelector('#go').addEventListener('click', () => { s.remove(); play(L); });
  }
  async function showRank() {
    const r = await api('/api/leaderboard?game=' + GID).catch(() => ({ rows: [] }));
    sheet(`<h2>🏆 Bảng xếp hạng <span class="zh">排行榜</span></h2>${rankTable(r.rows.slice(0, 30), r.me)}<button class="btn big" data-close>Đóng</button>`);
  }
  function rankTable(rows, me) {
    if (!rows.length) return '<p>Chưa có ai ghi điểm. Hãy là người đầu tiên!</p>';
    return `<div class="rank">${rows.map(x => `<div class="rk ${x.userId === me ? 'me' : ''}"><span class="no">${x.rank <= 3 ? ['🥇', '🥈', '🥉'][x.rank - 1] : x.rank}</span>
      <span class="mini">${x.avatar ? head(x.avatar) : ''}</span><span class="nm">${esc(x.displayName)}</span><b>${x.score}</b></div>`).join('')}</div>`;
  }
  function settings() {
    const free = S.state.difficulty === 'free';
    const s = sheet(`<h2>⚙️ Cài đặt</h2>
      <label class="opt"><span>Hiện pinyin</span><input type="checkbox" id="py" ${showPy() ? 'checked' : ''}></label>
      <label class="opt"><span>Nhạc nền</span><input type="checkbox" id="mu" ${Sound.music ? 'checked' : ''}></label>
      <label class="opt"><span>Âm thanh hiệu ứng</span><input type="checkbox" id="sf" ${Sound.sfxOn ? 'checked' : ''}></label>
      ${free ? `<label class="opt"><span>Độ khó</span><select id="df">${Object.entries(DIFF).map(([k, v]) => `<option value="${k}" ${k === S.diffKey ? 'selected' : ''}>${v.name}</option>`).join('')}</select></label>` : `<p class="note">Độ khó do giáo viên đặt: <b>${D().name}</b></p>`}
      <div class="row"><a class="btn white" href="/">← Về trang chủ</a><button class="btn big" data-close>Xong</button></div>`);
    s.querySelector('#py').addEventListener('change', e => { S.pyOn = e.target.checked; localStorage.setItem('lt_py', S.pyOn ? '1' : '0'); });
    s.querySelector('#mu').addEventListener('change', e => { Sound.music = e.target.checked; });
    s.querySelector('#sf').addEventListener('change', e => { Sound.sfxOn = e.target.checked; });
    const df = s.querySelector('#df');
    if (df) df.addEventListener('change', async () => { S.diffKey = df.value; await api(`/api/games/${GID}/difficulty`, { method: 'PUT', body: { difficulty: df.value } }).catch(() => { }); });
    s.addEventListener('click', e => { if (e.target === s || e.target.hasAttribute('data-close')) path(); });
  }

  // ========== CHƠI MỘT CHẶNG ==========
  let G = null;
  class Abort extends Error { }
  const alive = g => { if (G !== g) throw new Abort(); };
  function stopGame() { if (G) { G.dead = true; (G.timers || []).forEach(clearInterval); if (G.raf) cancelAnimationFrame(G.raf); } G = null; }

  function play(L) {
    stopGame();
    const g = G = { L, lives: D().lives, score: 0, correct: 0, total: 0, mistakes: 0, combo: 0, maxCombo: 0, start: Date.now(), timers: [] };
    $app.innerHTML = `<div class="screen play k-${L.kind}">
      <div class="top"><button class="icon" id="quit" aria-label="Thoát">✕</button><div class="bar"><i id="prog"></i></div><div class="hearts" id="hearts"></div></div>
      <div class="body" id="stage"></div><div class="feedback" id="fb"></div></div>`;
    document.getElementById('quit').addEventListener('click', () => {
      const s = sheet(`<h2>Thoát chặng này?</h2><p>Điểm của lượt này sẽ không được lưu.</p><div class="row"><button class="btn white" id="q">Thoát</button><button class="btn green big" data-close>Chơi tiếp</button></div>`);
      s.querySelector('#q').addEventListener('click', () => { s.remove(); path(); });
    });
    updHud(); setProg(0);
    const run = { words: runQuiz, grammar: runQuiz, snow: runSnow, metro: runMetro, rush: runMetro }[L.kind];
    run(g).then(() => { if (G === g) win(g); }).catch(e => {
      if (e instanceof Abort) return;
      if (e && e.dead) { if (G === g) fail(g); return; }
      console.error(e);
    });
  }
  function updHud() {
    const h = document.getElementById('hearts'); if (!h || !G) return;
    h.innerHTML = G.lives > 9 ? `❤️ ${G.lives}` : '❤️'.repeat(G.lives) + '<span class="off">' + '🤍'.repeat(Math.max(0, D().lives - G.lives)) + '</span>';
  }
  function setProg(f) { const p = document.getElementById('prog'); if (p) p.style.width = Math.round(f * 100) + '%'; }
  function good(g, pts) {
    g.correct++; g.total++; g.combo++; g.maxCombo = Math.max(g.maxCombo, g.combo);
    const add = Math.round((100 + Math.min(5, g.combo - 1) * 10 + (pts || 0)) * D().mult);
    g.score += add; Sound.sfx('ok'); return add;
  }
  function wrong(g) {
    g.total++; g.mistakes++; g.combo = 0; g.lives--; Sound.sfx('bad'); updHud();
    const h = document.getElementById('hearts'); if (h) h.animate([{ transform: 'scale(1.3)' }, { transform: 'none' }], 300);
  }
  const deadCheck = g => { if (g.lives <= 0) { const e = new Error('dead'); e.dead = true; throw e; } };

  // ---- Ngân hàng câu hỏi ----
  function distract(w, pool, n, key) {
    const seen = new Set([w[key]]);
    const out = [];
    for (const x of shuffle(pool).concat(shuffle(allWords()))) { if (!seen.has(x[key])) { seen.add(x[key]); out.push(x); } if (out.length >= n) break; }
    return out;
  }
  function vocabQ(w, pool, types) {
    const canListen = Sound.hasVoice();
    let t = types ? types[Math.random() * types.length | 0] : null;
    if (!t) {
      const opts = ['mean', 'zh']; if (canListen) opts.push('listen'); if (IMG_OK.has(w.zh) && IMG[w.zh]) opts.push('pic', 'pic');
      t = opts[Math.random() * opts.length | 0];
    }
    if (t === 'listen' && !canListen) t = 'zh';
    if (t === 'pic' && !(IMG_OK.has(w.zh) && IMG[w.zh])) t = 'mean';
    if (t === 'mean') return { t, w, opts: shuffle([w].concat(distract(w, pool, 3, 'vi'))).map(x => ({ label: x.vi, ok: x === w })) };
    return { t, w, opts: shuffle([w].concat(distract(w, pool, 3, 'zh'))).map(x => ({ label: x.zh, py: x.py, zh: true, ok: x === w })) };
  }
  const fillQ = it => ({ t: 'fill', it, opts: shuffle(it.o).map(o => ({ label: o, zh: true, ok: o === it.a })) });
  const orderQ = it => ({ t: 'order', it });
  function buildQuiz(L) {
    if (L.kind === 'words') {
      const pool = lessonWords(L.lesson);
      return sample(pool, 10).map((w, i) => vocabQ(w, pool, i < 2 ? ['mean'] : null));
    }
    return shuffle(sample(FILL[L.lesson], 6).map(fillQ).concat(sample(ORDER[L.lesson], 4).map(orderQ)));
  }
  function buildMetro(L) {
    if (L.kind === 'rush') {
      const qs = [];
      [11, 12, 13].forEach(n => { const pool = lessonWords(n); sample(pool, 2).forEach(w => qs.push(vocabQ(w, pool))); sample(FILL[n], 2).forEach(it => qs.push(fillQ(it))); });
      return shuffle(qs);
    }
    const pool = lessonWords(L.lesson);
    return shuffle(sample(pool, 3).map(w => vocabQ(w, pool)).concat(sample(FILL[L.lesson], 3).map(fillQ), sample(ORDER[L.lesson], 2).map(orderQ)));
  }

  // ---- Vẽ một câu hỏi; trả về Promise<true|false|null(hết giờ)> ----
  function renderQ(q, host, opts) {
    opts = opts || {};
    return new Promise(resolve => {
      let done = false;
      const finish = v => { if (done) return; done = true; resolve(v); };
      let prompt = '';
      if (q.t === 'mean') prompt = `<div class="qh">Chọn nghĩa đúng</div><button class="card-zh" id="say"><b class="zh">${esc(q.w.zh)}</b>${pyLine(q.w.py)}<span class="spk">🔊</span></button>`;
      else if (q.t === 'zh') prompt = `<div class="qh">Chữ nào có nghĩa là…</div><div class="card-vi">“${esc(q.w.vi)}”</div>`;
      else if (q.t === 'listen') prompt = `<div class="qh">Nghe và chọn chữ đúng</div><button class="listen" id="say">🔊</button>`;
      else if (q.t === 'pic') prompt = `<div class="qh">Tranh này là từ nào?</div><div class="pic"><img src="img/${IMG[q.w.zh]}.jpg" alt=""></div>`;
      else if (q.t === 'fill') prompt = `<div class="qh">Chọn từ điền vào chỗ trống</div><div class="sent zh">${esc(q.it.zh).replace('___', '<span class="blank">?</span>')}</div>${D().py !== 'hide' || showPy() ? `<div class="note">${esc(q.it.vi)}</div>` : ''}`;
      else if (q.t === 'order') prompt = `<div class="qh">Chạm từng ô để xếp thành câu</div><div class="note">${esc(q.it.vi)}</div><div class="ans" id="ans"></div>`;
      let ctl;
      if (q.t === 'order') ctl = `<div class="chips" id="chips">${shuffle(q.it.w.map((w, i) => ({ w, i }))).map(c => `<button class="chip zh" data-i="${c.i}">${esc(c.w)}</button>`).join('')}</div><button class="btn green big" id="check" disabled>Kiểm tra</button>`;
      else ctl = `<div class="opts ${q.opts.length === 3 ? 'three' : ''}">${q.opts.map((o, i) => `<button class="opt-b ${o.zh ? 'zh-o' : ''}" data-i="${i}"${DEBUG && o.ok ? ' data-ok="1"' : ''}><span>${esc(o.label)}</span>${o.zh && q.t === 'listen' && showPy() ? `<small>${esc(o.py)}</small>` : ''}</button>`).join('')}</div>`;
      host.innerHTML = `<div class="q">${prompt}</div><div class="ctl">${ctl}</div>`;
      bindPy(host);
      const say = host.querySelector('#say');
      if (say) say.addEventListener('click', () => Sound.speak(q.w.zh));
      if (q.t === 'listen' || (q.t === 'mean' && Math.random() < .5)) setTimeout(() => Sound.speak(q.w.zh), 250);
      if (q.t === 'order') {
        const picked = [];
        const ans = host.querySelector('#ans'), chk = host.querySelector('#check');
        const draw = () => {
          ans.innerHTML = picked.map(b => `<button class="chip zh in" data-i="${b.dataset.i}">${esc(b.textContent)}</button>`).join('');
          ans.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => { const i = picked.findIndex(b => b.dataset.i === c.dataset.i); picked[i].classList.remove('used'); picked.splice(i, 1); Sound.sfx('flip'); draw(); }));
          chk.disabled = picked.length !== q.it.w.length;
        };
        host.querySelectorAll('#chips .chip').forEach(b => b.addEventListener('click', () => {
          if (b.classList.contains('used') || done) return; b.classList.add('used'); picked.push(b); Sound.sfx('flip'); draw();
        }));
        chk.addEventListener('click', () => {
          const okk = picked.map(b => q.it.w[b.dataset.i]).join('') === q.it.w.join('');
          ans.classList.add(okk ? 'right' : 'wrong'); chk.disabled = true; finish(okk);
        });
      } else {
        host.querySelectorAll('.opt-b').forEach(b => b.addEventListener('click', () => {
          if (done) return;
          const o = q.opts[Number(b.dataset.i)];
          b.classList.add(o.ok ? 'right' : 'wrong');
          if (!o.ok) host.querySelectorAll('.opt-b').forEach((x, i) => { if (q.opts[i].ok) x.classList.add('right'); });
          if (q.t === 'fill' && o.ok) { const bl = host.querySelector('.blank'); if (bl) { bl.textContent = q.it.a; bl.classList.add('filled'); } }
          finish(o.ok);
        }));
      }
      if (opts.timeout) opts.timeout(() => finish(null));
    });
  }
  const answerOf = q => q.t === 'order' ? q.it.w.join('') : q.t === 'fill' ? q.it.zh.replace('___', q.it.a) : q.t === 'mean' ? `${q.w.zh} = ${q.w.vi}` : `${q.w.zh} (${q.w.py}) = ${q.w.vi}`;
  const speakOf = q => q.t === 'order' ? q.it.w.join('') : q.t === 'fill' ? q.it.zh.replace('___', q.it.a) : q.w.zh;
  function feedback(ok, q, extra, auto) {
    return new Promise(res => {
      const fb = document.getElementById('fb'); if (!fb) return res();
      fb.className = 'feedback show ' + (ok ? 'ok' : 'no');
      fb.innerHTML = `<div class="fb-h">${ok ? '✔ Đúng rồi! <span class="zh">对了！</span>' : ok === null ? '⏰ Hết giờ!' : '✘ Chưa đúng'}${extra ? ` <span class="pts">${esc(extra)}</span>` : ''}</div>
        ${ok ? '' : `<div class="fb-a">Đáp án: <b class="zh">${esc(answerOf(q))}</b></div>`}${auto ? '' : '<button class="btn big" id="nx">Tiếp tục</button>'}`;
      if (!ok) Sound.speak(speakOf(q));
      const close = () => { fb.className = 'feedback'; res(); };
      if (auto) setTimeout(close, ok ? 700 : 1600); else fb.querySelector('#nx').addEventListener('click', close);
    });
  }

  // ---- Kiểu 1: câu hỏi kiểu lộ trình (Từ mới, Ngữ pháp) ----
  async function runQuiz(g) {
    const qs = buildQuiz(g.L); const st = document.getElementById('stage');
    for (let i = 0; i < qs.length; i++) {
      alive(g);
      const ok = await renderQ(qs[i], st); alive(g);
      let add = 0; if (ok) add = good(g, 0); else wrong(g);
      setProg((i + 1) / qs.length);
      await feedback(ok, qs[i], ok ? `+${add}` : ''); alive(g);
      deadCheck(g);
    }
  }

  // ---- Kiểu 2: Tàu điện ngầm ----
  const STATIONS = ['宿舍', '学校', '医院', '药店', '公园', '火车站', '花店', '图书馆', '北京大学', '天安门', '王府井', '动物园', '体育馆'];
  async function runMetro(g) {
    const qs = buildMetro(g.L); const st = document.getElementById('stage');
    const names = sample(STATIONS, qs.length);
    const limit = Math.round(D().timer * (g.L.kind === 'rush' ? .75 : 1));
    st.innerHTML = `<div class="metro"><div class="line" id="line">${names.map((n, i) => `<div class="stn" data-i="${i}"><i></i><span class="zh">${n}</span></div>`).join('')}</div>
      <div class="train" id="train">🚇</div></div><div class="timer"><i id="tbar"></i></div><div id="qhost"></div>`;
    const line = st.querySelector('#line'), train = st.querySelector('#train'), tbar = st.querySelector('#tbar'), qhost = st.querySelector('#qhost');
    const placeTrain = i => {
      const s = line.children[Math.min(i, names.length - 1)];
      const x = s.offsetLeft + s.offsetWidth / 2 - line.parentElement.clientWidth / 2;
      line.parentElement.scrollTo({ left: Math.max(0, x), behavior: 'smooth' });
      train.style.left = (s.offsetLeft + s.offsetWidth / 2 - 20) + 'px';
    };
    placeTrain(0);
    for (let i = 0; i < qs.length; i++) {
      alive(g);
      line.children[i].classList.add('here');
      let left = limit, tick;
      tbar.style.width = '100%'; tbar.className = '';
      const ok = await renderQ(qs[i], qhost, { timeout: done => {
        tick = setInterval(() => {
          if (G !== g) return clearInterval(tick);
          left -= .1; tbar.style.width = Math.max(0, left / limit * 100) + '%';
          if (left < limit * .3) tbar.className = 'low';
          if (left <= 0) { clearInterval(tick); done(); }
        }, 100); g.timers.push(tick);
      } });
      clearInterval(tick); alive(g);
      let add = 0;
      if (ok) add = good(g, Math.round(Math.max(0, left) / limit * 100)); else wrong(g);
      line.children[i].classList.remove('here'); line.children[i].classList.add(ok ? 'pass' : 'miss');
      setProg((i + 1) / qs.length);
      await feedback(ok, qs[i], ok ? `+${add}` : '', true); alive(g);
      deadCheck(g);
      if (i + 1 < qs.length) { Sound.sfx('step'); placeTrain(i + 1); qhost.innerHTML = `<div class="arrive">Ga tiếp theo: <b class="zh">${names[i + 1]}站</b></div>`; await sleep(800); }
    }
    Sound.sfx('ding');
  }

  // ---- Kiểu 3: Ném bóng tuyết ----
  async function runSnow(g) {
    const pool = lessonWords(g.L.lesson);
    const targets = sample(pool, 10);
    const st = document.getElementById('stage');
    const hard = S.diffKey === 'hard' && Sound.hasVoice();
    st.innerHTML = `<div class="snow"><div class="prompt" id="pr"></div><div class="field" id="field"></div><div class="thrower" id="thr">${body(S.avatar)}</div></div>`;
    const field = st.querySelector('#field'), pr = st.querySelector('#pr'), thr = st.querySelector('#thr');
    for (let r = 0; r < targets.length; r++) {
      alive(g);
      const w = targets[r];
      pr.innerHTML = hard ? `<button class="listen sm" id="say">🔊</button><span>Nghe và chạm đúng chữ</span>` : `<span class="lbl">Tìm chữ:</span> <b>“${esc(w.vi)}”</b>`;
      const sb = pr.querySelector('#say'); if (sb) sb.addEventListener('click', () => Sound.speak(w.zh));
      if (hard) Sound.speak(w.zh);
      const balls = shuffle([w].concat(distract(w, pool, 2, 'zh')));
      const res = await new Promise(resolve => {
        const H = field.clientHeight, dur = 7000 / D().speed * (1 - r * .025);
        const items = balls.map((b, i) => {
          const el = document.createElement('button'); el.className = 'ball'; if (DEBUG && b === w) el.dataset.ok = '1';
          el.innerHTML = `<b class="zh">${esc(b.zh)}</b>${showPy() ? `<small>${esc(b.py)}</small>` : ''}`;
          el.style.left = (6 + i * 32) + '%';
          const delay = Math.random() * 500 + i * 120;
          field.appendChild(el);
          return { el, b, delay, gone: false };
        });
        const t0 = performance.now();
        let over = false;
        const end = v => { if (over) return; over = true; cancelAnimationFrame(g.raf); resolve(v); };
        items.forEach(it => it.el.addEventListener('click', () => {
          if (over || it.gone) return;
          if (it.b === w) {
            it.gone = true; throwAt(it.el); end(true);
          } else {
            it.gone = true; it.el.classList.add('pop-bad'); wrong(g);
            if (g.lives <= 0) end(false);
          }
        }));
        const step = now => {
          if (G !== g || over) return;
          for (const it of items) {
            const t = Math.max(0, now - t0 - it.delay) / dur;
            if (!it.gone) it.el.style.transform = `translateY(${t * (H + 20)}px)`;
            if (it.b === w && t >= 1 && !it.gone) { it.el.classList.add('pop-bad'); end(null); return; }
          }
          g.raf = requestAnimationFrame(step);
        };
        g.raf = requestAnimationFrame(step);
      });
      alive(g);
      if (res === true) {
        const add = good(g, 0); floatTxt(`+${add}`); Sound.speak(w.zh);
      } else if (res === null) { wrong(g); }
      setProg((r + 1) / targets.length);
      if (res !== true) {
        pr.innerHTML = `<span>${res === null ? 'Rơi mất rồi!' : ''} <b class="zh">${esc(w.zh)}</b> ${esc(w.py)} = ${esc(w.vi)}</span>`;
        Sound.speak(w.zh); await sleep(1500);
      } else await sleep(450);
      field.innerHTML = '';
      deadCheck(g);
    }
    function throwAt(el) {
      Sound.sfx('throw');
      thr.animate([{ transform: 'translateX(-50%) rotate(0)' }, { transform: 'translateX(-50%) rotate(-12deg)' }, { transform: 'translateX(-50%) rotate(0)' }], 300);
      const fr = field.getBoundingClientRect(), er = el.getBoundingClientRect(), tr = thr.getBoundingClientRect();
      const s = document.createElement('div'); s.className = 'shot';
      s.style.left = (tr.left + tr.width / 2 - fr.left) + 'px'; s.style.top = (tr.top - fr.top) + 'px';
      field.appendChild(s);
      s.animate([{ transform: 'translate(0,0) scale(.6)' }, { transform: `translate(${er.left + er.width / 2 - tr.left - tr.width / 2}px,${er.top + er.height / 2 - tr.top}px) scale(1)` }], { duration: 260, easing: 'ease-out', fill: 'forwards' });
      setTimeout(() => { el.classList.add('pop-ok'); s.remove(); }, 260);
    }
    function floatTxt(t) { const f = document.createElement('div'); f.className = 'float'; f.textContent = t; pr.appendChild(f); setTimeout(() => f.remove(), 900); }
  }

  // ---- Kết thúc ----
  async function win(g) {
    const L = g.L; const secs = Math.round((Date.now() - g.start) / 1000);
    const stars = g.mistakes === 0 ? 3 : g.mistakes <= 2 ? 2 : 1;
    const bonus = Math.round(g.lives * 50 * D().mult); g.score += bonus;
    Sound.sfx('win'); confetti(['❄️', '⭐', '✨', '🎉'], 24);
    let res = null;
    try { res = await api(`/api/games/${GID}/result`, { method: 'POST', body: { level: L.n, score: g.score, passed: true, stars, correct: g.correct, total: g.total, mistakes: g.mistakes, seconds: secs } }); } catch (e) { console.warn(e); }
    S.state = await api(`/api/games/${GID}/state`).catch(() => S.state);
    const lb = L.kind === 'rush' ? await api('/api/leaderboard?game=' + GID).catch(() => ({ rows: [] })) : null;
    if (G !== g) return;
    const nextL = LEVELS[L.n];
    $app.querySelector('.screen').innerHTML = `<div class="body center result">
      <div class="res-av">${body(S.avatar)}</div><h2>Hoàn thành! <span class="zh">太棒了！</span></h2>
      <div class="stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? '' : 'off'}">★</span>`).join('')}</div>
      <div class="tiles"><div><small>Điểm</small><b>${g.score}</b></div><div><small>Đúng</small><b>${g.correct}/${g.total}</b></div><div><small>Chuỗi</small><b>🔥${g.maxCombo}</b></div></div>
      ${res ? (res.level && res.level.best > g.score ? `<p class="note">Kỷ lục của bạn: ${res.level.best} điểm</p>` : '<p class="note">🎊 Kỷ lục mới!</p>') : '<p class="note">⚠️ Chưa lưu được điểm (mất mạng?)</p>'}
      ${lb ? `<h3>🏆 Top 5</h3>${rankTable(lb.rows.slice(0, 5), lb.me)}` : ''}
      ${!nextL ? '<p>🎊 Bạn đã đi hết lộ trình Bắc Kinh! 新年快乐！</p>' : ''}</div>
      <div class="foot"><button class="btn white" id="again">↺ Chơi lại</button>${nextL ? '<button class="btn green big" id="nx">Tiếp tục →</button>' : '<button class="btn green big" id="home">Lộ trình</button>'}</div>`;
    $app.querySelector('#again').addEventListener('click', () => play(L));
    const nx = $app.querySelector('#nx'); if (nx) nx.addEventListener('click', () => { stopGame(); path(); });
    const hm = $app.querySelector('#home'); if (hm) hm.addEventListener('click', () => { stopGame(); path(); });
  }
  function fail(g) {
    const L = g.L; const secs = Math.round((Date.now() - g.start) / 1000);
    Sound.sfx('lose');
    api(`/api/games/${GID}/result`, { method: 'POST', body: { level: L.n, score: g.score, passed: false, correct: g.correct, total: g.total, mistakes: g.mistakes, seconds: secs } }).catch(() => { });
    $app.querySelector('.screen').innerHTML = `<div class="body center result"><div style="font-size:64px">💔</div><h2>Hết tim rồi! <span class="zh">加油！</span></h2>
      <p>Bạn đã đúng ${g.correct} câu. Xem lại từ mới rồi thử lại nhé!</p></div>
      <div class="foot">${L.lesson ? '<button class="btn white" id="rev">📚 Xem từ</button>' : '<button class="btn white" id="home">Lộ trình</button>'}<button class="btn green big" id="again">↺ Thử lại</button></div>`;
    $app.querySelector('#again').addEventListener('click', () => play(L));
    const rv = $app.querySelector('#rev'); if (rv) rv.addEventListener('click', () => { stopGame(); path(); vocabSheet(L.lesson); });
    const hm = $app.querySelector('#home'); if (hm) hm.addEventListener('click', () => { stopGame(); path(); });
  }

  boot().catch(e => { if (e.message !== 'login') $app.innerHTML = `<div class="loading">⚠️ ${esc(e.message)}</div>`; });
})();
