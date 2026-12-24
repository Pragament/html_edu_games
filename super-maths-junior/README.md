# Super Maths · Junior

Browser adaptation of the Junior page of `super-maths-ink-saving.pdf`, linked
from the Offline Game Design student guide. All 1–100 operations are retained.

Two to four players share one device. Roll and apply the landing square's
operation to its number, following BODMAS. A correct answer moves the token to
the result; a wrong answer leaves it on the landing square. Blank squares are
rests. Apply only one operation, without chaining the destination's operation.
Non-whole or out-of-board results leave the token on the landing square.

Browser clarifications: a roll reaching/passing 100 lands on 100 and wins;
reaching 100 through an operation also wins. Untimed multiple-choice answers
replace partner checking. Changing player count resets the match. The board
can scroll horizontally on narrow screens, independently of the answer area.

Data: `../shared/super-maths.js`; race engine: `../shared/race.js`.
Run `node shared/new-games.test.cjs` from the repo root to independently evaluate
every authored operation and verify movement, finish rules, and browser flow.
