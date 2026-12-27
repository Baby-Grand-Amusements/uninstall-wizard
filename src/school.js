// The school network. He's in the wires, and you're the one who knows how to pull them out.
import { $, h, S, UW, sleep, say, hush, win, phone, once } from './os.js';
import { makeGlenn, ALL } from './glenn.js'; import { sfx, play } from './audio.js'; import { ROOMS, STILL, without, bait, hold, hop } from './net.js';

const DUCKS = ['Glenn: Nope!', 'Glenn: Too slow!', 'Glenn: I’m a WIZARD. You’re a clicker.', 'Glenn: Is there a DRAGON in here? No? Bye!'];
const CAUGHT = ['You did that on PURPOSE. You UNSPELLED something.', 'I knew it was a trick. I KNEW. But it was on a SIGN. Where people could see it.'];

export async function school() {
  const W = win({ title: 'Maple Hill School Network', art: 'pc', w: Math.min(860, innerWidth - 12), nox: true, cls: 'net' }); W.body.innerHTML = '<div class="nmap"></div><p class="nline" role="status"></p><div class="nedit shy"><b></b><div></div></div>';
  const map = $('.nmap', W.body), line = $('.nline', W.body), edit = $('.nedit', W.body), tiles = {}; const spent = new Set(); let on = new Set(ROOMS.map(r => r.id)), sel = null, trap = null, tricks = false, done = false, at = null, stuck = null, tries = 0, missed = 0, caught = 0, talking = false, wake = () => {};
  const tell = t => { line.textContent = t; }, room = id => ROOMS.find(r => r.id === id);
  const c = makeGlenn(1, { parts: { ...ALL, hat: 0 }, wear: 'cup', pose: 'idle', face: 'side' });
  ROOMS.forEach((r, i) => { const b = h('button', 'npc' + (r.free ? ' free' : ''), `<span class="nscr"><span class="nsign"></span></span><span class="ntag">${i + 1} ${r.name}</span><i></i>`); b.dataset.id = r.id; b.onclick = () => click(r.id); map.append(b); tiles[r.id] = b; sign(r.id, r.typo ? null : r.word); });
  const mid = () => W.at((innerWidth - W.el.offsetWidth) / 2, Math.max(4, (innerHeight - 40 - W.el.offsetHeight) / 2)); mid();
  function sign(id, word, bad) { const r = room(id), s = $('.nsign', tiles[id]); s.innerHTML = r.free ? '<em class="blob"></em>' : word ? r.sign.replace('*', '<b></b>') : 'TODAY’S LUNCH'; const b = $('b', s); if (b) { b.textContent = word; b.className = bad ? 'bad' : ''; } tiles[id].setAttribute('aria-label', `${r.name}${on.has(id) ? '' : ', unplugged'}`); }
  /** Wait, unless something happens first. */
  const wait = ms => Promise.race([sleep(ms), new Promise(r => { wake = r; })]);
  const show = async (id, g) => { at = id; Object.assign(c.g, g); c.classList.add('down'); $('.nscr', tiles[id]).append(c); void c.offsetWidth; c.classList.remove('down'); sfx('letter', 1.4); };
  const hide = async () => { at = null; c.classList.add('down'); hush(); await sleep(130); c.remove(); };

  function click(id) {
    if (done) return; if (talking || !on.has(id)) return sfx('wobble');
    if (stuck?.id === id) { const f = stuck.hit; stuck = null; return f(); }
    if (at === id && !stuck) { tries++; tell(tricks ? DUCKS[0] : tries >= 3 ? 'Glenn: You’ll never get me. I only stop for spelling, and all these signs are PERFECT.' : DUCKS[Math.floor(tries) % DUCKS.length]); sfx('wobble'); at = null; c.classList.add('down'); wake(); return; }
    if (!tricks) { tries += .5; return sfx('wobble'); }
    if (trap) return sfx('wobble'); if (id === 'art') { tell('Carol: Leave that one. Nobody knows who bought it.'); return sfx('wobble'); } open(id);
  }
  function open(id) {
    sel = id; const r = room(id), row = edit.lastChild; edit.classList.remove('shy'); Object.values(tiles).forEach(t => t.classList.toggle('sel', t.dataset.id === id)); edit.firstChild.textContent = `${r.name}: ${r.sign.replace('*', '...')} Take a letter out.`; row.replaceChildren();
    [...r.word].forEach((l, i) => { const b = h('button', '', l); b.setAttribute('aria-label', `Take out ${l}, letter ${i + 1}`); if (spent.has(id + i)) { b.disabled = true; b.className = 'spent'; } b.onclick = () => { if (trap || sel !== id) return; const w = without(r.word, i); b.classList.add('gone'); sfx('chunk'); trap = { id, w }; if (!bait(w)) spent.add(id + i); sign(id, w, bait(w)); tell('Carol: Now wait for it.'); [...row.children].forEach(x => { x.disabled = true; }); wake(); }; row.append(b); }); sfx('letter'); $('button:not(:disabled)', row).focus({ preventScroll: true });
  }
  const shut = () => { sel = null; edit.classList.add('shy'); edit.lastChild.replaceChildren(); Object.values(tiles).forEach(t => t.classList.remove('sel')); };
  /** He's reading. True if you got him before he finished. */
  const read = (id, ms) => new Promise(r => { const s = stuck = { id, hit: () => r(true) }; if (ms) sleep(ms).then(() => { if (stuck === s) { stuck = null; r(false); } }); });
  /** Out comes the cable. */
  async function pull(id, words) {
    const r = room(id), t = tiles[id]; hush(); c.style.transition = 'none'; Object.assign(c.g, { pose: 'panic', face: 'wide' }); sfx('right'); sign(id, r.word); S.fixed = (S.fixed || 0) + 1; await say(c, [r.fix, { pose: 'point', face: 'mad' }], ...[].concat(words).map(x => [x, { pose: 'hips', face: 'side' }]));
    on.delete(id); t.classList.add('off'); sfx('chunk'); Object.assign(c.g, { pose: 'fall', face: 'wide' }); await sleep(260); c.style.transition = ''; await hide(); sign(id, r.word); tell(r.off); at = null;
  }
  const keys = e => { if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || !$('#shield').hidden) return; const r = ROOMS[+e.key - 1]; if (r) { e.preventDefault(); click(r.id); } }; addEventListener('keydown', keys);
  UW.net = () => ({ at, stuck: stuck?.id, trap, tricks, caught, missed, on: [...on], sel, done });

  // First he's too quick. Three goes, or a little while, and then lunch is up.
  play('ads'); tell('Carol: Something is hopping between the computers. ' + (phone() ? 'Tap' : 'Click') + ' it when you see it.'); let last = null; await sleep(1100);
  for (let i = 0; i < 7 && tries < 3; i++) { last = hop([...on].filter(x => x !== 'kitchen'), last); await show(last, { pose: ['wave', 'dance', 'idle', 'shrug'][i % 4], face: 'happy' }); await wait(820); await hide(); await sleep(260); }
  await sleep(500); sfx('ding'); sign('kitchen', room('kitchen').typo, true); tell('Kitchen: Today’s lunch is up!'); await sleep(1500);
  await show('kitchen', { pose: 'hold', face: 'side' }); await sleep(700); Object.assign(c.g, { pose: 'point', face: 'mad' }); sfx('blip'); tell('Glenn: Che... CHEDAR?'); const poke = setTimeout(() => { if (stuck) { tell('Carol: He’s stopped. Get him!'); tiles.kitchen.classList.add('sel'); } }, 3000 / UW.speed); await read('kitchen'); clearTimeout(poke); tiles.kitchen.classList.remove('sel');
  await pull('kitchen', 'You unplugged the CHEESE.'); await sleep(1700); tell(`Carol: He stopped for the spelling? Then spell something wrong. ${phone() ? 'Tap' : 'Click'} a computer.`); tricks = true;

  // Then it's your turn to make mistakes. Twice is enough: Carol does the rest.
  let idle = 0;
  while (caught < 2) {
    if (!trap) {
      const id = last = hop([...on], last);
      await show(id, { pose: ['wave', 'shrug', 'idle', 'hips'][idle++ % 4], face: 'happy' }); await wait(900); await hide(); if (!trap) await wait(900); if (idle % 7 === 6 && !trap && !sel) tell(`Carol: Pick a computer and take a letter out of its sign. He can’t help himself.`); continue;
    }
    const { id, w } = trap, others = [...on].filter(x => x !== id); await sleep(500);
    if (!bait(w)) { await show(id, { pose: 'hold', face: 'side' }); await say(c, [STILL[w], { pose: 'shrug', face: 'side' }]); await hide(); sign(id, room(id).word); tell('Carol: That’s still a word. Try a different letter.'); trap = null; open(id); continue; }
    if (caught === 1 && missed) { await show(others[0], { pose: 'hips', face: 'side' }); tell('Glenn: I’m not even looking at it.'); await sleep(1400); await hide(); await sleep(350); } else if (caught === 1) { await show(id, { pose: 'hold', face: 'side' }); tell('Glenn: No. It’s a trap. I’m leaving.'); await wait(900); await hide(); await sleep(800); }
    await show(id, { pose: 'point', face: 'mad' }); tell(`Glenn: “${w[0] + w.slice(1).toLowerCase()}”?!`);
    if (await read(id, hold(caught, missed))) { shut(); trap = null; talking = true; await pull(id, CAUGHT[caught++]); await sleep(2200); if (caught < 2) { tell('Nurse: I’ve counted everybody twice. I feel like we’re missing somebody.'); await sleep(2800); tell('Carol: Never mind that. Do another sign.'); talking = false; } }
    else { missed++; hush(); sign(id, room(id).word); sfx('letter', 1.6); Object.assign(c.g, { pose: 'hips', face: 'happy' }); tell('Glenn: There. Fixed.'); await sleep(900); await hide(); tell(missed % 3 ? 'Carol: Get him while he’s reading it!' : 'Glenn: I’m getting tired. I might read the next one twice.'); trap = null; if (sel === id) open(id); }
  }

  // One computer left, and nobody knows whose it is.
  done = true; shut(); edit.remove(); mid(); for (const id of on) if (id !== 'art') { on.delete(id); tiles[id].classList.add('off'); sfx('chunk'); await sleep(350); } tell('Carol: I unplugged the other two myself. It felt good.'); play(null); await sleep(2200); await show('art', { pose: 'hold', face: 'wide' }); await sleep(500);
  await say(c, ['You’re running out of computers. No. Wait. I’M running out of computers.', { pose: 'hold', face: 'wide' }], ['Ha! You can’t unplug THIS one. It hasn’t got a...', { pose: 'wave', face: 'happy' }], ['It hasn’t got a wire. It hasn’t got ANYTHING.', { pose: 'hold', face: 'side' }], ['Where’s the Start button?', { pose: 'shrug', face: 'worry' }], ['How do I START?', { pose: 'panic', face: 'wide' }]);
  c.classList.add('down'); sfx('slide'); await sleep(500); c.remove(); tell('Carol: He’s in the art room. We don’t support the art room.'); const ok = h('button', '', 'Go to the art room'); W.foot.append(ok); mid(); ok.focus({ preventScroll: true }); await once(ok); removeEventListener('keydown', keys); W.close();
}
