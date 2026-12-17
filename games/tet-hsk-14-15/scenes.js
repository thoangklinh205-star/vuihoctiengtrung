// Phông nền hoạt cảnh (SVG 1000x500). Đông Hồ được tạo bằng CSS (viền đen, giấy điệp).
(function () {
  const sky = (a, b) => `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect class="bg" width="1000" height="500" fill="url(#sk)"/>`;
  const cloud = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="40" ry="18"/><ellipse cx="30" cy="-10" rx="30" ry="20"/><ellipse cx="60" cy="0" rx="36" ry="16"/></g>`;
  const lantern = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><line x1="0" y1="-40" x2="0" y2="0" stroke="#5a3520" stroke-width="2"/><ellipse cx="0" cy="22" rx="20" ry="22" fill="#d7263d"/><rect x="-11" y="-2" width="22" height="6" fill="#f5c542"/><rect x="-11" y="40" width="22" height="6" fill="#f5c542"/><path d="M-5,46 v14 M0,46 v16 M5,46 v14" stroke="#f5c542" stroke-width="2"/></g>`;
  const blossom = (x, y, c) => `<g transform="translate(${x},${y})" fill="${c}">${[0, 72, 144, 216, 288].map(r => `<circle cx="0" cy="-6" r="5.5" transform="rotate(${r})"/>`).join('')}<circle r="3" fill="#fff6"/></g>`;
  const tree = (x, y, c, n) => { let s = `<path d="M${x},${y} C${x - 10},${y - 80} ${x + 20},${y - 120} ${x},${y - 190} M${x},${y - 100} C${x + 40},${y - 120} ${x + 70},${y - 140} ${x + 90},${y - 170} M${x},${y - 130} C${x - 40},${y - 150} ${x - 60},${y - 160} ${x - 85},${y - 190} M${x + 5},${y - 60} C${x - 30},${y - 70} ${x - 50},${y - 90} ${x - 70},${y - 100}" stroke="#5a3520" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    const pts = [[0, -190], [90, -170], [-85, -190], [-70, -100], [40, -125], [-40, -150], [60, -150], [20, -160], [-20, -175], [70, -165], [-60, -180], [10, -110], [-50, -95], [80, -140], [-30, -130]];
    pts.slice(0, n || 15).forEach(([dx, dy]) => s += blossom(x + dx, y + dy, c)); return s; };
  const ground = (c, y = 380) => `<rect class="bg" y="${y}" width="1000" height="${500 - y}" fill="${c}"/>`;
  const couplet = (x, y, txt) => `<g transform="translate(${x},${y})"><rect width="46" height="200" fill="#c8102e" stroke="#f5c542" stroke-width="3"/>${[...txt].map((ch, i) => `<text x="23" y="${38 + i * 44}" font-size="30" text-anchor="middle" fill="#f5c542" font-weight="bold">${ch}</text>`).join('')}</g>`;
  const house = (x, y, w, c) => `<g transform="translate(${x},${y})"><rect y="40" width="${w}" height="120" fill="${c}"/><path d="M-20,45 L${w / 2},-30 L${w + 20},45 Z" fill="#8f3b2b"/><rect x="${w / 2 - 25}" y="90" width="50" height="70" fill="#6b3b28"/><rect x="20" y="75" width="40" height="34" fill="#ffe8a3"/><rect x="${w - 60}" y="75" width="40" height="34" fill="#ffe8a3"/></g>`;

  window.SCENES = {
    station: () => sky('#bfe3ff', '#fff3d6') + cloud(120, 80, 1) + cloud(700, 60, .8) +
      `<rect class="bg" y="300" width="1000" height="200" fill="#d9c7a5"/><rect y="292" width="1000" height="14" fill="#8b6f4e"/>` +
      `<g><rect x="140" y="170" width="720" height="120" rx="16" fill="#2f6f5e"/><rect x="140" y="250" width="720" height="16" fill="#f5c542"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${170 + i * 112}" y="190" width="80" height="48" rx="6" fill="#cfefff"/>`).join('')}<circle cx="220" cy="296" r="16" fill="#333"/><circle cx="780" cy="296" r="16" fill="#333"/><text x="500" y="160" text-anchor="middle" font-size="28" font-weight="bold" fill="#c8102e">河内 → 顺化 🚂 火车站</text></g>` +
      lantern(80, 60) + lantern(920, 60) + `<rect x="0" y="380" width="1000" height="120" fill="#e8dcc2"/>`,
    airport: () => sky('#a8dcff', '#e9f7ff') + cloud(200, 90, 1.1) + cloud(760, 70, .9) +
      `<g transform="translate(560,90) rotate(-8)"><path d="M0,20 L180,10 Q200,12 180,24 L0,34 Z" fill="#fff" stroke="#9ab" stroke-width="2"/><path d="M80,18 L40,-30 L60,-30 L120,16 Z M80,30 L50,70 L70,70 L120,28 Z M10,20 L-10,-10 L5,-10 L30,20 Z" fill="#d7263d"/></g>` +
      `<rect class="bg" y="240" width="1000" height="140" fill="#dfe9f2"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 125 + 10}" y="250" width="110" height="110" fill="#a9d4f5" stroke="#7aa9cc" stroke-width="3"/>`).join('')}` +
      `<rect x="330" y="200" width="340" height="44" rx="8" fill="#1f2a44"/><text x="500" y="230" text-anchor="middle" font-size="24" fill="#f5c542" font-weight="bold">机场 · SÂN BAY · 到达 Arrivals</text>` + ground('#cfd8e0') + lantern(60, 50) + lantern(940, 50),
    house: () => `<rect class="bg" width="1000" height="500" fill="#f6e7c8"/><rect class="bg" y="0" width="1000" height="40" fill="#8f3b2b"/>` +
      `<rect x="80" y="90" width="160" height="120" fill="#bfe3ff" stroke="#6b3b28" stroke-width="10"/><line x1="160" y1="90" x2="160" y2="210" stroke="#6b3b28" stroke-width="6"/>` +
      `<rect x="420" y="70" width="160" height="110" fill="#fff8e7" stroke="#6b3b28" stroke-width="6"/><text x="500" y="145" text-anchor="middle" font-size="64" fill="#c8102e" font-weight="bold">家</text>` +
      `<rect x="760" y="90" width="160" height="120" fill="#bfe3ff" stroke="#6b3b28" stroke-width="10"/>` + ground('#c79a63', 360) + `<path d="M0,360 L1000,360" stroke="#8b5e34" stroke-width="6"/>` + `${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<line x1="${i * 100}" y1="360" x2="${i * 100 - 60}" y2="500" stroke="#b5885a" stroke-width="2"/>`).join('')}`,
    river: () => sky('#ffd9a8', '#fff1d6') + `<circle cx="820" cy="110" r="50" fill="#ffb347" opacity=".8"/>` + cloud(150, 80, .9) +
      `<path d="M0,250 Q250,210 500,240 T1000,230 L1000,500 L0,500 Z" fill="#7cb36a"/>` +
      `<path class="bg" d="M0,330 Q250,300 500,330 T1000,320 L1000,500 L0,500 Z" fill="#5aa9d6"/>${[0, 1, 2, 3].map(i => `<path d="M${80 + i * 240},${380 + (i % 2) * 40} q20,-10 40,0 t40,0" stroke="#d6f0ff" stroke-width="4" fill="none"/>`).join('')}` +
      `<g transform="translate(120,180)"><rect x="0" y="40" width="120" height="70" fill="#8f3b2b"/><rect x="10" y="20" width="100" height="24" fill="#c8102e"/><text x="60" y="38" text-anchor="middle" fill="#f5c542" font-size="18" font-weight="bold">灶君</text><path d="M30,40 v-30 M60,40 v-36 M90,40 v-30" stroke="#999" stroke-width="3"/><circle cx="30" cy="10" r="3" fill="#ff6b00"/><circle cx="60" cy="4" r="3" fill="#ff6b00"/><circle cx="90" cy="10" r="3" fill="#ff6b00"/></g>`,
    market: () => {
      // Sạp chợ Tết: mái bạt sọc có diềm, biển hiệu, hàng Tết bày trên quầy
      const wm = (x, y) => `<g transform="translate(${x},${y})"><ellipse rx="22" ry="17" fill="#2e8b3e"/><path d="M-16,-10 Q-6,0 -16,10 M-4,-16 Q6,0 -4,16 M10,-13 Q18,0 10,13" stroke="#1d5e28" stroke-width="3" fill="none"/></g>`;
      const wmCut = (x, y) => `<g transform="translate(${x},${y})"><path d="M-22,0 A22,17 0 0 0 22,0 Z" fill="#2e8b3e"/><path d="M-18,0 A18,13 0 0 0 18,0 Z" fill="#e8384f"/>${[-9, 0, 9].map(d => `<ellipse cx="${d}" cy="5" rx="1.4" ry="2.2" fill="#1b1410"/>`).join('')}</g>`;
      const banh = (x, y) => `<g transform="translate(${x},${y})"><rect x="-17" y="-17" width="34" height="34" fill="#3f8f3a"/><path d="M-17,-5 h34 M-17,5 h34 M-5,-17 v34 M5,-17 v34" stroke="#e9d9a6" stroke-width="2.4"/></g>`;
      const fruit = (x, y, c) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/><circle cx="${x - 3}" cy="${y - 3}" r="2.5" fill="#fff" opacity=".5"/>`;
      const kumquat = (x, y) => `<g transform="translate(${x},${y})"><path d="M-22,0 L22,0 L16,34 L-16,34 Z" fill="#b5462b"/><rect x="-24" y="-5" width="48" height="8" fill="#8f3b2b"/><path d="M0,0 V-30" stroke="#5a3520" stroke-width="4"/><ellipse cx="0" cy="-56" rx="38" ry="34" fill="#3d8b3d"/>${[[-20, -66], [4, -78], [22, -58], [-8, -48], [14, -40], [-26, -44], [26, -76], [-4, -62]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#ff9a1f"/>`).join('')}<rect x="10" y="-46" width="8" height="18" fill="#d7263d"/></g>`;
      const peach = (x, y, c) => `<g transform="translate(${x},${y})"><path d="M-14,0 L14,0 L10,26 L-10,26 Z" fill="#2f6f9e"/><path d="M0,0 C-6,-30 -24,-44 -36,-62 M0,0 C4,-34 18,-52 30,-66 M-2,-20 C10,-30 6,-50 0,-74" stroke="#5a3520" stroke-width="3" fill="none"/>${[[-36, -62], [30, -66], [0, -74], [-22, -44], [16, -46], [6, -58], [-12, -56], [24, -54]].map(([a, b]) => blossom(a, b, c)).join('')}</g>`;
      const scroll = (x, y, t) => `<g transform="translate(${x},${y})"><rect width="26" height="${t.length * 26 + 10}" fill="#c8102e" stroke="#f5c542" stroke-width="2"/>${[...t].map((ch, i) => `<text x="13" y="${24 + i * 26}" font-size="20" text-anchor="middle" fill="#f5c542" font-weight="bold">${ch}</text>`).join('')}</g>`;
      const env = (x, y) => `<g transform="translate(${x},${y})"><rect width="20" height="28" rx="2" fill="#d7263d" stroke="#f5c542" stroke-width="1.5"/><circle cx="10" cy="12" r="5" fill="#f5c542"/></g>`;
      const stall = (x, w, c1, c2, sign, goods) => {
        const n = Math.round(w / 30), sw = w / n;
        return `<g transform="translate(${x},0)">` +
          `<rect x="8" y="150" width="10" height="200" fill="#6b3b28"/><rect x="${w - 18}" y="150" width="10" height="200" fill="#6b3b28"/>` +
          `<rect x="6" y="150" width="${w - 12}" height="120" fill="#fff4dc" opacity=".55"/>` +
          `<path d="M-10,150 L20,96 L${w - 20},96 L${w + 10},150 Z" fill="${c1}"/>` +
          [...Array(n)].map((_, i) => i % 2 ? '' : `<path d="M${-10 + i * (w + 20) / n},150 L${20 + i * (w - 40) / n},96 L${20 + (i + 1) * (w - 40) / n},96 L${-10 + (i + 1) * (w + 20) / n},150 Z" fill="${c2}"/>`).join('') +
          `<path d="M-10,150 ${[...Array(n)].map((_, i) => `q${(w + 20) / n / 2},22 ${(w + 20) / n},0`).join(' ')}" fill="${c1}"/>` +
          [...Array(n)].map((_, i) => `<circle cx="${-10 + (i + .5) * (w + 20) / n}" cy="166" r="4" fill="#f5c542"/>`).join('') +
          `<rect x="${w / 2 - 88}" y="70" width="176" height="34" rx="5" fill="#c8102e" stroke="#f5c542" stroke-width="3"/><text x="${w / 2}" y="94" text-anchor="middle" font-size="19" font-weight="bold" fill="#f5c542">${sign}</text>` +
          `<rect x="0" y="282" width="${w}" height="16" fill="#a8673d"/><rect x="6" y="298" width="${w - 12}" height="52" fill="#c98b55"/><path d="M6,298 h${w - 12}" stroke="#7a4a2a" stroke-width="3"/>` +
          `<rect x="${w / 2 - 34}" y="310" width="68" height="26" fill="#d7263d" stroke="#f5c542" stroke-width="2"/><text x="${w / 2}" y="330" text-anchor="middle" font-size="16" font-weight="bold" fill="#f5c542">${sign[0]}</text>` +
          goods + `</g>`;
      };
      return sky('#ffe2a8', '#fff6e0') +
        `<rect class="bg" y="330" width="1000" height="40" fill="#d8b98a"/>` +
        stall(20, 220, '#d7263d', '#fff3e0', '水果 · Hoa quả',
          wm(50, 270) + wm(92, 272) + wmCut(140, 272) + fruit(170, 268, '#ff9a1f') + fruit(186, 270, '#ff9a1f') + fruit(178, 256, '#ff9a1f') + fruit(204, 268, '#e8384f') +
          `<path d="M40,170 q20,30 40,0 q20,30 40,0" stroke="#f5c542" stroke-width="3" fill="none"/>` + fruit(196, 250, '#ff9a1f') + fruit(160, 252, '#f2c230') + fruit(150, 238, '#f2c230')) +
        stall(270, 220, '#f5b700', '#d7263d', '年货 · Bánh mứt',
          banh(50, 262) + banh(86, 262) + banh(68, 228) + `<g transform="translate(140,240)"><ellipse cx="20" cy="30" rx="34" ry="10" fill="#c8102e"/><path d="M-14,30 Q-14,0 20,-4 Q54,0 54,30 Z" fill="#d7263d"/><text x="20" y="22" text-anchor="middle" font-size="18" fill="#f5c542" font-weight="bold">福</text></g>` +
          [0, 1, 2, 3].map(i => env(20 + i * 30, 176)).join('')) +
        stall(520, 220, '#2e9d5b', '#fff3e0', '花 · Hoa Tết',
          peach(55, 256, '#f48fb1') + peach(165, 256, '#ffd21f') + `<g transform="translate(110,250)"><path d="M-12,0 L12,0 L9,20 L-9,20 Z" fill="#b5462b"/>${[[-10, -10], [0, -18], [10, -10], [-4, -4], [6, -4]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" fill="#ffcc00"/><circle cx="${a}" cy="${b}" r="2.4" fill="#e07b00"/>`).join('')}</g>`) +
        stall(770, 210, '#1e6fd9', '#fff3e0', '春联 · Câu đối',
          scroll(14, 172, '春到人间') + scroll(44, 172, '福满人家') + scroll(168, 172, '万事如意') +
          kumquat(118, 270)) +
        ground('#e2c99a', 370) + `<path d="M0,370 H1000" stroke="#c2a374" stroke-width="3"/>` + lantern(245, 110, .55) + lantern(495, 110, .55) + lantern(745, 110, .55);
    },
    yard: () => sky('#cfe8ff', '#fff3d6') + house(560, 120, 360, '#f2d7a0') + tree(140, 380, '#f48fb1', 12) +
      ground('#9cc27a', 360) + `<g transform="translate(380,330)"><ellipse cx="60" cy="60" rx="90" ry="20" fill="#3a2418"/><path d="M-20,60 L0,-20 L120,-20 L140,60 Z" fill="#555"/><ellipse cx="60" cy="-20" rx="60" ry="12" fill="#777"/><path d="M10,70 q15,-40 30,0 q15,-40 30,0 q15,-40 30,0" fill="#ff7b00"/></g>`,
    street: () => sky('#ffe7c2', '#fff8e7') + `<rect class="bg" y="160" width="1000" height="200" fill="#e9d3a8"/>` +
      `<g>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${40 + i * 120}" y="190" width="70" height="120" fill="#c8102e" stroke="#f5c542" stroke-width="3"/><text x="${75 + i * 120}" y="265" text-anchor="middle" font-size="44" fill="#f5c542" font-weight="bold">${'福春喜安德寿家和'[i]}</text>`).join('')}</g>` +
      `<path d="M0,180 Q500,140 1000,180" stroke="#5a3520" stroke-width="3" fill="none"/>` + ground('#d8bf8f', 360) + `<rect x="380" y="360" width="240" height="20" fill="#6b3b28"/><rect x="400" y="380" width="12" height="80" fill="#6b3b28"/><rect x="588" y="380" width="12" height="80" fill="#6b3b28"/>` + lantern(30, 50) + lantern(970, 50),
    living: () => `<rect class="bg" width="1000" height="500" fill="#fbe6c2"/><rect class="bg" width="1000" height="36" fill="#8f3b2b"/>` + couplet(60, 70, '春到人间') + couplet(894, 70, '福满人家') +
      `<rect x="380" y="60" width="240" height="120" fill="#c8102e" stroke="#f5c542" stroke-width="4"/><text x="500" y="150" text-anchor="middle" font-size="90" fill="#f5c542" font-weight="bold">福</text>` +
      tree(230, 380, '#ffd21f', 15) + tree(770, 380, '#f48fb1', 15) + ground('#a8673d', 380) + `<rect x="400" y="350" width="200" height="30" fill="#6b3b28"/>`,
    night: () => `<rect class="bg" width="1000" height="500" fill="#14213d"/>` + [...Array(40)].map((_, i) => `<circle cx="${(i * 97) % 1000}" cy="${(i * 53) % 260}" r="${i % 3 ? 1.5 : 2.5}" fill="#fff" opacity=".7"/>`).join('') +
      `<circle cx="880" cy="80" r="34" fill="#fff3c4"/>` + house(320, 170, 360, '#e8c27a') + lantern(300, 160) + lantern(700, 160) + ground('#2d3a55', 380) +
      `<text x="500" y="460" text-anchor="middle" font-size="26" fill="#f5c542" font-weight="bold">除夕 · GIAO THỪA</text>`,
    courtyard: () => sky('#ffd6d6', '#fff6e0') + cloud(800, 70, .8) + house(300, 130, 400, '#f2d7a0') + couplet(250, 150, '新年快乐') + couplet(704, 150, '万事如意') +
      tree(120, 400, '#ffd21f', 13) + tree(880, 400, '#f48fb1', 13) + ground('#e0b98a', 380) + lantern(420, 140) + lantern(580, 140)
  };
})();
