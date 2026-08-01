const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "Happy Text Machine Language",
      "Home Tool Markup Language"
    ],
    correct: 0
  },
  {
    question: "What does CSS stand for?",
    answers: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Script"
    ],
    correct: 1
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    answers: ["var", "php", "html"],
    correct: 0
  },
  {
    question: "What is 2 + 2?",
    answers: ["3", "4", "5"],
    correct: 1
  },
  {
    question: "How many days are in a week?",
    answers: ["5", "6", "7"],
    correct: 2
  },
  {
    question: "What color do you get when you mix red and blue?",
    answers: ["Green", "Purple", "Yellow"],
    correct: 1
  },
  {
    question: "What is the capital city of France?",
    answers: ["Berlin", "Rome", "Paris"],
    correct: 2
  },
  {
    question: "Which animal says 'moo'?",
    answers: ["Dog", "Cow", "Cat"],
    correct: 1
  },
  {
    question: "What is the name of the planet we live on?",
    answers: ["Mars", "Earth", "Jupiter"],
    correct: 1
  },
  {
    question: "Which shape has 3 sides?",
    answers: ["Circle", "Triangle", "Square"],
    correct: 1
  }
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
let timerId;
let userName = "";

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answerButtons = document.getElementById("answerButtons");
const resultText = document.getElementById("resultText");
const userNameText = document.getElementById("userNameText");
const timerText = document.getElementById("timerText");
const nameInput = document.getElementById("nameInput");
const welcomeText = document.getElementById("welcomeText");

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", startQuiz);
nameInput.addEventListener("input", updateWelcomeMessage);

function updateWelcomeMessage() {
  const typedName = nameInput.value.trim();
  if (typedName) {
    welcomeText.textContent = "Hello, " + typedName;
  } else {
    welcomeText.textContent = "Please enter your name";
  }
}

function startQuiz() {
  userName = nameInput.value.trim() || "Player";
  welcomeText.textContent = "Hello, " + userName;
  currentQuestionIndex = 0;
  score = 0;
  timeLeft = 30;

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  updateTimer();
  startTimer();
  showQuestion();
}

function startTimer() {
  clearInterval(timerId);
  timerId = setInterval(function () {
    timeLeft = timeLeft - 1;
    updateTimer();

    if (timeLeft <= 0) {
      clearInterval(timerId);
      showResult();
    }
  }, 1000);
}

function updateTimer() {
  timerText.textContent = "Time: " + timeLeft;
}

function showQuestion() {
  const question = questions[currentQuestionIndex];
  questionNumber.textContent = "Question " + (currentQuestionIndex + 1);
  questionText.textContent = question.question;
  answerButtons.innerHTML = "";

  question.answers.forEach(function (answer, index) {
    const button = document.createElement("button");
    button.textContent = answer;
    button.className = "answer-btn";
    button.addEventListener("click", function () {
      checkAnswer(index);
    });
    answerButtons.appendChild(button);
  });
}

function checkAnswer(selectedIndex) {
  const correctIndex = questions[currentQuestionIndex].correct;

  if (selectedIndex === correctIndex) {
    score = score + 1;
  }

  currentQuestionIndex = currentQuestionIndex + 1;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  clearInterval(timerId);
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  resultText.textContent = "You got " + score + " out of " + questions.length + " correct!";
  userNameText.textContent = "Name: " + userName;
}
