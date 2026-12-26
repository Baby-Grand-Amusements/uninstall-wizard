import test from 'node:test'; import assert from 'node:assert/strict';
import { CLUES, ROUNDS, judge, compose, saw } from '../src/letter.js'; import { save } from '../src/save.js';
const ids = Object.keys(CLUES), rounds = ROUNDS.map((_, i) => i);

test('three rounds, each with more than one good answer and some bad ones', () => {
  assert.equal(ROUNDS.length, 3);
  for (const r of rounds) { const good = ids.filter(id => judge(r, id)); assert.ok(good.length >= 2, `round ${r}`); assert.ok(good.length < ids.length); }
});
test('the Homework folder alone is always enough, whatever you use first', () => {
  const kids = ids.filter(id => CLUES[id].from.endsWith('.SAV'));
  const play = (r, left) => { if (r === ROUNDS.length) return; const good = left.filter(id => judge(r, id)); assert.ok(good.length, `stuck in round ${r} with ${left}`); for (const id of good) play(r + 1, left.filter(x => x !== id)); };
  play(0, kids);
});
test('each letter has its round’s misspelled word exactly once', () => {
  for (const r of rounds) for (const id of ids) assert.equal(compose(r, id).split(/[^a-z]+/i).filter(w => w === ROUNDS[r].wrong).length, 1, `${r} ${id}`);
  assert.equal(ROUNDS.at(-1).wrong, 'seperate'); assert.equal(ROUNDS.at(-1).right, 'separate');
});
test('every bad answer has a “No.”', () => { for (const id of ids) if (rounds.some(r => !judge(r, id))) assert.match(CLUES[id].no, /^No\./, id); });
test('saw() records known things and ignores the rest', () => { saw('PRIYA.SAV'); saw('KATIE.SAV'); assert.deepEqual([...save.clues], ['priya']); });
