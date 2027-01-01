<p align="center">
  <img src="docs/images/cover.jpg" alt="Uninstall Wizard. An old computer desktop with a setup window open. Glenn, a small wizard with a white beard, stands in it beside the words: You have one job. He would rather you didn't" width="800">
</p>

<h1 align="center">Uninstall Wizard</h1>

<p align="center">It's June 2004. Remove Spell Castle from Computer 9 before the truck comes.<br>The uninstall wizard is an actual wizard.</p>

<p align="center"><a href="https://baby-grand-amusements.github.io/uninstall-wizard/"><b>Play it in your browser</b></a></p>

A short comedy game that happens inside an old school computer. The wizard's name is Glenn, he has lived there for seven years, and he has some ideas about how to stay. There are four endings, and one of them is hidden. Another takes a while to get to. It runs in any modern browser, on desktop or phone.

| | |
| --- | --- |
| ![A setup window asks: Why are you leaving Spell Castle? The answers include: It's not you, it's me](docs/images/leaving.jpg) | ![Glenn stands on a purple castle beside a green dragon, over letter tiles that spell W, I, Z, A](docs/images/castle.jpg) |
| **Answer a few questions.** It's only a survey. | **Spell your way in.** He picked the words. |
| ![Glenn falls off a telephone wire, shouting: Who picks up a phone?!](docs/images/phone.jpg) | ![Solitaire with Glenn on the kings, a child's home page about dragons, and a minefield game called Dragon Sweeper](docs/images/desktop.jpg) |
| **Pick up the phone.** Somebody has to. | **Ignore your job.** Everything on the desktop opens. |

## Play

**[Play online](https://baby-grand-amusements.github.io/uninstall-wizard/)**, nothing to install. The main game can’t be saved partway, so play it in one go. It does remember which endings you’ve found, and lets you go back to the last big choice. If the story carries on after that, it remembers how far you got. All you need is a mouse or a finger. Turn the sound on if you can.

To run it yourself, you need [Node.js](https://nodejs.org) 20.11 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5191. To jump to a scene, add `?at=` and one of `ask`, `hide`, `castle`, `support`, `popups`, `dialup`, `crash`, `properly` or `bin` to the address.

To get the whole game as one HTML file you can double-click or send to a friend, run `npm run build` and open `dist/uninstall-wizard.html`. `npm test` checks the rules of the hidden ending and the save data.

## How it is made

Plain JavaScript modules, with no game engine, no framework and no build step while developing. The windows are ordinary web page elements. The characters, icons, music and sounds are all made in code.

| Where | What |
| --- | --- |
| `src/uninstall.js` | The wizard, the progress bar and the hiding places |
| `src/fights.js` | Spell Castle, the pop-ups and the crash |
| `src/friends.js` | The two phone calls |
| `src/ending.js` | The goodbye, the floppy and what happens later |
| `src/keep.js` | The hidden ending. Spoilers inside. |
| `src/letter.js` | The rules and words for the hidden ending. More spoilers. |
| `src/save.js` | What the game remembers between visits, including how far you got in the chapter |
| `src/junk.js` | Everything else on the desktop |
| `src/desk.js`, `src/gum.js` | A game about gum, and the rules for it |
| `src/office.js`, `src/book.js` | The printer, the encyclopedia and what’s written in it |
| `src/hi.js` | Glenn, when somebody says hi |
| `src/missing.js` | Missing Somebody, the chapter after the delete ending |
| `src/school.js`, `src/net.js` | The school network, and which words he can't walk past |
| `src/art.js`, `src/row.js` | The art room, and a row of blobs that shove |
| `src/tyler.js`, `src/bars.js` | Tyler's computer, and forty toolbars |
| `src/plain.js`, `src/today.js` | Today: which squares have a wizard, and a card that spells itself |
| `src/clip.js` | A paperclip |
| `src/glenn.js` | Draws Glenn, one part at a time. Any part can be missing. |
| `src/os.js` | Windows, icons and speech balloons |
| `src/audio.js` | The synth, songs and sound effects |
| `tools/build.mjs` | The dev server and the bundler |

## Credits

- The [DotGothic16](https://fonts.google.com/specimen/DotGothic16) and [VT323](https://fonts.google.com/specimen/VT323) fonts are used under the SIL Open Font License ([DotGothic16](vendor/licenses/dotgothic16.txt), [VT323](vendor/licenses/vt323.txt)).
- All the music is original.
- From the same place: [Nothing There](https://github.com/dills122/nothing-there) and [Shwimp Valley](https://github.com/dills122/shwimp-valley).

## License

The code is [MIT](LICENSE). The art and the characters are not: see the [art license](ART_LICENSE.md). The fonts keep their own license, listed above.
