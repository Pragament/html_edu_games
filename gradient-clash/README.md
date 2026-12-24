# Gradient Clash

A browser adaptation inspired by the Gradient Top Trumps classroom rules in
`coding_simulator_projects/offline-educational-game-design.html`. The guide
credits the original TES resource to eweston. This version uses new Wind Scout
and Stone Rover cards and locally generated maths; it does not reproduce the
original themed card documents.

Play eight rounds against a computer that always calculates correctly. Choose
Strength, Speed, or Agility, calculate the gradient, and submit an integer,
decimal, or fraction. With a correct answer, the higher signed gradient wins
both cards. Incorrect answers award the cards to the computer. Ties carry cards
forward; a tie in round eight splits all pending cards evenly. Most cards wins.

Three levels: read y = mx + c; rearrange ay = bx + c; calculate from two points.
All lines have defined gradients. Coordinate questions can have fractional
answers, including negative values. There is no timer or external dependency.

Adaptations: fixed eight-round solo match, fresh cards each round, player always
chooses the category, automated opponent, worked solutions, explicit final-tie
rule. Changing difficulty or starting a new match resets scores.

Run `node gradient-clash/game.test.cjs` for generator, parsing, scoring, card
conservation, and full-match checks.
