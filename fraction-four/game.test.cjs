const assert = require('node:assert/strict');
const { mixed, choicesFor, winningLine, makeQuestions } = require('./game.js');
assert.equal(mixed(7, 3), '2 1/3');
assert.equal(mixed(10, 4), '2 1/2');
assert.equal(mixed(12, 4), '3');
for (let d = 2; d <= 9; d++) for (let n = d + 1; n < 5 * d; n++) {
  if (!(n % d)) continue;
  const choices = choicesFor({ n, d });
  assert.equal(choices.length, 4);
  assert.equal(new Set(choices).size, 4);
  assert(choices.includes(mixed(n, d)));
}
for (const line of [[0,1,2,3], [1,6,11,16], [0,6,12,18], [4,8,12,16], [9,13,17,21]]) {
  const board = Array(25).fill(null); line.forEach(i => board[i] = 0);
  assert.equal(winningLine(board, 0).length, 4);
  assert.equal(winningLine(board, 1).length, 0);
}
const wrapped = Array(25).fill(null); [3,4,5,6].forEach(i => wrapped[i] = 1);
assert.equal(winningLine(wrapped, 1).length, 0);
for (let i = 0; i < 50; i++) {
  const questions = makeQuestions();
  assert.equal(questions.length, 25);
  assert.equal(new Set(questions.map(q => `${q.n}/${q.d}`)).size, 25);
  assert(questions.every(q => q.n > q.d && q.n % q.d));
}
console.log('Fraction conversion, choices, board generation, and winning lines passed.');
