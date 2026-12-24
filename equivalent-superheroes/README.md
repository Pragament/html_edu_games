# Equivalent Fraction Superheroes

Browser adaptation of page 1 of `equivalent-fraction-games.pdf`, linked from
`coding_simulator_projects/offline-educational-game-design.html`.

The printed 20-space perimeter, fraction questions, 15 answer circles, and
10-turn collection goal are preserved. Two to four players share one device.
Solve a missing numerator to automatically cover one unclaimed exact matching
fraction token. Duplicate answer circles are distinct collectibles.

Clarified browser rules: Roll again stays within the same turn; Move +2 solves
the destination; Miss a turn ends the current turn and skips the next scheduled
turn (which counts toward ten). START is a rest space on later laps. Most tokens
after ten turns each wins; tied leaders share the win. Claiming all tokens ends
the match early. There is no timer. Changing player count resets the mission.

Shared fraction rendering is in `../shared/math.js`; styling is in
`../shared/games.css`. Run `node shared/new-games.test.cjs` from the repo root
for token equations, duplicates, special spaces, complete matches, and UI flow.
