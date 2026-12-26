import { $, h, S, UW, sleep, once, box } from './os.js'; import { sfx } from './audio.js';
import { askNicely, progress, hide, desktop } from './uninstall.js'; import { castle, popups, crash } from './fights.js'; import { support, dialup } from './friends.js'; import { programs, JUNK } from './junk.js'; import { properly, bin, shutdown, later } from './ending.js'; import { save, CHAPTER } from './save.js'; import { missing } from './missing.js'; import './hi.js';

$('#start').addEventListener('click', () => { const m = $('#menu'); m.hidden = !m.hidden; const away = UW.act === 'missing'; m.innerHTML = '<button>Programs (' + (away ? 3 : JUNK.length) + ')</button><button disabled>Settings (no)</button><button>Shut Down...</button>'; m.firstChild.onclick = () => { m.hidden = true; away ? box('Programs', 'Mail\nSolitaire\nThe good Solitaire\n\nThis computer is for work.\n\nCarol', 'folder') : programs(); }; m.lastChild.onclick = () => { m.hidden = true; UW.goOff ? UW.goOff() : box('Shut Down', 'You still have a work order.', 'pc'); }; });
addEventListener('pointerdown', e => { if (!e.target.closest('#menu, #start')) $('#menu').hidden = true; });

/** What the wizard check finds, depending on how you left him last time. */
const WIZARDS = { gone: [['0\n', 1700], ['Checking again ... ', 1000], ['1\n\n', 900]], saved: [['1 (drive A)\n\n', 1000]], kept: [['still 1\n\n', 1000]], found: [['1 (at Carol’s)\n\n', 1000]] };
async function boot() {
  const b = $('#black'); b.hidden = false; b.className = ''; b.innerHTML = '<span></span><button class="power" aria-label="Turn on the computer">⏻</button>'; b.className = 'safe'; const s = b.firstChild; s.innerHTML = 'Uninstall Wizard<small style="display:block;font-size:22px;color:#cfd2e6;margin-top:10px">June 14, 2004. Room 12, Computer 9.</small>'; const wrap = h('div'); wrap.append(...b.childNodes); b.append(wrap);
  const back = h('button', 'btn back', 'Back to the bin'); if (save.bin && save.ends.size) wrap.append(back); const next = h('button', 'btn back', save.chase ? 'Keep looking for him' : 'Work Order 0615'); if (CHAPTER && (save.chase || save.ends.has('gone'))) wrap.append(next);
  const to = await Promise.race([once($('.power', b)).then(() => ''), once(back).then(() => 'bin'), once(next).then(() => { S.chase = save.chase; return 'missing'; })]); if (to) return to; sfx('beep'); b.className = ''; b.textContent = ''; S.start = Date.now();
  for (const [t, ms] of [['Maple Hill Elementary School\nProperty of Room 12. Do not lick.\n\n', 500], ['Checking memory ... 64 MB\n', 350], ['Checking keyboard ... sticky\n', 350], ['Checking mouse ... missing its ball\n', 350], ['Checking for wizards ... ', 800], ...(WIZARDS[save.last()] || [['1\n\n', 700]]), ['Starting up ...', 700]]) { b.textContent += t; sfx('disk'); await sleep(ms); }
  sfx('boot'); await sleep(500);
}
/** Pick the day up where you last had to choose. */
function resume() { const o = save.bin; if (o) { S.word = o.word; S.why = o.why; S.ads = +o.ads || 0; S.hi = o.hi; S.start = Date.now() - (+o.spent || 0); if (Array.isArray(o.toys)) o.toys.forEach(t => S.toys.add(t)); } S.done = S.brad = 1; }
const ACTS = { boot, ask: async () => { UW.W = await askNicely(); }, progress: () => progress(UW.W), hide, castle, support, popups, dialup, crash, properly, bin, shutdown, missing, later };
(async () => { await document.fonts.ready; const names = Object.keys(ACTS), at = new URLSearchParams(location.search).get('at'), i = Math.max(0, names.indexOf(at)); if (i > 1) desktop(); for (let k = i; k < names.length; k++) { const n = names[k]; if (/^(bin|missing)$/.test(n) && !S.word) resume(); UW.act = n; const to = await ACTS[n](); if (/^(bin|missing)$/.test(to)) { desktop(); k = names.indexOf(to) - 1; } } })();
