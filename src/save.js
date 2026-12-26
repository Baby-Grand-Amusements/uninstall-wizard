// What the computer remembers between visits: things you found, endings you reached, how the day was going when you got to the bin, and how far you'd followed him.
const KEY = 'uninstall-wizard-save';
export const ENDS = { gone: 'an empty bin', saved: 'a floppy disk', kept: 'one computer', found: 'a spare room' };
/** The chapter after the delete ending. Off until it's finished; add ?missing to the address to play what there is. */
export const CHAPTER = /\bmissing\b/.test(globalThis.location?.search || '');
export function createSave(getStore) {
  let d = {}; try { d = JSON.parse(getStore().getItem(KEY)) || {}; } catch {}
  const list = (a, ok) => new Set(Array.isArray(a) ? a.filter(ok) : []), plain = o => o && typeof o === 'object' && !Array.isArray(o) ? o : null;
  const S = { clues: list(d.clues, x => typeof x === 'string'), ends: list(d.ends, x => Object.hasOwn(ENDS, x)), bin: plain(d.bin), chase: plain(d.chase), onclue: null };
  const put = () => { try { getStore().setItem(KEY, JSON.stringify({ clues: [...S.clues], ends: [...S.ends], bin: S.bin, chase: S.chase })); } catch {} }; // no storage: it only forgets
  S.clue = id => { if (S.clues.has(id)) return; S.clues.add(id); put(); S.onclue?.(id); };
  S.end = id => { S.ends.delete(id); S.ends.add(id); if (id === 'found') S.chase = null; put(); }; S.last = () => [...S.ends].pop(); S.checkpoint = o => { S.bin = o; put(); };
  /** How far you'd got looking for him. */
  S.follow = o => { S.chase = o; put(); };
  return S;
}
export const save = createSave(() => localStorage);
