// Nội dung: HSK2 Bài 11, 12, 13 (từ vựng lấy chung với game "Một tuần ở Bắc Kinh").
window.VOCAB = {
  // Bài 11
  '头': ['tóu', 'đầu', 11], '疼': ['téng', 'đau', 11], '经常': ['jīngcháng', 'thường xuyên', 11], '动': ['dòng', 'cử động', 11],
  '着': ['zhe', 'trợ từ: đang (trạng thái kéo dài)', 11], '路上': ['lùshang', 'trên đường', 11], '慢': ['màn', 'chậm', 11],
  '进': ['jìn', 'vào', 11], '药': ['yào', 'thuốc', 11], '身体': ['shēntǐ', 'cơ thể, sức khỏe', 11], '时': ['shí', 'lúc, khi', 11],
  '最': ['zuì', 'nhất', 11], '药店': ['yàodiàn', 'hiệu thuốc', 11],
  // Bài 12
  '事情': ['shìqing', 'việc, chuyện', 12], '晴': ['qíng', '(trời) nắng', 12], '正': ['zhèng', 'đang', 12], '外面': ['wàimiàn', 'bên ngoài', 12],
  '阴': ['yīn', 'âm u', 12], '从小': ['cóngxiǎo', 'từ nhỏ', 12], '地铁': ['dìtiě', 'tàu điện ngầm', 12], '楼': ['lóu', 'tòa nhà, tầng lầu', 12],
  '站': ['zhàn', 'trạm, ga', 12], '小时候': ['xiǎoshíhou', 'lúc nhỏ', 12], '好': ['hǎo', 'rất, quá (nhấn mạnh)', 12], '比': ['bǐ', 'hơn (so sánh)', 12],
  // Bài 13
  '新年': ['xīnnián', 'năm mới', 13], '教': ['jiāo', 'dạy', 13], '花': ['huā', 'hoa', 13], '希望': ['xīwàng', 'hy vọng', 13],
  '上面': ['shàngmiàn', 'mặt trên, phía trên', 13], '洗手间': ['xǐshǒujiān', 'nhà vệ sinh', 13], '里面': ['lǐmiàn', 'bên trong', 13],
  '笔': ['bǐ', 'nét (chữ)', 13], '可能': ['kěnéng', 'có thể, có lẽ', 13], '上网': ['shàngwǎng', 'lên mạng', 13], '那样': ['nàyàng', 'như vậy', 13],
  '告诉': ['gàosu', 'bảo, nói cho biết', 13], '班': ['bān', 'lớp', 13]
};
// Từ phụ trợ (đã học ở bài trước hoặc cần để hiểu tình huống)
window.EXTRA = {
  '医院': ['yīyuàn', 'bệnh viện'], '医生': ['yīshēng', 'bác sĩ'], '舒服': ['shūfu', 'dễ chịu, khỏe'], '休息': ['xiūxi', 'nghỉ ngơi'],
  '手': ['shǒu', 'tay'], '眼睛': ['yǎnjing', 'mắt'], '雪': ['xuě', 'tuyết'], '冷': ['lěng', 'lạnh'], '热': ['rè', 'nóng'],
  '快': ['kuài', 'nhanh'], '高': ['gāo', 'cao'], '早': ['zǎo', 'sớm'], '贵': ['guì', 'đắt'], '便宜': ['piányi', 'rẻ'],
  '奶茶': ['nǎichá', 'trà sữa'], '书': ['shū', 'sách'], '手机': ['shǒujī', 'điện thoại'], '本子': ['běnzi', 'quyển vở'],
  '咖啡杯': ['kāfēibēi', 'cốc cà phê'], '书包': ['shūbāo', 'cặp sách'], '桌子': ['zhuōzi', 'cái bàn'], '椅子': ['yǐzi', 'cái ghế'],
  '衣服': ['yīfu', 'quần áo'], '穿': ['chuān', 'mặc'], '拿': ['ná', 'cầm'], '坐': ['zuò', 'ngồi; đi (xe)'], '站着': ['zhànzhe', 'đang đứng'],
  '下车': ['xià chē', 'xuống xe'], '下雪': ['xià xuě', 'tuyết rơi'], '下雨': ['xià yǔ', 'mưa'], '跑步': ['pǎobù', 'chạy bộ'],
  '礼物': ['lǐwù', 'quà'], '漂亮': ['piàoliang', 'đẹp'], '送给': ['sòng gěi', 'tặng cho'], '一点儿': ['yìdiǎnr', 'một chút'],
  '多了': ['duō le', 'hơn nhiều'], '没有': ['méiyǒu', 'không… bằng'], '那么': ['nàme', 'như thế'], '羽绒服': ['yǔróngfú', 'áo phao'],
  '大衣': ['dàyī', 'áo khoác dạ'], '雨伞': ['yǔsǎn', 'ô, dù'], '感冒药': ['gǎnmàoyào', 'thuốc cảm'], '头疼药': ['tóuténgyào', 'thuốc đau đầu'],
  '眼药水': ['yǎnyàoshuǐ', 'thuốc nhỏ mắt'], '维生素': ['wéishēngsù', 'vitamin'], '块': ['kuài', 'đồng (tệ)'], '厘米': ['límǐ', 'xăng-ti-mét']
};
// Tranh minh hoạ lấy từ bài giảng (thư mục img/)
window.IMG = {
  '头': 'headache', '疼': 'pain', '药': 'medicine', '经常': 'running', '着': 'eating', '身体': 'sick', '慢': 'grandparun',
  '进': 'door', '路上': 'taxi', '药店': 'medicine', '最': 'class',
  '晴': 'sunny', '阴': 'cloudy', '正': 'snow', '外面': 'rain', '地铁': 'subway', '站': 'station', '楼': 'building', '小时候': 'mombaby',
  '比': 'girlrun', '事情': 'busy', '从小': 'football',
  '新年': 'newyear', '花': 'flowers', '洗手间': 'toilet', '可能': 'sneeze', '上网': 'internet', '班': 'class', '希望': 'snowman', '教': 'bookread'
};
// Tranh đủ rõ nghĩa để dùng làm thẻ ghép đôi trong trò chơi
window.IMG_OK = new Set(['头', '疼', '药', '进', '慢', '晴', '阴', '地铁', '站', '楼', '新年', '花', '洗手间', '上网', '班']);

// Câu điền chỗ trống theo bài. a = đáp án, o = các lựa chọn (gồm cả đáp án).
window.FILL = {
  11: [
    { zh: '我今天___疼，想去看医生。', a: '头', o: ['头', '最', '着'], vi: 'Hôm nay tôi đau đầu, muốn đi khám.' },
    { zh: '教室的门开___。', a: '着', o: ['着', '最', '时'], vi: 'Cửa lớp đang mở.' },
    { zh: '妈妈手里拿___奶茶。', a: '着', o: ['着', '最', '进'], vi: 'Mẹ đang cầm cốc trà sữa.' },
    { zh: '你们班谁说中文说得___好？', a: '最', o: ['最', '着', '慢'], vi: 'Lớp các bạn ai nói tiếng Trung giỏi nhất?' },
    { zh: '这附近有___吗？我要买点儿药。', a: '药店', o: ['药店', '路上', '身体'], vi: 'Gần đây có hiệu thuốc không? Tôi cần mua thuốc.' },
    { zh: '你___几点起床？', a: '经常', o: ['经常', '最', '慢'], vi: 'Bạn thường mấy giờ dậy?' },
    { zh: '医生，我的手不能___了。', a: '动', o: ['动', '进', '疼'], vi: 'Bác sĩ ơi, tay tôi không cử động được nữa.' },
    { zh: '老师在吗？请___！', a: '进', o: ['进', '慢', '动'], vi: 'Cô có ở đó không? Mời vào!' },
    { zh: '你___点儿走，路上小心。', a: '慢', o: ['慢', '最', '进'], vi: 'Bạn đi chậm thôi, trên đường cẩn thận nhé.' },
    { zh: '吃饭___，不要看手机。', a: '时', o: ['时', '着', '最'], vi: 'Lúc ăn cơm đừng xem điện thoại.' },
    { zh: '多运动，___才会好。', a: '身体', o: ['身体', '药店', '路上'], vi: 'Vận động nhiều thì sức khỏe mới tốt.' },
    { zh: '我头很疼，要吃___。', a: '药', o: ['药', '花', '站'], vi: 'Tôi đau đầu quá, phải uống thuốc.' }
  ],
  12: [
    { zh: '外面___下着雪呢！', a: '正', o: ['正', '最', '比'], vi: 'Bên ngoài đang có tuyết rơi!' },
    { zh: '今天不是晴天，是___天。', a: '阴', o: ['阴', '楼', '站'], vi: 'Hôm nay không nắng, trời âm u.' },
    { zh: '明天是___天，不会下雨。', a: '晴', o: ['晴', '阴', '楼'], vi: 'Mai trời nắng, không mưa đâu.' },
    { zh: '坐地铁___坐公交车快得多。', a: '比', o: ['比', '没', '正'], vi: 'Đi tàu điện ngầm nhanh hơn xe buýt nhiều.' },
    { zh: '我家附近有一个地铁___。', a: '站', o: ['站', '楼', '晴'], vi: 'Gần nhà tôi có một ga tàu điện ngầm.' },
    { zh: '他住在那个___的十层。', a: '楼', o: ['楼', '站', '阴'], vi: 'Anh ấy sống ở tầng 10 tòa nhà kia.' },
    { zh: '我___就喜欢运动。', a: '从小', o: ['从小', '外面', '事情'], vi: 'Từ nhỏ tôi đã thích vận động.' },
    { zh: '今天___昨天那么冷。', a: '没有', o: ['没有', '比', '正'], vi: 'Hôm nay không lạnh bằng hôm qua.' },
    { zh: '你找我有什么___吗？', a: '事情', o: ['事情', '外面', '地铁'], vi: 'Bạn tìm tôi có việc gì không?' },
    { zh: '___，我经常去奶奶家玩儿。', a: '小时候', o: ['小时候', '从小', '外面'], vi: 'Lúc nhỏ tôi hay sang nhà bà chơi.' },
    { zh: '雪下得很大，别去___了。', a: '外面', o: ['外面', '事情', '地铁'], vi: 'Tuyết rơi to lắm, đừng ra ngoài nữa.' },
    { zh: '今天天气___冷啊！', a: '好', o: ['好', '比', '正'], vi: 'Hôm nay trời lạnh quá!' }
  ],
  13: [
    { zh: '我想送___妈妈一些花。', a: '给', o: ['给', '比', '着'], vi: 'Tôi muốn tặng mẹ ít hoa.' },
    { zh: '书在桌子___。', a: '上面', o: ['上面', '可能', '那样'], vi: 'Sách ở trên bàn.' },
    { zh: '你的本子在书包___。', a: '里面', o: ['里面', '希望', '告诉'], vi: 'Vở của bạn ở trong cặp.' },
    { zh: '请___我洗手间在哪儿。', a: '告诉', o: ['告诉', '希望', '可能'], vi: 'Làm ơn cho tôi biết nhà vệ sinh ở đâu.' },
    { zh: '王老师___我们中文。', a: '教', o: ['教', '告诉', '班'], vi: 'Cô Vương dạy chúng tôi tiếng Trung.' },
    { zh: '___明天是晴天。', a: '希望', o: ['希望', '那样', '上面'], vi: 'Hy vọng ngày mai trời nắng.' },
    { zh: '天___要下雨了。', a: '可能', o: ['可能', '希望', '告诉'], vi: 'Trời có lẽ sắp mưa rồi.' },
    { zh: '我经常___听歌、看电影。', a: '上网', o: ['上网', '上面', '里面'], vi: 'Tôi thường lên mạng nghe nhạc, xem phim.' },
    { zh: '你们___有多少学生？', a: '班', o: ['班', '笔', '花'], vi: 'Lớp các bạn có bao nhiêu học sinh?' },
    { zh: '"日"比"口"多一___。', a: '笔', o: ['笔', '班', '花'], vi: 'Chữ 日 nhiều hơn chữ 口 một nét.' },
    { zh: '请问，___在哪儿？', a: '洗手间', o: ['洗手间', '新年', '希望'], vi: 'Xin hỏi, nhà vệ sinh ở đâu?' },
    { zh: '___快乐！', a: '新年', o: ['新年', '希望', '上网'], vi: 'Chúc mừng năm mới!' },
    { zh: '姐姐比我大三___。', a: '岁', o: ['岁', '笔', '班'], vi: 'Chị lớn hơn tôi ba tuổi.' }
  ]
};

// Câu sắp xếp: chạm lần lượt các ô theo đúng thứ tự.
window.ORDER = {
  11: [
    { w: ['教室的', '门', '开', '着'], vi: 'Cửa lớp đang mở.' },
    { w: ['我', '有点儿', '头', '疼'], vi: 'Tôi hơi đau đầu.' },
    { w: ['在我们家', '爸爸', '最', '高'], vi: 'Ở nhà tôi, bố cao nhất.' },
    { w: ['他', '坐', '着', '看书'], vi: 'Anh ấy ngồi đọc sách.' },
    { w: ['电脑', '没', '开', '着'], vi: 'Máy tính không bật.' },
    { w: ['你', '经常', '去', '药店', '吗'], vi: 'Bạn có hay đi hiệu thuốc không?' }
  ],
  12: [
    { w: ['外面', '正', '下着雪', '呢'], vi: 'Bên ngoài đang có tuyết rơi.' },
    { w: ['坐地铁', '比', '坐公交车', '快得多'], vi: 'Đi tàu điện ngầm nhanh hơn xe buýt nhiều.' },
    { w: ['今天', '没有', '昨天', '那么冷'], vi: 'Hôm nay không lạnh bằng hôm qua.' },
    { w: ['他', '跑得', '比我', '快'], vi: 'Anh ấy chạy nhanh hơn tôi.' },
    { w: ['我', '从小', '就', '喜欢运动'], vi: 'Từ nhỏ tôi đã thích vận động.' },
    { w: ['我们', '在', '下一站', '下车'], vi: 'Chúng ta xuống ở ga sau.' }
  ],
  13: [
    { w: ['我', '想', '送给妈妈', '一些花'], vi: 'Tôi muốn tặng mẹ ít hoa.' },
    { w: ['姐姐', '比我', '大', '三岁'], vi: 'Chị lớn hơn tôi ba tuổi.' },
    { w: ['王老师', '教', '我们', '中文'], vi: 'Cô Vương dạy chúng tôi tiếng Trung.' },
    { w: ['书', '在', '桌子', '上面'], vi: 'Sách ở trên bàn.' },
    { w: ['今天', '比昨天', '冷', '一点儿'], vi: 'Hôm nay lạnh hơn hôm qua một chút.' },
    { w: ['希望', '你', '新年', '快乐'], vi: 'Chúc bạn năm mới vui vẻ.' }
  ]
};

// 13 chặng trên lộ trình. kind: words = học từ, snow = ném bóng tuyết, grammar = ngữ pháp, metro = tàu điện ngầm, rush = giờ cao điểm.
window.LESSONS = {
  11: { name: 'Bài 11 · Ốm ở Bắc Kinh', zh: '第十一课', color: '#e4572e', grammar: '着 (đang, trạng thái kéo dài) · 最 (nhất)' },
  12: { name: 'Bài 12 · Thời tiết & tàu điện', zh: '第十二课', color: '#1e6fd9', grammar: '正……呢 (đang) · 比 / 没有……那么 (so sánh)' },
  13: { name: 'Bài 13 · Năm mới', zh: '第十三课', color: '#c8102e', grammar: '送给 + người + vật · 比 + số lượng · 上面 / 里面' }
};
window.LEVELS = [
  { n: 1, lesson: 11, kind: 'words', title: 'Từ mới', icon: '📖' },
  { n: 2, lesson: 11, kind: 'snow', title: 'Ném bóng tuyết', icon: '❄️' },
  { n: 3, lesson: 11, kind: 'grammar', title: 'Ngữ pháp', icon: '✏️' },
  { n: 4, lesson: 11, kind: 'metro', title: 'Tàu điện ngầm', icon: '🚇' },
  { n: 5, lesson: 12, kind: 'words', title: 'Từ mới', icon: '📖' },
  { n: 6, lesson: 12, kind: 'snow', title: 'Ném bóng tuyết', icon: '❄️' },
  { n: 7, lesson: 12, kind: 'grammar', title: 'Ngữ pháp', icon: '✏️' },
  { n: 8, lesson: 12, kind: 'metro', title: 'Tàu điện ngầm', icon: '🚇' },
  { n: 9, lesson: 13, kind: 'words', title: 'Từ mới', icon: '📖' },
  { n: 10, lesson: 13, kind: 'snow', title: 'Ném bóng tuyết', icon: '❄️' },
  { n: 11, lesson: 13, kind: 'grammar', title: 'Ngữ pháp', icon: '✏️' },
  { n: 12, lesson: 13, kind: 'metro', title: 'Tàu điện ngầm', icon: '🚇' },
  { n: 13, lesson: 0, kind: 'rush', title: 'Giờ cao điểm', icon: '🏆' }
];

// 6 nhân vật vẽ sẵn để chọn nhanh (không cần màn tạo nhân vật dài).
window.PRESETS = [
  { name: 'Lan', gender: 'f', skin: 1, face: 'heart', hair: 'long', hairColor: 0, eyes: 'big', mouth: 'smile', outfit: 'parka', outfitColor: 3, headAcc: 'earmuffs', faceAcc: 'blush', handAcc: 'naicha', pet: 'none' },
  { name: 'Minh', gender: 'm', skin: 1, face: 'round', hair: 'short', hairColor: 0, eyes: 'round', mouth: 'grin', outfit: 'parka', outfitColor: 2, headAcc: 'beanie', faceAcc: 'none', handAcc: 'phone', pet: 'none' },
  { name: 'Mai', gender: 'f', skin: 0, face: 'oval', hair: 'ponytail', hairColor: 1, eyes: 'almond', mouth: 'grin', outfit: 'coat', outfitColor: 0, headAcc: 'none', faceAcc: 'none', handAcc: 'book', pet: 'none' },
  { name: 'Huy', gender: 'm', skin: 2, face: 'square', hair: 'spiky', hairColor: 0, eyes: 'smile', mouth: 'smile', outfit: 'hoodie', outfitColor: 4, headAcc: 'none', faceAcc: 'none', handAcc: 'none', pet: 'none' },
  { name: 'Ngọc', gender: 'f', skin: 1, face: 'round', hair: 'bob', hairColor: 3, eyes: 'big', mouth: 'smile', outfit: 'modern', outfitColor: 6, headAcc: 'beanie', faceAcc: 'glasses', handAcc: 'none', pet: 'none' },
  { name: 'Khang', gender: 'm', skin: 0, face: 'oval', hair: 'side', hairColor: 2, eyes: 'big', mouth: 'grin', outfit: 'coat', outfitColor: 7, headAcc: 'earmuffs', faceAcc: 'none', handAcc: 'umbrella', pet: 'none' }
];
