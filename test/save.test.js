import test from 'node:test'; import assert from 'node:assert/strict';
import { createSave } from '../src/save.js';
const store = (v = null) => ({ v, getItem() { return this.v; }, setItem(_, x) { this.v = x; } });

test('clues, endings and the checkpoint survive a reload', () => {
  const s = store(), a = createSave(() => s); a.clue('priya'); a.end('gone'); a.checkpoint({ word: 'STAY' });
  const b = createSave(() => s); assert.deepEqual([...b.clues], ['priya']); assert.deepEqual([...b.ends], ['gone']); assert.equal(b.bin.word, 'STAY');
});
test('the last ending is the latest one, even a repeat', () => {
  const s = store(), a = createSave(() => s); assert.equal(a.last(), undefined); a.end('gone'); a.end('kept'); assert.equal(a.last(), 'kept');
  a.end('gone'); assert.equal(a.last(), 'gone'); assert.equal(createSave(() => s).last(), 'gone'); assert.equal(a.ends.size, 2);
});
test('a browser that blocks storage only forgets', () => {
  const a = createSave(() => { throw new Error('blocked'); }); a.clue('priya'); a.end('kept'); a.checkpoint({});
  assert.ok(a.clues.has('priya')); assert.ok(a.ends.has('kept'));
});
test('broken saves start clean', () => {
  for (const v of ['{', 'null', '7', '"x"', '[]', '{"clues":5,"ends":{},"bin":"no"}', '{"clues":[1,null],"ends":["nope"],"bin":[]}']) {
    const a = createSave(() => store(v)); assert.equal(a.clues.size, 0, v); assert.equal(a.ends.size, 0, v); assert.equal(a.bin, null, v);
  }
});
test('onclue fires once per new clue', () => { let n = 0; const a = createSave(() => store()); a.onclue = () => n++; a.clue('priya'); a.clue('priya'); assert.equal(n, 1); });
test('how far you followed him survives a reload, until you find him', () => {
  const s = store(), a = createSave(() => s); a.end('gone'); a.follow({ at: 'tyler', fixed: 7 }); assert.equal(createSave(() => s).chase.at, 'tyler');
  a.end('found'); assert.equal(createSave(() => s).chase, null); assert.equal(createSave(() => store('{"chase":"art"}')).chase, null);
});
