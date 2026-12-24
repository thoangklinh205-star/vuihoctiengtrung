// Âm thanh: đọc tiếng Trung (giọng máy của trình duyệt), nhận dạng giọng nói, nhạc nền ngũ cung, hiệu ứng.
window.Sound = (function () {
  let ctx = null, musicOn = localStorage.getItem('bk_music') !== '0', sfxOn = localStorage.getItem('bk_sfx') !== '0';
  let musicTimer = null, master = null;
  let zhVoice = null;
  function pickVoice() {
    const vs = speechSynthesis.getVoices();
    zhVoice = vs.find(v => /zh[-_]CN/i.test(v.lang) && /Xiaoxiao|Google|Natural|Online/i.test(v.name)) ||
      vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  // ---- Đọc tiếng Trung: ưu tiên file thu sẵn trong voice/ (chạy được trên mọi điện thoại, kể cả mở link trong Zalo),
  // câu nào chưa có file mới dùng giọng máy của trình duyệt. ----
  const CLIPS = window.VOICE || {}, blobs = {};
  const clipOf = t => CLIPS[String(t).replace(/[，。！？、：“”"'\s,.!?:…（）()—]/g, '')];
  const player = new Audio(); player.preload = 'auto';
  let turn = 0, unlocked = false;
  function load(id) {
    if (!blobs[id]) {
      blobs[id] = fetch(`voice/${id}.mp3`).then(r => { if (!r.ok) throw new Error('voice ' + r.status); return r.blob(); }).then(b => URL.createObjectURL(b));
      blobs[id].catch(() => { delete blobs[id]; });
    }
    return blobs[id];
  }
  const preload = list => list.forEach(t => { const id = clipOf(t); if (id) load(id).catch(() => { }); });
  // Điện thoại chỉ cho phát tiếng sau khi người chơi chạm màn hình: phát một đoạn im lặng ngay trong lần chạm đầu.
  function silence() {
    const n = 800, v = new DataView(new ArrayBuffer(44 + n)), w = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
    for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
    return URL.createObjectURL(new Blob([v.buffer], { type: 'audio/wav' }));
  }
  function unlock() {
    try { ac(); } catch (e) { }
    if (unlocked || !player.paused) return;
    player.src = silence();
    const p = player.play(); if (p) p.then(() => { unlocked = true; }).catch(() => { });
  }
  ['touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlock, true));

  function synth(text, rate) {
    return new Promise(res => {
      if (!('speechSynthesis' in window)) return res(false);
      if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/___/g, '……'));
      u.lang = 'zh-CN'; if (zhVoice) u.voice = zhVoice;
      u.rate = rate || Number(localStorage.getItem('bk_rate') || 0.85);
      const end = () => { duck(false); res(true); };
      u.onend = u.onerror = end; duck(true);
      window.__utter = u; // giữ tham chiếu, tránh trình duyệt dọn mất giữa chừng
      speechSynthesis.speak(u); setTimeout(end, 8000);
    });
  }
  async function speak(text, rate) {
    const my = ++turn, id = clipOf(text);
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (!player.paused) player.pause();
    if (!id) return synth(text, rate);
    try {
      const url = await load(id); if (my !== turn) return;
      player.src = url; duck(true); await player.play();
      await new Promise(r => { player.onended = player.onpause = player.onerror = r; });
      if (my === turn) duck(false);
    } catch (e) { if (my === turn && e.name !== 'AbortError') return synth(text, rate); }
  }
  function stopSpeak() { turn++; if (!player.paused) player.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); duck(false); }
  const hasVoice = () => !!window.VOICE || !!zhVoice;

  // ---- Nhận dạng giọng nói ----
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function listen() {
    return new Promise((resolve, reject) => {
      if (!SR) return reject(new Error('unsupported'));
      const r = new SR(); r.lang = 'zh-CN'; r.interimResults = false; r.maxAlternatives = 5;
      let done = false;
      r.onresult = e => { done = true; resolve([...e.results[0]].map(a => a.transcript)); };
      r.onerror = e => { if (!done) reject(new Error(e.error || 'error')); };
      r.onend = () => { if (!done) reject(new Error('no-speech')); };
      r.start();
      setTimeout(() => { try { r.stop(); } catch { } }, 7000);
    });
  }

  // ---- WebAudio ----
  function ac() {
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = .5; master.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function pluck(freq, t, dur, vol, type) {
    const c = ac(); const o = c.createOscillator(), g = c.createGain();
    o.type = type || 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
    // tiếng "rung" kiểu đàn tranh
    const o2 = c.createOscillator(), g2 = c.createGain(); o2.type = 'sine'; o2.frequency.value = freq * 2;
    g2.gain.setValueAtTime(vol * .25, t); g2.gain.exponentialRampToValueAtTime(0.0005, t + dur * .6);
    o2.connect(g2); g2.connect(master); o2.start(t); o2.stop(t + dur);
  }
  // ---- Nhạc nền: nhạc nhẹ nhàng kiểu Trung Hoa (sáo trúc + đàn tranh, ngũ cung Rê) ----
  // Giai điệu tự sáng tác, chậm (khoảng 76 nhịp/phút), có tiếng vang nhẹ.
  const S = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];
  const CH = [[146.83, 220.0, 293.66, 369.99], [123.47, 246.94, 293.66, 369.99], [98.0, 196.0, 293.66, 392.0], [110.0, 220.0, 329.63, 440.0]];
  const SONG = [
    [3, 1], [4, .5], [5, .5], [4, 1], [3, .5], [2, .5], [1, 1.5], [2, .5], [3, 2],
    [5, 1], [6, .5], [5, .5], [4, 1], [3, 1], [4, 1.5], [3, .5], [2, 2],
    [2, .5], [3, .5], [4, 1], [5, .5], [4, .5], [3, 1], [2, 1], [1, 1], [0, 2],
    [3, 1], [4, .5], [5, .5], [7, 1], [6, .5], [5, .5], [4, 1], [2, 1], [0, 2],
    [-1, 8]
  ];
  const BEAT = 0.8;
  let musicGain = null, echo = null, nextT = 0, noteI = 0, beatT = 0, beatN = 0;
  function bus() {
    const c = ac();
    if (!musicGain) {
      musicGain = c.createGain(); musicGain.gain.value = 1; musicGain.connect(master);
      const d = c.createDelay(1), fb = c.createGain(), wet = c.createGain(), lp = c.createBiquadFilter();
      d.delayTime.value = .36; fb.gain.value = .32; wet.gain.value = .3; lp.type = 'lowpass'; lp.frequency.value = 2200;
      musicGain.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(wet); wet.connect(master); echo = d;
    }
    return musicGain;
  }
  function zheng(freq, t, vol) { // đàn tranh: gảy, tắt dần chậm
    const c = ac(), out = bus();
    [[1, 1], [2, .3], [3, .12]].forEach(([h, v]) => {
      const o = c.createOscillator(), g = c.createGain(); o.type = h === 1 ? 'triangle' : 'sine'; o.frequency.value = freq * h;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * v, t + .008); g.gain.exponentialRampToValueAtTime(.0004, t + 2.2 / h);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 2.3);
    });
  }
  function dizi(freq, t, dur, vol) { // sáo trúc: vào êm, rung nhẹ
    const c = ac(), out = bus();
    const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter();
    const lfo = c.createOscillator(), lg = c.createGain();
    o.type = 'sine'; o2.type = 'triangle'; o.frequency.value = freq * 2; o2.frequency.value = freq * 2;
    lfo.frequency.value = 5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(freq * .012, t + Math.min(.4, dur * .6));
    lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
    lp.type = 'lowpass'; lp.frequency.value = 3000;
    const g2 = c.createGain(); g2.gain.value = .25;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(lp); lp.connect(out);
    const end = t + dur * BEAT;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .09); g.gain.setValueAtTime(vol, Math.max(t + .1, end - .12)); g.gain.linearRampToValueAtTime(0, end + .05);
    [o, o2, lfo].forEach(x => { x.start(t); x.stop(end + .1); });
  }
  function gliss(t) { for (let i = 0; i < S.length; i++) zheng(S[i], t + i * .06, .03); }
  function tick() {
    const c = ac(), lim = c.currentTime + .4, k = duckOn ? .3 : 1;
    while (beatT < lim) { // đệm đàn tranh theo hợp âm, mỗi nửa phách một nốt
      const ch = CH[(beatN / 8 | 0) % 4], pat = [0, 2, 1, 3, 2, 1, 3, 2];
      if (beatN % 8 === 0) zheng(ch[0], beatT, .06 * k);
      zheng(ch[pat[beatN % 8]], beatT, (beatN % 2 ? .018 : .028) * k);
      beatT += BEAT / 2; beatN++;
    }
    while (nextT < lim) {
      const [n, d] = SONG[noteI % SONG.length];
      if (n >= 0) dizi(S[n] / 2, nextT, d, .045 * k); else gliss(nextT + BEAT);
      nextT += d * BEAT; noteI++;
    }
  }
  function startMusic() {
    if (!musicOn || musicTimer) return;
    const c = ac(); bus();
    nextT = beatT = c.currentTime + .2; noteI = 0; beatN = 0;
    musicTimer = setInterval(tick, 120);
  }
  function stopMusic() { clearInterval(musicTimer); musicTimer = null; }
  let duckOn = false; function duck(v) { duckOn = v; }

  function sfx(kind) {
    if (!sfxOn) return; const c = ac(); const t = c.currentTime + .01;
    if (kind === 'ok') { pluck(659.25, t, .3, .25); pluck(987.77, t + .09, .45, .25); }
    else if (kind === 'bad') { pluck(196, t, .35, .3, 'square'); pluck(185, t + .12, .4, .25, 'square'); }
    else if (kind === 'click') pluck(880, t, .08, .12);
    else if (kind === 'step') pluck(523.25, t, .15, .12);
    else if (kind === 'win') [0, 2, 3, 5, 6, 8].forEach((n, i) => pluck(S[n], t + i * .12, .7, .22));
    else if (kind === 'lose') [5, 3, 2, 0].forEach((n, i) => pluck(S[n] / 2, t + i * .2, .6, .22));
    else if (kind === 'throw') { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(900, t); o.frequency.exponentialRampToValueAtTime(200, t + .25); g.gain.setValueAtTime(.15, t); g.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(g); g.connect(master); o.start(t); o.stop(t + .3); }
    else if (kind === 'ding') { pluck(659.25, t, .9, .25, 'sine'); pluck(523.25, t + .35, 1.1, .25, 'sine'); }
    else if (kind === 'flip') pluck(1046.5, t, .06, .1);
    else if (kind === 'pop') { // pháo
      for (let i = 0; i < 6; i++) { const b = c.createBuffer(1, 2205, 44100), d = b.getChannelData(0); for (let j = 0; j < d.length; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / d.length, 3);
        const s = c.createBufferSource(); s.buffer = b; const g = c.createGain(); g.gain.value = .35; s.connect(g); g.connect(master); s.start(t + i * .09 + Math.random() * .05); }
    }
  }
  return {
    speak, stopSpeak, preload, hasVoice, listen, canListen: !!SR, sfx, startMusic, stopMusic, unlock,
    get music() { return musicOn; }, set music(v) { musicOn = v; localStorage.setItem('bk_music', v ? '1' : '0'); v ? startMusic() : stopMusic(); },
    get sfxOn() { return sfxOn; }, set sfxOn(v) { sfxOn = v; localStorage.setItem('bk_sfx', v ? '1' : '0'); }
  };
})();
