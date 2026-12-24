# Memory Safari

Browser adaptation of the Fraction Safari / Memory Safari rules in
`coding_simulator_projects/offline-educational-game-design.html`.

Choose Memory Safari from the site catalog. No build or dependencies are needed.
Reveal a green table card and choose a blue hand card whose fraction completes
one whole. Matched cards are removed; after a miss, review the explanation and
continue to hide the table card. Hiding without choosing also counts as an
attempt. Clear all seven hand cards to finish.

Adaptation: solo or cooperative play on one device; seven visible hand cards,
a 4 × 4 table, no reserve replacements, penalties, or timer. Every deal includes
seven complements and nine extra table cards, so the hand is always solvable.
Equivalent fractions count as matches. New safari deals a fresh board.
Fractions use stacked notation and revealed cards include equal-part strips.

Run `node memory-safari/game.test.cjs` to check solvability, matching, and turn flow.
