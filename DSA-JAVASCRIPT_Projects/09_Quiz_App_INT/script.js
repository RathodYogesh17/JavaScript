
const timePerQuestion = 15; 
document.getElementById('sec-rule').textContent = timePerQuestion;

const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Saturn", "Venus"],
    answer: 1
  },
  {
    question: "The largest ocean is the _____?",
    options: ["Atlantic", "Arctic", "Indian", "Pacific"],
    answer: 3
  },
  {
    question: "What is 9 x 7?",
    options: ["56", "63", "81", "72"],
    answer: 1
  },
  {
    question: "Who wrote Hamlet?",
    options: ["Shakespeare", "Charles Dickens", "Mark Twain", "Homer"],
    answer: 0
  },
  {
    question: "Which element has the chemical symbol O?",
    options: ["Gold", "Oxygen", "Osmium", "Hydrogen"],
    answer: 1
  }
];

let curr = 0;
let score = 0;
let timer = timePerQuestion;
let interval = null;
let optionLocked = false;

const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const timerDiv = document.getElementById('timer');
const questionDiv = document.getElementById('question');
const optionsList = document.getElementById('options');
const progressSpan = document.getElementById('progress');
const scoreText = document.getElementById('score-text');

startBtn.onclick = () => {
  resetQuiz();
  showScreen('quiz');
  startQuestion();
};
nextBtn.onclick = () => {
  if (curr < questions.length - 1) {
    curr++;
    startQuestion();
  } else {
    showResults();
  }
};
restartBtn.onclick = () => {
  resetQuiz();
  showScreen('quiz');
  startQuestion();
};

function showScreen(screen) {
  welcomeScreen.classList.add('hidden');
  quizScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  if (screen === 'welcome') welcomeScreen.classList.remove('hidden');
  if (screen === 'quiz') quizScreen.classList.remove('hidden');
  if (screen === 'result') resultScreen.classList.remove('hidden');
}

function resetQuiz() {
  curr = 0;
  score = 0;
}

function startTimer() {
  timer = timePerQuestion;
  timerDiv.textContent = `Time Left: ${timer}s`;
  interval = setInterval(() => {
    timer--;
    timerDiv.textContent = `Time Left: ${timer}s`;
    if (timer <= 0) {
      clearInterval(interval);
      handleTimeout();
    }
  }, 1000);
}
function stopTimer() {
  if (interval) clearInterval(interval);
  interval = null;
}

function startQuestion() {
  stopTimer();
  optionLocked = false;
  let q = questions[curr];
  progressSpan.textContent = `Q${curr+1} of ${questions.length}`;
  questionDiv.textContent = q.question;
  optionsList.innerHTML = '';
  q.options.forEach((opt, idx) => {
    let li = document.createElement('li');
    let btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.onclick = () => selectOption(idx);
    li.appendChild(btn);
    optionsList.appendChild(li);
  });
  nextBtn.disabled = true;
  startTimer();
}

function selectOption(selectedIdx) {
  if (optionLocked) return;
  optionLocked = true;
  stopTimer();
  let q = questions[curr];
  let buttons = document.querySelectorAll('.option-btn');
  buttons.forEach((btn, idx) => {
    btn.classList.add('disabled');
    if (idx === q.answer)
      btn.classList.add('correct');
    if (idx === selectedIdx && selectedIdx !== q.answer)
      btn.classList.add('incorrect');
  });
  if (selectedIdx === q.answer) score++;
  nextBtn.disabled = false;
}

function handleTimeout() {
  optionLocked = true;
  let q = questions[curr];
  let buttons = document.querySelectorAll('.option-btn');
  buttons.forEach((btn, idx) => {
    btn.classList.add('disabled');
    if (idx === q.answer)
      btn.classList.add('correct');
  });
  nextBtn.disabled = false;
}

function showResults() {
  showScreen('result');
  scoreText.textContent = `You scored ${score} / ${questions.length}`;
}

showScreen('welcome');
