// Thank-you page: greet the learner by name and remember them with localStorage

const levelLinks = {
  basics: "Basics",
  intermediate: "Intermediate",
  advanced: "Advanced"
};

function showConfirmation() {
  const params = new URLSearchParams(window.location.search);
  const name = (params.get("fullname") || "").trim();
  const level = params.get("level");

  const title = document.querySelector("#thanks-title");
  const message = document.querySelector("#thanks-message");
  const countText = document.querySelector("#signup-count");

  if (name) {
    const firstName = name.split(" ")[0];
    title.textContent = `Thank you for signing up, ${firstName}!`;
    localStorage.setItem("np-learner-name", `${firstName}`);
  }

  if (levelLinks[level]) {
    message.textContent = `We suggest starting with the ${levelLinks[level]} lessons. You will receive an email when new lessons are published.`;
  }

  const signups = Number(localStorage.getItem("np-signups")) + 1;
  localStorage.setItem("np-signups", `${signups}`);
  countText.textContent = signups === 1
    ? `This is your first sign-up on this device.`
    : `You have signed up ${signups} times on this device.`;
}

showConfirmation();
