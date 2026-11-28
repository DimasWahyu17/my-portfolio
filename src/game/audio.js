/** Suara mesin, angin, dan nada (Web Audio API, tanpa file audio). */
export function createAudio() {
  let ac = null, eng, engGain, windGain, muted = false;

  const init = () => {
    if (ac) { ac.resume?.(); return; }
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      eng = ac.createOscillator(); eng.type = 'sawtooth';
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
      engGain = ac.createGain(); engGain.gain.value = 0;
      eng.connect(lp); lp.connect(engGain); engGain.connect(ac.destination); eng.start();
      const buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const noise = ac.createBufferSource(); noise.buffer = buf; noise.loop = true;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900;
      windGain = ac.createGain(); windGain.gain.value = 0;
      noise.connect(bp); bp.connect(windGain); windGain.connect(ac.destination); noise.start();
    } catch { ac = null; }
  };
  const step = (speed01) => {
    if (!ac) return;
    const t = ac.currentTime, m = muted ? 0 : 1, r = Math.max(0, Math.min(1, speed01));
    eng.frequency.setTargetAtTime(48 + r * 70, t, 0.1);
    engGain.gain.setTargetAtTime(m * (0.02 + r * 0.03), t, 0.1);
    windGain.gain.setTargetAtTime(m * r * 0.05, t, 0.1);
  };
  const chime = (i) => {
    if (!ac || muted) return;
    const t = ac.currentTime;
    [0, 4, 7].forEach((n, k) => {
      const o = ac.createOscillator(), v = ac.createGain(), s = t + k * 0.09;
      o.type = 'sine'; o.frequency.value = 440 * 2 ** ((i * 2 + n) / 12);
      v.gain.setValueAtTime(0, s); v.gain.linearRampToValueAtTime(0.08, s + 0.02); v.gain.exponentialRampToValueAtTime(0.001, s + 0.7);
      o.connect(v); v.connect(ac.destination); o.start(s); o.stop(s + 0.8);
    });
  };
  return { init, step, chime, toggleMute: () => (muted = !muted), close: () => ac?.close?.() };
}
