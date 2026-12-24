# Deck of Discovery

Browser adaptation of “Safari Fractions · Deck of Discovery” in
`coding_simulator_projects/offline-educational-game-design.html`.

Two to four players share a device, taking turns flipping personal face-down
cards onto a central pile. Compare its newest two cards: if they add to one,
a correct Whole pair call captures the entire pile. A correct Not a whole pair
call leaves it in place. Wrong calls leave it in place without scoring a correct
call. After a capture, the next card opens a fresh pile without a comparison.

Adaptation choices resolve the guide’s conflicting collection/shedding goals:
captured cards enter a scoring collection, not the playing deck. Once all decks
are exhausted, most captured cards wins; correct calls break ties. Remaining
ties share the win, and leftover central cards are unclaimed. Calls belong to
the active player, with no timer or simultaneous tapping.

The generated 80-card deck uses numeric proper fractions, including equivalent
representations. One card opens the pile. Quick matches deal eight cards each;
full matches divide the remaining 79 equally and set aside leftovers. All players
receive the same number of turns. Settings changes start a new match.

Launch from the catalog; no build or external dependencies. Run
`node deck-discovery/game.test.cjs` to check whole pairs, card conservation,
equal turns, captures, finish rules, settings, and UI flow.
