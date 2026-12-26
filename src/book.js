// Encyclo '97. Somebody has been correcting it. Nothing here draws anything.
/** word: [what the book says, what Glenn wrote next to it, where to go next]. */
export const BOOK = {
  wizard: ['See GLENN.', 'No notes. Perfect entry.', 'glenn', 'hat'],
  castle: ['A large stone house with thick walls, built to keep people out.', 'Or IN. Mine has a gift shop.', 'dragon', 'wizard'],
  dragon: ['A large animal that does not exist.', 'Don’t read this one to Diane.', 'diane', 'dinosaur'],
  diane: ['No entry found.', 'A dragon. Green. Very good listener. I’ve asked them to add her.', 'dragon'],
  hat: ['A covering for the head.', 'And the heart.', 'wizard', 'gum'],
  spelling: ['Putting letters in the right order.', 'There’s more to it than that. There’s also joy.', 'separate', 'necessary', 'definitely', 'because'],
  separate: ['To keep apart.', 'There’s A RAT in it. Everybody forgets the rat.', 'necessary', 'mouse'],
  necessary: ['Something you can’t do without.', 'One collar, two sleeves. One C, two S’s. Please get dressed.', 'definitely', 'wizard'],
  definitely: ['Without any doubt.', 'It has “finite” in it. It does not have an A in it. Don’t write to me.', 'separate', 'awesome'],
  because: ['For the reason that.', 'Priya’s word. She knows what I mean.', 'priya', 'spelling'],
  awesome: ['Causing wonder.', 'It has an E in it, Tyler.', 'internet', 'definitely'],
  priya: ['No entry found.', 'Forty tries. Then forty-one. There should be a statue.', 'because', 'printer'],
  carol: ['A cheerful song sung in December.', 'A lady who stays until nine at night to get something working. Waves.', 'computer', 'goodbye'],
  butt: ['The thick end of something.', 'Marcus has looked this up 212 times. He always looks pleased.', 'printer', 'recess'],
  printer: ['A machine that puts words on paper.', 'HA.', 'crayon', 'butt'],
  crayon: ['A stick of coloured wax for drawing.', 'And, it turns out, for printing.', 'printer', 'gum'],
  computer: ['A machine that remembers things.', 'You’d be surprised.', 'floppy disk', 'mouse', 'internet'],
  mouse: ['A small animal with a long tail. It eats cheese.', 'And its ball gets eaten by children. It’s a hard life.', 'computer', 'dinosaur'],
  'floppy disk': ['A square disk that holds 1,440 KB. It isn’t floppy.', 'I’m 2,480 KB. Just saying. No reason.', 'computer', 'goodbye'],
  internet: ['A network of computers. It has about 1 million pages.', 'I’ve read both.', 'computer', 'awesome'],
  recess: ['A short break from work.', 'The only time it’s quiet in here. I don’t care for it.', 'gum', 'dinosaur'],
  gum: ['A sweet that is chewed and then thrown away.', 'It is not thrown away. Look under your desk.', 'recess', 'hat'],
  dinosaur: ['A large animal that no longer exists.', 'Nobody told them it was the last day either.', 'dragon', 'uninstall'],
  gnome: ['A small bearded person who lives in a garden.', 'We don’t speak.', 'wizard', 'hat'],
  truck: ['A large vehicle for moving things from one place to another.', 'It doesn’t say which other place.', 'goodbye', 'computer'],
  uninstall: ['To remove a program from a computer.', 'I’d like this entry removed.', 'truck', 'goodbye'],
  goodbye: ['Something said when leaving. Short for “God be with you.”', 'People don’t usually say it to a computer. It’s allowed, though.', 'carol', 'truck'],
  encyclopedia: ['A book about everything.', 'It was missing a few things. I’ve fixed it.', 'glenn', 'dinosaur'],
};
/** His own page depends on where he is now. */
const GLENN = {
  here: ['No entry found.', 'A wizard. TALL. Good with children, dragons and vowels. I’m told this will be in the next edition.', 'wizard', 'hat'],
  gone: ['No entry found.', '', 'wizard', 'goodbye'],
  saved: ['Moved. See FLOPPY DISK.', '', 'floppy disk', 'goodbye'],
  kept: ['A wizard. Room 12, Computer 9.', 'They added me. Twenty-two years, but they added me.', 'wizard', 'because'],
};
const ALSO = { floppy: 'floppy disk', disk: 'floppy disk', disc: 'floppy disk', seperate: 'separate', neccessary: 'necessary', necesary: 'necessary', definately: 'definitely', awsome: 'awesome', spell: 'spelling', spellcastle: 'castle', bum: 'butt', marcus: 'butt', web: 'internet', bye: 'goodbye', delete: 'uninstall', remove: 'uninstall', encyclo: 'encyclopedia', wizzard: 'wizard', glen: 'glenn', higlenn: 'glenn', rat: 'separate' };
export const words = [...Object.keys(BOOK), 'glenn'];
const flat = s => s.toLowerCase().replace(/[^a-z]/g, '');
/** Finds a word, however badly it's spelled within reason. where: here, gone, saved or kept. */
export function look(q, where = 'here') {
  const k = flat(q), key = [k, k.replace(/s$/, '')].map(x => Object.hasOwn(ALSO, x) ? ALSO[x] : words.find(w => flat(w) === x)).find(Boolean), oops = /^(seperate|neccessary|necesary|definately|awsome|wizzard)$/.test(k);
  if (key) { const [says, note, ...see] = key === 'glenn' ? GLENN[where] : BOOK[key]; return { word: key, says, note: oops && where !== 'gone' ? 'I knew who you meant. ' + note : note, see }; }
  const word = q.trim().toLowerCase(); if (!k) return { word: 'nothing', says: 'You looked up nothing. Here it is.', note: '', see: ['encyclopedia'] };
  return /^[m-s]/.test(k) ? { word, says: 'Please insert disc 6 of 9.', note: 'Disc 6 is a coaster now. It has a ring on it.', see: ['encyclopedia'] } : { word, says: 'No entry found.', note: where === 'here' || where === 'kept' ? 'I don’t know this one. I’ve written it down to ask somebody.' : '', see: ['encyclopedia'] };
}
