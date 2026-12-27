// Seven years of other people's stuff. None of it matters. Most of it works.
import { $, h, S, UW, win, box, hint, icon, phone } from './os.js';
import { makeGlenn, diane, W as GW, H as GH } from './glenn.js'; import { sfx, play, playing } from './audio.js'; import { saw } from './letter.js'; import { hi } from './hi.js'; import { desk } from './desk.js'; import { printer, encyclo } from './office.js';

/** Glenn has left the computer, one way or the other. */
const away = () => UW.act === 'shutdown' && S.end !== 'kept';
const opened = S.toys = new Set(), windows = {};
/** Open a window, or bring it forward if it's already open. */
function one(id, opts, fill) {
  if (windows[id]?.el.isConnected) return windows[id].front();
  const W = windows[id] = win(opts); fill(W);
  W.at((innerWidth - W.el.offsetWidth) * (.35 + Math.random() * .3), Math.max(6, (innerHeight - 40 - W.el.offsetHeight) * (.25 + Math.random() * .3)));
}
const pick = a => a[Math.random() * a.length | 0];
const dragonPic = () => { const c = document.createElement('canvas'); c.width = GW; c.height = GH; c.getContext('2d').putImageData(diane(0), 0, 0); return c; };
/** A list on top, and a yellow box that shows whatever you clicked. */
function lister(W, art, items, first, onpick) {
  W.body.innerHTML = '<div class="rows"></div><div class="peek"></div>'; const [rows, peek] = W.body.children; peek.textContent = first;
  for (const [name, side, text] of items) { const b = h('button', '', '<span></span><span></span><small></small>'); b.children[0].append(icon(art, 24)); b.children[1].textContent = name; b.children[2].textContent = side; b.onclick = () => { for (const o of rows.children) o.classList.toggle('on', o === b); peek.textContent = text; onpick?.(name); }; rows.append(b); }
}

// ---- Solitaire. Click a card and it goes wherever it can. Every king is Glenn.
function solitaire(W) {
  const SUIT = ['♠\uFE0E', '♥\uFE0E', '♣\uFE0E', '♦\uFE0E'], RANK = 'A 2 3 4 5 6 7 8 9 10 J Q K'.split(' '); let stock, waste, found, tab;
  W.body.innerHTML = '<div class="felt"><div class="toprow"></div><div class="tab"></div></div><p class="note"></p>'; const top = $('.toprow', W.body), cols = $('.tab', W.body), note = $('.note', W.body);
  const red = c => c.s % 2, fits = (c, p) => { const t = p.at(-1); return t ? t.up && t.r === c.r + 1 && red(t) !== red(c) : c.r === 12; }, home = c => found[c.s].length === c.r;
  const KING = ['Oh! Hello. I’m working.', 'I’m all four kings. They only paid for one wizard.', 'Put me on the empty one. I like a corner.', 'The queens are also me. In a different hat.'];
  const deal = () => { const d = []; for (let s = 0; s < 4; s++) for (let r = 0; r < 13; r++) d.push({ s, r, up: false }); for (let i = 51; i; i--) { const j = Math.random() * (i + 1) | 0; [d[i], d[j]] = [d[j], d[i]]; } tab = Array.from({ length: 7 }, (_, i) => d.splice(0, i + 1)); tab.forEach(p => { p.at(-1).up = true; }); stock = d; waste = []; found = [[], [], [], []]; note.textContent = 'Click a card and it finds its own way.'; draw(); };
  const face = (c, fn) => { const b = h('button', 'pc ' + (c.up ? red(c) ? 'red' : '' : 'down')); if (c.up) { b.append(h('span', '', RANK[c.r] + SUIT[c.s])); if (c.r === 12 && !away()) { const m = document.createElement('canvas'); m.width = 44; m.height = 46; m.getContext('2d').drawImage(makeGlenn(1, { face: pick(['happy', 'side', 'ok']) }), -20, -10); b.append(m); } b.setAttribute('aria-label', RANK[c.r] + ' of ' + ['spades', 'hearts', 'clubs', 'diamonds'][c.s]); } else b.setAttribute('aria-label', 'Face-down card'); if (fn) b.onclick = fn; return b; };
  const go = (from, i) => {
    const run = from.slice(i), c = run[0]; if (!c.up) return; if (c.r === 12) note.textContent = away() ? 'There’s nobody on this one.' : pick(KING);
    let to = run.length === 1 && home(c) ? found[c.s] : tab.find(p => p !== from && p.length && fits(c, p)) || (c.r === 12 && (i || from === waste) ? tab.find(p => !p.length) : null);
    if (!to) return sfx('wobble'); to.push(...from.splice(i)); if (from.length && from !== waste) from.at(-1).up = true; sfx('letter', 1.2); draw(); if (found.every(f => f.length === 13)) { note.textContent = away() ? 'You won.' : 'You won! Glenn is proud of you. All four of him.'; sfx('right'); }
  };
  const gap = t => h('div', 'pc none', t || '');
  const draw = () => {
    const st = stock.length ? face({ up: false }) : h('button', 'pc none', '↻'); st.setAttribute('aria-label', 'Deck'); st.onclick = () => { if (stock.length) { const c = stock.pop(); c.up = true; waste.push(c); } else { stock = waste.reverse(); stock.forEach(c => { c.up = false; }); waste = []; } sfx('shut'); draw(); };
    top.replaceChildren(st, waste.length ? face(waste.at(-1), () => go(waste, waste.length - 1)) : gap(), h('i'), ...found.map((f, s) => f.length ? face(f.at(-1)) : gap(SUIT[s])));
    cols.replaceChildren(...tab.map(p => { const d = h('div'); let y = 0; p.forEach((c, i) => { const b = face(c, () => go(p, i)); b.style.top = y + 'px'; y += c.up ? 19 : 7; d.append(b); }); return d; }));
  };
  const again = h('button', '', 'Deal again'); again.onclick = deal; W.foot.append(again); deal();
}

// ---- Dragon Sweeper.
function sweeper(W) {
  const N = 8, DRAGONS = 9; let cells, on, flag = false; W.body.innerHTML = '<div class="field"></div><p class="note"></p>'; const field = $('.field', W.body), note = $('.note', W.body);
  const near = i => { const x = i % N, y = i / N | 0, o = []; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if ((a || b) && x + a >= 0 && x + a < N && y + b >= 0 && y + b < N) o.push(i + a + b * N); return o; };
  const show = i => { const c = cells[i]; if (c.open || c.flag) return; c.open = true; c.el.className = 'open'; const n = near(i).filter(k => cells[k].d).length; c.el.textContent = n || ''; c.el.dataset.n = n; if (!n) near(i).forEach(show); };
  const mark = c => { if (c.open || !on) return; c.flag = !c.flag; c.el.replaceChildren(...(c.flag ? [icon('hat', 16)] : [])); sfx('letter'); };
  const start = () => {
    on = true; let laid = false; note.textContent = `${DRAGONS} dragons are asleep in here. Don’t wake them.`;
    cells = Array.from({ length: N * N }, (_, i) => { const e = h('button'), c = { el: e }; e.setAttribute('aria-label', `Row ${(i / N | 0) + 1}, column ${i % N + 1}`); e.oncontextmenu = v => { v.preventDefault(); mark(c); };
      e.onclick = () => { if (!on) return; if (flag) return mark(c); if (c.flag) return; if (!laid) { laid = true; const safe = new Set([i, ...near(i)]); let n = DRAGONS; while (n) { const k = Math.random() * N * N | 0; if (!safe.has(k) && !cells[k].d) { cells[k].d = 1; n--; } } }
        if (c.d) { on = false; for (const o of cells) if (o.d) { o.el.className = 'open bad'; o.el.replaceChildren(icon('dragon', 24)); } sfx('wrong'); note.textContent = 'You woke Diane. They’re all Diane.'; return; }
        show(i); if (cells.every(o => o.d || o.open)) { on = false; sfx('right'); note.textContent = 'You did it! Diane slept great.'; } }; return c; });
    field.replaceChildren(...cells.map(c => c.el));
  };
  const f = h('button', '', 'Place hats: off'), a = h('button', '', 'New game'); f.onclick = () => { flag = !flag; f.textContent = `Place hats: ${flag ? 'on' : 'off'}`; }; a.onclick = start; W.foot.append(f, a); start();
}

// ---- Paint, and the artist's back catalogue.
function paint(W) {
  const COL = ['#1a1430', '#d8344a', '#ff9a2e', '#ffd84a', '#4fbf7a', '#3a7ad8', '#6b4fc4', '#f3b98f', '#ffffff']; let col = COL[0], last = null, n = -1;
  W.body.innerHTML = '<canvas class="easel" width="160" height="104"></canvas><div class="pots"></div><p class="note">Go on. Nobody will mark it.</p>'; const c = $('.easel', W.body), g = c.getContext('2d'), pots = $('.pots', W.body), note = $('.note', W.body);
  const r = (f, ...a) => { g.fillStyle = f; g.fillRect(...a); }, clear = () => r('#fff', 0, 0, 160, 104), dab = (x, y) => r(col, x - 1, y - 1, 3, 3);
  const stroke = (f, w, ...p) => { g.fillStyle = f; for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [x, y] = p[i], k = Math.max(1, Math.hypot(x - a, y - b)); for (let t = 0; t <= k; t++) g.fillRect(Math.round(a + (x - a) * t / k - w / 2), Math.round(b + (y - b) * t / k - w / 2), w, w); } };
  const blob = (f, x, y, a) => { g.fillStyle = f; for (let j = -a; j <= a; j++) { const w = Math.sqrt(a * a - j * j) | 0; g.fillRect(x - w, y + j, w * 2 + 1, 1); } }, text = (s, x, y, f = '#1a1430') => { g.fillStyle = f; g.font = '16px Term, monospace'; g.fillText(s, x, y); };
  const wiz = (x, y, k = 1) => { stroke('#6b4fc4', 3, [x, y + 14], [x - 10 * k, y + 46], [x + 10 * k, y + 46], [x, y + 14]); blob('#f3b98f', x, y + 8, 7); stroke('#c4bde4', 3, [x - 4, y + 13], [x, y + 24], [x + 4, y + 13]); stroke('#6b4fc4', 3, [x - 9, y + 2], [x + 9, y + 2], [x + 2, y - 15], [x - 6, y + 2]); r('#1a1430', x - 3, y + 7, 2, 2); r('#1a1430', x + 3, y + 7, 2, 2); };
  const PICS = [
    ['ME_BUT_TALL.BMP', 'By Glenn. “Based on a true story.”', () => { stroke('#6b4fc4', 5, [80, 30], [56, 100], [104, 100], [80, 30]); stroke('#6b4fc4', 7, [70, 42], [38, 34], [32, 14]); stroke('#6b4fc4', 7, [90, 42], [122, 34], [128, 14]); blob('#f3b98f', 32, 13, 6); blob('#f3b98f', 128, 13, 6); blob('#f3b98f', 80, 22, 9); stroke('#6b4fc4', 4, [66, 14], [94, 14], [82, 1], [70, 14]); r('#1a1430', 76, 20, 2, 3); r('#1a1430', 83, 20, 2, 3); text('9 ft', 8, 96); }],
    ['DIANE.BMP', 'By Glenn. “She held still. She’s very good at that.”', () => { blob('#4fbf7a', 84, 66, 26); blob('#4fbf7a', 56, 36, 15); stroke('#4fbf7a', 8, [64, 44], [76, 56]); stroke('#ffd84a', 3, [50, 24], [48, 14]); stroke('#ffd84a', 3, [62, 24], [66, 14]); r('#fff', 50, 30, 6, 7); r('#1a1430', 51, 32, 2, 4); stroke('#4fbf7a', 5, [106, 74], [134, 60], [146, 72]); stroke('#1a1430', 2, [42, 42], [54, 45]); text('rawr', 10, 24); }],
    ['CAROL.BMP', 'By Glenn. “Not to scale. She’s worse.”', () => { stroke('#d8344a', 3, [80, 46], [80, 76], [66, 98]); stroke('#d8344a', 3, [80, 76], [94, 98]); stroke('#d8344a', 3, [54, 52], [80, 56], [106, 42]); blob('#d8344a', 80, 32, 14); stroke('#1a1430', 3, [68, 22], [62, 8]); stroke('#1a1430', 3, [92, 22], [98, 8]); stroke('#1a1430', 2, [72, 25], [78, 29]); stroke('#1a1430', 2, [88, 25], [82, 29]); r('#fff', 73, 30, 3, 3); r('#fff', 84, 30, 3, 3); stroke('#fff', 2, [74, 41], [80, 38], [86, 41]); text('SEPERATE!', 4, 14, '#d8344a'); }],
    ['THE_KIDS.BMP', 'By Glenn. “I ran out of page.”', () => { for (let i = 0; i < 40; i++) { const x = 10 + i % 10 * 15, y = 22 + (i / 10 | 0) * 21; blob(['#f3b98f', '#a8683f', '#6b4024', '#ffd9b8'][i * 7 % 4], x, y, 4); stroke(COL[1 + i * 5 % 6], 3, [x, y + 7], [x, y + 12]); } text('+ 174', 116, 13); }],
    ['US.BMP', 'By Glenn. Saved today.', () => { wiz(56, 38); stroke('#1a1430', 2, [104, 52], [104, 74], [96, 90]); stroke('#1a1430', 2, [104, 74], [112, 90]); blob('#1a1430', 104, 44, 7); blob('#fff', 104, 44, 5); stroke('#1a1430', 2, [100, 45], [104, 48], [108, 45]); stroke('#1a1430', 2, [67, 62], [86, 66], [104, 58]); r('#4fbf7a', 0, 90, 160, 14); text('ME', 48, 102, '#fff'); text('YOU', 94, 102, '#fff'); }],
  ];
  const at = e => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 160 | 0, (e.clientY - b.top) / b.height * 104 | 0]; };
  c.onpointerdown = e => { e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch {} last = at(e); dab(...last); }; c.onpointermove = e => { if (!last) return; const p = at(e); stroke(col, 3, last, p); last = p; }; c.onpointerup = c.onpointercancel = () => { last = null; };
  COL.forEach((f, i) => { const b = h('button', i ? '' : 'on'); b.style.background = f; b.setAttribute('aria-label', ['Black', 'Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Purple', 'Skin', 'White'][i]); b.onclick = () => { col = f; for (const o of pots.children) o.classList.toggle('on', o === b); }; pots.append(b); });
  const op = h('button', '', 'Open Glenn’s'), cl = h('button', '', 'New'); op.onclick = () => { const [t, s, f] = PICS[n = (n + 1) % PICS.length]; clear(); f(); saw(t); W.name.textContent = t + ' - Paint'; note.textContent = s; }; cl.onclick = () => { clear(); W.name.textContent = 'untitled - Paint'; note.textContent = 'A blank page. Terrifying.'; }; W.foot.append(op, cl); clear();
}

// ---- The rest of the programs.
const MAIL = [
  ['Mouse, Room 12', 'Mar 1999', 'The ball is missing from the mouse. I think a child has eaten it. Please advise. Carol'], ['Re: Mouse, Room 12', 'Mar 1999', 'Update: he’s fine. We have the ball back. Nobody wants it. Carol'],
  ['Got it working!', 'Sep 1997', 'Stayed until nine putting Spell Castle on Computer 9. The little wizard waved at me. I waved back. Nobody saw. Carol'], ['Two seperate invoices', 'Nov 1998', 'Please send two seperate invoices, as they are for two seperate things. Carol'],
  ['Can we keep ONE?', 'May 2004', 'I know they’re all going. But Room 12’s still runs, and the kids like the wizard. It wouldn’t cost anything. Carol'], ['Re: Can we keep ONE?', 'May 2004', 'No.'], ['FWD: FWD: LUCKY GNOME!!!', 'Jan 2003', 'Send this gnome to 10 coworkers or your printer will jam FOREVER. (It was already jammed. I sent it anyway. Carol)'],
];
const AWAY = { ask: 'Away: At work! Somebody finally logged in!!', progress: 'Busy: holding something heavy', hide: 'Offline. Definitely offline. Keep scrolling.', popups: 'Away: calling my friends', dialup: 'Away: moving out', properly: 'Away: for good, probably', bin: 'Away: in the bin. It’s okay.' };
const GOING = { gone: 'Offline', saved: 'Away: in somebody’s pocket', kept: 'Online! ONLINE!!' };
const TUNES = [['SPELL_CASTLE_theme_REAL.mp3', '3.1 MB', 'theme'], ['sneaky_song(1)(1).mp3', '2.8 MB', 'hide'], ['POPUP_dance_remix_LOUD.mp3', '4.4 MB', 'ads'], ['old_man_humming.wav', '9.9 MB', 'hum'], ['sad_one_DONT_OPEN.mp3', '2.2 MB', 'sad'], ['on_hold_forever.mp3', '61 MB', 'hold'], ['free_ringtone.mp3.exe', '6 KB', '']];
const papers = {
  teal: () => '', clouds: () => { const c = document.createElement('canvas'); c.width = 128; c.height = 96; const g = c.getContext('2d'); g.fillStyle = '#5f9fd8'; g.fillRect(0, 0, 128, 96); for (const [x, y, k] of [[30, 26, 1], [96, 66, 1.2], [70, 14, .6], [18, 78, .7]]) for (const [f, dy] of [['#c3dcf2', 3], ['#ffffff', 0]]) { g.fillStyle = f; for (const [a, b, w, hh] of [[-16, 0, 32, 8], [-9, -6, 16, 8], [2, -4, 11, 6]]) g.fillRect(Math.round(x + a * k), Math.round(y + b * k + dy), Math.round(w * k), Math.round(hh * k)); } return `url(${c.toDataURL()}) 0 0/384px`; },
  diane: () => { const c = document.createElement('canvas'); c.width = c.height = 112; const g = c.getContext('2d'); g.fillStyle = '#e98ab0'; g.fillRect(0, 0, 112, 112); g.drawImage(dragonPic(), 14, 4); return `url(${c.toDataURL()})`; }, principal: () => 'repeating-linear-gradient(45deg, #b8860b 0 22px, #7a2338 22px 44px)',
};
/** Somebody could write back to that last one. UW.reply says when. */
function mail(W) {
  $('#junk [data-id=mail]')?.classList.remove('nudge'); lister(W, 'mail', S.end === 'gone' ? [['Computer 9', 'Just now', 'Did he say anything? Carol'], ...MAIL] : MAIL, 'Somebody forgot to log out.', name => { saw(name); W.foot.replaceChildren(); if (UW.reply && name === 'Re: Can we keep ONE?') { const b = h('button', '', 'Reply'); b.onclick = () => UW.reply?.(); W.foot.append(b); } });
}
function buddies(W) {
  lister(W, 'buddy', [['GlennTheWizard412', away() ? 'offline' : 'now', (UW.act === 'shutdown' ? GOING[S.end] : AWAY[UW.act]) || AWAY.ask], ['xX_dragongrl_Xx', '3:12 PM', 'Away: brb dinner (she’s been at dinner since 2002)'], ['TylerRulez88', 'idle', 'Away: if u can read this ur NOSY'], ['Mrs_Alvarez_Rm12', 'idle', 'Away: Please do not message me during math, Tyler.'], S.end !== 'kept' && /^(bin|shutdown)$/.test(UW.act) ? ['Diane', 'offline', 'Last message: rawr'] : ['Diane', 'online', 'rawr'], ['PRINTER_2', 'online', 'help']], '1 buddy is online. It’s the printer.', name => {
    W.foot.replaceChildren(); if (name !== 'GlennTheWizard412') return; const b = h('button', '', 'Say hi'); b.onclick = () => { b.remove(); const t = hi(); $('.peek', W.body).textContent = t ? `GlennTheWizard412: ${t}` : 'GlennTheWizard412 is offline. Your message was not sent.'; }; W.foot.append(b);
  });
}
function tunes(W) {
  const was = playing(); lister(W, 'music', TUNES.map(([a, b]) => [a, b, `Now playing: ${a}`]), '3 people are sharing. All of them are you.', name => { const s = TUNES.find(t => t[0] === name)[2]; if (s) { play(s); return; } sfx('error'); $('.peek', W.body).textContent = 'That was a virus. It’s all right, the other viruses ate it.'; });
  const stop = h('button', '', 'Stop'), shut = W.close; stop.onclick = () => { play(null); $('.peek', W.body).textContent = 'Silence. You can hear the fan.'; }; W.foot.append(stop); const act = UW.act; W.close = () => { shut(); if (UW.act === act) play(was); };
}
function tidy(W) {
  W.body.innerHTML = '<canvas class="blocks" width="300" height="150"></canvas><p class="note"></p>'; const c = $('.blocks', W.body), g = c.getContext('2d'), note = $('.note', W.body), X = 30, Y = 15; let me = 200, t = 0; const cell = Array.from({ length: X * Y }, (_, i) => i < 60 ? 1 : Math.random() < .5 ? 2 : 0), COL = ['#ffffff', '#3a7ad8', '#d8344a'];
  const put = i => { g.fillStyle = '#d6d2c4'; g.fillRect(i % X * 10, (i / X | 0) * 10, 10, 10); g.fillStyle = i === me ? '#6b4fc4' : COL[cell[i]]; g.fillRect(i % X * 10 + 1, (i / X | 0) * 10 + 1, 8, 8); }; cell[me] = 1; cell.forEach((_, i) => put(i)); note.textContent = '1% done. About 9 hours left.';
  const go = setInterval(() => { if (!W.el.isConnected) return clearInterval(go); const a = cell.indexOf(0), b = cell.indexOf(2); if (b < 0 || a < 0) { note.textContent = 'All tidy. One block won’t hold still.'; } else { const k = a < b ? a : b; cell[b] = 0; cell[k] = 1; put(b); put(k); } if (++t % 24 === 0) { const o = me; do me = Math.random() * X * Y | 0; while (cell[me] !== 1); put(o); put(me); } if (t % 9 === 0) sfx('disk'); }, 140);
  c.onclick = e => { const b = c.getBoundingClientRect(), i = ((e.clientX - b.left) / b.width * X | 0) + ((e.clientY - b.top) / b.height * Y | 0) * X; if (i === me) { sfx('wobble'); note.textContent = 'The purple one says: “Excuse me. I live here.”'; } };
}
function saver() {
  const s = h('div', 'saver'), c = makeGlenn(2, { pose: 'dance', face: 'happy' }); if (away()) c.style.visibility = 'hidden'; s.append(c, h('p', '', 'Click to wake up')); document.body.append(s); let x = 40, y = 60, vx = 2.2, vy = 1.7, hue = 0; const bye = e => { e.preventDefault(); e.stopPropagation(); s.remove(); removeEventListener('keydown', bye, true); clearInterval(go); };
  const go = setInterval(() => { x += vx; y += vy; let n = 0; if (x < 0 || x > innerWidth - 168) { vx = -vx; x = Math.max(0, Math.min(innerWidth - 168, x)); n++; } if (y < 0 || y > innerHeight - 208) { vy = -vy; y = Math.max(0, Math.min(innerHeight - 208, y)); n++; } if (n && !away()) { hue += 70; c.style.filter = `hue-rotate(${hue}deg)`; sfx(n > 1 ? 'right' : 'blip'); } c.style.transform = `translate(${x}px, ${y}px)`; }, 25);
  s.addEventListener('click', bye); addEventListener('keydown', bye, true);
}
function page(W) {
  W.body.classList.add('site'); W.body.innerHTML = '<div class="crawl"><span>*** WELCOME TO TYLERS PAGE *** IT IS AWSOME *** NO GIRLS (except my sister she helped) ***</span></div><h3>UNDER CONSTRUCTION!!!</h3><div class="pic"></div><p class="load"></p><p>My top 3 things: 1. dragons 2. bread 3. recess</p><p>You are visitor number <b>000043</b></p><button>Read my guestbook</button><div class="guests" hidden><p><b>GlennTheWizard412:</b> Great page. “Awesome” has an E in it. 9/10.</p><p><b>tylers mom:</b> Very proud of you. Bed in ten minutes.</p><p><b>TylerRulez88:</b> hi me</p></div>';
  const pic = $('.pic', W.body), load = $('.load', W.body); pic.append(dragonPic()); let p = 0; const go = setInterval(() => { if (!W.el.isConnected) return clearInterval(go); p = Math.min(100, p + 2); pic.firstChild.style.clipPath = `inset(0 0 ${100 - p}% 0)`; load.textContent = p < 100 ? `Loading picture... ${p}%` : 'dragon.gif (NOT MINE DONT SUE)'; if (p === 100) clearInterval(go); }, 420); $('button', W.body).onclick = e => { saw('guestbook'); e.target.nextSibling.hidden = false; e.target.remove(); };
}
function display(W) {
  W.body.innerHTML = '<p>Wallpaper</p>'; for (const [k, n] of [['teal', 'Plain (sensible)'], ['clouds', 'Clouds'], ['diane', 'Diane, repeated'], ['principal', 'Principal’s Choice']]) { const b = h('button', 'opt' + ((S.paper || 'teal') === k ? ' on' : ''), n); b.onclick = () => { S.paper = k; $('#screen').style.background = papers[k](); $('#screen').classList.toggle('papered', k !== 'teal'); for (const o of W.body.querySelectorAll('.opt')) o.classList.toggle('on', o === b); sfx('letter'); }; W.body.append(b); }
}
const folders = n => { if (n > 7) return box('New Folder (8)', 'Empty.\n\nYou came a long way for this.', 'folder'); const W = win({ title: `New Folder (${n})`, art: 'folder', w: 260, x: .3 + n * .05, y: .1 + n * .07, body: '<div class="bins"></div>' }), b = h('button', 'icon'); b.append(icon('folder', 48), h('span', '', `New Folder (${n + 1})`)); b.onclick = () => folders(n + 1); $('.bins', W.body).append(b); };
let fish = 0; const FISH = ['asdf jkl;', 'asdf jkl;\n\nThe fish would like you to sit up straight.', 'asdf jkl;\n\nThe fish has heard about Glenn. The fish has no comment.'];

/** [id, label, picture, what happens]. The first ones are the best ones, since a small phone only has room for ten or so. */
export const JUNK = [
  ['cards', 'Solitaire', 'cards', () => one('cards', { title: 'Solitaire', art: 'cards', w: 430 }, solitaire)], ['gum', 'Under the Desk', 'gum', () => one('gum', { title: 'Under the Desk', art: 'gum', w: 372 }, W => desk(W, away))],
  ['paint', 'Paint', 'paint', () => one('paint', { title: 'untitled - Paint', art: 'paint', w: 420 }, paint)],
  ['mail', 'Carol’s Mail', 'mail', () => one('mail', { title: 'Mail: carol@district', art: 'mail', w: 500 }, mail)], ['tunes', 'TuneBandit', 'music', () => one('tunes', { title: 'TuneBandit', art: 'music', w: 460 }, tunes)],
  ['web', 'The Internet', 'web', () => one('web', { title: 'TYLERS PAGE', art: 'web', w: 420 }, page)], ['mines', 'Dragon Sweeper', 'dragon', () => one('mines', { title: 'Dragon Sweeper', art: 'dragon', w: 340 }, sweeper)],
  ['buddy', 'BuddyTalk', 'buddy', () => one('buddy', { title: 'BuddyTalk', art: 'buddy', w: 420 }, buddies)], ['saver', 'Screen Saver', 'saver', saver], ['secret', 'MARCUS_<wbr>SECRET.TXT', 'doc', () => box('MARCUS_SECRET.TXT', 'butt butt butt butt butt butt butt butt butt butt butt butt butt\n\n(It goes on like this for some time.)', 'doc')],
  ['fish', 'Type Reef', 'fish', () => box('Type Reef', FISH[fish++ % 3], 'fish')], ['paper', 'Display', 'paper', () => one('paper', { title: 'Display', art: 'paper', w: 300 }, display)], ['tidy', 'Disk Tidy', 'blocks', () => one('tidy', { title: 'Disk Tidy', art: 'blocks', w: 360 }, tidy)],
  ['nest', 'New Folder (3)', 'folder', () => folders(3)], ['y2k', 'Y2K_<wbr>PLAN.DOC', 'doc', () => box('Y2K_PLAN.DOC', '1. Turn it off before midnight.\n2. Turn it on again.\n3. Is it 1900?\n4. If it is 1900, call Carol.', 'doc')],
  ['print', 'Printer', 'printer', () => one('print', { title: 'Printer', art: 'printer', w: 360 }, printer)], ['book', 'Encyclo ’97', 'book', () => one('book', { title: 'Encyclo ’97', art: 'book', w: 440 }, encyclo)],
  ['guard', 'VirusGuard ’01', 'shield', () => box('VirusGuard ’01', 'Your protection ran out 1,096 days ago.\n\nThreats found: 1\nName: Glenn\nThreat level: “aw”', 'shield')], ['short', 'Shortcut to Shortcut', 'short', () => box('Shortcut to Shortcut', 'This shortcut points to “Shortcut to Shortcut to Shortcut.”\n\nThat one points back here.', 'short')],
];
const NOTICE = ['Oh, sure. Open that. I’ll just stand here.', 'I’m being uninstalled and you’re playing with the icons.', 'Take as long as you like. Really. Hours.', 'That one’s good, actually.'];
const LOOKING = ['Good idea. Have a look around. I’ll hold the letter.', 'Anything in there?', 'He won’t care about that. Will he?', 'I’d put that in. I’d put everything in.'];
function use(id, fn) { opened.add(id); saw(id); fn(); const g = $('.wiz .glenn'); if (g && g.style.visibility !== 'hidden' && UW.act !== 'support') hint(g, (UW.act === 'bin' ? LOOKING : NOTICE)[(S.nosy = (S.nosy ?? -1) + 1) % 4], 0, 3200); }
const button = ([id, label, art, fn]) => { const b = h('button', 'icon'); b.dataset.id = id; b.append(icon(art, 48), h('span', '', label)); b.onclick = () => use(id, fn); return b; };
export const litter = () => $('#junk').replaceChildren(...JUNK.map(button));
export const programs = () => one('programs', { title: 'Programs', art: 'folder', w: phone() ? 360 : 520, body: '<div class="bins scroll"></div>' }, W => $('.bins', W.body).append(...JUNK.map(button)));
