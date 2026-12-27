// Forty toolbars, and what happens when you try to get rid of them. Top of the list is the top of the screen.
// kind: sure = asks first, slip = its button moves once, twin = leaves a friend behind, eats = takes three with it.
export const BARS = [
  ['Coupon Goose'], ['Weather, But Only Here'], ['Smiley Avalanche'], ['Free Cursors (1,000)'], ['Ringtone Barn'], ['Are You Sure? Toolbar', 'sure'], ['Horoscopes for Dogs'], ['Celebrity Elbows'],
  ['Mouse Trails Gold'], ['Brad’s Bar, by Brad', 'slip'], ['Lucky Numbers (6)'], ['Local Soup'], ['Toolbar Remover', 'eats'], ['Toolbar Manager', 'twin'], ['Farm Reminders'], ['Recipe Thief'],
  ['Clock'], ['Another Clock'], ['Fonts You’ll Regret'], ['News From 2009'], ['Internet Volume'], ['PC Cleaner Cleaner', 'eats'], ['Translate to Loud'], ['Wizard Insurance', 'sure'],
  ['Zoom Zoom'], ['You’ve Won (Again)', 'slip'], ['Winter Toolbar'], ['Summer Toolbar'], ['Email Glitter'], ['Buttons'], ['More Buttons', 'twin'], ['Speed Up My Slow'],
  ['Screensaver of the Hour'], ['Tabs, Sideways'], ['Pop-Up Welcomer', 'slip'], ['Speling Helper'], ['Toolbar'], ['Toolbar 2'], ['Dragon Finder', 'sure'], ['The Last Toolbar'],
].map(([name, kind = ''], i) => ({ id: i, name, kind }));
/** What your button does. Comes back with who left, who turned up, and `ask` if it wants you to press something again. */
export function press(list, id, extra = {}) {
  const i = list.findIndex(b => b.id === id), b = list[i]; if (!b) return { list, gone: [], came: [] };
  if (b.kind === 'sure' || b.kind === 'slip') return { list: list.map(x => x === b ? { ...x, kind: '', asked: b.kind } : x), gone: [], came: [], ask: b.kind };
  const gone = b.kind === 'eats' ? list.slice(i, i + 4) : [b], came = b.kind === 'twin' ? [{ id: extra.id ?? id + 1000, name: b.name === 'Toolbar Manager' ? 'Toolbar Manager Manager' : 'Even More Buttons', kind: '' }] : [], rest = list.filter(x => !gone.includes(x)); rest.splice(i, 0, ...came); return { list: rest, gone, came };
}
/** He loses his temper, and the top few come off. */
export const shake = (list, n = 7) => ({ gone: list.slice(0, n), list: list.slice(n) });
/** Things people offer him. He says yes to all of it. */
export const OFFERS = [
  { ask: 'Would you like a toolbar for finding toolbars?', gets: ['Toolbar Finder', 'Toolbar Finder Finder'] }, { ask: 'Your computer is lonely. Send it a friend?', gets: ['A Friend', 'His Friend'] },
  { ask: 'Brad (Regional Vice President) wants to be your toolbar.', gets: ['Brad, Regional Vice Toolbar', 'Brad’s Assistant'] }, { ask: 'Do you like yes?', gets: ['Yes Toolbar', 'Yes Yes Toolbar'] },
];
/** Where to click. `bad` is the part he can't stand. */
export const POSTS = [
  { who: 'TylerRulez88', text: 'your an idiot', bad: 'your', says: 'YOU’RE. YOU’RE an idiot. No, not you. Well.' },
  { who: 'kev_the_rev', text: 'should of seen that coming', bad: 'should of', says: 'Should HAVE! Should OF? Should of WHAT?' },
  { who: 'TylerRulez88', text: 'i could care less', bad: 'could', says: 'COULDN’T! You’ve just told everybody you CARE!' },
  { who: 'moonpie', text: 'there going to loose', bad: 'there going to loose', says: 'THEY’RE! LOSE! That’s TWO! In FOUR WORDS!' },
];
