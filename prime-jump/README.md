# Prime Jump!

Browser adaptation of the worked rule-sheet example in
`coding_simulator_projects/offline-educational-game-design.html`.

Two to four players share one device. Roll across numbers 1–30, classifying each
landing number as Prime, Composite, or Neither. Correct answers stay and earn a
star when the number is prime. Wrong answers move back one square, stopping at
START. Explanations list positive factors; 1 has only one and is neither category.

A roll reaching/passing 30 lands on 30 and requires the correct classification
to win. A wrong final answer returns to the position before the roll. The first
correct finish wins. Stars are recorded as learning points; unlike the example's
unspecified tiebreak scenario, they do not override sequential finishing order.
Turns are untimed and automatically checked. Changing player count resets play.

Uses `../shared/race.js`, `../shared/math.js`, and `../shared/games.css`.
Run `node shared/new-games.test.cjs` to check classifications, star awards,
START/final-square boundaries, and browser flow.
