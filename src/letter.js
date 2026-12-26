// The argument for keeping one computer. You can only say what you've seen.
import { save } from './save.js';

/** Mr. Pell's objections. Each letter you send back has one word spelled wrong. */
export const ROUNDS = [
  { says: 'No.\n\nIt is 2004. Nobody has touched that thing this century.', tail: 'So people definately still use it.', wrong: 'definately', right: 'definitely' },
  { says: 'No.\n\nTouching it is not learning. What has it ever taught anybody?', tail: 'I think that makes it neccessary.', wrong: 'neccessary', right: 'necessary' },
  { says: 'No.\n\nIt is a program. We have lots of programs. Nobody misses a program.', tail: 'Please put it on a seperate list from the others.', wrong: 'seperate', right: 'separate' },
];

/** from: where you saw it. good: the rounds it answers. no: what Mr. Pell says to it the rest of the time. glenn: what Glenn thinks of you sending it. */
export const CLUES = {
  dwayne: { from: 'DWAYNE.SAV', name: 'Dwayne said hi every morning', text: 'In 2002, a boy called Dwayne typed “hi glenn” on it every single morning before math.', good: [0, 2], no: 'No. That is typing.' },
  alvarez: { from: 'MRS_ALVAREZ.SAV', name: 'Mrs. Alvarez stayed until six', text: 'Last June your own substitute teacher stayed until six o’clock playing it.', good: [0], no: 'No. She has been spoken to.', glenn: 'I said I wouldn’t tell anyone! ...You didn’t say I said.' },
  jessica: { from: 'JESSICA.SAV', name: 'Jessica asked if he was real', text: 'In 2001, a girl called Jessica stopped playing to ask the wizard if he was real. She waited for an answer.', good: [0, 2], no: 'No. He is not.' },
  tommy: { from: 'TOMMY_B.SAV', name: 'Tommy B. played for nine hours', text: 'In October 2000 a boy played it for nine hours. He only clicked on the dragon.', good: [], no: 'No. The century started in 2001. Look it up.' },
  priya: { from: 'PRIYA.SAV', name: 'Priya got it on try 41', text: 'A girl called Priya got “because” wrong forty times. She stayed in at recess and got it on forty-one.', good: [1], no: 'No. That was 1999.' },
  marcus: { from: 'MARCUS.SAV', name: 'Marcus never spelled it wrong', text: 'One boy wrote the same word sixty-one times and spelled it right every time. I would rather not say which word.', good: [1], no: 'No. I know which word.' },
  guest: { from: 'GUEST.SAV', name: 'Nobody’s logged in since March', text: 'To be fair, nobody has logged in since March.', good: [], no: 'No. You are bad at this.', glenn: 'Whose side are you ON?' },
  waved: { from: 'Got it working!', name: 'Carol waved at the wizard', text: 'Carol stayed until nine at night to put him on there. He waved at her. She waved back.', good: [2], no: 'No. We do not pay people for waving.', glenn: 'I thought I was the only one who remembered that.' },
  mom: { from: 'mom', name: 'What Carol’s mother said', text: 'Carol told her mother that the kids were going to love him. Her mother still talks about it.', good: [2], no: 'No. Please do not involve anybody’s mother.' },
  kidspic: { from: 'THE_KIDS.BMP', name: 'Glenn’s painting of the kids', text: 'The wizard painted all 214 kids. He ran out of page, so the last part says “+ 174.”', good: [2], no: 'No. That is Paint. We are keeping Paint.', glenn: 'You’re sending him my ART?' },
  us: { from: 'US.BMP', name: 'Glenn’s painting of you', text: 'The wizard painted a picture of the two of us holding hands. He saved it today.', good: [], no: 'No. Who IS this?', glenn: 'That one was private.' },
  carolpic: { from: 'CAROL.BMP', name: 'Glenn’s painting of Carol', text: 'The wizard painted Carol with horns. It says “not to scale.”', good: [], no: 'No. (Please attach the picture.)', glenn: 'He’s going to show her that.' },
  tyler: { from: 'guestbook', name: 'Glenn helped Tyler spell “awesome”', text: 'He read a boy’s home page and told him that “awesome” has an E in it.', good: [], no: 'No. The page still says “awsome.” I checked.', glenn: 'I gave him a nine out of ten. That was generous.' },
  gnome: { from: 'FWD: FWD: LUCKY GNOME!!!', name: 'The lucky gnome', text: 'Send this gnome to 10 coworkers or your printer will jam FOREVER.', good: [], no: 'No. (I have sent it to ten people, to be safe.)' },
  printer: { from: 'print', name: 'The printer', text: 'It has 412 copies of BUTT.DOC waiting to print, and somebody ought to be here for that.', good: [], no: 'No. The printer is going on the truck.' },
  guard: { from: 'guard', name: 'The virus scan', text: 'VirusGuard scanned the wizard. His threat level is “aw.”', good: [], no: 'No. “Aw” is not a level.', glenn: 'I’m at LEAST an “uh-oh.”' },
};
const FROM = new Map(Object.entries(CLUES).map(([id, c]) => [c.from, id]));

/** The player has just looked at something. Most things aren't clues, and that's fine. */
export const saw = key => { const id = FROM.get(key); if (id) save.clue(id); };
export const judge = (round, id) => CLUES[id].good.includes(round);
export const compose = (round, id) => `Dear Mr. Pell,\n\n${CLUES[id].text} ${ROUNDS[round].tail}\n\nYours sincerely,\nRoom 12`;
