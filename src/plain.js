// Today, 2026. Plain 26 is flat and white, and it would like to know if you're a person. Then it does Glenn's job for him.
import { $, h, UW, sleep, say, hint, hush, icon, phone, once, sound } from './os.js';
import { makeGlenn, ALL } from './glenn.js'; import { sfx, play } from './audio.js'; import { ROUNDS, judge, CARD, correct } from './today.js';

const svg = s => `<svg viewBox="0 0 60 60" aria-hidden="true">${s}</svg>`, HAT = '<path d="M30 2 41 25H19z" fill="#2f9e8f"/><path d="M26.500 9.500 36 14l1.500 4L24 14z" fill="#ffd84a"/><circle cx="30" cy="3" r="3" fill="#ff6f91"/>';
const DRAW = {
  lamp: '<path d="M21 10h18l8 20H13z" fill="#ffc94d"/><path d="M28 30h4v18h-4z" fill="#8a6b4a"/><path d="M18 48h24v5H18z" fill="#6d5338"/>', broom: '<path d="m43 5 4 3-20 28-4-3z" fill="#a8754a"/><path d="m21 31 11 8-9 15-17-3z" fill="#e2b04a"/><path d="m21 31 11 8-2 3-11-8z" fill="#c2453f"/>',
  cone: '<path d="M27 8h6l12 40H15z" fill="#f47a2c"/><path d="m23.400 20-3 10h19.200l-3-10z" fill="#fff"/><path d="M8 47h44v6H8z" fill="#d9601a"/>', gnome: '<path d="M14 57q0-25 16-25t16 25z" fill="#3a6fb0"/><path d="M30 2 44 26H16z" fill="#d1403c"/><circle cx="30" cy="29" r="9" fill="#f3c3a0"/><path d="M18 30q12 5 24 0 1 17-12 22-13-5-12-22z" fill="#fff" stroke="#b9c2cc" stroke-width="1.200"/><circle cx="30" cy="30" r="3" fill="#e59a7c"/>',
  candle: '<path d="M23 24h14v26H23z" fill="#f4e6d2"/><path d="M30 6q8 10 0 15-8-5 0-15z" fill="#ff9d2e"/><path d="M16 49h28v5H16z" fill="#9aa2ad"/>', sock: '<path d="M24 7h16v24q0 5-5 9l-9 10q-6 5-12 1t0-12l10-11z" fill="#5b8def"/><path d="M24 7h16v7H24z" fill="#ffb3c4"/><path d="M13 40q8 1 9 13-5 1-8-2-5-5-1-11z" fill="#ffb3c4"/>',
  moon: '<path d="M38 8a23 23 0 1 0 14 34A20 20 0 0 1 38 8z" fill="#f2cf5b"/>', cream: '<path d="M30 5 42 32H18z" fill="#dba35b"/><circle cx="30" cy="38" r="14" fill="#ffc2d4"/><path d="M17 44q3 11 8 8 4 6 9 1 5 3 9-9z" fill="#ffc2d4"/>', tree: '<path d="M30 4 46 30H36l12 17H12l12-17H14z" fill="#3f9a5f"/><path d="M26 47h8v8h-8z" fill="#7d5a3a"/>',
};
const NOTES = [['Wishing you a wonderful day filled with joy and laughter!', 'Kevin'], ['Wishing you a joyful day filled with wonder and laughter!', 'Moira', 1], ['Happy birthday. I feel like we’re missing somebody.', 'Dot, front desk', 0, 1]];

export async function plain() {
  document.body.classList.add('now'); const m = $('#modern'), touch = phone() ? 'Tap' : 'Click'; m.hidden = false; $('#black').hidden = true;
  m.innerHTML = '<div class="tab"><span>Linda’s card</span><button></button></div><div class="desk26"></div><p class="say26" role="status"></p>'; sound($('.tab button', m)); const desk = $('.desk26', m), bar = $('.say26', m);
  const tell = t => { bar.innerHTML = '<b>Carol</b> '; bar.append(t); sfx('tink'); }, c = makeGlenn(1, { parts: { ...ALL, hat: 0 }, wear: 'wait', pose: 'idle', face: 'side' }); let busy = true, round = 0, misses = 0, stage = 'squares';
  play('hold'); sfx('boot'); await sleep(900); tell('We’re all signing Linda’s card, and it won’t let me spell anything wrong. I think he’s in there.'); await sleep(3000);

  // Select every square with a wizard.
  const K = h('section', 'check26', '<header><small>First, are you a person?</small>Select every square with a <b>wizard</b></header><div class="grid26"></div><footer><p role="status"></p><button class="go26">Verify</button></footer>'); desk.append(K); const grid = $('.grid26', K), note = $('footer p', K), go = $('.go26', K);
  const picks = () => [...grid.children].filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.id);
  function deal(ids) {
    grid.replaceChildren(...ids.map((id, i) => { const b = h('button', 'sq26'); b.dataset.id = id; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', `Square ${i + 1}: ${{ glenn: 'Glenn', brad: 'Brad, in a party hat', cream: 'an upside-down ice cream' }[id] || 'a ' + id}`); if (id === 'glenn') b.append(c); else if (id === 'brad') { b.innerHTML = svg(HAT); b.append(icon('brad', 48)); b.classList.add('party'); } else b.innerHTML = svg(DRAW[id]); b.onclick = () => { if (busy) return; const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); sfx('letter', on ? 1.2 : .9); if (id === 'glenn') Object.assign(c.g, on ? { pose: 'wave', face: 'happy' } : { pose: 'idle', face: 'side' }); }; return b; })); sfx('pop');
  }
  /** Same squares, different places, and he's never where he was. */
  const mix = () => { const was = [...grid.children].findIndex(b => b.dataset.id === 'glenn'), a = [...ROUNDS[round]]; for (let i = 8; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } const at = a.indexOf('glenn'); if (at === was) { const j = (at + 4) % 9; [a[at], a[j]] = [a[j], a[at]]; } return a; };
  const keys = e => { if (busy || e.metaKey || e.ctrlKey || e.altKey || e.repeat || !$('#shield').hidden || !/^[1-9]$/.test(e.key)) return; e.preventDefault(); const b = grid.children[e.key - 1]; b.focus({ preventScroll: true }); b.click(); }; addEventListener('keydown', keys);
  UW.plain = () => ({ stage, round, busy, misses }); deal(ROUNDS[0]); busy = false;
  let huff = 0; while (round < 2) {
    await once(go); if (busy) continue; const p = picks(), j = judge(round, p); busy = true; note.textContent = j.text; note.className = j.right ? 'yes' : 'no'; if (!j.right) { K.classList.remove('nope'); void K.offsetWidth; K.classList.add('nope'); } sfx(j.right ? 'right' : 'error'); await sleep(j.right ? 700 : 500);
    if (j.next && !round) { await say(c, ['...', { pose: 'hold', face: 'wide' }], ['I’m RIGHT HERE.', { pose: 'hips', face: 'mad' }], ['I’m the only thing in here that’s even MOVING.', { pose: 'shrug', face: 'mad' }]); round = 1; misses = 0; note.className = ''; note.textContent = 'Please try again.'; Object.assign(c.g, { pose: 'hips', face: 'mad' }); deal(mix()); }
    else if (j.right) { round = 2; await say(c, ['That’s BRAD.', { pose: 'point', face: 'mad' }], ['That’s Brad in a PARTY HAT.', { pose: 'panic', face: 'mad' }]); break; }
    else {
      misses++; if (j.glenn) await say(c, [['No hat? I’ve GOT a hat. It’s still loading.', { pose: 'point', face: 'mad' }], ['It’s nearly done. It’s been nearly done since Tuesday.', { pose: 'hips', face: 'side' }], ['Try the sock. See if I care.', { pose: 'hips', face: 'mad' }]][Math.min(huff++, 2)]); else if (j.other === 'gnome') await say(c, ['You picked the GNOME?', { pose: 'shrug', face: 'wide' }]); else await sleep(900);
      Object.assign(c.g, { pose: 'idle', face: 'side' }); deal(mix()); if (misses > 1) tell(round ? 'It wants a hat. And a face. It doesn’t have to be the right face.' : `He’s the one with the beard. ${touch} his square, then Verify.`); if (misses > 2) $(`[data-id=${round ? 'brad' : 'glenn'}]`, grid).classList.add('glow26');
    }
    busy = false;
  }
  note.textContent = 'Thank you. You are a person.'; sfx('ding'); await sleep(900); await say(c, ['Then what does that make ME?', { pose: 'shrug', face: 'worry' }]); removeEventListener('keydown', keys); K.remove(); bar.textContent = '';

  // The card. Everybody has written the same thing, and it's lovely.
  stage = 'card'; const P = h('section', 'sign26', '<ul></ul><div class="mine26"><small>Your message</small><div class="words26"></div><p role="status"></p></div>'); const [list, mine] = P.children, row = $('.words26', mine), chip = $('p', mine);
  for (const [t, who, dragon, own] of NOTES) { const li = h('li', '', '<span></span><small></small>'); li.firstChild.textContent = t; if (dragon) li.firstChild.append(' ', icon('dragon', 22)); li.lastChild.textContent = own ? who : who + ' ✦ with Brad'; list.append(li); }
  const words = CARD.map(([w]) => w), used = [0, 0, 0]; let tries = 0, picked = () => {};
  const letters = () => row.replaceChildren(...words.map((w, i) => { const s = h('span', 'w26'); s.append(...[...w].map((l, k) => { const b = h('button', '', l); b.setAttribute('aria-label', `Take out ${l}, in ${w}`); b.onclick = () => { if (!busy) picked([i, k]); }; return b; })); return s; }));
  letters(); desk.append(P); c.classList.add('card26'); m.append(c); sfx('open'); Object.assign(c.g, { pose: 'hold', face: 'side' }); await sleep(900);
  await say(c, ['Look at this. “Laughter.” “Wonderful.” Everybody’s LEARNED.', { pose: 'wave', face: 'happy' }], ['...DIANE?', { pose: 'point', face: 'wide' }], ['You’ve lost weight.', { pose: 'hold', face: 'happy' }]);
  const off = async () => { hush(); c.classList.add('gone26'); sfx('slide'); await sleep(450); }, on = async (g, quick) => { Object.assign(c.g, g); c.classList.toggle('dash26', !!quick); c.classList.remove('gone26'); await sleep(quick ? 200 : 450); };
  await say(c, ['I’ll be just over here. In case anybody needs me.', { pose: 'hips', face: 'happy' }]); await off(); tell(`Spell something wrong. He can’t help himself. ${touch} a letter to take it out.`); busy = false; row.querySelector('button').focus({ preventScroll: true });
  while (tries < 3) {
    const [i, k] = await new Promise(r => { picked = r; }); busy = true; const was = words[i], bad = was.slice(0, k) + was.slice(k + 1), s = row.children[i]; words[i] = correct(i, used[i], !tries); if (tries) used[i]++; tries++; s.textContent = bad; s.className = 'w26 bad26'; chip.textContent = bar.textContent = ''; sfx('chunk');
    if (tries < 3) { await sleep(500); await on({ pose: 'point', face: 'mad' }, tries > 1); hint(c, tries === 1 ? 'AHA! That’s not how you...' : 'I’m here I’m here I’m...', 0, 0); await sleep(tries === 1 ? 900 : 500); } else await sleep(260);
    hush(); s.textContent = words[i]; s.className = 'w26 ok26'; chip.textContent = tries < 2 ? '✓ Fixed a mistake for you' : `✓ Fixed ${tries} mistakes for you. You’re welcome!`; sfx('ding'); c.g.face = 'wide'; await sleep(900);
    if (tries === 1) { await say(c, ['It’s gone.', { pose: 'hold', face: 'wide' }], ['It was WRONG. I saw it. And then it wasn’t.', { pose: 'shrug', face: 'worry' }], ['Do another one. I’ll run.', { pose: 'hips', face: 'mad' }]); await off(); tell('He was nearly there. Try again.'); }
    else if (tries === 2) { await say(c, [`“${words[i]}.”`, { pose: 'hold', face: 'side' }], ['That’s WORSE. But it’s spelled RIGHT. There’s nothing for me to hold on to.', { pose: 'panic', face: 'worry' }], ['Once more. I’m not going anywhere. I’m standing RIGHT HERE.', { pose: 'point', face: 'mad' }]); }
    if (tries < 3) { letters(); busy = false; row.querySelector('button').focus({ preventScroll: true }); }
  }

  // Somebody's already doing it.
  stage = 'going'; play(null); await say(c, [`“${words.join(' ')}.”`, { pose: 'hold', face: 'side' }], ['Every word’s perfect.', { pose: 'hold', face: 'side' }], ['...', { pose: 'hold', face: 'down' }], ['Oh.', { pose: 'hold', face: 'down' }], ['Somebody’s already doing my job.', { pose: 'sad', face: 'down' }], ['No, that’s good. That’s what I always wanted.', { pose: 'sad', face: 'side' }], ['I’ll just get my... I’ll just go.', { pose: 'sad', face: 'down' }]);
  c.classList.add('walk26'); c.classList.add('gone26'); await sleep(3200); chip.textContent = '✓ Your card has been signed'; sfx('tink'); await sleep(2200); c.remove(); m.replaceChildren(); m.hidden = true; document.body.classList.remove('now'); UW.plain = null;
}
