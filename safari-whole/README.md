# Safari Whole-in-One

Browser adaptation of “Safari Fractions · Safari Whole-in-One” in
`coding_simulator_projects/offline-educational-game-design.html`.

Play against a computer using an 80-card numeric fraction deck. Each explorer
receives eight cards; starting whole pairs are removed automatically. Draw from
the main deck or the top discard, optionally remove pairs totalling one, and
discard one remaining card. Clearing your hand wins. Equivalent fractions match.
The computer follows the same draw/pair/discard rules and favours a discard
that makes a whole pair; otherwise it draws from the deck.

The guide leaves finishing and deck exhaustion rules open. Adaptation choices:
- Pair any two cards, and allow multiple pairs on a turn.
- Discarding the final card is a valid finish.
- Auto-call SAFARI at two cards; reject incorrect pairs without penalty draws.
- Recycle discards when needed, keeping the top discard face up.
- After 30 turns each, the smaller hand wins; equal sizes draw.
- Empty starting hands finish immediately; simultaneous empty hands draw.

Only numeric cards are included. The match has no timer. A visible journal
records draws, pairs, and discards, without exposing the computer's hand.

Launch from the catalog; no build or external dependencies. Run
`node safari-whole/game.test.cjs` to check complete simulated matches, card
conservation, matching, recycling, finishing, and UI turn flow.
