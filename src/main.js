import { $, h, S, UW, sleep, once, box } from './os.js'; import { sfx } from './audio.js';
import { askNicely, progress, hide, desktop } from './uninstall.js'; import { castle, popups, crash } from './fights.js'; import { support, dialup } from './friends.js'; import { programs } from './junk.js'; import { properly, bin, shutdown, later } from './ending.js';

$('#start').addEventListener('click', () => { const m = $('#menu'); m.hidden = !m.hidden; m.innerHTML = '<button>Programs (18)</button><button disabled>Settings (no)</button><button>Shut Down...</button>'; m.firstChild.onclick = () => { m.hidden = true; programs(); }; m.lastChild.onclick = () => { m.hidden = true; UW.goOff ? UW.goOff() : box('Shut Down', 'You still have a work order.', 'pc'); }; });
addEventListener('pointerdown', e => { if (!e.target.closest('#menu, #start')) $('#menu').hidden = true; });

async function boot() {
  const b = $('#black'); b.hidden = false; b.className = ''; b.innerHTML = '<span></span><button class="power" aria-label="Turn on the computer">⏻</button>'; b.className = 'safe'; const s = b.firstChild; s.innerHTML = 'Uninstall Wizard<small style="display:block;font-size:22px;color:#cfd2e6;margin-top:10px">June 14, 2004. Room 12, Computer 9.</small>'; const wrap = h('div'); wrap.append(...b.childNodes); b.append(wrap);
  await once($('.power', b)); sfx('beep'); b.className = ''; b.textContent = ''; S.start = Date.now();
  for (const [t, ms] of [['Maple Hill Elementary School\nProperty of Room 12. Do not lick.\n\n', 500], ['Checking memory ... 64 MB\n', 350], ['Checking keyboard ... sticky\n', 350], ['Checking mouse ... missing its ball\n', 350], ['Checking for wizards ... ', 800], ['1\n\n', 700], ['Starting up ...', 700]]) { b.textContent += t; sfx('disk'); await sleep(ms); }
  sfx('boot'); await sleep(500);
}
const ACTS = { boot, ask: async () => { UW.W = await askNicely(); }, progress: () => progress(UW.W), hide, castle, support, popups, dialup, crash, properly, bin, shutdown, later };
(async () => { await document.fonts.ready; const names = Object.keys(ACTS), at = new URLSearchParams(location.search).get('at'), i = Math.max(0, names.indexOf(at)); if (i > 0 && i !== 1) desktop(); for (const n of names.slice(i)) { UW.act = n; await ACTS[n](); } })();
