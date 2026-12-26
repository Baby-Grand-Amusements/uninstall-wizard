import test from 'node:test'; import assert from 'node:assert/strict';
import { COLS, FLOOR, HAT, DESKS, FLAVOURS, width, lay, at, near, loose, stick, recess, flavours, clear, full } from '../src/gum.js';
const board = (...gum) => lay({ gum }), count = b => b.rows.flat().filter(Boolean).length;
const seeded = s => () => (s = s * 16807 % 2147483647) / 2147483647;

test('every desk fits, uses real flavours and starts with nothing floating', () => {
  for (const d of DESKS) for (let s = 1; s < 20; s++) { const b = lay(d, seeded(s)); b.rows.forEach((l, r) => assert.equal(l.length, width(b, r), `${d.who} row ${r}`)); assert.ok(flavours(b).every(f => FLAVOURS.includes(f))); assert.deepEqual(loose(b), [], d.who); assert.ok(!full(b)); assert.ok(!clear(b)); }
});
test('neighbours agree with each other, whichever way the rows are shifted', () => {
  const b = lay({ rows: 6 }, seeded(3)); for (let k = 0; k < 2; k++) { for (let r = 0; r < 6; r++) for (let c = 0; c < width(b, r); c++) for (const [y, x] of near(b, r, c)) assert.ok(near(b, y, x).some(([p, q]) => p === r && q === c)); recess(b, seeded(4)); }
});
test('two of a kind stay, three come off, and what they held up falls', () => {
  const b = board('mm..........', 'c..........'); assert.deepEqual(stick(b, 0, 5, 'm'), { popped: [], fell: [] }); assert.equal(count(b), 4);
  const { popped, fell } = stick(b, 0, 2, 'm'); assert.equal(popped.length, 3); assert.deepEqual(fell, [{ r: 1, c: 0, f: 'c' }]); assert.equal(count(b), 1);
});
test('the hat takes everything within two wads, and itself', () => { const b = board('mcgby.......'); const { popped } = stick(b, 1, 0, HAT); assert.equal(popped.length, 4); assert.equal(count(b), 2); assert.equal(at(b, 0, 3), 'b'); });
test('a new row moves everything down without shifting it sideways', () => {
  const b = board('mc..........', '.g.........'); recess(b, seeded(2)); assert.equal(at(b, 1, 0), 'm'); assert.equal(at(b, 2, 1), 'g'); assert.equal(b.rows[0].length, COLS - 1); b.rows.forEach((l, r) => assert.equal(l.length, width(b, r))); assert.deepEqual(loose(b), []);
});
test('you lose when it reaches the floor', () => { const b = lay({ rows: FLOOR }, seeded(5)); assert.ok(!full(b)); recess(b, seeded(6)); assert.ok(full(b)); });
test('Mrs. Alvarez only needs two flicks', () => { const b = lay(DESKS[2]); assert.deepEqual(flavours(b), ['g']); stick(b, 0, 6, 'g'); stick(b, 0, 4, 'g'); assert.ok(clear(b)); });
