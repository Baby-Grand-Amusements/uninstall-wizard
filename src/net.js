// The school network, June 15, 2004: six computers, five cables, and the words on their signs.
// `sign` has a * where the word goes. `fix` is what Glenn says when he puts it right. `off` is what they say when you unplug them.
export const ROOMS = [
  { id: 'office', name: 'Office', sign: '* SIGN IN', word: 'PLEASE', fix: 'PLEASE. It’s the magic word. I should know.', off: 'Office: The screen’s gone black. It has never looked cleaner.' },
  { id: 'library', name: 'Library', sign: '* PLEASE', word: 'SILENCE', fix: 'SILENCE! ...Sorry. Silence.', off: 'Library: It’s very quiet in here now. Don’t fix it.' },
  { id: 'nurse', name: 'Nurse', sign: 'WASH YOUR *', word: 'HANDS', fix: 'HANDS. Five letters. One for each finger.', off: 'Nurse: My computer went cold, so I’ve put a blanket on it.' },
  { id: 'kitchen', name: 'Kitchen', sign: 'GRILLED *', word: 'CHEDDAR', typo: 'CHEDAR', fix: 'CHEDDAR. Two D’s. It’s not a small cheese.', off: 'Kitchen: Our computer’s gone off. Was it the cheese?' },
  { id: 'gym', name: 'Gym', sign: 'NO *', word: 'RUNNING', fix: 'RUNNING. Two N’s in the middle. Like GLENN, but faster.', off: 'Gym: Computer’s down. I told it to walk it off.' },
  { id: 'art', name: 'Art room', free: 1 },
];
/** Take one letter out. */
export const without = (word, i) => word.slice(0, i) + word.slice(i + 1);
/** Some letters leave a real word behind, and he can't argue with a real word. */
export const STILL = {
  LEASE: 'Lease. That’s a word. Lease sign in. It’s about apartments now, but it’s a word.',
  PEASE: 'Pease. That’s porridge. Very old word. I’m allowing it.',
  PLEAS: 'Pleas. People begging to sign in. It’s sad, but it’s spelled right.',
  HAND: 'Wash your HAND. It’s a word. It’s half a job, but it’s a word.',
  HANS: 'Wash your HANS. That’s a name. I hope he’s all right with it.',
  HADS: 'HADS. As in all the hads I’ve had. I’ll allow it, but I don’t like you.',
};
/** What he does about it: comes running, or leaves it alone. */
export const bait = w => !(w in STILL);
/** How long he stands still for it, in ms. He gets quicker, and three misses make him slower again. */
export const HOLD = [3600, 3200, 2800, 2800];
export const hold = (caught, missed) => HOLD[Math.min(caught, HOLD.length - 1)] * (1 + Math.floor(missed / 3));
/** Somewhere else to be. Never the same computer twice running, unless it's the only one. */
export function hop(live, last, rnd = Math.random) { const o = live.filter(x => x !== last), from = o.length ? o : live; return from[Math.floor(rnd() * from.length)]; }
