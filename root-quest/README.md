# Root Quest

Online adaptation of the checked printable Root Quest by **Akshith & Poojan
Prince · 8th Astra**, linked from the Offline Game Design student guide in
`coding_simulator_projects`. Questions and bonus squares follow that board.

Open the game from the site catalog. Two players share one device and take
turns rolling a die. Correct answers earn 2 points (5 on squares 7, 14, and 21).
Wrong answers move back one square, stopping at START. Reaching or passing 24
requires a correct answer to Q24 to win. A wrong final answer returns the player
to their position before the roll. Tokens may share squares.

Browser adaptations: four answer choices, automatic explanations, untimed
turns, and a digital die. Only the standard race mode is implemented; points
are displayed but do not decide the winner. The optional eight-turn points
mode from the printable version is not included.

No build or external dependencies. Run checks from the repository root:
`node root-quest/game.test.cjs`.
