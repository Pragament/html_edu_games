# html_edu_games
## Game generation prompts

Every catalog card and game page includes a **Generation prompt** disclosure,
collapsed by default. **Copy prompt** works without expanding it and copies the
prompt alone. Expanding shows the prompt and four game-specific explanations of
its prompt-engineering choices. These are reusable authoring specifications,
not transcripts of the original conversations.

`game-prompts.js` contains all 21 prompt records and the shared panel/copy logic;
`game-prompts.css` scopes their presentation and omits them from printing.
The panels use native details/summary controls, keyboard-accessible text, copy
status messages, and a legacy clipboard fallback. Copy failure leaves the panel
closed and explains how to copy manually. No generation service is invoked.
Prompts and styles are included in the offline cache.

To add a game, add its prompt record and game-specific rationale, then include
`../game-prompts.css` and the `../game-prompts.js` script with that game's
`data-game` ID. Catalog prompts use the same records. Prompt text is constructed
from goal, rules, worked examples, build constraints, checks, and deliverables.

Run `node game-prompts.test.cjs` to check coverage, default collapse, copying,
fallback/failure behaviour, separate play links, and page/catalog mounting.
