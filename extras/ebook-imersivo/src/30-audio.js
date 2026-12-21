/* ===================== som: tudo gerado ao vivo ===================== */
const Au = (() => {
  let ac = null, out, fx, revIn, on = false;
  const L = {}, T = {}; let prog = 'calm';
  const BASE = { wind: .2, water: .32, fire: .55, room: .22, murmur: .2, birds: .3, pad: .16 };
  let bufW, bufB, bufApp, schedId = null;
  const nx = { bird: 0, crack: 0, bub: 0, mur: 0, heart: 0, chord: 0 };
  let heartBpm = 0, heartVol = 0, chordI = 0;
  const voices = [];
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const CH = {
    I: [50, 57, 64, 66, 74], vi: [47, 54, 61, 62, 69], IV: [43, 55, 59, 66, 71], V: [45, 52, 57, 61, 64],
    iii: [42, 54, 57, 61, 69], ii: [40, 52, 59, 62, 66], Isus: [50, 57, 62, 64, 69]
  };
  const PROG = {
    calm: ['I', 'IV', 'vi', 'V'], warm: ['vi', 'IV', 'I', 'V'], hall: ['I', 'V', 'vi', 'IV'],
    open: ['IV', 'I', 'V', 'vi'], deep: ['vi', 'iii', 'IV', 'I'], rise: ['IV', 'V', 'iii', 'vi', 'IV', 'V', 'Isus', 'I'], still: ['I', 'Isus', 'I', 'IV']
  };
  function g(v = 0) { const n = ac.createGain(); n.gain.value = v; return n; }
  function bq(type, f, q = .7) { const n = ac.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; return n; }
  function chain(...n) { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); return n[n.length - 1]; }
  function buf(sec, fill, ch = 1) { const b = ac.createBuffer(ch, Math.floor(ac.sampleRate * sec), ac.sampleRate); for (let c = 0; c < ch; c++) fill(b.getChannelData(c), ac.sampleRate, c); return b; }
  function src(b, loop = true) { const s = ac.createBufferSource(); s.buffer = b; s.loop = loop; return s; }
  function pan(v) { if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = v; return p; } return g(1); }

  function init() {
    if (ac) return true;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    try { ac = new AC(); } catch (e) { return false; }
    out = g(0);
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -18; comp.knee.value = 12; comp.ratio.value = 3;
    out.connect(comp); comp.connect(ac.destination);
    const rev = ac.createConvolver();
    rev.buffer = buf(3.4, (d, sr, c) => { for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3) * (i < 60 ? i / 60 : 1); }, 2);
    revIn = g(1); const revOut = g(.5); chain(revIn, rev, revOut, out);
    fx = g(1); fx.connect(out); const fxs = g(.5); fx.connect(fxs); fxs.connect(revIn);
    bufW = buf(3, d => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; });
    bufB = buf(4, d => { let l = 0; for (let i = 0; i < d.length; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; } });
    bufApp = buf(3.5, (d, sr) => {
      for (let k = 0; k < 330; k++) {
        const t0 = Math.floor(Math.random() * (d.length - 1200)), a = .25 + Math.random() * .75, tau = sr * (.0022 + Math.random() * .003);
        let lp = 0; const c = .35 + Math.random() * .4;
        for (let i = 0; i < 1100; i++) { const w = Math.random() * 2 - 1; lp += (w - lp) * c; d[t0 + i] += (w - lp) * a * Math.exp(-i / tau); }
      }
    });
    // vento
    { const s = src(bufW), f = bq('bandpass', 420, .55), lp = bq('lowpass', 1500), gn = g(0);
      const lfo = ac.createOscillator(), lg = g(260); lfo.frequency.value = .055; lfo.connect(lg); lg.connect(f.frequency);
      const am = ac.createOscillator(), ag = g(.3), wg = g(.7); am.frequency.value = .09; am.connect(ag); ag.connect(wg.gain);
      chain(s, f, lp, wg, gn, out); const sd = g(.25); gn.connect(sd); sd.connect(revIn); s.start(); lfo.start(); am.start(); L.wind = gn; }
    // água
    { const s = src(bufW), f = bq('bandpass', 1500, .45), hs = bq('lowpass', 4200), gn = g(0);
      const mod = g(.8); chain(s, f, hs, mod, gn, out); s.start(); L.water = gn; L.waterMod = mod; L.waterF = f;
      const bus = g(1); bus.connect(gn); L.waterBus = bus; }
    // fogo: ronco + estalos
    { const s = src(bufB), lp = bq('lowpass', 360), gn = g(0); chain(s, lp, gn, out); s.start(); L.fire = gn;
      const bus = g(.9); bus.connect(gn); const bs = g(.3); bus.connect(bs); bs.connect(revIn); L.fireBus = bus; }
    // sala
    { const s = src(bufB), lp = bq('lowpass', 200), gn = g(0); chain(s, lp, gn, out); s.start(); s.playbackRate.value = .7; L.room = gn; }
    // burburinho de pessoas
    { const gn = g(0); gn.connect(out); const sd = g(.35); gn.connect(sd); sd.connect(revIn); L.murmur = gn;
      for (let i = 0; i < 6; i++) { const s = src(bufW), f = bq('bandpass', 600, 5), f2 = bq('bandpass', 1400, 3), v = g(0), p = pan(-.7 + i * .28);
        chain(s, f, f2, v, p, gn); s.start(0, Math.random() * 2); voices.push({ f, f2, v }); } }
    // pássaros
    { const gn = g(0); gn.connect(out); const sd = g(.6); gn.connect(sd); sd.connect(revIn); L.birds = gn; }
    // música
    { const gn = g(0), lp = bq('lowpass', 1800, .3); chain(lp, gn, out); const sd = g(.9); gn.connect(sd); sd.connect(revIn); L.pad = gn; L.padIn = lp; }
    schedId = setInterval(sched, 50);
    document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend && ac.suspend(); else if (on) ac.resume && ac.resume(); });
    return true;
  }
  function set(node, v, tc = 1.2) { node.gain.setTargetAtTime(v, ac.currentTime, tc); }

  /* eventos agendados */
  function chirp(t) {
    const n = 2 + Math.floor(Math.random() * 5), base = 2300 + Math.random() * 2200, p = pan(Math.random() * 1.6 - .8); p.connect(L.birds);
    let tt = t;
    for (let i = 0; i < n; i++) {
      const o = ac.createOscillator(), e = g(0), d = .05 + Math.random() * .09, f0 = base * (.85 + Math.random() * .3);
      o.type = 'sine'; o.frequency.setValueAtTime(f0, tt); o.frequency.exponentialRampToValueAtTime(f0 * (Math.random() < .5 ? 1.35 : .72), tt + d);
      e.gain.setValueAtTime(0, tt); e.gain.linearRampToValueAtTime(.16, tt + .012); e.gain.exponentialRampToValueAtTime(.001, tt + d);
      o.connect(e); e.connect(p); o.start(tt); o.stop(tt + d + .02); tt += d + .02 + Math.random() * .07;
    }
  }
  function crackle(t) {
    const s = src(bufW, false), hp = bq('highpass', 1200 + Math.random() * 3500, .8), e = g(0), d = .006 + Math.random() * .035, a = .2 + Math.random() * .8;
    s.playbackRate.value = .6 + Math.random();
    e.gain.setValueAtTime(a, t); e.gain.exponentialRampToValueAtTime(.001, t + d);
    chain(s, hp, e, pan(Math.random() * 1.2 - .6), L.fireBus); s.start(t, Math.random() * 2, d + .02);
  }
  function bubble(t) {
    const o = ac.createOscillator(), e = g(0), f = 500 + Math.random() * 900, d = .03 + Math.random() * .05;
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.9, t + d);
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(.05 + Math.random() * .05, t + .005); e.gain.exponentialRampToValueAtTime(.001, t + d);
    chain(o, e, pan(Math.random() * 1.4 - .7), L.waterBus); o.start(t); o.stop(t + d + .02);
  }
  function thump(t, a) {
    const o = ac.createOscillator(), e = g(0); o.frequency.setValueAtTime(78, t); o.frequency.exponentialRampToValueAtTime(42, t + .16);
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(a, t + .012); e.gain.exponentialRampToValueAtTime(.001, t + .22);
    chain(o, e, out); o.start(t); o.stop(t + .25);
  }
  function chord(t, name, len) {
    const notes = CH[name] || CH.I, per = .5 / notes.length;
    notes.forEach((m, i) => {
      [0, 1].forEach(k => {
        const o = ac.createOscillator(), e = g(0);
        o.type = k ? 'sine' : 'triangle'; o.frequency.value = mtof(m + (k ? 12 : 0)); o.detune.value = (Math.random() * 2 - 1) * 7;
        const a = per * (k ? .35 : 1) * (i === 0 ? 1.2 : 1);
        e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(a, t + 2.6 + Math.random()); e.gain.setValueAtTime(a, t + len); e.gain.linearRampToValueAtTime(0, t + len + 4.5);
        chain(o, e, L.padIn); o.start(t); o.stop(t + len + 5);
      });
    });
  }
  function sched() {
    if (!ac || !on) return;
    const t = ac.currentTime, ah = t + .2;
    if ((T.birds || 0) > .01) { while (nx.bird < ah) { if (nx.bird > t) chirp(nx.bird); nx.bird = Math.max(nx.bird, t) + .8 + Math.random() * 4 / (.3 + T.birds); } }
    if ((T.fire || 0) > .01) { while (nx.crack < ah) { if (nx.crack > t) crackle(nx.crack); nx.crack = Math.max(nx.crack, t) + Math.random() * .45 / (.25 + T.fire * 1.5); } }
    if ((T.water || 0) > .01) { while (nx.bub < ah) { if (nx.bub > t) bubble(nx.bub); nx.bub = Math.max(nx.bub, t) + Math.random() * .22 / (.3 + T.water); }
      if (Math.random() < .2) { L.waterMod.gain.setTargetAtTime(.55 + Math.random() * .5, t, .08); L.waterF.frequency.setTargetAtTime(1100 + Math.random() * 900, t, .2); } }
    if ((T.murmur || 0) > .01) { voices.forEach(v => { if (Math.random() < .35) { v.v.gain.setTargetAtTime(Math.random() < .3 ? 0 : .3 + Math.random() * .7, t, .045); v.f.frequency.setTargetAtTime(280 + Math.random() * 600, t, .05); v.f2.frequency.setTargetAtTime(900 + Math.random() * 1500, t, .06); } }); }
    if (heartBpm > 0 && heartVol > 0) { while (nx.heart < ah) { if (nx.heart > t) { thump(nx.heart, heartVol); thump(nx.heart + .26, heartVol * .65); } nx.heart = Math.max(nx.heart, t) + 60 / heartBpm; } }
    if ((T.pad || 0) > .01 && nx.chord < ah) { const p = PROG[prog] || PROG.calm, len = 6.5; const st = Math.max(nx.chord, t + .05); chord(st, p[chordI % p.length], len); chordI++; nx.chord = st + len; }
  }

  /* efeitos */
  const NOTES = [74, 76, 78, 81, 83, 86, 88];
  function chime(i, vol = .22) {
    if (!ac || !on) return;
    const t = ac.currentTime + .01, m = NOTES[i == null ? Math.floor(Math.random() * NOTES.length) : clamp(i, 0, NOTES.length - 1)];
    [[1, 1, 2.6], [2, .28, 1.1], [3.01, .1, .6], [4.2, .05, .35]].forEach(([r, a, d]) => {
      const o = ac.createOscillator(), e = g(0); o.frequency.value = mtof(m) * r;
      e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(vol * a, t + .006); e.gain.exponentialRampToValueAtTime(.0005, t + d);
      chain(o, e, fx); o.start(t); o.stop(t + d + .05);
    });
  }
  function pop(f = 330, vol = .16) {
    if (!ac || !on) return; const t = ac.currentTime + .005, o = ac.createOscillator(), e = g(0);
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2.3, t + .07);
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(vol, t + .008); e.gain.exponentialRampToValueAtTime(.001, t + .14);
    chain(o, e, fx); o.start(t); o.stop(t + .16);
  }
  function low(vol = .14) {
    if (!ac || !on) return; const t = ac.currentTime + .005, o = ac.createOscillator(), e = g(0); o.type = 'triangle';
    o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(110, t + .25);
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(vol, t + .01); e.gain.exponentialRampToValueAtTime(.001, t + .35);
    chain(o, e, fx); o.start(t); o.stop(t + .4);
  }
  function tick() {
    if (!ac || !on) return; const t = ac.currentTime + .002, s = src(bufW, false), hp = bq('bandpass', 3200, 1.4), e = g(0);
    e.gain.setValueAtTime(.12, t); e.gain.exponentialRampToValueAtTime(.001, t + .025); chain(s, hp, e, out); s.start(t, Math.random(), .04);
  }
  function whoosh(vol = .16) {
    if (!ac || !on) return; const t = ac.currentTime + .01, s = src(bufW, false), f = bq('bandpass', 300, 1.1), e = g(0);
    f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(1900, t + .45); f.frequency.exponentialRampToValueAtTime(380, t + 1.1);
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(vol, t + .4); e.gain.linearRampToValueAtTime(0, t + 1.15);
    chain(s, f, e, out); const sd = g(.5); e.connect(sd); sd.connect(revIn); s.start(t, Math.random(), 1.3);
  }
  function twang(f = 196, vol = .35) {
    if (!ac || !on) return;
    const sr = ac.sampleRate, len = Math.floor(sr * 2), b = ac.createBuffer(1, len, sr), d = b.getChannelData(0), N = Math.max(2, Math.floor(sr / f)), r = new Float32Array(N);
    for (let i = 0; i < N; i++) r[i] = Math.random() * 2 - 1;
    let j = 0; for (let i = 0; i < len; i++) { const k = (j + 1) % N, v = r[j]; r[j] = (r[j] + r[k]) * .5 * .9965; d[i] = v; j = k; }
    const s = src(b, false), e = g(vol); chain(s, e, fx); s.start();
  }
  function applause(amount = 1, dur = 2.5, echo = false) {
    if (!ac || !on) return; const t = ac.currentTime + .02;
    for (let k = 0; k < (echo ? 1 : 2); k++) {
      const s = src(bufApp, true), f = bq('bandpass', 1700 + k * 500, .5), e = g(0), p = pan(k ? .35 : -.35);
      s.playbackRate.value = .9 + Math.random() * .25;
      e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(amount * (echo ? .25 : .55), t + .35); e.gain.setValueAtTime(amount * (echo ? .25 : .55), t + dur); e.gain.linearRampToValueAtTime(0, t + dur + 1.6);
      chain(s, f, e, p, out); const sd = g(echo ? 1.4 : .35); e.connect(sd); sd.connect(revIn); s.start(t, Math.random() * 2); s.stop(t + dur + 1.8);
    }
  }
  let brS = null, brF, brG;
  function breath(mode, sec = 3) {
    if (!ac || !on) return; const t = ac.currentTime;
    if (!brS) { brS = src(bufW); brF = bq('bandpass', 800, 1.2); brG = g(0); chain(brS, brF, brG, out); brS.start(); }
    brF.frequency.cancelScheduledValues(t); brG.gain.cancelScheduledValues(t);
    brF.frequency.setValueAtTime(brF.frequency.value, t); brG.gain.setValueAtTime(brG.gain.value, t);
    if (mode === 'in') { brF.frequency.linearRampToValueAtTime(1500, t + sec); brG.gain.linearRampToValueAtTime(.12, t + .4); brG.gain.linearRampToValueAtTime(.06, t + sec); }
    else if (mode === 'out') { brF.frequency.linearRampToValueAtTime(420, t + sec); brG.gain.linearRampToValueAtTime(.1, t + .3); brG.gain.linearRampToValueAtTime(0, t + sec); }
    else brG.gain.linearRampToValueAtTime(0, t + .3);
  }
  function swell() {
    if (!ac || !on) return; const t = ac.currentTime;
    L.pad.gain.cancelScheduledValues(t); L.pad.gain.setValueAtTime(L.pad.gain.value, t);
    L.pad.gain.linearRampToValueAtTime(BASE.pad * 2.4, t + 3); L.pad.gain.setTargetAtTime(BASE.pad * (T.pad || .5), t + 7, 3);
  }

  /* voz do anúncio */
  function speak(text) {
    try {
      if (!('speechSynthesis' in window)) return false;
      const u = new SpeechSynthesisUtterance(text); u.lang = 'pt-BR'; u.rate = .98; u.pitch = 1;
      const v = speechSynthesis.getVoices().filter(v => /^pt/i.test(v.lang)); if (v.length) u.voice = v.find(x => /BR/i.test(x.lang)) || v[0];
      u.volume = on ? 1 : .0001; if (!on) return false;
      speechSynthesis.cancel(); speechSynthesis.speak(u); return true;
    } catch (e) { return false; }
  }

  const btn = () => $('#snd');
  function paint() {
    const b = btn(); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.setAttribute('aria-label', on ? 'Desligar o som' : 'Ligar o som');
    $('use', b).setAttribute('href', on ? '#i-on' : '#i-off');
  }
  function setOn(v) {
    on = v; paint(); store.set('som', on);
    if (!ac) return;
    if (on && ac.resume) ac.resume().catch(() => {});
    out.gain.setTargetAtTime(on ? .9 : 0, ac.currentTime, .4);
    if (on) { nx.chord = 0; Object.keys(nx).forEach(k => nx[k] = Math.max(nx[k], ac.currentTime)); }
  }
  btn().addEventListener('click', () => { if (!ac && !init()) return; setOn(!on); if (on) chime(3); });

  return {
    get on() { return on; },
    start(sound) { if (sound) { if (init()) setOn(true); } else setOn(false); },
    mix(m) {
      prog = m.prog || 'calm';
      Object.keys(BASE).forEach(k => { const v = m[k] != null ? m[k] : (k === 'pad' ? .5 : 0); T[k] = v; if (ac) set(L[k], v * BASE[k], k === 'pad' ? 2.5 : 1.4); });
    },
    level(k, v, tc = .5) { if (Math.abs((T[k] || 0) - v) < .02) return; T[k] = v; if (ac) set(L[k], v * BASE[k], tc); },
    heart(bpm, vol = .5) { heartBpm = bpm; heartVol = vol; },
    chime, pop, low, tick, whoosh, twang, applause, breath, swell, speak
  };
})();
