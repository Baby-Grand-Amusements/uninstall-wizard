// The computer: windows, icons, the balloon Glenn talks in, and time.
import { sfx, unlock, mute, muted } from './audio.js';
export const UW = globalThis.UW = { speed: 1, S: { read: 0, ads: 0, start: Date.now() } }, S = UW.S;
export const $ = (q, r = document) => r.querySelector(q), sleep = ms => new Promise(r => setTimeout(() => turned() ? upright.push(r) : r(), ms / UW.speed));
export const h = (tag, cls = '', html = '') => { const e = document.createElement(tag); e.className = cls; if (html instanceof Node) e.append(html); else e.innerHTML = html; return e; };
export const once = (e, ev = 'click') => new Promise(r => e.addEventListener(ev, r, { once: true }));
export const phone = () => innerWidth < 620;

// A phone on its side is too short to play on. Everything waits until it's stood up again.
const flat = matchMedia('(orientation: landscape) and (max-height: 480px) and (min-width: 480px) and (pointer: coarse)'), turn = $('#turn'), upright = []; let fine = false;
export const turned = () => !turn.hidden;
const tilt = () => { turn.hidden = fine || !flat.matches; if (turn.hidden) for (const r of upright.splice(0)) r(); }; flat.addEventListener('change', tilt); $('button', turn).addEventListener('click', () => { fine = true; tilt(); }); tilt();
addEventListener('pointerdown', unlock, true); addEventListener('keydown', unlock, true);
addEventListener('click', e => { if (e.target.closest('button')) sfx('click'); }, true);

// 16 by 16 icons, as [colour, x, y, w, h] rectangles.
const K = '#1a1430', ART = {
  pc: [[K, 1, 1, 14, 10], ['#d6d2c4', 2, 2, 12, 8], ['#2b6f77', 3, 3, 10, 6], ['#7fd0c8', 4, 4, 3, 1], [K, 6, 11, 4, 1], [K, 2, 12, 12, 3], ['#d6d2c4', 3, 13, 10, 1], ['#58d06a', 11, 13, 1, 1]],
  bin: [[K, 6, 1, 4, 2], [K, 2, 2, 12, 3], ['#e4ecf1', 3, 3, 10, 1], [K, 3, 5, 10, 10], ['#c7d4dd', 4, 5, 8, 9], ['#8497a5', 5, 6, 1, 7], ['#8497a5', 7, 6, 2, 7], ['#8497a5', 10, 6, 1, 7]],
  castle: [[K, 1, 2, 4, 13], [K, 11, 2, 4, 13], [K, 4, 6, 8, 9], ['#b9a4e8', 2, 4, 2, 10], ['#b9a4e8', 12, 4, 2, 10], ['#d8caf6', 5, 8, 6, 6], ['#c23a5a', 2, 1, 2, 2], ['#c23a5a', 12, 1, 2, 2], ['#5a3b22', 7, 10, 2, 4], ['#ffd84a', 2, 6, 1, 2], ['#ffd84a', 13, 6, 1, 2], ['#d8caf6', 5, 6, 1, 1], ['#d8caf6', 7, 6, 2, 1], ['#d8caf6', 10, 6, 1, 1]],
  floppy: [[K, 1, 1, 14, 14], ['#3a56b8', 2, 2, 12, 12], ['#c9cede', 4, 2, 7, 4], [K, 8, 3, 2, 2], ['#f4f1ff', 4, 8, 8, 6], ['#c23a5a', 5, 10, 6, 1], ['#9aa2b8', 5, 12, 5, 1]],
  note: [[K, 2, 1, 12, 14], ['#ffe98a', 3, 2, 10, 12], ['#a08a30', 4, 4, 8, 1], ['#a08a30', 4, 6, 7, 1], ['#a08a30', 4, 8, 8, 1], ['#c23a5a', 4, 11, 4, 1]],
  doc: [[K, 3, 1, 10, 14], ['#ffffff', 4, 2, 8, 12], ['#8a90a8', 5, 4, 6, 1], ['#8a90a8', 5, 6, 5, 1], ['#8a90a8', 5, 8, 6, 1], ['#8a90a8', 5, 10, 4, 1]],
  folder: [[K, 1, 3, 7, 3], [K, 1, 4, 14, 10], ['#e8b53a', 2, 4, 5, 2], ['#ffd564', 2, 6, 12, 7], ['#ffe9a4', 2, 6, 12, 1]],
  find: [[K, 4, 0, 5, 11], [K, 1, 3, 11, 5], [K, 2, 1, 9, 9], ['#e6fbff', 4, 1, 5, 9], ['#e6fbff', 2, 3, 9, 5], ['#e6fbff', 3, 2, 7, 7], ['#a8e4f0', 4, 7, 5, 3], ['#a8e4f0', 8, 4, 3, 4], ['#ffffff', 4, 3, 2, 2], [K, 9, 9, 3, 3], [K, 11, 11, 4, 4], ['#c98a3a', 12, 12, 2, 2]],
  hat: [[K, 1, 12, 14, 3], ['#6b4fc4', 2, 13, 12, 1], [K, 4, 7, 8, 6], [K, 5, 3, 6, 5], [K, 8, 1, 5, 4], ['#5a40b0', 5, 8, 6, 4], ['#5a40b0', 6, 4, 4, 4], ['#5a40b0', 9, 2, 3, 2], ['#ffd84a', 6, 9, 2, 2]],
  warn: [[K, 7, 1, 2, 1], [K, 6, 2, 4, 2], [K, 5, 4, 6, 2], [K, 4, 6, 8, 2], [K, 3, 8, 10, 2], [K, 2, 10, 12, 2], [K, 1, 12, 14, 3], ['#ffd84a', 7, 2, 2, 2], ['#ffd84a', 6, 4, 4, 2], ['#ffd84a', 5, 6, 6, 2], ['#ffd84a', 4, 8, 8, 2], ['#ffd84a', 3, 10, 10, 2], ['#ffd84a', 2, 12, 12, 2], [K, 7, 5, 2, 5], [K, 7, 11, 2, 2]],
  err: [[K, 4, 1, 8, 14], [K, 1, 4, 14, 8], [K, 2, 2, 12, 12], ['#d8344a', 5, 2, 6, 12], ['#d8344a', 2, 5, 12, 6], ['#d8344a', 3, 3, 10, 10], ['#fff', 5, 5, 2, 2], ['#fff', 9, 5, 2, 2], ['#fff', 7, 7, 2, 2], ['#fff', 5, 9, 2, 2], ['#fff', 9, 9, 2, 2]],
  web: [[K, 4, 1, 8, 14], [K, 1, 4, 14, 8], [K, 2, 2, 12, 12], ['#4a9ae0', 3, 3, 10, 10], ['#4a9ae0', 2, 5, 12, 6], ['#5cc070', 4, 4, 4, 3], ['#5cc070', 8, 8, 4, 4]],
  dragon: [[K, 9, 0, 2, 3], [K, 12, 0, 2, 3], ['#f4e39a', 10, 1, 1, 2], ['#f4e39a', 13, 1, 1, 2], [K, 6, 2, 9, 7], [K, 1, 5, 7, 5], ['#4fbf7a', 7, 3, 7, 5], ['#4fbf7a', 2, 6, 7, 3], [K, 7, 8, 7, 8], ['#4fbf7a', 8, 8, 5, 7], ['#f4e39a', 8, 10, 2, 5], ['#fff', 8, 3, 3, 3], [K, 8, 4, 1, 2], [K, 3, 6, 1, 1]],
  cards: [[K, 5, 1, 10, 13], ['#ffffff', 6, 2, 8, 11], [K, 1, 3, 10, 13], ['#ffffff', 2, 4, 8, 11], ['#c23a5a', 4, 7, 2, 2], ['#c23a5a', 7, 7, 2, 2], ['#c23a5a', 4, 8, 5, 2], ['#c23a5a', 5, 10, 3, 1], ['#c23a5a', 6, 11, 1, 1]],
  paint: [[K, 2, 3, 12, 11], [K, 1, 5, 14, 7], ['#e0b070', 3, 4, 10, 9], ['#e0b070', 2, 6, 12, 5], ['#d8344a', 4, 5, 2, 2], ['#ffd84a', 8, 5, 2, 2], ['#4fbf7a', 11, 7, 2, 2], ['#3a56b8', 4, 9, 2, 2], [K, 8, 9, 3, 2]],
  mail: [[K, 1, 3, 14, 11], ['#fffdf4', 2, 4, 12, 9], ['#b8b2a0', 2, 5, 2, 1], ['#b8b2a0', 4, 6, 2, 1], ['#b8b2a0', 6, 7, 4, 1], ['#b8b2a0', 10, 6, 2, 1], ['#b8b2a0', 12, 5, 2, 1], ['#c23a5a', 11, 9, 3, 3]],
  music: [[K, 1, 2, 14, 12], ['#3b3b46', 2, 3, 12, 10], ['#58d06a', 3, 8, 1, 4], ['#58d06a', 5, 6, 1, 6], ['#58d06a', 7, 4, 1, 8], ['#ffd84a', 9, 7, 1, 5], ['#ffd84a', 11, 5, 1, 7], ['#d8344a', 7, 4, 1, 1], ['#d8344a', 11, 5, 1, 1]],
  buddy: [[K, 1, 1, 14, 10], [K, 3, 10, 4, 4], ['#fffbd1', 2, 2, 12, 8], ['#fffbd1', 4, 9, 2, 3], ['#4b35a0', 5, 4, 1, 2], ['#4b35a0', 10, 4, 1, 2], ['#4b35a0', 4, 7, 1, 1], ['#4b35a0', 11, 7, 1, 1], ['#4b35a0', 5, 8, 6, 1]],
  saver: [[K, 1, 1, 14, 10], ['#d6d2c4', 2, 2, 12, 8], ['#100c22', 3, 3, 10, 6], ['#ffd84a', 5, 4, 1, 1], ['#ffffff', 10, 5, 1, 1], ['#9a86e0', 7, 6, 2, 2], [K, 6, 11, 4, 1], [K, 3, 12, 10, 3], ['#d6d2c4', 4, 13, 8, 1]],
  fish: [[K, 3, 4, 9, 9], [K, 1, 6, 12, 5], [K, 12, 3, 3, 11], ['#ff9a2e', 4, 5, 7, 7], ['#ff9a2e', 2, 7, 10, 3], ['#ff9a2e', 13, 4, 1, 9], ['#ff9a2e', 12, 6, 2, 5], ['#ffffff', 7, 5, 2, 7], [K, 4, 7, 1, 2]],
  paper: [[K, 1, 1, 14, 10], ['#d6d2c4', 2, 2, 12, 8], ['#6cb4e8', 3, 3, 10, 3], ['#ffffff', 5, 4, 3, 1], ['#4fbf7a', 3, 6, 10, 3], [K, 6, 11, 4, 1], [K, 3, 12, 10, 3], ['#d6d2c4', 4, 13, 8, 1]],
  blocks: [[K, 1, 1, 14, 14], ['#3a7ad8', 2, 2, 3, 3], ['#3a7ad8', 6, 2, 3, 3], ['#3a7ad8', 10, 2, 4, 3], ['#d8344a', 2, 6, 3, 3], ['#ffffff', 6, 6, 3, 3], ['#3a7ad8', 10, 6, 4, 3], ['#ffffff', 2, 10, 3, 4], ['#d8344a', 6, 10, 3, 4], ['#ffffff', 10, 10, 4, 4]],
  printer: [[K, 4, 1, 8, 6], ['#ffffff', 5, 2, 6, 5], [K, 1, 6, 14, 7], ['#d6d2c4', 2, 7, 12, 5], ['#d8344a', 11, 8, 2, 1], [K, 4, 10, 8, 5], ['#ffffff', 5, 11, 6, 3], ['#9aa2b8', 6, 12, 4, 1]],
  book: [[K, 2, 1, 12, 14], ['#8a2f4a', 3, 2, 10, 10], ['#ffd84a', 5, 4, 6, 1], ['#ffd84a', 6, 6, 4, 1], ['#fffdf4', 3, 13, 10, 1], ['#5f1f32', 3, 2, 1, 10]],
  shield: [[K, 2, 1, 12, 9], [K, 3, 10, 10, 2], [K, 5, 12, 6, 2], [K, 7, 14, 2, 1], ['#3a7ad8', 3, 2, 5, 8], ['#8fc0ff', 8, 2, 5, 8], ['#3a7ad8', 4, 10, 4, 1], ['#8fc0ff', 8, 10, 4, 1], ['#3a7ad8', 6, 11, 2, 2], ['#8fc0ff', 8, 11, 2, 2], ['#ffffff', 7, 4, 2, 4], ['#ffffff', 7, 9, 2, 1]],
  short: [[K, 2, 2, 12, 12], ['#ffffff', 3, 3, 10, 10], [K, 5, 9, 2, 3], [K, 5, 7, 4, 2], [K, 8, 5, 2, 6], [K, 10, 6, 1, 4], [K, 11, 7, 1, 2]],
  phone: [[K, 1, 3, 14, 5], [K, 3, 7, 10, 3], [K, 2, 9, 12, 5], ['#d8344a', 2, 4, 12, 2], ['#d8344a', 2, 6, 3, 1], ['#d8344a', 11, 6, 3, 1], ['#d8344a', 3, 10, 10, 3], ['#ffffff', 6, 10, 4, 3], [K, 7, 11, 2, 1]],
  brad: [[K, 3, 1, 10, 8], [K, 2, 2, 12, 6], ['#f0c75a', 4, 2, 8, 6], ['#f0c75a', 3, 3, 10, 4], ['#ffffff', 5, 3, 2, 3], ['#ffffff', 9, 3, 2, 3], [K, 6, 4, 1, 2], [K, 10, 4, 1, 2], [K, 4, 8, 4, 7], [K, 8, 8, 4, 7], ['#d9a63a', 5, 8, 2, 6], ['#d9a63a', 9, 8, 2, 6]],
  gum: [[K, 1, 2, 14, 3], ['#a87a4b', 2, 3, 12, 1], [K, 2, 5, 6, 5], [K, 7, 5, 6, 5], [K, 5, 8, 6, 6], ['#e0506a', 3, 5, 4, 4], ['#5fcf9a', 8, 5, 4, 4], ['#4aa0ea', 6, 9, 4, 4], ['#ffc0cb', 3, 5, 2, 1], ['#c8f5df', 8, 5, 2, 1], ['#c4e4ff', 6, 9, 2, 1]],
  exe: [[K, 1, 2, 14, 12], ['#f4f1ff', 2, 3, 12, 10], ['#3a2f86', 2, 3, 12, 2], ['#9aa2b8', 4, 7, 8, 1], ['#9aa2b8', 4, 9, 6, 1]],
};
ART.binfull = [...ART.bin.slice(1), [K, 4, 0, 5, 3], ['#ffffff', 5, 1, 3, 2], [K, 8, 0, 5, 3], ['#ffe98a', 9, 1, 3, 2]];
export function icon(name, size = 48, hat) {
  const c = document.createElement('canvas'); c.width = 16; c.height = hat ? 25 : 16; const g = c.getContext('2d'), o = hat ? 9 : 0; c.className = 'px'; c.style.width = size + 'px'; c.style.height = size * c.height / 16 + 'px';
  for (const [f, x, y, w, hh] of ART[name]) { g.fillStyle = f; g.fillRect(x, y + o, w, hh); } if (hat) for (const [f, x, y, w, hh] of ART.hat) { g.fillStyle = f; g.fillRect(x, y - 1, w, hh); } return c;
}

// Desktop
export const icons = {};
export function addIcon(id, label, art, fn, hat) {
  icons[id]?.remove(); const b = h('button', 'icon'); b.append(icon(art, 48, hat), h('span', '', label)); b.dataset.id = id; b.addEventListener('click', () => fn(b)); $('#icons').append(b); return icons[id] = b;
}
export const dropIcon = id => { icons[id]?.remove(); delete icons[id]; };
export const clock = t => { $('#time').textContent = t; };
const heard = () => document.querySelectorAll('.snd').forEach(b => { b.textContent = muted ? 'Sound off' : 'Sound on'; });
/** A sound button, for screens that cover up the taskbar. */
export const sound = b => { b.classList.add('snd'); b.addEventListener('click', () => { mute(!muted); heard(); }); heard(); return b; }; sound($('#snd')); heard();

// Windows
let z = 10; export const wins = new Set();
export function win({ title = '', art = 'exe', w = 420, x, y, cls = '', body = '', onx, onshake, nox, top }) {
  const el = h('section', 'win ' + cls), bar = h('header'), name = h('b', '', title), bd = h('div', 'body', body), ft = h('footer'); bar.append(icon(art, 16), name); el.append(bar, bd, ft); el.style.width = `min(${w}px, calc(100vw - 16px))`; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', title); $(top ? '#over' : '#wins').append(el);
  const W = { el, body: bd, foot: ft, bar, name, close() { el.remove(); wins.delete(W); task(); }, front() { el.style.zIndex = ++z; }, /** Back on the screen, if it has slipped off. */ fit() { W.at(Math.max(4, Math.min(innerWidth - el.offsetWidth - 4, X)), Math.max(2, Math.min(innerHeight - el.offsetHeight - (top ? 4 : 42), Y))); }, at(nx, ny) { const r = el.getBoundingClientRect(); X = Math.max(8 - r.width * .6, Math.min(innerWidth - 60, nx)); Y = Math.max(0, Math.min(innerHeight - 70, ny)); el.style.left = X + 'px'; el.style.top = Y + 'px'; }, title };
  let X, Y; const r = el.getBoundingClientRect(), free = innerHeight - 40; W.at(x === undefined ? (innerWidth - r.width) / 2 : x * (innerWidth - r.width), y === undefined ? Math.max(6, (free - r.height) * .42) : y * Math.max(0, free - r.height)); W.front();
  if (!nox) { const b = h('button', 'x'); b.setAttribute('aria-label', 'Close'); b.addEventListener('click', () => onx ? onx(W) : W.close()); bar.append(b); W.x = b; }
  let dir = 0, run = 0; el.addEventListener('pointerdown', W.front);
  bar.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return; e.preventDefault(); const ox = e.clientX - X, oy = e.clientY - Y; let lx = e.clientX; try { bar.setPointerCapture(e.pointerId); } catch {}
    const mv = v => { W.at(v.clientX - ox, v.clientY - oy); const d = Math.sign(v.clientX - lx); run += Math.abs(v.clientX - lx); if (d && d !== dir) { if (dir && run > 18) onshake?.(run); run = 0; dir = d; } lx = v.clientX; };
    const up = () => { bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up); }; bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
  });
  /** Show buttons and wait for one. Prefix a label with ! to grey it out. */
  W.choose = (...labels) => new Promise(res => { ft.replaceChildren(...labels.map((l, i) => { const b = h('button', '', l.replace(/^!/, '')); b.disabled = l[0] === '!'; b.addEventListener('click', () => res(i)); return b; })); (ft.querySelector('button:not(:disabled):last-of-type') || ft).focus?.({ preventScroll: true }); if (Y + el.offsetHeight > innerHeight - (top ? 4 : 42)) W.fit(); });
  if (!cls.includes('ad')) { wins.add(W); } task(); sfx('open'); return W;
}
addEventListener('resize', () => wins.forEach(w => w.fit()));
const task = () => $('#tasks').replaceChildren(...[...wins].slice(-3).map(w => { const b = h('button', '', w.name.textContent); b.addEventListener('click', w.front); return b; }));
export const clearWins = () => { for (const w of [...wins]) w.close(); $('#wins').replaceChildren(); };
export function box(title, text, art = 'warn', ...btn) {
  const had = !btn.length && [...wins].find(w => w.said === title + text); if (had) { had.front(); sfx('ding'); return had.asked; } // one of each is plenty
  const w = win({ title, art, w: 360, nox: true, top: true, body: '<div class="msg"></div>' }); const m = $('.msg', w.body); m.append(icon(art, 48), h('p', '', text)); w.at((innerWidth - w.el.offsetWidth) / 2, innerHeight * .3); if (art === 'err') sfx('error'); else sfx('ding'); w.said = title + text; return w.asked = w.choose(...(btn.length ? btn : ['OK'])).then(r => { w.close(); return r; });
}

// Talking. `on` is whichever Glenn is speaking.
const bal = $('#bal'), shield = $('#shield'); let hintT = 0;
function place(on) {
  const r = on.getBoundingClientRect(); bal.hidden = false; const w = bal.offsetWidth, hh = bal.offsetHeight, cx = r.left + r.width / 2; let x = Math.max(8, Math.min(innerWidth - w - 8, cx - w / 2)), y = r.top - hh - 6, side = ''; const right = r.right + w + 20 < innerWidth, sign = on.closest('.scene');
  if (y < 6 || sign) { // no room above, or the castle's sign is up there
    if (right) { x = r.right + 12; y = Math.max(6, r.top + 10); side = 'right'; } else if (r.left - w - 20 > 0) { x = r.left - w - 12; y = Math.max(6, r.top + 10); side = 'left'; } else if (r.bottom + hh + 12 < innerHeight) { y = r.bottom + 12; side = 'below'; } else y = 6;
  }
  bal.style.left = x + 'px'; bal.style.top = y + 'px'; bal.style.setProperty('--tail', Math.max(14, Math.min(w - 30, cx - x - 8)) + 'px'); bal.classList.remove('below', 'right', 'left'); if (side) bal.classList.add(side);
}
async function type(el, text, on, pitch = 1, skip = { now: false }) {
  el.textContent = ''; if (on?.g) on.g.talk = 1; let i = 0; const node = document.createTextNode(''); el.append(node);
  while (i < text.length && !skip.now) { i += UW.speed > 4 ? 40 : 1; node.data = text.slice(0, i); if (i % 3 === 0 && /\w/.test(text[i] || '')) sfx('blip', pitch); await sleep(/[.?!,]/.test(text[i - 1]) && text[i] === ' ' ? 170 : 26); }
  node.data = text; if (on?.g) on.g.talk = 0;
}
/** One or more lines. A line may be ['text', {face, pose}]. Click anywhere to go on. */
export async function say(on, ...lines) {
  hush(); for (const l of lines) {
    const [t, g] = Array.isArray(l) ? l : [l]; if (g) Object.assign(on.g, g); bal.className = ''; bal.innerHTML = '<p></p><i>▼</i>'; const p = $('p', bal); p.textContent = t; place(on); shield.hidden = false; const skip = { now: false }; let go; const next = new Promise(r => { go = r; });
    let done = false; const hit = e => { if (e.type === 'keydown' && !/^(Enter| |Escape)$/.test(e.key)) return; e.preventDefault(); const under = e.type === 'click' && document.elementsFromPoint(e.clientX, e.clientY).find(x => x !== shield); if (under?.matches?.('.snd')) return under.click(); if (done) go(); else skip.now = true; }; shield.addEventListener('click', hit); bal.addEventListener('click', hit); addEventListener('keydown', hit);
    await type(p, t, on, on.pitch || 1, skip); done = true; bal.classList.add('ready'); UW.waiting = go; await next; UW.waiting = null; shield.removeEventListener('click', hit); bal.removeEventListener('click', hit); removeEventListener('keydown', hit);
  }
  bal.hidden = shield.hidden = true;
}
/** A line that doesn't stop you doing things. */
export function hint(on, t, g, ms = 5200) { clearTimeout(hintT); if (!on.isConnected || !shield.hidden) return; if (g) Object.assign(on.g, g); bal.className = 'soft'; bal.innerHTML = '<p></p>'; $('p', bal).textContent = t; place(on); for (let i = 0; i < 4; i++) setTimeout(() => sfx('blip', on.pitch || 1), i * 70); if (ms) hintT = setTimeout(() => { bal.hidden = true; }, ms / UW.speed); }
export function hush() { clearTimeout(hintT); bal.hidden = true; }
/** Type text into a window, a paragraph at a time. */
export async function write(el, on, paras) { const skip = { now: false }, f = () => { skip.now = true; }; el.replaceChildren(); el.addEventListener('pointerdown', f); el.closest('.win')?.addEventListener('pointerdown', f); const ps = paras.map(t => { const p = h('p', 'ghost'); p.textContent = t; el.append(p); return p; }); for (const [i, p] of ps.entries()) { p.className = ''; await type(p, paras[i], on, on?.pitch || 1, skip); await sleep(skip.now ? 0 : 260); } }
