// What a computer thinks a wizard is, and what it does with your spelling, in 2026.
/** Things in the squares, and what it says if you pick one. */
export const PICS = {
  lamp: 'That is a lamp. It’s on, but it isn’t a wizard.', broom: 'That is a broom. You’re thinking of somebody else.', cone: 'That is a traffic cone. It has the hat, but no face.', gnome: 'That is a gnome. He’s with the garden.',
  candle: 'That is a candle.', sock: 'That is a sock. There is nobody in it.', moon: 'That is the moon.', cream: 'That is an ice cream. It’s upside down.', tree: 'That is a tree. It has the hat, but no face.',
};
export const ROUNDS = [['lamp', 'broom', 'glenn', 'cone', 'gnome', 'candle', 'sock', 'moon', 'cream'], ['cone', 'candle', 'glenn', 'moon', 'brad', 'tree', 'sock', 'cream', 'broom']];
/** Have you found the wizard? `next` moves things along, which isn't the same as being right. */
export function judge(round, picks) {
  if (!picks.length) return { text: 'Please select something. Anything.' }; const other = picks.find(p => PICS[p]);
  if (other) return { text: (picks.includes(round ? 'brad' : 'glenn') ? 'Too many. ' : '') + PICS[other], other };
  if (round && picks.length === 1 && picks[0] === 'brad') return { next: true, right: true, text: 'Correct. That is a wizard.' };
  return round ? { text: 'That is not a wizard. Wizards have a hat.', glenn: true } : { next: true, glenn: true, text: 'Incorrect. There is no wizard in that square.' };
}
/** The card. Each word, and what it turns into. */
export const CARD = [['Happy', ['Hippo', 'Hoppy']], ['birthday', ['birdbath', 'Thursday']], ['Linda', ['Lentil', 'Lasagna']]];
/** Autocorrect. The first time it only puts the word back. After that it knows what you meant. */
export const correct = (i, used, first) => first ? CARD[i][0] : CARD[i][1][used % CARD[i][1].length];
