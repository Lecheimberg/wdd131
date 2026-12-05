// Lessons page: list lessons, filter by level and show overall progress

const lessonsContainer = document.querySelector("#lessons");
const progressText = document.querySelector("#progress");
const progressBar = document.querySelector("#progress-bar");
const filterButtons = document.querySelectorAll(".filter-button");

function getStartingLevel() {
  const level = new URLSearchParams(window.location.search).get("level");
  return levelNames[level] ? level : "all";
}

function updateProgress() {
  const total = lessons.length;
  const done = getCompleted().length;
  progressBar.value = done;
  progressBar.max = total;

  if (done === 0) {
    progressText.innerHTML = `You have not completed any lessons yet. Start with the Basics!`;
  } else if (done === total) {
    progressText.innerHTML = `You completed all ${total} lessons. <a href="certificate.html">Get your certificate &rarr;</a>`;
  } else {
    progressText.innerHTML = `You have completed ${done} of ${total} lessons. Finish all of them to earn your certificate.`;
  }
}

function createLessonCard(lesson, number) {
  const isDone = getCompleted().includes(lesson.id);
  const card = document.createElement("article");
  card.className = `lesson-card${isDone ? ` done` : ``}`;

  card.innerHTML = `
    <div class="lesson-meta">
      <span>${String(number).padStart(2, "0")} &middot; ${levelNames[lesson.level]}</span>
      <span>${lesson.minutes} min</span>
    </div>
    <h3>${lesson.title}</h3>
    <p>${lesson.summary}</p>
    <a href="lesson.html?id=${lesson.id}" class="lesson-link">${isDone ? `Completed ✓ Review lesson` : `Start lesson &rarr;`}</a>`;

  return card;
}

function displayLessons(level) {
  lessonsContainer.innerHTML = ``;

  lessons.forEach((lesson, index) => {
    if (level === "all" || lesson.level === level) {
      lessonsContainer.appendChild(createLessonCard(lesson, index + 1));
    }
  });

  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", `${button.dataset.level === level}`);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => displayLessons(button.dataset.level));
});

displayLessons(getStartingLevel());
updateProgress();
