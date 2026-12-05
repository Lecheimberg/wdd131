// Home page: welcome back a learner who already signed up or started lessons

function showWelcome() {
  const welcome = document.querySelector("#welcome");
  const learnerName = localStorage.getItem("np-learner-name");
  const done = getCompleted().length;
  const total = lessons.length;

  if (done === total) {
    welcome.innerHTML = `${learnerName ? `Great work, ${learnerName}! ` : ``}You finished the whole course. <a href="certificate.html">View your certificate</a>.`;
  } else if (learnerName && done > 0) {
    welcome.textContent = `Welcome back, ${learnerName}! You have completed ${done} of ${total} lessons. Keep going!`;
  } else if (learnerName) {
    welcome.textContent = `Welcome back, ${learnerName}! Ready for your first lesson?`;
  } else if (done > 0) {
    welcome.textContent = `Welcome back! You have completed ${done} of ${total} lessons.`;
  }
}

showWelcome();
