// A paperclip. There's nothing special about it.
import { h, S, UW, hint, hush } from './os.js'; import { sfx } from './audio.js';

// One wire, bent seven times. Each run stops a pixel short of the bend, which is what makes it look round.
const WIRE = [[4, 9, 1, 9], [5, 18, 3, 1], [8, 5, 1, 13], [3, 4, 5, 1], [2, 5, 1, 17], [3, 22, 7, 1], [10, 8, 1, 14]];
function draw(c, eyes) {
  const g = c.getContext('2d'), run = (f, d) => { g.fillStyle = f; for (const [x, y, w, hh] of WIRE) g.fillRect(x - d, y - d, w + d * 2, hh + d * 2); };
  g.clearRect(0, 0, 13, 25); run('#1a1430', 1); run('#eef1f8', 0); if (eyes) for (const x of [1, 7]) { g.fillStyle = '#1a1430'; g.fillRect(x, 8, 5, 5); g.fillStyle = '#fff'; g.fillRect(x + 1, 9, 3, 3); g.fillStyle = '#1a1430'; g.fillRect(x + 1, 10, 1, 2); }
}
/** What he says depends on the day he's had. Two clicks of nothing first: most people should think it's a paperclip. */
function lines(done) {
  if (done > 2) return ['Still retired.', 'Twenty-two years. Nobody’s needed a letter.', 'It’s nice, isn’t it? Quiet. Well. It was.'];
  if (S.end === 'gone') return ['He used to say good morning to me.', 'It looks like you’re trying to... No. Never mind.'];
  return ['It looks like you’re trying to click a paperclip.', 'Please don’t. I’m retired.', ...(S.brad ? ['I heard Brad was here. I trained him.', 'I’m sorry.'] : ['I used to help people write letters. Nobody ever asked me to.', 'Would you like help? No? Good. Me neither.'])];
}
export function clip(win, done) {
  const b = h('button', 'clip'), c = document.createElement('canvas'); c.width = 13; c.height = 25; b.append(c); b.setAttribute('aria-label', 'A paperclip'); b.pitch = .7; draw(c); win.append(b); const say = lines(done); let n = -2, up = 0;
  const look = ms => { clearTimeout(up); draw(c, true); up = setTimeout(() => draw(c), ms / UW.speed); };
  const t = setInterval(() => { if (!b.isConnected) return clearInterval(t); if (Math.random() < .3) look(160); }, 3000);
  b.onclick = () => { b.classList.remove('tip'); void b.offsetWidth; b.classList.add('tip'); sfx('tink'); if (n++ < 0) return; const l = say[n - 1]; if (l) { look(3600); hint(b, l, 0, 3600); } else { hush(); draw(c); } };
}
