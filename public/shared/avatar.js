// Bộ vẽ nhân vật chibi phong cách Việt (SVG). Dùng chung cho cổng và các trò chơi.
(function (global) {
  const SKINS = ['#fde6cf', '#f8d3ae', '#ecbb8f', '#d49c6c', '#aa7045'];
  const HAIR_COLORS = ['#1d1714', '#3b2418', '#6a3d25', '#8f5a2b', '#5b1b25', '#b8b8c0'];
  const OUTFIT_COLORS = ['#d7263d', '#f2b705', '#1e6fd9', '#f06292', '#2e9d5b', '#7e57c2', '#ffffff', '#1f2a44'];

  const OPTIONS = {
    gender: [['f', 'Nữ', '女'], ['m', 'Nam', '男']],
    face: [['round', 'Mặt tròn', '圆脸'], ['oval', 'Trái xoan', '瓜子脸'], ['square', 'Mặt vuông', '方脸'], ['heart', 'Trái tim', '心形脸']],
    hair: [['long', 'Tóc dài thề', '长发'], ['ponytail', 'Đuôi ngựa', '马尾'], ['bun', 'Búi tó', '发髻'], ['bob', 'Tóc ngắn bob', '短发'],
      ['braids', 'Hai bím', '辫子'], ['short', 'Tóc ngắn', '短发'], ['side', 'Rẽ ngôi', '分头'], ['spiky', 'Tóc dựng', '刺猬头'],
      ['buzz', 'Đầu đinh', '寸头'], ['topknot', 'Búi củ hành', '发髻'], ['curly', 'Tóc xoăn', '卷发'], ['twinbuns', 'Hai búi tròn', '双丸子头'],
      ['wavy', 'Dài gợn sóng', '波浪长发'], ['afro', 'Xù bông', '爆炸头']],
    eyes: [['round', 'Mắt tròn', '圆眼睛'], ['big', 'Mắt to long lanh', '大眼睛'], ['almond', 'Mắt một mí', '单眼皮'], ['smile', 'Mắt cười', '笑眼'], ['wink', 'Nháy mắt', '眨眼'], ['star', 'Mắt ngôi sao', '星星眼'], ['heart', 'Mắt trái tim', '爱心眼'], ['sleepy', 'Lim dim', '困困眼']],
    nose: [['dot', 'Mũi nhỏ', '小鼻子'], ['line', 'Mũi thon', '高鼻子'], ['button', 'Mũi tròn', '圆鼻子']],
    mouth: [['smile', 'Cười mỉm', '微笑'], ['grin', 'Cười tươi', '大笑'], ['small', 'Chúm chím', '小嘴'], ['cat', 'Miệng mèo', '猫咪嘴'], ['open', 'Ngạc nhiên', '惊讶'], ['tongue', 'Lè lưỡi', '吐舌头'], ['teeth', 'Răng thỏ', '兔牙']],
    outfit: [['aodai', 'Áo dài', '奥黛'], ['tuthan', 'Áo tứ thân', '四身衣'], ['baba', 'Áo bà ba', '巴巴衫'], ['gam', 'Áo gấm Tết', '锦缎衣'], ['modern', 'Áo len & quần jean', '毛衣'], ['yem', 'Yếm đào', '肚兜'], ['hoodie', 'Áo nỉ chữ Phúc', '福字卫衣'], ['lan', 'Đồ múa lân', '舞狮服'], ['parka', 'Áo phao mùa đông', '羽绒服'], ['coat', 'Áo khoác dạ', '大衣'], ['doctor', 'Áo blouse bác sĩ', '白大褂']],
    headAcc: [['none', 'Không', '无'], ['nonla', 'Nón lá', '斗笠'], ['khandong', 'Khăn đóng', '头巾'], ['khanvan', 'Khăn vấn (mấn)', '包头巾'], ['hoamai', 'Hoa mai cài tóc', '梅花'], ['bow', 'Nơ đỏ', '蝴蝶结'], ['goat', 'Sừng dê (Tết Mùi)', '羊角'], ['lanhead', 'Mũ đầu lân', '狮子头'], ['flowercrown', 'Vòng hoa', '花环'], ['headband', 'Băng đô chữ Phúc', '福字发带'], ['beanie', 'Mũ len', '毛线帽'], ['earmuffs', 'Chụp tai giữ ấm', '耳罩']],
    faceAcc: [['none', 'Không', '无'], ['glasses', 'Kính tròn', '眼镜'], ['blush', 'Má hồng', '腮红'], ['sunglasses', 'Kính râm', '墨镜'], ['freckles', 'Tàn nhang', '雀斑'], ['mustache', 'Ria mép', '胡子']],
    handAcc: [['none', 'Không', '无'], ['lixi', 'Bao lì xì', '红包'], ['quat', 'Quạt giấy', '扇子'], ['dao', 'Cành đào', '桃花'], ['longden', 'Đèn lồng', '灯笼'], ['banhchung', 'Bánh chưng', '粽子'], ['hoa', 'Bó hoa cúc', '菊花'], ['naicha', 'Cốc trà sữa', '奶茶'], ['book', 'Quyển sách', '书'], ['phone', 'Điện thoại', '手机'], ['umbrella', 'Ô che mưa', '雨伞']],
    pet: [['none', 'Không', '无'], ['cat', 'Mèo', '猫'], ['dog', 'Chó', '狗'], ['goat', 'Dê con', '羊'], ['rabbit', 'Thỏ', '兔子'], ['chick', 'Gà con', '小鸡'], ['panda', 'Gấu trúc', '熊猫']]
  };
  const PETS = { cat: '🐱', dog: '🐶', goat: '🐐', rabbit: '🐰', chick: '🐥', panda: '🐼' };
  const DEFAULTS = {
    f: { gender: 'f', skin: 1, face: 'oval', hair: 'long', hairColor: 0, eyes: 'big', nose: 'dot', mouth: 'smile', outfit: 'aodai', outfitColor: 0, headAcc: 'hoamai', faceAcc: 'blush', handAcc: 'lixi' },
    m: { gender: 'm', skin: 1, face: 'round', hair: 'short', hairColor: 0, eyes: 'round', nose: 'dot', mouth: 'grin', outfit: 'gam', outfitColor: 2, headAcc: 'none', faceAcc: 'none', handAcc: 'lixi' }
  };

  function shade(hex, amt) {
    let c = hex.replace('#', ''); if (c.length === 3) c = c.split('').map(x => x + x).join('');
    const n = parseInt(c, 16);
    let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
    r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  const FACES = {
    round: 'M50,90 C50,40 150,40 150,90 C150,128 128,142 100,142 C72,142 50,128 50,90 Z',
    oval: 'M54,88 C54,38 146,38 146,88 C146,118 126,146 100,146 C74,146 54,118 54,88 Z',
    square: 'M52,86 C52,40 148,40 148,86 L146,118 C144,134 124,142 100,142 C76,142 56,134 54,118 Z',
    heart: 'M50,84 C50,38 150,38 150,84 C150,108 122,140 100,148 C78,140 50,108 50,84 Z'
  };

  function hairBack(style, c) {
    const d = shade(c, -18);
    switch (style) {
      case 'long': return `<path d="M44,92 C38,26 162,26 156,92 L164,204 Q100,220 36,204 Z" fill="${c}"/><path d="M60,120 L56,200 M140,120 L146,200" stroke="${d}" stroke-width="2" fill="none" opacity=".5"/>`;
      case 'ponytail': return `<path d="M136,48 C186,58 186,140 162,178 C170,128 160,86 136,72 Z" fill="${c}"/><circle cx="142" cy="56" r="7" fill="#d7263d"/>`;
      case 'bun': return `<circle cx="100" cy="30" r="21" fill="${c}"/><path d="M84,24 Q100,14 116,24" stroke="${d}" stroke-width="2" fill="none"/><path d="M118,18 L138,6" stroke="#c99a2e" stroke-width="3"/><circle cx="139" cy="5" r="3" fill="#d7263d"/>`;
      case 'bob': return `<path d="M42,92 C38,28 162,28 158,92 L160,140 Q152,150 140,144 L60,144 Q48,150 40,140 Z" fill="${c}"/>`;
      case 'braids': {
        let s = `<path d="M46,92 C40,30 160,30 154,92 L156,110 L44,110 Z" fill="${c}"/>`;
        for (const x of [50, 150]) for (let i = 0; i < 6; i++) s += `<ellipse cx="${x}" cy="${112 + i * 14}" rx="${9 - i * 0.6}" ry="9" fill="${i % 2 ? d : c}"/>`;
        s += `<circle cx="50" cy="196" r="5" fill="#d7263d"/><circle cx="150" cy="196" r="5" fill="#d7263d"/>`;
        return s;
      }
      case 'topknot': return `<circle cx="100" cy="30" r="15" fill="${c}"/><rect x="92" y="38" width="16" height="6" fill="#d7263d" rx="2"/>`;
      case 'curly': { let t = ''; const pts = [[52, 70], [60, 48], [78, 34], [100, 30], [122, 34], [140, 48], [148, 70], [154, 92], [150, 114], [46, 92], [50, 114]]; pts.forEach(([x, y]) => t += `<circle cx="${x}" cy="${y}" r="16" fill="${c}"/>`); return t; }
      case 'twinbuns': return `<circle cx="58" cy="40" r="19" fill="${c}"/><circle cx="142" cy="40" r="19" fill="${c}"/><path d="M46,34 Q58,24 70,34 M130,34 Q142,24 154,34" stroke="${d}" stroke-width="2" fill="none"/><circle cx="72" cy="50" r="4" fill="#d7263d"/><circle cx="128" cy="50" r="4" fill="#d7263d"/>`;
      case 'wavy': return `<path d="M44,92 C38,26 162,26 156,92 Q166,120 156,140 Q170,165 158,190 Q166,210 150,214 L50,214 Q34,210 42,190 Q30,165 44,140 Q34,120 44,92 Z" fill="${c}"/>`;
      case 'afro': return `<circle cx="100" cy="72" r="66" fill="${c}"/>${[[40, 50], [60, 20], [100, 8], [140, 20], [160, 50], [168, 90], [32, 90], [44, 124], [156, 124]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="${c}"/>`).join('')}`;
      default: return '';
    }
  }
  function hairFront(style, c) {
    const d = shade(c, 25);
    const hl = `stroke="${d}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".55"`;
    switch (style) {
      case 'long': return `<path d="M48,102 C40,32 160,32 152,102 C150,76 140,62 128,58 C116,74 98,74 86,62 C74,72 60,78 48,102 Z" fill="${c}"/><path d="M70,48 Q90,40 110,42" ${hl}/>`;
      case 'ponytail': return `<path d="M48,98 C40,34 160,30 152,96 C142,70 120,58 96,56 C80,64 62,76 48,98 Z" fill="${c}"/><path d="M76,46 Q96,38 118,44" ${hl}/>`;
      case 'bun': case 'braids': return `<path d="M48,98 C42,36 158,36 152,98 C146,70 128,54 100,54 C72,54 54,70 48,98 Z" fill="${c}"/><path d="M100,40 L100,54" stroke="${shade(c, -20)}" stroke-width="2"/><path d="M68,50 Q80,44 92,44" ${hl}/>`;
      case 'bob': return `<path d="M48,100 C42,32 158,32 152,100 L150,80 Q100,70 50,80 Z" fill="${c}"/><path d="M70,48 Q92,40 116,44" ${hl}/>`;
      case 'short': return `<path d="M48,96 C42,38 74,22 100,22 C128,22 158,38 152,96 C150,80 146,68 138,62 C120,70 96,66 80,58 C70,66 56,74 48,96 Z" fill="${c}"/><path d="M76,36 Q96,28 118,34" ${hl}/>`;
      case 'side': return `<path d="M48,98 C42,36 76,18 104,20 C134,22 158,42 152,98 C148,74 140,62 130,56 C110,66 84,70 62,66 C56,74 50,84 48,98 Z" fill="${c}"/><path d="M84,34 Q104,26 126,34" ${hl}/>`;
      case 'spiky': return `<path d="M48,96 C44,60 52,44 60,40 L56,22 L74,32 L80,12 L94,28 L104,8 L112,28 L128,14 L128,34 L146,28 L140,46 C150,56 154,74 152,96 C146,74 136,64 124,62 C108,70 86,68 72,62 C60,70 52,80 48,96 Z" fill="${c}"/>`;
      case 'buzz': return `<path d="M50,86 C48,38 152,38 150,86 C146,62 128,50 100,50 C72,50 54,62 50,86 Z" fill="${c}"/>`;
      case 'topknot': return `<path d="M49,92 C44,36 156,36 151,92 C146,66 128,52 100,52 C72,52 54,66 49,92 Z" fill="${c}"/><path d="M100,40 L100,52" stroke="${shade(c, -20)}" stroke-width="2"/>`;
      case 'curly': case 'afro': return `<path d="M50,90 C46,44 154,44 150,90 C146,70 130,58 100,58 C70,58 54,70 50,90 Z" fill="${c}"/>${[62, 78, 94, 110, 126, 140].map((x, i) => `<circle cx="${x}" cy="${60 + (i % 2) * 4}" r="10" fill="${c}"/>`).join('')}`;
      case 'twinbuns': return `<path d="M48,96 C42,36 158,36 152,96 L150,78 Q100,66 50,78 Z" fill="${c}"/><path d="M72,48 Q92,40 114,44" ${hl}/>`;
      case 'wavy': return `<path d="M48,100 C40,32 160,32 152,100 C146,74 124,60 100,62 C90,76 70,82 48,100 Z" fill="${c}"/><path d="M74,46 Q96,38 120,44" ${hl}/>`;
      default: return '';
    }
  }

  function eye(style, x, y, female, side) {
    const lash = female ? `<path d="M${x + side * 7},${y - 6} l${side * 4},-3 M${x + side * 8},${y - 2} l${side * 4},-1" stroke="#2b1a12" stroke-width="2" stroke-linecap="round"/>` : '';
    switch (style) {
      case 'big': return `<ellipse cx="${x}" cy="${y}" rx="9" ry="10.5" fill="#fff"/><circle cx="${x}" cy="${y + 1}" r="7.2" fill="#4a2c1a"/><circle cx="${x}" cy="${y + 1}" r="3.8" fill="#120a06"/><circle cx="${x + 2.6}" cy="${y - 2.4}" r="2.4" fill="#fff"/><circle cx="${x - 2.6}" cy="${y + 4}" r="1.2" fill="#fff"/><path d="M${x - 9},${y - 5} Q${x},${y - 13} ${x + 9},${y - 5}" stroke="#2b1a12" stroke-width="2.4" fill="none"/>${lash}`;
      case 'almond': return `<path d="M${x - 10},${y} Q${x},${y - 7} ${x + 10},${y} Q${x},${y + 5} ${x - 10},${y} Z" fill="#fff"/><circle cx="${x}" cy="${y - 0.5}" r="3.8" fill="#1d120c"/><circle cx="${x + 1.3}" cy="${y - 1.8}" r="1.1" fill="#fff"/><path d="M${x - 10},${y} Q${x},${y - 8} ${x + 10},${y}" stroke="#1d120c" stroke-width="2.6" fill="none"/>${lash}`;
      case 'smile': return `<path d="M${x - 8},${y + 2} Q${x},${y - 7} ${x + 8},${y + 2}" stroke="#2b1a12" stroke-width="3" fill="none" stroke-linecap="round"/>${lash}`;
      case 'star': return `<ellipse cx="${x}" cy="${y}" rx="9" ry="10" fill="#fff"/><path d="M${x},${y - 7} l2.2,4.6 5,.6 -3.7,3.4 1,5 -4.5,-2.5 -4.5,2.5 1,-5 -3.7,-3.4 5,-.6 z" fill="#ffb800" stroke="#8a5a00" stroke-width="1"/>${lash}`;
      case 'heart': return `<path d="M${x},${y + 7} C${x - 12},${y - 1} ${x - 8},${y - 10} ${x},${y - 4} C${x + 8},${y - 10} ${x + 12},${y - 1} ${x},${y + 7} Z" fill="#e8344e"/><circle cx="${x - 3}" cy="${y - 3}" r="1.6" fill="#fff"/>`;
      case 'sleepy': return `<path d="M${x - 9},${y} Q${x},${y + 6} ${x + 9},${y}" stroke="#2b1a12" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${x - 8},${y - 3} L${x + 8},${y - 3}" stroke="#2b1a12" stroke-width="1.5" opacity=".5"/>`;
      case 'dh': return `<g class="nl"><path d="M${x - 9},${y + 1} Q${x},${y - 6} ${x + 9},${y + 1}" stroke="#1b1410" stroke-width="2.6" fill="none" style="stroke:#1b1410!important"/><circle cx="${x}" cy="${y + 1}" r="3.4" fill="#1b1410"/></g>`;
      default: return `<ellipse cx="${x}" cy="${y}" rx="7" ry="8" fill="#fff"/><circle cx="${x}" cy="${y + 1}" r="5" fill="#2b1a12"/><circle cx="${x + 2}" cy="${y - 2}" r="1.8" fill="#fff"/>${lash}`;
    }
  }

  function outfit(o, c, sk) {
    const d = shade(c, -35), l = shade(c, 30);
    const gold = '#f5c542';
    const sleeves = (col) => `<path d="M72,152 Q54,170 56,198 L68,199 Q68,176 80,164 Z" fill="${col}"/><path d="M128,152 Q146,170 144,198 L132,199 Q132,176 120,164 Z" fill="${col}"/>`;
    const shoes = `<ellipse cx="88" cy="250" rx="11" ry="5" fill="#3a2418"/><ellipse cx="112" cy="250" rx="11" ry="5" fill="#3a2418"/>`;
    const legs = (col) => `<rect x="79" y="212" width="19" height="38" rx="6" fill="${col}"/><rect x="102" y="212" width="19" height="38" rx="6" fill="${col}"/>`;
    const flowers = (n, col) => { let s = ''; const pts = [[90, 172], [112, 186], [94, 205], [116, 222], [86, 228], [108, 162]]; for (let i = 0; i < n; i++) { const [x, y] = pts[i]; s += `<g fill="${col}" opacity=".85"><circle cx="${x}" cy="${y - 3}" r="2.6"/><circle cx="${x + 3}" cy="${y}" r="2.6"/><circle cx="${x}" cy="${y + 3}" r="2.6"/><circle cx="${x - 3}" cy="${y}" r="2.6"/><circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/></g>`; } return s; };
    switch (o) {
      case 'aodai': return legs('#ffffff') + shoes + `<path d="M70,150 Q100,140 130,150 L136,204 L132,242 L104,242 L100,214 L96,242 L68,242 L64,204 Z" fill="${c}" stroke="${d}" stroke-width="1.5"/><path d="M100,214 L100,242" stroke="${d}" stroke-width="1.2"/>` + sleeves(c) + `<rect x="91" y="140" width="18" height="11" rx="3" fill="${c}" stroke="${d}"/><path d="M100,151 Q112,156 122,152" stroke="${gold}" stroke-width="2" fill="none"/>` + flowers(5, c === '#f2b705' ? '#d7263d' : gold);
      case 'tuthan': return legs('#2a1a14') + shoes + `<path d="M66,206 L134,206 L138,246 L62,246 Z" fill="#2a1a14"/><path d="M70,150 Q100,142 130,150 L134,208 L66,208 Z" fill="#7b4a2a"/><path d="M88,150 L100,170 L112,150 L114,206 L86,206 Z" fill="${c}"/><rect x="64" y="196" width="72" height="9" rx="3" fill="${l}"/><path d="M120,204 L124,236 L130,234 L126,204 Z" fill="${l}"/>` + sleeves('#7b4a2a');
      case 'baba': return legs('#2b2b33') + shoes + `<path d="M70,150 Q100,142 130,150 L134,214 L66,214 Z" fill="${c}" stroke="${d}" stroke-width="1.5"/><path d="M100,150 L100,214" stroke="${d}" stroke-width="1.5"/><circle cx="104" cy="166" r="2" fill="${d}"/><circle cx="104" cy="182" r="2" fill="${d}"/><circle cx="104" cy="198" r="2" fill="${d}"/><path d="M74,196 h14 v12 h-14 z M112,196 h14 v12 h-14 z" fill="none" stroke="${d}"/>` + sleeves(c);
      case 'gam': return legs('#efe3c6') + shoes + `<path d="M70,150 Q100,140 130,150 L136,204 L132,232 L68,232 L64,204 Z" fill="${c}" stroke="${d}" stroke-width="1.5"/>` + sleeves(c) + `<rect x="91" y="140" width="18" height="11" rx="3" fill="${c}" stroke="${gold}" stroke-width="1.5"/><path d="M100,151 Q112,156 122,152" stroke="${gold}" stroke-width="2" fill="none"/>` +
        `<g stroke="${gold}" stroke-width="1.6" fill="none" opacity=".9"><circle cx="86" cy="176" r="6"/><circle cx="114" cy="176" r="6"/><circle cx="86" cy="206" r="6"/><circle cx="114" cy="206" r="6"/><path d="M100,186 l5,5 l-5,5 l-5,-5 z"/><path d="M100,214 l5,5 l-5,5 l-5,-5 z"/></g>`;
      case 'yem': return legs('#3a2418') + shoes + `<path d="M66,206 L134,206 L140,246 L60,246 Z" fill="#3a2418"/><path d="M72,150 Q100,144 128,150 L130,208 L70,208 Z" fill="${sk}"/><path d="M84,158 L116,158 L120,206 L80,206 Z" fill="${c}"/><path d="M84,158 L76,146 M116,158 L124,146" stroke="${c}" stroke-width="3"/><rect x="66" y="198" width="68" height="9" rx="3" fill="#2e7d32"/>` + sleeves(sk);
      case 'hoodie': return legs('#2b2b33') + shoes + `<path d="M58,150 Q100,132 142,150 L136,216 L64,216 Z" fill="${c}"/><path d="M64,150 Q100,170 136,150" fill="${d}"/><rect x="80" y="176" width="40" height="30" rx="6" fill="${l}"/><text x="100" y="200" text-anchor="middle" font-size="22" font-weight="bold" fill="${c === '#ffffff' ? '#d7263d' : '#fff'}">福</text>` + sleeves(c);
      case 'lan': return legs('#d7263d') + shoes + `<path d="M64,150 Q100,138 136,150 L140,214 L60,214 Z" fill="#f5b700"/>${[66, 78, 90, 102, 114, 126].map(x => `<path d="M${x},214 l6,12 l6,-12 z" fill="#d7263d"/>`).join('')}<path d="M64,150 Q100,166 136,150" stroke="#d7263d" stroke-width="6" fill="none"/>${[[84, 180], [116, 180], [100, 198]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#d7263d"/><circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('')}` + sleeves('#f5b700') + `<path d="M54,190 q4,8 10,0 M134,190 q4,8 10,0" stroke="#fff" stroke-width="3" fill="none"/>`;
      case 'parka': return legs('#2b2b33') + shoes + `<path d="M62,150 Q100,136 138,150 L142,230 Q100,238 58,230 Z" fill="${c}" stroke="${d}" stroke-width="1.5"/><path d="M61,174 Q100,182 139,174 M60,198 Q100,206 140,198 M59,220 Q100,228 141,220" stroke="${d}" stroke-width="2" fill="none"/><path d="M100,152 V234" stroke="${d}" stroke-width="2.4"/>` +
        `<path d="M70,152 Q46,172 50,202 L70,202 Q70,180 82,166 Z M130,152 Q154,172 150,202 L130,202 Q130,180 118,166 Z" fill="${c}" stroke="${d}" stroke-width="1.5"/><path d="M76,144 Q100,160 124,144 L126,156 Q100,172 74,156 Z" fill="#d7263d"/><path d="M110,158 L118,190 L106,190 L102,160 Z" fill="#d7263d"/><path d="M106,186 v6 M110,186 v6 M114,186 v6" stroke="#f5c542" stroke-width="1.5"/>`;
      case 'coat': return legs('#2b2b33') + shoes + `<path d="M68,150 Q100,140 132,150 L138,242 L62,242 Z" fill="${c}" stroke="${d}" stroke-width="1.5"/><path d="M100,150 L86,168 L100,242 M100,150 L114,168" stroke="${d}" stroke-width="2" fill="none"/><circle cx="106" cy="186" r="2.6" fill="${d}"/><circle cx="106" cy="206" r="2.6" fill="${d}"/><circle cx="92" cy="186" r="2.6" fill="${d}"/><circle cx="92" cy="206" r="2.6" fill="${d}"/><path d="M70,222 h14 M116,222 h14" stroke="${d}" stroke-width="2"/>` + sleeves(c);
      case 'doctor': return legs('#4a8fd1') + shoes + `<path d="M84,148 L100,166 L116,148 L118,214 L82,214 Z" fill="#4a8fd1"/><path d="M68,150 Q80,144 86,148 L100,180 L100,244 L66,244 L62,206 Z M132,150 Q120,144 114,148 L100,180 L100,244 L134,244 L138,206 Z" fill="#ffffff" stroke="#c9d3dc" stroke-width="1.5"/><rect x="110" y="196" width="16" height="12" rx="2" fill="none" stroke="#c9d3dc" stroke-width="1.5"/><path d="M84,150 Q78,184 92,196 M116,150 Q122,184 108,196" stroke="#333" stroke-width="2" fill="none"/><circle cx="100" cy="198" r="6" fill="#999" stroke="#333" stroke-width="1.5"/>` + sleeves('#ffffff');
      case 'modern': return legs('#3a5f9e') + shoes + `<path d="M70,150 Q100,142 130,150 L134,214 L66,214 Z" fill="${c}"/><rect x="66" y="176" width="68" height="8" fill="${l}"/><rect x="66" y="206" width="68" height="8" rx="3" fill="${d}"/><path d="M90,148 Q100,160 110,148" fill="${d}"/>` + sleeves(c) + `<path d="M56,190 h12 M132,190 h12" stroke="${l}" stroke-width="5"/>`;
    }
    return '';
  }

  function headAcc(a, c) {
    switch (a) {
      case 'nonla': return `<path d="M24,66 L100,6 L176,66 Q100,80 24,66 Z" fill="#ead08c" stroke="#b9963d" stroke-width="2"/><path d="M100,6 L62,70 M100,6 L138,70 M100,6 L100,74 M100,6 L44,68 M100,6 L156,68" stroke="#c7a64d" stroke-width="1.2" opacity=".8"/><path d="M58,70 Q56,130 92,144 M142,70 Q144,130 108,144" stroke="#d7263d" stroke-width="1.6" fill="none"/>`;
      case 'khandong': return `<path d="M46,74 C44,30 156,30 154,74 C150,62 130,56 100,56 C70,56 50,62 46,74 Z" fill="${c}" stroke="${shade(c, -40)}" stroke-width="1.5"/><path d="M50,66 Q100,48 150,66 M54,58 Q100,40 146,58 M62,48 Q100,32 138,48" stroke="${shade(c, -40)}" stroke-width="1.6" fill="none"/>`;
      case 'khanvan': return `<path d="M44,74 Q100,40 156,74 Q158,58 150,50 Q100,24 50,50 Q42,58 44,74 Z" fill="#3a1f16"/><path d="M48,64 Q100,38 152,64" stroke="#6b3b28" stroke-width="3" fill="none"/><path d="M52,56 Q100,32 148,56" stroke="#6b3b28" stroke-width="3" fill="none"/>`;
      case 'hoamai': return `<g transform="translate(136,52)"><g fill="#ffd21f" stroke="#e8a500" stroke-width="1">${[0, 72, 144, 216, 288].map(r => `<ellipse cx="0" cy="-8" rx="6" ry="8" transform="rotate(${r})"/>`).join('')}</g><circle r="4" fill="#e56b00"/><circle cx="-18" cy="8" r="4" fill="#ffd21f"/></g>`;
      case 'goat': return `<path d="M70,50 C56,30 40,36 46,52 C50,44 58,44 64,56 Z" fill="#e9d8b4" stroke="#8a6d3b" stroke-width="2"/><path d="M130,50 C144,30 160,36 154,52 C150,44 142,44 136,56 Z" fill="#e9d8b4" stroke="#8a6d3b" stroke-width="2"/><ellipse cx="40" cy="82" rx="14" ry="7" fill="#f3e6cf" stroke="#8a6d3b" stroke-width="1.5" transform="rotate(-20 40 82)"/><ellipse cx="160" cy="82" rx="14" ry="7" fill="#f3e6cf" stroke="#8a6d3b" stroke-width="1.5" transform="rotate(20 160 82)"/>`;
      case 'lanhead': return `<path d="M44,70 C40,16 160,16 156,70 Q100,58 44,70 Z" fill="#d7263d" stroke="#8f0b20" stroke-width="2"/><path d="M60,40 Q100,20 140,40" stroke="#f5b700" stroke-width="5" fill="none"/><circle cx="80" cy="44" r="9" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="120" cy="44" r="9" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="81" cy="45" r="4" fill="#222"/><circle cx="121" cy="45" r="4" fill="#222"/><path d="M100,24 L104,8 L96,8 Z" fill="#f5b700"/>${[50, 62, 138, 150].map(x => `<circle cx="${x}" cy="64" r="6" fill="#fff"/>`).join('')}`;
      case 'flowercrown': return [52, 68, 86, 100, 114, 132, 148].map((x, i) => `<g transform="translate(${x},${i % 2 ? 46 : 52})" fill="${['#f48fb1', '#ffd21f', '#ff7043'][i % 3]}">${[0, 72, 144, 216, 288].map(r => `<circle cx="0" cy="-4" r="4" transform="rotate(${r})"/>`).join('')}<circle r="2.5" fill="#fff"/></g>`).join('') + '<path d="M48,56 Q100,36 152,56" stroke="#2e7d32" stroke-width="2.5" fill="none"/>';
      case 'headband': return `<path d="M48,66 Q100,40 152,66" stroke="#d7263d" stroke-width="10" fill="none"/><circle cx="100" cy="50" r="11" fill="#f5c542" stroke="#8f0b20" stroke-width="1.5"/><text x="100" y="55" text-anchor="middle" font-size="13" font-weight="bold" fill="#8f0b20">福</text>`;
      case 'beanie': return `<path d="M46,70 C42,14 158,14 154,70 Z" fill="${c}" stroke="${shade(c, -40)}" stroke-width="1.5"/><path d="M70,30 V62 M85,24 V62 M100,22 V62 M115,24 V62 M130,30 V62" stroke="${shade(c, -25)}" stroke-width="2"/><rect x="42" y="58" width="116" height="16" rx="8" fill="${shade(c, -30)}"/><circle cx="100" cy="16" r="11" fill="#fff" stroke="#ddd"/>`;
      case 'earmuffs': return `<path d="M50,92 C44,30 156,30 150,92" stroke="${c}" stroke-width="6" fill="none"/><circle cx="48" cy="96" r="14" fill="#fff" stroke="#e6e0d6" stroke-width="2"/><circle cx="152" cy="96" r="14" fill="#fff" stroke="#e6e0d6" stroke-width="2"/><circle cx="48" cy="96" r="8" fill="${c}"/><circle cx="152" cy="96" r="8" fill="${c}"/>`;
      case 'bow': return `<g transform="translate(130,46) rotate(20)"><path d="M0,0 L-16,-10 L-16,10 Z M0,0 L16,-10 L16,10 Z" fill="#d7263d" stroke="#8f0b20" stroke-width="1.5"/><circle r="4" fill="#8f0b20"/></g>`;
    }
    return '';
  }
  function handAcc(a) {
    const x = 138, y = 202;
    switch (a) {
      case 'lixi': return `<g transform="translate(${x + 2},${y - 18}) rotate(10)"><rect x="-10" y="0" width="22" height="30" rx="3" fill="#d7263d" stroke="#8f0b20"/><path d="M-10,0 L1,10 L12,0" fill="#b7102b"/><circle cx="1" cy="18" r="5" fill="#f5c542"/><text x="1" y="21" font-size="7" text-anchor="middle" fill="#8f0b20" font-weight="bold">福</text></g>`;
      case 'quat': return `<g transform="translate(${x},${y})"><path d="M0,0 L-18,-34 A38,38 0 0 1 18,-34 Z" fill="#fff3c4" stroke="#d7263d" stroke-width="2"/><path d="M0,0 L-9,-36 M0,0 L0,-38 M0,0 L9,-36" stroke="#d7263d" stroke-width="1"/><circle cx="-4" cy="-26" r="3" fill="#f48fb1"/><circle cx="6" cy="-24" r="2.5" fill="#f48fb1"/></g>`;
      case 'dao': return `<g transform="translate(${x},${y})"><path d="M0,4 L8,-40 M4,-20 L18,-30 M6,-30 L-6,-44" stroke="#5a3520" stroke-width="3" stroke-linecap="round"/>${[[8, -40], [18, -30], [-6, -44], [2, -14], [14, -22]].map(([a, b]) => `<g transform="translate(${a},${b})" fill="#f48fb1">${[0, 72, 144, 216, 288].map(r => `<circle cx="0" cy="-3.5" r="3" transform="rotate(${r})"/>`).join('')}<circle r="1.8" fill="#c2185b"/></g>`).join('')}</g>`;
      case 'banhchung': return `<g transform="translate(${x + 4},${y - 8})"><rect x="-15" y="-15" width="30" height="30" rx="3" fill="#3f8f3a" stroke="#235c20" stroke-width="2"/><path d="M-15,-5 H15 M-15,5 H15 M-5,-15 V15 M5,-15 V15" stroke="#e9d8a6" stroke-width="2"/></g>`;
      case 'hoa': return `<g transform="translate(${x + 2},${y})"><path d="M-4,4 L0,-28 M4,4 L8,-24 M0,4 L-8,-24" stroke="#2e7d32" stroke-width="2.5"/>${[[0, -30], [9, -26], [-9, -26], [3, -20], [-4, -36]].map(([a, b]) => `<g transform="translate(${a},${b})" fill="#ffc400">${[0, 45, 90, 135, 180, 225, 270, 315].map(r => `<ellipse cx="0" cy="-4" rx="1.8" ry="4" transform="rotate(${r})"/>`).join('')}<circle r="2" fill="#e65100"/></g>`).join('')}<path d="M-8,4 L8,4 L4,14 L-4,14 Z" fill="#d7263d"/></g>`;
      case 'naicha': return `<g transform="translate(${x + 2},${y - 26})"><path d="M-10,0 L10,0 L7,30 L-7,30 Z" fill="#f3dcc0" stroke="#b88a5a" stroke-width="1.5"/><path d="M-11,-2 h22 v4 h-22 z" fill="#fff" stroke="#b88a5a"/><path d="M3,-2 L8,-16" stroke="#f5b700" stroke-width="3"/>${[[-4, 24], [0, 26], [4, 24], [-2, 20], [3, 19]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2" fill="#3a2418"/>`).join('')}</g>`;
      case 'book': return `<g transform="translate(${x + 2},${y - 10})"><path d="M-16,-12 L0,-8 L16,-12 L16,10 L0,14 L-16,10 Z" fill="#fff" stroke="#1e6fd9" stroke-width="2"/><path d="M0,-8 V14" stroke="#1e6fd9" stroke-width="2"/><path d="M-12,-5 h8 M-12,0 h8 M4,-5 h8 M4,0 h8" stroke="#9ab" stroke-width="1.2"/></g>`;
      case 'phone': return `<g transform="translate(${x + 2},${y - 14})"><rect x="-8" y="-14" width="16" height="28" rx="3" fill="#222" /><rect x="-6" y="-10" width="12" height="19" fill="#7fc8ff"/><circle cy="11.5" r="1.3" fill="#888"/></g>`;
      case 'umbrella': return `<g transform="translate(${x},${y})"><path d="M0,0 V-150" stroke="#5a3520" stroke-width="3"/><path d="M0,4 q0,8 -6,8" stroke="#5a3520" stroke-width="3" fill="none"/><path d="M-70,-140 Q0,-210 70,-140 Q52,-150 35,-140 Q17,-150 0,-140 Q-17,-150 -35,-140 Q-52,-150 -70,-140 Z" fill="#1e6fd9" stroke="#134a94" stroke-width="2"/><path d="M0,-140 Q-10,-170 0,-182 Q10,-170 0,-140 M-35,-140 Q-40,-165 0,-182 M35,-140 Q40,-165 0,-182" stroke="#134a94" fill="none" stroke-width="1.5"/></g>`;
      case 'longden': return `<g transform="translate(${x + 4},${y})"><path d="M0,0 L0,-6" stroke="#5a3520" stroke-width="2"/><path d="M0,-2 L0,8" stroke="#f5c542" stroke-width="2"/><ellipse cx="0" cy="24" rx="15" ry="16" fill="#d7263d" stroke="#8f0b20" stroke-width="1.5"/><rect x="-8" y="6" width="16" height="4" fill="#f5c542"/><rect x="-8" y="38" width="16" height="4" fill="#f5c542"/><path d="M-4,42 v10 M0,42 v12 M4,42 v10" stroke="#f5c542" stroke-width="1.5"/><path d="M0,9 Q-9,24 0,39 M0,9 Q9,24 0,39" stroke="#8f0b20" fill="none"/></g>`;
    }
    return '';
  }

  // Bảng màu tranh Đông Hồ: son đỏ, vàng hoè, chàm, xanh lá, đen than, giấy điệp
  const DH_OUTFIT = ['#b8352b', '#d9a52a', '#2f4b7c', '#d4767c', '#3f7a4a', '#5e4a7a', '#efe2c4', '#2a2622'];
  const DH_SKIN = ['#f7e4c6', '#f1d6b0', '#e4c095', '#cf9f70', '#a87850'];
  function injectDhCss() {
    if (typeof document === 'undefined' || document.getElementById('av-dh-css')) return;
    const st = document.createElement('style'); st.id = 'av-dh-css';
    st.textContent = '.av-dh path,.av-dh ellipse,.av-dh rect,.av-dh circle{stroke:#1b1410;stroke-width:2.2px;stroke-linejoin:round}.av-dh .nl,.av-dh .nl *{stroke:none!important}';
    document.head.appendChild(st);
  }
  function render(cfg, opts) {
    cfg = Object.assign({}, DEFAULTS[(cfg && cfg.gender) || 'f'], cfg || {});
    opts = opts || {};
    const dh = (opts.style || cfg.artStyle) === 'dongho';
    if (dh) injectDhCss();
    const female = cfg.gender === 'f';
    const skin = (dh ? DH_SKIN : SKINS)[cfg.skin] || SKINS[1];
    const skinD = shade(skin, -28);
    const hc = dh ? '#1b1410' : (HAIR_COLORS[cfg.hairColor] || HAIR_COLORS[0]);
    const oc = (dh ? DH_OUTFIT : OUTFIT_COLORS)[cfg.outfitColor] || OUTFIT_COLORS[0];
    let ex = cfg.eyes === 'wink' ? ['round', 'smile'] : [cfg.eyes, cfg.eyes];
    if (dh) ex = ex.map(e => e === 'smile' ? 'smile' : 'dh');
    const brow = female
      ? `<path d="M70,80 Q80,74 90,79 M110,79 Q120,74 130,80" stroke="${shade(hc, 10)}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      : `<path d="M69,80 Q80,73 91,78 M109,78 Q120,73 131,80" stroke="${hc}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    let nose = '';
    if (cfg.nose === 'line') nose = `<path d="M100,100 Q97,110 101,112" stroke="${skinD}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    else if (cfg.nose === 'button') nose = `<ellipse cx="100" cy="109" rx="5" ry="3.6" fill="${skinD}" opacity=".7"/><circle cx="98" cy="110" r="1" fill="#6b3b28"/><circle cx="102" cy="110" r="1" fill="#6b3b28"/>`;
    else nose = `<ellipse cx="100" cy="108" rx="2.6" ry="2" fill="${skinD}"/>`;
    let mouth = '';
    switch (cfg.mouth) {
      case 'grin': mouth = `<path d="M86,118 Q100,136 114,118 Z" fill="#8e2a2a"/><path d="M88,119 Q100,124 112,119 L112,121 Q100,126 88,121 Z" fill="#fff"/><path d="M93,128 Q100,132 107,128" fill="#f28b8b"/>`; break;
      case 'small': mouth = `<ellipse cx="100" cy="122" rx="4.5" ry="3.5" fill="#e0606a"/>`; break;
      case 'cat': mouth = `<path d="M90,119 Q95,125 100,119 Q105,125 110,119" stroke="#8e2a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`; break;
      case 'open': mouth = `<ellipse cx="100" cy="123" rx="6" ry="7" fill="#8e2a2a"/><ellipse cx="100" cy="126" rx="4" ry="3" fill="#f28b8b"/>`; break;
      case 'tongue': mouth = `<path d="M88,119 Q100,130 112,119" stroke="#8e2a2a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M96,124 Q96,134 101,134 Q106,134 106,124 Z" fill="#f2707e" stroke="#8e2a2a" stroke-width="1.4"/>`; break;
      case 'teeth': mouth = `<path d="M86,118 Q100,132 114,118 Z" fill="#8e2a2a"/><rect x="95" y="118" width="5" height="7" fill="#fff" rx="1"/><rect x="100.5" y="118" width="5" height="7" fill="#fff" rx="1"/>`; break;
      default: mouth = `<path d="M88,119 Q100,130 112,119" stroke="#8e2a2a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    }
    const blushOp = cfg.faceAcc === 'blush' ? .65 : .3;
    const blush = dh ? `<g class="nl"><circle cx="72" cy="113" r="8" fill="#d9454a" opacity=".75"/><circle cx="128" cy="113" r="8" fill="#d9454a" opacity=".75"/></g>` : `<ellipse cx="72" cy="113" rx="8" ry="5" fill="#ff8a9a" opacity="${blushOp}"/><ellipse cx="128" cy="113" rx="8" ry="5" fill="#ff8a9a" opacity="${blushOp}"/>`;
    const faceX = cfg.faceAcc === 'sunglasses' ? `<g class="nl"><path d="M64,88 h32 v10 q-2,10 -16,10 q-14,0 -16,-10 z M104,88 h32 v10 q-2,10 -16,10 q-14,0 -16,-10 z" fill="#1d1d24"/><path d="M96,91 h8" stroke="#1d1d24" stroke-width="3"/><path d="M70,92 l8,0" stroke="#fff" stroke-width="2" opacity=".6"/></g>`
      : cfg.faceAcc === 'freckles' ? `<g fill="#b87a4b" opacity=".7" class="nl">${[[66, 108], [72, 112], [70, 104], [130, 108], [128, 112], [134, 104]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.6"/>`).join('')}</g>`
      : cfg.faceAcc === 'mustache' ? `<path d="M100,114 C92,108 80,110 78,118 C86,114 94,118 100,116 C106,118 114,114 122,118 C120,110 108,108 100,114 Z" fill="${hc}"/>` : '';
    const glasses = cfg.faceAcc === 'glasses' ? `<g stroke="#5a3520" stroke-width="2.4" fill="rgba(255,255,255,.18)"><circle cx="80" cy="96" r="12"/><circle cx="120" cy="96" r="12"/><path d="M92,95 Q100,90 108,95" fill="none"/></g>` : '';
    const hideFrontHair = cfg.headAcc === 'khandong' || cfg.headAcc === 'khanvan';

    const inner =
      `<g class="av-all">` +
      `<ellipse class="nl" cx="100" cy="252" rx="46" ry="7" fill="rgba(0,0,0,.15)"/>` +
      `<g class="av-hairback">${hairBack(cfg.hair, hc)}</g>` +
      `<g class="av-body">${outfit(cfg.outfit, oc, skin)}<circle cx="62" cy="202" r="7" fill="${skin}"/><circle cx="138" cy="202" r="7" fill="${skin}"/></g>` +
      `<rect x="90" y="134" width="20" height="14" fill="${skinD}"/>` +
      `<g class="av-head"><circle cx="50" cy="98" r="9" fill="${skin}"/><circle cx="150" cy="98" r="9" fill="${skin}"/>` +
      `<path d="${FACES[cfg.face] || FACES.round}" fill="${skin}"/>` +
      `<g class="av-eyes">${eye(ex[0], 80, 96, female, -1)}${eye(ex[1], 120, 96, female, 1)}</g>${brow}${nose}${blush}<g class="av-mouth">${mouth}</g>${glasses}${faceX}` +
      `${hideFrontHair ? '' : hairFront(cfg.hair, hc)}${headAcc(cfg.headAcc, oc)}</g>` +
      `<g class="av-hand">${handAcc(cfg.handAcc)}</g>` +
      `</g>`;
    const vb = opts.head ? '36 0 128 150' : '0 0 200 262';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" class="avatar-svg ${dh ? 'av-dh' : ''} ${opts.cls || ''}">${inner}</svg>`;
  }


  // Thú cưng vẽ cùng phong cách với nhân vật (viewBox 0 0 120 110)
  function petSvg(k, opts) {
    opts = opts || {};
    if (!k || k === 'none' || !PETS[k]) return '';
    const dh = opts.style === 'dongho'; if (dh) injectDhCss();
    const P = {
      cat: { b: '#f6a94a', d: '#d9822b', ear: 'tri', stripes: true, muzzle: '#fff3e0' },
      dog: { b: '#d9a066', d: '#a8703f', ear: 'flop', muzzle: '#fff3e0', collar: true },
      goat: { b: '#f4efe6', d: '#cfc6b6', ear: 'side', horns: true, beard: true, muzzle: '#fff' },
      rabbit: { b: '#ffffff', d: '#e6dede', ear: 'long', muzzle: '#fff', inner: '#ffb3c1' },
      chick: { b: '#ffd93b', d: '#f0b400', ear: 'none', beak: true },
      panda: { b: '#ffffff', d: '#222', ear: 'round', patches: true, muzzle: '#fff' }
    }[k];
    const o = dh ? '#1b1410' : shade(P.d, -20);
    const sw = dh ? 2.4 : 2;
    let ears = '';
    if (P.ear === 'tri') ears = `<path d="M34,36 L30,8 L54,26 Z M86,36 L90,8 L66,26 Z" fill="${P.b}" stroke="${o}" stroke-width="${sw}"/><path d="M36,30 L34,15 L48,26 Z M84,30 L86,15 L72,26 Z" fill="#ffb3a7"/>`;
    if (P.ear === 'flop') ears = `<path d="M30,30 C14,30 12,62 26,66 C34,60 38,44 40,32 Z M90,30 C106,30 108,62 94,66 C86,60 82,44 80,32 Z" fill="${P.d}" stroke="${o}" stroke-width="${sw}"/>`;
    if (P.ear === 'side') ears = `<ellipse cx="24" cy="40" rx="14" ry="6" transform="rotate(-20 24 40)" fill="${P.b}" stroke="${o}" stroke-width="${sw}"/><ellipse cx="96" cy="40" rx="14" ry="6" transform="rotate(20 96 40)" fill="${P.b}" stroke="${o}" stroke-width="${sw}"/>`;
    if (P.ear === 'long') ears = `<ellipse cx="46" cy="10" rx="9" ry="24" fill="${P.b}" stroke="${o}" stroke-width="${sw}"/><ellipse cx="74" cy="10" rx="9" ry="24" fill="${P.b}" stroke="${o}" stroke-width="${sw}"/><ellipse cx="46" cy="12" rx="4" ry="16" fill="${P.inner}"/><ellipse cx="74" cy="12" rx="4" ry="16" fill="${P.inner}"/>`;
    if (P.ear === 'round') ears = `<circle cx="34" cy="22" r="11" fill="#222"/><circle cx="86" cy="22" r="11" fill="#222"/>`;
    const horns = P.horns ? `<path d="M44,20 C40,4 50,0 54,14 M76,20 C80,4 70,0 66,14" stroke="#a88a5a" stroke-width="6" fill="none" stroke-linecap="round"/>` : '';
    const tail = k === 'cat' ? `<path d="M88,86 C112,84 112,58 100,56" stroke="${P.b}" stroke-width="9" fill="none" stroke-linecap="round"/>`
      : k === 'dog' ? `<path d="M88,82 C104,76 104,62 98,58" stroke="${P.d}" stroke-width="8" fill="none" stroke-linecap="round"/>`
      : k === 'rabbit' || k === 'goat' ? `<circle cx="92" cy="84" r="7" fill="${P.b}" stroke="${o}" stroke-width="${sw}"/>` : '';
    const body = k === 'chick' ? '' : `<ellipse cx="60" cy="86" rx="30" ry="19" fill="${P.b}" stroke="${o}" stroke-width="${sw}"/>` +
      (P.patches ? `<path d="M32,82 Q60,70 88,82 L86,94 Q60,84 34,94 Z" fill="#222"/>` : '') +
      `<ellipse cx="46" cy="102" rx="8" ry="5" fill="${P.patches ? '#222' : P.b}" stroke="${o}" stroke-width="${sw}"/><ellipse cx="74" cy="102" rx="8" ry="5" fill="${P.patches ? '#222' : P.b}" stroke="${o}" stroke-width="${sw}"/>`;
    const head = k === 'chick'
      ? `<ellipse cx="60" cy="62" rx="38" ry="40" fill="${P.b}" stroke="${o}" stroke-width="${sw}"/><path d="M56,24 Q60,12 64,24 Q70,14 70,26" fill="${P.b}" stroke="${o}" stroke-width="${sw}"/><path d="M24,66 Q12,58 18,80 Z M96,66 Q108,58 102,80 Z" fill="${P.d}"/><path d="M48,100 v8 M72,100 v8" stroke="#f08a00" stroke-width="4" stroke-linecap="round"/>`
      : `<ellipse cx="60" cy="46" rx="34" ry="30" fill="${P.b}" stroke="${o}" stroke-width="${sw}"/>`;
    const stripes = P.stripes ? `<path d="M54,18 v8 M60,17 v9 M66,18 v8" stroke="${P.d}" stroke-width="3" stroke-linecap="round"/>` : '';
    const patches = P.patches ? `<ellipse cx="45" cy="46" rx="9" ry="11" transform="rotate(25 45 46)" fill="#222"/><ellipse cx="75" cy="46" rx="9" ry="11" transform="rotate(-25 75 46)" fill="#222"/>` : '';
    const ey = k === 'chick' ? 56 : 46;
    const eyes = `<g class="nl"><circle cx="46" cy="${ey}" r="4.6" fill="${P.patches ? '#fff' : '#2a1a12'}"/><circle cx="74" cy="${ey}" r="4.6" fill="${P.patches ? '#fff' : '#2a1a12'}"/>` +
      (P.patches ? `<circle cx="46" cy="${ey}" r="2.8" fill="#2a1a12"/><circle cx="74" cy="${ey}" r="2.8" fill="#2a1a12"/>` : '') +
      `<circle cx="47.5" cy="${ey - 1.5}" r="1.5" fill="#fff"/><circle cx="75.5" cy="${ey - 1.5}" r="1.5" fill="#fff"/></g>`;
    const face = k === 'chick'
      ? `<path d="M53,66 L67,66 L60,76 Z" fill="#f08a00" stroke="${o}" stroke-width="1.5"/>`
      : (P.muzzle ? `<ellipse cx="60" cy="60" rx="13" ry="9" fill="${P.muzzle}"/>` : '') +
        `<ellipse class="nl" cx="60" cy="55" rx="${k === 'dog' ? 5 : 3.5}" ry="${k === 'dog' ? 3.6 : 2.6}" fill="${k === 'rabbit' || k === 'cat' ? '#f28b9b' : '#2a1a12'}"/>` +
        `<path d="M54,61 Q57,65 60,61 Q63,65 66,61" stroke="#5a3520" stroke-width="1.8" fill="none" stroke-linecap="round" class="nl"/>` +
        (k === 'cat' ? `<path class="nl" d="M30,56 L44,58 M30,62 L44,61 M90,56 L76,58 M90,62 L76,61" stroke="#5a3520" stroke-width="1.2"/>` : '') +
        (k === 'dog' ? `<path d="M58,64 Q60,72 64,66 Z" fill="#f2707e" class="nl"/>` : '');
    const beard = P.beard ? `<path d="M56,72 Q60,88 64,72 Z" fill="${P.b}" stroke="${o}" stroke-width="1.5"/>` : '';
    const blush = `<g class="nl"><ellipse cx="38" cy="${ey + 10}" rx="5" ry="3" fill="#ff8a9a" opacity=".55"/><ellipse cx="82" cy="${ey + 10}" rx="5" ry="3" fill="#ff8a9a" opacity=".55"/></g>`;
    const collar = P.collar ? `<path d="M38,72 Q60,82 82,72" stroke="#d7263d" stroke-width="5" fill="none"/><circle cx="60" cy="79" r="4" fill="#f5c542"/>` : `<path d="M44,74 Q60,80 76,74" stroke="#d7263d" stroke-width="4" fill="none" class="nl"/><circle cx="60" cy="79" r="3.5" fill="#f5c542"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -16 120 128" class="pet-svg ${dh ? 'av-dh' : ''}"><ellipse class="nl" cx="60" cy="108" rx="34" ry="4" fill="rgba(0,0,0,.15)"/>${tail}${body}${ears}${horns}${head}${stripes}${patches}${eyes}${face}${beard}${blush}${k === 'chick' ? '' : collar}</svg>`;
  }

  function randomize(gender) {
    const pick = a => a[Math.floor(Math.random() * a.length)][0];
    const g = gender || pick(OPTIONS.gender);
    return { gender: g, skin: Math.floor(Math.random() * SKINS.length), face: pick(OPTIONS.face), hair: pick(OPTIONS.hair),
      hairColor: Math.floor(Math.random() * 5), eyes: pick(OPTIONS.eyes), nose: pick(OPTIONS.nose), mouth: pick(OPTIONS.mouth),
      outfit: pick(OPTIONS.outfit), outfitColor: Math.floor(Math.random() * OUTFIT_COLORS.length), headAcc: pick(OPTIONS.headAcc),
      faceAcc: pick(OPTIONS.faceAcc), handAcc: pick(OPTIONS.handAcc), pet: pick(OPTIONS.pet) };
  }

  global.Avatar = { PETS, petSvg, pet: c => (c && c.pet && c.pet !== 'none') ? petSvg(c.pet, { style: c.artStyle }) : '', render, DH_OUTFIT, DH_SKIN, randomize, OPTIONS, DEFAULTS, SKINS, HAIR_COLORS, OUTFIT_COLORS };
})(typeof window !== 'undefined' ? window : globalThis);
