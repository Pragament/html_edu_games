# Halfway Race

Browser adaptation of the “Comparing Fractions (A4)” concept described in
`coding_simulator_projects/offline-educational-game-design.html`: compare landing
fractions with one half and use fraction strips to check answers.

Launch from the site catalog; no build or external dependencies. Choose 2–4
players and share one device. Roll to choose a target square, then compare its
fraction with 1/2. A correct answer moves to the target; an incorrect answer
keeps the token at its position before the roll. A correct comparison reaching
or passing 20 wins. Tokens may share a square. Changing player count or clicking
New race resets the game.

This is a custom browser adaptation of the guide’s concept, rather than a
transcription of the linked PDF. It uses a 20-square track, no timer, a digital
die, and a correct-answer movement rule. All proper fractions use stacked
notation. Equal-length fraction strips are available as hints without penalty
and appear automatically after an answer. Explanations compare twice the
numerator with the denominator, including equivalent fractions equal to half.

Run `node half-way-race/game.test.cjs` for comparison and gameplay checks.
