// Glenn is drawn from scratch every time he moves: flat shapes on a tiny canvas, snapped to hard pixels, each with its own dark outline.
// Every part of him can be left out, which matters later.
export const W = 84, H = 104;
const mk = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const INK = [30, 18, 52], rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const tmp = mk(W, H).getContext('2d', { willReadFrequently: true });
export const ALL = { hat: 1, beard: 1, robe: 1, legs: 1, words: 1, kids: 1, vowels: 1, dance: 1, spite: 1 };

export function pen(w, h, g = tmp) {
  const out = new ImageData(w, h), d = out.data;
  const mask = draw => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.fillStyle = g.strokeStyle = '#000'; g.lineCap = g.lineJoin = 'round'; draw(g); const a = g.getImageData(0, 0, w, h).data, m = new Uint8Array(w * h); for (let i = 0; i < m.length; i++) m[i] = a[i * 4 + 3] > 127 ? 1 : 0; return m; };
  const put = (i, c) => { d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = 255; };
  return {
    out,
    /** One shape: fill colour, optional shade colour and where the shade falls, outline unless told not to. */
    add(draw, col, shade, where, line = true) {
      const m = mask(draw), s = where && mask(where), c = rgb(col), k = shade && rgb(shade);
      if (line) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!m[i] && ((x && m[i - 1]) || (x < w - 1 && m[i + 1]) || (y && m[i - w]) || (y < h - 1 && m[i + w]))) put(i, INK); }
      for (let i = 0; i < m.length; i++) if (m[i]) put(i, s && s[i] ? k : c);
    },
  };
}
const el = (x, y, rx, ry = rx, r = 0) => g => { g.beginPath(); g.ellipse(x, y, rx, ry, r, 0, 7); g.fill(); };
const poly = (...p) => g => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
const all = (...f) => g => f.forEach(x => x(g));
const line = (w, ...p) => g => { g.lineWidth = w; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
const star = (x, y, r) => g => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); };

export { el, poly, all, line };
// Hands: [left, right], in sprite pixels. Two frames each, so everything he does has a bounce to it.
const HANDS = {
  idle: [[[21, 74], [63, 74]], [[21, 75], [63, 75]]], wave: [[[21, 74], [70, 40]], [[21, 74], [76, 46]]], push: [[[10, 62], [12, 72]], [[8, 62], [10, 72]]],
  shrug: [[[12, 58], [72, 58]], [[12, 56], [72, 56]]], sad: [[[24, 80], [60, 80]], [[24, 80], [60, 80]]], panic: [[[14, 34], [70, 30]], [[10, 30], [74, 34]]],
  dance: [[[12, 44], [66, 72]], [[18, 72], [72, 44]]], phone: [[[21, 74], [62, 48]], [[21, 74], [62, 47]]], point: [[[21, 74], [78, 60]], [[21, 74], [76, 60]]],
  hips: [[[22, 70], [62, 70]], [[22, 70], [62, 70]]], hold: [[[34, 74], [50, 74]], [[34, 75], [50, 75]]], fall: [[[10, 40], [74, 40]], [[14, 34], [70, 34]]],
};
/** What he puts on his head when he can't find his hat. */
const WEAR = {
  cup: (add, X, y) => { add(poly([X - 11, y + 2], [X - 7, y - 18], [X + 7, y - 18], [X + 11, y + 2]), '#fdfbf2', '#d9d3c2', poly([X + 4, y + 3], [X + 3, y - 19], [X + 12, y - 19], [X + 14, y + 3])); add(poly([X - 9.5, y - 4], [X - 8.3, y - 10], [X + 8.3, y - 10], [X + 9.5, y - 4]), '#d8344a', null, null, false); add(el(X, y + 2, 13, 2.4), '#fdfbf2'); },
  folder: (add, X, y) => { add(poly([X - 17, y + 4], [X - 17, y - 17], [X - 15, y - 20], [X - 6, y - 20], [X - 4, y - 17], [X + 17, y - 17], [X + 17, y + 4]), '#9ed3f5', '#6fb3e0', g => g.fillRect(X - 20, y - 3, 40, 10)); add(poly([X - 17, y + 4], [X - 13, y - 11], [X + 20, y - 11], [X + 17, y + 4]), '#c4e6fb', null, null); },
  badge: (add, X, y, f) => { add(el(X, y - 9 - f, 13), '#ff8a1f', '#d9640a', g => g.fillRect(X - 14, y - 4, 30, 12)); add(all(line(3.4, [X, y - 3 - f], [X, y - 14 - f]), line(3.4, [X - 5, y - 10 - f], [X, y - 15.5 - f]), line(3.4, [X + 5, y - 10 - f], [X, y - 15.5 - f])), '#ffffff', null, null, false); },
  wait: (add, X, y, f) => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, on = (i + f * 4) % 8; add(el(X + Math.cos(a) * 9, y - 12 + Math.sin(a) * 9, 2.4), ['#4b35a0', '#6b57b8', '#8b7ccb', '#aba0dc', '#c4bce8', '#d6d0f0', '#e2def5', '#ece9f9'][on], null, null, false); } },
};
/** s: { pose, face, f (0/1), blink, talk, parts } */
export function glenn(s) {
  const p = s.parts || ALL, pose = s.pose || 'idle', face = s.face || 'ok', f = s.f || 0, P = pen(W, H), dance = pose === 'dance';
  const bob = pose === 'sad' ? 2 : dance ? (f ? -2 : 0) : pose === 'fall' ? 0 : f ? 1 : 0, lean = pose === 'push' ? -4 : dance ? (f ? 3 : -3) : 0, X = 42 + lean, up = p.legs ? 0 : (f ? -1 : 1);
  const [l, r] = HANDS[pose][f], y = bob + up, add = (...a) => P.add(...a);
  if (p.legs) for (const [i, x] of [[0, 34], [1, 50]]) { const k = dance && (i ^ f) ? -5 : 0; add(line(6, [x, 84], [x, 94 + k]), p.robe ? '#4a3a86' : '#e8e2d0'); add(all(el(x + (i ? 2 : -2), 97 + k, 7, 4), g => g.fillRect(x - 5, 96 + k, 11, 4)), '#7a4a2c', '#59331d', g => g.fillRect(x - 10, 99 + k, 20, 3)); }
  else add(el(X, 101, 14 - up * 2, 2), '#8f86b8', null, null, false);
  const sleeve = p.robe ? ['#6b4fc4', '#4d369a'] : ['#efe8d6', '#c9bfa6'];
  const arm = (sx, h) => { add(line(9, [sx, 58 + y], [(sx + h[0]) / 2 + (h[0] < X ? -2 : 2), (58 + h[1]) / 2 + y + 1], [h[0], h[1] + y]), ...sleeve, g => g.fillRect(0, Math.max(58, h[1]) + y - 1, W, 9)); add(el(h[0], h[1] + y, 4.6), '#f3b98f'); };
  const behind = pose === 'push';
  if (!behind) { arm(X - 13, l); arm(X + 13, r); }
  if (p.robe) {
    add(poly([X - 12, 50 + y], [X + 12, 50 + y], [X + 21, 88 + up], [X - 21, 88 + up]), '#6b4fc4', '#4d369a', all(poly([X + 7, 50 + y], [X + 14, 50 + y], [X + 24, 90 + up], [X + 10, 90 + up]), g => g.fillRect(0, 86 + up, W, 4)));
    add(all(star(X - 13, 80 + up, 3.4), star(X + 12, 73 + up, 3), star(X + 2, 85 + up, 2.6)), '#ffd84a', null, null, false);
  } else {
    add(poly([X - 11, 50 + y], [X + 11, 50 + y], [X + 15, 86 + up], [X - 15, 86 + up]), '#efe8d6', '#c9bfa6', g => { g.fillRect(X + 6, 50, 12, 40); });
    add(g => { for (let i = 0; i < 4; i++) g.fillRect(X - 1, 66 + i * 5 + up, 2, 2); }, '#8a7f68', null, null, false);
  }
  // Head
  const hy = 41 + y; add(all(el(X - 14, hy + 2, 3.5, 4), el(X + 14, hy + 2, 3.5, 4)), '#e9a87c'); add(el(X, hy, 14, 13), '#f6c39b', '#e2a277', all(g => g.fillRect(X + 8, hy - 14, 10, 30)));
  if (p.beard) add(g => { const w = f && s.talk ? 1 : 0; g.beginPath(); g.moveTo(X - 14, hy + 1); g.quadraticCurveTo(X - 17, hy + 18, X - 6, hy + 27 + w); g.lineTo(X + 1, hy + 33 + w); g.lineTo(X + 7, hy + 26 + w); g.quadraticCurveTo(X + 17, hy + 18, X + 14, hy + 1); g.quadraticCurveTo(X + 8, hy + 8, X, hy + 6); g.quadraticCurveTo(X - 8, hy + 8, X - 14, hy + 1); g.fill(); }, '#f4f1ff', '#c4bde4', all(poly([X + 7, hy + 4], [X + 18, hy], [X + 16, hy + 22], [X + 2, hy + 35], [X + 5, hy + 20]), line(1.4, [X - 6, hy + 14], [X - 4, hy + 24]), line(1.4, [X + 1, hy + 17], [X + 2, hy + 27])));
  else { add(line(1.2, [X - 5, hy + 10], [X + 1, hy + 11]), '#b9754f', null, null, false); add(g => { for (const [a, b] of [[-7, 8], [-4, 11], [5, 10], [8, 7], [1, 12]]) g.fillRect(X + a, hy + b, 1, 1); }, '#a8a0b8', null, null, false); }
  const my = hy + (p.beard ? 10 : 7);
  if (s.talk && f) add(el(X, my, 3, 2.6), '#7a2338', null, null, false); else if (face === 'happy') add(line(1.6, [X - 4, my - 1], [X, my + 1], [X + 4, my - 1]), '#7a2338', null, null, false); else if (face === 'sad' || face === 'worry') add(line(1.6, [X - 3, my + 1], [X, my - .5], [X + 3, my + 1]), '#7a2338', null, null, false); else add(line(1.4, [X - 3, my], [X + 3, my]), '#7a2338', null, null, false);
  // Eyes
  const ey = hy - 2, look = face === 'side' ? 2 : face === 'down' ? 0 : 0;
  if (s.blink || face === 'shut') add(all(line(1.5, [X - 8, ey], [X - 3, ey]), line(1.5, [X + 3, ey], [X + 8, ey])), '#1e1234', null, null, false);
  else { const big = face === 'wide' || pose === 'panic' || pose === 'fall' ? 1 : 0; add(all(el(X - 5.5, ey, 3 + big * .6, 3.6 + big), el(X + 5.5, ey, 3 + big * .6, 3.6 + big)), '#ffffff', null, null, big > 0); const dy = face === 'down' || face === 'sad' ? 1 : 0, q = big ? 1 : 2; add(g => { g.fillRect(X - 6 + look, ey - 1 + dy, q, big ? 1 : 3); g.fillRect(X + 5 + look, ey - 1 + dy, q, big ? 1 : 3); }, '#1e1234', null, null, false); }
  add(el(X, hy + 3, 3.6, 3), '#ef8f73', '#d1694f', g => g.fillRect(X + 1, hy + 3, 5, 5));
  const b = { mad: [-3, 2], sad: [2, -2], worry: [2, -2], wide: [-2, -2], side: [-2, 0], happy: [-1, -1] }[face] || [0, 0]; // [outer, inner] brow offsets
  add(all(line(3, [X - 9, ey - 6 + b[0]], [X - 4, ey - 5.5 + b[1]]), line(3, [X + 9, ey - 6 + b[0]], [X + 4, ey - 5.5 + b[1]])), '#f4f1ff', null, null, false);
  if (face === 'sad') add(el(X - 8, ey + 5 + f * 2, 1.2, 1.8), '#8fd3ff', null, null, false);
  // Hat, or the lack of one
  const droop = face === 'sad' || pose === 'sad' ? 6 : 0, fly = pose === 'fall' ? -5 : 0, hatY = hy - 11 + fly;
  if (p.hat) { add(poly([X - 13, hatY], [X - 6, hatY - 18], [X + 1, hatY - 27 + droop], [X + 13, hatY - 24 + droop * 2], [X + 8, hatY - 17 + droop], [X + 13, hatY]), '#5a40b0', '#43308a', poly([X + 4, hatY], [X + 2, hatY - 20], [X + 14, hatY - 26 + droop * 2], [X + 16, hatY])); add(all(star(X - 3, hatY - 9, 3.6), star(X + 6, hatY - 15 + droop / 2, 2.4)), '#ffd84a', null, null, false); add(el(X, hatY + 1, 19, 4), '#6b4fc4', '#4d369a', g => g.fillRect(0, hatY + 2, W, 5)); }
  else if (s.wear) WEAR[s.wear](add, X, hatY, f);
  else { add(all(line(1.2, [X - 3, hy - 13], [X - 5, hy - 18]), line(1.2, [X + 1, hy - 13], [X + 2, hy - 19])), '#f4f1ff'); add(el(X - 4, hy - 9, 3, 1.4), '#ffe6cf', null, null, false); }
  // Name tag. He is, after all, at work.
  if (p.robe && !p.beard) add(g => g.fillRect(X - 10, 60 + y, 11, 6), '#ffffff', '#c23a3a', g => g.fillRect(X - 10, 60 + y, 11, 2)); else if (p.robe) add(g => g.fillRect(X - 17, 66 + y, 9, 6), '#ffffff', '#c23a3a', g => g.fillRect(X - 17, 66 + y, 9, 2));
  if (behind) { arm(X - 9, l); arm(X + 6, r); }
  if (pose === 'phone') add(all(line(5, [60, 38 + y], [60, 52 + y]), el(58, 37 + y, 3.5), el(58, 53 + y, 3.5)), '#3b3b46');
  return P.out;
}
const live = new Set(); let n = 0;
/** A canvas with Glenn on it. Change `.g` and he changes. */
export function makeGlenn(scale = 2, g = {}) {
  const c = mk(W, H); c.className = 'glenn'; c.style.width = W * scale + 'px'; c.style.height = H * scale + 'px'; c.g = { pose: 'idle', face: 'ok', parts: { ...ALL }, ...g }; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Glenn, a small wizard'); live.add(c); paint(c); return c;
}
function paint(c) {
  const g = c.g, slow = g.pose === 'idle' || g.pose === 'sad' || g.pose === 'hips' || g.pose === 'hold', f = g.talk ? (n >> 0) & 1 : slow ? (n >> 3) & 1 : (n >> 1) & 1, blink = n % 34 < 1, k = [g.pose, g.face, f, blink, !!g.talk, g.wear, JSON.stringify(g.parts)].join();
  if (k === c.k) return; c.k = k; c.getContext('2d').putImageData(glenn({ ...g, f, blink }), 0, 0);
}
setInterval(() => { n++; for (const c of live) c.isConnected ? (c.seen = 1, paint(c)) : c.seen && live.delete(c); }, 110);

/** Diane, a dragon. She has three frames of animation. */
export function diane(f = 0) {
  const P = pen(W, H), a = (...x) => P.add(...x), y = f === 1 ? 2 : 0;
  a(poly([50, 60], [80, 34], [78, 66], [60, 78]), '#2f8a5b', '#226b46', poly([60, 60], [82, 50], [76, 70], [60, 78]));
  a(poly([20, 104], [24, 62 + y], [40, 48 + y], [58, 62 + y], [64, 104]), '#4fbf7a', '#36995d', poly([48, 50], [66, 60], [70, 104], [52, 104])); a(el(40, 88, 11, 18), '#f4e39a', '#dcc46c', g => { for (let i = 0; i < 4; i++) g.fillRect(28, 78 + i * 8, 26, 1.5); });
  a(all(el(36, 34 + y, 18, 14), el(22, 41 + y, 12, 9)), '#4fbf7a', '#36995d', all(el(46, 42 + y, 10, 8), g => g.fillRect(10, 46 + y, 34, 6)));
  a(all(poly([40, 22 + y], [46, 8 + y], [50, 24 + y]), poly([28, 21 + y], [30, 9 + y], [37, 20 + y])), '#f4e39a'); a(all(el(16, 37 + y, 1.4), el(23, 36 + y, 1.4)), '#1e1234', null, null, false);
  if (f === 2) a(line(1.6, [30, 31 + y], [37, 31 + y]), '#1e1234', null, null, false); else { a(el(33, 30 + y, 4.5, 5), '#ffffff'); a(g => g.fillRect(31, 28 + y, 2, 4), '#1e1234', null, null, false); }
  a(line(1.6, [13, 45 + y], [24, 47 + y], [32, 44 + y]), '#1e1234', null, null, false); return P.out;
}
