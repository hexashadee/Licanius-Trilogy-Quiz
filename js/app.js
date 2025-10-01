const quizQuestions = [
  {
    question: "Who is the main protagonist at the beginning of The Licanius Trilogy?",
    choices: ["Caeden", "Davian", "Wirr", "Elocien"],
    answer: "Davian"
  },
  {
    question: "What power do Augurs possess?",
    choices: ["Telepathy", "Time manipulation", "Shape-shifting", "Invisibility"],
    answer: "Time manipulation"
  },
  {
    question: "Caeden is revealed to be which powerful figure?",
    choices: ["Shamat", "El", "Tal'kamar", "Malshash"],
    answer: "Tal'kamar"
  },
  {
    question: "What magical artifact grants immortality but causes memory loss?",
    choices: ["Vial of Essence", "The Darecian Blade", "The Vessel", "The Binding Stone"],
    answer: "The Vessel"
  },
  {
    question: "What is the name of the organization Asha joins?",
    choices: ["The Shadows", "The Gifted", "The Administrators", "The Augurs"],
    answer: "The Administrators"
  },
  {
    question: "Which creature threatens to break through the Boundary?",
    choices: ["Kan", "Lyth", "Skae", "Shadows"],
    answer: "Kan"
  },
  {
    question: "What is the name of the academy for the Gifted?",
    choices: ["Ilshan Gathdel Teth", "Tol Shen", "Caladel", "Andarra"],
    answer: "Caladel"
  },
  {
    question: "What do the Tenets prevent?",
    choices: ["The use of Essence", "Time travel", "Augurs from lying", "The use of forbidden knowledge"],
    answer: "Augurs from lying"
  }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const questionText = document.getElementById('question-text');
const choicesList = document.getElementById('choices-list');
const submitBtn = document.getElementById('submit-btn');
const feedback = document.getElementById('feedback');
const progress = document.getElementById('progress');
const scoreText = document.getElementById('score-text');

document.getElementById('start-btn').addEventListener('click', () => {
  startScreen.classList.remove('active');
  startScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  quizScreen.classList.add('active');
  showQuestion();
});

function showQuestion() {
  const current = quizQuestions[currentQuestionIndex];
  questionText.textContent = current.question;
  choicesList.innerHTML = '';
  feedback.textContent = '';
  submitBtn.disabled = true;
  progress.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;

  current.choices.forEach(choice => {
    const li = document.createElement('li');
    li.textContent = choice;
    li.addEventListener('click', () => {
      document.querySelectorAll('#choices-list li').forEach(el => el.classList.remove('selected'));
      li.classList.add('selected');
      selectedAnswer = choice;
      submitBtn.disabled = false;
    });
    choicesList.appendChild(li);
  });
}

submitBtn.addEventListener('click', () => {
  const current = quizQuestions[currentQuestionIndex];
  if (selectedAnswer === current.answer) {
    feedback.textContent = "✅ Correct!";
    score++;
  } else {
    feedback.textContent = `❌ Incorrect. Correct answer: ${current.answer}`;
  }

  submitBtn.disabled = true;

  setTimeout(() => {
    currentQuestionIndex++;
    selectedAnswer = null;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1500);
});

function showResults() {
  quizScreen.classList.remove('active');
  quizScreen.classList.add('hidden');
  resultsScreen.classList.remove('hidden');
  resultsScreen.classList.add('active');
  scoreText.textContent = `You answered ${score} out of ${quizQuestions.length} correctly.`;
}

document.getElementById('restart-btn').addEventListener('click', () => {
  currentQuestionIndex = 0;
  score = 0;
  selectedAnswer = null;
  resultsScreen.classList.remove('active');
  resultsScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  quizScreen.classList.add('active');
  showQuestion();
});