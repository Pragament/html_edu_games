# Fraction Splash!

A custom browser adaptation of the fraction-wall concept for “Fraction Splash!”
described in `coding_simulator_projects/offline-educational-game-design.html`.
This is not a transcription of the linked printable PDF’s rules.

Play solo or together on one device. Each of six rounds presents a target and
nine fraction cards. Select exactly three equivalent fractions, then check once.
Each correct selection earns one match, up to 18 across the game. Review the
completed fraction wall and explanations before continuing. A final report shows
your choices and the matching fractions for every round.

All strips represent equal-sized wholes. The target strip starts shaded; three
subdivided strips reveal their shading after checking, illustrating multiplication
of numerator and denominator by 2, 3, and 4. Every generated round contains exactly
three equivalent fractions and six non-equivalent choices. New splash reshuffles
the targets and choices. Fractions use stacked notation; there is no timer.

No build or external dependencies. Run `node fraction-splash/game.test.cjs`
for generated-round validity, selection, scoring, full-game, and reset checks.
