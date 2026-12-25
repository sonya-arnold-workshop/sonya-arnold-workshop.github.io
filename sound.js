// Every sound here is made in code, so there are no files to download or licenses to track.
let soundOn = true, AC, MASTER;
function audio() {
  if (!AC) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; AC = new A(); MASTER = AC.createGain(); MASTER.gain.value = .5; MASTER.connect(AC.destination); }
  if (AC.state === 'suspended') AC.resume();
  return AC;
}
// one note: pitch, start, length, loudness, wave shape, pitch to slide to
function note(f, at = 0, len = .12, vol = .2, type = 'sine', to = 0) {
  const t = AC.currentTime + at, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  o.connect(g).connect(MASTER); o.start(t); o.stop(t + len + .02);
}
// a burst of filtered noise: good for paper, wood and air
function puff(at = 0, len = .1, vol = .2, from = 1200, to = 1200, q = 1) {
  const t = AC.currentTime + at, n = Math.floor(AC.sampleRate * len), b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = q;
  f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + len * .25); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  s.connect(f).connect(g).connect(MASTER); s.start(t);
}
const SOUNDS = {
  click: ['Click', () => { note(620, 0, .045, .13, 'triangle', 420); }],
  door: ['Shop door', () => { puff(0, .22, .12, 300, 700, 3); note(1568, .16, .7, .16); note(2093, .27, .9, .13); note(3136, .27, .5, .04); }],
  box: ['Box off the shelf', () => { puff(0, .09, .3, 260, 180, 1.5); note(190, 0, .1, .22, 'sine', 120); }],
  open: ['Drawer', () => { puff(0, .13, .16, 500, 1300, 1.2); }],
  copy: ['Copied', () => { note(740, 0, .07, .14, 'triangle'); note(1109, .07, .12, .14, 'triangle'); }],
  done: ['Lights on', () => { [523, 659, 784, 1047].forEach((f, i) => note(f, i * .075, .32, .14, 'triangle')); note(2093, .32, .6, .05); }],
  undo: ['Undo', () => { note(520, 0, .1, .1, 'triangle', 390); }],
  tick: ['Reel tick', () => { note(900, 0, .02, .07, 'square'); }],
  land: ['Reel lands', () => { note(330, 0, .1, .18, 'triangle', 260); puff(0, .05, .12, 700, 500); }],
  card: ['Card flip', () => { puff(0, .16, .3, 900, 3600, .8); note(420, .13, .05, .1, 'triangle', 300); }],
  right: ['Right answer', () => { note(659, 0, .14, .15, 'triangle'); note(988, .1, .26, .15, 'triangle'); }],
  almost: ['Almost', () => { note(587, 0, .13, .12, 'triangle'); note(587, .13, .16, .1, 'triangle'); }],
  wrong: ['Not quite', () => { note(311, 0, .16, .14, 'triangle'); note(247, .13, .26, .13, 'triangle'); }]
};
function sfx(name) { if (!soundOn || !SOUNDS[name]) return; try { if (audio()) SOUNDS[name][1](); } catch {} }
