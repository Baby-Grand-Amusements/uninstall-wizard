// The rules for the gum under the desks. Nothing here draws anything.
export const COLS = 12, FLOOR = 12, MISSES = 6, HAT = 'h', FLAVOURS = 'mcgby';
/** Five desks. Each row of gum is a row of letters, one per flavour. A desk with `rows` is a different mess every time. */
export const DESKS = [
  { who: 'Priya', says: 'Neat rows. She’s that kind of kid.', gum: ['mmmmccccgggg', 'mmmmcccgggg', '.mm.cc..gg..'] },
  { who: 'Dwayne', says: 'He sat right here, every morning, before math.', gum: ['bbyybbyybbyy', 'bbyybbyybby', 'mmccmmccmmcc', '.mc.mc.mc.m'] },
  { who: 'Mrs. Alvarez', says: 'One piece. She’d like you not to mention it.', gum: ['.....g......'] },
  { who: 'Marcus', says: 'He wrote something. You can guess what.', gum: ['cc.b.bgggyyy', 'c.cb.b.g..y', 'cc.b.b.g..y.', 'c.cb.b.g..y', 'cc.bbb.g..y.'] },
  { who: 'Tyler', says: 'Seven years of recess.', rows: 7 },
];
const pick = (s, rnd) => s[rnd() * s.length | 0];
/** Rows shift sideways by half a wad, turn about. `odd` says which kind the top row is. */
export const inset = (b, r) => (r + b.odd) % 2, width = (b, r) => COLS - inset(b, r);
/** Mostly runs of the same flavour, so there is always something to aim at. */
const row = (n, rnd) => { let f = pick(FLAVOURS, rnd); return Array.from({ length: n }, () => (f = rnd() < .55 ? f : pick(FLAVOURS, rnd))); };
export function lay(desk, rnd = Math.random) {
  const b = { odd: 0, rows: [] }; for (let r = 0; r < (desk.rows || desk.gum.length); r++) b.rows.push(desk.rows ? row(width(b, r), rnd) : [...desk.gum[r]].map(x => x === '.' ? null : x)); return b;
}
export const at = (b, r, c) => b.rows[r]?.[c] ?? null;
export function near(b, r, c) { const k = inset(b, r) ? 0 : -1; return [[r, c - 1], [r, c + 1], [r - 1, c + k], [r - 1, c + k + 1], [r + 1, c + k], [r + 1, c + k + 1]].filter(([y, x]) => y >= 0 && x >= 0 && x < width(b, y)); }
const flood = (b, from, ok) => { const seen = new Map(from.map(p => [p.join(), p])); for (const p of seen.values()) for (const q of near(b, ...p)) if (!seen.has(q.join()) && ok(at(b, ...q))) seen.set(q.join(), q); return [...seen.values()]; };
const take = (b, list) => list.map(([r, c]) => { const f = b.rows[r][c]; b.rows[r][c] = null; return { r, c, f }; });
/** Everything no longer holding on to the desk. */
export function loose(b) { const held = new Set(flood(b, (b.rows[0] || []).map((f, c) => f && [0, c]).filter(Boolean), f => f).map(p => p.join())), o = []; b.rows.forEach((l, r) => l.forEach((f, c) => { if (f && !held.has([r, c].join())) o.push([r, c]); })); return o; }
/** Put a wad somewhere, and take off whatever that knocks loose. The hat takes everything within two wads of it. */
export function stick(b, r, c, f) {
  while (b.rows.length <= r) b.rows.push(Array(width(b, b.rows.length)).fill(null)); b.rows[r][c] = f;
  const by = l => [...new Map([...l, ...l.flatMap(p => near(b, ...p).filter(q => at(b, ...q)))].map(p => [p.join(), p])).values()], hit = f === HAT ? by(by([[r, c]])) : flood(b, [[r, c]], x => x === f), popped = f === HAT || hit.length > 2 ? take(b, hit) : [], fell = popped.length ? take(b, loose(b)) : [];
  return { popped, fell };
}
/** Recess is over. A new row goes on at the top and the rest moves down. */
export function recess(b, rnd = Math.random) { b.odd ^= 1; b.rows.unshift(row(width(b, 0), rnd)); }
export const flavours = b => [...new Set(b.rows.flat().filter(Boolean))], clear = b => !flavours(b).length, full = b => b.rows.slice(FLOOR).some(l => l.some(Boolean));
