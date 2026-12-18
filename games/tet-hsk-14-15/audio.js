// Âm thanh: đọc tiếng Trung (giọng máy của trình duyệt), nhận dạng giọng nói, nhạc nền Tết, hiệu ứng.
window.Sound = (function () {
  let ctx = null, musicOn = localStorage.getItem('tet_music') !== '0', sfxOn = localStorage.getItem('tet_sfx') !== '0';
  let musicTimer = null, master = null;
  let zhVoice = null;
  function pickVoice() {
    const vs = speechSynthesis.getVoices();
    zhVoice = vs.find(v => /zh[-_]CN/i.test(v.lang) && /Xiaoxiao|Google|Natural|Online/i.test(v.name)) ||
      vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  function speak(text, rate) {
    return new Promise(res => {
      if (!('speechSynthesis' in window)) return res();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/___/g, '……'));
      u.lang = 'zh-CN'; if (zhVoice) u.voice = zhVoice;
      u.rate = rate || Number(localStorage.getItem('tet_rate') || 0.85);
      u.onend = res; u.onerror = res;
      duck(true); u.onend = () => { duck(false); res(); };
      speechSynthesis.speak(u);
      setTimeout(() => { duck(false); res(); }, 8000);
    });
  }
  const hasVoice = () => !!zhVoice;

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
  function pluck(freq, t, dur, vol, type, dest) {
    const c = ac(); const o = c.createOscillator(), g = c.createGain();
    o.type = type || 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + dur + .05);
    // tiếng "rung" kiểu đàn tranh
    const o2 = c.createOscillator(), g2 = c.createGain(); o2.type = 'sine'; o2.frequency.value = freq * 2;
    g2.gain.setValueAtTime(vol * .25, t); g2.gain.exponentialRampToValueAtTime(0.0005, t + dur * .6);
    o2.connect(g2); g2.connect(dest || master); o2.start(t); o2.stop(t + dur);
  }
  // Âm giai ngũ cung (Cung, Thương, Giốc, Chuỷ, Vũ) – dùng cho hiệu ứng
  const P = [293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 880];

  // ---- Nhạc nền Tết: giai điệu ngũ cung rộn ràng (sáng tác riêng) ----
  // Đàn tranh dẫn giai điệu, sáo trúc bè theo, trống "tùng" + phách "cắc", thỉnh thoảng chũm chọe.
  const NOTE = { G3: 196, A3: 220, B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63, G4: 392, A4: 440, B4: 493.88, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, B5: 987.77, C3: 130.81, D3: 146.83, E3: 164.81 };
  const SONG = [ // [nốt, số móc đơn]  (8 móc đơn = 1 ô nhịp)
    'D5 2,E5 1,D5 1,B4 2,A4 2', 'G4 2,A4 1,B4 1,D5 4', 'E5 2,G5 1,E5 1,D5 2,B4 2', 'A4 2,B4 1,A4 1,G4 4',
    'B4 1,D5 1,E5 2,D5 1,E5 1,G5 2', 'A5 2,G5 1,E5 1,D5 4', 'E5 1,D5 1,B4 2,A4 1,B4 1,D5 2', 'G4 6,- 2',
    'G5 2,E5 2,D5 2,E5 2', 'G5 1,A5 1,G5 1,E5 1,D5 4', 'B4 2,D5 2,E5 1,D5 1,B4 2', 'A4 4,- 2,D5 1,E5 1',
    'G5 2,A5 2,B5 1,A5 1,G5 2', 'E5 1,G5 1,E5 1,D5 1,B4 4', 'A4 1,B4 1,D5 2,E5 1,D5 1,B4 1,A4 1', 'G4 6,- 2'
  ].map(bar => bar.split(',').map(x => { const [n, l] = x.split(' '); return [n === '-' ? 0 : NOTE[n], +l]; }));
  const BASS = ['G3', 'E3', 'C3', 'D3', 'E3', 'C3', 'D3', 'G3', 'E3', 'C3', 'G3', 'D3', 'E3', 'C3', 'D3', 'G3'];
  const EVENTS = []; // [ô nhịp, móc đơn, tần số, độ dài]
  SONG.forEach((bar, bi) => { let pos = 0; bar.forEach(([f, l]) => { if (f) EVENTS.push([bi, pos, f, l]); pos += l; }); });
  const EIGHTH = 60 / 132 / 2, LOOP = 16 * 8;
  let musicGain = null, step = 0, nextT = 0;
  function noise(t, dur, vol, filt, freq, dest) {
    const c = ac(), b = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate), d = b.getChannelData(0);
    for (let j = 0; j < d.length; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / d.length, 2);
    const s = c.createBufferSource(); s.buffer = b; const f = c.createBiquadFilter(); f.type = filt; f.frequency.value = freq;
    const g = c.createGain(); g.gain.value = vol; s.connect(f); f.connect(g); g.connect(dest); s.start(t);
  }
  function drum(t, vol, dest) { // trống "tùng"
    const c = ac(), o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(55, t + .25);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + .35);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + .4);
  }
  function block(t, vol, dest) { // phách "cắc"
    const c = ac(), o = c.createOscillator(), g = c.createGain(); o.type = 'square'; o.frequency.value = 1250;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + .05);
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1500; o.connect(f); f.connect(g); g.connect(dest); o.start(t); o.stop(t + .06);
  }
  function flute(freq, t, dur, vol, dest) { // sáo trúc có rung (vibrato)
    const c = ac(), o = c.createOscillator(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
    o.type = 'sine'; o.frequency.value = freq; lfo.frequency.value = 5.5; lg.gain.value = freq * .012;
    lfo.connect(lg); lg.connect(o.frequency);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .06); g.gain.setValueAtTime(vol, t + dur * .7); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); lfo.start(t); o.stop(t + dur + .05); lfo.stop(t + dur + .05);
  }
  function scheduleStep(s, t) {
    const pos = s % LOOP, bar = pos >> 3, e8 = pos & 7, round = Math.floor(s / LOOP);
    const out = musicGain;
    EVENTS.forEach(([bi, p, f, l]) => {
      if (bi !== bar || p !== e8) return;
      pluck(f, t, Math.min(1.4, l * EIGHTH + .4), .09, 'triangle', out);
      if (round % 2 === 1 || bar < 8) flute(f, t, l * EIGHTH * .95, .035, out);
      if (l >= 4) [1.122, 1.26].forEach((r, k) => pluck(f * r, t + (k + 2) * EIGHTH, .5, .035, 'triangle', out)); // đàn tranh luyến láy
    });
    const root = NOTE[BASS[bar]];
    if (e8 === 0 || e8 === 4) pluck(root, t, .7, .07, 'sine', out);
    if (e8 === 2 || e8 === 6) pluck(root * 1.5, t, .35, .035, 'triangle', out);
    if (e8 === 0 || e8 === 4) drum(t, e8 === 0 ? .28 : .18, out);
    if (e8 === 3 && bar % 2) drum(t, .12, out);
    if (e8 % 2 === 1) block(t, .06, out);
    if (e8 === 0 && bar % 4 === 0) noise(t, .6, .05, 'highpass', 6000, out); // chũm chọe
  }
  function startMusic() {
    if (!musicOn || musicTimer) return;
    const c = ac(); musicGain = c.createGain(); musicGain.gain.value = duckOn ? .3 : 1; musicGain.connect(master);
    nextT = c.currentTime + .1;
    musicTimer = setInterval(() => {
      while (nextT < c.currentTime + .25) { scheduleStep(step, nextT); step++; nextT += EIGHTH; }
    }, 60);
  }
  function stopMusic() { clearInterval(musicTimer); musicTimer = null; if (musicGain) { const g = musicGain; g.gain.setTargetAtTime(0, ctx.currentTime, .05); setTimeout(() => g.disconnect(), 400); musicGain = null; } }
  let duckOn = false; function duck(v) { duckOn = v; if (musicGain && ctx) musicGain.gain.setTargetAtTime(v ? .3 : 1, ctx.currentTime, .1); }

  function sfx(kind) {
    if (!sfxOn) return; const c = ac(); const t = c.currentTime + .01;
    if (kind === 'ok') { pluck(659.25, t, .3, .25); pluck(987.77, t + .09, .45, .25); }
    else if (kind === 'bad') { pluck(196, t, .35, .3, 'square'); pluck(185, t + .12, .4, .25, 'square'); }
    else if (kind === 'click') pluck(880, t, .08, .12);
    else if (kind === 'step') pluck(523.25, t, .15, .12);
    else if (kind === 'win') [0, 2, 3, 5, 6, 8].forEach((n, i) => pluck(P[n], t + i * .12, .7, .22));
    else if (kind === 'lose') [5, 3, 2, 0].forEach((n, i) => pluck(P[n] / 2, t + i * .2, .6, .22));
    else if (kind === 'pop') { // pháo
      for (let i = 0; i < 6; i++) { const b = c.createBuffer(1, 2205, 44100), d = b.getChannelData(0); for (let j = 0; j < d.length; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / d.length, 3);
        const s = c.createBufferSource(); s.buffer = b; const g = c.createGain(); g.gain.value = .35; s.connect(g); g.connect(master); s.start(t + i * .09 + Math.random() * .05); }
    }
  }
  return {
    speak, hasVoice, listen, canListen: !!SR, sfx, startMusic, stopMusic, unlock: ac,
    get music() { return musicOn; }, set music(v) { musicOn = v; localStorage.setItem('tet_music', v ? '1' : '0'); v ? startMusic() : stopMusic(); },
    get sfxOn() { return sfxOn; }, set sfxOn(v) { sfxOn = v; localStorage.setItem('tet_sfx', v ? '1' : '0'); }
  };
})();
