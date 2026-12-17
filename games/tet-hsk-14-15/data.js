// Nội dung học: Bài 14 & Bài 15 (HSK1) lồng vào 10 hoạt cảnh Tết Việt.
// Mỗi ải: từ vựng, ngữ pháp, hội thoại (đọc + nghe), thử thách (nghe, đọc, viết/gõ, nói, hành động).
window.VOCAB = {
  // Bài 14
  '上': ['shàng', 'lên; phía trên; vào (học)', 14], '火车': ['huǒchē', 'tàu hỏa', 14], '中午': ['zhōngwǔ', 'buổi trưa', 14],
  '开': ['kāi', 'chạy (xe); mở', 14], '有些': ['yǒuxiē', 'có vài, có một số', 14], '有的': ['yǒude', 'có (người/cái)…', 14],
  '了': ['le', '(đã) – hành động hoàn thành', 14], '写': ['xiě', 'viết', 14], '都': ['dōu', 'đều', 14], '听见': ['tīngjiàn', 'nghe thấy', 14],
  '不要': ['búyào', 'đừng', 14], '说话': ['shuōhuà', 'nói chuyện', 14], '听': ['tīng', 'nghe', 14], '哪些': ['nǎxiē', 'những cái nào', 14],
  '字': ['zì', 'chữ', 14], '明年': ['míngnián', 'năm sau', 14], '中学': ['zhōngxué', 'trung học', 14], '小学': ['xiǎoxué', 'tiểu học', 14],
  '中学生': ['zhōngxuéshēng', 'học sinh trung học', 14], '小学生': ['xiǎoxuéshēng', 'học sinh tiểu học', 14], '上学': ['shàngxué', 'đi học', 14],
  '他们': ['tāmen', 'họ (các anh ấy)', 14], '她们': ['tāmen', 'các chị ấy, các cô ấy', 14], '它们': ['tāmen', 'chúng nó (đồ vật, con vật)', 14],
  '晚': ['wǎn', 'muộn, trễ; tối', 14], '汉语': ['Hànyǔ', 'tiếng Trung', 14], '汉字': ['Hànzì', 'chữ Hán', 14],
  // Bài 15
  '爱': ['ài', 'yêu, rất thích', 15], '哪个': ['nǎge', 'cái nào', 15], '去年': ['qùnián', 'năm ngoái', 15], '男朋友': ['nánpéngyou', 'bạn trai', 15],
  '几': ['jǐ', 'mấy; vài', 15], '年': ['nián', 'năm', 15], '好玩儿': ['hǎowánr', 'vui, thú vị', 15], '飞机': ['fēijī', 'máy bay', 15],
  '要': ['yào', 'cần, mất (thời gian); muốn', 15], '小时': ['xiǎoshí', 'tiếng đồng hồ', 15], '家人': ['jiārén', 'người nhà', 15],
  '时间': ['shíjiān', 'thời gian', 15], '机场': ['jīchǎng', 'sân bay', 15], '接': ['jiē', 'đón; nhận', 15], '住': ['zhù', 'ở, sống', 15],
  '早': ['zǎo', 'sớm', 15], '那': ['nà', 'vậy thì', 15], '还': ['hái', 'còn, lại còn', 15], '西安': ['Xī\'ān', 'Tây An', 15],
  '北京': ['Běijīng', 'Bắc Kinh', 15], '大兴机场': ['Dàxīng Jīchǎng', 'sân bay Đại Hưng', 15]
};

// Từ mở rộng chủ đề Tết (chỉ để hiểu hoạt cảnh, có nghĩa tiếng Việt đi kèm)
window.EXTRA = {
  '新年好': ['xīnnián hǎo', 'chúc mừng năm mới'], '红包': ['hóngbāo', 'bao lì xì'], '打扫': ['dǎsǎo', 'dọn dẹp'],
  '粽子': ['zòngzi', 'bánh chưng (bánh gói lá)'], '鲤鱼': ['lǐyú', 'cá chép'], '灯笼': ['dēnglong', 'đèn lồng'],
  '桃花': ['táohuā', 'hoa đào'], '梅花': ['méihuā', 'hoa mai'], '烟花': ['yānhuā', 'pháo hoa'], '福': ['fú', 'phúc'],
  '春': ['chūn', 'xuân'], '西瓜': ['xīguā', 'dưa hấu'], '苹果': ['píngguǒ', 'táo'], '香蕉': ['xiāngjiāo', 'chuối'], '挂': ['guà', 'treo'],
  '放': ['fàng', 'đặt, thả'], '煮': ['zhǔ', 'luộc, nấu'], '包': ['bāo', 'gói'], '米': ['mǐ', 'gạo'], '肉': ['ròu', 'thịt'],
  '叶子': ['yèzi', 'lá'], '豆': ['dòu', 'đậu']
};

// Tranh minh hoạ lấy từ bài giảng (thư mục img/)
window.IMG = {
  '火车': 'train', '开': 'drive', '写': 'write', '听见': 'listen', '听': 'listen', '不要': 'shh', '说话': 'shh', '它们': 'pets',
  '晚': 'wanan', '有些': 'fruitshop', '有的': 'classroom', '汉字': 'write', '家人': 'family', '西安': 'xian', '北京': 'beijing',
  '大兴机场': 'daxing', '爱': 'love', '好玩儿': 'fun', '飞机': 'plane', '机场': 'plane', '接': 'catch', '早': 'morning'
};

const T = (zh, py, vi) => ({ zh, py, vi });

window.LEVELS = [
  {
    n: 1, key: 'train', scene: 'station', date: '20 tháng Chạp', lessons: [14],
    title: 'Chuyến tàu về quê', zh: '坐火车回家', py: 'Zuò huǒchē huí jiā',
    story: 'Năm nay cả nhà đi tàu hỏa về quê ăn Tết. Hãy cùng mẹ lên tàu và quan sát mọi người trên toa nhé!',
    vocab: ['火车', '上', '开', '中午', '有些', '有的', '晚', '了'],
    grammar: {
      title: '有些……，有些…… / 有的……，有的……',
      vi: 'Dùng để liệt kê: "có người/cái thì…, có người/cái thì…". 有些 chỉ số nhiều; 有的 dùng cho số ít hay số nhiều đều được. Động từ + 了 diễn tả hành động đã xong; phủ định dùng 没 + động từ (bỏ 了).',
      ex: [T('有的人在看书，有的人在睡觉。', 'Yǒude rén zài kàn shū, yǒude rén zài shuìjiào.', 'Có người đang đọc sách, có người đang ngủ.'),
        T('有些水果很贵，有些水果很便宜。', 'Yǒuxiē shuǐguǒ hěn guì, yǒuxiē shuǐguǒ hěn piányi.', 'Có vài loại trái cây đắt, có vài loại rẻ.'),
        T('我看了一个电影。', 'Wǒ kànle yí ge diànyǐng.', 'Tôi đã xem một bộ phim.'),
        T('我没看见王老师。', 'Wǒ méi kànjiàn Wáng lǎoshī.', 'Tôi không nhìn thấy thầy Vương.')]
    },
    dialogue: [
      { who: '妈妈', whoVi: 'Mẹ', ...T('火车中午开。我们上火车吧！', 'Huǒchē zhōngwǔ kāi. Wǒmen shàng huǒchē ba!', 'Tàu chạy lúc trưa. Mình lên tàu thôi!') },
      { me: true, ...T('好！火车上人很多。', 'Hǎo! Huǒchē shang rén hěn duō.', 'Vâng! Trên tàu đông người quá.') },
      { who: '妈妈', whoVi: 'Mẹ', ...T('有的人在看书，有的人在睡觉。', 'Yǒude rén zài kàn shū, yǒude rén zài shuìjiào.', 'Có người đang đọc sách, có người đang ngủ.') },
      { me: true, ...T('有些人在说话，有些人在听歌。', 'Yǒuxiē rén zài shuōhuà, yǒuxiē rén zài tīng gē.', 'Có vài người đang nói chuyện, vài người đang nghe nhạc.') },
      { who: '妈妈', whoVi: 'Mẹ', ...T('车开了！我们晚上到家。', 'Chē kāi le! Wǒmen wǎnshang dào jiā.', 'Tàu chạy rồi! Tối nay mình về đến nhà.') }
    ],
    props: [{ e: '🧳', x: 30, y: 78 }, { e: '🎁', x: 40, y: 80 }, { e: '🎒', x: 50, y: 78 }, { e: '🧺', x: 60, y: 80 }],
    finale: 'train',
    tasks: [
      { t: 'scene', steps: [T('上火车！', 'Shàng huǒchē!', 'Lên tàu hỏa!')], answers: ['train'],
        targets: [{ id: 'train', e: '🚂', zh: '火车', py: 'huǒchē', vi: 'tàu hỏa', x: 75, y: 55 }, { id: 'bus', e: '🚌', zh: '公共汽车', py: 'gōnggòng qìchē', vi: 'xe buýt', x: 20, y: 62 }, { id: 'taxi', e: '🚕', zh: '出租车', py: 'chūzūchē', vi: 'taxi', x: 45, y: 64 }] },
      { t: 'fill', ...T('火车中午___了。', 'Huǒchē zhōngwǔ kāi le.', 'Tàu hỏa đã chạy lúc trưa.'), options: ['开', '写', '听'], answer: '开' },
      { t: 'pic', img: 'train_inside', q: 'Trên tàu hỏa: câu nào mô tả đúng bức tranh?',
        options: ['有的人在玩手机，有的人在说话。', '有的人在做饭，有的人在睡觉。', '有的人在写汉字，有的人在喝茶。'], answer: 0,
        py: 'Yǒude rén zài wán shǒujī, yǒude rén zài shuōhuà.' },
      { t: 'order', tiles: ['有些', '人', '在', '听歌'], answer: '有些人在听歌。', py: 'Yǒuxiē rén zài tīng gē.', vi: 'Có vài người đang nghe nhạc.' },
      { t: 'dialog', a: { who: '白家月', whoVi: 'Bạch Gia Nguyệt', ...T('你们上火车后看见王老师了吗？', 'Nǐmen shàng huǒchē hòu kànjiàn Wáng lǎoshī le ma?', 'Lên tàu rồi các bạn có thấy thầy Vương không?') },
        options: ['没看见。', '没看见了。', '不看见了。'], answer: 0, explain: 'Phủ định hành động đã xảy ra: 没 + động từ, không dùng 了.' },
      { t: 'fill', ...T('我昨天___去商店。', 'Wǒ zuótiān méi qù shāngdiàn.', 'Hôm qua tôi không đi cửa hàng.'), options: ['没', '不', '了'], answer: '没' },
      { t: 'fill', ...T('我看___一个电影。', 'Wǒ kànle yí ge diànyǐng.', 'Tôi đã xem một bộ phim.'), options: ['了', '没', '都'], answer: '了' },
      { t: 'speak', ...T('火车开了！', 'Huǒchē kāi le!', 'Tàu chạy rồi!') }
    ]
  },
  {
    n: 2, key: 'airport', scene: 'airport', date: '22 tháng Chạp', lessons: [15],
    title: 'Ra sân bay đón anh trai', zh: '去机场接哥哥', py: 'Qù jīchǎng jiē gēge',
    story: 'Anh trai đi máy bay từ Bắc Kinh về ăn Tết. Cùng bố ra sân bay đón anh nào!',
    vocab: ['飞机', '机场', '接', '小时', '几', '要', '早', '那', '北京'],
    grammar: {
      title: '要 + thời lượng · A不A · 那 (vậy thì)',
      vi: '要 + 几个小时 / 三个小时: hỏi và nói "mất bao lâu". Hỏi dạng khẳng định + phủ định: 早不早? (có sớm không?). 那 đứng đầu câu trả lời = "vậy thì…".',
      ex: [T('飞机到北京要几个小时？', 'Fēijī dào Běijīng yào jǐ ge xiǎoshí?', 'Máy bay đến Bắc Kinh mất mấy tiếng?'),
        T('八点早不早？', 'Bā diǎn zǎo bu zǎo?', '8 giờ có sớm không?'),
        T('A：我下飞机了。B：那我去接你。', 'A: Wǒ xià fēijī le. B: Nà wǒ qù jiē nǐ.', 'A: Anh xuống máy bay rồi. B: Vậy em đi đón anh.')]
    },
    dialogue: [
      { who: '爸爸', whoVi: 'Bố', ...T('哥哥坐飞机回家。', 'Gēge zuò fēijī huí jiā.', 'Anh con đi máy bay về nhà.') },
      { me: true, ...T('从北京到河内要几个小时？', 'Cóng Běijīng dào Hénèi yào jǐ ge xiǎoshí?', 'Từ Bắc Kinh đến Hà Nội mất mấy tiếng ạ?') },
      { who: '爸爸', whoVi: 'Bố', ...T('要四个小时。他下午三点到机场。', 'Yào sì ge xiǎoshí. Tā xiàwǔ sān diǎn dào jīchǎng.', 'Mất bốn tiếng. Ba giờ chiều anh ấy đến sân bay.') },
      { me: true, ...T('我们一点去机场，早不早？', 'Wǒmen yī diǎn qù jīchǎng, zǎo bu zǎo?', 'Mình đi sân bay lúc một giờ, có sớm không ạ?') },
      { who: '爸爸', whoVi: 'Bố', ...T('不早。那我们一点去机场接他！', 'Bù zǎo. Nà wǒmen yī diǎn qù jīchǎng jiē tā!', 'Không sớm đâu. Vậy một giờ mình ra sân bay đón anh!') }
    ],
    props: [{ e: '🪧', x: 35, y: 76 }, { e: '💐', x: 45, y: 78 }, { e: '🧳', x: 70, y: 78 }],
    finale: 'plane',
    tasks: [
      { t: 'scene', steps: [T('去机场接哥哥！', 'Qù jīchǎng jiē gēge!', 'Ra sân bay đón anh trai!')], answers: ['airport'],
        targets: [{ id: 'school', e: '🏫', zh: '学校', py: 'xuéxiào', vi: 'trường học', x: 18, y: 58 }, { id: 'airport', e: '🛫', zh: '机场', py: 'jīchǎng', vi: 'sân bay', x: 48, y: 52 }, { id: 'hospital', e: '🏥', zh: '医院', py: 'yīyuàn', vi: 'bệnh viện', x: 78, y: 58 }] },
      { t: 'fill', ...T('我去机场___你。', 'Wǒ qù jīchǎng jiē nǐ.', 'Tôi ra sân bay đón bạn.'), options: ['接', '住', '写'], answer: '接' },
      { t: 'order', tiles: ['飞机', '到', '北京', '要', '几个', '小时'], answer: '飞机到北京要几个小时？', py: 'Fēijī dào Běijīng yào jǐ ge xiǎoshí?', vi: 'Máy bay đến Bắc Kinh mất mấy tiếng?' },
      { t: 'dialog', a: { who: '哥哥', whoVi: 'Anh trai', ...T('我下飞机了。', 'Wǒ xià fēijī le.', 'Anh xuống máy bay rồi.') },
        options: ['那我去接你。', '我爱吃面包。', '我们都是学生。'], answer: 0, explain: '那 = "vậy thì", dùng để đáp lại thông tin người kia vừa nói.' },
      { t: 'dialog', a: { who: '安妮', whoVi: 'Annie', ...T('我们八点到机场，早不早？', 'Wǒmen bā diǎn dào jīchǎng, zǎo bu zǎo?', 'Tụi mình 8 giờ đến sân bay, có sớm không?') },
        options: ['不早。', '没早。', '早不。'], answer: 0, explain: 'Trả lời câu hỏi "早不早" bằng 早 hoặc 不早. Tính từ phủ định dùng 不.' },
      { t: 'pic', img: 'daxing', q: 'Anh trai hạ cánh ở đây. Đây là đâu?', options: ['大兴机场', '火车站', '西安'], answer: 0, py: 'Dàxīng Jīchǎng' },
      { t: 'mcq', q: 'Bây giờ là 12 giờ, máy bay 3 giờ chiều mới đến. 还要几个小时？', qpy: 'Hái yào jǐ ge xiǎoshí?', options: ['三个小时', '两个小时', '四个小时'], answer: 0 },
      { t: 'speak', ...T('那我去机场接你！', 'Nà wǒ qù jīchǎng jiē nǐ!', 'Vậy em ra sân bay đón anh!') }
    ]
  },
  {
    n: 3, key: 'clean', scene: 'house', date: '23 tháng Chạp (sáng)', lessons: [14],
    title: 'Dọn dẹp nhà cửa', zh: '打扫房间', py: 'Dǎsǎo fángjiān',
    story: 'Tết đến nơi rồi! Cả nhà cùng dọn dẹp cho sạch sẽ. Hãy cầm chổi lau bụi từng món đồ nhé.',
    vocab: ['都', '他们', '她们', '它们', '不要', '了', '上'],
    grammar: {
      title: '都 (đều) · 他们 / 她们 / 它们',
      vi: '都 đứng sau chủ ngữ số nhiều, trước động từ/tính từ. 他们: họ (nam hoặc có cả nam lẫn nữ); 她们: các chị ấy (toàn nữ); 它们: chúng nó (đồ vật, con vật). Ba từ đều đọc là tāmen.',
      ex: [T('我们都很好。', 'Wǒmen dōu hěn hǎo.', 'Chúng tôi đều khỏe.'),
        T('这些书都很好看。', 'Zhèxiē shū dōu hěn hǎokàn.', 'Những quyển sách này đều rất hay.'),
        T('小猫呢？它们在椅子上。', 'Xiǎo māo ne? Tāmen zài yǐzi shang.', 'Mấy con mèo đâu? Chúng ở trên ghế.')]
    },
    dialogue: [
      { who: '妈妈', whoVi: 'Mẹ', ...T('今天我们都打扫房间吧！', 'Jīntiān wǒmen dōu dǎsǎo fángjiān ba!', 'Hôm nay cả nhà cùng dọn phòng nhé!') },
      { me: true, ...T('好！桌子和椅子，我都打扫了。', 'Hǎo! Zhuōzi hé yǐzi, wǒ dōu dǎsǎo le.', 'Vâng! Bàn và ghế con đều dọn rồi.') },
      { who: '妈妈', whoVi: 'Mẹ', ...T('爸爸和哥哥呢？', 'Bàba hé gēge ne?', 'Bố và anh đâu rồi?') },
      { me: true, ...T('他们在买东西。姐姐和奶奶在做饭，她们都很忙。', 'Tāmen zài mǎi dōngxi. Jiějie hé nǎinai zài zuò fàn, tāmen dōu hěn máng.', 'Bố và anh đang đi mua đồ. Chị và bà đang nấu cơm, hai người đều rất bận.') },
      { who: '妈妈', whoVi: 'Mẹ', ...T('小猫呢？', 'Xiǎo māo ne?', 'Mấy con mèo đâu?') },
      { me: true, ...T('它们在椅子上睡觉。不要说话！', 'Tāmen zài yǐzi shang shuìjiào. Búyào shuōhuà!', 'Chúng đang ngủ trên ghế. Đừng nói chuyện nhé!') }
    ],
    props: [{ e: '💨', x: 22, y: 60, vanish: true }, { e: '💨', x: 38, y: 50, vanish: true }, { e: '🕸️', x: 55, y: 30, vanish: true }, { e: '💨', x: 70, y: 62, vanish: true }, { e: '🕸️', x: 86, y: 28, vanish: true }],
    finale: 'sparkle',
    tasks: [
      { t: 'scene', steps: [T('打扫电视！', 'Dǎsǎo diànshì!', 'Lau cái ti vi!'), T('打扫电脑！', 'Dǎsǎo diànnǎo!', 'Lau máy tính!'), T('打扫椅子！', 'Dǎsǎo yǐzi!', 'Lau cái ghế!')], answers: ['tv', 'pc', 'chair'],
        targets: [{ id: 'chair', e: '🪑', zh: '椅子', py: 'yǐzi', vi: 'ghế', x: 20, y: 64 }, { id: 'tv', e: '📺', zh: '电视', py: 'diànshì', vi: 'ti vi', x: 42, y: 52 }, { id: 'pc', e: '💻', zh: '电脑', py: 'diànnǎo', vi: 'máy tính', x: 64, y: 60 }, { id: 'cat', e: '🐈', zh: '猫', py: 'māo', vi: 'con mèo', x: 84, y: 66 }] },
      { t: 'fill', ...T('姐姐和妹妹在做饭，___都很忙。', 'Jiějie hé mèimei zài zuò fàn, tāmen dōu hěn máng.', 'Chị và em gái đang nấu cơm, hai chị em đều rất bận.'), options: ['她们', '他们', '它们'], answer: '她们' },
      { t: 'fill', ...T('这些杯子很漂亮，___都是新的。', 'Zhèxiē bēizi hěn piàoliang, tāmen dōu shì xīn de.', 'Những cái cốc này rất đẹp, chúng đều là đồ mới.'), options: ['它们', '他们', '她们'], answer: '它们' },
      { t: 'pic', img: 'pets', q: 'Chó, mèo, thỏ đang chơi trong phòng. Dùng từ nào để nói về chúng?', options: ['它们', '他们', '她们'], answer: 0, py: 'tāmen (chúng nó – con vật, đồ vật)' },
      { t: 'pic', img: 'home_tv', q: 'Cả nhà ai cũng bận. Câu nào đúng với bức tranh?', options: ['有的人在看电视，有的人在做饭。', '有的人在喝咖啡，有的人在写字。', '有的人在睡觉，有的人在听歌。'], answer: 0, py: 'Yǒude rén zài kàn diànshì, yǒude rén zài zuò fàn.' },
      { t: 'fill', ...T('爸爸和哥哥___在家。', 'Bàba hé gēge dōu zài jiā.', 'Bố và anh đều ở nhà.'), options: ['都', '哪', '没'], answer: '都' },
      { t: 'order', tiles: ['我们', '都', '打扫', '了'], answer: '我们都打扫了。', py: 'Wǒmen dōu dǎsǎo le.', vi: 'Chúng tôi đều dọn xong rồi.' },
      { t: 'order', tiles: ['这些', '书', '都', '很', '好看'], answer: '这些书都很好看。', py: 'Zhèxiē shū dōu hěn hǎokàn.', vi: 'Những quyển sách này đều rất hay.' },
      { t: 'dialog', a: { who: '妈妈', whoVi: 'Mẹ', ...T('你打扫房间了吗？', 'Nǐ dǎsǎo fángjiān le ma?', 'Con dọn phòng chưa?') },
        options: ['我打扫了。', '我打扫没。', '我没打扫了。'], answer: 0, explain: 'Khẳng định: V + 了. Phủ định: 没 + V (không có 了).' },
      { t: 'speak', ...T('我们都打扫了！', 'Wǒmen dōu dǎsǎo le!', 'Chúng ta đều dọn xong rồi!') }
    ]
  },
  {
    n: 4, key: 'tao', scene: 'river', date: '23 tháng Chạp', lessons: [14],
    title: 'Tiễn ông Công ông Táo', zh: '送灶王', py: 'Sòng Zàowáng',
    story: 'Ngày 23 tháng Chạp, cả nhà cúng tiễn ông Công ông Táo về trời rồi ra bờ sông thả cá chép. Khi ông nói thì phải giữ trật tự nhé!',
    vocab: ['听', '听见', '说话', '不要', '明年', '他们'],
    grammar: {
      title: '不要 + động từ · 听 và 听见',
      vi: '不要 + V = "đừng…" (khuyên, cấm). 听 là hành động nghe; 听见 là nghe THẤY (có kết quả). Không nghe thấy: 没听见 hoặc 听不见.',
      ex: [T('上课了，不要说话。', 'Shàngkè le, búyào shuōhuà.', 'Vào học rồi, đừng nói chuyện.'),
        T('你说什么？我没听见。', 'Nǐ shuō shénme? Wǒ méi tīngjiàn.', 'Bạn nói gì? Tôi không nghe thấy.'),
        T('你喜欢听歌吗？', 'Nǐ xǐhuan tīng gē ma?', 'Bạn có thích nghe nhạc không?')]
    },
    dialogue: [
      { who: '奶奶', whoVi: 'Bà', ...T('大家不要说话，听爷爷说。', 'Dàjiā búyào shuōhuà, tīng yéye shuō.', 'Mọi người đừng nói chuyện, nghe ông nói nào.') },
      { who: '爷爷', whoVi: 'Ông', ...T('今年我们家都很好。明年也很好！', 'Jīnnián wǒmen jiā dōu hěn hǎo. Míngnián yě hěn hǎo!', 'Năm nay nhà mình đều tốt. Năm sau cũng tốt!') },
      { me: true, ...T('奶奶，我听不见。', 'Nǎinai, wǒ tīng bu jiàn.', 'Bà ơi, cháu không nghe thấy.') },
      { who: '奶奶', whoVi: 'Bà', ...T('你听，爷爷说：“明年也很好！”', 'Nǐ tīng, yéye shuō: "Míngnián yě hěn hǎo!"', 'Cháu nghe này, ông nói: "Năm sau cũng tốt!"') },
      { me: true, ...T('我听见了！我们去放鲤鱼吧！', 'Wǒ tīngjiàn le! Wǒmen qù fàng lǐyú ba!', 'Cháu nghe thấy rồi! Mình đi thả cá chép thôi!') }
    ],
    props: [{ e: '🐟', x: 30, y: 82 }, { e: '🐟', x: 48, y: 86 }, { e: '🐟', x: 66, y: 82 }],
    finale: 'fish',
    tasks: [
      { t: 'scene', steps: [T('放鲤鱼！', 'Fàng lǐyú!', 'Thả cá chép!')], answers: ['fish'],
        targets: [{ id: 'cat', e: '🐈', zh: '猫', py: 'māo', vi: 'mèo', x: 20, y: 56 }, { id: 'fish', e: '🐟', zh: '鲤鱼', py: 'lǐyú', vi: 'cá chép', x: 50, y: 58 }, { id: 'dog', e: '🐕', zh: '狗', py: 'gǒu', vi: 'chó', x: 80, y: 56 }] },
      { t: 'fill', img: 'listen', ...T('你说什么？我没___。', 'Nǐ shuō shénme? Wǒ méi tīngjiàn.', 'Bạn nói gì? Tôi không nghe thấy.'), options: ['听见', '听', '说话'], answer: '听见' },
      { t: 'fill', img: 'shh', ...T('爷爷说话，你们___说话。', 'Yéye shuōhuà, nǐmen búyào shuōhuà.', 'Ông đang nói, các cháu đừng nói chuyện.'), options: ['不要', '没', '都'], answer: '不要' },
      { t: 'fill', ...T('我喜欢___歌。', 'Wǒ xǐhuan tīng gē.', 'Tôi thích nghe nhạc.'), options: ['听', '听见', '说'], answer: '听' },
      { t: 'dialog', a: { who: '奶奶', whoVi: 'Bà', ...T('你们都听见了吗？', 'Nǐmen dōu tīngjiàn le ma?', 'Các cháu đều nghe thấy chưa?') },
        options: ['我们都听见了。', '我们都听了见。', '我们听见都了。'], answer: 0, explain: '都 đứng trước động từ; 听见 là một khối, 了 đứng sau.' },
      { t: 'order', tiles: ['请', '大家', '不要', '说话'], answer: '请大家不要说话！', py: 'Qǐng dàjiā búyào shuōhuà!', vi: 'Mời mọi người đừng nói chuyện!' },
      { t: 'speak', ...T('请大家不要说话！', 'Qǐng dàjiā búyào shuōhuà!', 'Mời mọi người đừng nói chuyện!') }
    ]
  },
  {
    n: 5, key: 'market', scene: 'market', date: '25 tháng Chạp', lessons: [15, 14],
    title: 'Đi chợ Tết', zh: '逛年货市场', py: 'Guàng niánhuò shìchǎng',
    story: 'Chợ Tết đông vui, đủ thứ hoa quả, bánh trái. Mẹ đưa danh sách, bạn hãy đi mua giúp mẹ nhé!',
    vocab: ['哪个', '爱', '几', '有些', '还', '要'],
    grammar: {
      title: 'Câu ghép song song "……，还/也……"',
      vi: 'Nối hai vế cùng ý: "…, cũng/còn…". 也 = cũng; 还 = lại còn, ngoài ra còn. 哪个 hỏi "cái nào" (một), 哪些 hỏi "những cái nào" (nhiều). 几 + lượng từ: mấy/vài.',
      ex: [T('我喜欢这个，也喜欢那个。', 'Wǒ xǐhuan zhège, yě xǐhuan nàge.', 'Tôi thích cái này, cũng thích cái kia.'),
        T('这些菜都好吃，还很好看。', 'Zhèxiē cài dōu hǎochī, hái hěn hǎokàn.', 'Những món này đều ngon, lại còn đẹp mắt.'),
        T('他买了几个面包。', 'Tā mǎile jǐ ge miànbāo.', 'Anh ấy mua vài cái bánh mì.')]
    },
    dialogue: [
      { who: '阿姨', whoVi: 'Cô bán hàng', ...T('新年好！你要哪个？', 'Xīnnián hǎo! Nǐ yào nǎge?', 'Chúc mừng năm mới! Cháu muốn cái nào?') },
      { me: true, ...T('我要这个西瓜，也要那个。', 'Wǒ yào zhège xīguā, yě yào nàge.', 'Cháu lấy quả dưa hấu này, cả quả kia nữa.') },
      { who: '阿姨', whoVi: 'Cô bán hàng', ...T('有些水果很贵，有些很便宜。', 'Yǒuxiē shuǐguǒ hěn guì, yǒuxiē hěn piányi.', 'Có loại quả đắt, có loại rẻ.') },
      { me: true, ...T('我爱吃苹果，还爱吃香蕉。我要几个苹果。', 'Wǒ ài chī píngguǒ, hái ài chī xiāngjiāo. Wǒ yào jǐ ge píngguǒ.', 'Cháu rất thích ăn táo, còn thích ăn chuối. Cháu lấy vài quả táo.') },
      { who: '阿姨', whoVi: 'Cô bán hàng', ...T('好！这些苹果都很好吃，还很好看。', 'Hǎo! Zhèxiē píngguǒ dōu hěn hǎochī, hái hěn hǎokàn.', 'Được! Táo này đều ngon, lại còn đẹp.') }
    ],
    props: [{ e: '🧺', x: 12, y: 80 }],
    finale: 'basket',
    tasks: [
      { t: 'scene', steps: [T('我要西瓜。', 'Wǒ yào xīguā.', 'Tôi muốn mua dưa hấu.'), T('我要几个苹果。', 'Wǒ yào jǐ ge píngguǒ.', 'Tôi muốn mua vài quả táo.'), T('我要香蕉。', 'Wǒ yào xiāngjiāo.', 'Tôi muốn mua chuối.')], answers: ['melon', 'apple', 'banana'],
        targets: [{ id: 'apple', e: '🍎', zh: '苹果', py: 'píngguǒ', vi: 'táo', x: 25, y: 58 }, { id: 'melon', e: '🍉', zh: '西瓜', py: 'xīguā', vi: 'dưa hấu', x: 42, y: 62 }, { id: 'flower', e: '🌸', zh: '花', py: 'huā', vi: 'hoa', x: 58, y: 56 }, { id: 'banana', e: '🍌', zh: '香蕉', py: 'xiāngjiāo', vi: 'chuối', x: 74, y: 62 }, { id: 'tea', e: '🍵', zh: '茶', py: 'chá', vi: 'trà', x: 88, y: 58 }] },
      { t: 'pic', img: 'fruitshop', q: 'Ở sạp hoa quả: câu nào đúng?', options: ['有些水果很便宜，有些水果很贵。', '有些衣服很漂亮，有些衣服不漂亮。', '有的人在喝咖啡，有的人在玩手机。'], answer: 0, py: 'Yǒuxiē shuǐguǒ hěn piányi, yǒuxiē shuǐguǒ hěn guì.' },
      { t: 'fill', ...T('你要___？我要这个。', 'Nǐ yào nǎge? Wǒ yào zhège.', 'Bạn muốn cái nào? Tôi muốn cái này.'), options: ['哪个', '哪些', '哪儿'], answer: '哪个' },
      { t: 'fill', ...T('这些水果都很好吃，___很便宜。', 'Zhèxiē shuǐguǒ dōu hěn hǎochī, hái hěn piányi.', 'Hoa quả này đều ngon, lại còn rẻ.'), options: ['还', '都', '没'], answer: '还' },
      { t: 'order', tiles: ['我', '喜欢', '这个', '也', '喜欢', '那个'], answer: '我喜欢这个，也喜欢那个。', py: 'Wǒ xǐhuan zhège, yě xǐhuan nàge.', vi: 'Tôi thích cái này, cũng thích cái kia.' },
      { t: 'dialog', a: { who: '阿姨', whoVi: 'Cô bán hàng', ...T('你要几个苹果？', 'Nǐ yào jǐ ge píngguǒ?', 'Cháu lấy mấy quả táo?') },
        options: ['我要三个。', '我要三本。', '我要三杯。'], answer: 0, explain: 'Quả táo dùng lượng từ 个 (本 cho sách, 杯 cho cốc).' },
      { t: 'dialog', a: { who: '阿姨', whoVi: 'Cô bán hàng', ...T('你爱吃哪个？', 'Nǐ ài chī nǎge?', 'Cháu thích ăn cái nào?') },
        options: ['我爱吃这个。', '我爱这个吃。', '我吃爱这个。'], answer: 0, explain: 'Trật tự: Chủ ngữ + 爱 + động từ + tân ngữ.' },
      { t: 'speak', ...T('我喜欢这个，也喜欢那个。', 'Wǒ xǐhuan zhège, yě xǐhuan nàge.', 'Tôi thích cái này, cũng thích cái kia.') }
    ]
  },
  {
    n: 6, key: 'banhchung', scene: 'yard', date: '28 tháng Chạp', lessons: [15, 14],
    title: 'Gói bánh chưng', zh: '包粽子', py: 'Bāo zòngzi',
    story: 'Cả nhà quây quần gói bánh chưng. Hãy làm theo lời ông: lót lá, cho gạo, đậu, thịt rồi gói lại. Bánh phải luộc rất nhiều tiếng!',
    vocab: ['小时', '要', '几', '了', '晚', '时间'],
    grammar: {
      title: 'Động từ + 了 + số lượng · 要 + thời lượng',
      vi: 'Động từ + 了 + số lượng + danh từ: đã làm xong bao nhiêu. Phủ định: 还没 + động từ (vẫn chưa). 要 + 十个小时: cần/mất mười tiếng.',
      ex: [T('我们包了五个粽子。', 'Wǒmen bāole wǔ ge zòngzi.', 'Chúng tôi đã gói năm cái bánh chưng.'),
        T('粽子要煮十个小时。', 'Zòngzi yào zhǔ shí ge xiǎoshí.', 'Bánh chưng phải luộc mười tiếng.'),
        T('我还没吃饭。', 'Wǒ hái méi chī fàn.', 'Tôi vẫn chưa ăn cơm.')]
    },
    dialogue: [
      { who: '爷爷', whoVi: 'Ông', ...T('我们包粽子吧！', 'Wǒmen bāo zòngzi ba!', 'Chúng ta gói bánh chưng nào!') },
      { me: true, ...T('好！我买了米，妈妈买了肉。', 'Hǎo! Wǒ mǎile mǐ, māma mǎile ròu.', 'Vâng! Cháu đã mua gạo, mẹ đã mua thịt.') },
      { who: '爷爷', whoVi: 'Ông', ...T('我们都有时间，一起包！', 'Wǒmen dōu yǒu shíjiān, yìqǐ bāo!', 'Mọi người đều rảnh, cùng gói nào!') },
      { me: true, ...T('粽子要煮几个小时？', 'Zòngzi yào zhǔ jǐ ge xiǎoshí?', 'Bánh chưng phải luộc mấy tiếng ạ?') },
      { who: '爸爸', whoVi: 'Bố', ...T('要十个小时。', 'Yào shí ge xiǎoshí.', 'Mất mười tiếng.') },
      { me: true, ...T('十个小时？太晚了！', 'Shí ge xiǎoshí? Tài wǎn le!', 'Mười tiếng ạ? Muộn quá!') },
      { who: '爷爷', whoVi: 'Ông', ...T('不晚，我们晚上一起看电视。', 'Bù wǎn, wǒmen wǎnshang yìqǐ kàn diànshì.', 'Không muộn đâu, tối nay cả nhà cùng xem ti vi.') }
    ],
    props: [{ e: '🟩', x: 28, y: 80 }, { e: '🟩', x: 36, y: 80 }, { e: '🟩', x: 44, y: 80 }, { e: '🟩', x: 52, y: 80 }],
    finale: 'pot',
    tasks: [
      { t: 'scene', steps: [T('放叶子！', 'Fàng yèzi!', 'Lót lá dong!'), T('放米！', 'Fàng mǐ!', 'Cho gạo vào!'), T('放豆！', 'Fàng dòu!', 'Cho đậu xanh vào!'), T('放肉！', 'Fàng ròu!', 'Cho thịt vào!')], answers: ['leaf', 'rice', 'bean', 'meat'],
        targets: [{ id: 'meat', e: '🥩', zh: '肉', py: 'ròu', vi: 'thịt', x: 20, y: 60 }, { id: 'leaf', e: '🍃', zh: '叶子', py: 'yèzi', vi: 'lá', x: 38, y: 56 }, { id: 'bean', e: '🫘', zh: '豆', py: 'dòu', vi: 'đậu', x: 60, y: 60 }, { id: 'rice', e: '🍚', zh: '米', py: 'mǐ', vi: 'gạo', x: 80, y: 56 }] },
      { t: 'pic', img: 'dishes', q: 'Mâm cơm Tết đã dọn xong! Khen thế nào cho đúng?', options: ['这些菜都好吃，还很好看。', '这些菜好吃都，很好看还。', '这些菜都好吃，也很好吃看。'], answer: 0, py: 'Zhèxiē cài dōu hǎochī, hái hěn hǎokàn.' },
      { t: 'fill', ...T('我们包___五个粽子。', 'Wǒmen bāole wǔ ge zòngzi.', 'Chúng tôi đã gói năm cái bánh chưng.'), options: ['了', '没', '都'], answer: '了' },
      { t: 'fill', ...T('我还___吃早饭。', 'Wǒ hái méi chī zǎofàn.', 'Tôi vẫn chưa ăn sáng.'), options: ['没', '不', '了'], answer: '没' },
      { t: 'order', tiles: ['粽子', '要', '煮', '十个', '小时'], answer: '粽子要煮十个小时。', py: 'Zòngzi yào zhǔ shí ge xiǎoshí.', vi: 'Bánh chưng phải luộc mười tiếng.' },
      { t: 'fill', ...T('你有___吗？我们一起包粽子吧。', 'Nǐ yǒu shíjiān ma? Wǒmen yìqǐ bāo zòngzi ba.', 'Bạn có rảnh không? Mình cùng gói bánh chưng nhé.'), options: ['时间', '时候', '小时'], answer: '时间' },
      { t: 'dialog', a: { who: '妈妈', whoVi: 'Mẹ', ...T('你吃早饭了吗？', 'Nǐ chī zǎofàn le ma?', 'Con ăn sáng chưa?') },
        options: ['我没吃。', '我没吃了。', '我不吃了早饭。'], answer: 0, explain: 'Phủ định việc chưa xảy ra: 没 + V, bỏ 了.' },
      { t: 'speak', ...T('我们包了五个粽子！', 'Wǒmen bāole wǔ ge zòngzi!', 'Chúng ta đã gói năm cái bánh chưng!') }
    ]
  },
  {
    n: 7, key: 'calligraphy', scene: 'street', date: '29 tháng Chạp', lessons: [14],
    title: 'Xin chữ ông đồ', zh: '求字', py: 'Qiú zì',
    story: 'Phố ông đồ đỏ rực giấy hồng điều. Ông đồ hỏi bạn có biết chữ Hán không. Hãy chứng tỏ tài năng và xin một chữ đẹp về treo nhà!',
    vocab: ['写', '字', '汉字', '汉语', '哪些', '都', '爱'],
    grammar: {
      title: '会 + động từ · 哪些 + danh từ',
      vi: '会 + V: biết (làm gì do học mà có). 哪些 hỏi "những … nào" (số nhiều). 都会 + V + 了: đều đã biết làm.',
      ex: [T('你会写哪些汉字？', 'Nǐ huì xiě nǎxiē Hànzì?', 'Bạn biết viết những chữ Hán nào?'),
        T('我们都会写了。', 'Wǒmen dōu huì xiě le.', 'Chúng tôi đều biết viết rồi.'),
        T('在这儿写你的汉语名字。', 'Zài zhèr xiě nǐ de Hànyǔ míngzi.', 'Viết tên tiếng Trung của bạn ở đây.')]
    },
    dialogue: [
      { who: '老先生', whoVi: 'Ông đồ', ...T('你会说汉语吗？', 'Nǐ huì shuō Hànyǔ ma?', 'Cháu biết nói tiếng Trung không?') },
      { me: true, ...T('会！我会说汉语，也会写汉字。', 'Huì! Wǒ huì shuō Hànyǔ, yě huì xiě Hànzì.', 'Có ạ! Cháu biết nói tiếng Trung, cũng biết viết chữ Hán.') },
      { who: '老先生', whoVi: 'Ông đồ', ...T('你会写哪些汉字？', 'Nǐ huì xiě nǎxiē Hànzì?', 'Cháu biết viết những chữ nào?') },
      { me: true, ...T('我会写“人、口、大、小”。', 'Wǒ huì xiě "rén, kǒu, dà, xiǎo".', 'Cháu biết viết "nhân, khẩu, đại, tiểu".') },
      { who: '老先生', whoVi: 'Ông đồ', ...T('很好！你要哪个字？', 'Hěn hǎo! Nǐ yào nǎge zì?', 'Giỏi lắm! Cháu muốn xin chữ nào?') },
      { me: true, ...T('我要“福”字。我爱这个字！', 'Wǒ yào "fú" zì. Wǒ ài zhège zì!', 'Cháu xin chữ "Phúc". Cháu rất thích chữ này!') }
    ],
    props: [{ e: '📜', x: 30, y: 30 }, { e: '🖌️', x: 50, y: 76 }, { e: '📜', x: 70, y: 30 }],
    finale: 'fu',
    tasks: [
      { t: 'scene', steps: [T('我要“福”字。', 'Wǒ yào "fú" zì.', 'Tôi xin chữ "Phúc".'), T('我要“春”字。', 'Wǒ yào "chūn" zì.', 'Tôi xin chữ "Xuân".')], answers: ['fu', 'chun'],
        targets: [{ id: 'xi', big: '喜', zh: '喜', py: 'xǐ', vi: 'hỷ', x: 22, y: 50 }, { id: 'fu', big: '福', zh: '福', py: 'fú', vi: 'phúc', x: 42, y: 50 }, { id: 'chun', big: '春', zh: '春', py: 'chūn', vi: 'xuân', x: 62, y: 50 }, { id: 'an', big: '安', zh: '安', py: 'ān', vi: 'an', x: 82, y: 50 }] },
      { t: 'fill', ...T('你会写___汉字？', 'Nǐ huì xiě nǎxiē Hànzì?', 'Bạn biết viết những chữ Hán nào?'), options: ['哪些', '哪儿', '谁'], answer: '哪些' },
      { t: 'pic', img: 'classroom', q: 'Trong lớp tiếng Trung: câu nào đúng?', options: ['有的学生在看书，有的学生在写汉字。', '有的学生在睡觉，有的学生在看电视。', '有些学生在做饭，有些学生在听歌。'], answer: 0, py: 'Yǒude xuésheng zài kàn shū, yǒude xuésheng zài xiě Hànzì.' },
      { t: 'char', q: 'Chọn chữ "xiě – viết"', py: 'xiě', options: ['写', '与', '马'], answer: '写' },
      { t: 'char', q: 'Chọn chữ "zì – chữ"', py: 'zì', options: ['子', '字', '学'], answer: '字' },
      { t: 'char', q: 'Chọn chữ "Hàn" trong 汉语 (tiếng Trung)', py: 'Hàn', options: ['没', '汗', '汉'], answer: '汉' },
      { t: 'order', tiles: ['你们', '都', '会', '写', '哪些', '汉字', '了'], answer: '你们都会写哪些汉字了？', py: 'Nǐmen dōu huì xiě nǎxiē Hànzì le?', vi: 'Các bạn đều đã biết viết những chữ Hán nào rồi?' },
      { t: 'dialog', a: { who: '王老师', whoVi: 'Cô Vương', ...T('你们会写汉字了吗？', 'Nǐmen huì xiě Hànzì le ma?', 'Các em biết viết chữ Hán chưa?') },
        options: ['我们都会写了。', '我们会都写了。', '我们都写会了。'], answer: 0, explain: '都 đứng ngay sau chủ ngữ, trước 会 + động từ.' },
      { t: 'speak', ...T('我会说汉语，也会写汉字。', 'Wǒ huì shuō Hànyǔ, yě huì xiě Hànzì.', 'Tôi biết nói tiếng Trung, cũng biết viết chữ Hán.') }
    ]
  },
  {
    n: 8, key: 'decorate', scene: 'living', date: '30 Tết (sáng)', lessons: [15, 14],
    title: 'Trang trí nhà đón xuân', zh: '布置新年', py: 'Bùzhì xīnnián',
    story: 'Sáng 30 Tết, chị và bạn treo lì xì, đèn lồng lên cây mai, cây đào và bày mâm ngũ quả. Nhà mình sắp rực rỡ rồi!',
    vocab: ['爱', '哪个', '有的', '它们', '还', '都'],
    grammar: {
      title: 'Ôn: 有的……，有的…… · ……，还…… · 它们',
      vi: 'Kết hợp các mẫu đã học để miêu tả đồ vật: có cái thế này, có cái thế kia; …, lại còn…; dùng 它们 thay cho đồ vật số nhiều.',
      ex: [T('有的花是红色的，有的花是黄色的。', 'Yǒude huā shì hóngsè de, yǒude huā shì huángsè de.', 'Có hoa màu đỏ, có hoa màu vàng.'),
        T('这些花很好看，它们还很香。', 'Zhèxiē huā hěn hǎokàn, tāmen hái hěn xiāng.', 'Những bông hoa này rất đẹp, lại còn thơm.'),
        T('我爱桃花，也爱梅花。', 'Wǒ ài táohuā, yě ài méihuā.', 'Tôi yêu hoa đào, cũng yêu hoa mai.')]
    },
    dialogue: [
      { who: '姐姐', whoVi: 'Chị gái', ...T('你看，这些花都很漂亮！', 'Nǐ kàn, zhèxiē huā dōu hěn piàoliang!', 'Em xem, mấy bông hoa này đều đẹp quá!') },
      { me: true, ...T('有的花是红色的，有的花是黄色的。', 'Yǒude huā shì hóngsè de, yǒude huā shì huángsè de.', 'Có hoa màu đỏ, có hoa màu vàng.') },
      { who: '姐姐', whoVi: 'Chị gái', ...T('你爱哪个？桃花还是梅花？', 'Nǐ ài nǎge? Táohuā háishi méihuā?', 'Em thích cái nào? Hoa đào hay hoa mai?') },
      { me: true, ...T('我爱桃花，也爱梅花！', 'Wǒ ài táohuā, yě ài méihuā!', 'Em thích hoa đào, cũng thích hoa mai!') },
      { who: '姐姐', whoVi: 'Chị gái', ...T('我们挂红包和灯笼吧，它们都很好看。', 'Wǒmen guà hóngbāo hé dēnglong ba, tāmen dōu hěn hǎokàn.', 'Mình treo lì xì và đèn lồng nhé, chúng đều đẹp lắm.') }
    ],
    props: [{ e: '🧧', x: 22, y: 34 }, { e: '🏮', x: 30, y: 26 }, { e: '🧧', x: 74, y: 34 }, { e: '🏮', x: 82, y: 26 }, { e: '🍊', x: 50, y: 66 }],
    finale: 'decorate',
    tasks: [
      { t: 'scene', steps: [T('挂红包！', 'Guà hóngbāo!', 'Treo bao lì xì!'), T('挂灯笼！', 'Guà dēnglong!', 'Treo đèn lồng!'), T('放水果！', 'Fàng shuǐguǒ!', 'Bày hoa quả!')], answers: ['lixi', 'lantern', 'fruit'],
        targets: [{ id: 'lantern', e: '🏮', zh: '灯笼', py: 'dēnglong', vi: 'đèn lồng', x: 20, y: 60 }, { id: 'tea', e: '🍵', zh: '茶', py: 'chá', vi: 'trà', x: 38, y: 64 }, { id: 'lixi', e: '🧧', zh: '红包', py: 'hóngbāo', vi: 'lì xì', x: 60, y: 60 }, { id: 'fruit', e: '🍊', zh: '水果', py: 'shuǐguǒ', vi: 'hoa quả', x: 80, y: 64 }] },
      { t: 'fill', ...T('这些花很好看，___还很香。', 'Zhèxiē huā hěn hǎokàn, tāmen hái hěn xiāng.', 'Những bông hoa này rất đẹp, lại còn thơm.'), options: ['它们', '他们', '她们'], answer: '它们' },
      { t: 'fill', ...T('___花是红色的，有的花是黄色的。', 'Yǒude huā shì hóngsè de, yǒude huā shì huángsè de.', 'Có hoa màu đỏ, có hoa màu vàng.'), options: ['有的', '哪个', '都'], answer: '有的' },
      { t: 'order', tiles: ['我', '爱', '桃花', '也', '爱', '梅花'], answer: '我爱桃花，也爱梅花。', py: 'Wǒ ài táohuā, yě ài méihuā.', vi: 'Tôi yêu hoa đào, cũng yêu hoa mai.' },
      { t: 'fill', ...T('你爱___？这个还是那个？', 'Nǐ ài nǎge? Zhège háishi nàge?', 'Bạn thích cái nào? Cái này hay cái kia?'), options: ['哪个', '哪些', '几个'], answer: '哪个' },
      { t: 'dialog', a: { who: '姐姐', whoVi: 'Chị gái', ...T('这些灯笼怎么样？', 'Zhèxiē dēnglong zěnmeyàng?', 'Mấy cái đèn lồng này thế nào?') },
        options: ['它们都很好看，还很便宜。', '它们好看都很。', '他们都很好看，还很便宜。'], answer: 0, explain: 'Đèn lồng là đồ vật nên dùng 它们; 都 đứng trước 很 + tính từ.' },
      { t: 'speak', ...T('有的花是红色的，有的花是黄色的。', 'Yǒude huā shì hóngsè de, yǒude huā shì huángsè de.', 'Có hoa màu đỏ, có hoa màu vàng.') }
    ]
  },
  {
    n: 9, key: 'eve', scene: 'night', date: 'Đêm giao thừa', lessons: [14, 15],
    title: 'Đêm giao thừa sum họp', zh: '除夕团圆', py: 'Chúxī tuányuán',
    story: 'Đêm 30, cả nhà quây quần. Mọi người kể chuyện học hành, nơi ở và cùng chờ pháo hoa lúc giao thừa.',
    vocab: ['明年', '去年', '上学', '中学', '小学', '中学生', '小学生', '家人', '住', '时间'],
    grammar: {
      title: '上 + 小学/中学 · 住在 + nơi chốn · 时间 và 时候',
      vi: '上小学/上中学/上大学: vào học cấp… 住在 + địa điểm: sống ở đâu (lâu dài). 时间 = khoảng thời gian (有时间: rảnh); 时候 = lúc, khi (……的时候).',
      ex: [T('明年女儿上中学。', 'Míngnián nǚ\'ér shàng zhōngxué.', 'Năm sau con gái vào trung học.'),
        T('我妹妹住在北京。', 'Wǒ mèimei zhù zài Běijīng.', 'Em gái tôi sống ở Bắc Kinh.'),
        T('我下课的时候给你打电话。', 'Wǒ xiàkè de shíhou gěi nǐ dǎ diànhuà.', 'Lúc tan học tôi gọi điện cho bạn.')]
    },
    dialogue: [
      { who: '爸爸', whoVi: 'Bố', ...T('明年你上中学了！', 'Míngnián nǐ shàng zhōngxué le!', 'Năm sau con lên trung học rồi!') },
      { me: true, ...T('对！弟弟也上小学了。', 'Duì! Dìdi yě shàng xiǎoxué le.', 'Vâng! Em trai cũng vào tiểu học rồi.') },
      { who: '妈妈', whoVi: 'Mẹ', ...T('我们家有了一个中学生，还有了一个小学生！', 'Wǒmen jiā yǒule yí ge zhōngxuéshēng, hái yǒule yí ge xiǎoxuéshēng!', 'Nhà mình có một học sinh trung học, lại có thêm một học sinh tiểu học!') },
      { who: '叔叔', whoVi: 'Chú', ...T('去年我住在西安，今年我和家人都住在这儿。', 'Qùnián wǒ zhù zài Xī\'ān, jīnnián wǒ hé jiārén dōu zhù zài zhèr.', 'Năm ngoái chú sống ở Tây An, năm nay chú và gia đình đều sống ở đây.') },
      { who: '奶奶', whoVi: 'Bà', ...T('太晚了！还有一点儿时间，我们看烟花吧！', 'Tài wǎn le! Hái yǒu yìdiǎnr shíjiān, wǒmen kàn yānhuā ba!', 'Muộn lắm rồi! Còn chút thời gian nữa, cả nhà mình xem pháo hoa nào!') }
    ],
    props: [{ e: '🎆', x: 20, y: 14 }, { e: '🎇', x: 40, y: 10 }, { e: '🎆', x: 62, y: 14 }, { e: '🎇', x: 82, y: 10 }],
    finale: 'fireworks',
    tasks: [
      { t: 'scene', steps: [T('给奶奶一杯茶。', 'Gěi nǎinai yì bēi chá.', 'Mời bà một chén trà.'), T('给弟弟一个红包。', 'Gěi dìdi yí ge hóngbāo.', 'Cho em trai một bao lì xì.'), T('给爸爸一个苹果。', 'Gěi bàba yí ge píngguǒ.', 'Đưa bố một quả táo.')], answers: ['nainai', 'didi', 'baba'],
        targets: [{ id: 'baba', e: '👨', zh: '爸爸', py: 'bàba', vi: 'bố', x: 20, y: 60 }, { id: 'nainai', e: '👵', zh: '奶奶', py: 'nǎinai', vi: 'bà', x: 40, y: 60 }, { id: 'didi', e: '👦', zh: '弟弟', py: 'dìdi', vi: 'em trai', x: 60, y: 62 }, { id: 'mama', e: '👩', zh: '妈妈', py: 'māma', vi: 'mẹ', x: 80, y: 60 }] },
      { t: 'fill', ...T('明年我弟弟___小学。', 'Míngnián wǒ dìdi shàng xiǎoxué.', 'Năm sau em trai tôi vào tiểu học.'), options: ['上', '住', '写'], answer: '上' },
      { t: 'fill', ...T('我哥哥___在北京。', 'Wǒ gēge zhù zài Běijīng.', 'Anh trai tôi sống ở Bắc Kinh.'), options: ['住', '上', '接'], answer: '住' },
      { t: 'fill', ...T('你今天有___吗？', 'Nǐ jīntiān yǒu shíjiān ma?', 'Hôm nay bạn có rảnh không?'), options: ['时间', '时候'], answer: '时间' },
      { t: 'fill', ...T('我下课的___给你打电话。', 'Wǒ xiàkè de shíhou gěi nǐ dǎ diànhuà.', 'Lúc tan học tôi gọi điện cho bạn.'), options: ['时候', '时间'], answer: '时候' },
      { t: 'pic', img: 'family', q: 'Bức ảnh cả nhà. Những người trong ảnh là…', options: ['家人', '男朋友', '小学'], answer: 0, py: 'jiārén – người nhà' },
      { t: 'mcq', q: '"Học sinh tiểu học" là gì?', options: ['小学生', '中学生', '大学生'], answer: 0 },
      { t: 'order', tiles: ['明年', '女儿', '上', '中学'], answer: '明年女儿上中学。', py: 'Míngnián nǚ\'ér shàng zhōngxué.', vi: 'Năm sau con gái vào trung học.' },
      { t: 'dialog', a: { who: '叔叔', whoVi: 'Chú', ...T('你住在哪儿？', 'Nǐ zhù zài nǎr?', 'Cháu sống ở đâu?') },
        options: ['我住在河内。', '我在住河内。', '我住河内在。'], answer: 0, explain: 'Cấu trúc: Ai + 住在 + địa điểm.' },
      { t: 'speak', ...T('明年我上中学！', 'Míngnián wǒ shàng zhōngxué!', 'Năm sau tôi vào trung học!') }
    ]
  },
  {
    n: 10, key: 'mung1', scene: 'courtyard', date: 'Mùng Một Tết', lessons: [14, 15], boss: true,
    title: 'Mùng Một: chúc Tết, nhận lì xì', zh: '拜年拿红包', py: 'Bàinián ná hóngbāo',
    story: 'Ải tổng ôn! Sáng mùng Một, bạn chúc Tết ông bà, cô chú và nhận lì xì. Cả nhà bàn chuyện năm nay đi du lịch ở đâu.',
    vocab: ['去年', '年', '好玩儿', '男朋友', '西安', '北京', '大兴机场', '那', '接'],
    grammar: {
      title: 'Tổng ôn bài 14 & 15',
      vi: 'Động từ + 了 (đã làm) · 没 + V · 都 · 有的/有些 · ……，也/还…… · 那 (vậy thì) · 要 + thời lượng · 住在 · 早不早?',
      ex: [T('去年我和男朋友去了西安。', 'Qùnián wǒ hé nánpéngyou qùle Xī\'ān.', 'Năm ngoái tôi và bạn trai đã đi Tây An.'),
        T('前几年我去了西安，非常好玩儿。', 'Qián jǐ nián wǒ qùle Xī\'ān, fēicháng hǎowánr.', 'Mấy năm trước tôi đi Tây An, rất vui.'),
        T('A：我明天有时间。B：那我们明天见。', 'A: Wǒ míngtiān yǒu shíjiān. B: Nà wǒmen míngtiān jiàn.', 'A: Mai mình rảnh. B: Vậy mai gặp nhé.')]
    },
    dialogue: [
      { me: true, ...T('爷爷奶奶，新年好！', 'Yéye nǎinai, xīnnián hǎo!', 'Cháu chúc ông bà năm mới vui vẻ!') },
      { who: '爷爷', whoVi: 'Ông', ...T('新年好！这是你的红包。', 'Xīnnián hǎo! Zhè shì nǐ de hóngbāo.', 'Chúc mừng năm mới! Đây là lì xì của cháu.') },
      { who: '姑姑', whoVi: 'Cô', ...T('去年我和男朋友去了西安，非常好玩儿。', 'Qùnián wǒ hé nánpéngyou qùle Xī\'ān, fēicháng hǎowánr.', 'Năm ngoái cô và bạn trai đi Tây An, vui lắm.') },
      { who: '姑姑', whoVi: 'Cô', ...T('今年你想去哪儿？', 'Jīnnián nǐ xiǎng qù nǎr?', 'Năm nay cháu muốn đi đâu?') },
      { me: true, ...T('我想坐飞机去北京！', 'Wǒ xiǎng zuò fēijī qù Běijīng!', 'Cháu muốn đi máy bay đến Bắc Kinh!') },
      { who: '姑姑', whoVi: 'Cô', ...T('那我们一起去！我们在大兴机场见！', 'Nà wǒmen yìqǐ qù! Wǒmen zài Dàxīng Jīchǎng jiàn!', 'Vậy mình cùng đi! Hẹn gặp ở sân bay Đại Hưng!') }
    ],
    props: [{ e: '🧧', x: 15, y: 20 }, { e: '🧧', x: 35, y: 12 }, { e: '🧧', x: 55, y: 18 }, { e: '🧧', x: 75, y: 12 }, { e: '🧧', x: 90, y: 22 }],
    finale: 'lixi',
    tasks: [
      { t: 'scene', steps: [T('接爷爷的红包。', 'Jiē yéye de hóngbāo.', 'Nhận lì xì của ông.'), T('接姑姑的红包。', 'Jiē gūgu de hóngbāo.', 'Nhận lì xì của cô.'), T('接奶奶的红包。', 'Jiē nǎinai de hóngbāo.', 'Nhận lì xì của bà.')], answers: ['yeye', 'gugu', 'nainai'],
        targets: [{ id: 'yeye', e: '👴', zh: '爷爷', py: 'yéye', vi: 'ông', x: 22, y: 60 }, { id: 'nainai', e: '👵', zh: '奶奶', py: 'nǎinai', vi: 'bà', x: 42, y: 60 }, { id: 'gugu', e: '👩', zh: '姑姑', py: 'gūgu', vi: 'cô', x: 62, y: 60 }, { id: 'didi', e: '👦', zh: '弟弟', py: 'dìdi', vi: 'em trai', x: 82, y: 62 }] },
      { t: 'fill', ...T('去年我和男朋友去___西安。', 'Qùnián wǒ hé nánpéngyou qùle Xī\'ān.', 'Năm ngoái tôi và bạn trai đã đi Tây An.'), options: ['了', '没', '都'], answer: '了' },
      { t: 'dialog', a: { who: '朋友', whoVi: 'Bạn', ...T('我明天有时间。', 'Wǒ míngtiān yǒu shíjiān.', 'Mai mình rảnh.') },
        options: ['那我们明天见。', '哪我们明天见。', '我们都明天见了。'], answer: 0, explain: '那 (nà, thanh 4) = vậy thì; 哪 (nǎ, thanh 3) là từ để hỏi.' },
      { t: 'fill', ...T('北京非常漂亮，___很好玩儿。', 'Běijīng fēicháng piàoliang, yě hěn hǎowánr.', 'Bắc Kinh rất đẹp, cũng rất vui.'), options: ['也', '没', '哪'], answer: '也' },
      { t: 'pic', img: 'xian', q: 'Năm ngoái cô đi xem tượng binh mã. Cô đã đi đâu?', options: ['西安', '北京', '大兴机场'], answer: 0, py: 'Xī\'ān' },
      { t: 'pic', img: 'cafe', q: 'Ở quán cà phê: câu nào đúng?', options: ['有的人在喝咖啡，有的人在玩手机。', '有的人在做饭，有的人在看电视。', '有的人在写汉字，有的人在开车。'], answer: 0, py: 'Yǒude rén zài hē kāfēi, yǒude rén zài wán shǒujī.' },
      { t: 'order', tiles: ['我', '想', '坐', '飞机', '去', '北京'], answer: '我想坐飞机去北京。', py: 'Wǒ xiǎng zuò fēijī qù Běijīng.', vi: 'Tôi muốn đi máy bay đến Bắc Kinh.' },
      { t: 'dialog', a: { who: '李文', whoVi: 'Lý Văn', ...T('你们都想去哪儿？', 'Nǐmen dōu xiǎng qù nǎr?', 'Các bạn đều muốn đi đâu?') },
        options: ['我们都想去北京。', '我们去北京都想。', '都我们想去北京。'], answer: 0, explain: '都 đứng sau chủ ngữ, trước động từ.' },
      { t: 'mcq', q: 'Câu nào nghĩa là "Có người thích uống trà, có người thích uống cà phê"?', options: ['有的人喜欢喝茶，有的人喜欢喝咖啡。', '有的人喜欢喝茶，都人喜欢喝咖啡。', '有人的喜欢喝茶，有人的喜欢喝咖啡。'], answer: 0 },
      { t: 'dialog', a: { who: '王一飞', whoVi: 'Vương Nhất Phi', ...T('你们的飞机到北京要几个小时？', 'Nǐmen de fēijī dào Běijīng yào jǐ ge xiǎoshí?', 'Máy bay của các em đến Bắc Kinh mất mấy tiếng?') },
        options: ['要九个小时。', '九点了。', '我九岁。'], answer: 0, explain: 'Hỏi "mấy tiếng" (thời lượng) thì trả lời 几个小时, không phải mấy giờ (几点).' },
      { t: 'fill', ...T('我们星期日早上八点到大兴机场，早___早？', 'Wǒmen Xīngqīrì zǎoshang bā diǎn dào Dàxīng Jīchǎng, zǎo bu zǎo?', 'Chủ nhật 8 giờ sáng tụi em đến sân bay Đại Hưng, có sớm không?'), options: ['不', '没', '了'], answer: '不' },
      { t: 'speak', ...T('爷爷奶奶，新年好！', 'Yéye nǎinai, xīnnián hǎo!', 'Cháu chúc ông bà năm mới!') }
    ]
  }
];
