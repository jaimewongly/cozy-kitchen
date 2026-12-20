// Cozy Kitchen sound: everything is synthesized live with Web Audio (no audio files).
window.SND = (() => {
  let ac = null, master, musicBus, sfxBus, noiseBuf;
  const st = { music: true, sfx: true };

  // master volume, tuned to the shared loudness target (see the note above)
  const VOLUME = 0.1747;
  const MUSIC = 0.7; // background music level under the effects
  // The loudness standard shared by all the games (hub notes: volume-standard.md): one master
  // volume, a gentle compressor so fanfares never get harsh, then a safety limiter for the peaks.
  function outChain(c, input) {
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -30; comp.knee.value = 12; comp.ratio.value = 4;
    comp.attack.value = 0.003; comp.release.value = 0.2;
    const lim = c.createDynamicsCompressor();
    lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20;
    lim.attack.value = 0.001; lim.release.value = 0.1;
    input.connect(comp).connect(lim).connect(c.destination);
  }

  function init(fromGesture) {
    if (ac && (fromGesture ? stuckAudio(ac) : ac.state === "closed")) {
      stopMusic();
      try { ac.close().catch(() => {}); } catch (e) { /* ignore */ }
      ac = null;
    }
    if (ac) { if (fromGesture) audioStale = false; if (ac.state !== "running") ac.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC();
    unlockBlip(ac);
    master = ac.createGain(); master.gain.value = VOLUME; outChain(ac, master);
    musicBus = ac.createGain(); musicBus.gain.value = st.music ? MUSIC : 0; musicBus.connect(master);
    sfxBus = ac.createGain(); sfxBus.gain.value = st.sfx ? 1 : 0; sfxBus.connect(master);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    if (st.music) startMusic();
  }
  // Phones pause audio when you leave the page, and iPhones sometimes leave it "running" but silent.
  // Audio may only (re)start inside a real tap or key press (touchend, click, keydown; pointerdown
  // and swipes don't count), so once the page has been hidden or reshown, the next real tap builds a
  // fresh audio context (with its master volume and the rest) and plays a silent blip to unlock it.
  // A context made in the last second is only resumed, so touchend + click don't build two.
  let audioStale = false;
  document.addEventListener("visibilitychange", () => { audioStale = true; });
  window.addEventListener("pageshow", () => { audioStale = true; });
  const stuckAudio = (c) => !!c && (audioStale || c.state !== "running") && performance.now() - (c.__born || 0) > 1000;
  function unlockBlip(c) {
    c.__born = performance.now(); audioStale = false;
    const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource();
    s.buffer = b; s.connect(c.destination); s.start(0);
  }
  ["touchend", "click", "keydown"].forEach((ev) => document.addEventListener(ev, () => init(true), { capture: true, passive: true }));
  const now = () => ac.currentTime;
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function tone(f, dur, o = {}) {
    if (!ac) return;
    const t = (o.at || now()), osc = ac.createOscillator(), g = ac.createGain();
    osc.type = o.type || "sine"; osc.frequency.setValueAtTime(f, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + dur);
    const v = o.vol == null ? 0.2 : o.vol, a = o.attack || 0.005;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(o.bus || sfxBus); osc.start(t); osc.stop(t + dur + 0.02);
  }
  function noise(dur, o = {}) {
    if (!ac) return;
    const t = (o.at || now()), src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = noiseBuf; f.type = o.filter || "bandpass"; f.frequency.value = o.freq || 1200; f.Q.value = o.q || 1;
    if (o.sweep) f.frequency.exponentialRampToValueAtTime(o.sweep, t + dur);
    const v = o.vol == null ? 0.2 : o.vol;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(o.bus || sfxBus); src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.02);
  }
  // A looping noise bed whose loudness can follow the game (sizzle, stir).
  function loop(freq, q = 0.8, type = "bandpass") {
    if (!ac) return { set() {}, stop() {} };
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = noiseBuf; src.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0;
    src.connect(f); f.connect(g); g.connect(sfxBus); src.start();
    return { set(v, fr) { g.gain.setTargetAtTime(v, now(), 0.05); if (fr) f.frequency.setTargetAtTime(fr, now(), 0.05); },
      stop() { g.gain.setTargetAtTime(0, now(), 0.05); setTimeout(() => { try { src.stop(); } catch (e) {} }, 300); } };
  }

  const fx = {
    tap() { tone(660, 0.08, { type: "triangle", vol: 0.12 }); },
    click() { tone(880, 0.05, { type: "square", vol: 0.05 }); },
    chop() { noise(0.06, { freq: 2200, q: 2, vol: 0.3 }); tone(150, 0.08, { to: 70, vol: 0.3 }); },
    knock() { tone(300, 0.05, { type: "triangle", vol: 0.2, to: 200 }); noise(0.03, { freq: 3000, vol: 0.12 }); },
    crack() { noise(0.09, { freq: 3800, q: 3, vol: 0.35 }); tone(520, 0.08, { type: "triangle", vol: 0.12, to: 380 }); },
    plip() { tone(500, 0.14, { to: 900, vol: 0.18 }); },
    splat() { noise(0.35, { freq: 900, sweep: 200, q: 0.6, vol: 0.4 }); tone(220, 0.25, { to: 60, vol: 0.2 }); },
    glug(p) { tone(220 + 500 * p, 0.09, { to: 300 + 520 * p, vol: 0.14 }); },
    swish() { noise(0.12, { freq: 1800, sweep: 900, q: 0.7, vol: 0.08 }); },
    spill() { noise(0.12, { freq: 700, q: 1, vol: 0.2 }); tone(330, 0.12, { to: 180, vol: 0.08 }); },
    ding() { tone(1568, 0.6, { vol: 0.15 }); tone(2093, 0.5, { vol: 0.08, at: now() + 0.02 }); },
    plop() { tone(380, 0.12, { to: 140, vol: 0.25 }); noise(0.05, { freq: 900, vol: 0.1 }); },
    wrong() { tone(330, 0.14, { type: "triangle", vol: 0.12 }); tone(262, 0.2, { type: "triangle", vol: 0.12, at: now() + 0.12 }); },
    rattle() { noise(0.05, { freq: 5000, q: 2, vol: 0.06 }); },
    boing() { tone(300, 0.3, { to: 700, type: "triangle", vol: 0.18 }); },
    paint() { noise(0.08, { freq: 900, q: 0.6, vol: 0.05, filter: "lowpass" }); },
    flip() { noise(0.14, { freq: 1400, sweep: 3000, vol: 0.12 }); tone(240, 0.1, { at: now() + 0.22, to: 120, vol: 0.18 }); },
    grade(level) { // 3 Perfect, 2 Great, 1 Good, 0 Oops
      const seqs = [[392, 330], [523, 659], [523, 659, 784], [523, 659, 784, 1047]];
      if (level === 0) { tone(330, 0.18, { type: "triangle", vol: 0.14 }); tone(247, 0.28, { type: "triangle", vol: 0.14, at: now() + 0.16 }); return; }
      seqs[level].forEach((f, i) => tone(f, 0.3, { type: "triangle", vol: 0.16, at: now() + i * 0.08 }));
    },
    star(i) { tone([784, 988, 1175][i] || 1319, 0.5, { type: "triangle", vol: 0.18 }); tone(([784, 988, 1175][i] || 1319) * 2, 0.4, { vol: 0.05 }); },
    spoon() { [1319, 1568, 1760, 2093, 2637].forEach((f, i) => tone(f, 0.3, { vol: 0.08, at: now() + i * 0.06 })); }
  };

  // ---- music: original bouncy retro-console kitchen tune ----
  const N = null;
  const MEL = [
    [72, 76, 79, 76, 84, 79, 76, 79], [81, 79, 76, 72, 76, N, 74, 72], [77, 81, 84, 81, 77, 76, 74, 77], [79, N, 74, 79, 83, 81, 79, 77],
    [76, 79, 84, 79, 76, 72, 76, 79], [81, 84, 81, 79, 76, 79, 81, N], [77, 74, 77, 81, 79, 83, 86, 83], [84, N, 79, 76, 72, N, N, N],
    [81, N, 81, 79, 77, N, 77, 76], [74, 76, 77, 79, 83, N, 79, N], [79, N, 79, 76, 71, N, 74, 76], [72, 74, 76, 79, 81, N, 76, N],
    [77, 79, 81, 84, 81, 79, 77, 74], [79, 81, 83, 86, 83, 79, 74, 79], [76, 79, 84, 79, 76, 79, 84, 79], [84, 83, 84, 86, 84, N, N, N]
  ];
  const ROOT = [48, 45, 41, 43, 48, 45, [38, 43], 48, 41, 43, 40, 45, 41, 43, 48, 48];
  const EIGHTH = 60 / 140 / 2;
  let musicOn = false, nextT = 0, step = 0, timer = null;
  function schedule() {
    while (nextT < now() + 0.15) {
      const bar = Math.floor(step / 8) % 16, e = step % 8, m = MEL[bar][e];
      if (m != null) tone(mtof(m), EIGHTH * 0.9, { type: "square", vol: 0.035, at: nextT, bus: musicBus });
      let r = ROOT[bar]; if (Array.isArray(r)) r = r[e < 4 ? 0 : 1];
      const bassNote = [r, N, r + 7, N, r + 12, N, r + 7, N][e];
      if (bassNote != null) tone(mtof(bassNote), EIGHTH * 1.4, { type: "triangle", vol: 0.12, at: nextT, bus: musicBus });
      if (e % 2 === 1) noise(0.03, { freq: 7000, q: 1, vol: 0.025, at: nextT, bus: musicBus });
      if (e === 0 || e === 4) tone(110, 0.1, { to: 45, vol: 0.12, at: nextT, bus: musicBus });
      nextT += EIGHTH; step++;
    }
  }
  function startMusic() {
    if (!ac || musicOn) return;
    musicOn = true; nextT = now() + 0.1; step = 0; timer = setInterval(schedule, 30);
  }
  function stopMusic() { musicOn = false; clearInterval(timer); }

  return {
    init, fx, loop, st,
    play(name, ...a) { if (ac && st.sfx && fx[name]) fx[name](...a); },
    setMusic(on) { st.music = on; if (!ac) return; musicBus.gain.setTargetAtTime(on ? MUSIC : 0, now(), 0.05); if (on) startMusic(); else stopMusic(); },
    setSfx(on) { st.sfx = on; if (ac) sfxBus.gain.setTargetAtTime(on ? 1 : 0, now(), 0.02); }
  };
})();
