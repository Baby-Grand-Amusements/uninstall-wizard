import test from 'node:test';
import assert from 'node:assert/strict';
import { BARS, POSTS, OFFERS, press, shake } from '../src/bars.js';

test('there are forty, all with different names', () => { assert.equal(BARS.length, 40); assert.equal(new Set(BARS.map(b => b.name)).size, 40); });
test('a plain one just goes', () => { const r = press(BARS, 0); assert.equal(r.list.length, 39); assert.deepEqual(r.gone.map(b => b.id), [0]); });
test('some ask first, once', () => { const b = BARS.find(x => x.kind === 'sure'), r = press(BARS, b.id); assert.equal(r.ask, 'sure'); assert.equal(r.list.length, 40); assert.equal(press(r.list, b.id).list.length, 39); });
test('a remover takes three others with it, and fewer near the bottom', () => { const b = BARS.find(x => x.kind === 'eats'); assert.equal(press(BARS, b.id).gone.length, 4); assert.equal(press([b, BARS[0]], b.id).list.length, 0); });
test('a manager leaves one friend, and the friend leaves nobody', () => { const b = BARS.find(x => x.kind === 'twin'), r = press(BARS, b.id, { id: 99 }); assert.equal(r.list.length, 40); assert.equal(r.came[0].id, 99); assert.equal(press(r.list, 99).list.length, 39); });
test('you can always dig him out, even if he says yes to everything', () => {
  let list = [...BARS, ...OFFERS.flatMap((o, i) => o.gets.map((name, j) => ({ id: 200 + i * 2 + j, name, kind: '' })))], n = 0, next = 500; while (list.length) { list = press(list, list[0].id, { id: next++ }).list; assert.ok(++n < 80); } assert.ok(n < 60);
});
test('shaking takes the top ones and never more than there are', () => { assert.deepEqual(shake(BARS).gone.map(b => b.id), [0, 1, 2, 3, 4, 5, 6]); assert.equal(shake(BARS.slice(0, 2)).list.length, 0); });
test('every comment has something wrong with it, where you can click it', () => { for (const p of POSTS) assert.ok(p.text.includes(p.bad) && p.says); });
