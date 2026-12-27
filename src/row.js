// The row of blobs in Dollop 9. Blobs swell when you point at them, and whoever is standing next to one gets shoved.
// There are n blobs and one Glenn, so n + 1 places. g is Glenn's place, s is the place you're pointing at.
export const shove = (g, s, n) => s === g - 1 && g < n ? g + 1 : s === g + 1 && g > 0 ? g - 1 : g;
/** Every place a pointer passes on its way from one to another, so a quick sweep shoves as well as a slow one. */
export function path(from, to) { if (from == null || from === to) return [to]; const d = Math.sign(to - from), o = []; for (let s = from + d; s !== to + d; s += d) o.push(s); return o; }
export const cornered = (g, n) => g === 0 || g === n;
/** Over the top of whatever is pushing him, to the other side, and never straight into a corner. */
export const leap = (g, s, n) => Math.max(1, Math.min(n - 1, s < g ? s - 2 : s + 2));
/** One step back towards the middle, or two if he's been stuck at the end. */
export const home = (g, n) => g === 0 ? 2 : g === n ? n - 2 : g + Math.sign(Math.round(n / 2) - g);
/** How long before he wanders back, in ms. Every time he gets away he's slower about it, and the third time he's cornered he stays put. */
export const patience = (n, round, slips, corners) => !cornered(...n) ? [1500, 1150, 1500][round] * (1 + slips * .35) : corners > 2 ? Infinity : 3400 + (corners - 1) * 2600;
/** Which place is under x, when nothing is swollen. */
export function under(rest, left, x) { let a = left; for (let i = 0; i < rest.length; i++) { a += rest[i]; if (x < a) return i; } return rest.length - 1; }
/** Middles and widths. Swelling is anchored to the pointer, so a blob never grows out from under it. */
export function layout(rest, left, x, g, grow, reach) {
  const mids = []; let a = left; for (const w of rest) { mids.push(a + w / 2); a += w; } if (x == null) return rest.map((w, i) => ({ x: mids[i], w }));
  const w = rest.map((r, i) => i === g ? r : r * (1 + grow * Math.max(0, 1 - Math.abs(x - mids[i]) / reach))), s = under(rest, left, x), l0 = mids[s] - rest[s] / 2, f = Math.max(0, Math.min(1, (x - l0) / rest[s])); let l = l0 + f * rest[s] - f * w[s]; for (let i = s; i > 0; i--) l -= w[i - 1];
  return w.map(v => { const o = { x: l + v / 2, w: v }; l += v; return o; });
}
