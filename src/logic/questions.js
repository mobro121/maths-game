// Makes the maths questions for the game.
// Rules from the brief: whole numbers 1-12, + - × ÷, no negative answers.

// Gives a random whole number between min and max (including both).
export function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Makes one random question, e.g. { a: 7, b: 3, sign: '-', answer: 4 }
export function makeQuestion() {
  const signs = ['+', '-', '×', '÷'];
  const sign = signs[randomNumber(0, 3)];

  let a = randomNumber(1, 12);
  let b = randomNumber(1, 12);
  let answer;

  if (sign === '+') {
    answer = a + b;
  } else if (sign === '-') {
    // Swap the numbers if b is bigger, so the answer is never negative.
    if (b > a) {
      const temp = a;
      a = b;
      b = temp;
    }
    answer = a - b;
  } else if (sign === '×') {
    answer = a * b;
  } else {
    // Division: pick the answer first, then work backwards (a = b × answer).
    // The answer can only be as big as 12 ÷ b, so a stays 12 or under
    // and the answer is always a whole number.
    answer = randomNumber(1, Math.floor(12 / b));
    a = b * answer;
  }

  return { a, b, sign, answer };
}
