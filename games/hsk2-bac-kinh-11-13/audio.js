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

  function speak(text, rate) {
    return new Promise(res => {
      if (!('speechSynthesis' in window)) return res();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/___/g, '……'));
      u.lang = 'zh-CN'; if (zhVoice) u.voice = zhVoice;
      u.rate = rate || Number(localStorage.getItem('bk_rate') || 0.85);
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
  // Âm giai ngũ cung (Cung, Thương, Giốc, Chuỷ, Vũ)
  const P = [293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 880];
  const MELODY = [2, 3, 5, -1, 5, 6, 5, 3, 2, -1, 1, 2, 3, 5, 3, -1, 5, 6, 8, 6, 5, 3, 5, -1, 3, 2, 1, 2, 3, 2, 0, -1];
  let musicGain = null, step = 0;
  function startMusic() {
    if (!musicOn || musicTimer) return;
    const c = ac(); musicGain = c.createGain(); musicGain.gain.value = 1;
    musicTimer = setInterval(() => {
      const t = c.currentTime + 0.05, n = MELODY[step % MELODY.length];
      if (n >= 0) pluck(P[n], t, 1.1, 0.07 * (duckOn ? .3 : 1));
      if (step % 4 === 0) pluck(P[[0, 2, 3, 0][(step / 4 | 0) % 4]] / 2, t, 1.6, 0.05 * (duckOn ? .3 : 1), 'sine');
      step++;
    }, 360);
  }
  function stopMusic() { clearInterval(musicTimer); musicTimer = null; }
  let duckOn = false; function duck(v) { duckOn = v; }

  function sfx(kind) {
    if (!sfxOn) return; const c = ac(); const t = c.currentTime + .01;
    if (kind === 'ok') { pluck(659.25, t, .3, .25); pluck(987.77, t + .09, .45, .25); }
    else if (kind === 'bad') { pluck(196, t, .35, .3, 'square'); pluck(185, t + .12, .4, .25, 'square'); }
    else if (kind === 'click') pluck(880, t, .08, .12);
    else if (kind === 'step') pluck(523.25, t, .15, .12);
    else if (kind === 'win') [0, 2, 3, 5, 6, 8].forEach((n, i) => pluck(P[n], t + i * .12, .7, .22));
    else if (kind === 'lose') [5, 3, 2, 0].forEach((n, i) => pluck(P[n] / 2, t + i * .2, .6, .22));
    else if (kind === 'throw') { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(900, t); o.frequency.exponentialRampToValueAtTime(200, t + .25); g.gain.setValueAtTime(.15, t); g.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(g); g.connect(master); o.start(t); o.stop(t + .3); }
    else if (kind === 'ding') { pluck(659.25, t, .9, .25, 'sine'); pluck(523.25, t + .35, 1.1, .25, 'sine'); }
    else if (kind === 'flip') pluck(1046.5, t, .06, .1);
    else if (kind === 'pop') { // pháo
      for (let i = 0; i < 6; i++) { const b = c.createBuffer(1, 2205, 44100), d = b.getChannelData(0); for (let j = 0; j < d.length; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / d.length, 3);
        const s = c.createBufferSource(); s.buffer = b; const g = c.createGain(); g.gain.value = .35; s.connect(g); g.connect(master); s.start(t + i * .09 + Math.random() * .05); }
    }
  }
  return {
    speak, hasVoice, listen, canListen: !!SR, sfx, startMusic, stopMusic, unlock: ac,
    get music() { return musicOn; }, set music(v) { musicOn = v; localStorage.setItem('bk_music', v ? '1' : '0'); v ? startMusic() : stopMusic(); },
    get sfxOn() { return sfxOn; }, set sfxOn(v) { sfxOn = v; localStorage.setItem('bk_sfx', v ? '1' : '0'); }
  };
})();
