# Factorisation Race

Browser adaptation of the checked printable game by **Akshith & Poojan Prince ·
8th Astra**, linked from the Offline Game Design student guide in
`coding_simulator_projects`. All 24 questions and bonus squares follow that board.

Launch from the game catalog. Two players share one device and roll a die in
turn. Factorise completely to stay on the landing square and earn 2 points,
or 5 on squares 7, 14, and 21. A wrong answer moves back one square, stopping
at START. A roll reaching/passing 24 lands on 24; a correct final answer wins.
A wrong final answer returns the token to its position before the roll.

Adaptations: untimed turns, four answer choices, digital die, and automatic
worked explanations. The standard race mode is used; points record progress,
while reaching 24 with a correct answer decides the winner. The optional
fixed eight-turn points match is not included. Tokens may share a square.

No build or external dependencies. Run `node factorisation-race/game.test.cjs`
to check authored algebra choices, scoring, boundaries, full race flow, and reset.
