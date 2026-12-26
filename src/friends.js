// Part two and a half: Glenn makes two phone calls. The first gets him Brad. The second gets him Carol's mother.
import { $, h, S, UW, sleep, win, box, say, hint, hush, icon, icons, clock, clearWins, phone } from './os.js';
import { makeGlenn, pen, el, poly, all, line, W as GW, H as GH } from './glenn.js'; import { sfx, play } from './audio.js'; import { G, glennAt, runOff, wizard, page } from './uninstall.js'; import { saw } from './letter.js';

/** Brad is a brass paper fastener with a headset. */
function bradPix({ f, talk, blink, face }) {
  const P = pen(GW, GH), y = f ? 1 : 0, s = f ? 3 : 0, a = (...x) => P.add(...x);
  a(poly([35, 50], [43, 50], [31 - s, 102], [20 - s, 102]), '#e0ad42', '#a87a22', poly([40, 50], [44, 50], [32 - s, 103], [27 - s, 103])); a(poly([41, 50], [49, 50], [64 + s, 102], [53 + s, 102]), '#e0ad42', '#a87a22', poly([46, 50], [50, 50], [65 + s, 103], [60 + s, 103]));
  a(el(42, 34 + y, 24, 22), '#f3cd62', '#c9973a', all(g => g.fillRect(57, 8, 14, 60), g => g.fillRect(20, 49 + y, 44, 12))); a(el(30, 20 + y, 5, 2.5, -.5), '#fff6d0', null, null, false);
  if (blink) a(all(line(2, [29, 33 + y], [38, 33 + y]), line(2, [46, 33 + y], [55, 33 + y])), '#1e1234', null, null, false);
  else { a(all(el(34, 32 + y, 6, 7), el(50, 32 + y, 6, 7)), '#ffffff'); a(all(g => g.fillRect(face === 'side' ? 29 : 34, 31 + y, 3, 5), g => g.fillRect(face === 'side' ? 45 : 50, 31 + y, 3, 5)), '#1e1234', null, null, false); if (face !== 'wide') a(all(g => g.fillRect(28, 25 + y, 13, 5), g => g.fillRect(44, 25 + y, 13, 5)), '#c9973a', null, null, false); }
  a(face === 'wide' ? all(line(2.6, [29, 21 + y], [38, 19 + y]), line(2.6, [46, 19 + y], [55, 21 + y])) : all(line(2.6, [28, 22 + y], [39, 24 + y]), line(2.6, [46, 20 + y], [56, 17 + y])), '#6b4a14', null, null, false);
  if (talk && f) a(el(42, 46 + y, 5, 3.6), '#6b1f2a', null, null, false); else if (face === 'wide') a(el(42, 47 + y, 3, 3), '#6b1f2a', null, null, false); else a(line(2, [33, 44 + y], [40, 48 + y], [51, 43 + y]), '#6b1f2a', null, null, false);
  a(line(3, [18, 32 + y], [21, 18 + y], [32, 10 + y], [42, 8 + y], [52, 10 + y], [63, 18 + y], [66, 32 + y]), '#3b3b46', null, null, false); a(el(67, 34 + y, 4, 7), '#3b3b46'); a(line(1.8, [67, 40 + y], [62, 52 + y], [52, 53 + y]), '#3b3b46', null, null, false); a(el(51, 53 + y, 2.4), '#d8344a');
  return P.out;
}
function makeBrad(scale) {
  const c = document.createElement('canvas'); c.width = GW; c.height = GH; c.className = 'brad'; c.style.width = GW * scale + 'px'; c.style.height = GH * scale + 'px'; c.g = { face: 'ok' }; c.pitch = 1.7; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Brad, a brass paper fastener with a headset'); let n = 0;
  const draw = () => c.getContext('2d').putImageData(bradPix({ ...c.g, f: (c.g.talk ? n : n >> 3) & 1, blink: n % 29 < 1 }), 0, 0); draw(); const t = setInterval(() => { n++; if (n > 9 && !c.isConnected) return clearInterval(t); draw(); }, 110); return c;
}

export async function support() {
  clearWins(); clock('2:41 PM'); play('hold'); const k = phone() ? 1 : 2, g = glennAt(.1, .98, { pose: 'phone', face: 'side' }, k); await sleep(500);
  await say(g, 'Hello, is that Tech Support? I’ve got a technician here who won’t stop fixing things.', ['They say I’m number four thousand in the queue.', { face: 'down' }], ['Oh! No, I’m next!', { face: 'happy' }]);
  const b = makeBrad(k); b.style.cssText += `;left:${Math.round(.9 * (innerWidth - GW * k))}px;top:${-GH * k}px;transition:top .5s cubic-bezier(.5,0,1,.7)`; $('#stage').append(b); await sleep(60); b.style.top = Math.round(.98 * (innerHeight - 40 - GH * k)) + 'px'; await sleep(520); sfx('bonk'); sfx('tink'); g.g.pose = 'idle'; g.g.face = 'wide'; await sleep(300);
  await say(b, 'Hi there! I’m Brad, from Tack Support!', 'It looks like you’re trying to remove a wizard. Would you like help?'); await say(g, ['TECH Support. I called TECH Support.', { pose: 'hips', face: 'mad' }]); await say(b, 'A brad is a kind of tack! That’s your first tip. You have 611 tips left.');
  // It doesn't matter what you pick. That's the service.
  const M = win({ title: 'Tack Support', art: 'brad', w: 360, nox: true, y: .2, body: '<p>What would you like to do?</p>' }), opts = ['Remove the wizard', 'Keep the wizard', 'Make Brad go away']; let r = -1; const next = M.choose('!Next >'), nx = $('button', M.foot);
  opts.forEach((t, i) => { const o = h('button', 'opt', t); o.onclick = () => { r = i; for (const q of M.body.querySelectorAll('.opt')) q.classList.toggle('on', q === o); nx.disabled = false; }; M.body.append(o); }); await next; M.close();
  await say(b, r === 2 ? 'Great choice! I’ll write myself a letter.' : 'Great choice! I’ll write a letter.'); await box('LETTER1.DOC', `Dear ${r === 2 ? 'Brad' : 'Wizard'},\n\nIt has come to my attention.\n\nYours sincerely,\nBrad`, 'doc');
  await say(b, 'Now, I’ll just tidy up in here.'); const tags = [...document.querySelectorAll('#icons .icon span, #junk .icon span')], was = tags.map(t => t.innerHTML); for (const [i, t] of tags.entries()) { t.textContent = i ? `Brad (${i + 1})` : 'Brad’s Computer'; sfx('tink'); await sleep(60); }
  let tip = 0; UW.brad = () => hint(b, ['It looks like you’re trying to open Brad! Which Brad?', 'Everything’s called Brad now. It’s so much easier.'][tip++ % 2], 0, 2600);
  await say(g, ['He’s called them all Brad. How are we supposed to find anything?', { pose: 'shrug', face: 'worry' }]); await say(b, 'I also found 214 old files nobody’s opened since March. I’ll throw those away!'); await say(g, ['Those are the KIDS.', { pose: 'panic', face: 'wide' }]);

  const D = win({ title: 'Tidying up', art: 'brad', w: 380, nox: true, y: .16, body: '<p class="now"></p><div class="cap"><i></i><span></span></div>' }), now = $('.now', D.body), bar = $('.cap i', D.body), num = $('.cap span', D.body), stop = h('button', '', 'Cancel'); D.foot.append(stop);
  const NAMES = ['MARCUS', 'PRIYA', 'TOMMY_B', 'JESSICA', 'DEVON', 'LUCY_W', 'OMAR', 'KATIE', 'BIG_KATIE', 'SAM_R', 'SAM_G', 'WEI', 'ROSA', 'NOBODY', 'JAMAL', 'ERIN']; let n = 0; const set = () => { bar.style.width = n / 214 * 100 + '%'; num.textContent = `${n} of 214`; now.textContent = n < 213 ? `Deleting ${NAMES[n % 16]}.SAV` : 'Can’t delete DWAYNE.SAV. Glenn is holding on to it.'; }; set();
  const eat = setInterval(() => { n = Math.min(213, n + 1); if (n % 6 === 0) sfx('disk'); set(); }, 110 / UW.speed); let c = 0;
  stop.onclick = () => { hint(b, ['It looks like you’re trying to cancel! I’ve turned that off for you.', 'Still trying to cancel? I’ve changed it to OK. That’s friendlier.', 'Great! I’ll go faster.'][Math.min(c, 2)], 0, 3400); if (c === 1) stop.textContent = 'OK'; if (c > 1) { n = Math.min(213, n + 25); set(); } c++; };
  b.onclick = () => hint(b, ['Tip: you can’t close me. I’m a feature!', 'Tip: try closing your eyes!', 'Tip: only an uninstall wizard could remove me. And who’s got one of THOSE?'][Math.min(tip++, 2)], 0, 3600);
  const nags = [[3500, 'Make him stop! I can’t do it, I’m only a wizard!'], [9500, 'If only you had some sort of... uninstall... wizard.'], [15500, 'I’M RIGHT HERE. Click ME.']].map(([ms, t]) => setTimeout(() => { hint(g, t, { pose: 'panic', face: 'wide' }, 4600); if (ms > 9000) g.classList.add('nudge'); }, ms / UW.speed));
  g.style.cursor = 'pointer'; await new Promise(res => { UW.ask = g; g.addEventListener('click', res, { once: true }); }); UW.ask = null; clearInterval(eat); nags.forEach(clearTimeout); g.classList.remove('nudge'); stop.disabled = true; hush(); play(null); b.onclick = null;
  await say(g, ['Me? You want me to remove somebody?', { pose: 'point', face: 'wide' }], ['That’s... that’s what I’m FOR.', { pose: 'hips', face: 'happy' }]); g.remove(); G.el = null; play('theme');

  const W = wizard('Brad Uninstall Wizard', 'brad'), clear = () => { const r = W.el.getBoundingClientRect(); W.at(r.left, Math.max(6, Math.min(r.top, b.getBoundingClientRect().top - r.height - 8))); }; setTimeout(clear, 0); // Brad would love to stand on the Yes button.
  await page(W, 'Remove Brad', ['Are you sure you want to remove Brad?'], { pose: 'hips', face: 'ok' }, 'Yes'); b.g.face = 'wide';
  const pg = $('.pg', W.body); W.foot.replaceChildren(); Object.assign(W.glenn.g, { pose: 'hold', face: 'happy' }); pg.innerHTML = '<h2>Removing Brad</h2><p></p><div class="barbox" style="margin-top:40px"><div class="track"><div class="fill"></div></div></div>'; const left = $('p', pg), fill = $('.fill', pg);
  hint(b, 'It looks like you’re trying to—', 0, 3000); for (let i = 0; i <= 40; i++) { fill.style.width = i * 2.5 + '%'; left.textContent = i < 40 ? `Time remaining: ${4 - (i / 10 | 0)} second${i > 29 ? '' : 's'}` : 'Done.'; if (i % 10 === 0) sfx('letter', 1 + i / 60); b.style.transform = `rotate(${i % 2 ? i / 4 : -i / 4}deg) scale(${1 - i / 50})`; await sleep(100); }
  hush(); sfx('poof'); b.remove(); UW.brad = null; S.brad = 1; tags.forEach((t, i) => { t.innerHTML = was[i]; }); for (; n > 0; n = Math.max(0, n - 9)) { set(); now.textContent = `Putting back ${NAMES[n % 16]}.SAV`; await sleep(40); } n = 0; set(); now.textContent = 'All 214 are back.'; sfx('right'); await sleep(600); D.close();
  await page(W, 'Brad was removed', ['Four seconds. I asked you once, and I meant it.', 'I’m actually very good at this.'], { pose: 'hips', face: 'happy' }, 'Finish'); W.close(); const q = glennAt(.5, .6, { pose: 'hold', face: 'ok' });
  await say(q, ['The kids are all there. I counted. Then I counted again.', { face: 'happy' }], ['...Don’t read anything into how easy that was.', { pose: 'shrug', face: 'side' }], ['And this doesn’t make us friends! I’ve GOT friends. I’m going to call them right now.', { pose: 'phone', face: 'mad' }]); sfx('ring'); await sleep(600); q.remove(); G.el = null;
}

// The phone line. Two poles, one wizard.
const POLES = [36, 66], ENDS = [5, ...POLES, 95];
const wireY = x => { let i = 0; while (i < 2 && x > ENDS[i + 1]) i++; const t = Math.max(0, Math.min(1, (x - ENDS[i]) / (ENDS[i + 1] - ENDS[i]))); return 62 + Math.sin(t * Math.PI) * 9; };
function paintLine(c) {
  const g = c.getContext('2d'), r = (f, ...a) => { g.fillStyle = f; g.fillRect(...a); }, K = '#1a1430'; ['#2c2266', '#4a3488', '#7a4a9a', '#b56a98', '#e59a8c'].forEach((f, i) => { for (let y = i * 18; y < 90; y++) for (let x = 0; x < 300; x++) if (i === 0 || y >= i * 18 + 5 || (x + y * 2) % 4 < 2) r(f, x, y, 1, 1); });
  r('#3f2b7a', 0, 88, 300, 12); for (let x = 0; x < 300; x += 26) { const t = 8 + x * 7 % 11; r('#33206e', x, 90 - t, 18, t); r('#ffd84a', x + 4, 90 - t + 3, 2, 2); r('#ffd84a', x + 11, 90 - t + 3, 2, 2); }
  for (const p of POLES) { const x = p * 3; r(K, x - 3, 48, 6, 52); r('#8a5a34', x - 2, 49, 4, 51); r(K, x - 11, 54, 22, 5); r('#8a5a34', x - 10, 55, 20, 3); }
  for (let x = 15; x <= 285; x++) { const y = Math.round(wireY(x / 3)); r(K, x, y, 1, 2); }
  g.drawImage(icon('pc', 16), 1, 56, 26, 26); g.drawImage(icon('web', 16), 273, 56, 26, 26);
}
const MOM = ['“Hello? Is somebody there?”', '“Hello? I can hear screeching. Is that the fax again?”', '“I’m only trying to call the school, dear.”', '“Whoever this is, you’ve got a lovely echo.”', '“I can hear little footsteps. Is that normal?”', '“I’ve got all afternoon, you know. I’m retired.”'];
export async function dialup() {
  clearWins(); G.el?.remove(); clock('2:48 PM'); play(null); await sleep(500); await box('MapleNet', 'GLENN.EXE would like to use the phone line.\n\nThis computer shares it with the front office.', 'phone');
  const W = win({ title: 'Connecting to MapleNet', art: 'web', w: 640, nox: true, body: '<div class="wire"><canvas width="300" height="100"></canvas></div><p class="st"></p><div class="peek"></div>' }), scene = $('.wire', W.body), st = $('.st', W.body), ear = $('.peek', W.body); paintLine($('canvas', scene)); ear.textContent = 'The phone is on the hook.';
  const g = makeGlenn(1, { pose: 'hold', face: 'ok' }); scene.append(g); let x = 5, y = 0; const set = () => { g.style.left = x - 7.35 + '%'; g.style.bottom = 100 - wireY(x) - 2 - y + '%'; }; set(); W.at((innerWidth - W.el.offsetWidth) / 2, Math.max(phone() ? 90 : 20, (innerHeight - 40 - W.el.offsetHeight) * .45));
  st.textContent = 'Dialing 555-0114...'; await sleep(700); st.textContent = 'Making the noise...'; sfx('modem'); await sleep(2900); st.textContent = 'Password: wizard1. Connected!'; sfx('ding'); await sleep(600);
  await say(g, ['The whole Internet’s at the other end of this wire. Both pages.', { pose: 'hips', face: 'happy' }], ['And you can’t stop me. Not unless somebody picked up a PHONE.', { pose: 'shrug', face: 'side' }], ['Why did I say that.', { pose: 'hold', face: 'down' }]);
  st.textContent = 'Pick up the phone while he’s out on the wire.'; play('hide'); let hits = 0, picks = 0, state = '', knocked = false, busy = false; const b = h('button', '', 'Pick up the phone'); b.prepend(icon('phone', 16)); b.className = 'dial'; W.foot.append(b); UW.line = () => state === 'wire';
  b.onclick = () => { if (busy) return; busy = true; b.disabled = true; sfx('crackle'); ear.textContent = MOM[picks++ % MOM.length]; scene.classList.add('shake'); setTimeout(() => { scene.classList.remove('shake'); busy = false; b.disabled = false; }, 800 / UW.speed); if (state === 'wire') knocked = true; else if (state === 'pole') hint(g, ['Ha! I’ve got the pole!', 'Too slow! Pole!', 'I love this pole.'][picks % 3], { face: 'happy' }, 1500); };
  const run = async () => {
    x = 5; y = 0; knocked = false; Object.assign(g.g, { pose: 'hips', face: 'mad' }); set(); state = 'pole';
    for (const to of [...POLES, 93]) {
      await sleep(1000 - hits * 150); hush(); state = 'wire'; Object.assign(g.g, { pose: 'shrug', face: 'wide' }); const from = x, T = Math.round((to - from) * (1.9 - hits * .3)); for (let i = 1; i <= T && !knocked; i++) { x = from + (to - from) * i / T; set(); await sleep(40); }
      if (knocked) { state = ''; g.g.pose = 'fall'; hint(g, ['Who picks up a PHONE?!', 'I was ON that!', 'Not again—'][hits], 0, 1300); for (let v = -3.4; y < 75; v += .55) { y += v; set(); await sleep(30); } sfx('bonk'); hush(); return; }
      state = 'pole'; g.g.pose = 'push'; g.g.face = 'side';
    }
    state = ''; sfx('ding'); await say(g, [['I made it! It’s... a picture. It’s still loading.', 'I made it! Nobody’s here. There’s a hamster dancing.', 'I made it! It’s all pop-ups! They’re MY pop-ups!'][hits], { pose: 'shrug', face: 'worry' }], ['I’m coming back.', { face: 'down' }]);
  };
  while (hits < 3) { await run(); hits++; st.textContent = hits < 3 ? `That’s ${hits} down. He’s climbing back up.` : 'Connection lost.'; await sleep(700); }
  UW.line = null; b.remove(); play(null); x = 50; y = 0; Object.assign(g.g, { pose: 'sad', face: 'shut' }); set(); const p = icon('phone', 48); ear.replaceChildren(p); p.pitch = 1.35; await sleep(500);
  await say(p, 'Hello, dear. Is this the school? Is Carol there? It’s her mother.'); await say(g, ['Carol’s got a MOTHER?', { pose: 'idle', face: 'wide' }]); await say(p, 'Is that the wizard? Oh, she put you on there herself, you know. Stayed late the whole week.', 'She said the kids were going to love you.'); saw('mom'); await say(g, ['...', { pose: 'hold', face: 'down' }], ['She never said.', { face: 'sad' }]);
  await say(p, 'Well, tell her she left her lunch here. Bye-bye, dear.'); sfx('chunk'); ear.textContent = 'The phone is on the hook.'; play('sad'); await sleep(900); await say(g, ['Seven years I’ve been mad at Carol. I had a whole speech.', { face: 'down' }], ['No. No! You don’t get to be nice at me. I’ve still got one trick left.', { pose: 'hips', face: 'mad' }], ['Oh no! What’s that behind you!', { pose: 'point', face: 'wide' }]); W.close();
}
addEventListener('click', e => { if (UW.brad && e.target.closest?.('#icons .icon, #junk .icon')) { e.stopPropagation(); UW.brad(); } }, true);
