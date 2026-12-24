# Fraction Four

A browser adaptation of “Improper to Mixed Fractions · Four in a Row” from
`coding_simulator_projects/offline-educational-game-design.html`.

Open `index.html` through the repository’s static server, or choose Fraction Four
from the home page. No build or external dependencies are needed.

Two people share one device. Choose any open square and convert its improper
fraction to a mixed number in simplest form. Correct answers claim the square;
incorrect answers leave it open. Read the worked explanation and press Next turn.
Connect four horizontally, vertically, or diagonally to win. A full board without
a winner is a draw. New game resets the board with 25 shuffled fractions.

Adaptation choices: a 5 × 5 board, four answer choices, no time limit, and a
visible explanation after each attempt. Coral always starts. Players can choose
any open square; pieces do not fall as in Connect Four. Incorrect attempts may
be revisited on later turns. This is local two-player play, without network rooms.

Run logic checks with `node fraction-four/game.test.cjs` from the repository root.
