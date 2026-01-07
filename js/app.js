const questionText = document.querySelector(".questionForm");
const responseList = document.querySelector(".responseList");
const targetNumber = document.querySelector(".targetNumber p");
const btnNext = document.querySelector(".buttonRight");
const btnPrev = document.querySelector(".buttonLeft");
function loadQuestion() {
  const q = questions[currentQuestion];

  questionText.textContent = q.question;
  targetNumber.textContent = currentQuestion + 1;
  responseList.innerHTML = "";

  q.choices.forEach((choice, index) => {
    const div = document.createElement("div");
    div.className = "response";
    div.textContent = choice;

    if (userAnswers[currentQuestion] === index) {
      div.style.backgroundColor = "#dbeafe";
    }

    div.addEventListener("click", () => {
      userAnswers[currentQuestion] = index;
      loadQuestion();
    });

    responseList.appendChild(div);
  });

  btnNext.querySelector("p").textContent =
    currentQuestion === questions.length - 1 ? "Valider" : "Question suivante";
}
btnNext.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResult();
  }
});
btnPrev.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
});
function showResult() {
  let score = 0;

  questions.forEach((q, i) => {
    if (userAnswers[i] === q.correct) score++;
  });

  document.body.innerHTML = `
    <div class="formPlace">
      <h2>Votre score : ${score} / 10</h2>
      ${questions.map((q, i) => {
    if (userAnswers[i] !== q.correct) {
      return `
            <p><strong>Question ${i + 1} :</strong> ${q.question}</p>
            <p style="color:red">Votre réponse : ${q.choices[userAnswers[i]] || "Aucune"}</p>
            <p style="color:green">Bonne réponse : ${q.choices[q.correct]}</p>
            <p><em>${q.explanation}</em></p>
            <hr>
          `;
    }
    return "";
  }).join("")}
    </div>
  `;
}
