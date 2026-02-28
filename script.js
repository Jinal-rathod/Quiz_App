const questions = [
  {
    question: "1. What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language",
    ],
    answer: 0,
  },
  {
    question:
      "2. When a browser parses HTML, it creates a tree-like structure called?",
    options: ["CSSOM", "DOM", "BOM", "None of these"],
    answer: 2,
  },
  {
    question: "3. Which is not a JavaScript framework?",
    options: ["React", "Angular", "Vue", "Django"],
    answer: 3,
  },
  {
    question: "4. Which keyword is used to declare variables in JS?",
    options: ["var", "let", "const", "All of these"],
    answer: 3,
  },
  {
    question: "5. In JavaScript, which keyword is block-scoped?",
    options: ["var", "let", "function", "static"],
    answer: 2,
  },
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const questionText = document.getElementById("questionText");
const optionsDiv = document.getElementById("options");
const questionCount = document.getElementById("questionCount");
const timerEl = document.getElementById("timer");
const scoreText = document.getElementById("scoreText");

// startQuiz
function startQuiz() {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
}

// loadQuestion
function loadQuestion() {
  resetTimer();
  startTimer();

  const q = questions[currentQuestion];
  questionText.textContent = q.question;
  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

  optionsDiv.innerHTML = "";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.className =
      "flex flex-col w-[800px] px-4 py-2 border border-2 border-blue-500 rounded bg-blue-100";
    btn.onclick = () => selectOption(btn, index);
    optionsDiv.appendChild(btn);
  });
}

// selectOption
function selectOption(button, index) {
  clearInterval(timerInterval);
  const correctIndex = questions[currentQuestion].answer;
  const buttons = optionsDiv.children;

  for (let btn of buttons) btn.disabled = true;

  if (index === correctIndex) {
    button.classList.add("bg-green-100", "text-green-900", "border-green-500");
    score++;
  } else {
    button.classList.add("bg-red-100", "text-red-900", "border-red-500");
    buttons[correctIndex].classList.add(
      "bg-green-100",
      "text-green-900",
      "border-green-500",
    );
  }
}

// nextQuestion
function nextQuestion() {
  clearInterval(timerInterval);
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

// showResult
function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  scoreText.textContent = `You scored ${score} out of ${questions.length}`;
}

// restartQuiz
function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
}

// startTimer
function startTimer() {
  timeLeft = 15;
  timerEl.textContent = `${timeLeft}s`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `${timeLeft}s`;

    if (timeLeft === 0) {
      clearInterval(timerInterval);
      nextQuestion();
    }
  }, 1000);
}

// resetTimer
function resetTimer() {
  clearInterval(timerInterval);
}
