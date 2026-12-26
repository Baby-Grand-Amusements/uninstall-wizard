import test from 'node:test';
import assert from 'node:assert/strict';
import { shove, path, cornered, leap, home, patience, under, layout } from '../src/row.js';

test('a blob shoves him away from it, and only from right beside him', () => { assert.equal(shove(4, 3, 9), 5); assert.equal(shove(4, 5, 9), 3); assert.equal(shove(4, 2, 9), 4); assert.equal(shove(4, 4, 9), 4); });
test('he can’t be shoved off either end', () => { assert.equal(shove(9, 8, 9), 9); assert.equal(shove(0, 1, 9), 0); assert.ok(cornered(0, 9) && cornered(9, 9) && !cornered(4, 9)); });
test('one sweep takes him all the way, however fast it is', () => { let g = 4; for (const s of path(0, 9)) g = shove(g, s, 9); assert.equal(g, 9); g = 4; let last = 0; for (const x of [3, 5, 6, 8]) { for (const s of path(last, x)) g = shove(g, s, 9); last = x; } assert.equal(g, 9); assert.deepEqual(path(6, 3), [5, 4, 3]); assert.deepEqual(path(null, 3), [3]); });
test('when he jumps, he lands on the other side of you and not in a corner', () => { for (const n of [6, 9]) for (let g = 1; g < n; g++) for (const s of [g - 1, g + 1]) { const to = leap(g, s, n); assert.ok(!cornered(to, n)); } assert.ok(leap(6, 5, 9) < 5); assert.ok(leap(3, 4, 9) > 4); });
test('left alone, he goes back to the middle and stays', () => { let g = 0; for (let i = 0; i < 12; i++) g = home(g, 9); assert.equal(g, 5); g = 6; for (let i = 0; i < 12; i++) g = home(g, 6); assert.equal(g, 3); });
test('blobs swell, he doesn’t, and what you point at stays under the pointer', () => {
  const rest = [50, 50, 50, 80, 50, 50, 50], left = 100;
  for (let x = 105; x < 475; x += 7) { const s = under(rest, left, x), o = layout(rest, left, x, 3, .8, 110); assert.equal(o[3].w, 80); assert.ok(Math.abs(x - o[s].x) <= o[s].w / 2 + .01, `at ${x}`); for (let i = 1; i < o.length; i++) assert.ok(Math.abs(o[i].x - o[i - 1].x - (o[i].w + o[i - 1].w) / 2) < .01); }
  assert.ok(layout(rest, left, 125, 3, .8, 110)[0].w > 85); assert.equal(layout(rest, left, null, 3, .8, 110)[0].w, 50);
});
test('the slower you are, the longer he waits, and in the end he stays in the corner', () => {
  assert.ok(patience([4, 9], 0, 5, 0) > patience([4, 9], 0, 0, 0) * 2); assert.ok(patience([9, 9], 0, 0, 2) >= 6000); assert.ok(patience([9, 9], 0, 0, 2) > patience([9, 9], 0, 0, 1)); assert.equal(patience([0, 9], 2, 0, 3), Infinity);
});
