// A 2004 sound card, more or less. All tunes are original.
let ac, master, music, fx, noise, wave, song = null, want = null, t0 = 0, idx = 0;
export let muted = false; try { muted = localStorage.getItem('uninstall-wizard-mute') === '1'; } catch {}
const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = n => { const m = /^([A-G])(#|b)?(\d)$/.exec(n); return 440 * 2 ** ((SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] ? -1 : 0) + (m[3] - 4) * 12 - 9) / 12); };
const CH = { Am: 'A C E', Dm: 'D F A', E: 'E G# B', F: 'F A C', C: 'C E G', G: 'G B D', Em: 'E G B' };
const THEME = 'G4:.5 C5:.5 E5:.5 G5:.5 E5 C5 A5:.5 G5:.5 F5:.5 E5:.5 F5 D5 G4:.5 C5:.5 E5:.5 G5:.5 E5 C5 D5:.5 E5:.5 D5:.5 B4:.5 G4:2 A4:.5 C5:.5 E5:.5 A5:.5 G5 E5 F5:.5 E5:.5 D5:.5 C5:.5 A4 C5 B4:.5 D5:.5 G5:.5 F5:.5 E5 D5 C5:1.5 G4:.5 C5:2';
const SONGS = {
  theme: { bpm: 138, bar: 4, lead: 'pulse', hat: 1, chords: 'C F C G Am F G C', mel: THEME },
  hum: { bpm: 76, bar: 4, lead: 'hum', chords: '', mel: THEME },
  hide: { bpm: 118, bar: 4, lead: 'pluck', chords: 'Am Am Dm E Am F E Am', mel: 'A4:.5 r:.5 C5:.5 r:.5 E5 r A4:.5 r:.5 C5:.5 r:.5 D#5 r D5:.5 r:.5 F5:.5 r:.5 A5 r G#5:.5 r:.5 E5:.5 r:.5 B4 r A4:.5 B4:.5 C5:.5 D5:.5 E5 r F5:.5 r:.5 C5:.5 r:.5 A4 r B4:.5 r:.5 G#4:.5 r:.5 E4 r A4:2 r:2' },
  ads: { bpm: 184, bar: 4, lead: 'pulse', hat: 1, chords: 'Am G F E Am G F E', mel: 'A5:.5 A5:.5 E5:.5 A5:.5 C6 A5 G5:.5 G5:.5 D5:.5 G5:.5 B5 G5 F5:.5 F5:.5 C5:.5 F5:.5 A5 F5 E5:.5 F5:.5 E5:.5 D5:.5 E5 G#5 A5:.5 C6:.5 B5:.5 A5:.5 E5 A5 G5:.5 B5:.5 A5:.5 G5:.5 D5 G5 F5:.5 A5:.5 G5:.5 F5:.5 C5 F5 E5:.5 G#5:.5 B5:.5 G#5:.5 E5:2' },
  hold: { bpm: 112, bar: 4, lead: 'bell', chords: 'C Am Dm G C Am F G', mel: 'E5 G5:.5 E5:1.5 C5 r:.5 D5:.5 C5 A4:1.5 r:.5 F5 A5:.5 F5:1.5 D5 r:.5 E5:.5 D5 B4:1.5 r:.5 E5:.5 E5:.5 G5 E5:1.5 r:.5 C5 D5:.5 E5:1.5 A4 F5 E5:.5 D5:1.5 C5 B4 D5 G4:2' },
  sad: { bpm: 66, bar: 3, lead: 'bell', chords: 'F C Dm Am F G C C', mel: 'A4 C5 E5 D5:1.5 C5:.5 G4 F4 A4 D5 C5:3 A4 C5 F5 E5:1.5 D5:.5 B4 C5:3 r:3' },
  round: { bpm: 84, bar: 4, lead: 'bell', chords: 'C Em F G C Am F G', mel: 'G5:1.5 E5:.5 C5 r B4 E5 G5:2 A5:1.5 G5:.5 F5 r D5 G5 B4:2 E5:1.5 G5:.5 C6 r A5 E5 C5:2 F5:1.5 A5:.5 G5 F5 D5:2 r:2' },
  lobby: { bpm: 104, bar: 4, lead: 'pluck', hat: 1, chords: 'Dm G C Am Dm G C C', mel: 'F5 r:.5 A5:.5 F5 D5 D5:.5 F5:1.5 B4 r E5 r:.5 G5:.5 E5 C5 C5:.5 E5:1.5 A4 r F5:.5 F5:.5 A5 F5:.5 D5:1.5 B4:.5 D5:.5 F5 D5 r E5:.5 G5:.5 E5 D5 C5 G4:.5 C5:1.5 r:2' },
};
for (const s of Object.values(SONGS)) {
  const ev = []; let t = 0;
  for (const tok of s.mel.split(' ')) { const [n, l] = tok.split(':'), len = l ? +l : 1; if (n !== 'r') ev.push({ t, f: hz(n), len, v: 'lead' }); t += len; }
  const ch = s.chords ? s.chords.split(' ') : []; ch.forEach((c, i) => { const n = CH[c].split(' '), at = i * s.bar; ev.push({ t: at, f: hz(n[0] + '2'), len: s.bar * .7, v: 'bass' }); for (let k = 1; k < s.bar; k++) ev.push({ t: at + k, f: hz(n[k % 2 + 1] + '3'), v: 'arp' }); if (s.hat) for (let k = 0; k < s.bar; k++) ev.push({ t: at + k + .5, v: 'hat' }); });
  s.len = t; s.ev = ev.sort((a, b) => a.t - b.t);
}
export function unlock() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = muted ? 0 : .5; master.connect(ac.destination);
    music = ac.createGain(); music.gain.value = .45; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3000; music.connect(lp); lp.connect(master); fx = ac.createGain(); fx.gain.value = .85; fx.connect(master);
    const re = new Float32Array(16), im = new Float32Array(16); for (let i = 1; i < 16; i++) re[i] = 2 / (i * Math.PI) * Math.sin(i * Math.PI * .25); wave = ac.createPeriodicWave(re, im);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    setInterval(tick, 60);
  } catch { ac = null; }
}
export function mute(m) { muted = m; try { localStorage.setItem('uninstall-wizard-mute', m ? '1' : '0'); } catch {} if (ac) master.gain.setTargetAtTime(m ? 0 : .5, ac.currentTime, .03); }
export const play = n => { want = n; }, playing = () => want;
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
function tick() {
  if (!ac || ac.state !== 'running') return;
  if (want !== (song?.name ?? null)) { song = want ? { ...SONGS[want], name: want } : null; t0 = ac.currentTime + .15; idx = 0; }
  if (!song) return; const b = 60 / song.bpm;
  for (;;) {
    if (idx >= song.ev.length) { t0 += song.len * b; idx = 0; } const e = song.ev[idx], at = t0 + e.t * b; if (at > ac.currentTime + .18) break; idx++; if (at < ac.currentTime - .1) continue;
    if (e.v === 'hat') hiss(at, .03, .04, 7000, music); else if (e.v === 'bass') tone(e.f, at, e.len * b, 'triangle', .22, music); else if (e.v === 'arp') tone(e.f, at, .16, 'triangle', .09, music);
    else if (song.lead === 'pluck') tone(e.f, at, .22, 'triangle', .18, music); else if (song.lead === 'bell') tone(e.f * 2, at, 1.2, 'sine', .1, music); else if (song.lead === 'hum') tone(e.f / 2, at, e.len * b * .95, 'sine', .3, music); else tone(e.f, at, e.len * b * .85, 'pulse', .07, music);
  }
}
function tone(f, at, len, type, g, bus = fx, f2) { const o = ac.createOscillator(), a = ac.createGain(); type === 'pulse' ? o.setPeriodicWave(wave) : o.type = type; o.frequency.setValueAtTime(f, at); if (f2) o.frequency.exponentialRampToValueAtTime(f2, at + len); a.gain.setValueAtTime(0, at); a.gain.linearRampToValueAtTime(g, at + .008); a.gain.exponentialRampToValueAtTime(.0008, at + len); o.connect(a); a.connect(bus); o.start(at); o.stop(at + len + .03); }
function hiss(at, len, g, freq, bus = fx, type = 'highpass') { const n = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(); n.buffer = noise; f.type = type; f.frequency.value = freq; a.gain.setValueAtTime(g, at); a.gain.exponentialRampToValueAtTime(.0008, at + len); n.connect(f); f.connect(a); a.connect(bus); n.start(at, Math.random() * .5); n.stop(at + len + .02); }
export function sfx(n, x = 1) {
  if (!ac || ac.state !== 'running') return; const t = ac.currentTime, seq = (a, d, len, type, g) => a.forEach((f, i) => tone(f, t + i * d, len, type, g));
  ({
    click: () => { hiss(t, .012, .16, 3000); hiss(t + .05, .01, .08, 4500); }, open: () => seq([523, 784], .05, .09, 'triangle', .12), shut: () => seq([784, 523], .05, .09, 'triangle', .1),
    blip: () => tone(210 * x * (.92 + Math.random() * .16), t, .04, 'pulse', .05), ding: () => tone(880, t, .5, 'sine', .22), error: () => { tone(196, t, .28, 'pulse', .13); tone(147, t + .12, .34, 'pulse', .13); },
    boot: () => { seq([262, 392, 523, 659], .16, 1.6, 'sine', .13); tone(131, t, 2.2, 'triangle', .2); }, bye: () => { seq([659, 523, 392, 262], .2, 1.6, 'sine', .12); }, beep: () => tone(1000, t, .12, 'square', .07),
    disk: () => { for (let i = 0; i < 7; i++) if (Math.random() < .7) hiss(t + i * .045, .02, .12, 900 + Math.random() * 900, fx, 'bandpass'); }, floppy: () => { for (let i = 0; i < 6; i++) { tone(70 + (i % 3) * 14, t + i * .13, .09, 'sawtooth', .13); hiss(t + i * .13, .05, .1, 500, fx, 'lowpass'); } },
    chunk: () => { hiss(t, .05, .3, 700, fx, 'lowpass'); tone(110, t, .08, 'square', .12, fx, 70); }, rip: () => hiss(t, .3, .3, 2400, fx, 'bandpass'), wobble: () => tone(260 + Math.random() * 160, t, .12, 'triangle', .14, fx, 180), slide: () => tone(900, t, .6, 'triangle', .16, fx, 140),
    poof: () => { hiss(t, .5, .4, 700, fx, 'lowpass'); seq([1200, 900, 600], .05, .2, 'sine', .06); }, right: () => seq([523, 659, 784, 1047], .08, .25, 'pulse', .08), wrong: () => seq([330, 247], .14, .22, 'pulse', .1), letter: () => tone(520 * x, t, .08, 'triangle', .18),
    creak: () => tone(320, t, .35, 'sawtooth', .05, fx, 210), bonk: () => { tone(170, t, .16, 'sine', .5, fx, 60); hiss(t, .05, .12, 1200, fx, 'bandpass'); }, crash: () => { tone(90, t, .7, 'square', .16, fx, 50); hiss(t, .3, .2, 1500, fx, 'bandpass'); }, off: () => { tone(1800, t, .3, 'sine', .1, fx, 60); hiss(t, .06, .2, 1000, fx, 'lowpass'); }, pop: () => tone(500 + Math.random() * 500, t, .09, 'pulse', .09, fx, 1200),
    tink: () => seq([1900, 2500], .04, .25, 'sine', .1), modem: () => { [1200, 2100, 980, 1650, 1200, 2250].forEach((f, i) => tone(f, t + i * .16, .14, 'square', .03)); for (let i = 0; i < 9; i++) hiss(t + 1 + i * .19, .2, .11, 900 + (i % 3) * 900, fx, 'bandpass'); tone(420, t + 1.1, 1.5, 'sawtooth', .025, fx, 1300); }, crackle: () => { for (let i = 0; i < 8; i++) hiss(t + i * .05, .03, .2, 1500 + Math.random() * 2000, fx, 'bandpass'); },
    ring: () => { for (let i = 0; i < 10; i++) tone(i % 2 ? 480 : 620, t + i * .05, .05, 'sine', .12); },
  })[n]?.();
}
