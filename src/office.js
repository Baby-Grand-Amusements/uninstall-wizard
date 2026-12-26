// The two programs in Room 12 that were meant to be useful: the printer and the encyclopedia.
import { $, h, S, UW, hint, phone } from './os.js'; import { sfx } from './audio.js'; import { where } from './hi.js'; import { look, words } from './book.js';

const WAX = [['Red', '#c9243f'], ['Orange', '#b04e00'], ['Green', '#1d7a45'], ['Blue', '#2a4ab8'], ['Purple', '#6b2fa0'], ['White', '#ffffff']];
/** What comes out, in order. The last one has been waiting the longest. */
const PAGES = [
  ['BUTT', '', 'One down.', 'big'],
  ['BUTT', '', 'That one’s the same. He printed the same one 412 times.', 'big'],
  ['To all staff', 'Whoever is printing this, please stop.\n\nCarol', 'Not everything in there is from Marcus.'],
  ['Test page', 'If you can read this, you can read.\nWell done!\n\nGlenn', 'It’s the nicest test page you’ve ever seen.'],
  ['CERTIFICATE', 'This is to say that\nPRIYA\ncan spell “because.”\n\nTry 41 of 41. Signed, Glenn', 'Sent to the printer in February 1999. It’s been stuck behind BUTT.DOC ever since.', 'award'],
];
const CANCEL = [[412, 'Cancelling 412 copies. The printer will now print 412 slips to say so.'], [824, 'Are you sure? The printer will now print “Are you sure?” 824 times.'], [1, 'Your request to cancel has been sent to the printer. To print.'], [0, 'Cancelling is waiting in line behind BUTT.DOC.'], [0, 'The printer has seen you press that.']];

export function printer(W) {
  let left = 412, page = 0, tries = 0; W.body.innerHTML = '<div class="lcd"></div><p class="queue"></p><div class="tray"></div><div class="wax"></div><p class="note" aria-live="polite">Marcus sent this in 1997. Nobody has loaded a crayon since.</p>';
  const lcd = $('.lcd', W.body), q = $('.queue', W.body), tray = $('.tray', W.body), wax = $('.wax', W.body), note = $('.note', W.body);
  const show = t => { lcd.textContent = t; q.textContent = `Waiting: BUTT.DOC, ${left.toLocaleString('en-US')} copies`; };
  const feed = (col, title, text, cls = '') => { const p = h('div', 'sheet ' + cls); p.style.color = col; p.append(h('b', '', title), h('span')); p.lastChild.textContent = text; tray.replaceChildren(p); sfx('floppy'); };
  for (const [name, col] of WAX) {
    const b = h('button'); b.style.background = col; b.setAttribute('aria-label', `Load the ${name.toLowerCase()} crayon`); b.title = name; wax.append(b);
    b.onclick = () => {
      b.disabled = true; if (name === 'White') { left--; feed(col, 'BUTT', '', 'big'); note.textContent = 'White crayon. It’s the best one so far.'; } else { const [t, x, n, cls] = PAGES[page++]; left--; feed(col, t, x, cls); note.textContent = n; }
      const empty = page === PAGES.length; if (empty) { sfx('right'); const g = where(); if (g?.g && UW.act !== 'hide') hint(g, 'It PRINTED! I told her I’d print it!', { face: 'happy' }, 4200); } show(empty ? 'OUT OF CRAYONS. THANK YOU.' : 'PC LOAD CRAYON');
    };
  }
  const c = h('button', '', 'Cancel printing'); c.onclick = () => { const [more, t] = CANCEL[Math.min(tries++, CANCEL.length - 1)]; left += more; note.textContent = t; sfx(more ? 'error' : 'wobble'); show(lcd.textContent); }; W.foot.append(c); show('PC LOAD CRAYON');
}

const whereabouts = () => S.end === 'kept' ? 'kept' : /^(shutdown|later)$/.test(UW.act) && S.end ? S.end : 'here';
export function encyclo(W) {
  W.body.innerHTML = '<form class="lookup"><input type="text" maxlength="24" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Look up a word"><button class="btn">Look up</button></form><div class="entry" aria-live="polite"></div><div class="see"></div>';
  const f = $('form', W.body), i = $('input', f), e = $('.entry', W.body), see = $('.see', W.body); let last = '';
  const go = q => { const r = look(q, whereabouts()); last = r.word; i.value = ''; e.replaceChildren(h('b'), h('p'), h('i')); e.children[0].textContent = r.word.toUpperCase(); e.children[1].textContent = r.says; e.children[2].textContent = r.note; e.children[2].hidden = !r.note; see.replaceChildren(h('span', '', 'See also:'), ...r.see.map(w => { const b = h('button'); b.type = 'button'; b.textContent = w.toUpperCase(); b.onclick = () => go(w); return b; })); };
  f.onsubmit = v => { v.preventDefault(); go(i.value); }; const any = h('button', '', 'Any page'); any.onclick = () => { let w; do w = words[Math.random() * words.length | 0]; while (w === last); go(w); }; W.foot.append(any); go('wizard'); if (!phone()) setTimeout(() => i.focus({ preventScroll: true }), 0);
}
