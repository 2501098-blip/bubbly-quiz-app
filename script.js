// ---------- Quiz Data ----------
const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Marketing Language",
      "Hyphen Text Markup Language"
    ],
    answer: 1
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C++", "JavaScript", "Python"],
    answer: 2
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets"
    ],
    answer: 0
  },
  {
    question: "Which symbol is used for comments in JS?",
    options: ["<!-- -->", "//", "**", "##"],
    answer: 1
  },
  {
    question: "What year was JavaScript created?",
    options: ["1990", "1995", "2000", "2005"],
    answer: 1
  }
];

// ---------- State ----------
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

// ---------- Screens ----------
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const optionsDiv = document.getElementById("options");
const questionCount = document.getElementById("question-count");
const timerDisplay = document.getElementById("timer");
const progressFill = document.getElementById("progress-fill");
const scoreText = document.getElementById("score-text");

// ---------- Event Listeners ----------
startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", startQuiz);

// ---------- Functions ----------
function startQuiz() {
  currentQuestion = 0;
  score = 0;
  switchScreen(quizScreen);
  loadQuestion();
}

function switchScreen(screen) {
  [startScreen, quizScreen, endScreen].forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
}

function loadQuestion() {
  resetTimer();
  const q = questions[currentQuestion];

  questionCount.textContent = `Question ${currentQuestion + 1}/${questions.length}`;
  progressFill.style.width = `${((currentQuestion) / questions.length) * 100}%`;
  questionText.textContent = q.question;

  optionsDiv.innerHTML = "";
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option-btn");
    btn.addEventListener("click", () => selectAnswer(index));
    optionsDiv.appendChild(btn);
  });
}

function selectAnswer(selectedIndex) {
  clearInterval(timer);
  const q = questions[currentQuestion];
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === q.answer) {
      btn.classList.add("correct");
    } else if (index === selectedIndex) {
      btn.classList.add("wrong");
    }
  });

  if (selectedIndex === q.answer) {
    score++;
  }

  setTimeout(nextQuestion, 900);
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
}

function resetTimer() {
  clearInterval(timer);
  timeLeft = 15;
  timerDisplay.textContent = `⏱️ ${timeLeft}`;

  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `⏱️ ${timeLeft}`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      selectAnswer(-1); // no answer selected = wrong
    }
  }, 1000);
}

function endQuiz() {
  clearInterval(timer);
  progressFill.style.width = "100%";
  switchScreen(endScreen);
  scoreText.textContent = `You scored ${score}/${questions.length} 🎉`;
}