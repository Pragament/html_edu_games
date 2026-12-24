# Super Maths · Senior

Browser adaptation of the Senior page of `super-maths-ink-saving.pdf`, linked
from the Offline Game Design student guide. All printed operations are retained,
including powers, square/cube roots, LCM, GCD, averages, and signed arithmetic.

Two to four players share one device. Apply a landing square's operation to its
number, following BODMAS. Correct answers move to the result; wrong answers stay
on the landing square. A non-whole or out-of-board result also leaves the token
there. Blank squares are rests. Apply only one operation per turn.

“Not a whole number” handles square 19's irrational result and square 30's 47.5.
Square 99 means 99 − 3² × (√3)² = 72. Browser clarifications: roll overshoots
land on 100 and win; operations reaching 100 also win. Answers are untimed and
automatically checked. Changing player count resets the match. The 100-square
board scrolls independently on narrow screens.

Data: `../shared/super-maths.js`; race engine: `../shared/race.js`.
Run `node shared/new-games.test.cjs` to independently evaluate all operations
and verify non-whole results, single-operation movement, and browser flow.
