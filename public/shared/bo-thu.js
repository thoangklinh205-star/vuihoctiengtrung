// Ôn bộ thủ 部首 — phần chơi thêm dùng chung cho mọi trò chơi.
// Mức Dễ: "Bài bộ thủ" (chọn lá bài đúng). Mức Khó: "Ghép chữ thành từ" (chọn bộ thủ + phần còn lại).
// Cách gắn vào một game: <link rel="stylesheet" href="/shared/bo-thu.css"> + <script src="/shared/bo-thu.js">,
// rồi gọi BoThu.open({ set: 'tet' | 'bk', speak: Sound.speak, sfx: Sound.sfx }).
(function () {
  // Bộ thủ: [tên Hán Việt, nghĩa]
  const R = {
    '氵': ['Thủy (3 chấm thủy)', 'nước'], '讠': ['Ngôn', 'lời nói'], '亻': ['Nhân đứng', 'người'], '女': ['Nữ', 'phụ nữ'],
    '日': ['Nhật', 'mặt trời, ngày'], '木': ['Mộc', 'cây, gỗ'], '扌': ['Thủ (tay)', 'tay'], '纟': ['Mịch', 'sợi tơ'],
    '米': ['Mễ', 'gạo'], '鱼': ['Ngư', 'con cá'], '火': ['Hỏa', 'lửa'], '艹': ['Thảo', 'cỏ, cây'], '礻': ['Thị', 'thần, cúng bái'],
    '口': ['Khẩu', 'miệng'], '门': ['Môn', 'cửa'], '灬': ['Hỏa (4 chấm)', 'lửa'], '疒': ['Nạch', 'bệnh tật'],
    '忄': ['Tâm đứng', 'tim, cảm xúc'], '辶': ['Sước', 'đi lại'], '阝': ['Phụ (bên trái)', 'gò đất'], '土': ['Thổ', 'đất'],
    '钅': ['Kim', 'kim loại'], '立': ['Lập', 'đứng'], '广': ['Nghiễm', 'mái nhà rộng'], '攵': ['Phộc', 'đánh nhẹ, làm việc'],
    '⺮': ['Trúc', 'cây tre'], '匚': ['Phương', 'cái hộp'], '目': ['Mục', 'mắt'], '冫': ['Băng', 'băng, lạnh'],
    '⻊': ['Túc', 'chân'], '穴': ['Huyệt', 'hang, lỗ'], '牜': ['Ngưu', 'trâu bò']
  };
  // Chữ: [chữ, pinyin, bộ thủ, phần còn lại, từ, pinyin từ, nghĩa từ]
  const SETS = {
    tet: [
      ['汉', 'hàn', '氵', '又', '汉语', 'Hànyǔ', 'tiếng Trung'], ['语', 'yǔ', '讠', '吾', '汉语', 'Hànyǔ', 'tiếng Trung'],
      ['说', 'shuō', '讠', '兑', '说话', 'shuōhuà', 'nói chuyện'], ['话', 'huà', '讠', '舌', '说话', 'shuōhuà', 'nói chuyện'],
      ['他', 'tā', '亻', '也', '他们', 'tāmen', 'họ (các anh ấy)'], ['们', 'men', '亻', '门', '我们', 'wǒmen', 'chúng tôi'],
      ['她', 'tā', '女', '也', '她们', 'tāmen', 'các chị ấy'], ['好', 'hǎo', '女', '子', '好玩儿', 'hǎowánr', 'vui, thú vị'],
      ['住', 'zhù', '亻', '主', '住', 'zhù', 'ở, sống'], ['时', 'shí', '日', '寸', '时间', 'shíjiān', 'thời gian'],
      ['晚', 'wǎn', '日', '免', '晚', 'wǎn', 'muộn; buổi tối'], ['明', 'míng', '日', '月', '明年', 'míngnián', 'năm sau'],
      ['机', 'jī', '木', '几', '飞机', 'fēijī', 'máy bay'], ['桃', 'táo', '木', '兆', '桃花', 'táohuā', 'hoa đào'],
      ['梅', 'méi', '木', '每', '梅花', 'méihuā', 'hoa mai'], ['接', 'jiē', '扌', '妾', '接', 'jiē', 'đón; nhận'],
      ['挂', 'guà', '扌', '圭', '挂', 'guà', 'treo'], ['打', 'dǎ', '扌', '丁', '打扫', 'dǎsǎo', 'dọn dẹp'],
      ['红', 'hóng', '纟', '工', '红包', 'hóngbāo', 'bao lì xì'], ['粽', 'zòng', '米', '宗', '粽子', 'zòngzi', 'bánh chưng'],
      ['鲤', 'lǐ', '鱼', '里', '鲤鱼', 'lǐyú', 'cá chép'], ['灯', 'dēng', '火', '丁', '灯笼', 'dēnglong', 'đèn lồng'],
      ['烟', 'yān', '火', '因', '烟花', 'yānhuā', 'pháo hoa'], ['花', 'huā', '艹', '化', '桃花', 'táohuā', 'hoa đào'],
      ['苹', 'píng', '艹', '平', '苹果', 'píngguǒ', 'quả táo'], ['福', 'fú', '礻', '畐', '福', 'fú', 'phúc'],
      ['听', 'tīng', '口', '斤', '听见', 'tīngjiàn', 'nghe thấy'], ['哪', 'nǎ', '口', '那', '哪个', 'nǎge', 'cái nào'],
      ['间', 'jiān', '门', '日', '时间', 'shíjiān', 'thời gian'], ['煮', 'zhǔ', '灬', '者', '煮', 'zhǔ', 'luộc, nấu']
    ],
    bk: [
      ['疼', 'téng', '疒', '冬', '头疼', 'tóuténg', 'đau đầu'], ['药', 'yào', '艹', '约', '药店', 'yàodiàn', 'hiệu thuốc'],
      ['店', 'diàn', '广', '占', '药店', 'yàodiàn', 'hiệu thuốc'], ['慢', 'màn', '忄', '曼', '慢', 'màn', 'chậm'],
      ['情', 'qíng', '忄', '青', '事情', 'shìqing', 'việc, chuyện'], ['快', 'kuài', '忄', '夬', '快', 'kuài', 'nhanh'],
      ['进', 'jìn', '辶', '井', '进', 'jìn', 'vào'], ['送', 'sòng', '辶', '关', '送给', 'sòng gěi', 'tặng cho'],
      ['体', 'tǐ', '亻', '本', '身体', 'shēntǐ', 'cơ thể, sức khỏe'], ['休', 'xiū', '亻', '木', '休息', 'xiūxi', 'nghỉ ngơi'],
      ['时', 'shí', '日', '寸', '小时候', 'xiǎoshíhou', 'lúc nhỏ'], ['晴', 'qíng', '日', '青', '晴', 'qíng', '(trời) nắng'],
      ['阴', 'yīn', '阝', '月', '阴', 'yīn', 'âm u'], ['院', 'yuàn', '阝', '完', '医院', 'yīyuàn', 'bệnh viện'],
      ['医', 'yī', '匚', '矢', '医生', 'yīshēng', 'bác sĩ'], ['地', 'dì', '土', '也', '地铁', 'dìtiě', 'tàu điện ngầm'],
      ['铁', 'tiě', '钅', '失', '地铁', 'dìtiě', 'tàu điện ngầm'], ['站', 'zhàn', '立', '占', '站', 'zhàn', 'trạm, ga'],
      ['楼', 'lóu', '木', '娄', '楼', 'lóu', 'tòa nhà'], ['样', 'yàng', '木', '羊', '那样', 'nàyàng', 'như vậy'],
      ['椅', 'yǐ', '木', '奇', '椅子', 'yǐzi', 'cái ghế'], ['杯', 'bēi', '木', '不', '咖啡杯', 'kāfēibēi', 'cốc cà phê'],
      ['机', 'jī', '木', '几', '手机', 'shǒujī', 'điện thoại'], ['教', 'jiāo', '攵', '孝', '教', 'jiāo', 'dạy'],
      ['花', 'huā', '艹', '化', '花', 'huā', 'hoa'], ['洗', 'xǐ', '氵', '先', '洗手间', 'xǐshǒujiān', 'nhà vệ sinh'],
      ['漂', 'piào', '氵', '票', '漂亮', 'piàoliang', 'đẹp'], ['间', 'jiān', '门', '日', '洗手间', 'xǐshǒujiān', 'nhà vệ sinh'],
      ['笔', 'bǐ', '⺮', '毛', '笔', 'bǐ', 'bút; nét chữ'], ['诉', 'sù', '讠', '斥', '告诉', 'gàosu', 'bảo, nói cho biết'],
      ['眼', 'yǎn', '目', '艮', '眼睛', 'yǎnjing', 'mắt'], ['睛', 'jing', '目', '青', '眼睛', 'yǎnjing', 'mắt'],
      ['冷', 'lěng', '冫', '令', '冷', 'lěng', 'lạnh'], ['跑', 'pǎo', '⻊', '包', '跑步', 'pǎobù', 'chạy bộ'],
      ['穿', 'chuān', '穴', '牙', '穿', 'chuān', 'mặc'], ['物', 'wù', '牜', '勿', '礼物', 'lǐwù', 'quà'],
      ['给', 'gěi', '纟', '合', '送给', 'sòng gěi', 'tặng cho'], ['咖', 'kā', '口', '加', '咖啡', 'kāfēi', 'cà phê'],
      ['啡', 'fēi', '口', '非', '咖啡', 'kāfēi', 'cà phê']
    ]
  };
  // Bộ thủ nằm ở đâu trong chữ (để nói "bên trái / bên phải …")
  const POS = { '灬': 'dưới', '攵': 'phải', '艹': 'trên', '⺮': 'trên', '穴': 'trên', '门': 'bao ngoài', '疒': 'bao ngoài', '广': 'bao ngoài', '辶': 'bao ngoài', '匚': 'bao ngoài' };
  const ROUNDS = 10, LIVES = 3;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const obj = r => ({ c: r[0], py: r[1], rad: r[2], part: r[3], w: r[4], wpy: r[5], wvi: r[6] });
  const where = rad => POS[rad] || 'trái';

  let O = null; // trạng thái phiên đang mở
  function speak(t) { try { if (O.speak) O.speak(t); else if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(t); u.lang = 'zh-CN'; u.rate = .8; speechSynthesis.cancel(); speechSynthesis.speak(u); } } catch (e) { } }
  function sfx(k) { try { O.sfx && O.sfx(k); } catch (e) { } }
  const bestKey = m => `bothu:${O.set}:${m}`;
  const best = m => JSON.parse(localStorage.getItem(bestKey(m)) || '{"stars":0,"score":0}');

  function open(opts) {
    close();
    O = Object.assign({ set: 'tet' }, opts || {});
    O.items = (SETS[O.set] || SETS.tet).map(obj);
    O.root = document.createElement('div');
    O.root.className = 'bt-root bt-' + O.set;
    document.body.appendChild(O.root);
    document.body.classList.add('bt-open');
    menu();
  }
  function close() {
    if (!O) return;
    clearTimeout(O.t); O.root.remove(); document.body.classList.remove('bt-open');
    const cb = O.onClose; O = null; if (cb) cb();
  }
  function shell(title, body, foot) {
    O.root.innerHTML = `<div class="bt-box"><div class="bt-top"><div class="bt-ttl">${title}</div><button class="bt-x" data-act="x" aria-label="Đóng">✕</button></div>
      <div class="bt-body">${body}</div>${foot ? `<div class="bt-foot">${foot}</div>` : ''}</div>`;
    O.root.querySelector('[data-act=x]').onclick = () => { sfx('click'); if (O.G && !O.G.done) menu(); else close(); };
  }

  function menu() {
    clearTimeout(O.t); O.G = null;
    const b1 = best('easy'), b2 = best('hard');
    const stars = n => '★'.repeat(n) + '<span class="bt-off">' + '★'.repeat(3 - n) + '</span>';
    shell(`🀄 Học bộ thủ <span class="zh">部首</span>`, `
      <p class="bt-lead">Chữ Hán được ghép từ <b>bộ thủ</b> (gợi nghĩa) và <b>phần còn lại</b> (thường gợi âm). Ôn ${O.items.length} chữ trong trò chơi này.</p>
      <button class="bt-mode easy" data-m="easy"><span class="bt-mi">🃏</span><span class="bt-mt"><b>Dễ · Bài bộ thủ</b><small>Nhìn chữ, chọn lá bài bộ thủ đúng (có tên và nghĩa bộ thủ).</small><span class="bt-st">${stars(b1.stars)} ${b1.score ? '· ' + b1.score + ' điểm' : ''}</span></span></button>
      <button class="bt-mode hard" data-m="hard"><span class="bt-mi">🧩</span><span class="bt-mt"><b>Khó · Ghép chữ thành từ</b><small>Từ bị thiếu một chữ: chọn bộ thủ + phần còn lại để ghép chữ đó.</small><span class="bt-st">${stars(b2.stars)} ${b2.score ? '· ' + b2.score + ' điểm' : ''}</span></span></button>
      <button class="bt-link" data-m="list">📖 Xem bảng bộ thủ trong trò chơi</button>`);
    O.root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { sfx('click'); b.dataset.m === 'list' ? table() : start(b.dataset.m); });
  }

  function table() {
    const by = {};
    O.items.forEach(it => { (by[it.rad] = by[it.rad] || []).some(x => x.c === it.c) || by[it.rad].push(it); });
    const rows = Object.keys(by).sort((a, b) => by[b].length - by[a].length).map(r => `<div class="bt-row"><div class="bt-rg zh">${r}</div>
      <div class="bt-rinfo"><b>${esc(R[r][0])}</b> · ${esc(R[r][1])}<div class="bt-chips">${by[r].map(it => `<button class="bt-chip zh" data-say="${esc(it.c)}">${it.c}<small>${esc(it.py)}</small></button>`).join('')}</div></div></div>`).join('');
    shell(`📖 Bảng bộ thủ <span class="zh">部首表</span>`, `<p class="bt-lead">Chạm vào chữ để nghe đọc.</p>${rows}`, `<button class="bt-btn" data-act="back">◀ Quay lại</button>`);
    O.root.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
    O.root.querySelector('[data-act=back]').onclick = menu;
  }

  function start(mode) {
    // Mỗi ván 10 lượt, không lặp chữ
    const seen = new Set(); const pool = shuf(O.items).filter(it => !seen.has(it.c) && seen.add(it.c));
    O.G = { mode, pool, i: 0, score: 0, lives: LIVES, mistakes: 0, right: 0, combo: 0, done: false, t0: Date.now() };
    round();
  }
  function hud() {
    const G = O.G;
    return `<div class="bt-hud"><span>${G.mode === 'easy' ? '🃏 Dễ' : '🧩 Khó'}</span><span class="bt-prog"><i style="width:${G.i / ROUNDS * 100}%"></i></span>
      <span>${'❤️'.repeat(G.lives)}<span class="bt-off">${'❤️'.repeat(LIVES - G.lives)}</span></span><span>🏅 ${G.score}</span></div>`;
  }
  function round() {
    const G = O.G; G.tries = 0;
    if (G.i >= ROUNDS || G.lives <= 0) return end();
    const it = G.pool[G.i % G.pool.length];
    G.it = it;
    if (G.mode === 'easy') (G.i % 3 === 2 ? easyB : easyA)(it); else hard(it);
  }
  function others(it, n, key, exclude) {
    const vals = [...new Set(O.items.map(x => x[key]))].filter(v => v !== it[key] && !(exclude && exclude(v)));
    return shuf(vals).slice(0, n);
  }
  function radCard(r, named) {
    return `<button class="bt-card rad" data-v="${esc(r)}"><span class="bt-g zh">${r}</span>${named ? `<span class="bt-n">${esc(R[r][0])}</span><span class="bt-s">${esc(R[r][1])}</span>` : ''}</button>`;
  }
  // Dễ A: cho chữ, chọn lá bài bộ thủ
  function easyA(it) {
    const opts = shuf([it.rad, ...others(it, 3, 'rad')]);
    shell(`🃏 Bài bộ thủ`, `${hud()}<p class="bt-q">Chữ này có bộ thủ nào? <span class="zh">这个字的部首是什么？</span></p>
      <div class="bt-target" data-say="${esc(it.c)}"><span class="bt-big zh">${it.c}</span><span class="bt-py">${esc(it.py)}</span><span class="bt-w"><span class="zh">${esc(it.w)}</span> · ${esc(it.wvi)}</span></div>
      <div class="bt-hand">${opts.map(r => radCard(r, true)).join('')}</div><div class="bt-msg" id="bt-msg"></div>`);
    bindTarget();
    O.root.querySelectorAll('.bt-card').forEach(b => b.onclick = () => pickCard(b, b.dataset.v === it.rad));
  }
  // Dễ B: cho bộ thủ, chọn lá bài chữ có bộ thủ đó
  function easyB(it) {
    const wrong = shuf(O.items.filter(x => x.rad !== it.rad && x.c !== it.c)).filter((x, i, a) => a.findIndex(y => y.c === x.c) === i).slice(0, 3);
    const opts = shuf([it, ...wrong]);
    shell(`🃏 Bài bộ thủ`, `${hud()}<p class="bt-q">Chữ nào có bộ thủ này? <span class="zh">哪个字有这个部首？</span></p>
      <div class="bt-target radt"><span class="bt-big zh">${it.rad}</span><span class="bt-py">Bộ ${esc(R[it.rad][0])}</span><span class="bt-w">nghĩa: ${esc(R[it.rad][1])}</span></div>
      <div class="bt-hand">${opts.map(x => `<button class="bt-card chr" data-v="${esc(x.c)}"><span class="bt-g zh">${x.c}</span><span class="bt-n">${esc(x.py)}</span><span class="bt-s">${esc(x.wvi)}</span></button>`).join('')}</div><div class="bt-msg" id="bt-msg"></div>`);
    O.root.querySelectorAll('.bt-card').forEach(b => b.onclick = () => { speak(b.dataset.v); pickCard(b, b.dataset.v === it.c); });
  }
  // Khó: từ thiếu một chữ, chọn bộ thủ + phần còn lại
  function hard(it) {
    const rads = shuf([it.rad, ...others(it, 3, 'rad')]);
    const parts = shuf([it.part, ...others(it, 3, 'part', v => v === it.rad)]);
    const word = [...it.w].map(ch => ch === it.c ? `<span class="bt-slot" id="bt-slot"><i id="bt-s1">?</i><i class="pl">+</i><i id="bt-s2">?</i></span>` : `<span class="zh">${ch}</span>`).join('');
    shell(`🧩 Ghép chữ thành từ`, `${hud()}<p class="bt-q">Ghép chữ còn thiếu để thành từ <b>“${esc(it.wvi)}”</b></p>
      <div class="bt-word" data-say="${esc(it.w)}"><div class="bt-wz">${word}</div><div class="bt-py">${esc(it.wpy)} <button class="bt-snd" aria-label="Nghe">🔊</button></div></div>
      <div class="bt-lab">① Bộ thủ <span class="zh">部首</span></div><div class="bt-hand four">${rads.map(r => radCard(r, false)).join('')}</div>
      <div class="bt-lab">② Phần còn lại</div><div class="bt-hand four parts">${parts.map(p => `<button class="bt-card part" data-v="${esc(p)}"><span class="bt-g zh">${p}</span></button>`).join('')}</div>
      <div class="bt-msg" id="bt-msg"></div>`);
    O.root.querySelector('.bt-snd').onclick = e => { e.stopPropagation(); speak(it.w); };
    const pick = { rad: null, part: null };
    const s1 = O.root.querySelector('#bt-s1'), s2 = O.root.querySelector('#bt-s2');
    const sel = (box, b) => { box.querySelectorAll('.bt-card').forEach(x => x.classList.toggle('on', x === b)); };
    const check = () => {
      if (!pick.rad || !pick.part) return;
      const ok = pick.rad === it.rad && pick.part === it.part;
      if (ok) { answer(null, true); return; }
      const hint = pick.rad !== it.rad && pick.part !== it.part ? 'Cả hai chưa đúng.' : pick.rad !== it.rad ? 'Bộ thủ chưa đúng.' : 'Phần còn lại chưa đúng.';
      if (miss(hint)) return;
      setTimeout(() => { if (!O || !O.G) return; pick.rad = pick.part = null; s1.textContent = s2.textContent = '?'; O.root.querySelectorAll('.bt-card.on').forEach(x => x.classList.remove('on')); }, 700);
    };
    const [hr, hp] = O.root.querySelectorAll('.bt-hand');
    hr.querySelectorAll('.bt-card').forEach(b => b.onclick = () => { if (O.G.locked) return; sfx('flip'); pick.rad = b.dataset.v; s1.textContent = pick.rad; sel(hr, b); check(); });
    hp.querySelectorAll('.bt-card').forEach(b => b.onclick = () => { if (O.G.locked) return; sfx('flip'); pick.part = b.dataset.v; s2.textContent = pick.part; sel(hp, b); check(); });
  }
  // Sai lần đầu: mất 1 tim, được thử lại. Sai lần hai (hoặc hết tim): hiện đáp án. Trả về true nếu đã hiện đáp án.
  function miss(hint) {
    const G = O.G; if (G.locked) return false;
    if (G.tries === 0) penalize();
    G.tries++;
    if (G.tries >= 2 || G.lives <= 0) { answer(null, false); return true; }
    msg(`❌ ${hint} Thử lại nhé!`, 'bad'); return false;
  }
  function pickCard(b, ok) {
    if (O.G.locked) return;
    if (ok) return answer(b, true);
    b.classList.add('wrong'); b.disabled = true; miss('Chưa đúng.');
  }
  function bindTarget() { const t = O.root.querySelector('[data-say]'); if (t) t.onclick = () => speak(t.dataset.say); }
  function msg(html, cls) { const m = O.root.querySelector('#bt-msg'); if (m) { m.className = 'bt-msg ' + (cls || ''); m.innerHTML = html; } }
  function penalize() { const G = O.G; G.lives--; G.mistakes++; G.combo = 0; sfx('bad'); const h = O.root.querySelector('.bt-hud'); if (h) h.outerHTML = hud(); }
  function explain(it) {
    return `<span class="zh bt-f">${it.rad} + ${it.part} = ${it.c}</span><br>Bộ <b>${esc(R[it.rad][0])}</b> (${esc(R[it.rad][1])}) ở ${where(it.rad)} · <span class="zh">${esc(it.w)}</span> ${esc(it.wpy)}: ${esc(it.wvi)}`;
  }
  function answer(btn, ok) {
    const G = O.G; if (G.locked) return;
    const it = G.it;
    if (ok) {
      G.locked = true; G.right++; G.combo++; G.score += 100 + Math.min(G.combo - 1, 5) * 20 - G.tries * 40;
      sfx('ok'); if (btn) btn.classList.add('right');
      const slot = O.root.querySelector('#bt-slot'); if (slot) { slot.classList.add('done'); slot.innerHTML = `<span class="zh">${it.c}</span>`; }
      speak(G.mode === 'hard' ? it.w : it.c);
      msg('✅ ' + explain(it), 'good');
    } else {
      G.locked = true;
      O.root.querySelectorAll('.bt-card').forEach(b => { if (b.classList.contains('part') ? b.dataset.v === it.part : (b.dataset.v === it.rad || b.dataset.v === it.c)) b.classList.add('right'); });
      const slot = O.root.querySelector('#bt-slot'); if (slot) { slot.classList.add('done', 'show'); slot.innerHTML = `<span class="zh">${it.c}</span>`; }
      msg('Đáp án: ' + explain(it), 'bad');
    }
    const h = O.root.querySelector('.bt-hud'); if (h) h.outerHTML = hud();
    const box = O.root.querySelector('.bt-body');
    const nx = document.createElement('button'); nx.className = 'bt-btn go'; nx.textContent = G.i + 1 >= ROUNDS || G.lives <= 0 ? 'Xem kết quả ▶' : 'Tiếp ▶';
    nx.onclick = () => { sfx('click'); G.locked = false; G.i++; round(); };
    box.appendChild(nx); nx.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function end() {
    const G = O.G; G.done = true;
    const win = G.lives > 0;
    const stars = !win ? 0 : G.mistakes === 0 ? 3 : G.mistakes <= 2 ? 2 : 1;
    const b = best(G.mode), nb = { stars: Math.max(b.stars, stars), score: Math.max(b.score, G.score) };
    localStorage.setItem(bestKey(G.mode), JSON.stringify(nb));
    sfx(win ? 'win' : 'lose');
    shell(win ? '🎉 Hoàn thành!' : '💔 Hết lượt', `<div class="bt-end"><div class="bt-stars">${'★'.repeat(stars)}<span class="bt-off">${'★'.repeat(3 - stars)}</span></div>
      <p class="bt-lead">${win ? 'Giỏi quá! <span class="zh">太棒了！</span>' : 'Cố lên! <span class="zh">加油！</span>'}</p>
      <p>🏅 <b>${G.score}</b> điểm · ghép đúng ${G.right}/${ROUNDS} chữ${nb.score > b.score ? ' · <b>kỷ lục mới!</b>' : ''}</p></div>`,
      `<button class="bt-btn white" data-act="menu">◀ Chọn mức</button><button class="bt-btn" data-act="again">↻ Chơi lại</button>`);
    O.root.querySelector('[data-act=menu]').onclick = () => { sfx('click'); menu(); };
    O.root.querySelector('[data-act=again]').onclick = () => { sfx('click'); start(G.mode); };
  }

  window.BoThu = { open, close, SETS, R };
})();
