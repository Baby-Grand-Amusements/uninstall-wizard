import test from 'node:test'; import assert from 'node:assert/strict';
import { look, words } from '../src/book.js';
const ENDS = ['here', 'gone', 'saved', 'kept'];
test('every "see also" leads somewhere, however the day ended', () => { for (const e of ENDS) for (const w of words) { const r = look(w, e); assert.equal(r.word, w); assert.ok(r.says && r.see.length, w); for (const s of r.see) assert.equal(look(s, e).word, s, `${w} -> ${s}`); } });
test('it finds words in any case, plural or badly spelled', () => { assert.equal(look(' WIZARDS! ').word, 'wizard'); assert.equal(look('Seperate').word, 'separate'); assert.match(look('seperate').note, /knew who you meant/); assert.equal(look('floppy').word, 'floppy disk'); assert.equal(look('hi glenn').word, 'glenn'); });
test('Glenn’s page knows where he is', () => { assert.equal(new Set(ENDS.map(e => look('glenn', e).says + look('glenn', e).note)).size, 4); assert.equal(look('glenn', 'gone').note, ''); });
test('odd input never breaks it', () => { for (const q of ['', '   ', '!!!', '123', 'constructor', '__proto__', 'toString', '<b>x</b>', 'zebra', 'penguin', 'é']) { const r = look(q, 'gone'); assert.ok(r.word && r.says && r.see.length, q); } assert.match(look('penguin').says, /disc 6/); assert.equal(look('zebra', 'gone').note, ''); });
