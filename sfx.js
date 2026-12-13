// Körkort Family – short sound effects made with Web Audio (no sound files).
// Soft and short on purpose. Off with Me › Sounds. On iPhone they follow the silent switch.
(function () {
  const KEY = 'korkortFamily.sfx';
  let ctx = null, master = null;
  const on = () => { try { return localStorage.getItem(KEY) !== 'off'; } catch (e) { return true; } };
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) { }
  function ac() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => { }); return ctx; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    ctx = new C(); master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination); return ctx;
  }
  // The first touch unlocks audio on iOS.
  const unlock = () => { const c = ac(); if (c) { const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(master); s.start(0); } };
  document.addEventListener('touchend', unlock, { once: true, passive: true }); document.addEventListener('click', unlock, { once: true });
  function tone(f, t0, dur, { type = 'sine', vol = 0.3, to = 0, att = 0.008 } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t0); if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + att); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.02);
  }
  function noise(t0, dur, vol, freq) {
    const n = Math.floor(ctx.sampleRate * dur), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = b; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol; s.connect(f); f.connect(g); g.connect(master); s.start(t0);
  }
  const SOUNDS = {
    ok: (t) => { tone(659, t, 0.12, { vol: 0.22 }); tone(988, t + 0.08, 0.22, { vol: 0.2 }); },
    bad: (t) => { tone(247, t, 0.16, { type: 'triangle', vol: 0.22 }); tone(185, t + 0.11, 0.26, { type: 'triangle', vol: 0.2 }); },
    win: (t) => { [523, 659, 784, 1047].forEach((f, i) => { tone(f, t + i * 0.09, 0.32, { type: 'triangle', vol: 0.18 }); tone(f * 2, t + i * 0.09, 0.2, { vol: 0.05 }); }); tone(1047, t + 0.36, 0.6, { vol: 0.12 }); },
    done: (t) => { tone(523, t, 0.18, { type: 'triangle', vol: 0.18 }); tone(659, t + 0.12, 0.3, { type: 'triangle', vol: 0.16 }); },
    badge: (t) => { [1319, 1568, 1976, 2637].forEach((f, i) => tone(f, t + i * 0.06, 0.25, { vol: 0.09 })); },
    bump: (t) => { noise(t, 0.18, 0.5, 420); tone(110, t, 0.15, { vol: 0.25, to: 60 }); },
    beep: (t) => { tone(1250, t, 0.07, { vol: 0.12, att: 0.004 }); }
  };
  KF.sfx = (name) => { if (!on() || !SOUNDS[name]) return; const c = ac(); if (!c || c.state !== 'running' && c.state !== 'suspended') return; try { SOUNDS[name](c.currentTime + 0.01); } catch (e) { } };
  KF.sfxOn = on;
  KF.setSfx = (v) => { try { localStorage.setItem(KEY, v ? 'on' : 'off'); } catch (e) { } };
})();
