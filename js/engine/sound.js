// Petits sons synthétisés (aucun fichier audio).
let ctx = null; export let soundOn = true;
export function setSound(v) { soundOn = v; }
function tone(freq, t0, dur, type = 'sine', vol = 0.15) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, ctx.currentTime + t0);
  g.gain.setValueAtTime(0, ctx.currentTime + t0); g.gain.linearRampToValueAtTime(vol, ctx.currentTime + t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t0 + dur);
  o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + t0); o.stop(ctx.currentTime + t0 + dur + 0.05);
}
export function sfx(name) {
  if (!soundOn) return;
  try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch { return; }
  switch (name) {
    case 'tap': tone(660, 0, 0.06, 'triangle', 0.08); break;
    case 'key': tone(880, 0, 0.04, 'square', 0.04); break;
    case 'wrong': tone(220, 0, 0.18, 'sawtooth', 0.08); tone(160, 0.12, 0.25, 'sawtooth', 0.08); break;
    case 'win': [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.25, 'triangle', 0.14)); break;
    case 'star': tone(1175, 0, 0.18, 'sine', 0.12); tone(1568, 0.06, 0.2, 'sine', 0.08); break;
    case 'tool': [784, 988, 1319].forEach((f, i) => tone(f, i * 0.07, 0.2, 'sine', 0.12)); break;
    case 'evil': [110, 104, 98].forEach((f, i) => tone(f, i * 0.22, 0.4, 'sawtooth', 0.12)); tone(55, 0, 1.0, 'square', 0.06); break;
    case 'scared': [880, 660, 990, 620].forEach((f, i) => tone(f, i * 0.08, 0.1, 'square', 0.06)); break;
    case 'type': tone(1400 + Math.random() * 300, 0, 0.02, 'square', 0.02); break;
    case 'open': tone(392, 0, 0.12, 'triangle', 0.1); tone(587, 0.08, 0.16, 'triangle', 0.1); break;
  }
}
