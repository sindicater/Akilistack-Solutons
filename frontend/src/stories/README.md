# Service page stories

One file per service, so a page only downloads its own drawings.

- `opening` is the scene at the top of the page.
- `chapters` are the decks. Each has four cards; turning a card plays the part of the drawing with the same position in `src/scenes`.
- `cues` are sounds from `src/lib/sound.js`: one per card, then one for when all four are out.
- `c` tints the page and `card` colours the card backs.
