// Single lesson page: show the full lesson and a quiz that marks it complete

const lessonArea = document.querySelector("#lesson");

function findLesson() {
  const id = new URLSearchParams(window.location.search).get("id");
  return lessons.find((lesson) => lesson.id === id) || lessons[0];
}

function buildQuiz(lesson) {
  return lesson.quiz.map((item, qIndex) => `
    <fieldset class="question">
      <legend>${qIndex + 1}. ${item.question}</legend>
      ${item.options.map((option, oIndex) => `
        <div class="choice">
          <input type="radio" id="q${qIndex}-o${oIndex}" name="q${qIndex}" value="${oIndex}" required>
          <label for="q${qIndex}-o${oIndex}">${option}</label>
        </div>`).join("")}
      <p class="feedback" id="feedback-${qIndex}" aria-live="polite"></p>
    </fieldset>`).join("");
}

function renderLesson(lesson) {
  const position = lessons.indexOf(lesson);
  const previous = lessons[position - 1];
  const next = lessons[position + 1];
  const isDone = getCompleted().includes(lesson.id);

  document.title = `${lesson.title} | Neural Path`;

  lessonArea.innerHTML = `
    <div class="page-intro">
      <p class="eyebrow">Lesson ${position + 1} of ${lessons.length} &middot; ${levelNames[lesson.level]} &middot; ${lesson.minutes} min</p>
      <h1>${lesson.title}</h1>
      <p>${lesson.summary}</p>
    </div>

    <div class="lesson-layout">
      <div class="lesson-body">
        ${lesson.body.map((paragraph) => `<p>${paragraph}</p>`).join("")}
      </div>
      <aside class="key-points">
        <h2>Key points</h2>
        <ul>${lesson.points.map((point) => `<li>${point}</li>`).join("")}</ul>
      </aside>
    </div>

    <section class="quiz">
      <p class="eyebrow">Check your understanding</p>
      <h2>Lesson quiz</h2>
      <p>Answer all ${lesson.quiz.length} questions correctly to complete this lesson.</p>
      <form id="quiz-form">
        ${buildQuiz(lesson)}
        <button type="submit" class="button">Check answers</button>
      </form>
      <p id="quiz-result" class="quiz-result" aria-live="polite">${isDone ? `You already completed this lesson.` : ``}</p>
    </section>

    <nav class="lesson-nav" aria-label="Lesson navigation">
      ${previous ? `<a href="lesson.html?id=${previous.id}">&larr; ${previous.title}</a>` : `<a href="lessons.html">&larr; All lessons</a>`}
      ${next ? `<a href="lesson.html?id=${next.id}">${next.title} &rarr;</a>` : `<a href="certificate.html">Your certificate &rarr;</a>`}
    </nav>`;

  document.querySelector("#quiz-form").addEventListener("submit", (event) => checkQuiz(event, lesson));
}

function checkQuiz(event, lesson) {
  event.preventDefault();
  const form = event.target;
  let correct = 0;

  lesson.quiz.forEach((item, qIndex) => {
    const chosen = Number(form.elements[`q${qIndex}`].value);
    const feedback = document.querySelector(`#feedback-${qIndex}`);

    if (chosen === item.answer) {
      correct++;
      feedback.className = `feedback right`;
      feedback.textContent = `Correct. ${item.explain}`;
    } else {
      feedback.className = `feedback wrong`;
      feedback.textContent = `Not quite. Read the lesson again and try once more.`;
    }
  });

  const result = document.querySelector("#quiz-result");

  if (correct === lesson.quiz.length) {
    const completed = getCompleted();
    if (!completed.includes(lesson.id)) {
      completed.push(lesson.id);
      saveCompleted(completed);
    }
    result.textContent = `${correct} of ${lesson.quiz.length} correct. Lesson complete! (${completed.length} of ${lessons.length} lessons done)`;
  } else {
    result.textContent = `${correct} of ${lesson.quiz.length} correct. Fix the highlighted answers and check again.`;
  }
}

renderLesson(findLesson());
