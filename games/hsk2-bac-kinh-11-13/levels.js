// 13 trò chơi của "Một tuần ở Bắc Kinh". Mỗi hàm nhận (L, E) và trả về Promise; ném E.Dead khi hết mạng.
window.PLAY = (function () {
  const $ = id => document.getElementById(id);
  const esc = s => E.esc(s);
  // Đáp án CHỈ hiện chữ Hán (mọi độ khó). Pinyin và nghĩa của câu đúng chỉ hiện ở phần giải thích sau khi đã chọn sai.
  const O = (zh, ok, py, vi) => ({ ok: !!ok, zh, py, vi, html: `<span class="zh">${esc(zh)}</span>` });
  const who = (name, note) => `<div class="who-line"><span class="face">${E.npcSvg(name, true)}</span><b>${name}</b> <span class="note">· ${esc(NPC_VI[name] || '')}${note ? ' · ' + note : ''}</span></div>`;
  const NUM = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  const numZh = n => n <= 10 ? NUM[n] : n < 20 ? '十' + (n % 10 ? NUM[n % 10] : '') : NUM[Math.floor(n / 10)] + '十' + (n % 10 ? NUM[n % 10] : '');
  const liang = n => n === 2 ? '两' : numZh(n);
  function stage(scene, opts) {
    $('game').innerHTML = E.stageHtml(scene, opts) + `<div class="panel" id="panel"></div>`;
    return $('panel');
  }
  function target(html, x, y, cls, data) {
    const el = document.createElement('div'); el.className = 'target ' + (cls || ''); el.style.left = x + '%'; el.style.top = y + '%'; el.innerHTML = html;
    if (data) Object.assign(el.dataset, data);
    $('targets').appendChild(el); return el;
  }
  const tLabel = (zh, py, vi, icon) => `${icon ? `<div class="ic">${icon}</div>` : ''}<div class="l">${esc(zh)}</div>${E.D().py === 'show' && py ? `<div class="p">${esc(py)}</div>` : ''}${E.D().vi && vi ? `<div class="v">${esc(vi)}</div>` : ''}`;
  function tapOne(els) { const g = E.G; return new Promise(res => els.forEach(el => el.onclick = () => res(el))).then(el => { E.alive(g); return el; }); }
  const prog = (i, n) => E.setProgress(i / n);
  const promptBox = (p, kind, sub, zh, py, vi, hide) => {
    p.innerHTML = `<div class="q-kind">${kind}</div>${sub ? `<div class="q-sub">${sub}</div>` : ''}${zh ? `<div class="q-main">${hide ? '<span style="opacity:.35">？？？</span>' : esc(zh)} ${E.speakBtn(zh)}</div>${hide ? '' : E.pyHtml(py)}${E.viHtml(vi)}` : ''}`;
    E.bindSay(p); if (zh) Sound.speak(zh);
  };

  // ---------- Đồ vật vẽ bằng SVG ----------
  const ICON = {
    book: '<svg viewBox="0 0 60 50"><path d="M4,8 L30,12 L56,8 L56,44 L30,48 L4,44 Z" fill="#fff" stroke="#1e6fd9" stroke-width="3"/><path d="M30,12 V48" stroke="#1e6fd9" stroke-width="3"/><path d="M10,18 h14 M10,26 h14 M36,18 h14 M36,26 h14" stroke="#9ab" stroke-width="2"/></svg>',
    notebook: '<svg viewBox="0 0 50 60"><rect x="6" y="4" width="40" height="52" rx="4" fill="#f06292" stroke="#ad1457" stroke-width="3"/><rect x="14" y="14" width="24" height="12" rx="2" fill="#fff"/><path d="M6,12 h-4 M6,22 h-4 M6,32 h-4 M6,42 h-4" stroke="#555" stroke-width="3"/></svg>',
    phone: '<svg viewBox="0 0 40 60"><rect x="6" y="2" width="28" height="56" rx="6" fill="#222"/><rect x="10" y="8" width="20" height="40" fill="#7fc8ff"/><circle cx="20" cy="53" r="2.5" fill="#888"/></svg>',
    cup: '<svg viewBox="0 0 60 56"><path d="M8,12 h36 v26 q0,14 -18,14 q-18,0 -18,-14 z" fill="#fff" stroke="#8b5e3c" stroke-width="3"/><path d="M44,18 q12,0 12,10 q0,10 -12,10" fill="none" stroke="#8b5e3c" stroke-width="3"/><path d="M18,4 q4,4 0,8 M28,2 q4,4 0,8" stroke="#bbb" stroke-width="2" fill="none"/></svg>',
    flower: '<svg viewBox="0 0 60 70"><path d="M30,66 V34 M30,48 q-12,-6 -16,-14 M30,50 q12,-6 16,-14" stroke="#2e7d32" stroke-width="3" fill="none"/>' + [[30, 20, '#e53935'], [18, 28, '#f48fb1'], [42, 28, '#ffd54f']].map(([x, y, c]) => `<g transform="translate(${x},${y})" fill="${c}">${[0, 72, 144, 216, 288].map(r => `<circle cx="0" cy="-6" r="5" transform="rotate(${r})"/>`).join('')}<circle r="3" fill="#fff"/></g>`).join('') + '</svg>',
    milktea: '<svg viewBox="0 0 40 60"><path d="M8,14 h24 l-3,42 h-18 z" fill="#f3dcc0" stroke="#b88a5a" stroke-width="2.5"/><rect x="6" y="10" width="28" height="6" rx="2" fill="#fff" stroke="#b88a5a"/><path d="M24,10 L30,0" stroke="#f5b700" stroke-width="4"/>' + [[14, 48], [20, 50], [26, 47], [17, 42], [24, 41]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.6" fill="#3a2418"/>`).join('') + '</svg>',
    pill: (c, t) => `<svg viewBox="0 0 80 70"><rect x="6" y="14" width="68" height="50" rx="6" fill="#fff" stroke="${c}" stroke-width="4"/><rect x="6" y="14" width="68" height="16" fill="${c}"/><path d="M40,36 v20 M30,46 h20" stroke="${c}" stroke-width="7"/><rect x="26" y="4" width="28" height="12" rx="3" fill="${c}"/>${t ? `<text x="40" y="27" text-anchor="middle" font-size="11" fill="#fff" font-weight="bold">${t}</text>` : ''}</svg>`,
    bouquet: c => `<svg viewBox="0 0 80 100"><path d="M40,96 L22,52 L58,52 Z" fill="#f3e5c0" stroke="#c9a96e" stroke-width="2"/><path d="M30,74 q10,6 20,0" stroke="#d7263d" stroke-width="5" fill="none"/>${[[40, 30], [24, 38], [56, 38], [32, 18], [50, 20], [40, 46], [20, 24], [60, 26]].map(([x, y]) => `<g transform="translate(${x},${y})" fill="${c}" stroke="${c === '#ffffff' ? '#ccc' : 'none'}">${[0, 72, 144, 216, 288].map(r => `<circle cx="0" cy="-5" r="5" transform="rotate(${r})"/>`).join('')}<circle r="3" fill="${c === '#ffd54f' ? '#e65100' : '#ffeb3b'}"/></g>`).join('')}<path d="M14,40 q6,-2 10,4 M66,40 q-6,-2 -10,4" stroke="#2e7d32" stroke-width="4" fill="none"/></svg>`,
    bag: '<svg viewBox="0 0 90 90"><path d="M28,22 q0,-16 17,-16 q17,0 17,16" fill="none" stroke="#1e3a5f" stroke-width="6"/><rect x="10" y="20" width="70" height="66" rx="14" fill="#1e6fd9" stroke="#134a94" stroke-width="3"/><rect x="22" y="48" width="46" height="26" rx="6" fill="#4a8fe0" stroke="#134a94" stroke-width="2"/><path d="M10,40 h70" stroke="#134a94" stroke-width="3"/></svg>',
    bagOpen: '<svg viewBox="0 0 90 90"><rect x="10" y="30" width="70" height="56" rx="14" fill="#1e6fd9" stroke="#134a94" stroke-width="3"/><ellipse cx="45" cy="30" rx="35" ry="10" fill="#0d2b52"/><path d="M10,30 q-4,-20 20,-24" fill="none" stroke="#1e6fd9" stroke-width="6"/></svg>'
  };
  const icon = k => typeof ICON[k] === 'string' ? ICON[k] : '';

  // ================= ẢI 1: NỐI CẶP (連連看) =================
  async function onet(L) {
    const narrow = window.innerWidth < 640;
    const R = narrow ? 6 : 4, C = narrow ? 4 : 6, N = R * C / 2;
    const words = E.sample(E.lessonWords(11), N);
    const imgCount = {}; Object.values(IMG).forEach(v => imgCount[v] = (imgCount[v] || 0) + 1);
    const mode = E.S.diffKey === 'hard' ? 'py' : E.S.diffKey === 'normal' ? 'mix' : 'vi';
    let tiles = [];
    words.forEach((w, i) => {
      tiles.push({ pair: i, side: 'zh', html: `<span class="zh big">${esc(w.zh)}</span>` });
      const useImg = IMG_OK.has(w.zh) && imgCount[IMG[w.zh]] === 1 && Math.random() < .5;
      const m = mode === 'mix' ? (Math.random() < .5 ? 'vi' : 'py') : mode;
      tiles.push({ pair: i, side: 'b', html: useImg ? `<img src="img/${IMG[w.zh]}.jpg" alt="">` : m === 'py' ? `<span class="py">${esc(w.py)}</span>` : `<span class="vi">${esc(w.vi)}</span>` });
    });
    tiles = E.shuffle(tiles);
    const grid = Array.from({ length: R + 2 }, () => Array(C + 2).fill(null));
    tiles.forEach((t, k) => { const r = Math.floor(k / C) + 1, c = k % C + 1; t.r = r; t.c = c; grid[r][c] = t; });
    const g = $('game');
    g.innerHTML = `<div class="panel onet-panel"><div class="row" style="justify-content:space-between"><div><span class="q-kind">🀄 Nối cặp · 连连看</span> <span class="note">Nối chữ Hán với ${mode === 'vi' ? 'nghĩa/tranh' : mode === 'py' ? 'pinyin/tranh' : 'pinyin, nghĩa hoặc tranh'}. Đường nối rẽ tối đa 2 lần, không đi xuyên qua thẻ khác.</span></div>
      <div class="row"><button class="white small" id="hint">💡 Gợi ý (3)</button><button class="white small" id="mix">🔀 Xáo</button></div></div>
      <div class="onet" id="board" style="--R:${R};--C:${C}"><svg class="onet-line" id="oline" viewBox="0 0 ${C + .9} ${R + .9}" preserveAspectRatio="none"></svg></div><div id="omsg" class="note" style="text-align:center;min-height:20px"></div></div>`;
    const board = $('board');
    const cx = (k, n) => k === 0 ? .225 : k === n + 1 ? n + .675 : k - .05;
    const draw = () => {
      board.querySelectorAll('.otile').forEach(e => e.remove());
      tiles.forEach(t => { if (t.gone) return; const d = document.createElement('button'); d.className = 'otile'; d.dataset.p = t.pair; d.style.gridRow = t.r + 1; d.style.gridColumn = t.c + 1; d.innerHTML = t.html; d.onclick = () => pick(t, d); t.el = d; board.appendChild(d); });
    };
    const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    const path = (a, b) => {
      const best = {}; const q = [];
      for (let d = 0; d < 4; d++) q.push([a.r, a.c, d, 0, [[a.r, a.c]]]);
      while (q.length) {
        const [r, c, d, t, pts] = q.shift();
        const nr = r + dirs[d][0], nc = c + dirs[d][1];
        if (nr < 0 || nc < 0 || nr > R + 1 || nc > C + 1) continue;
        if (nr === b.r && nc === b.c) return [...pts, [nr, nc]];
        if (grid[nr][nc]) continue;
        const key = nr + ',' + nc + ',' + d; if (best[key] != null && best[key] <= t) continue; best[key] = t;
        q.push([nr, nc, d, t, pts]);
        if (t < 2) for (let nd = 0; nd < 4; nd++) if (nd !== d && (nd + 2) % 4 !== d) q.push([nr, nc, nd, t + 1, [...pts, [nr, nc]]]);
      }
      return null;
    };
    const findMove = () => { const live = tiles.filter(t => !t.gone); for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) if (live[i].pair === live[j].pair && path(live[i], live[j])) return [live[i], live[j]]; return null; };
    const reshuffle = () => { const live = tiles.filter(t => !t.gone); const pos = E.shuffle(live.map(t => [t.r, t.c])); live.forEach((t, i) => { t.r = pos[i][0]; t.c = pos[i][1]; grid[t.r][t.c] = t; }); draw(); };
    let sel = null, left = N, hints = 3, resolveDone, stop;
    const done = new Promise((res, rej) => { resolveDone = res; stop = E.countdown(Math.round((narrow ? 210 : 200) * E.D().timer), () => rej(new E.Dead())); });
    const msg = t => $('omsg').innerHTML = t;
    function pick(t, el) {
      Sound.sfx('flip');
      if (!sel) { sel = t; el.classList.add('sel'); if (t.side === 'zh') Sound.speak(words[t.pair].zh); return; }
      if (sel === t) { el.classList.remove('sel'); sel = null; return; }
      const a = sel; sel = null; a.el.classList.remove('sel');
      if (a.pair !== t.pair || a.side === t.side) {
        el.classList.add('bad'); a.el.classList.add('bad'); setTimeout(() => { el.classList.remove('bad'); a.el && a.el.classList.remove('bad'); }, 400);
        E.bad(null, null, true); stop.add(-8); msg(`❌ Không cùng cặp — trừ 8 giây.`); return;
      }
      const pts = path(a, t);
      if (!pts) { msg('🚧 Hai thẻ đúng cặp nhưng đường nối bị chặn (tối đa 2 lần rẽ). Hãy mở đường trước!'); el.classList.add('bad'); setTimeout(() => el.classList.remove('bad'), 400); return; }
      const w = words[t.pair];
      $('oline').innerHTML = `<polyline points="${pts.map(([r, c]) => `${cx(c, C)},${cx(r, R)}`).join(' ')}" fill="none" stroke="#f5b700" stroke-width=".1" stroke-linejoin="round" stroke-linecap="round"/>`;
      a.gone = t.gone = true; grid[a.r][a.c] = grid[t.r][t.c] = null; a.el.classList.add('gone'); el.classList.add('gone');
      E.ok(.6); Sound.speak(w.zh); msg(`✅ <b class="zh">${esc(w.zh)}</b> ${esc(w.py)} — ${esc(w.vi)}`);
      left--; prog(N - left, N);
      setTimeout(() => { $('oline') && ($('oline').innerHTML = ''); draw(); if (!left) { stop(); resolveDone(); } else if (!findMove()) { msg('🔀 Hết đường nối — tự động xáo lại!'); reshuffle(); } }, 380);
    }
    $('hint').onclick = () => { if (!hints) return; const m = findMove(); if (!m) { reshuffle(); return; } hints--; $('hint').textContent = `💡 Gợi ý (${hints})`; m.forEach(t => t.el.classList.add('hintme')); setTimeout(() => m.forEach(t => t.el && t.el.classList.remove('hintme')), 1500); };
    $('mix').onclick = () => { stop.add(-5); reshuffle(); msg('🔀 Đã xáo lại (trừ 5 giây).'); };
    draw(); if (!findMove()) reshuffle();
    await done;
  }

  // ================= ẢI 2: NHẬP VAI KÝ TÚC XÁ → BỆNH VIỆN =================
  async function rpg(L) {
    const total = 11; let step = 0; const next = () => prog(++step, total);
    // A. Ký túc xá — gọi điện
    let p = stage('dorm', { meX: 22 });
    E.setMe({ handAcc: 'none' }); E.anim('sad');
    E.say('<div class="zh">头好疼……</div><div class="py">Tóu hǎo téng……</div>', 'left', 10);
    p.innerHTML = `<div class="q-kind">📱 Nhiệm vụ 1</div><div class="q-sub">Bạn bị đau đầu. Bấm vào <b>điện thoại</b> trên bàn để gọi cô Vương xin nghỉ.</div>`;
    const ph = target(`<div class="ic">${ICON.phone}</div><div class="l">手机</div>`, 78, 26, 'pulse');
    const pillow = target(`<div class="ic">${ICON.book}</div><div class="l">书</div>`, 64, 52);
    let el = await tapOne([ph, pillow]);
    if (el === pillow) { E.bad(); p.insertAdjacentHTML('beforeend', '<div class="feedback no">Đó là quyển sách 书. Điện thoại là 手机 nhé!</div>'); E.checkDead(); await tapOne([ph]); }
    E.ok(.5); next(); ph.remove(); pillow.remove(); E.setMe({ handAcc: 'phone' }); E.say('');
    const calls = [
      { zh: '喂，你好！你怎么还没来上课？', py: 'Wèi, nǐ hǎo! Nǐ zěnme hái méi lái shàngkè?', vi: 'Alô, chào em! Sao em chưa đến lớp?',
        options: [O('王老师，我头疼，不太舒服。', 1, 'Wáng lǎoshī, wǒ tóu téng, bú tài shūfu.', 'Cô Vương, em đau đầu, không khỏe lắm.'), O('王老师，我的头很好吃。', 0, '', 'Đầu em rất ngon.'), O('王老师，我最喜欢上课。', 0, '', 'Em thích lên lớp nhất.')] },
      { zh: '你现在能动吗？', py: 'Nǐ xiànzài néng dòng ma?', vi: 'Bây giờ em cử động được không?',
        options: [O('能动，但是一动就疼。', 1, 'Néng dòng, dànshì yí dòng jiù téng.', 'Được ạ, nhưng hễ cử động là đau.'), O('我经常动着药店。', 0), O('动最慢了。', 0)] },
      { zh: '那你在宿舍坐着，我去开车，一会儿送你去医院。', py: 'Nà nǐ zài sùshè zuòzhe, wǒ qù kāichē, yíhuìr sòng nǐ qù yīyuàn.', vi: 'Vậy em ngồi ở ký túc xá, cô đi lấy xe, lát nữa đưa em đi bệnh viện.',
        options: [O('谢谢王老师！', 1, 'Xièxie Wáng lǎoshī!', 'Cảm ơn cô Vương!'), O('不客气！', 0, 'Bú kèqi!', 'Không có gì!'), O('没关系！', 0, 'Méi guānxi!', 'Không sao!')] }
    ];
    for (const c of calls) { await E.ask(p, { kind: '📞 Gọi điện · 打电话', q: who('王老师', 'qua điện thoại'), zh: c.zh, py: c.py, vi: c.vi, options: c.options, time: 30 }); next(); }
    await E.transition('🚶 Ra cổng trường đợi cô Vương… <span class="zh">去学校门口</span>');
    // B. Đi qua sân trường (di chuyển nhân vật)
    p = stage('campus', { meX: 15 });
    E.setMe({ handAcc: 'none' });
    p.innerHTML = `<div class="q-kind">🚶 Di chuyển · 走路</div><div class="q-sub">Bấm giữ nút ▶ (hoặc phím →) để đi ra cổng trường. Trời đang có tuyết, đi chậm thôi!</div>
      <div class="row" style="justify-content:center"><button class="white big-move" id="mvL">◀</button><button class="gold big-move" id="mvR">▶ 走</button></div>`;
    await walkSegment([{ at: 40, ev: 'friend' }, { at: 84, ev: 'end' }], async ev => {
      if (ev === 'friend') {
        const n = E.addNpc('同学', 52); E.anim('jump', n);
        await E.ask(p, { kind: '💬 Gặp bạn trên đường', q: who('同学'), zh: '下着雪呢，你去哪儿？', py: 'Xiàzhe xuě ne, nǐ qù nǎr?', vi: 'Đang có tuyết đấy, cậu đi đâu thế?',
          options: [O('我去医院，我头有点儿疼。', 1, 'Wǒ qù yīyuàn, wǒ tóu yǒudiǎnr téng.', 'Mình đi bệnh viện, mình hơi đau đầu.'), O('我去医院，我身体最好。', 0), O('我去药店上课。', 0)], time: 30 });
        next(); n.remove();
        p.innerHTML = `<div class="q-kind">🚶 Di chuyển · 走路</div><div class="q-sub">Đi tiếp ra cổng trường nhé!</div><div class="row" style="justify-content:center"><button class="white big-move" id="mvL">◀</button><button class="gold big-move" id="mvR">▶ 走</button></div>`;
        return true;
      }
      return false;
    });
    await E.transition('🚗 Cô Vương lái xe đến đón bạn… <span class="zh">王老师开车送你去医院</span>');
    // C. Trên xe
    p = stage('car', { noMe: true });
    p.innerHTML = '';
    const head = (svg, x) => svg.replace('<svg ', `<svg x="${x}" y="298" width="42" height="50" `);
    document.querySelector('#stage svg.scene').insertAdjacentHTML('beforeend', head(E.avSvg({ head: true }), 462) + head(E.npcSvg('王老师', true), 574));
    await E.talk(p, [{ who: '王老师', ...T('现在路上车多，还下着雪，我开慢一点儿。', 'Xiànzài lùshang chē duō, hái xiàzhe xuě, wǒ kāi màn yìdiǎnr.', 'Bây giờ trên đường nhiều xe, lại đang có tuyết, cô lái chậm một chút.') }]);
    await E.ask(p, { kind: '📖 Đọc hiểu', q: 'Vì sao cô Vương lái xe chậm?', options: [O('路上车多，还下着雪。', 1, 'Lùshang chē duō, hái xiàzhe xuě.', 'Đường đông xe, lại có tuyết.'), O('王老师头疼。', 0, '', 'Cô Vương đau đầu.'), O('车太新了。', 0, '', 'Xe mới quá.')], time: 30 }); next();
    await E.transition('🏥 Đến bệnh viện <span class="zh">到医院了</span>');
    // D. Bệnh viện
    p = stage('hospital', { meX: 20 });
    const doc = E.addNpc('医生', 72);
    await E.ask(p, { kind: '🚪 Vào phòng khám', q: who('医生'), zh: '请进！', py: 'Qǐng jìn!', vi: 'Mời vào!', options: [O('进去', 1, 'jìnqu', 'đi vào phòng'), O('出去', 0), O('回宿舍', 0)], time: 20, onPick: r => r && E.walkTo(50) }); next();
    p.innerHTML = '';
    await bodyTap(p, [{ zh: '你哪儿不舒服？', py: 'Nǐ nǎr bù shūfu?', vi: 'Em khó chịu ở đâu?', sub: 'Bấm vào chỗ bạn đang đau (xem tranh)', img: 'headache', ans: 'head', reply: '我头疼。' },
      { zh: '请动一动你的手。', py: 'Qǐng dòng yi dòng nǐ de shǒu.', vi: 'Em cử động tay thử xem.', sub: 'Bác sĩ bảo cử động bộ phận nào? Bấm vào đó.', ans: 'hand', reply: '手不疼。' }], next);
    await E.ask(p, { kind: '🩺 Khám bệnh', q: who('医生'), zh: '你经常头疼吗？', py: 'Nǐ jīngcháng tóu téng ma?', vi: 'Em có hay đau đầu không?', options: [O('这几天经常头疼。', 1, 'Zhè jǐ tiān jīngcháng tóu téng.', 'Mấy hôm nay em hay đau đầu.'), O('我经常最头。', 0), O('我头经常着。', 0)], time: 30 }); next();
    await E.ask(p, { kind: '🩺 Khám bệnh', q: who('医生'), zh: '你吃药了吗？', py: 'Nǐ chī yào le ma?', vi: 'Em uống thuốc chưa?', options: [O('还没吃药。', 1, 'Hái méi chī yào.', 'Em chưa uống thuốc.'), O('没吃了药。', 0), O('不吃了药。', 0)], explain: 'Phủ định việc chưa làm: 没 + động từ, không dùng 了.', time: 30 }); next();
    await E.talk(p, [{ who: '医生', bx: 20, ...T('我给你开一些药，吃完就好多了。吃饭时要好好吃饭，多休息。', 'Wǒ gěi nǐ kāi yìxiē yào, chīwán jiù hǎo duō le. Chīfàn shí yào hǎohāo chīfàn, duō xiūxi.', 'Tôi kê cho em ít thuốc, uống xong sẽ đỡ nhiều. Lúc ăn phải ăn uống đầy đủ, nghỉ ngơi nhiều vào.') }]);
    await E.speakTask(p, { q: 'Cảm ơn bác sĩ bằng tiếng Trung (đọc to)', ...T('谢谢医生！我现在就去药店买药。', 'Xièxie yīshēng! Wǒ xiànzài jiù qù yàodiàn mǎi yào.', 'Cảm ơn bác sĩ! Em đi hiệu thuốc mua thuốc ngay.') }); next();
    doc && E.anim('jump', doc);
  }
  // Di chuyển bằng nút / phím mũi tên
  function walkSegment(events, onEvent) {
    const g = E.G;
    return new Promise((res, rej) => {
      let x = 15, dir = 0, busy = false, evI = 0, raf;
      const me = E.meEl(), pet = $('pet');
      const bind = () => {
        const l = $('mvL'), r = $('mvR');
        [[l, -1], [r, 1]].forEach(([b, d]) => { if (!b) return; b.onpointerdown = e => { e.preventDefault(); dir = d; }; b.onpointerup = b.onpointerleave = () => dir = 0; });
      };
      const kd = e => { if (e.key === 'ArrowRight') dir = 1; if (e.key === 'ArrowLeft') dir = -1; };
      const ku = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') dir = 0; };
      document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
      const cleanup = () => { document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); cancelAnimationFrame(raf); };
      const loop = async () => {
        if (E.G !== g) { cleanup(); return; }
        if (!busy && dir) {
          x = Math.max(4, Math.min(92, x + dir * .35));
          me.style.transition = 'none'; me.style.left = x + '%'; me.classList.add('walk'); me.classList.toggle('flip', dir < 0);
          if (pet) { pet.style.transition = 'none'; pet.style.left = Math.max(3, Math.min(97, x - 10.5 * dir)) + '%'; }
          if (Math.random() < .04) Sound.sfx('step');
        } else me.classList.remove('walk');
        const ev = events[evI];
        if (!busy && ev && x >= ev.at) {
          busy = true; dir = 0; me.classList.remove('walk'); evI++;
          try { const cont = await onEvent(ev.ev); if (!cont) { cleanup(); me.style.transition = ''; if (pet) pet.style.transition = ''; return res(); } bind(); }
          catch (e) { cleanup(); return rej(e); }
          busy = false;
        }
        raf = requestAnimationFrame(loop);
      };
      bind(); raf = requestAnimationFrame(loop);
    });
  }
  // Bấm vào bộ phận cơ thể
  async function bodyTap(p, rounds, next) {
    for (const r of rounds) {
      const g = E.G;
      p.innerHTML = `<div class="q-kind">🩺 Bác sĩ hỏi · 医生问</div>${who('医生')}<div class="q-main">${esc(r.zh)} ${E.speakBtn(r.zh)}</div>${E.pyHtml(r.py)}${E.viHtml(r.vi)}<div class="q-sub">${r.sub}</div>
        <div class="bodybox">${r.img ? `<img class="qimg small" src="img/${r.img}.jpg" alt="">` : ''}<div class="body">${E.avSvg()}<button class="zone z-head" data-z="head">头</button><button class="zone z-hand" data-z="hand">手</button><button class="zone z-hand2" data-z="hand">手</button><button class="zone z-body" data-z="body">身体</button></div></div>`;
      E.bindSay(p); Sound.speak(r.zh);
      const z = await tapOne([...p.querySelectorAll('.zone')]); E.alive(g);
      p.querySelectorAll('.zone').forEach(b => b.disabled = true);
      if (z.dataset.z === r.ans) { z.classList.add('right'); E.ok(); E.say(`<div class="zh">${esc(r.reply)}</div>`, 'left', 10); Sound.speak(r.reply); await E.feedback(p, true, `Bạn nói: <b class="zh">${esc(r.reply)}</b>`); }
      else { z.classList.add('wrong'); p.querySelector(`.zone[data-z="${r.ans}"]`).classList.add('right'); E.bad(); await E.feedback(p, false, `Cần bấm vào <b class="zh">${r.ans === 'head' ? '头 (đầu)' : r.ans === 'hand' ? '手 (tay)' : '身体 (cơ thể)'}</b>.`, true); }
      next();
    }
  }

  // ================= ẢI 3: HIỆU THUỐC =================
  async function pharmacy(L) {
    const total = 7; let step = 0; const next = () => prog(++step, total);
    let p = stage('street', { meX: 6 });
    const shops = E.shuffle([['药店', 'yàodiàn', 'hiệu thuốc'], ['饭店', 'fàndiàn', 'nhà hàng'], ['书店', 'shūdiàn', 'hiệu sách'], ['商店', 'shāngdiàn', 'cửa hàng']]);
    promptBox(p, '🗺️ Tìm đường · 找药店', 'Phố hutong có nhiều cửa hàng. Bấm vào biển <b>hiệu thuốc</b>.', '药店在哪儿？', 'Yàodiàn zài nǎr?', 'Hiệu thuốc ở đâu?');
    const els = shops.map((s, i) => target(`<div class="shop-sign">${esc(s[0])}</div>`, 12 + i * 25, 30, 'signboard', { zh: s[0] }));
    let el = await tapOne(els);
    E.anim('jump');
    if (el.dataset.zh === '药店') { el.classList.add('right'); E.ok(); }
    else { el.classList.add('wrong'); E.bad(); E.floatText(el.dataset.zh + ' ≠ 药店', 'no', 50, 40); E.checkDead(); const r = els.find(e => e.dataset.zh === '药店'); r.classList.add('right'); await E.walkTo(parseFloat(r.style.left)); }
    next();
    await E.transition('💊 Vào hiệu thuốc <span class="zh">进药店</span>');
    p = stage('pharmacy', { meX: 12 });
    E.addNpc('店员', 90);
    const goods = [
      { k: '头疼药', py: 'tóuténg yào', vi: 'thuốc đau đầu', c: '#e53935', price: 25, dose: [3, 2] },
      { k: '感冒药', py: 'gǎnmào yào', vi: 'thuốc cảm', c: '#1e88e5', price: 18, dose: [2, 1] },
      { k: '眼药水', py: 'yǎnyàoshuǐ', vi: 'thuốc nhỏ mắt', c: '#43a047', price: 32, dose: [4, 2] },
      { k: '维生素', py: 'wéishēngsù', vi: 'vitamin', c: '#fb8c00', price: 60, dose: [1, 1] }
    ];
    const items = E.shuffle(goods).map((g, i) => Object.assign(target(`<div class="ic">${ICON.pill(g.c)}</div><div class="l">${g.k}</div><div class="price">${g.price}块</div>`, 22 + i * 18, 44, 'shelf-item', { k: g.k }), { g }));
    await E.talk(p, [{ who: '店员', ...T('今天买药的人好多！你能帮我一下吗？', 'Jīntiān mǎi yào de rén hǎo duō! Nǐ néng bāng wǒ yíxià ma?', 'Hôm nay người mua thuốc đông quá! Em giúp chị một chút được không?') }]);
    const orders = E.shuffle([
      { who: '奶奶', ...T('我的头很疼，晚上不能睡觉。', 'Wǒ de tóu hěn téng, wǎnshang bù néng shuìjiào.', 'Tôi đau đầu lắm, tối không ngủ được.'), ans: '头疼药' },
      { who: '顾客', ...T('我感冒了，身体不舒服。', 'Wǒ gǎnmào le, shēntǐ bù shūfu.', 'Tôi bị cảm, người khó chịu.'), ans: '感冒药' },
      { who: '同学', ...T('我经常上网，眼睛很疼。', 'Wǒ jīngcháng shàngwǎng, yǎnjing hěn téng.', 'Tôi hay lên mạng, mắt rất đau.'), ans: '眼药水' },
      { who: '白家月', ...T('我想买点儿对身体好的东西。', 'Wǒ xiǎng mǎi diǎnr duì shēntǐ hǎo de dōngxi.', 'Tôi muốn mua chút gì tốt cho sức khỏe.'), ans: '维生素' }
    ]);
    const cust = E.addNpc(orders[0].who, 70, null, 'walkin');
    for (let i = 0; i < orders.length; i++) {
      const o = orders[i];
      cust.innerHTML = E.npcSvg(o.who); cust.classList.remove('walkin'); void cust.offsetWidth; cust.classList.add('walkin');
      promptBox(p, `🧾 Khách ${i + 1}/${orders.length}`, `${who(o.who)}Nghe khách nói rồi bấm đúng loại thuốc trên kệ.`, o.zh, o.py, o.vi, E.S.diffKey === 'hard');
      const el = await tapOne(items);
      await E.walkTo(Math.min(56, parseFloat(el.style.left)));
      if (el.dataset.k === o.ans) { el.classList.add('right'); E.sparkleAt(parseFloat(el.style.left), 40, '💊'); E.ok(); setTimeout(() => el.classList.remove('right'), 600); }
      else { el.classList.add('wrong'); setTimeout(() => el.classList.remove('wrong'), 600); E.bad(); E.checkDead(); p.insertAdjacentHTML('beforeend', `<div class="feedback no">Khách cần <b class="zh">${o.ans}</b>. Bạn đưa <b class="zh">${el.dataset.k}</b>.</div>`); await E.button(p, 'Tiếp tục →'); }
      next();
      if (i === 1) {
        const gd = goods.find(x => x.k === o.ans);
        await E.ask(p, { kind: '💬 Khách hỏi', q: who(o.who) + `<div class="label-box">📦 <b class="zh">${gd.k}</b>：一天${liang(gd.dose[0])}次，一次${liang(gd.dose[1])}片</div>`, zh: '这个药一天吃几次？', py: 'Zhège yào yì tiān chī jǐ cì?', vi: 'Thuốc này một ngày uống mấy lần?',
          options: [O(`一天吃${liang(gd.dose[0])}次。`, 1), O(`一天吃${liang(gd.dose[0] + 1)}次。`, 0), O(`一次吃${liang(gd.dose[0])}片。`, 0)], time: 30 });
        next();
      }
    }
    promptBox(p, '💰 Hỏi giá · 最', `${who('顾客')}Bấm vào loại thuốc <b>rẻ nhất</b> mà khách hỏi.`, '哪个药最便宜？', 'Nǎge yào zuì piányi?', 'Thuốc nào rẻ nhất?');
    const el2 = await tapOne(items);
    if (el2.dataset.k === '感冒药') { el2.classList.add('right'); E.ok(); await E.feedback(p, true, '<b class="zh">感冒药最便宜，十八块。</b>'); }
    else { el2.classList.add('wrong'); E.bad(); await E.feedback(p, false, '<b class="zh">感冒药最便宜，十八块。</b> 最 + tính từ = nhất.', true); }
    next();
  }

  // ================= ẢI 4: AI ĐANG LÀM GÌ? =================
  async function whoisdoing(L) {
    const COLORS = [[0, '红色', 'hóngsè', 'đỏ'], [1, '黄色', 'huángsè', 'vàng'], [2, '蓝色', 'lánsè', 'xanh dương'], [4, '绿色', 'lǜsè', 'xanh lá'], [6, '白色', 'báisè', 'trắng'], [7, '黑色', 'hēisè', 'đen']];
    const ITEMS = { naicha: ['喝着奶茶', '奶茶', 'uống trà sữa'], book: ['看着书', '一本书', 'đọc sách'], phone: ['拿着手机', '手机', 'cầm điện thoại'], hoa: ['拿着花', '花', 'cầm hoa'], none: ['', '', ''] };
    const slots = [12, 27, 42, 60, 75, 90];
    const cols = E.shuffle(COLORS), its = E.shuffle(['naicha', 'book', 'phone', 'hoa', 'none', 'none']);
    let sit = E.shuffle([1, 1, 1, 0, 0, 0]);
    const HAIR = { f: ['long', 'ponytail', 'bob', 'braids', 'twinbuns', 'wavy', 'bun'], m: ['short', 'side', 'spiky', 'buzz', 'curly'] };
    const pk = a => a[Math.floor(Math.random() * a.length)];
    const ppl = slots.map((x, i) => {
      const gender = i % 2 ? 'f' : 'm';
      const cfg = { gender, skin: Math.floor(Math.random() * 4), face: pk(['round', 'oval', 'heart', 'square']), hair: pk(HAIR[gender]), hairColor: Math.floor(Math.random() * 4),
        eyes: pk(['round', 'big', 'almond', 'smile']), nose: 'dot', mouth: pk(['smile', 'grin', 'small']), outfit: 'modern', outfitColor: cols[i][0], headAcc: 'none',
        faceAcc: pk(['none', 'none', 'glasses', 'blush']), handAcc: its[i] === 'none' ? 'none' : its[i] };
      return { i, x, gender, pr: gender === 'f' ? '她' : '他', color: cols[i], item: its[i], sit: !!sit[i], cfg };
    });
    const p = stage('canteen', { noMe: true });
    const W = 120, H = W * 262 / 200;
    const nest = o => { const svg = Avatar.render(Object.assign({ artStyle: E.styleName() }, o.cfg)).replace('<svg ', `<svg x="${o.x * 10 - W / 2}" y="${o.sit ? 205 : 318}" width="${W}" height="${H}" `); return `<g class="person ${o.sit ? 'sit' : 'stand'}" data-i="${o.i}">${o.sit ? `<rect x="${o.x * 10 - 34}" y="255" width="68" height="110" rx="10" fill="#7a4a2a"/>` : ''}${svg}</g>`; };
    const sc = document.querySelector('#stage svg.scene');
    sc.insertAdjacentHTML('beforeend', ppl.filter(o => o.sit).map(nest).join('') + SCENES.canteenTable() + ppl.filter(o => !o.sit).map(nest).join(''));
    ppl.forEach(o => o.el = sc.querySelector(`g.person[data-i="${o.i}"]`));
    // Sinh câu mô tả có đúng một người khớp
    const cands = [];
    ppl.forEach(o => {
      cands.push({ o, zh: `${o.pr}穿着${o.color[1]}的衣服。`, py: `Tā chuānzhe ${o.color[2]} de yīfu.`, vi: `Người đó đang mặc áo màu ${o.color[3]}.`, f: x => x.color === o.color });
      if (o.item !== 'none') {
        const it = ITEMS[o.item];
        cands.push({ o, zh: `${o.pr}${o.sit ? '坐着' : '站着'}${it[0]}。`, py: '', vi: `Người đó đang ${o.sit ? 'ngồi' : 'đứng'} ${it[2]}.`, f: x => x.item === o.item && x.sit === o.sit });
        cands.push({ o, zh: `${o.pr}手里拿着${o.item === 'book' ? '一本书' : it[1]}。`, py: '', vi: `Trong tay người đó đang cầm ${{ naicha: 'trà sữa', book: 'một quyển sách', phone: 'điện thoại', hoa: 'hoa' }[o.item]}.`, f: x => x.item === o.item });
      } else {
        cands.push({ o, zh: `${o.pr}${o.sit ? '坐着' : '站着'}，手里没拿着东西。`, py: '', vi: `Người đó đang ${o.sit ? 'ngồi' : 'đứng'}, tay không cầm gì.`, f: x => x.item === 'none' && x.sit === o.sit });
      }
    });
    const uniq = E.shuffle(cands.filter(c => ppl.filter(c.f).length === 1));
    const used = new Set(); const qs = [];
    for (const c of uniq) { if (used.has(c.o.i) && qs.length < 4) continue; qs.push(c); used.add(c.o.i); if (qs.length >= 6) break; }
    const total = qs.length + 3; let step = 0;
    for (const q of qs) {
      const g = E.G;
      promptBox(p, `👂 Ai đây? (${step + 1}/${qs.length})`, 'Nghe bạn tả rồi bấm vào đúng người trong căng tin.', q.zh, q.py, q.vi, E.S.diffKey === 'hard');
      const el = await tapOne(ppl.map(o => o.el)); E.alive(g);
      const o = ppl[el.dataset.i];
      if (o === q.o) { el.classList.add('picked'); E.ok(); E.anim('jump', el); await E.feedback(p, true, `<b class="zh">${esc(q.zh)}</b>`); el.classList.remove('picked'); }
      else { el.classList.add('wrongp'); q.o.el.classList.add('picked'); E.bad(); await E.feedback(p, false, `Câu <b class="zh">${esc(q.zh)}</b> tả người đang được tô sáng.`, true); el.classList.remove('wrongp'); q.o.el.classList.remove('picked'); }
      prog(++step, total);
    }
    // Tự tả người khác bằng 着
    const pick2 = E.sample(ppl.filter(o => o.item !== 'none'), 1).concat(E.sample(ppl.filter(o => o.item === 'none'), 1));
    for (const o of pick2) {
      o.el.classList.add('picked');
      const it = ITEMS[o.item];
      const t = o.item === 'none' ? { tiles: [o.pr, '手里', '没', '拿着', '东西'], answers: [`${o.pr}手里没拿着东西。`], vi: 'Tay người đó không cầm gì.' }
        : o.item === 'naicha' ? { tiles: [o.pr, o.sit ? '坐着' : '站着', '喝着', '奶茶'], answers: [`${o.pr}${o.sit ? '坐着' : '站着'}喝着奶茶。`], vi: `Người đó đang ${o.sit ? 'ngồi' : 'đứng'} uống trà sữa.` }
        : o.item === 'book' ? { tiles: [o.pr, '手里', '拿着', '一本书'], answers: [`${o.pr}手里拿着一本书。`], vi: 'Trong tay người đó đang cầm một quyển sách.' }
        : { tiles: [o.pr, '手里', '拿着', it[1]], answers: [`${o.pr}手里拿着${it[1]}。`], vi: `Trong tay người đó đang cầm ${it[1] === '花' ? 'hoa' : 'điện thoại'}.` };
      await E.order(p, Object.assign({ kind: '✍️ Tả người được tô sáng · 用"着"', q: `Dùng <b>着</b> để tả người đang được tô sáng: <i>${esc(t.vi)}</i>` }, t));
      o.el.classList.remove('picked'); prog(++step, total);
    }
    await E.ask(p, { kind: '📐 Ngữ pháp 着', q: 'Chọn từ đúng: 教室的门开___，但是里面没有人。', options: [O('着', 1, 'zhe'), O('在', 0, 'zài'), O('最', 0, 'zuì')], explain: 'Trạng thái kéo dài (cửa đang mở) dùng động từ + 着.', time: 25 });
    prog(++step, total);
  }

  // ================= ẢI 5: NÉM BÓNG TUYẾT =================
  async function snowball(L) {
    const pool = E.lessonWords(12);
    const rounds = 10; let r = 0, skips = 0; // bỏ qua 2 câu đầu không mất mạng, từ câu thứ 3 mất 1 ❤️
    const p = stage('park', { meX: 8 });
    const field = $('targets'); field.classList.add('field'); Sound.preload(pool.map(w => w.zh));
    while (r < rounds) {
      const w = pool[(r + Math.floor(Math.random() * pool.length)) % pool.length];
      const others = E.sample(pool.filter(x => x.zh !== w.zh), 3);
      const mode = E.S.diffKey === 'easy' ? (r % 2 ? 'vi' : 'listen') : E.S.diffKey === 'normal' ? (r % 3 === 2 ? 'vi' : 'listen') : 'listen';
      const ask = vi => `<div class="q-kind">❄️ Ném trúng từ (${r + 1}/${rounds})</div><div class="q-sub">${vi ? `Ném vào từ có nghĩa: <b style="font-size:22px">${esc(w.vi)}</b>` : 'Nghe rồi ném bóng tuyết vào đúng đèn lồng!'} ${E.speakBtn(w.zh, vi ? 'Gợi ý' : 'Nghe lại')}</div>
        <div class="row" style="justify-content:center;margin-top:10px">${vi ? '' : '<button class="white small" id="nohear">🔇 Không nghe được? Hiện nghĩa</button>'}<button class="white small" id="skip">⏭ Bỏ qua${skips < 2 ? '' : ' (−1 ❤️)'}</button></div>`;
      let ctl;
      const show = vi => {
        p.innerHTML = ask(vi); E.bindSay(p);
        $('skip').onclick = () => ctl && ctl.skip();
        const nh = $('nohear'); if (nh) nh.onclick = () => show(true);
      };
      show(mode === 'vi'); if (mode === 'listen') Sound.speak(w.zh);
      const res = await lanternRound(field, [w, ...others], w, c => ctl = c);
      if (res === 'hit') E.ok(); else E.bad(null, null, res === 'skip' && ++skips <= 2);
      const why = { hit: '✅ Trúng rồi!', miss: 'Đèn lồng bay mất rồi!', skip: skips > 2 ? 'Đã bỏ qua quá 2 câu, mất 1 ❤️.' : 'Đã bỏ qua (không mất ❤️).', wrong: 'Ném nhầm!' }[res];
      p.innerHTML = `<div class="q-kind">❄️ Ném trúng từ (${r + 1}/${rounds})</div><div class="feedback ${res === 'hit' ? 'ok' : 'no'}">${why} ${res === 'hit' ? '' : 'Đáp án: '}${E.fullLine(w.zh, w.py, w.vi)}</div>`;
      E.bindSay(p);
      await E.button(p, E.G.lives <= 0 ? 'Xem kết quả' : r === rounds - 1 ? 'Hoàn thành ▶' : 'Câu tiếp theo ▶'); E.checkDead();
      r++; prog(r, rounds);
    }
    field.classList.remove('field');
  }
  function lanternRound(field, words, ans, onCtl) {
    const g = E.G;
    return new Promise(res => {
      field.innerHTML = '';
      const speed = { easy: .1, normal: .13, hard: .16 }[E.S.diffKey];
      const ls = E.shuffle(words).map((w, i) => {
        const el = document.createElement('div'); el.className = 'lantern-t';
        el.innerHTML = `<svg viewBox="0 0 60 80"><line x1="30" y1="0" x2="30" y2="10" stroke="#5a3520" stroke-width="2"/><ellipse cx="30" cy="40" rx="28" ry="30" fill="#d7263d"/><rect x="16" y="8" width="28" height="7" fill="#f5c542"/><rect x="16" y="66" width="28" height="7" fill="#f5c542"/><path d="M24,73 v6 M30,73 v7 M36,73 v6" stroke="#f5c542" stroke-width="2"/></svg><div class="lw"><span class="zh">${esc(w.zh)}</span></div>`;
        const st = { el, w, x: 30 + i * 18 + Math.random() * 5, y: 108 + Math.random() * 25, v: speed * (.75 + Math.random() * .5), wob: Math.random() * 6 };
        el.style.left = st.x + '%'; el.style.top = st.y + '%'; field.appendChild(el);
        el.onpointerdown = e => { e.preventDefault(); if (!done) shoot(st); };
        return st;
      });
      let done = false, last = performance.now(), raf;
      const finish = r => { if (done) return; done = true; cancelAnimationFrame(raf); setTimeout(() => { field.innerHTML = ''; }, 500); res(r); };
      if (onCtl) onCtl({ skip: () => finish('skip') });
      function shoot(st) {
        Sound.sfx('throw'); E.anim('act');
        const ball = document.createElement('div'); ball.className = 'snowball'; ball.style.left = '14%'; ball.style.top = '80%'; field.appendChild(ball);
        requestAnimationFrame(() => { ball.style.left = st.x + '%'; ball.style.top = st.y + '%'; });
        st.hit = true;
        setTimeout(() => { ball.remove(); st.el.classList.add('popped'); Sound.speak(st.w.zh); if (st.w.zh === ans.zh) { E.sparkleAt(st.x, st.y, '❄️'); finish('hit'); } else { st.el.classList.add('badhit'); finish('wrong'); } }, 330);
      }
      const loop = now => {
        if (E.G !== g) { done = true; return; }
        const dt = Math.min(50, now - last); last = now;
        ls.forEach(st => { if (st.hit) return; st.y -= st.v * dt / 16; st.wob += dt / 400; st.el.style.top = st.y + '%'; st.el.style.left = (st.x + Math.sin(st.wob) * 1.5) + '%'; });
        const a = ls.find(s => s.w.zh === ans.zh);
        if (a.y < -25 && !a.hit) return finish('miss');
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }).then(r => { E.alive(g); return r; });
  }

  // ================= ẢI 6: BẢN TIN THỜI TIẾT =================
  async function weather(L) {
    const W = { qing: ['晴天', 'qíngtiān', 'trời nắng', 'sunny'], yin: ['阴天', 'yīntiān', 'trời âm u', 'cloudy'], xue: ['下雪', 'xià xuě', 'có tuyết', 'snow'], yu: ['下雨', 'xià yǔ', 'trời mưa', 'rain'] };
    const OUT = {
      coat: { zh: '穿大衣', py: 'chuān dàyī', vi: 'mặc áo khoác dạ', cfg: { outfit: 'coat', headAcc: 'none', handAcc: 'none' } },
      parka: { zh: '穿羽绒服，戴帽子', py: 'chuān yǔróngfú, dài màozi', vi: 'mặc áo phao, đội mũ len', cfg: { outfit: 'parka', headAcc: 'beanie', handAcc: 'none' } },
      umbrella: { zh: '穿大衣，带雨伞', py: 'chuān dàyī, dài yǔsǎn', vi: 'mặc áo khoác, mang ô', cfg: { outfit: 'coat', headAcc: 'none', handAcc: 'umbrella' } },
      home: { zh: '在家上网上课', py: 'zài jiā shàngwǎng shàngkè', vi: 'ở nhà học trực tuyến', cfg: { outfit: 'modern', headAcc: 'none', handAcc: 'book' } },
      run: { zh: '去外面跑步', py: 'qù wàimiàn pǎobù', vi: 'ra ngoài chạy bộ', cfg: { outfit: 'modern', headAcc: 'none', handAcc: 'none' } }
    };
    const days = [
      { d: '星期五', w: 'qing', ...T('明天是晴天，但是有点儿冷。', 'Míngtiān shì qíngtiān, dànshì yǒudiǎnr lěng.', 'Ngày mai trời nắng nhưng hơi lạnh.'), ans: 'coat', opts: ['coat', 'umbrella', 'run'], t: [-1, -3] },
      { d: '星期六', w: 'yin', ...T('明天是阴天，比今天冷多了，可能会下雪。', 'Míngtiān shì yīntiān, bǐ jīntiān lěng duō le, kěnéng huì xià xuě.', 'Ngày mai trời âm u, lạnh hơn hôm nay nhiều, có thể có tuyết.'), ans: 'parka', opts: ['parka', 'coat', 'umbrella'], t: [-2, -9] },
      { d: '星期天', w: 'xue', ...T('外面正下着大雪呢！阴天下雪，就少出去吧。', 'Wàimiàn zhèng xiàzhe dà xuě ne! Yīntiān xià xuě, jiù shǎo chūqu ba.', 'Bên ngoài đang có tuyết lớn! Trời âm u có tuyết thì hạn chế ra ngoài nhé.'), ans: 'home', opts: ['home', 'run', 'umbrella'], t: [-8, -6] },
      { d: '星期一', w: 'yu', ...T('明天下雨，比今天热一点儿。', 'Míngtiān xià yǔ, bǐ jīntiān rè yìdiǎnr.', 'Ngày mai mưa, nóng hơn hôm nay một chút.'), ans: 'umbrella', opts: ['umbrella', 'coat', 'run'], t: [2, 4] }
    ];
    const total = days.length * 3; let step = 0;
    for (const day of days) {
      const p = stage('tvroom', { meX: 88 });
      E.addNpc('王一雪', 64, null, 'anchor');
      const scr = document.querySelector('#stage svg #tvscreen');
      if (scr) scr.setAttribute('fill', '#13315c');
      const fx = document.createElement('div'); fx.className = 'tvtemp'; fx.innerHTML = `<b>${day.d}</b><br>今天 ${day.t[0]}°C<br>明天 ？`; $('props').appendChild(fx);
      // 1. Thời tiết
      await E.ask(p, { kind: `📺 Bản tin ${day.d}`, q: who('王一雪', 'MC thời tiết') + 'Nghe dự báo rồi chọn thời tiết <b>ngày mai</b>.', zh: day.zh, py: day.py, vi: day.vi, hideZh: E.S.diffKey === 'hard',
        options: Object.entries(W).map(([k, v]) => ({ ok: k === day.w, html: `<img class="optimg" src="img/${v[3]}.jpg" alt=""><span class="zh">${v[0]}</span>` })), cols: 4, time: 40,
        onPick: () => { fx.innerHTML = `<b>${day.d}</b><br>今天 ${day.t[0]}°C<br>明天 ${day.t[1]}°C · <span class="zh">${W[day.w][0]}</span>`; } });
      prog(++step, total);
      // 2. Mặc gì / làm gì
      await E.ask(p, { kind: '🧥 Chuẩn bị', q: `Ngày mai: <b class="zh">${W[day.w][0]}</b>, ${day.t[1]}°C. Bạn nên làm gì?`, zh: day.zh, py: day.py, vi: day.vi, autoSpeak: false,
        options: day.opts.map(k => ({ ok: k === day.ans, zh: OUT[k].zh, py: OUT[k].py, vi: OUT[k].vi, html: `<span class="optav">${Avatar.render(Object.assign({}, E.S.avatar, OUT[k].cfg))}</span><span class="zh">${OUT[k].zh}</span>` })), cols: 3, time: 40,
        onPick: (r, op) => { E.setMe(OUT[day.ans].cfg); } });
      E.walkTo(17); wxFx(day.w);
      prog(++step, total);
      // 3. So sánh nhiệt độ
      const [a, b] = day.t; const diff = Math.abs(a - b); const colder = b < a;
      const good = `明天比今天${colder ? '冷' : '热'}${liang(diff)}度。`;
      await E.ask(p, { kind: '🌡️ So sánh · 比', q: `<div class="thermo"><span>今天 <b>${a}°C</b></span><span>明天 <b>${b}°C</b></span></div>Câu nào đúng?`,
        options: [O(good, 1), O(`明天比今天${colder ? '热' : '冷'}${liang(diff)}度。`, 0), O(`今天比明天${colder ? '冷' : '热'}${liang(diff)}度。`, 0)],
        explain: `<b class="zh">${good}</b> — A 比 B + tính từ + số lượng.`, time: 40 });
      prog(++step, total);
    }
  }
  function wxFx(w) {
    const st = $('stage'); if (!st) return;
    const box = document.createElement('div'); box.className = 'wx ' + w; st.appendChild(box);
    const n = w === 'xue' ? 40 : w === 'yu' ? 50 : 0;
    for (let i = 0; i < n; i++) { const d = document.createElement('i'); d.style.left = Math.random() * 100 + '%'; d.style.animationDelay = Math.random() * 2 + 's'; d.style.animationDuration = (w === 'yu' ? .6 : 2.5) + Math.random() + 's'; box.appendChild(d); }
    if (w === 'qing') box.innerHTML = '<div class="sun"></div>';
  }

  // ================= ẢI 7: TÀU ĐIỆN NGẦM =================
  async function subway(L) {
    const ST = [['北京大学东门', 'Běijīng Dàxué Dōngmén'], ['中关村', 'Zhōngguāncūn'], ['海淀黄庄', 'Hǎidiàn Huángzhuāng'], ['人民大学', 'Rénmín Dàxué'], ['魏公村', 'Wèigōngcūn'], ['国家图书馆', 'Guójiā Túshūguǎn'], ['动物园', 'Dòngwùyuán'], ['西直门', 'Xīzhímén']];
    const missions = [
      { from: 0, to: 3, by: 'name', b: 'B', who: '李文', ...T('你在人民大学站下车，我在B楼楼下等你。', 'Nǐ zài Rénmín Dàxué zhàn xià chē, wǒ zài B lóu lóu xià děng nǐ.', 'Cậu xuống ở ga Đại học Nhân dân, mình đợi dưới tòa B.') },
      { from: 2, to: 5, by: 'count', b: 'C', who: '白家月', ...T('从海淀黄庄站坐三站，就到了。我在C楼里面。', 'Cóng Hǎidiàn Huángzhuāng zhàn zuò sān zhàn, jiù dào le. Wǒ zài C lóu lǐmiàn.', 'Từ ga Hải Điến Hoàng Trang đi ba ga là tới. Mình ở trong tòa C.') },
      { from: 4, to: 7, by: 'name', b: 'A', who: '安妮', ...T('我们在西直门站见吧！A楼下面有一家奶茶店。', 'Wǒmen zài Xīzhímén zhàn jiàn ba! A lóu xiàmiàn yǒu yì jiā nǎichá diàn.', 'Hẹn gặp ở ga Tây Trực Môn nhé! Dưới tòa A có một quán trà sữa.') }
    ];
    const total = missions.length * 2; let step = 0;
    for (const m of missions) {
      let p = stage('subway', { meX: 50 });
      const st = $('stage'); st.classList.add('moving');
      const line = document.createElement('div'); line.className = 'subline'; st.appendChild(line);
      const drawLine = (cur, moving) => line.innerHTML = ST.map((s, i) => `<div class="stn ${i === cur ? 'cur' : ''} ${i < m.from ? 'past' : ''}"><span class="dot">${i === cur ? (moving ? '🚇' : '●') : ''}</span><span class="nm zh">${s[0]}</span></div>`).join('');
      drawLine(m.from);
      await E.ask(p, { kind: '📱 Tin nhắn', q: who(m.who) + 'Đọc tin nhắn: bạn sẽ xuống ở ga nào?', zh: m.zh, py: m.py, vi: m.vi, hideZh: false,
        options: E.shuffle([m.to, (m.to + 1) % ST.length, Math.max(m.from + 1, m.to - 1)].filter((v, i, a) => a.indexOf(v) === i)).map(i => O(ST[i][0], i === m.to, ST[i][1])), time: 40 });
      let cur = m.from;
      while (true) {
        const g = E.G;
        drawLine(cur, true); st.classList.add('moving');
        const nx = cur + 1; const ann = `下一站：${ST[nx][0]}站。`;
        p.innerHTML = `<div class="q-kind">🔊 Thông báo trên tàu</div><div class="q-main">${E.S.diffKey === 'hard' ? '<span style="opacity:.35">下一站：？？？</span>' : esc(ann)} ${E.speakBtn(ann)}</div>${E.S.diffKey === 'hard' ? '' : E.pyHtml(`Xià yí zhàn: ${ST[nx][1]} zhàn.`)}<div class="note">Mục tiêu: ${m.by === 'count' ? `đi <b>3 ga</b> tính từ <span class="zh">${ST[m.from][0]}</span>` : `xuống ga <b class="zh">${E.S.diffKey === 'hard' ? '（nhớ tin nhắn）' : ST[m.to][0]}</b>`}</div>`;
        E.bindSay(p); Sound.sfx('ding'); await E.wait(700); Sound.speak(ann);
        await E.wait(2200);
        cur = nx; drawLine(cur, false); st.classList.remove('moving');
        p.innerHTML = `<div class="q-kind">🚉 ${esc(ST[cur][0])}站到了</div><div class="q-sub">Tàu dừng ở ga <b class="zh">${esc(ST[cur][0])}</b>${E.S.showPy ? ` (${ST[cur][1]})` : ''}. Bạn có xuống không?</div><div class="row" style="justify-content:center"><button class="green" id="off">🚪 下车</button><button class="white" id="stay">⏭ 不下车</button></div>`;
        const b = await tapOne([$('off'), $('stay')]); E.alive(g);
        const off = b.id === 'off';
        if (off && cur === m.to) { E.ok(); E.walkTo(85); break; }
        if (off) { E.bad(); E.checkDead(); p.insertAdjacentHTML('beforeend', `<div class="feedback no">Chưa tới ga! Bạn lên lại tàu nhé.</div>`); await E.wait(1500); continue; }
        if (cur === m.to) { E.bad(); E.checkDead(); p.insertAdjacentHTML('beforeend', `<div class="feedback no">Bạn đi quá ga <b class="zh">${ST[m.to][0]}</b> rồi! Đổi chiều quay lại…</div>`); await E.wait(1600); break; }
        if (cur >= ST.length - 1) break;
      }
      prog(++step, total);
      await E.transition(`🏙️ Ra khỏi ga ${ST[m.to][0]}站 <span class="zh">出站</span>`, 1300);
      p = stage('street', { meX: 8 });
      promptBox(p, '🏢 Tìm tòa nhà · 楼', `${who(m.who)}Bấm vào đúng tòa nhà bạn của bạn đang đợi.`, m.zh, m.py, m.vi, E.S.diffKey === 'hard');
      const bs = E.shuffle(['A', 'B', 'C']).map((k, i) => target(`<div class="building"><div class="roof"></div><b>${k}楼</b><div class="wins"></div></div>`, 25 + i * 25, 38, 'bld', { k }));
      const el = await tapOne(bs);
      await E.walkTo(parseFloat(el.style.left) - 6);
      if (el.dataset.k === m.b) { el.classList.add('right'); E.ok(); E.addNpc(m.who, parseFloat(el.style.left) + 8); await E.feedback(p, true, `<b class="zh">${m.b}楼</b> — ${m.who} đang đợi bạn!`); }
      else { el.classList.add('wrong'); E.bad(); await E.feedback(p, false, `Đúng là <b class="zh">${m.b}楼</b>.`, true); }
      prog(++step, total);
    }
  }

  // ================= ẢI 8: ĐƯỜNG ĐUA SO SÁNH =================
  async function race(L) {
    const total = 6; let step = 0;
    let res = await runRace('李文', 6.2);
    let p = $('panel');
    const won = res === 'me';
    await E.order(p, won
      ? { kind: '🏁 Kết quả · 比', q: 'Bạn thắng! Xếp câu nói <b>bạn chạy nhanh hơn Lý Văn</b>.', tiles: ['我', '比', '李文', '跑得', '快'], answers: ['我比李文跑得快。', '我跑得比李文快。'], py: 'Wǒ bǐ Lǐ Wén pǎo de kuài.', vi: 'Tôi chạy nhanh hơn Lý Văn.' }
      : { kind: '🏁 Kết quả · 比', q: 'Lý Văn thắng! Xếp câu nói <b>Lý Văn chạy nhanh hơn bạn</b>.', tiles: ['李文', '比', '我', '跑得', '快'], answers: ['李文比我跑得快。', '李文跑得比我快。'], py: 'Lǐ Wén bǐ wǒ pǎo de kuài.', vi: 'Lý Văn chạy nhanh hơn tôi.' });
    prog(++step, total);
    await E.ask(p, { kind: '📏 Đo chiều cao', q: `<div class="statcard"><span>${E.npcSvg('李文', true)}<b>李文</b> 180厘米</span><span>${E.npcSvg('白家月', true)}<b>白家月</b> 165厘米</span></div>`, zh: '李文比白家月高多少？', py: 'Lǐ Wén bǐ Bái Jiāyuè gāo duōshao?', vi: 'Lý Văn cao hơn Gia Nguyệt bao nhiêu?',
      options: [O('李文比白家月高十五厘米。', 1, 'Lǐ Wén bǐ Bái Jiāyuè gāo shíwǔ límǐ.'), O('白家月比李文高十五厘米。', 0), O('李文比白家月高五厘米。', 0)], time: 40 });
    prog(++step, total);
    await E.ask(p, { kind: '⏰ Ai dậy sớm hơn?', q: `<div class="statcard"><span>${E.npcSvg('白家月', true)}<b>白家月</b> 6:30 起床</span><span>${E.npcSvg('李文', true)}<b>李文</b> 7:00 起床</span></div>Điền vào chỗ trống: 白家月比李文起得___。`,
      options: [O('早', 1, 'zǎo', 'sớm'), O('晚', 0, 'wǎn', 'muộn'), O('慢', 0, 'màn', 'chậm')], time: 30 });
    prog(++step, total);
    await E.ask(p, { kind: '📐 没有……那么', q: 'Câu nào có cùng nghĩa với “白家月比李文起得早”?',
      options: [O('李文没有白家月起得那么早。', 1, 'Lǐ Wén méiyǒu Bái Jiāyuè qǐ de nàme zǎo.'), O('白家月没有李文起得那么早。', 0), O('李文比白家月起得早。', 0)], explain: 'A 没有 B (那么) + tính từ = A không … bằng B.', explainOk: true, time: 40 });
    prog(++step, total);
    await E.order(p, { kind: '🖌️ Ai viết đẹp hơn?', q: `<div class="twoimg"><figure><img src="img/write_bad.jpg"><figcaption>我写的字</figcaption></figure><figure><img src="img/write_good.jpg"><figcaption>他写的字</figcaption></figure></div>Xếp câu: <i>Anh ấy viết đẹp hơn tôi.</i>`,
      tiles: ['他', '写得', '比', '我', '好看'], answers: ['他写得比我好看。', '他比我写得好看。'], py: 'Tā xiě de bǐ wǒ hǎokàn.', vi: 'Anh ấy viết đẹp hơn tôi.' });
    prog(++step, total);
    res = await runRace('白家月', 4.6, true);
    p = $('panel');
    const w2 = res === 'me';
    await E.ask(p, { kind: '🏁 Vòng 2 · 多了', q: w2 ? 'Bạn thắng Gia Nguyệt rất xa! Câu nào đúng?' : 'Gia Nguyệt thắng! Câu nào đúng?',
      options: w2 ? [O('我比白家月跑得快多了。', 1, 'Wǒ bǐ Bái Jiāyuè pǎo de kuài duō le.'), O('白家月比我跑得快多了。', 0), O('我比白家月跑得很快。', 0)]
        : [O('白家月跑得比我快。', 1, 'Bái Jiāyuè pǎo de bǐ wǒ kuài.'), O('我跑得比白家月快。', 0), O('白家月比我跑得很快。', 0)],
      explain: 'Sau 比 không dùng 很/非常. Muốn nói "hơn nhiều" dùng 多了/得多.', explainOk: true, time: 40 });
    prog(++step, total);
  }
  // Đua bấm nhanh
  function runRace(rival, rivalSpeed, second) {
    const g = E.G;
    $('game').innerHTML = E.stageHtml('track', { meX: 8 }) + `<div class="panel" id="panel"></div>`;
    const me = E.meEl(); me.classList.add('lane1'); const pet = $('pet'); if (pet) pet.style.display = 'none';
    const rv = E.addNpc(rival, 8, null, 'lane2');
    const p = $('panel');
    p.innerHTML = `<div class="q-kind">🏃 ${second ? 'Vòng 2' : 'Vòng 1'}: thi chạy với <span class="zh">${rival}</span></div><div class="q-sub">Bấm thật nhanh nút <b>跑！</b> (hoặc phím cách) để chạy về đích!</div><div class="row" style="justify-content:center"><button class="gold big-move" id="runb" disabled>3…</button></div>`;
    return new Promise(async (res) => {
      const b = $('runb');
      for (const t of ['3…', '2…', '1…']) { b.textContent = t; Sound.sfx('click'); await E.sleep(600); if (E.G !== g) return; }
      b.textContent = '跑！ Pǎo!'; b.disabled = false; Sound.sfx('ding');
      let mx = 8, rx = 8, done = false, last = performance.now();
      const rate = rivalSpeed * { easy: .8, normal: 1, hard: 1.15 }[E.S.diffKey];
      const step = () => { if (done) return; mx += 1.75; me.style.transition = 'left .12s'; me.style.left = mx + '%'; me.classList.add('walk'); clearTimeout(step.t); step.t = setTimeout(() => me.classList.remove('walk'), 200); };
      b.onpointerdown = e => { e.preventDefault(); step(); };
      const kd = e => { if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) step(); } };
      document.addEventListener('keydown', kd);
      rv.classList.add('running');
      const loop = now => {
        if (E.G !== g) { document.removeEventListener('keydown', kd); return; }
        const dt = (now - last) / 1000; last = now;
        rx += rate * dt * 1.75; rv.style.left = rx + '%';
        if (mx >= 86 || rx >= 86) {
          done = true; document.removeEventListener('keydown', kd); b.disabled = true; rv.classList.remove('running'); me.classList.remove('walk');
          const winner = mx >= rx ? 'me' : 'rival';
          Sound.sfx(winner === 'me' ? 'win' : 'lose');
          E.say(`<div class="zh">${winner === 'me' ? '我赢了！' : rival + '赢了！'}</div>`, winner === 'me' ? 'left' : 'right', 30);
          setTimeout(() => res(winner), 1300);
          return;
        }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    });
  }

  // ================= ẢI 9: LẬT THẺ TRÍ NHỚ =================
  async function memory(L) {
    const words = E.sample(E.lessonWords(13), 8);
    const imgCount = {}; Object.values(IMG).forEach(v => imgCount[v] = (imgCount[v] || 0) + 1);
    const cards = E.shuffle(words.flatMap((w, i) => [{ pair: i, html: `<span class="zh big">${esc(w.zh)}</span>` },
      { pair: i, html: IMG_OK.has(w.zh) && imgCount[IMG[w.zh]] === 1 ? `<img src="img/${IMG[w.zh]}.jpg" alt=""><small>${E.S.diffKey === 'hard' ? '' : esc(w.vi)}</small>` : E.S.diffKey === 'hard' ? `<span class="py">${esc(w.py)}</span>` : `<span class="vi">${esc(w.vi)}</span>` }]));
    $('game').innerHTML = `<div class="panel"><div class="q-kind">🃏 Lật thẻ · 翻翻卡</div> <span class="note">Lật 2 thẻ: chữ Hán và nghĩa/tranh của nó. Nhớ vị trí để lật ít lần nhất!</span><div class="mem" id="mem"></div><div id="mmsg" class="note" style="text-align:center;min-height:22px"></div></div>`;
    const box = $('mem'); let open = [], found = 0, misses = 0, lock = false, resolveDone, stop;
    const done = new Promise((res, rej) => { resolveDone = res; stop = E.countdown(Math.round(150 * E.D().timer), () => rej(new E.Dead())); });
    cards.forEach((c, i) => {
      const el = document.createElement('button'); el.className = 'mcard'; el.dataset.p = c.pair; el.innerHTML = `<div class="mi"><div class="mf front">❄️<span>北京</span></div><div class="mf back">${c.html}</div></div>`;
      el.onclick = () => {
        if (lock || c.done || open.includes(c)) return;
        Sound.sfx('flip'); el.classList.add('flip'); open.push(c); c.el = el;
        if (c.html.includes('class="zh big"')) Sound.speak(words[c.pair].zh);
        if (open.length === 2) {
          const [a, b] = open; lock = true;
          if (a.pair === b.pair) {
            a.done = b.done = true; found++; E.ok(.7); setTimeout(() => { a.el.classList.add('got'); b.el.classList.add('got'); open = []; lock = false; const w = words[a.pair]; $('mmsg').innerHTML = `✅ <b class="zh">${esc(w.zh)}</b> ${esc(w.py)} — ${esc(w.vi)}`; Sound.speak(w.zh); prog(found, words.length); if (found === words.length) { stop(); resolveDone(); } }, 350);
          } else { misses++; setTimeout(() => { a.el.classList.remove('flip'); b.el.classList.remove('flip'); open = []; lock = false; }, 900); }
        }
      };
      box.appendChild(el);
    });
    await done;
    E.G.mistakes += Math.max(0, Math.floor((misses - 8) / 3));
    // Câu hỏi thêm về bài 13
    const p = $('game').firstElementChild;
    await E.ask(p, { kind: '📖 Đọc hiểu', q: '“这一年王老师教我们中文，每天工作都很累。” — Câu nào đúng với đoạn trên?', options: [O('王老师工作很累。', 1, 'Wáng lǎoshī gōngzuò hěn lèi.', 'Cô Vương làm việc rất vất vả.'), O('王老师在学中文。', 0), O('王老师没有工作。', 0)], time: 40 });
  }

  // ================= ẢI 10: TIỆM HOA =================
  async function flowers(L) {
    const total = 7; let step = 0; const next = () => prog(++step, total);
    const p = stage('flowershop', { meX: 10 });
    E.addNpc('老板', 88);
    const BQ = [['白色', '#ffffff', 80, 'trắng'], ['红色', '#e53935', 120, 'đỏ'], ['黄色', '#ffd54f', 100, 'vàng'], ['粉色', '#f48fb1', 90, 'hồng']];
    const els = E.shuffle(BQ).map((b, i) => target(`<div class="ic bq">${ICON.bouquet(b[1])}</div><div class="l">${b[0]}的花</div><div class="price">${b[2]}块</div>`, 31 + i * 15.5, 52, 'shelf-item', { c: b[0] }));
    await E.talk(p, [{ who: '老板', ...T('欢迎！你想买什么花？', 'Huānyíng! Nǐ xiǎng mǎi shénme huā?', 'Chào mừng! Cháu muốn mua hoa gì?') }, { me: true, ...T('我想送给王老师一些花。', 'Wǒ xiǎng sòng gěi Wáng lǎoshī yìxiē huā.', 'Cháu muốn tặng cô Vương ít hoa.') }]);
    promptBox(p, '💐 Chọn hoa', `${who('白家月', 'tin nhắn')}Đọc tin nhắn rồi bấm vào bó hoa phù hợp.`, '王老师最喜欢白色的花。', 'Wáng lǎoshī zuì xǐhuan báisè de huā.', 'Cô Vương thích hoa màu trắng nhất.', E.S.diffKey === 'hard');
    let el = await tapOne(els);
    E.anim('jump');
    if (el.dataset.c === '白色') { el.classList.add('right'); E.ok(); E.setMe({ handAcc: 'hoa' }); }
    else { el.classList.add('wrong'); E.bad(); E.checkDead(); els.find(e => e.dataset.c === '白色').classList.add('right'); await E.feedback(p, false, 'Cô thích <b class="zh">白色</b> (màu trắng) nhất.', true); }
    next();
    await E.ask(p, { kind: '💰 Hỏi giá', q: who('老板'), zh: '白色的花八十块。红色的比白色的贵四十块。', py: 'Báisè de huā bāshí kuài. Hóngsè de bǐ báisè de guì sìshí kuài.', vi: 'Hoa trắng 80 tệ. Hoa đỏ đắt hơn hoa trắng 40 tệ.',
      q2: '', options: [O('红色的花一百二十块。', 1), O('红色的花四十块。', 0), O('红色的花八十块。', 0)], time: 40 }); next();
    await E.ask(p, { kind: '🤝 Mặc cả', q: who('老板') + 'Bạn thấy hơi đắt. Bạn nói gì?', options: [O('太贵了，能便宜一点儿吗？', 1, 'Tài guì le, néng piányi yìdiǎnr ma?', 'Đắt quá, rẻ hơn chút được không ạ?'), O('太便宜了，贵一点儿吧。', 0, '', 'Rẻ quá, đắt hơn chút đi.'), O('白色的花最贵。', 0, '', 'Hoa trắng đắt nhất.')], time: 30 }); next();
    await E.talk(p, [{ who: '老板', ...T('好吧，比刚才便宜十块，七十块。', 'Hǎo ba, bǐ gāngcái piányi shí kuài, qīshí kuài.', 'Thôi được, rẻ hơn lúc nãy 10 tệ, 70 tệ.') }]);
    await pay(p, 70); next();
    await E.order(p, { kind: '🎁 Câu tặng quà · 送给', q: who('老板') + '“你买花送给谁？” — Xếp câu trả lời: <i>Cháu muốn tặng cô Vương ít hoa.</i>', tiles: ['我', '想', '送给', '王老师', '一些', '花'], answers: ['我想送给王老师一些花。'], py: 'Wǒ xiǎng sòng gěi Wáng lǎoshī yìxiē huā.', vi: 'Cháu muốn tặng cô Vương ít hoa.' }); next();
    await E.ask(p, { kind: '📐 Câu so sánh', q: 'Hoa hồng 90 tệ, hoa vàng 100 tệ. Câu nào đúng?', options: [O('粉色的花比黄色的便宜十块。', 1), O('粉色的花比黄色的贵十块。', 0), O('黄色的花比粉色的便宜一点儿。', 0)], time: 40 }); next();
    await E.speakTask(p, { q: 'Khen hoa đẹp (đọc to)', ...T('这些花真漂亮！', 'Zhèxiē huā zhēn piàoliang!', 'Những bông hoa này đẹp thật!') }); next();
  }
  async function pay(p, need) {
    const g = E.G;
    const bills = [100, 50, 20, 10, 10, 5];
    let sum = 0, chosen = [];
    p.innerHTML = `<div class="q-kind">💴 Trả tiền · 付钱</div><div class="q-sub">Trả đúng <b>${numZh(need)}块</b> (${need} tệ). Bấm vào tờ tiền để đưa.</div><div class="bills" id="bills">${bills.map((b, i) => `<button class="bill b${b}" data-i="${i}">${b}<small>元</small></button>`).join('')}</div><div class="q-sub">Đã đưa: <b id="sum">0</b> 块</div><div class="row" style="justify-content:flex-end"><button class="white" id="rs">↺ Lấy lại</button><button id="pay">付钱 Trả</button></div>`;
    const upd = () => { $('sum').textContent = sum; p.querySelectorAll('.bill').forEach(b => b.classList.toggle('on', chosen.includes(+b.dataset.i))); };
    p.querySelectorAll('.bill').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (chosen.includes(i)) { chosen = chosen.filter(x => x !== i); sum -= bills[i]; } else { chosen.push(i); sum += bills[i]; } Sound.sfx('click'); upd(); });
    $('rs').onclick = () => { chosen = []; sum = 0; upd(); };
    await new Promise(r => $('pay').onclick = r); E.alive(g);
    p.querySelectorAll('button').forEach(b => b.disabled = true);
    if (sum === need) { E.ok(); await E.feedback(p, true, '<b class="zh">正好七十块，谢谢！</b>'); }
    else { E.bad(); await E.feedback(p, false, `Bạn đưa ${sum} tệ, cần đúng ${need} tệ (ví dụ 50 + 20).`, true); }
  }

  // ================= ẢI 11: TRUY TÌM ĐỒ TRONG LỚP =================
  async function search(L) {
    const p = stage('classroom', { meX: 8 });
    const tg = $('targets');
    tg.innerHTML = `
      <div class="furn desk" style="left:37%;"><div class="top" data-loc="desk-top"></div><div class="body"><div class="drawer" data-box="drawer">抽屉<div class="inside" data-loc="drawer"></div></div></div><div class="flab">桌子</div></div>
      <div class="furn chair" style="left:60%;"><div class="seat"></div><div class="bagbox" data-box="bag"><span class="bagimg">${ICON.bag}</span><div class="inside" data-loc="bag"></div><div class="flab">书包</div></div><div class="flab" style="top:100%">椅子</div></div>
      <div class="furn tdesk" style="left:81%;"><div class="top" data-loc="t-top"></div><div class="body"></div><div class="flab">讲台</div></div>`;
    const place = { 'desk-top': ['notebook', 'phone'], drawer: ['book', 'cup'], bag: ['notebook', 'phone'], 't-top': ['flower', 'cup'] };
    const NAME = { notebook: '本子', phone: '手机', book: '书', cup: '咖啡杯', flower: '花' };
    Object.entries(place).forEach(([loc, ks]) => { const c = tg.querySelector(`[data-loc="${loc}"]`); ks.forEach(k => { const b = document.createElement('button'); b.className = 'item'; b.dataset.k = k; b.dataset.loc = loc; b.innerHTML = ICON[k] + `<span>${NAME[k]}</span>`; c.appendChild(b); }); });
    tg.querySelectorAll('[data-box]').forEach(bx => bx.addEventListener('click', e => { if (e.target.closest('.item')) return; bx.classList.toggle('open'); Sound.sfx('flip'); if (bx.dataset.box === 'bag') bx.querySelector('.bagimg').innerHTML = bx.classList.contains('open') ? ICON.bagOpen : ICON.bag; }));
    const Q = E.sample([
      { ...T('我的本子在桌子上面。', 'Wǒ de běnzi zài zhuōzi shàngmiàn.', 'Quyển vở của tôi ở trên bàn.'), k: 'notebook', loc: 'desk-top', who: '陈天中' },
      { ...T('安妮送的本子在书包里面。', 'Ānnī sòng de běnzi zài shūbāo lǐmiàn.', 'Quyển vở Annie tặng ở trong cặp.'), k: 'notebook', loc: 'bag', who: '安妮' },
      { ...T('我的手机在书包里面。', 'Wǒ de shǒujī zài shūbāo lǐmiàn.', 'Điện thoại của tôi ở trong cặp.'), k: 'phone', loc: 'bag', who: '李文' },
      { ...T('手机在桌子上面。', 'Shǒujī zài zhuōzi shàngmiàn.', 'Điện thoại ở trên bàn.'), k: 'phone', loc: 'desk-top', who: '白家月' },
      { ...T('咖啡杯在桌子里面。', 'Kāfēibēi zài zhuōzi lǐmiàn.', 'Cốc cà phê ở trong ngăn bàn.'), k: 'cup', loc: 'drawer', who: '安妮' },
      { ...T('王老师的咖啡杯在讲台上面。', 'Wáng lǎoshī de kāfēibēi zài jiǎngtái shàngmiàn.', 'Cốc cà phê của cô Vương ở trên bục giảng.'), k: 'cup', loc: 't-top', who: '安妮' },
      { ...T('书在桌子里面。', 'Shū zài zhuōzi lǐmiàn.', 'Sách ở trong ngăn bàn.'), k: 'book', loc: 'drawer', who: '陈天中' }
    ], 5);
    const total = Q.length + 4; let step = 0;
    for (const q of Q) {
      const g = E.G;
      promptBox(p, `🔍 Tìm đồ (${step + 1}/${Q.length})`, `${who(q.who)}Mở ngăn bàn 抽屉 hoặc cặp 书包 nếu cần, rồi bấm đúng đồ vật.`, q.zh, q.py, q.vi, E.S.diffKey === 'hard');
      const el = await tapOne([...tg.querySelectorAll('.item')]); E.alive(g);
      E.anim('jump');
      if (el.dataset.k === q.k && el.dataset.loc === q.loc) { el.classList.add('right'); E.ok(); await E.feedback(p, true, `<b class="zh">${esc(q.zh)}</b>`); el.classList.remove('right'); }
      else { el.classList.add('wrong'); E.bad(); const r = tg.querySelector(`.item[data-k="${q.k}"][data-loc="${q.loc}"]`); r.closest('[data-box]') && r.closest('[data-box]').classList.add('open'); r.classList.add('right');
        await E.feedback(p, false, `Đồ cần tìm ở <b class="zh">${q.loc === 'bag' ? '书包里面' : q.loc === 'drawer' ? '桌子里面' : q.loc === 'desk-top' ? '桌子上面' : '讲台上面'}</b>. 上面 = ở trên, 里面 = bên trong.`, true); el.classList.remove('wrong'); r.classList.remove('right'); }
      prog(++step, total);
    }
    tg.innerHTML = '';
    await E.ask(p, { kind: '🖌️ Nét chữ · 笔', q: who('王老师') + '“洗手间”的“间”字，里面是什么？', options: [O('日', 1, 'rì'), O('口', 0, 'kǒu'), O('目', 0, 'mù')], explain: 'Chữ 间 = 门 + 日. Nếu viết 口 bên trong thì thành chữ 问 (wèn).', explainOk: true, time: 30 }); prog(++step, total);
    await E.ask(p, { kind: '🖌️ Nét chữ · 笔', q: '“日”比“口”多几笔？', options: [O('多一笔', 1, 'duō yì bǐ'), O('多两笔', 0, 'duō liǎng bǐ'), O('一样多', 0, 'yíyàng duō')], time: 30 }); prog(++step, total);
    await E.ask(p, { kind: '🚻 Hỏi đường · 告诉', q: 'Bạn muốn hỏi nhà vệ sinh ở đâu. Hỏi thế nào cho đúng?', options: [O('请告诉我洗手间在哪儿？', 1, 'Qǐng gàosu wǒ xǐshǒujiān zài nǎr?'), O('洗手间告诉我在哪儿？', 0), O('请告诉洗手间我在哪儿？', 0)], time: 30 }); prog(++step, total);
    // Tìm nhà vệ sinh theo tầng
    const fl = 1 + Math.floor(Math.random() * 3);
    const flZh = ['', '一', '二', '三'][fl];
    const ansLine = fl === 1 ? T('洗手间在楼下，一楼。', 'Xǐshǒujiān zài lóu xià, yī lóu.', 'Nhà vệ sinh ở tầng dưới, tầng 1.') : T(`洗手间在${flZh}楼，教室的旁边。`, `Xǐshǒujiān zài ${['', 'yī', 'èr', 'sān'][fl]} lóu, jiàoshì de pángbiān.`, `Nhà vệ sinh ở tầng ${fl}, bên cạnh phòng học.`);
    const g = E.G;
    p.innerHTML = `<div class="q-kind">🏫 Tìm nhà vệ sinh</div>${who('同学')}<div class="q-main">${E.S.diffKey === 'hard' ? '<span style="opacity:.35">？？？</span>' : esc(ansLine.zh)} ${E.speakBtn(ansLine.zh)}</div>${E.S.diffKey === 'hard' ? '' : E.pyHtml(ansLine.py)}${E.viHtml(ansLine.vi)}
      <div class="floors">${[3, 2, 1].map(f => `<div class="floor"><span class="fl zh">${['', '一', '二', '三'][f]}楼</span>${E.shuffle(['教室', '洗手间', '办公室']).map(r => `<button class="door" data-f="${f}" data-r="${r}"><span class="zh">${r}</span></button>`).join('')}</div>`).join('')}</div>`;
    E.bindSay(p); Sound.speak(ansLine.zh);
    const d = await tapOne([...p.querySelectorAll('.door')]); E.alive(g);
    p.querySelectorAll('.door').forEach(b => b.disabled = true);
    if (+d.dataset.f === fl && d.dataset.r === '洗手间') { d.classList.add('right'); E.ok(); await E.feedback(p, true, 'Tìm thấy rồi! 🚻'); }
    else { d.classList.add('wrong'); p.querySelector(`.door[data-f="${fl}"][data-r="洗手间"]`).classList.add('right'); E.bad(); await E.feedback(p, false, `Nhà vệ sinh ở <b class="zh">${flZh}楼</b>.`, true); }
    prog(++step, total);
  }

  // ================= ẢI 12: VIẾT THIỆP NĂM MỚI =================
  async function card(L) {
    let p = stage('party', { meX: 14 });
    const total = 6; let step = 0;
    await E.ask(p, { kind: '💬 Hoàn thành hội thoại', q: who('安妮'), zh: '我是___买的，真没那么贵。', py: 'Wǒ shì ___ mǎi de, zhēn méi nàme guì.', vi: 'Mình mua ___, thật sự không đắt vậy đâu.', options: [O('上网', 1, 'shàngwǎng'), O('上面', 0, 'shàngmiàn'), O('里面', 0, 'lǐmiàn')], time: 30 }); prog(++step, total);
    await E.ask(p, { kind: '💬 Hoàn thành hội thoại', q: who('白家月'), zh: '好，___我们就都有新年礼物了！', py: 'Hǎo, ___ wǒmen jiù dōu yǒu xīnnián lǐwù le!', vi: 'Được, ___ thì chúng ta đều có quà năm mới rồi!', options: [O('那样', 1, 'nàyàng'), O('可能', 0, 'kěnéng'), O('告诉', 0, 'gàosu')], time: 30 }); prog(++step, total);
    // Thiệp
    const name = E.S.state.user.displayName;
    const blanks = [['新年快乐', 'xīnnián kuàilè'], ['教', 'jiāo'], ['希望', 'xīwàng'], ['身体', 'shēntǐ']];
    const pool = E.shuffle(blanks.map(b => b[0]).concat(['告诉', '可能', '上网', '最']));
    const g = E.G;
    p.innerHTML = `<div class="q-kind">💌 Viết thiệp · 写贺卡</div><div class="q-sub">Bấm vào ô trống, rồi bấm từ phù hợp bên dưới.</div>
      <div class="ncard"><div class="ncard-in">
        <p>亲爱的王老师：</p>
        <p class="ind"><span class="bl" data-b="0"></span>！</p>
        <p class="ind">谢谢您这一年<span class="bl" data-b="1"></span>我们中文。我们都非常爱上中文课。</p>
        <p class="ind"><span class="bl" data-b="2"></span>您<span class="bl" data-b="3"></span>好，高高兴兴地过个新年！</p>
        <p class="sig">—— 您的学生 ${esc(name)}</p></div></div>
      <div class="tiles" id="pool">${pool.map(w => `<button class="tile" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>
      <div class="row" style="justify-content:flex-end"><button id="chk">✔ Kiểm tra thiệp</button></div>`;
    let cur = 0; const fill = Array(4).fill(null);
    const bl = [...p.querySelectorAll('.bl')];
    const drawB = () => bl.forEach((b, i) => { b.textContent = fill[i] || '　？　'; b.classList.toggle('cur', i === cur); });
    bl.forEach((b, i) => b.onclick = () => { if (fill[i]) { p.querySelector(`.tile[data-w="${fill[i]}"]`).disabled = false; fill[i] = null; } cur = i; drawB(); });
    p.querySelectorAll('#pool .tile').forEach(t => t.onclick = () => { if (cur == null || cur < 0) return; if (fill[cur]) p.querySelector(`.tile[data-w="${fill[cur]}"]`).disabled = false; fill[cur] = t.dataset.w; t.disabled = true; Sound.sfx('click'); const n = fill.findIndex(x => !x); cur = n; drawB(); });
    drawB();
    await new Promise(r => $('chk').onclick = () => { if (fill.every(Boolean)) r(); else E.floatText('Còn ô trống!', 'no', 50, 50); }); E.alive(g);
    $('chk').disabled = true; p.querySelectorAll('.tile').forEach(t => t.disabled = true);
    let wrongN = 0; bl.forEach((b, i) => { const good = fill[i] === blanks[i][0]; b.classList.add(good ? 'ok' : 'no'); if (!good) { wrongN++; b.textContent = blanks[i][0]; } });
    if (!wrongN) { E.ok(2); await E.feedback(p, true, 'Tấm thiệp thật đẹp! 💌', true); }
    else { E.bad(); await E.feedback(p, false, `Sai ${wrongN} ô — đã sửa lại bằng màu đỏ.`, true); }
    prog(++step, total);
    // Tặng thiệp
    p.innerHTML = '';
    const t = E.addNpc('王老师', 80);
    E.setMe({ handAcc: 'hoa' }); await E.walkTo(62);
    await E.talk(p, [{ me: true, ...T('王老师，新年快乐！这是我们送给您的花和贺卡。', 'Wáng lǎoshī, xīnnián kuàilè! Zhè shì wǒmen sòng gěi nín de huā hé hèkǎ.', 'Cô Vương, chúc mừng năm mới! Đây là hoa và thiệp chúng em tặng cô.') },
      { who: '王老师', ...T('谢谢你们！这是我最喜欢的新年礼物。希望你们新年快乐，身体好！', 'Xièxie nǐmen! Zhè shì wǒ zuì xǐhuan de xīnnián lǐwù. Xīwàng nǐmen xīnnián kuàilè, shēntǐ hǎo!', 'Cảm ơn các em! Đây là món quà năm mới cô thích nhất. Chúc các em năm mới vui vẻ, khỏe mạnh!') }]);
    E.anim('jump', t); E.particles(['🎆', '❄️', '🧧', '✨'], 20, 'burst'); Sound.sfx('pop');
    prog(++step, total);
    await E.ask(p, { kind: '📖 Đọc hiểu', q: 'Vì sao các bạn tặng hoa cho cô Vương?', options: [O('新年就要到了。', 1, 'Xīnnián jiù yào dào le.', 'Sắp đến năm mới.'), O('王老师要回国了。', 0, '', 'Cô sắp về nước.'), O('王老师生病了。', 0, '', 'Cô bị ốm.')], time: 30 }); prog(++step, total);
    await E.speakTask(p, { q: 'Đọc to lời chúc của bạn', ...T('王老师，新年快乐！希望您身体好！', 'Wáng lǎoshī, xīnnián kuàilè! Xīwàng nín shēntǐ hǎo!', 'Cô Vương, chúc mừng năm mới! Chúc cô khỏe mạnh!') }); prog(++step, total);
  }

  // ================= ẢI 13: TRÙM — ĐẾM NGƯỢC NĂM MỚI =================
  async function boss(L) {
    const all = Object.keys(VOCAB).map(E.word);
    const need = { easy: 10, normal: 12, hard: 14 }[E.S.diffKey];
    const secs = Math.round(90 * (E.S.diffKey === 'easy' ? 1.2 : E.S.diffKey === 'hard' ? .9 : 1));
    $('game').innerHTML = `<div class="boss-top"><div class="bigclock" id="clock">${secs}</div><div class="note">Cần đúng <b>${need}</b> câu trước khi pháo hoa nổ. Sai mất 1 ❤️.</div><div class="goalbar"><div id="goal"></div></div></div><div class="panel" id="panel"></div>`;
    const p = $('panel'); let right = 0; let ended = false;
    const g = E.G;
    const timeOver = new Promise(res => { const st = E.countdown(secs, () => { ended = true; res('time'); }, l => { const c = $('clock'); if (c) { c.textContent = l; c.classList.toggle('low', l <= 10); } }); });
    const mk = () => {
      const t = Math.random();
      if (t < .3) { const f = BOSS_FILL[Math.floor(Math.random() * BOSS_FILL.length)]; return { kind: '✏️ Điền từ', main: f.zh.replace('___', '<span class="blank">？</span>'), sub: E.D().vi ? f.vi : '', say: f.zh.replace('___', f.a), noSay: true, opts: E.shuffle(f.o).map(o => ({ t: o, ok: o === f.a })) }; }
      const w = all[Math.floor(Math.random() * all.length)];
      const near = ['正', '着']; // cùng nghĩa "đang", không để chung một câu
      const others = E.sample(all.filter(x => x.zh !== w.zh && x.vi !== w.vi && !(near.includes(w.zh) && near.includes(x.zh))), 3);
      if (t < .55) return { kind: '📖 Chọn chữ có nghĩa này', main: esc(w.vi), sub: '', say: w.zh, noSay: true, opts: E.shuffle([w, ...others]).map(o => ({ t: o.zh, ok: o.zh === w.zh })) };
      if (t < .8) return { kind: '👂 Nghe chọn chữ', main: '🔊', listen: true, say: w.zh, opts: E.shuffle([w, ...others]).map(o => ({ t: o.zh, ok: o.zh === w.zh })) };
      return { kind: '🔤 Chọn chữ có pinyin này', main: esc(w.py), sub: '', say: w.zh, opts: E.shuffle([w, ...others]).map(o => ({ t: o.zh, ok: o.zh === w.zh })) };
    };
    while (!ended) {
      const q = mk();
      p.innerHTML = `<div class="q-kind">${q.kind}</div><div class="q-main" style="text-align:center">${q.main} ${q.noSay ? '' : E.speakBtn(q.say)}</div>${q.sub ? `<div class="q-py" style="text-align:center">${esc(q.sub)}</div>` : ''}<div class="opts c2">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="zh">${esc(o.t)}</span></button>`).join('')}</div>`;
      E.bindSay(p);
      if (q.listen) {
        Sound.speak(q.say);
        p.insertAdjacentHTML('beforeend', '<div class="row" style="justify-content:center;margin-top:10px"><button class="white small" id="nohear">🔇 Không nghe được? Hiện nghĩa</button></div>');
        $('nohear').onclick = e => { e.target.parentElement.innerHTML = `<b>${esc(E.word(q.say).vi)}</b>`; };
      }
      const btns = [...p.querySelectorAll('.opt')];
      const r = await Promise.race([tapOne(btns), timeOver]);
      if (E.G !== g) throw new E.Abort();
      if (r === 'time') break;
      const o = q.opts[r.dataset.i];
      btns.forEach((b, i) => { b.disabled = true; if (q.opts[i].ok) b.classList.add('right'); });
      if (o.ok) { right++; E.ok(1.2); r.classList.add('right'); $('goal').style.width = Math.min(100, right / need * 100) + '%'; E.setProgress(right / need); }
      else { r.classList.add('wrong'); E.bad(); Sound.speak(q.say); if (E.G.lives <= 0) { await E.wait(800); E.checkDead(); } }
      await E.wait(o.ok ? 450 : 1100);
    }
    E.timers.forEach(t => clearInterval(t));
    if (right < need) E.failWith(`Hết giờ! Bạn đúng ${right}/${need} câu`);
  }

  return { onet, rpg, pharmacy, whoisdoing, snowball, weather, subway, race, memory, flowers, search, card, boss };
})();
