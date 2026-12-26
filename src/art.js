// The art room, 2006. The computer is called a Dollop. Everything on it is round, and none of it has a label.
import { $, h, S, UW, sleep, say, hush, phone, once, sound, turned } from './os.js';
import { makeGlenn, ALL } from './glenn.js'; import { sfx, play } from './audio.js'; import { shove, path, cornered, leap, home, patience, under, layout } from './row.js';

const PAINT = ['#ff6f91', '#ff9f5a', '#ffd34e', '#8fdc6b', '#4fd1b5', '#54b8f5', '#7d8cf7', '#b57bee', '#f27fd0'];
const SHAPE = {
  flower: '<g>' + [0, 1, 2, 3, 4].map(i => `<circle cx="${50 + 24 * Math.sin(i * 1.2566)}" cy="${50 - 24 * Math.cos(i * 1.2566)}" r="19"/>`).join('') + '</g><circle cx="50" cy="50" r="13" fill="#fff8"/>',
  bean: '<path d="M22 60C10 30 40 12 56 26c10 9 14 8 22 14 18 14 6 44-20 44-18 0-29-8-36-24z"/>', drop: '<path d="M50 10C62 32 80 46 80 64a30 27 0 0 1-60 0C20 46 38 32 50 10z"/>',
};
const THINGS = [['flower', '#ff8fb8'], ['bean', '#7fcf7a'], ['drop', '#6db7f2']];

export async function art() {
  document.body.classList.add('dol'); const D = h('div', 'dollop', '<div class="dhey"><b></b><span></span><small>just feel it</small></div>'); document.body.append(D); $('#black').hidden = true; play(null); sfx('boot'); await sleep(2400); $('.dhey', D).remove(); play('round');
  D.innerHTML = '<button class="dsnd"></button><div class="dnote" role="status" hidden><b></b><p></p></div><div class="dthings"></div><div class="drow" tabindex="0" role="application" aria-label="A row of blobs. Left and right arrows point at them. Enter picks Glenn up when he is at the end of the row."></div>';
  sound($('.dsnd', D)); const note = $('.dnote', D), row = $('.drow', D), N = phone() ? 6 : 9, dots = PAINT.slice(0, N).map((p, i) => { const b = h('i', 'dot' + (i % 3)); b.style.setProperty('--c', p); row.append(b); return b; });
  const tell = (who, t, ping = true) => { note.hidden = false; note.firstChild.textContent = who; $('p', note).textContent = t; $('button', note)?.remove(); if (ping) sfx('tink'); clearTimeout(back); };
  // What you're meant to be doing. Anybody can talk over it, and then it comes back.
  let back = 0, job = ''; const JOB = phone() ? 'Slide your finger along the blobs. They swell up. Shove him to the end of the row.' : 'Point at the blobs. They swell up. Use them to shove him to the end of the row.', CORNER = ['He’s cornered! Drag him to the trash. I don’t know which one is the trash.', 'He’s cornered! Drag him to one of the others.', 'He’s cornered! There’s only one left. Drag him to it.'];
  const task = (t, ping = false) => { job = t; tell('Carol', t, ping); }, aside = (who, t, ms = 4200) => { tell(who, t, false); back = setTimeout(() => { if (D.isConnected && !busy && !held && job) tell('Carol', job, false); }, ms / UW.speed); };
  const things = THINGS.map(([k, col], i) => { const b = h('button', 'dthing', `<svg viewBox="0 0 100 100" fill="${col}">${SHAPE[k]}</svg><span></span>`); b.setAttribute('aria-label', `A ${k}. No label. Press ${i + 1} to use it.`); b.dataset.id = k; b.onclick = () => { if (held && performance.now() - held.t > 250) drop(i); else if (!held && !busy) { sfx('letter', 1 + i * .2); tell('Dollop', 'You touched something. Well done.', false); } }; $('.dthings', D).append(b); return b; });
  const c = makeGlenn(1, { parts: { ...ALL, hat: 0 }, wear: 'folder', pose: 'idle', face: 'side' }); D.append(c);

  // Where everything is. The row is worked out from scratch every frame.
  let g = Math.ceil(N / 2), px = null, slot = null, busy = true, held = null, round = 0, streak = 0, leaps = 0, moved = performance.now(), slips = 0, asked = 0, corners = 0, away = 0, air = 0, key = null; const LEAPS = [1, 2, 1];
  const size = () => { const wide = Math.min(innerWidth - (phone() ? 16 : 80), 900), me = phone() ? 56 : 84, b = Math.min(72, (wide - me) / N); return { me, b, left: (innerWidth - me - b * N) / 2, rest: Array.from({ length: N + 1 }, (_, i) => i === g ? me : b), floor: innerHeight - (phone() ? 34 : 44) }; };
  const jump = () => { air = 1; moved = performance.now(); };
  const point = x => {
    px = x; if (busy || held || x == null) { slot = x == null ? null : slot; return; } const z = size(), to = under(z.rest, z.left, x);
    for (const s of path(slot, to)) { if (s !== slot) sfx('letter', .8 + s * .08); slot = s; if (s === g) continue; const n = shove(g, s, N); if (n === g) { if (Math.abs(s - g) === 1) moved = performance.now(); continue; } streak++; moved = performance.now(); if (streak >= 3 && leaps < LEAPS[round] && !cornered(n, N)) { leaps++; streak = 0; g = leap(g, s, N); jump(); sfx('slide'); aside('Glenn', ['Hup!', 'Over you go. Over I go.', 'I can do this all day. I can’t, actually.'][Math.min(2, round + leaps - 1)], 2600); slot = to; break; } g = n; c.g.face = 'wide'; c.g.pose = 'panic'; if (cornered(g, N)) { corners++; sfx('bonk'); task(CORNER[round]); if (corners > 2) aside('Glenn', 'Fine. I’m having a sit down. I’ll be right here.', 3000); } }
  };
  function draw() {
    if (!D.isConnected) return; requestAnimationFrame(draw); const z = size(), now = performance.now(); if (turned()) moved = now; const o = layout(z.rest, z.left, busy || held ? null : px, g, phone() ? .5 : .75, z.b * 2.1);
    if (!busy && !held && now - moved > patience([g, N], round, away, corners) / UW.speed) { moved = now; const n = home(g, N); if (n !== g && slips < 6) { if (cornered(g, N)) task(JOB); away++; g = n; air = .6; c.g.pose = 'idle'; c.g.face = 'side'; } streak = 0; if (++asked === 4) aside('Glenn', 'Has anybody in here seen a dragon? About so big?'); }
    let k = 0; for (let i = 0; i <= N; i++) { if (i === g) continue; const d = dots[k++], q = o[i], r = d.p ||= { x: q.x, w: q.w }; r.x += (q.x - r.x) * .4; r.w += (q.w - r.w) * .4; const w = r.w * .86; d.style.width = d.style.height = w + 'px'; d.style.transform = `translate(${r.x - w / 2}px, ${z.floor - w}px)`; }
    c.style.width = z.me + 'px'; c.style.height = z.me * 104 / 84 + 'px'; const me = c.p ||= { x: o[g].x }; if (!held) { me.x += (o[g].x - me.x) * .3; air = Math.max(0, air - .035); c.style.left = me.x - z.me / 2 + 'px'; c.style.top = z.floor - z.me * 104 / 84 + 3 - Math.sin(air * Math.PI) * 90 + 'px'; } else if (held.x != null) { c.style.left = held.x - z.me / 2 + 'px'; c.style.top = held.y - z.me * .5 + 'px'; me.x = held.x; }
  }
  requestAnimationFrame(draw);

  // Picking him up. Drag him, or click once to pick him up and again to put him down.
  let got; const grab = (x, y) => { if (busy || held) return; if (!cornered(g, N)) { slips++; moved = performance.now(); g = Math.max(1, Math.min(N - 1, g + (g > N / 2 ? -2 : 2))); jump(); sfx('wobble'); aside('Glenn', slips % 2 ? 'Slippery, aren’t I? Everything’s slippery in here.' : 'There’s no edge to grab. That’s not me, that’s the decor.'); return; } held = { x, y, t: performance.now() }; Object.assign(c.g, { pose: 'fall', face: 'wide' }); c.classList.add('held'); D.classList.add('carry'); sfx('pop'); hush(); tell('Glenn', ['Put me DOWN. Not there. Wherever that is.', 'Again?', 'I know how this goes. One of them’s LOUD.'][round], false); };
  const drop = i => { if (!held || things[i].classList.contains('used')) return; got?.(i); };
  const letGo = () => { held = null; c.classList.remove('held'); D.classList.remove('carry'); g = Math.ceil(N / 2); air = .8; moved = performance.now(); slot = null; Object.assign(c.g, { pose: 'idle', face: 'side' }); };
  const hit = e => things.findIndex(b => { const r = b.getBoundingClientRect(); return e.clientX > r.left - 14 && e.clientX < r.right + 14 && e.clientY > r.top - 14 && e.clientY < r.bottom + 14; }), over_ = e => { const i = hit(e); things.forEach((b, j) => b.classList.toggle('hot', j === i && !!held)); return i; };
  c.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (held) return; grab(e.clientX, e.clientY); if (held) held.down = [e.clientX, e.clientY]; });
  D.addEventListener('pointermove', e => { if (held && busy) return; if (held) { held.x = e.clientX; held.y = e.clientY; over_(e); return; } if (busy) return; const r = row.getBoundingClientRect(); point(e.clientY > r.top ? e.clientX : null); });
  D.addEventListener('pointerdown', e => { if (held || busy) return; const r = row.getBoundingClientRect(); if (e.clientY <= r.top) return; const z = size(); if (cornered(g, N) && under(z.rest, z.left, e.clientX) === g) { grab(e.clientX, e.clientY); if (held) held.down = [e.clientX, e.clientY]; return; } slot = null; point(e.clientX); });
  D.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse' && !held) point(null); if (!held || busy) return; const i = hit(e), far = held.down && Math.hypot(e.clientX - held.down[0], e.clientY - held.down[1]) > 12; if (i >= 0 && !things[i].classList.contains('used')) return drop(i); if (far) { letGo(); sfx('bonk'); job = JOB; aside('Carol', 'You dropped him. Shove him to the end again, and drop him ON something.', 5000); } else held.down = null; });
  D.addEventListener('pointercancel', () => { if (held && !busy) letGo(); }); D.addEventListener('pointerleave', () => { if (!held) point(null); });
  const keys = e => { if (busy || e.metaKey || e.ctrlKey || e.altKey || !$('#shield').hidden) return; if (held && /^[123]$/.test(e.key)) { e.preventDefault(); return drop(e.key - 1); } const z = size(), d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && !held) { e.preventDefault(); const s = Math.max(0, Math.min(N, slot == null ? (d > 0 ? 0 : N) : slot + d)); let x = z.left; for (let i = 0; i < s; i++) x += z.rest[i]; point(x + z.rest[s] / 2); } else if ((e.key === 'Enter' || e.key === ' ') && !held && !e.target.closest?.('button')) { e.preventDefault(); const r = c.getBoundingClientRect(); grab(r.left + r.width / 2, r.top - 60); if (held) tell('Carol', 'Got him. Press 1, 2 or 3 to drop him on something.', false); } }; addEventListener('keydown', keys);
  const next = () => new Promise(r => { got = i => { got = null; busy = true; r(i); }; });
  UW.art = () => ({ g, slot, N, busy, held: !!held, round, slips, used: things.map(b => b.classList.contains('used')), size: size(), c: c.getBoundingClientRect().toJSON() });

  // He's a folder. Then somebody types.
  await sleep(500); tell('Ms. Ferris, art room', 'Thank you for coming. Something keeps correcting the children. Also, I feel like we’re missing somebody.'); const ok = h('button', 'dok'); ok.setAttribute('aria-label', 'OK, probably'); note.append(ok); await once(ok); await sleep(400);
  tell('jess', 'omg gtg c u l8r'); await sleep(1500); await say(c, ['...', { pose: 'hold', face: 'side' }], ['There’s a NUMBER in it.', { pose: 'point', face: 'mad' }], ['Is that person all right?', { pose: 'shrug', face: 'worry' }], ['I mean. I’m a folder.', { pose: 'hold', face: 'side' }]); S.fixed = (S.fixed || 0) + 1;
  task(JOB, true); Object.assign(c.g, { pose: 'idle', face: 'ok' }); busy = false; moved = performance.now(); row.focus({ preventScroll: true });

  const NAME = { flower: 'flower', bean: 'bean', drop: 'raindrop' };
  while (round < 3) {
    const i = await next(), b = things[i], r = b.getBoundingClientRect(); b.classList.remove('hot'); held.x = r.left + r.width / 2; held.y = r.top + r.height * .3; b.classList.add('used'); const tag = $('span', b);
    if (round === 0) {
      sfx('crash'); D.classList.add('loud'); Object.assign(c.g, { pose: 'panic', face: 'wide' }); await sleep(180); sfx('error'); await sleep(500); D.classList.remove('loud'); tag.textContent = 'VOLUME'; await say(c, ['WHAT?', { pose: 'hold', face: 'wide' }], ['THAT WAS THE VOLUME? WHY IS IT A ' + NAME[b.dataset.id].toUpperCase() + '?', { pose: 'shrug', face: 'mad' }]); letGo(); job = JOB; sfx('tink'); aside('Ms. Ferris', 'So that’s what that does. Do try the others. One of them must be the trash.', 5500);
    } else if (round === 1) {
      sfx('slide'); D.classList.add('flip'); await sleep(900); tag.textContent = 'UPSIDE DOWN'; c.classList.add('over'); await say(c, ['Who needs a button for THIS?', { pose: 'shrug', face: 'mad' }]); D.classList.remove('flip'); await sleep(500); letGo(); c.g.face = 'worry'; tell('Brad, Assistant Manager', 'Hi! It looks like you’re shoving a wizard. I got promoted!'); job = JOB; const last = things.find(x => !x.classList.contains('used')); setTimeout(() => { if (D.isConnected && !busy && !held && !cornered(g, N)) aside('Ms. Ferris', `Then the ${NAME[last.dataset.id]} is the trash. I’ve been putting homework in the ${NAME[b.dataset.id]}.`, 6000); }, 4200 / UW.speed);
    } else {
      play(null); sfx('poof'); c.classList.add('sunk'); tag.textContent = 'TRASH'; await sleep(1200); tell('Carol', 'Got him. He’s in the trash. That’s the end of that.'); await sleep(2400); tell('Dollop', 'Letting Glenn out. Have a lovely day!'); await sleep(1300);
    }
    round++; leaps = streak = slips = corners = 0; if (round < 3) { busy = false; moved = performance.now(); }
  }
  c.classList.remove('sunk', 'over'); D.classList.remove('carry'); removeEventListener('keydown', keys); held = null; g = Math.ceil(N / 2); air = 1; sfx('pop'); Object.assign(c.g, { pose: 'wave', face: 'wide' }); await sleep(900);
  await say(c, ['It let me OUT.', { pose: 'hold', face: 'wide' }], ['The TRASH. Let me OUT.', { pose: 'shrug', face: 'side' }], ['Where I’m from, you go in the bin and you stay in the bin. You have a good think.', { pose: 'hips', face: 'mad' }], ['Who LIVES like this?', { pose: 'panic', face: 'mad' }], ['I’m going to go and find a computer with a Start button.', { pose: 'hips', face: 'side' }]);
  c.style.transition = 'translate 1.1s steps(18)'; Object.assign(c.g, { pose: 'panic', face: 'happy' }); c.style.translate = innerWidth + 'px 0'; sfx('slide'); await sleep(1300); tell('Ms. Ferris', 'Was that who we were missing?'); await sleep(2400); D.remove(); document.body.classList.remove('dol'); UW.art = null;
}
