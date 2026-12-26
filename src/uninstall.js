// Part one: the wizard, the drawing of a progress bar, and three very bad hiding places.
import { $, h, S, UW, sleep, once, win, box, say, hint, hush, write, icon, icons, addIcon, dropIcon, clock, clearWins, phone } from './os.js';
import { makeGlenn } from './glenn.js'; import { sfx, play } from './audio.js'; import { litter } from './junk.js'; import { saw } from './letter.js'; import { clip } from './clip.js';

// Glenn, loose on the desktop.
export const G = { el: null };
export function glennAt(fx, fy, g = {}, scale = phone() ? 1 : 2) { G.el?.remove(); const c = G.el = makeGlenn(scale, g); $('#stage').append(c); const w = 84 * scale, t = 104 * scale; c.style.left = Math.round(fx * (innerWidth - w)) + 'px'; c.style.top = Math.round(fy * (innerHeight - 40 - t)) + 'px'; return c; }
export async function runOff(line) { const c = G.el; if (!c) return; Object.assign(c.g, { pose: 'panic', face: 'wide' }); if (line) hint(c, line, 0, 1300); c.classList.add('run'); sfx('slide'); await sleep(40); c.style.left = innerWidth + 40 + 'px'; await sleep(1150); c.remove(); G.el = null; hush(); }

const ORDER = ['Remove Spell Castle', 'Empty the Recycle Bin', 'Shut it down'];
/** Carol's list. It comes with a paperclip. */
export function order(done = S.done || 0) { const r = list(done), w = $('#over').lastChild; if (!$('.clip', w)) clip(w, done); return r.then(x => { hush(); return x; }); }
function list(done) {
  S.done = done; if (S.end === 'kept') return box('Work Order 0614', 'Room 12, Computer 9\n\n☑ Remove Spell Castle\n☑ Put it back\n' + (done > 2 ? '☑' : '☐') + ' Leave it on\n\nThe truck comes at 3:00. It can have the other ones.\n\nCarol, District IT', 'note');
  return box('Work Order 0614', `Room 12, Computer 9\n\n${ORDER.map((o, i) => `${i < done ? '☑' : '☐'} ${o}`).join('\n')}\n\nThe truck comes at 3:00. It’s only old software.\n\nCarol, District IT`, 'note');
}

export function desktop() {
  $('#black').hidden = true; clock('2:14 PM'); litter();
  addIcon('pc', 'This Computer', 'pc', () => box('This Computer', 'Computer 9.\n\nMemory: 64 MB.\nIt remembers more than that.', 'pc'));
  addIcon('order', 'Work Order', 'note', () => order());
  addIcon('bin', 'Recycle Bin', 'bin', () => box('Recycle Bin', 'The Recycle Bin has two book reports in it.\n\nBoth are called FINAL.', 'bin'));
  addIcon('disk', 'Floppy (A:)', 'floppy', () => box('Floppy (A:)', 'One blank disk, 1,440 KB.\n\nThe label says “MINE” in crayon.', 'floppy'));
}

/** One page of the wizard. */
export async function page(W, title, paras, g, ...btn) { Object.assign(W.glenn.g, { pose: 'idle', face: 'ok' }, g); const pg = $('.pg', W.body); pg.innerHTML = '<h2></h2><div></div>'; $('h2', pg).textContent = title; W.foot.replaceChildren(...btn.map(b => { const e = h('button', '', b.replace('!', '')); e.disabled = true; return e; })); await write(pg.lastChild, W.glenn, paras); return btn.length ? W.choose(...btn) : 0; }
export function wizard(title = 'Spell Castle Uninstall Wizard', art = 'castle') {
  const W = win({ title, art, w: 600, cls: 'wiz', body: '<div class="side"></div><div class="pg"></div>', onshake: d => W.onshake?.(d), onx: () => { sfx('error'); hint(W.glenn, ['You can’t close me. I’m modal.', 'Ooh. So close to being a real button.', 'That X is decorative.'][S.x = ((S.x ?? -1) + 1) % 3]); } });
  W.glenn = makeGlenn(2); $('.side', W.body).append(W.glenn); W.at((innerWidth - W.el.offsetWidth) / 2, Math.max(8, (innerHeight - 40 - W.el.offsetHeight) * .4)); return W;
}

export async function askNicely() {
  desktop(); await sleep(500); await order(0); let open = false;
  await new Promise(res => { addIcon('castle', 'Spell Castle', 'castle', async b => {
    if (open) return; open = true; b.classList.remove('nudge'); const r = await box('Spell Castle Deluxe', 'Installed September 1997.\nLast played in March.', 'castle', 'Play', 'Remove'); open = false;
    if (r) res(); else await box('Spell Castle Deluxe', 'Please insert the Spell Castle CD.\n\n(It’s a coaster in the teachers’ lounge.)', 'err');
  }).classList.add('nudge'); });
  play('theme'); clock('2:16 PM'); const W = wizard();
  await page(W, 'Welcome to the Uninstall Wizard', ['This wizard will remove Spell Castle Deluxe from your computer.', 'Hi! I’m the wizard. I’m Glenn.'], { pose: 'wave', face: 'happy' }, 'Next >');
  await page(W, 'About this wizard', ['I also did the install. And the spelling. And the help file. They only paid for one wizard.', 'So, just to check I’ve got this right: you’d like me to remove me.'], { pose: 'hips', face: 'side' }, 'Next >');
  const back = async t => { sfx('right'); await page(W, 'Wonderful!', [t, 'I’ll put everything back.'], { pose: 'dance', face: 'happy' }); await sleep(900); };
  while (await page(W, 'Please confirm', ['Are you sure you want to remove Spell Castle?'], { face: 'worry' }, 'No', 'Yes') === 0) { S.no = 1; await back('You’re keeping it! I knew you were a good one.'); await box('Work Order 0614', 'Nice try.\n\nCarol, District IT', 'note'); }
  while (await page(W, 'Please confirm again', ['Are you sure you don’t want to keep Spell Castle?'], { face: 'side' }, 'No', 'Yes') === 0) await back('“No” means you aren’t sure you don’t want to keep it. So you’re keeping it. That’s grammar.');
  for (;;) { const r = await page(W, 'Last one, promise', ['Remove Spell Castle?'], { face: 'mad', pose: 'hips' }, 'Don’t not cancel', 'Yes, unless not', 'No, don’t keep it'); if (r === 2) break; if (r === 1) await page(W, 'Hmm', ['Nobody knows what that one does. Not even me.', 'I’m going to ask again.'], { pose: 'shrug', face: 'side' }, 'OK'); else await back('You didn’t not cancel. That’s a cancel.'); }
  const why = [['I already know how to spell', 'Spell “necessary.” ... I saw you pause.'], ['It’s not you, it’s me', 'Then uninstall you.'], ['I’m seeing another program', 'It’s the typing one, isn’t it? With the fish.'], ['Carol told me to', 'Of course she did.']];
  Object.assign(W.glenn.g, { pose: 'idle', face: 'sad' }); const pg = $('.pg', W.body); pg.innerHTML = '<h2>Why are you leaving Spell Castle?</h2><div></div>'; let pick = -1; const done = W.choose('!Next >'); const nx = $('button', W.foot);
  why.forEach(([t], i) => { const b = h('button', 'opt', t); b.addEventListener('click', () => { pick = i; for (const o of pg.lastChild.children) o.classList.toggle('on', o === b); nx.disabled = false; }); pg.lastChild.append(b); }); await done; S.why = why[pick][0];
  await page(W, 'Thank you for your feedback', [why[pick][1], 'And you can tell Carol she spelled “separate” wrong in 1998. I keep records.'], { pose: 'hips', face: 'mad' }, 'Next >');
  await page(W, 'Ready to remove', ['Glenn will now remove Glenn.', 'It could take a while. He’s very good.'], { pose: 'shrug', face: 'side' }, 'Remove');
  return W;
}

export async function progress(W) {
  let shook = 0, stage = 0, free; W ||= wizard(); play('theme'); const off = new Promise(r => { free = r; });
  const pg = $('.pg', W.body); W.foot.replaceChildren(); pg.innerHTML = '<h2>Removing Spell Castle</h2><p class="st">Removing files...</p><div class="barbox"><div class="track"><div class="fill"></div></div></div><p class="left" style="margin-top:22px">Time remaining: 1 minute</p>';
  const bx = $('.barbox', pg), st = $('.st', pg), left = $('.left', pg), fill = $('.fill', pg), paper = h('div', 'paper'); Object.assign(W.glenn.g, { pose: 'hips', face: 'ok' }); bx.append(paper);
  const draw = p => { const n = Math.round(p * 18); paper.innerHTML = `<svg viewBox="0 0 360 40" preserveAspectRatio="none"><rect x="3" y="3" width="354" height="34" fill="#fff" stroke="#1a1430" stroke-width="2.5" rx="2"/>${Array.from({ length: n }, (_, i) => `<path d="M${9 + i * 19} ${8 + i % 3}l13 ${i % 2} l${i % 3 - 1} 23 l-13 ${-(i % 2)}z" fill="#${i % 4 ? '5a42b8' : '6b4fc4'}"/>`).join('')}</svg>`; };
  for (let i = 0; i <= 17; i++) { draw(i / 18); sfx('disk'); left.textContent = `Time remaining: ${i < 6 ? '1 minute' : i < 13 ? '20 seconds' : '1 second'}`; await sleep(210); }
  st.textContent = '99% done!'; W.glenn.g.pose = 'idle'; W.glenn.g.face = 'side'; const lies = ['Look at it go.', 'These things take time. Go home, maybe?', 'It’s still one second. A long one.', 'Don’t touch the bar. The tape isn’t dry.']; let k = 0; const nag = () => { if (!stage) { hint(W.glenn, lies[k = Math.min(k, 3)], { face: 'side' }, 4200); k++; } };
  const tm = setInterval(nag, 6500 / UW.speed); setTimeout(nag, 1500 / UW.speed); W.glenn.addEventListener('click', nag);
  await new Promise(r => { paper.addEventListener('pointerdown', e => { e.preventDefault(); r(); }); }); stage = 1; clearInterval(tm); hush(); sfx('rip'); paper.classList.add('off'); play(null);
  fill.style.width = '3%'; const mini = makeGlenn(1, { pose: 'push', face: 'mad' }); W.glenn.style.visibility = 'hidden'; bx.append(mini); let p = 3; const set = () => { fill.style.width = p + '%'; mini.style.left = `calc(${p}% - 6px)`; }; set();
  await sleep(1000); paper.remove(); st.textContent = '3% done.'; left.textContent = 'Time remaining: depends on Glenn'; await say(mini, ['That was a drawing.', { pose: 'shrug', face: 'side' }], ['It was a good drawing.', { pose: 'hips', face: 'mad' }]); play('hide'); mini.g.pose = 'push';
  let v = .35; const go = setInterval(() => { p += v; if (p > 17) { v = -.8; mini.g.face = 'mad'; sfx('disk'); } if (p < 4) { v = .35; mini.g.face = 'worry'; } set(); }, 50);
  const tips = setTimeout(() => { st.textContent = 'Glenn is holding it back. Grab the window by its title and shake him off.'; }, 5000 / UW.speed);
  W.onshake = d => { shook += Math.min(d, 160); sfx('wobble'); mini.g.pose = 'fall'; mini.g.face = 'wide'; clearTimeout(W.grip); hint(mini, shook < 350 ? 'Hey!' : shook < 700 ? 'Stop that! I get seasick!' : 'I’m a SENIOR WIZARD—', 0, 900); W.grip = setTimeout(() => { mini.g.pose = 'push'; }, 500); if (shook > 1000) free(); }; UW.shake = W.onshake;
  await off; clearInterval(go); clearTimeout(tips); clearTimeout(W.grip); hush(); const r = mini.getBoundingClientRect(); mini.remove(); const c = glennAt(.5, .5, { pose: 'fall', face: 'wide' }, 1); c.style.left = r.left + 'px'; c.style.top = r.top + 'px'; sfx('slide'); await sleep(30); c.classList.add('fall'); c.style.top = innerHeight - 146 + 'px'; c.style.left = Math.max(8, Math.min(innerWidth - 100, r.left + 90)) + 'px';
  await sleep(750); sfx('bonk'); Object.assign(c.g, { pose: 'sad', face: 'shut' }); for (; p < 71; p += 3) { fill.style.width = p + '%'; sfx('disk'); await sleep(40); } st.textContent = '71% done.'; left.textContent = 'Time remaining: 4 seconds. Really.'; await sleep(500);
  await say(c, ['Ow.', { pose: 'hips', face: 'mad' }], ['All right. You’ve left me no choice.', { face: 'mad' }]); await runOff('RUNNING AWAY!'); st.textContent = '71% done. Waiting for Glenn.'; await box('Error', 'Cannot remove GLENN.EXE.\n\nThe file is in use. By Glenn.', 'err'); await box('Error', 'Find Glenn and close him.', 'warn'); W.close();
}

const KIDS = [
  ['MARCUS.SAV', 'Sep 1997', 'Wrote “butt” 61 times. Spelled it right every time. I was so proud.'], ['PRIYA.SAV', 'Feb 1999', 'Got “because” wrong 40 times. Stayed in at recess. Got it on 41. We both yelled.'], ['TOMMY_B.SAV', 'Oct 2000', 'Only ever clicked on the dragon. Nine hours. Never spelled a word.'],
  ['JESSICA.SAV', 'May 2001', 'Asked me if I was real. I didn’t have a line for that, so I said “Great job!”'], ['NORMALKID.SAV', 'Just now', ''], ['DWAYNE.SAV', 'Jan 2002', 'Never played. Typed “hi glenn” every morning, then went to math.'], ['MRS_ALVAREZ.SAV', 'Jun 2003', 'Substitute teacher. Played until six o’clock. Cried at “restaurant.” I won’t tell anyone.'], ['GUEST.SAV', 'Mar 2004', 'Nobody has logged in since March. I’ve kept the castle clean.'],
];
/** The folder of saved games. Glenn hides in it once, and it follows him to the bin. */
export function homework(onGlenn) {
  if (S.home?.el.isConnected) return S.home.front(); const W = S.home = win({ title: 'C:\\SPELL\\HOMEWORK', art: 'folder', w: 500, body: '<div class="rows"></div><div class="peek">My favorites, out of 214. Pick one to look inside.</div>' });
  for (const [n, d, t] of KIDS) { if (!t && (S.caught || !onGlenn)) continue; const b = h('button', '', `<span></span><span>${n}</span><small>${d}</small>`); b.firstChild.append(icon('doc', 24)); b.addEventListener('click', () => { if (!t) return onGlenn(); saw(n); for (const o of b.parentNode.children) o.classList.toggle('on', o === b); $('.peek', W.body).textContent = t; if (!b.seen) { b.seen = 1; S.read++; } }); $('.rows', W.body).append(b); }
}
export async function hide() {
  clearWins(); G.el?.remove(); clock('2:27 PM'); play('hide');
  // One: a text file with a hat on.
  await new Promise(r => { addIcon('fake', 'NOT_<wbr>GLENN.TXT', 'doc', () => r(), true); }); dropIcon('fake'); sfx('poof'); let c = glennAt(.5, .55, { pose: 'panic', face: 'wide' });
  await say(c, 'How?!', ['It said NOT Glenn. It was right in the name.', { pose: 'shrug', face: 'side' }], ['Well. You’ll never think to look in the homework.', { pose: 'hips', face: 'side' }], ['Forget I said homework.', { pose: 'panic', face: 'wide' }]); await runOff();
  // Two: a folder full of children, one of whom is 412.
  await new Promise(r => { addIcon('home', 'Homework', 'folder', () => homework(r)).classList.add('nudge'); }); S.caught = 1; S.home?.close(); icons.home.classList.remove('nudge'); sfx('poof'); c = glennAt(.5, .55, { pose: 'panic', face: 'wide' });
  await say(c, 'I’m a normal kid! I love recess and bread!', ['...Fine.', { pose: 'sad', face: 'down' }], S.read > 1 ? ['You read some of those, didn’t you. They were good kids.', { pose: 'idle', face: 'sad' }] : ['Those are the kids’ saved games. Two hundred and fourteen of them. I read them at night.', { pose: 'idle', face: 'sad' }], ['Anyway! You’ll never find me now. I’ve been to the Find program. I’ve had a word.', { pose: 'hips', face: 'mad' }]); await runOff();
  // Three: the magnifying glass.
  await new Promise(r => { let n = 0; addIcon('find', 'Find', 'find', () => {
    if (S.find?.el.isConnected) return S.find.front(); const W = S.find = win({ title: 'Find: glenn', art: 'find', w: 420, body: '<div class="seek"><button class="lens" aria-label="Magnifying glass"></button></div><p>Look for: <b>glenn</b><br>Look in: <b>the whole computer</b></p><p class="res">&nbsp;</p>' }), lens = $('.lens', W.body), res = $('.res', W.body); lens.append(icon('find', 80, true)); lens.addEventListener('click', () => r());
    const out = ['0 wizards found.', '0 wizards found. Same as before.', 'He isn’t here. Stop asking the magnifying glass.', 'The magnifying glass is sweating. That’s normal.', 'Please don’t click the magnifying glass.'];
    (async () => { for (;;) { await W.choose('Find Now'); W.foot.firstChild.disabled = true; res.textContent = 'Searching...'; for (const [x, y] of [['68%', 6], ['34%', 40], ['58%', 20]]) { lens.style.left = x; lens.style.top = y + 'px'; sfx('disk'); await sleep(900); } if (!W.el.isConnected) return; if (n > 1) lens.classList.add('sweat'); res.textContent = out[Math.min(n++, 4)]; sfx('ding'); } })();
  }).classList.add('nudge'); }); S.find.close(); dropIcon('find'); sfx('poof'); c = glennAt(.5, .55, { pose: 'panic', face: 'wide' });
  await say(c, 'It was the hat, wasn’t it.', ['It’s always the hat.', { pose: 'sad', face: 'down' }], ['No. You know what? Enough hiding.', { pose: 'hips', face: 'mad' }], ['You want Spell Castle gone? Then you’ll have to SPELL it gone.', { pose: 'point', face: 'mad' }]); G.el.remove(); G.el = null;
}
