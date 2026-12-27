import test from 'node:test';
import assert from 'node:assert/strict';
import { ROOMS, STILL, without, bait, hold, hop } from '../src/net.js';
const signs = ROOMS.filter(r => r.word), cuts = r => [...r.word].map((_, i) => without(r.word, i));

test('five computers have a sign and a cable; the art room has neither', () => { assert.equal(signs.length, 5); assert.deepEqual(ROOMS.filter(r => r.free).map(r => r.id), ['art']); for (const r of signs) assert.ok(r.sign.includes('*') && r.fix && r.off); });
test('every sign can be made into a trap, mostly on the first try', () => { for (const r of signs) { const good = cuts(r).filter(bait).length; assert.ok(good >= 2, r.id); } });
test('he only lets real leftovers go, and every one of them can happen', () => { const all = signs.flatMap(cuts); for (const w of Object.keys(STILL)) assert.ok(all.includes(w), w); });
test('the lunch menu is a mistake you could make yourself', () => { const k = ROOMS.find(r => r.typo); assert.ok(cuts(k).includes(k.typo)); assert.ok(bait(k.typo)); });
test('he gets quicker as you catch him, and slower when you keep missing', () => { assert.ok(hold(0, 0) > hold(1, 0)); assert.ok(hold(1, 3) >= 2 * hold(1, 0)); assert.ok(hold(9, 0) > 2000); });
test('he never stays put unless there is nowhere else', () => { for (let i = 0; i < 50; i++) assert.notEqual(hop(['a', 'b', 'c'], 'b'), 'b'); assert.equal(hop(['a'], 'a'), 'a'); });
