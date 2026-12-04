// Home page: welcome back a learner who already signed up or started lessons

function showWelcome() {
  const welcome = document.querySelector("#welcome");
  const learnerName = localStorage.getItem("np-learner-name");
  const completed = JSON.parse(localStorage.getItem("np-completed")) || [];

  if (learnerName && completed.length > 0) {
    welcome.textContent = `Welcome back, ${learnerName}! You have completed ${completed.length} of 9 lessons. Keep going!`;
  } else if (learnerName) {
    welcome.textContent = `Welcome back, ${learnerName}! Ready for your first lesson?`;
  } else if (completed.length > 0) {
    welcome.textContent = `Welcome back! You have completed ${completed.length} of 9 lessons.`;
  }
}

showWelcome();
