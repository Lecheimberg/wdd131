// Sign-up page: build the starting-level options from an array of objects

const levels = [
  { value: "basics", label: "Basics – I am new to AI" },
  { value: "intermediate", label: "Intermediate – I know the basics" },
  { value: "advanced", label: "Advanced – I want to understand LLMs" }
];

function buildLevelOptions() {
  const levelSelect = document.querySelector("#level");

  levels.forEach((level) => {
    const option = document.createElement("option");
    option.value = `${level.value}`;
    option.textContent = `${level.label}`;
    levelSelect.appendChild(option);
  });
}

buildLevelOptions();
