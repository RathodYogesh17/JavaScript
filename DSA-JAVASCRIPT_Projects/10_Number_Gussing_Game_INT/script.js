const min = 1;
const max = 100;

let targetNumber;
let userGuesses;
let attempts;
let gameOver;

const minSpan = document.getElementById('min');
const maxSpan = document.getElementById('max');
const guessForm = document.getElementById('guess-form');
const guessInput = document.getElementById('guess-input');
const submitBtn = document.getElementById('submit-btn');
const feedback = document.getElementById('feedback');
const attemptsDisplay = document.getElementById('attempts');
const prevGuessesDisplay = document.getElementById('previous-guesses');
const resetBtn = document.getElementById('reset-btn');

function initGame() {
  minSpan.textContent = min;
  maxSpan.textContent = max;
  targetNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  userGuesses = [];
  attempts = 0;
  gameOver = false;

  attemptsDisplay.textContent = attempts;
  prevGuessesDisplay.textContent = 'None';

  feedback.textContent = '';
  feedback.className = '';

  guessInput.value = '';
  guessInput.removeAttribute('disabled');
  submitBtn.disabled = false;

  resetBtn.classList.add('hidden');
}

function isValidGuess(value) {
  if (value === '' || isNaN(value)) return false;
  let num = Number(value);
  return Number.isInteger(num) && num >= min && num <= max;
}

function addFeedback(msg, className) {
  feedback.textContent = msg;
  feedback.className = className;
}

function handleGuess(event) {
  event.preventDefault();

  if (gameOver) return;

  const guessVal = guessInput.value.trim();
  if (!isValidGuess(guessVal)) {
    addFeedback(`Enter a valid integer between ${min} and ${max}.`, 'invalid');
    guessInput.value = '';
    return;
  }

  const guess = Number(guessVal);

  if (userGuesses.includes(guess)) {
    addFeedback('You already guessed that number!', 'invalid');
    guessInput.value = '';
    return;
  }

  userGuesses.push(guess);
  attempts++;
  attemptsDisplay.textContent = attempts;
  prevGuessesDisplay.textContent = userGuesses.join(', ');

  if (guess === targetNumber) {
    addFeedback(`🎉 Correct! You guessed in ${attempts} tries.`, 'correct');
    gameOver = true;
    guessInput.setAttribute('disabled', 'disabled');
    submitBtn.disabled = true;
    resetBtn.classList.remove('hidden');
  } else if (guess < targetNumber) {
    addFeedback('Too low! Try higher.', 'too-low');
  } else {
    addFeedback('Too high! Try lower.', 'too-high');
  }

  guessInput.value = '';
  guessInput.focus();
}

function resetGame() {
  initGame();
}

guessForm.addEventListener('submit', handleGuess);
resetBtn.addEventListener('click', resetGame);

initGame();
