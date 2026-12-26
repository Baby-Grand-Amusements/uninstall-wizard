// The one Carol asked for. A letter to the district office, a button nobody reads, and Room 12, later.
import { $, h, S, UW, sleep, win, box, say, hint, hush, icon, addIcon, clock, clearWins, phone } from './os.js';
import { makeGlenn } from './glenn.js'; import { sfx, play } from './audio.js'; import { G, glennAt, order } from './uninstall.js'; import { litter } from './junk.js';
import { save } from './save.js'; import { CLUES, ROUNDS, judge, compose } from './letter.js';

/** Write to Mr. Pell. You can close it and come back; S.letter remembers how far you got. `won` settles when he gives in. */
export function letter() {
  const L = S.letter ||= { round: -1, used: [], tried: [], fixed: false, got: 'No.' }, W = win({ title: 'Re: Can we keep ONE?', art: 'mail', w: 640, cls: 'wiz mailto', body: '<div class="side"></div><div class="pg"></div>' }), pg = $('.pg', W.body), g = W.glenn = makeGlenn(2, { pose: 'hold', face: 'side' }), shut = W.close;
  let listing = null; save.onclue = () => listing?.(); W.close = () => { save.onclue = null; hush(); shut(); }; $('.side', W.body).append(g); const live = () => W.el.isConnected;
  const pell = () => { pg.innerHTML = '<h2>From: Mr. Pell, District Office</h2><div class="peek mr"></div>'; $('.mr', pg).textContent = L.got; };
  const send = async () => { S.sent = (S.sent || 0) + 1; W.foot.replaceChildren(); W.x.disabled = true; pg.innerHTML = '<h2>Sending...</h2>'; sfx('modem'); await sleep(1700); if (live()) W.x.disabled = false; sfx('ding'); };

  /** Pick something you found. The list grows if you go and find more. */
  const pick = () => new Promise(res => {
    pell(); const rows = h('div', 'rows'), note = h('p', 'note', 'Look around the desktop if you need more to say. This will wait.'); pg.append(h('p', '', 'What will you tell him?'), rows, note); W.foot.replaceChildren();
    listing = () => { const ids = [...save.clues].filter(id => CLUES[id] && !L.used.includes(id)); rows.replaceChildren(...ids.map(id => { const old = L.tried.includes(id), b = h('button', '', `<span></span><span>${CLUES[id].name}</span><small>${old ? 'He said no' : ''}</small>`); b.firstChild.append(icon('note', 24)); b.disabled = old; b.onclick = () => { listing = null; res(id); }; return b; })); if (!ids.length) rows.append(h('p', 'empty', 'You haven’t found anything to say yet.')); }; listing();
  });
  /** Read it through. Glenn won't let it go out with a mistake in it. */
  const proof = async id => {
    const { wrong, right } = ROUNDS[L.round], last = L.round === ROUNDS.length - 1; pg.innerHTML = '<h2>To: Mr. Pell, District Office</h2><div class="peek draft"></div>'; const d = $('.draft', pg);
    for (const bit of compose(L.round, id).split(/(\s+)/)) { if (!bit.trim()) { d.append(bit); continue; } const b = h('button', '', bit); if (bit.includes(wrong)) { b.dataset.wrong = 1; if (L.fixed) b.textContent = bit.replace(wrong, right); }
      b.onclick = () => { if (L.fixed || !b.dataset.wrong) return hint(g, ['That one’s fine. That’s a good one.', 'Correct. Next.', 'Nothing wrong with that. I taught that.'][S.fine = ((S.fine ?? -1) + 1) % 3], { face: 'ok', pose: 'hold' }, 2400);
        L.fixed = true; b.textContent = bit.replace(wrong, right); b.classList.add('fixed'); sfx('right'); hint(g, [ 'There’s “finite” in “definitely.” There’s no A. There was never an A.', S.why === 'I already know how to spell' ? '“Necessary.” I KNEW it. I SAW you pause.' : 'One collar, two sleeves. One C, two S’s. That’s “necessary.”', 'And I found it FIRST. Write that down. Spell it right.'][L.round], { face: 'happy', pose: last ? 'dance' : 'hips' }, 5200); }; d.append(b); }
    if (!L.fixed && last) setTimeout(() => { if (live() && !L.fixed && d.isConnected) hint(g, 'Wait. Wait wait wait. There’s a RAT in it!', { face: 'wide', pose: 'panic' }, 6000); }, 700 / UW.speed); else if (CLUES[id].glenn) hint(g, CLUES[id].glenn, { face: 'side', pose: 'hips' }, 4200);
    for (;;) { if (await W.choose('Back', 'Send') === 0) return false; if (L.fixed) return true; sfx('error'); hint(g, L.round ? 'Nope. There’s another one. Click it and I’ll fix it.' : 'I can’t let that out of the building. One of those words is spelled wrong. Click it and I’ll fix it.', { face: 'mad', pose: 'hips' }, 6000); }
  };

  W.won = (async () => {
    W.at((innerWidth - W.el.offsetWidth) / 2, Math.max(8, (innerHeight - 440) * .4)); pell();
    if (L.round < 0) {
      await say(g, ['You’re writing BACK? To the DISTRICT?', { pose: 'panic', face: 'wide' }], ['Nobody writes back to Mr. Pell. Carol didn’t even write back to Mr. Pell.', { pose: 'hold', face: 'side' }], ['Scoot over. I’ll do the spelling.', { pose: 'hips', face: 'ok' }]);
      await W.choose('Send “Why not?”'); await send(); L.round = 0; L.got = ROUNDS[0].says;
    }
    while (L.round < ROUNDS.length) {
      const id = await pick(); hush(); if (!await proof(id)) { hush(); continue; }
      hush(); await send();
      if (!judge(L.round, id)) { L.tried.push(id); L.got = CLUES[id].no + '\n\n' + ROUNDS[L.round].says.replace(/^No\.\n\n/, ''); hint(g, ['He says that a lot.', 'It’s all right. He says no to lunch.', 'What else have we got?'][S.nope = ((S.nope ?? -1) + 1) % 3], { face: 'worry', pose: 'shrug' }, 3600); continue; }
      L.used.push(id); L.tried = []; L.fixed = false; L.round++; if (L.round < ROUNDS.length) { L.got = ROUNDS[L.round].says; hint(g, L.round === 1 ? 'He changed the subject. That’s how you know it worked!' : 'He’s on his last reason. I can smell it.', { face: 'happy', pose: 'point' }, 4200); }
    }
    W.x.remove(); L.got = '...\n\nFine.\n\nONE.'; pell(); play(null); await sleep(1300);
    await say(g, ['...', { pose: 'hold', face: 'wide' }], ['One. He said one.', { face: 'wide' }], ['I’M one!', { pose: 'dance', face: 'happy' }]); return true;
  })();
  return W;
}

/** Carol writes, and there's a button for it. There always was. */
export async function restore() {
  await box('Mail: carol@district', 'Who has been using my mail?\n\n...Never mind. Put him back, please. And thank you.\n\nCarol\n\nP.S. I know how to spell “separate.” I was testing him.', 'mail');
  const W = win({ title: 'Recycle Bin', art: 'binfull', w: 460, nox: true, body: '<div class="bins"></div>' }), b = h('div', 'icon'), c = makeGlenn(1, { pose: 'hips', face: 'mad' }); b.append(c, h('span', '', 'GLENN.EXE')); $('.bins', W.body).append(b); W.at((innerWidth - W.el.offsetWidth) / 2, phone() ? 190 : innerHeight * .3); await sleep(400);
  await say(c, 'She was NOT testing me.', ['...She said please.', { pose: 'hold', face: 'down' }], ['How do you put somebody back? I only ever did the other one.', { pose: 'shrug', face: 'worry' }]);
  await W.choose('Restore'); W.foot.replaceChildren(); c.g.face = 'wide'; hint(c, 'Has that button ALWAYS been there?', 0, 2200); await sleep(1900); hush(); sfx('poof'); W.close();
  addIcon('castle', 'Spell Castle', 'castle', castleBox); play('theme'); const g = glennAt(.5, .55, { pose: 'dance', face: 'happy' }); await sleep(1500);
  await say(g, ['Castle, check. Diane, check. Two hundred and fourteen kids, check.', { pose: 'hold', face: 'happy' }], [{ STAY: 'You spelled STAY, back in the castle. You had the whole thing planned!', GOAT: 'You spelled GOAT, back in the castle. I get it now. You meant me.' }[S.word] || 'You spelled GO, back in the castle. I’m going to say that was a typo.', { pose: 'hips', face: 'side' }]); g.remove(); G.el = null; play(null);
}
const castleBox = () => box('Spell Castle Deluxe', 'Installed September 1997.\nRemoved June 2004.\nInstalled June 2004.', 'castle');

/** The only job where the last step is to do nothing. */
export async function leaveOn() {
  clock('2:59 PM'); clearWins(); await order(2); const g = glennAt(.5, .55, { pose: 'hold', face: 'ok' });
  await say(g, ['You can go. I’m all right. I’ve got the castle to sweep.', { pose: 'hold', face: 'ok' }], ['People don’t usually say goodbye to a computer. They just sort of leave.', { pose: 'idle', face: 'side' }]);
  const W = win({ title: 'Computer 9', art: 'pc', w: 300, nox: true, y: .12, body: '<p>Leave Computer 9 on and go home?</p>' }); await W.choose('Wave first'); W.close(); Object.assign(g.g, { pose: 'wave', face: 'happy' }); sfx('right'); await sleep(1300); await say(g, ['I saw that.', { pose: 'wave', face: 'happy' }]); g.g.pose = 'wave'; await sleep(700);
  play(null); const b = $('#black'); b.hidden = false; b.className = 'later'; b.innerHTML = ''; g.remove(); G.el = null; await sleep(900); for (const x of ['The truck came at 3:00.', 'It took eight computers.', 'Twenty-two years later']) { b.textContent = x; await sleep(2600); b.textContent = ''; await sleep(500); }
}

/** June 2026. Same room, same computer. You're the one at the keyboard. */
export async function room12() {
  clearWins(); G.el?.remove(); litter(); addIcon('castle', 'Spell Castle', 'castle', castleBox); addIcon('order', 'Work Order', 'note', () => order(3)); clock('8:02 AM'); $('#black').hidden = true; $('#black').className = ''; sfx('disk'); await sleep(900);
  const W = win({ title: 'untitled - Notepad', art: 'doc', w: 460, nox: true, y: .08, body: '<div class="pad"><span></span><i></i></div><p class="note"></p>' }), line = $('.pad span', W.body), note = $('.note', W.body), hello = 'hi glenn'; note.textContent = phone() ? 'Tap the page to type.' : 'Type something. Any keys will do.'; let n = 0;
  await new Promise(res => {
    const hit = e => { if (e.type === 'keydown') { if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || !(e.key.length === 1 || e.key === 'Enter')) return; e.preventDefault(); } line.textContent = hello.slice(0, ++n); sfx('letter', .9 + n * .03); if (n < hello.length) return; removeEventListener('keydown', hit); W.el.removeEventListener('click', hit); res(); };
    addEventListener('keydown', hit); W.el.addEventListener('click', hit);
  });
  note.innerHTML = '&nbsp;'; const type = async t => { await sleep(500); for (let i = 1; i <= t.length; i++) { line.textContent = t.slice(0, i); if (i % 2) sfx('letter', .9 + Math.random() * .2); await sleep(45); } await sleep(700); };
  await sleep(900); sfx('poof'); const g = glennAt(.5, .98, { pose: 'idle', face: 'wide' }); await sleep(600);
  await say(g, '...', ...(S.hi ? [['Two people ever typed that. One of them kept this computer on.', { pose: 'hold', face: 'wide' }], ['So you’d be the other one.', { face: 'side' }]] : [['Only one person ever typed that.', { pose: 'hold', face: 'wide' }]]), ['Dwayne?', { face: 'worry' }]);
  await type('i teach math now'); await say(g, ['You always did go to math.', { pose: 'hips', face: 'happy' }], ['Look at you. You’ve got a TIE.', { pose: 'point', face: 'happy' }]);
  await type('i asked for room 12'); await say(g, ['...', { pose: 'hold', face: 'down' }], ['Do you ever hear from Priya?', { face: 'side' }]);
  await type('shes a lawyer. she says because all day'); await say(g, ['“She’s” has an apostrophe.', { pose: 'hips', face: 'side' }], ['ALL DAY?', { pose: 'dance', face: 'happy' }]);
  await type('carol still comes by every june. she waves'); await say(g, ['I know. I wave back.', { pose: 'wave', face: 'happy' }]);
  await type('there are 24 kids in the hall. they want to meet you'); await say(g, ['Kids? Now? Is my hat straight?', { pose: 'panic', face: 'wide' }]); note.textContent = ''; await W.choose('Open the door'); W.close();
  play('theme'); sfx('right'); Object.assign(g.g, { pose: 'wave', face: 'happy' }); await sleep(700); await say(g, ['WELCOME to SPELL CASTLE! Where words... are... MAGIC!', { pose: 'wave', face: 'happy' }], ['I’m Glenn. I’m the wizard. What’s YOUR name?', { pose: 'hold', face: 'happy' }]); g.g.pose = 'dance'; await sleep(2200); g.remove(); G.el = null;
}
