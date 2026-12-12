// Optional ambient sound, generated in the browser (no audio files): the courtyard fountain and a
// soft, slowly breathing chord. Off by default; created on the first click of the Sound button.
export function createSound() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return { set() {}, cue() {} };
  const ctx = new AC();
  const master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);

  // fountain: filtered noise with a slow shimmer
  const len = ctx.sampleRate * 3;
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let b = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b = 0.97 * b + 0.03 * w; d[i] = w * 0.55 + b * 2.2; }
  }
  const noise = ctx.createBufferSource(); noise.buffer = buf; noise.loop = true;
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = 0.6;
  const hs = ctx.createBiquadFilter(); hs.type = 'highshelf'; hs.frequency.value = 4000; hs.gain.value = -8;
  const water = ctx.createGain(); water.gain.value = 0.12;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.23;
  const lfoG = ctx.createGain(); lfoG.gain.value = 0.035; lfo.connect(lfoG); lfoG.connect(water.gain);
  noise.connect(bp); bp.connect(hs); hs.connect(water); water.connect(master);

  // pad: D major with an added ninth, very soft, each voice breathing at its own pace
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = 0.4;
  const pad = ctx.createGain(); pad.gain.value = 0.05; lp.connect(pad); pad.connect(master);
  const notes = [73.42, 146.83, 220.0, 277.18, 329.63, 440.0];
  const oscs = notes.map((f, i) => {
    const o = ctx.createOscillator(); o.type = i % 2 ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = (i - 2.5) * 3;
    const g = ctx.createGain(); g.gain.value = 0.16 / (1 + i * 0.35);
    const l = ctx.createOscillator(); l.frequency.value = 0.05 + i * 0.017;
    const lg = ctx.createGain(); lg.gain.value = g.gain.value * 0.6; l.connect(lg); lg.connect(g.gain);
    o.connect(g); g.connect(lp); l.start();
    return o;
  });

  noise.start(); lfo.start(); oscs.forEach((o) => o.start());

  return {
    set(on) {
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(on ? 0.9 : 0, t + (on ? 1.6 : 0.6));
    },
    // a soft bell when you sit down
    cue() {
      if (master.gain.value < 0.05) return;
      const t = ctx.currentTime;
      [587.33, 880, 1174.66].forEach((f, i) => {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
        const g = ctx.createGain(); g.gain.setValueAtTime(0, t + i * 0.09);
        g.gain.linearRampToValueAtTime(0.06, t + i * 0.09 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 2.4);
        o.connect(g); g.connect(master); o.start(t + i * 0.09); o.stop(t + i * 0.09 + 2.5);
      });
    },
  };
}
