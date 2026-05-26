const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Text Machine Language", correct: false },
      { text: "Hyper Tool Multi Language", correct: false },
      { text: "Home Text Markup Language", correct: false }
    ]
  },
  {
    question: "Which language is used for styling web pages?",
    answers: [
      { text: "HTML", correct: false },
      { text: "JQuery", correct: false },
      { text: "CSS", correct: true },
      { text: "XML", correct: false }
    ]
  },
  {
    question: "Which is used for web page interactivity?",
    answers: [
      { text: "Python", correct: false },
      { text: "Java", correct: false },
      { text: "JavaScript", correct: true },
      { text: "C++", correct: false }
    ]
  },
  {
    question: "Which tag is used for images in HTML?",
    answers: [
      { text: "<img>", correct: true },
      { text: "<image>", correct: false },
      { text: "<pic>", correct: false },
      { text: "<src>", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option-btn");
const nextButton = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const questionBox = document.getElementById("question-box");
const scoreElement = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  resetState();

  let currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;

  optionButtons.forEach((button, index) => {
    button.innerText = currentQuestion.answers[index].text;
    button.onclick = () => selectAnswer(button, currentQuestion.answers[index].correct);
  });
}

function resetState() {
  nextButton.style.display = "none";

  optionButtons.forEach(button => {
    button.disabled = false;
    button.classList.remove("correct", "wrong");
  });
}

function selectAnswer(button, correct) {
  if(correct){
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
  }

  optionButtons.forEach(btn => btn.disabled = true);

  nextButton.style.display = "inline-block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;

  if(currentQuestionIndex < questions.length){
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionBox.classList.add("hide");
  resultBox.classList.remove("hide");

  scoreElement.innerText = `${score} / ${questions.length}`;
}

function restartQuiz() {
  resultBox.classList.add("hide");
  questionBox.classList.remove("hide");
  startQuiz();
}

startQuiz();