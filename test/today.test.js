import test from 'node:test'; import assert from 'node:assert/strict';
import { PICS, ROUNDS, judge, CARD, correct } from '../src/today.js';

test('there are nine different squares, and it knows what all of them are', () => { for (const r of ROUNDS) { assert.equal(new Set(r).size, 9); for (const p of r) assert.ok(PICS[p] || p === 'glenn' || p === 'brad', p); } });
test('the wizard isn’t a wizard', () => { const a = judge(0, ['glenn']); assert.ok(a.next && !a.right); const b = judge(1, ['glenn']); assert.ok(!b.next); assert.match(b.text, /hat/); });
test('Brad in a hat is', () => { assert.ok(judge(1, ['brad']).right); assert.ok(!judge(1, ['brad', 'glenn']).next); assert.match(judge(1, ['cone', 'brad']).text, /Too many/); });
test('nothing else gets you through, and it always says why', () => { for (const [i, r] of ROUNDS.entries()) for (const p of [[], ...r.filter(x => PICS[x]).map(x => [x])]) { const j = judge(i, p); assert.ok(!j.next && j.text, String(p)); } });
test('autocorrect puts the first one back, then never leaves a word alone or spells one wrong', () => { for (const [i, [w, to]] of CARD.entries()) { assert.equal(correct(i, 0, true), w); assert.notEqual(correct(i, 0), w); assert.notEqual(correct(i, 0), correct(i, 1)); assert.equal(to.length, 2); } });
