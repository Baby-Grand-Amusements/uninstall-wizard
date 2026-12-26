// Somebody used to type this every morning, before math.
import { $, S, UW, hint, icons } from './os.js';

const HI = {
  ask: 'Hi! ...Most people just press Next.', progress: 'Hi! I’m sort of holding something.', hide: 'Shh! There’s nobody in here.', castle: 'Hi! That’s H, I. Lovely.', support: 'Hi! HELP!', popups: 'Hi! Would you like 40 toolbars?',
  dialup: 'Hi! Can’t wave. I’m on a wire.', crash: '', properly: 'Hi. You could have started with that.', bin: 'Hi. ...That’s how Dwayne used to do it.', shutdown: 'Hi! Go home!',
};
/** What he says back, or nothing if he isn't there to say it. */
export function hi() {
  if (UW.act === 'later' && S.end === 'kept') return 'Hi, Dwayne.'; if (UW.act === 'later' || S.end === 'gone' || S.end === 'saved') return '';
  const first = UW.act === 'ask' && !$('.wiz'), k = first ? 'first' : UW.act, t = first ? '...Did somebody say hi?' : HI[k]; if (!t) return ''; S.hi = 1; const again = S.hiAt === k; S.hiAt = k; return again ? 'Hi again.' : t;
}
/** Wherever he is right now. Sometimes that's inside an icon. */
export const where = () => $('.under .glenn') || [...document.querySelectorAll('#stage .glenn, #wins .wiz .glenn, #wins .wire .glenn, #wins .barbox .glenn, #wins .bins .glenn, #wins .ad .glenn')].filter(g => g.style.visibility !== 'hidden').at(-1) || (UW.act === 'hide' ? icons.fake || icons.find || icons.home : UW.act === 'ask' ? icons.castle : null);

let typed = '';
addEventListener('keydown', e => {
  if (e.target.matches?.('input') || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || UW.act === 'castle' || UW.act === 'later' || !$('#shield').hidden) return;
  typed = (typed + e.key.toLowerCase()).slice(-12); if (e.key === ' ' && /\b(hi|hey|hello) $/.test(typed)) e.preventDefault(); // or the space would press whichever button is lit
  if (!/\b(hi|hey|hello) glenn$/.test(typed)) return; typed = ''; const g = where(), t = g && hi(); if (t) hint(g, t, g.g ? { face: 'happy' } : 0, 3200);
}, true);
