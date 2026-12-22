/* Dermaga Harapan: the arrival cinematic's score and sound, synthesised live with the Web Audio API (no audio files).
   The score follows the five scenes: a hushed minor pad in the cabin at night, rising chords on the stairs before dawn,
   the key turning major as the sun comes up, a light arpeggio on the walk to the bow, and a full warm swell with the
   harbour bell on arrival. Under it: the sea (muffled in the cabin), creaking timber, gulls once it is light.
   Every tap gives a soft shimmer, walking gives footsteps on the planks, the last tap rises into a final chord.
   Browsers only allow sound after a tap, so nothing plays until unlock() is called from one. */
export function createScore() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  const now = () => ctx.currentTime;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const midi = m => 440 * Math.pow(2, (m - 69) / 12);

  /* ---------------- the mix: music and ambience into a small hall reverb, then a gentle limiter ---------------- */
  const master = ctx.createGain(); master.gain.value = 0;
  const limiter = ctx.createDynamicsCompressor(); limiter.threshold.value = -14; limiter.ratio.value = 4; limiter.attack.value = 0.01; limiter.release.value = 0.4;
  master.connect(limiter).connect(ctx.destination);
  const verb = ctx.createConvolver(); verb.buffer = impulse(3.2, 2.6);
  const verbIn = ctx.createGain(); verbIn.gain.value = 0.55; verbIn.connect(verb); verb.connect(master);
  const music = ctx.createGain(); music.gain.value = 0.8; music.connect(master); music.connect(verbIn);
  const amb = ctx.createGain(); amb.gain.value = 0.7; amb.connect(master);
  const sfx = ctx.createGain(); sfx.gain.value = 0.9; sfx.connect(master); sfx.connect(verbIn);
  /* the pad's tone opens as the light comes up */
  const padTone = ctx.createBiquadFilter(); padTone.type = 'lowpass'; padTone.frequency.value = 520; padTone.Q.value = 0.4; padTone.connect(music);

  /* ---------------- the sea and the wind: looped noise, shaped ---------------- */
  const noise = noiseBuffer(4);
  const loopNoise = () => { const s = ctx.createBufferSource(); s.buffer = noise; s.loop = true; s.start(); return s; };
  const seaF = ctx.createBiquadFilter(); seaF.type = 'lowpass'; seaF.frequency.value = 380;
  const seaG = ctx.createGain(); seaG.gain.value = 0.0;
  loopNoise().connect(seaF).connect(seaG).connect(amb);
  /* slow swells on the sea */
  const swell = ctx.createOscillator(); swell.frequency.value = 0.11; const swellG = ctx.createGain(); swellG.gain.value = 0.18; swell.connect(swellG).connect(seaG.gain); swell.start();
  const windF = ctx.createBiquadFilter(); windF.type = 'bandpass'; windF.frequency.value = 700; windF.Q.value = 0.6;
  const windG = ctx.createGain(); windG.gain.value = 0;
  loopNoise().connect(windF).connect(windG).connect(amb);
  const windLfo = ctx.createOscillator(); windLfo.frequency.value = 0.07; const windLg = ctx.createGain(); windLg.gain.value = 260; windLfo.connect(windLg).connect(windF.frequency); windLfo.start();

  /* ---------------- per scene: chords (midi notes), how open the tone, how busy the arpeggio, what is around ---------------- */
  const D = 50;   /* D3 */
  const SCENES = [
    { chords: [[D, D + 3, D + 7, D + 14], [D - 4, D + 3, D + 6, D + 10], [D - 2, D + 5, D + 8, D + 12], [D - 5, D + 2, D + 7, D + 10]], tone: 520, arp: 0, sea: 0.22, seaTone: 360, wind: 0.0, creak: 0.55, gulls: 0, beat: 5.2 },
    { chords: [[D - 4, D + 3, D + 7, D + 12], [D - 9, D + 3, D + 7, D + 10], [D - 7, D + 5, D + 8, D + 12], [D - 2, D + 5, D + 10, D + 14]], tone: 800, arp: 0.15, sea: 0.3, seaTone: 520, wind: 0.05, creak: 0.4, gulls: 0, beat: 4.8 },
    { chords: [[D, D + 4, D + 7, D + 14], [D - 5, D + 4, D + 9, D + 12], [D - 1, D + 2, D + 7, D + 14], [D - 7, D + 5, D + 11, D + 14]], tone: 1500, arp: 0.45, sea: 0.42, seaTone: 900, wind: 0.12, creak: 0.25, gulls: 0.25, beat: 4.4 },
    { chords: [[D - 7, D + 2, D + 7, D + 11], [D, D + 4, D + 9, D + 14], [D - 5, D + 4, D + 9, D + 16], [D - 1, D + 2, D + 7, D + 14]], tone: 2100, arp: 0.75, sea: 0.45, seaTone: 1100, wind: 0.14, creak: 0.2, gulls: 0.6, beat: 4.0 },
    { chords: [[D, D + 4, D + 9, D + 16], [D - 7, D + 4, D + 11, D + 14], [D - 5, D + 4, D + 9, D + 14], [D, D + 7, D + 12, D + 16]], tone: 2600, arp: 0.9, sea: 0.4, seaTone: 1200, wind: 0.1, creak: 0.12, gulls: 0.9, beat: 4.4 }
  ];
  let stage = 0, started = false, muted = false, stopped = false, nextChord = 0, chordI = 0, nextArp = 0, nextFx = 0, timer = 0;

  /* a pad voice: two detuned saws and a triangle an octave down, through the shared tone filter */
  function pad(notes, t, dur, level = 0.05) {
    notes.forEach((n, i) => {
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level * (i ? 0.8 : 1), t + dur * 0.35); g.gain.setValueAtTime(level * (i ? 0.8 : 1), t + dur * 0.7); g.gain.linearRampToValueAtTime(0, t + dur * 1.15);
      g.connect(padTone);
      for (const [type, det, mul] of [['sawtooth', -7, 1], ['sawtooth', 7, 1], ['triangle', 0, 0.5]]) {
        const o = ctx.createOscillator(); o.type = type; o.frequency.value = midi(n) * mul; o.detune.value = det + rnd(-3, 3);
        o.connect(g); o.start(t); o.stop(t + dur * 1.2);
      }
    });
    /* the root, low and round */
    const b = ctx.createOscillator(), bg = ctx.createGain(); b.type = 'sine'; b.frequency.value = midi(notes[0] - 12);
    bg.gain.setValueAtTime(0, t); bg.gain.linearRampToValueAtTime(level * 1.6, t + dur * 0.3); bg.gain.linearRampToValueAtTime(0, t + dur * 1.1);
    b.connect(bg).connect(music); b.start(t); b.stop(t + dur * 1.15);
  }
  /* a plucked, bell-like note for the arpeggio and the tap */
  function pluck(m, t, level = 0.06, out = music, decay = 1.6) {
    for (const [mul, lv] of [[1, 1], [2, 0.35], [3.01, 0.12]]) {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = midi(m) * mul;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level * lv, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + decay / mul);
      o.connect(g).connect(out); o.start(t); o.stop(t + decay + 0.05);
    }
  }
  /* timber creaking: a slow rasp swept in pitch through a narrow band */
  function creak(t) {
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = 'sawtooth'; const f0 = rnd(70, 120); o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f0 * rnd(1.3, 1.8), t + 0.5); o.frequency.linearRampToValueAtTime(f0 * 1.1, t + 0.9);
    f.type = 'bandpass'; f.frequency.value = rnd(500, 900); f.Q.value = 8;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.05, t + 0.15); g.gain.linearRampToValueAtTime(0.03, t + 0.6); g.gain.linearRampToValueAtTime(0, t + 0.95);
    o.connect(f).connect(g).connect(amb); o.start(t); o.stop(t + 1);
  }
  /* a gull: a high cry falling and rising, two or three times */
  function gull(t) {
    const n = 2 + Math.floor(Math.random() * 2), pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) { pan.pan.value = rnd(-0.8, 0.8); pan.connect(amb); }
    for (let k = 0; k < n; k++) {
      const s = t + k * rnd(0.28, 0.4), o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
      o.type = 'triangle'; const p = rnd(1500, 1900); o.frequency.setValueAtTime(p * 1.15, s); o.frequency.exponentialRampToValueAtTime(p * 0.7, s + 0.12); o.frequency.exponentialRampToValueAtTime(p, s + 0.24);
      f.type = 'bandpass'; f.frequency.value = 1700; f.Q.value = 1.5;
      g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(0.025, s + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.26);
      o.connect(f).connect(g).connect(pan || amb); o.start(s); o.stop(s + 0.3);
    }
  }
  /* the harbour bell: inharmonic partials, long ring */
  function bell(t, level = 0.07) {
    for (const [mul, lv, dec] of [[1, 1, 4], [2.0, 0.5, 3], [2.76, 0.35, 2.2], [5.4, 0.15, 1.2], [0.5, 0.4, 5]]) {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = 392 * mul;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level * lv, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
      o.connect(g).connect(sfx); o.start(t); o.stop(t + dec + 0.05);
    }
  }
  /* a footstep on the planks: a low knock and a little grit */
  function step(t, heavy) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(heavy ? 120 : 150, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.12);
    g.gain.setValueAtTime(heavy ? 0.22 : 0.15, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16); o.connect(g).connect(sfx); o.start(t); o.stop(t + 0.18);
    const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), ng = ctx.createGain(); n.buffer = noise; f.type = 'bandpass'; f.frequency.value = heavy ? 900 : 1400; f.Q.value = 1.2;
    ng.gain.setValueAtTime(0.06, t); ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.07); n.connect(f).connect(ng).connect(sfx); n.start(t, rnd(0, 3), 0.08);
  }
  /* the tap: a soft airy swish and two high notes */
  function shimmer(t, up = false) {
    const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = noise;
    f.type = 'bandpass'; f.Q.value = 2; f.frequency.setValueAtTime(up ? 600 : 1800, t); f.frequency.exponentialRampToValueAtTime(up ? 5000 : 700, t + (up ? 1.6 : 0.6));
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(up ? 0.12 : 0.07, t + (up ? 0.6 : 0.08)); g.gain.exponentialRampToValueAtTime(0.0001, t + (up ? 2 : 0.7));
    n.connect(f).connect(g).connect(sfx); n.start(t, rnd(0, 2), up ? 2.1 : 0.8);
    const top = SCENES[stage].chords[chordI % 4];
    pluck(top[3] + 12, t + 0.02, 0.05, sfx, 1.8); pluck(top[2] + 12, t + 0.12, 0.035, sfx, 1.6);
  }

  /* ---------------- the scheduler: a little ahead of the clock ---------------- */
  function tick() {
    if (stopped) return;
    const t = now(), sc = SCENES[stage];
    while (nextChord < t + 0.3) {
      pad(sc.chords[chordI % 4], Math.max(nextChord, t), sc.beat, 0.032);
      chordI++; nextChord += sc.beat;
    }
    if (sc.arp > 0) while (nextArp < t + 0.3) {
      if (Math.random() < sc.arp) { const ch = sc.chords[(chordI + 3) % 4]; pluck(ch[1 + Math.floor(Math.random() * 3)] + 12 + (Math.random() < 0.3 ? 12 : 0), Math.max(nextArp, t), 0.028 + 0.02 * sc.arp); }
      nextArp += sc.beat / 8;
    }
    while (nextFx < t + 0.3) {
      const s = Math.max(nextFx, t);
      if (Math.random() < sc.creak * 0.35) creak(s + rnd(0, 0.5));
      if (Math.random() < sc.gulls * 0.25) gull(s + rnd(0, 0.5));
      nextFx += 1.0;
    }
  }
  function setScene(i, t = now()) {
    const sc = SCENES[i];
    padTone.frequency.setTargetAtTime(sc.tone, t, 1.6);
    seaG.gain.setTargetAtTime(sc.sea, t, 1.2); seaF.frequency.setTargetAtTime(sc.seaTone, t, 1.2);
    windG.gain.setTargetAtTime(sc.wind, t, 1.5);
  }

  const api = {
    get muted() { return muted; },
    /* true when the page has already been allowed to play sound (a tap earlier on it) */
    get allowed() { return ctx.state === 'running'; },
    /* call from a tap: wakes the audio and starts the score at the current scene */
    unlock() {
      if (stopped) return;
      if (ctx.state === 'suspended') ctx.resume();
      if (started) return; started = true;
      const t = now();
      master.gain.setValueAtTime(0, t); master.gain.linearRampToValueAtTime(muted ? 0 : 0.9, t + 2.5);
      nextChord = t + 0.05; nextArp = t + 1; nextFx = t + 1.5; setScene(stage, t);
      timer = setInterval(tick, 120); tick();
    },
    setMuted(v) { muted = !!v; const t = now(); master.gain.cancelScheduledValues(t); master.gain.setTargetAtTime(muted || !started ? 0 : 0.9, t, 0.15); },
    /* move the score on to scene i; the change lands on the next chord */
    stage(i) {
      stage = Math.max(0, Math.min(SCENES.length - 1, i));
      if (!started) return;
      const t = now(); setScene(stage, t);
      /* bring the next chord in sooner, so the change is felt on the tap */
      if (nextChord - t > 1.2) nextChord = t + 0.6;
      if (stage === 4) { bell(t + 1.2); bell(t + 3.0, 0.05); }
    },
    tap() { if (started && !muted) shimmer(now()); },
    /* footsteps for a walk of T seconds; stairs are slower and heavier */
    walk(T, stairs = false) {
      if (!started || muted) return;
      const t = now(), gap = stairs ? 0.62 : 0.5, n = Math.floor((T * 0.85) / gap);
      for (let k = 0; k < n; k++) { const s = t + 0.35 + k * gap + rnd(-0.03, 0.03); const k01 = k / n; if (k01 > 0.04 && k01 < 0.96) step(s, stairs); }
    },
    /* the last tap: a rising swish into one long chord, then everything fades with the picture */
    rise() {
      if (!started) return;
      const t = now(); shimmer(t, true);
      pad([D, D + 7, D + 12, D + 16, D + 19], t + 0.4, 5, 0.04);
      pluck(D + 24, t + 0.9, 0.06, sfx, 3); pluck(D + 28, t + 1.2, 0.05, sfx, 3); pluck(D + 31, t + 1.5, 0.045, sfx, 3.5);
    },
    stop(fast = false) {
      if (stopped) return; stopped = true; clearInterval(timer);
      const t = now(); master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(0, t + (fast ? 0.4 : 3.2));
      setTimeout(() => ctx.close().catch(() => {}), fast ? 600 : 3600);
    }
  };
  return api;

  function noiseBuffer(sec) {
    const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate), d = b.getChannelData(0);
    let last = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5 + w * 0.12; }   /* mostly brown, a little white */
    return b;
  }
  function impulse(sec, decay) {
    const len = ctx.sampleRate * sec, b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
    return b;
  }
}
