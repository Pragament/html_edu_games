'use strict';
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function mixed(n, d) {
  const whole = Math.floor(n / d), remainder = n % d, divisor = gcd(remainder, d);
  return remainder ? `${whole} ${remainder / divisor}/${d / divisor}` : `${whole}`;
}
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
  return result;
}
function makeQuestions() {
  const pool = [];
  for (let d = 2; d <= 9; d++) for (let n = d + 1; n < d * 5; n++) if (n % d) pool.push({ n, d });
  return shuffle(pool).slice(0, 25);
}
function choicesFor({ n, d }) {
  const answer = mixed(n, d), options = new Set([answer]);
  for (const value of [mixed(n + d, d), mixed(n - d, d), mixed(n + 1, d), mixed(n + 2, d)]) {
    options.add(value);
    if (options.size === 4) break;
  }
  return shuffle([...options]);
}
function winningLine(board, player) {
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
    for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
      const cells = Array.from({ length: 4 }, (_, k) => [r + dr * k, c + dc * k]);
      if (cells.every(([y, x]) => y >= 0 && y < 5 && x >= 0 && x < 5 && board[y * 5 + x] === player)) return cells.map(([y, x]) => y * 5 + x);
    }
  }
  return [];
}
if (typeof module !== 'undefined') module.exports = { mixed, choicesFor, winningLine, makeQuestions };
if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id), names = ['Coral', 'Teal'];
  let questions, board, player, selected, answered, finished;
  function numberNotation(value) {
    const node = document.createElement('span');
    node.className = 'number-notation';
    const [whole, numerator, denominator] = value.includes(' ')
      ? value.split(/[ /]/) : value.includes('/') ? ['', ...value.split('/')] : [value];
    node.setAttribute('aria-label', denominator
      ? `${whole ? whole + ' and ' : ''}${numerator} over ${denominator}` : whole);
    if (whole) {
      const integer = document.createElement('span');
      integer.textContent = whole; integer.setAttribute('aria-hidden', 'true'); node.append(integer);
    }
    if (denominator) {
      const fraction = document.createElement('span'); fraction.className = 'fraction';
      fraction.setAttribute('aria-hidden', 'true');
      for (const part of [numerator, denominator]) {
        const digit = document.createElement('span'); digit.textContent = part; fraction.append(digit);
      }
      node.append(fraction);
    }
    return node;
  }
  function render() {
    el('board').replaceChildren(...questions.map((q, i) => {
      const button = document.createElement('button');
      button.className = `square ${board[i] === 0 ? 'coral' : board[i] === 1 ? 'teal' : ''} ${selected === i ? 'selected' : ''}`;
      button.append(numberNotation(`${q.n}/${q.d}`));
      button.setAttribute('aria-label', `Row ${Math.floor(i / 5) + 1}, column ${i % 5 + 1}: ${q.n} over ${q.d}, ${board[i] === null ? 'open' : names[board[i]]}`);
      if (board[i] !== null) { const mark = document.createElement('small'); mark.textContent = board[i] === 0 ? '● C' : '◆ T'; button.append(mark); }
      button.disabled = finished || answered || board[i] !== null;
      button.addEventListener('click', () => select(i));
      return button;
    }));
  }
  function select(i) {
    selected = i;
    const q = questions[i];
    el('challenge-title').replaceChildren(numberNotation(`${q.n}/${q.d}`), document.createTextNode(' = ?'));
    el('prompt').textContent = 'Choose the mixed number in simplest form.';
    el('feedback').textContent = '';
    el('choices').replaceChildren(...choicesFor(q).map(value => {
      const button = document.createElement('button');
      button.dataset.value = value; button.append(numberNotation(value));
      button.addEventListener('click', () => answer(value)); return button;
    }));
    render();
    el('choices').querySelector('button').focus();
  }
  function answer(value) {
    if (answered || selected === null || finished) return;
    answered = true;
    const q = questions[selected], correct = value === mixed(q.n, q.d);
    if (correct) board[selected] = player;
    for (const button of el('choices').children) {
      button.disabled = true;
      if (button.dataset.value === mixed(q.n, q.d)) button.classList.add('correct');
      else if (button.dataset.value === value) button.classList.add('incorrect');
    }
    el('feedback').replaceChildren(
      document.createTextNode(`${correct ? 'Correct! Square claimed.' : 'This square stays open.'} ${q.n} ÷ ${q.d} = ${Math.floor(q.n / q.d)} remainder ${q.n % q.d}, so `),
      numberNotation(`${q.n}/${q.d}`), document.createTextNode(' = '),
      numberNotation(mixed(q.n, q.d)), document.createTextNode('.')
    );
    const line = winningLine(board, player);
    finished = line.length > 0 || board.every(cell => cell !== null);
    el('status').textContent = line.length ? `${names[player]} connects four and wins!` : finished ? 'A full board — it’s a draw!' : 'Review the answer, then pass to your partner.';
    el('turn').textContent = finished ? (line.length ? `${names[player]} wins!` : 'Game drawn') : `${names[player]}’s turn`;
    render();
    line.forEach(i => el('board').children[i].classList.add('winning'));
    el('next').hidden = finished;
    if (!finished) el('next').focus(); else el('restart').focus();
  }
  function next() {
    player = 1 - player; selected = null; answered = false;
    el('turn').textContent = `${names[player]}’s turn`;
    el('status').textContent = 'Choose any open square.';
    el('challenge-title').textContent = 'Pick your square';
    el('prompt').textContent = 'Look for a connection — or block your partner.';
    el('feedback').textContent = ''; el('choices').replaceChildren(); el('next').hidden = true;
    render(); el('board').querySelector('button:not(:disabled)').focus();
  }
  function start() {
    questions = makeQuestions(); board = Array(25).fill(null); player = 1; finished = false; next();
  }
  el('restart').addEventListener('click', start); el('next').addEventListener('click', next); start();
}
