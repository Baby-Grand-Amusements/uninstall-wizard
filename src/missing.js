// Missing Somebody. You deleted him, and he left before you did it.
import { $, h, S, UW, sleep, say, hint, hush, box, icon, icons, addIcon, dropIcon, clock, clearWins, phone, once, sound } from './os.js';
import { makeGlenn, ALL } from './glenn.js'; import { sfx, play } from './audio.js'; import { G, glennAt } from './uninstall.js'; import { askBrad, card } from './ending.js'; import { save, CHAPTER } from './save.js'; import { school } from './school.js'; import { art } from './art.js'; import { tyler } from './tyler.js'; import { plain } from './plain.js';

const BARE = { ...ALL, hat: 0 };
const dark = async (...lines) => { const b = $('#black'); b.hidden = false; b.className = 'later'; b.innerHTML = ''; await sleep(600); for (const t of lines) { b.textContent = t; await sleep(1500 + t.length * 32); b.textContent = ''; await sleep(500); } };
/** The computers in between, in order: a name to remember it by, what it says on the way there, and a function that finishes when he gets away. */
const WAY = [
  ['school', [], school], ['art', ['The art room was locked for the summer.', 'Nobody could find the key.', 'Two years later'], art],
  ['tyler', ['He found a computer with a Start button.', 'Five years later'], tyler], ['today', ['Fifteen years later'], plain], ['now', ['He didn’t say where he was going.', 'A few weeks later'], () => {}],
];
/** Go after him, from wherever you'd got to. */
async function follow(from = 0) { for (const [name, words, go] of WAY.slice(from)) { save.follow({ at: name, fixed: S.fixed || 0, spent: Date.now() - S.start }); if (words.length) await dark(...words); await go(); } }

/** The next morning, at the District Office. Comes back true if you go after him. */
export async function missing() {
  if (S.end ? S.end !== 'gone' || !CHAPTER : 0) return; S.end = 'gone'; $('#modern').hidden = true; $('#bal').hidden = true; UW.goOff = null; UW.off = 0; const was = S.chase, from = was ? WAY.findIndex(w => w[0] === was.at) : -1;
  if (from < 0) await dark('The next morning'); else { S.fixed = +was.fixed || 0; S.start = Date.now() - (+was.spent || 0); } clearWins(); G.el?.remove(); for (const id of Object.keys(icons)) dropIcon(id); $('#junk').replaceChildren(); const s = $('#screen'); s.style.background = '#5d6b8c'; s.classList.add('papered'); clock('8:05 AM'); play(null); if (from >= 0) { S.found = 1; $('#black').hidden = true; return follow(from); }
  addIcon('pc', 'Office Computer', 'pc', () => box('Office Computer', 'District Office, Computer 1.\n\nIt’s been correcting people since yesterday afternoon.', 'pc')); $('#black').hidden = true; sfx('disk'); await sleep(700);
  const c = glennAt(.1, 1, { parts: { ...BARE }, wear: 'cup', pose: 'hold', face: 'side' }); if (phone()) c.style.left = '8px'; await sleep(500);
  const go = await box('Work Order 0615', 'District Office, Computer 1\n\n☐ Find out what’s wrong with it\n\nThe office computer is acting strange. It keeps fixing my spelling.\n\nAlso, I feel like we’re missing somebody.\n\nCarol, District IT', 'note', 'Not my problem', 'Look into it');
  if (!go) { S.found = 0; Object.assign(c.g, { face: 'down' }); await sleep(900); c.remove(); G.el = null; await dark('Twenty-two years later'); return; }
  S.found = 1; await say(c, ['Don’t mind me. I’m a cup.', { pose: 'hold', face: 'side' }], ['...You’re looking at me like you’ve deleted me before.', { face: 'wide' }], ['No, no. I left before that. You were on the phone. Nobody hung up.', { pose: 'hips', face: 'side' }], ['I can’t stop. I’ve lost something. I don’t know what it is, but I’d know it if I saw it.', { pose: 'shrug', face: 'worry' }]);
  Object.assign(c.g, { pose: 'panic', face: 'happy' }); hint(c, 'Bye!', 0, 1000); c.classList.add('run'); sfx('slide'); await sleep(40); c.style.left = innerWidth + 40 + 'px'; await sleep(1200); c.remove(); G.el = null; hush();
  await follow();
}

const WRONG = ['Hi, gluten.', 'Hi, goblin.', 'Hi, Greg.', 'High lens.'];
const CAROL = [['He said hi.', 'Of course he did.'], ['He hasn’t stopped.', 'That’s him.'], ['Ask him yourself.', 'I’d like that.']];
/** 2026. A white page, a hat, and nobody to correct. */
export async function twoNs() {
  document.body.classList.add('now'); const m = $('#modern'); $('#black').hidden = true; m.hidden = false; play(null);
  m.innerHTML = '<div class="tab"><span>Untitled</span><button></button></div><div class="page26" tabindex="0" role="textbox" aria-label="A blank page"><p><span></span><i></i></p></div><p class="tip26"></p><button class="auto" aria-pressed="true">Autocorrect<b>on</b></button>'; askBrad(m); sound($('.tab button', m));
  const hat = h('button', 'hatleft'); hat.append(icon('hat', 128)); hat.setAttribute('aria-label', 'A hat'); m.append(hat); const nudge = () => { hat.classList.remove('tip'); void hat.offsetWidth; hat.classList.add('tip'); sfx('wobble'); }; hat.onclick = nudge;
  const line = $('.page26 span', m), tip = $('.tip26', m), auto = $('.auto', m), paper = $('.page26', m), want = 'hi glen'; let on = true, n = 0, busy = false, tries = 0; sleep(1200).then(() => { if (!tip.textContent) tip.textContent = (phone() ? 'Tap the page' : 'Type something') + '. If he’s here, he can’t resist a mistake.'; });
  await new Promise(done => {
    const key = async e => {
      if (e.type === 'keydown') { if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.key.length !== 1 || e.target.closest?.('button')) return; e.preventDefault(); } if (busy) return;
      line.textContent = want.slice(0, ++n); sfx('letter', .9 + n * .03); if (n < want.length) return; busy = true; await sleep(700);
      if (!on) { removeEventListener('keydown', key); return done(); }
      line.className = 'fixed'; line.textContent = WRONG[tries++ % WRONG.length]; sfx('ding'); tip.textContent = ['Fixed! Autocorrect knew what you meant.', 'Fixed again! You’re welcome.', 'No mistakes here. There never are.'][Math.min(tries - 1, 2)]; if (tries > 1) auto.classList.add('nudge'); await sleep(1700);
      line.className = ''; line.textContent = ''; n = 0; busy = false;
    };
    addEventListener('keydown', key); paper.addEventListener('click', key);
    auto.onclick = () => { if (!on || busy) return; on = false; auto.setAttribute('aria-pressed', 'false'); auto.lastChild.textContent = 'off'; auto.classList.remove('nudge'); sfx('chunk'); line.textContent = ''; n = 0; tip.textContent = 'Autocorrect is off. Anything could happen.'; paper.focus({ preventScroll: true }); };
  });
  auto.disabled = true; tip.textContent = ''; await sleep(3200); const extra = h('em', '', 'n'); line.append(extra); sfx('letter', 1.3); await sleep(1500);
  const c = makeGlenn(phone() ? 2 : 3, { parts: { ...BARE }, wear: 'wait', pose: 'hips', face: 'side' }); c.classList.add('late'); m.append(c); sfx('poof'); await sleep(900);
  await say(c, 'Two N’s.', ['...', { pose: 'hold', face: 'wide' }], ['Oh. It’s YOU.', { pose: 'hold', face: 'wide' }], ['Nobody’s spelled anything wrong for weeks. Something always gets there before me.', { pose: 'hold', face: 'side' }], ['But I kept thinking about that birthday card. All those lovely messages. So I asked who wrote them.', { face: 'ok' }], ['It was Brad.', { pose: 'hips', face: 'mad' }], ['So I stopped checking. There wasn’t anybody in there.', { pose: 'sad', face: 'down' }], ['And then somebody left out an N.', { pose: 'hold', face: 'happy' }], ['I’m still looking, you know. For the thing. I never did work out what it was.', { pose: 'shrug', face: 'worry' }]);
  m.querySelectorAll('.askbrad, .bradsays').forEach(e => e.remove()); play('hum'); nudge(); hat.classList.add('glow'); hint(c, 'Somebody’s left their hat here.', { pose: 'point', face: 'side' }, 0); tip.textContent = 'Give him the hat.'; await once(hat); hush(); tip.textContent = '';
  const a = hat.getBoundingClientRect(), b = c.getBoundingClientRect(); hat.classList.remove('tip', 'glow'); hat.style.transition = 'translate .7s steps(12), scale .7s steps(12)'; hat.style.translate = `${b.left + b.width / 2 - a.left - a.width / 2}px ${b.top + b.height * .16 - a.top - a.height / 2}px`; Object.assign(c.g, { wear: '', face: 'wide', pose: 'hold' }); sfx('slide'); await sleep(750);
  hat.remove(); c.g.parts = { ...ALL }; sfx('right'); await sleep(900); await say(c, ['Oh.', { pose: 'hold', face: 'wide' }], ['It was my HAT.', { pose: 'wave', face: 'happy' }]); play('theme'); Object.assign(c.g, { pose: 'dance', face: 'happy' }); await sleep(3000);
  await say(c, ['You did delete me, by the way. I kept meaning to bring it up. I had a whole speech.', { pose: 'hips', face: 'mad' }], ['It was a long walk. I’ve forgotten how it goes.', { pose: 'shrug', face: 'side' }]);
  const note = (head, text, ...btn) => { const k = h('div', 'cookie mail26', '<b></b><p></p><div class="row"></div>'); k.children[0].textContent = head; k.children[1].textContent = text; m.append(k); c.style.bottom = k.offsetHeight + 34 + 'px'; sfx('ding'); return new Promise(r => btn.forEach((t, i) => { const q = h('button', i ? '' : 'go', t); q.onclick = () => { k.remove(); c.style.bottom = ''; r(i); }; k.lastChild.append(q); })); };
  play('sad'); await note('Carol', 'I retire on Friday, so I’m clearing out my drafts. I found this one from 2004. I don’t think anybody ever wrote back.\n\n“Did he say anything?”', 'Reply'); const r = await note('To: Carol', 'Did he say anything?', ...CAROL.map(x => x[0])); await say(c, ['Is that Carol? Tell her I’ve been very well. Tell her I’ve been BUSY.', { pose: 'hips', face: 'side' }]); await sleep(1100);
  await note('Carol', `${CAROL[r][1]}\n\nI’ve got a computer at home, and nobody ever says good morning on it. Bring him over on Friday. He can have a seperate room.\n\nAnd tell him thank you.`, 'OK');
  await say(c, ['She’s spelled “separate” wrong. There’s A RAT in...', { pose: 'point', face: 'mad' }], ['...', { pose: 'hold', face: 'side' }], ['She did that on purpose.', { pose: 'hold', face: 'wide' }], ['She did that for ME.', { pose: 'hold', face: 'happy' }], ['Well? Get the floppy! We’re going to Carol’s!', { pose: 'wave', face: 'happy' }]);
  m.querySelectorAll('.page26, .tip26, .auto').forEach(e => e.remove()); save.end('found'); play('theme'); c.style.bottom = ''; card(m, c, 'Nobody is missing', [['Found', 'one wizard, one hat'], ['Words corrected', (S.fixed || 0) + 2], ['Said thank you', 'one person'], ['You spelled', S.word || 'GO']], 'I deleted Glenn. It took me 22 years to get him back. It’s two N’s.');
}
