// Under the Desk. Flick gum at gum. Somebody has to, and it's more fun than the work order.
import { $, h, S, UW, sleep, hint, hush } from './os.js'; import { makeGlenn, ALL } from './glenn.js'; import { sfx } from './audio.js'; import { where } from './hi.js';
import { COLS, FLOOR, MISSES, HAT, DESKS, FLAVOURS, inset, width, lay, at, near, stick, recess, flavours, clear, full } from './gum.js';

const D = 14, RH = 12, TOP = 9, CW = COLS * D, CH = 206, OX = CW / 2, OY = 190, K = '#1a1430', LINE = TOP + FLOOR * RH + 3;
const INK = { m: ['#5fcf9a', '#2f9a6c', '#c8f5df'], c: ['#e0506a', '#a32a45', '#ffc0cb'], g: ['#8d6be0', '#5a3fa8', '#d9cbff'], b: ['#4aa0ea', '#2668ad', '#c4e4ff'], y: ['#f5cf4a', '#b98d1c', '#fff3b8'] };
/** A chewed wad, 13 across. Every flavour has its own tooth marks, so you don't need the colours. */
const MARK = { m: [[4, 6, 5, 1]], c: [[4, 4, 1, 1], [8, 4, 1, 1], [5, 5, 1, 1], [7, 5, 1, 1], [6, 6, 1, 1], [5, 7, 1, 1], [7, 7, 1, 1], [4, 8, 1, 1], [8, 8, 1, 1]], g: [[5, 5, 3, 3]], b: [[4, 4, 1, 5], [6, 4, 1, 5], [8, 4, 1, 5]], y: [[8, 4, 1, 1], [7, 5, 1, 1], [6, 6, 1, 1], [5, 7, 1, 1], [4, 8, 1, 1], [5, 4, 1, 1], [4, 5, 1, 1], [8, 7, 1, 1], [7, 8, 1, 1]] };
const wads = {}; const wad = f => wads[f] ||= (() => {
  const c = document.createElement('canvas'); c.width = c.height = 13; const g = c.getContext('2d'), r = (s, ...a) => { g.fillStyle = s; g.fillRect(...a); };
  if (f === HAT) { r(K, 0, 9, 13, 3); r('#6b4fc4', 1, 10, 11, 1); r(K, 3, 5, 7, 4); r(K, 4, 2, 5, 4); r(K, 6, 0, 4, 3); r('#5a40b0', 4, 6, 5, 3); r('#5a40b0', 5, 3, 3, 3); r('#5a40b0', 7, 1, 2, 2); r('#ffd84a', 5, 6, 2, 2); return c; }
  const [a, d, l] = INK[f]; r(K, 3, 0, 7, 13); r(K, 0, 3, 13, 7); r(K, 1, 1, 11, 11); r(a, 3, 1, 7, 11); r(a, 1, 3, 11, 7); r(a, 2, 2, 9, 9); r(d, 3, 10, 7, 2); r(d, 10, 4, 2, 6); r(l, 3, 2, 3, 1); r(l, 2, 3, 1, 2); for (const m of MARK[f]) r(d, ...m); return c;
})();

// He tries to be good about it. `in` means he climbs right into the window.
const VISITS = [
  { say: ['Hey. Did you forget about me?', 'Just checking.'], pose: 'wave', face: 'side' },
  { say: ['I’m being uninstalled today. It’s sort of the whole thing.', 'But no. Finish your gum.'], pose: 'hips', face: 'mad' },
  { say: ['Fine. Use my hat. It’s my good one.'], pose: 'hold', face: 'ok', hat: 1 },
  { say: ['Left. LEFT. Your other left.', 'I would have got that one.'], pose: 'hips', face: 'side' },
  { say: ['One more desk, and then we uninstall me. Deal?'], pose: 'hold', face: 'happy' },
  { say: ['That was more than one desk.', 'I’m not mad. Go again.'], pose: 'hips', face: 'side' },
];
const BIN = { 0: ['Hey. Did you forget about me? I was in the bin.', 'I climbed out. Don’t tell the bin.'], 1: ['You’re supposed to be deciding if I get deleted.', 'But no. Finish your gum.'], 4: ['One more desk, and then you decide. Deal?'] };
const LATER = [{ say: ['Dwayne. You have 26 tests to grade.', 'Is that your old desk?'], pose: 'wave', face: 'side' }, ...VISITS.slice(2, 4)];
/** When he can't come over, he can still have an opinion. */
const SHOUT = { progress: 'Are you playing a GAME? I’m HOLDING something!', support: 'Is that gum? I’m on the phone and I can hear gum.', dialup: 'I’m on a WIRE. How’s your gum?', properly: 'I’m packing my entire life over here. How’s the gum?' };
const FIRST = 35, AGAIN = 40;

export function desk(W, away) {
  W.body.innerHTML = `<div class="under"><canvas width="${CW}" height="${CH}" tabindex="0" role="application" aria-label="Under the Desk. Left and right arrows aim. Space flicks the gum."></canvas></div><p class="note"></p>`;
  const box = $('.under', W.body), cv = $('canvas', box), g = cv.getContext('2d'), note = $('.note', W.body); g.imageSmoothingEnabled = false;
  let n = 0, b, cur, next, aim = 0, shot = null, bits = [], miss = 0, over = false, guest = null, played = 0, last = -1e9, visits = 0, shut = false;
  const X = (r, c) => c * D + D / 2 + inset(b, r) * D / 2, Y = r => TOP + r * RH + 6, name = () => /^Mrs/.test(DESKS[n].who) ? 'Mrs. Alvarez’s desk' : `${DESKS[n].who}’s desk`;
  const deal = () => { const f = flavours(b); return f.length ? f[Math.random() * f.length | 0] : FLAVOURS[0]; };
  const tell = t => { note.textContent = t; }, left = () => { const k = MISSES - miss; tell(`${name()}. ${k === 1 ? 'One more miss' : k + ' misses'} until recess is over.`); };
  const start = i => { n = i; b = lay(DESKS[n]); cur = deal(); next = deal(); miss = 0; shot = null; bits = []; over = false; W.foot.replaceChildren(); tell(`${name()}. ${DESKS[n].says}`); };
  const end = (t, label, i) => { over = true; tell(t); const o = h('button', '', label); o.onclick = () => { start(i); cv.focus({ preventScroll: true }); }; W.foot.replaceChildren(o); };
  const fire = () => { if (over || shot) return; last = performance.now(); shot = { x: OX, y: OY, dx: Math.sin(aim) * 4, dy: -Math.cos(aim) * 4, f: cur }; cur = next; next = deal(); sfx('letter', .7); };
  const land = () => {
    const { x, y, f } = shot; let best, bd = 1e9; shot = null;
    for (let r = 0; r <= b.rows.length; r++) for (let c = 0; c < width(b, r); c++) { if (at(b, r, c) || (r && !near(b, r, c).some(p => at(b, ...p)))) continue; const d = Math.hypot(X(r, c) - x, Y(r) - y); if (d < bd) { bd = d; best = [r, c]; } }
    const { popped, fell } = stick(b, ...best, f), all = [...popped, ...fell]; for (const p of all) bits.push({ x: X(p.r, p.c), y: Y(p.r), dx: Math.random() * 2 - 1, dy: -Math.random() * 1.6, f: p.f });
    if (all.length) { sfx('pop'); if (fell.length > 2) setTimeout(() => sfx('pop'), 90); left(); } else { sfx('chunk'); if (++miss === MISSES) { miss = 0; recess(b); sfx('ring'); tell('Recess is over. More gum.'); } else left(); }
    if (f === HAT) tell(fell.length ? 'It’s a very good hat.' : 'It’s a good hat.');
    if (clear(b)) { sfx('right'); const end5 = n === DESKS.length - 1; end(end5 ? 'Every desk in Room 12 is clean. Nobody will ever know it was you.' : `${name()} is clean. You feel nothing. Next.`, end5 ? 'Start over' : 'Next desk', end5 ? 0 : n + 1); } else if (full(b)) { sfx('wrong'); end('It’s in your hair now.', 'Try again', n); }
    if (!clear(b)) { const f2 = flavours(b); if (cur !== HAT && !f2.includes(cur)) cur = deal(); if (next !== HAT && !f2.includes(next)) next = deal(); }
  };
  const step = () => {
    for (let i = 0; shot && i < 2; i++) { shot.x += shot.dx / 2; shot.y += shot.dy / 2; if (shot.x < D / 2 || shot.x > CW - D / 2) { shot.dx = -shot.dx; shot.x = Math.max(D / 2, Math.min(CW - D / 2, shot.x)); sfx('click'); } if (shot.y <= Y(0) || b.rows.some((l, r) => l.some((f, c) => f && Math.hypot(X(r, c) - shot.x, Y(r) - shot.y) < 11))) land(); }
    bits = bits.filter(p => { p.x += p.dx; p.y += p.dy += .28; return p.y < CH + 10; });
  };
  const draw = () => {
    const r = (f, ...a) => { g.fillStyle = f; g.fillRect(...a); }, put = (f, x, y) => g.drawImage(wad(f), Math.round(x - 6.5), Math.round(y - 6.5));
    r('#7d5531', 0, 0, CW, CH); for (let y = 22; y < CH; y += 23) r('#704a29', 0, y, CW, 1); for (let i = 0; i < 9; i++) r('#8a6039', i * 53 % 150, 14 + i * 21, 26, 1); r('#4a2f19', 0, 0, CW, TOP); r('#a87a4b', 0, TOP - 2, CW, 1); for (let x = 2; x < CW; x += 12) r('#e8d9c0', x, LINE, 5, 1);
    b.rows.forEach((l, y) => l.forEach((f, c) => f && put(f, X(y, c), Y(y)))); r('#d8b45a', OX - 24, OY + 9, 48, 5); for (let x = OX - 22; x < OX + 24; x += 4) r('#6b4a1c', x, OY + 9, 1, (x - OX + 22) % 8 ? 2 : 3);
    if (!over && !shot) for (let i = 3; i < 9; i++) { let x = OX + Math.sin(aim) * i * 9; const y = OY - Math.cos(aim) * i * 9; x = Math.abs(x); x = x > CW ? 2 * CW - x : x; r('#fff6dc', Math.round(x) - 1, Math.round(y) - 1, 2, 2); }
    if (!over) { put(next, OX - 40, OY + 4); if (!shot) put(cur, OX, OY); } if (shot) put(shot.f, shot.x, shot.y); for (const p of bits) put(p.f, p.x, p.y);
  };

  const point = e => { const q = cv.getBoundingClientRect(), x = (e.clientX - q.left) / q.width * CW - OX, y = OY - (e.clientY - q.top) / q.height * CH; aim = Math.max(-1.35, Math.min(1.35, Math.atan2(x, Math.max(y, 1)))); };
  let held = false; cv.onpointerdown = e => { e.preventDefault(); cv.focus({ preventScroll: true }); try { cv.setPointerCapture(e.pointerId); } catch {} held = true; point(e); }; cv.onpointermove = point; cv.onpointerup = e => { if (!held) return; held = false; point(e); fire(); }; cv.onpointercancel = () => { held = false; };
  cv.onkeydown = e => { const k = { ArrowLeft: -.06, ArrowRight: .06 }[e.key]; if (k) aim = Math.max(-1.35, Math.min(1.35, aim + k)); else if (e.key === ' ' || e.key === 'Enter') { if (!e.repeat) fire(); } else return; e.preventDefault(); };

  /** He leaves wherever he was, comes over, says his piece and goes back. The story always wins. */
  const visit = async (from, v) => {
    const c = guest = makeGlenn(1, { pose: 'idle', face: 'side' }), gone = () => shut || !c.isConnected || !$('#shield').hidden || !from.isConnected && UW.act !== 'later'; let shoo = false; from.style.opacity = 0; box.append(c); c.style.right = '-90px'; sfx('creak'); await sleep(60); c.style.right = '0px'; await sleep(600);
    c.onclick = () => { if (shoo) return; shoo = true; sfx('bonk'); hint(c, 'Ow. Okay. Now there’s gum on me.', { pose: 'hips', face: 'sad' }, 2400); };
    const wait = async ms => { for (let t = 0; t < ms && !gone() && !shoo; t += 100) await sleep(100); };
    for (const t of v.say) { if (gone() || shoo) break; hint(c, t, { pose: v.pose, face: v.face }, 3600); await wait(3900); }
    if (v.hat && !gone() && !shoo && !over) { cur = HAT; c.g.parts = { ...ALL, hat: 0 }; sfx('tink'); for (let i = 0; i < 300 && cur === HAT && !gone() && !shoo; i++) await sleep(100); if (cur === HAT) { cur = clear(b) ? FLAVOURS[0] : deal(); c.g.parts = { ...ALL }; } else { await wait(1400); if (!gone() && !shoo) { hint(c, 'Can I have it back? It’s sticky. That’s fine. Everything’s fine.', { face: 'worry' }, 3600); await wait(3900); } } }
    if (shoo) for (let i = 0; i < 24 && !gone(); i++) await sleep(100); if (!gone()) { c.style.right = '-90px'; await sleep(500); } else if ($('#shield').hidden) hush(); c.remove(); from.style.opacity = ''; guest = null;
  };
  const bother = () => {
    const i = visits++, act = UW.act; if (away() || (act === 'later' && S.end !== 'kept')) return i || tell('Nobody comes to bother you.'); if (!$('#shield').hidden) return visits--; const from = where();
    if (act === 'later' && from) return visit(from, LATER[i % LATER.length]); if (act === 'hide') return i || tell('Something nearby is trying very hard not to say anything.'); if (!from) return visits--; // he'll come when there's somewhere to come from
    if (act === 'ask' && !from.g) return i || hint(from, '...Is somebody playing a game out there?', 0, 3600); if (SHOUT[act]) return i || hint(from, SHOUT[act], 0, 3600);
    if (act === 'ask' || act === 'bin') { const k = i < 6 ? i : 3 + i % 3; visit(from, act === 'bin' && BIN[k] ? { ...VISITS[k], say: BIN[k] } : VISITS[k]); }
  };
  UW.gum = () => ({ b, cur, next, shot, n, over, visits, guest, start, later: v => { played = v; last = performance.now(); }, aim: v => { aim = v; }, fire });
  start(0); let t0 = performance.now(), due = 0; const loop = t => {
    if (!W.el.isConnected) { shut = true; return; } requestAnimationFrame(loop); const dt = Math.min(.1, (t - t0) / 1000); t0 = t; due = Math.min(6, due + dt * 60 * Math.min(UW.speed, 4)); while (due >= 1) { step(); due--; } draw();
    if (t - last < 12e3 && !guest) { played += dt * UW.speed; if (played > FIRST + visits * AGAIN) bother(); }
  }; requestAnimationFrame(loop); setTimeout(() => cv.focus({ preventScroll: true }), 0);
}
