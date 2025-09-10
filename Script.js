const questions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
      { text: "Rome", correct: false }
    ]
  },
  {
    question: "Which is the largest planet?",
    answers: [
      { text: "Mars", correct: false },
      { text: "Jupiter", correct: true },
      { text: "Venus", correct: false },
      { text: "Saturn", correct: false }
    ]
  },
  {
    question: "Who wrote Hamlet?",
    answers: [
      { text: "Charles Dickens", correct: false },
      { text: "William Shakespeare", correct: true },
      { text: "Leo Tolstoy", correct: false },
      { text: "Mark Twain", correct: false }
    ]
  }
];

const loginScreen = document.getElementById("login-screen");
const quizScreen = document.getElementById("quiz-screen");
const leaderboardScreen = document.getElementById("leaderboard-screen");
const startBtn = document.getElementById("start-btn");
const usernameInput = document.getElementById("username");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const leaderboardList = document.getElementById("leaderboard-list");
const playAgainBtn = document.getElementById("play-again");

let currentQuestionIndex = 0;
let score = 0;
let username = "";
let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

function showScreen(screen) {
  loginScreen.style.display = "none";
  quizScreen.style.display = "none";
  leaderboardScreen.style.display = "none";
  screen.style.display = "block";
}

function startQuiz() {
  username = usernameInput.value.trim();
  if (username === "") {
    alert("Please enter your name!");
    return;
  }
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showScreen(quizScreen);
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.style.background = "#00c851";
    score++;
  } else {
    selectedBtn.style.background = "#ff4444";
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.style.background = "#00c851";
    }
    button.disabled = true;
  });

  nextButton.style.display = "block";
}

function showScore() {
  leaderboard.push({ name: username, score: score });
  leaderboard.sort((a, b) => b.score - a.score);
  leaderboard = leaderboard.slice(0, 5);
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

  leaderboardList.innerHTML = "";
  leaderboard.forEach(player => {
    let li = document.createElement("li");
    li.textContent = `${player.name} - ${player.score}`;
    leaderboardList.appendChild(li);
  });

  showScreen(leaderboardScreen);
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    showScore();
  }
});

startBtn.addEventListener("click", startQuiz);
playAgainBtn.addEventListener("click", () => {
  showScreen(loginScreen);
});

showScreen(loginScreen);