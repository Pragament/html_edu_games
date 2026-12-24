# Roll and Convert

Browser adaptation of page 2 of `improper-to-mixed-fraction-games.pdf`, linked
from the Offline Game Design student guide. Preserves the printed 6 × 6 grid,
including its exact-whole-number conversions.

Two players share one device. Roll to choose a row, pick an open fraction in
that row, and enter its mixed number in simplest form. Whole number answers
can leave both fractional fields blank. Correct conversions claim a square;
wrong conversions leave it open. Only one attempt is allowed per chosen square.
Rolling a full row skips the turn. Connect four horizontally, vertically, or
diagonally to win; a full board without a line is a draw. There is no timer.

Notation and line detection use `../shared/math.js`; styling uses
`../shared/games.css`. Run `node shared/new-games.test.cjs` for all 36 conversions,
row restrictions, simplified answers, full rows, wins, and browser flow.
