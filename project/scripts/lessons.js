// Lessons page: build lesson cards, filter them by level and save progress

const lessons = [
  {
    id: "what-is-ai",
    level: "basics",
    title: "What Is Artificial Intelligence?",
    minutes: 8,
    summary: "Artificial intelligence (AI) is the field of building computer systems that do tasks that normally need human intelligence, such as recognizing images, understanding language and making decisions.",
    points: [
      "Almost all AI in use today is narrow AI: it is very good at one task, like translating text or spotting spam.",
      "General AI, a system that can learn any task a person can, does not exist yet.",
      "AI is a broad field; machine learning is the part of it that learns from data."
    ]
  },
  {
    id: "learning-from-data",
    level: "basics",
    title: "How Machines Learn from Data",
    minutes: 10,
    summary: "Instead of a programmer writing every rule by hand, a machine learning model finds patterns in many examples and uses those patterns to make predictions about new data.",
    points: [
      "A dataset is the collection of examples the model learns from.",
      "Training is the process of adjusting the model until its predictions match the examples well.",
      "A model is only as good as its data: missing or biased data leads to poor or unfair results."
    ]
  },
  {
    id: "types-of-learning",
    level: "basics",
    title: "Three Types of Machine Learning",
    minutes: 9,
    summary: "Machine learning is usually divided into supervised, unsupervised and reinforcement learning, depending on what kind of feedback the model receives.",
    points: [
      "Supervised learning uses labeled examples, such as emails marked \"spam\" or \"not spam.\"",
      "Unsupervised learning finds groups and patterns in data that has no labels.",
      "Reinforcement learning learns by trial and error, earning rewards for good actions."
    ]
  },
  {
    id: "neurons-and-layers",
    level: "intermediate",
    title: "Neurons, Layers and Weights",
    minutes: 12,
    summary: "A neural network is made of simple units called neurons. Each neuron multiplies its inputs by weights, adds them up with a bias and passes the result through an activation function.",
    points: [
      "Neurons are arranged in layers: an input layer, one or more hidden layers and an output layer.",
      "Weights are the numbers the network learns; a large model can have billions of them.",
      "Activation functions add non-linearity, which lets the network learn complex patterns."
    ]
  },
  {
    id: "training-a-network",
    level: "intermediate",
    title: "How a Neural Network Is Trained",
    minutes: 14,
    summary: "Training compares the network's predictions with the correct answers, measures the error with a loss function and then nudges every weight to make that error smaller.",
    points: [
      "Backpropagation calculates how much each weight contributed to the error.",
      "Gradient descent updates the weights in small steps in the direction that lowers the loss.",
      "One full pass through the training data is called an epoch; training usually takes many epochs."
    ]
  },
  {
    id: "deep-learning-everyday",
    level: "intermediate",
    title: "Deep Learning in Everyday Life",
    minutes: 10,
    summary: "Deep learning means using neural networks with many layers. It powers many tools people use every day without noticing.",
    points: [
      "Convolutional neural networks recognize faces and objects in photos.",
      "Speech recognition turns your voice into text in phone assistants and captions.",
      "Recommendation systems suggest videos, songs and products based on past behavior."
    ]
  },
  {
    id: "tokens-and-embeddings",
    level: "advanced",
    title: "Tokens and Embeddings",
    minutes: 12,
    summary: "Language models do not read words the way people do. Text is split into tokens, and each token is turned into a list of numbers called an embedding.",
    points: [
      "A token can be a whole word, part of a word or a punctuation mark.",
      "Embeddings place tokens with similar meanings close together in a mathematical space.",
      "Models have a context window: a limit on how many tokens they can consider at once."
    ]
  },
  {
    id: "transformer-attention",
    level: "advanced",
    title: "The Transformer and Attention",
    minutes: 15,
    summary: "The transformer, introduced in the 2017 paper \"Attention Is All You Need,\" is the architecture behind modern language models. Its key idea is self-attention.",
    points: [
      "Self-attention lets every token weigh how relevant every other token is to its meaning.",
      "Transformers process all tokens in parallel, which makes training on huge datasets practical.",
      "Many transformer layers are stacked so the model can build up deeper understanding."
    ]
  },
  {
    id: "how-llms-are-trained",
    level: "advanced",
    title: "How Large Language Models Are Trained",
    minutes: 16,
    summary: "A large language model (LLM) is first pretrained to predict the next token on a huge amount of text, then fine-tuned so it follows instructions and gives helpful answers.",
    points: [
      "Pretraining teaches grammar, facts and reasoning patterns by predicting the next token billions of times.",
      "Fine-tuning with human feedback teaches the model to be helpful, honest and safe.",
      "Because LLMs predict likely text, they can sometimes \"hallucinate\" answers that sound right but are wrong."
    ]
  }
];

const levelNames = {
  basics: "Basics",
  intermediate: "Intermediate",
  advanced: "Advanced"
};

const lessonsContainer = document.querySelector("#lessons");
const progressText = document.querySelector("#progress");
const filterButtons = document.querySelectorAll(".filter-button");

let completed = JSON.parse(localStorage.getItem("np-completed")) || [];
let currentLevel = "all";

function getStartingLevel() {
  const level = new URLSearchParams(window.location.search).get("level");
  return levelNames[level] ? level : "all";
}

function updateProgress() {
  const total = lessons.length;
  const done = completed.length;

  if (done === 0) {
    progressText.textContent = `You have not completed any lessons yet. Start with the Basics!`;
  } else if (done === total) {
    progressText.textContent = `Congratulations! You have completed all ${total} lessons.`;
  } else {
    progressText.textContent = `You have completed ${done} of ${total} lessons.`;
  }
}

function createLessonCard(lesson) {
  const isDone = completed.includes(lesson.id);
  const card = document.createElement("article");
  card.className = `card lesson-card${isDone ? ` done` : ``}`;

  card.innerHTML = `
    <div class="lesson-meta">
      <span class="badge">${levelNames[lesson.level]}</span>
      <span>${lesson.minutes} min read</span>
    </div>
    <h3>${lesson.title}</h3>
    <p>${lesson.summary}</p>
    <ul>
      ${lesson.points.map((point) => `<li>${point}</li>`).join("")}
    </ul>
    <button type="button" class="button" aria-pressed="${isDone}">
      ${isDone ? `Completed ✓` : `Mark as Complete`}
    </button>`;

  card.querySelector("button").addEventListener("click", () => toggleComplete(lesson.id));
  return card;
}

function displayLessons(level) {
  currentLevel = level;
  const visible = level === "all" ? lessons : lessons.filter((lesson) => lesson.level === level);

  lessonsContainer.innerHTML = ``;
  visible.forEach((lesson) => lessonsContainer.appendChild(createLessonCard(lesson)));

  filterButtons.forEach((button) => {
    const isSelected = button.dataset.level === level;
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", `${isSelected}`);
  });

  updateProgress();
}

function toggleComplete(lessonId) {
  if (completed.includes(lessonId)) {
    completed = completed.filter((id) => id !== lessonId);
  } else {
    completed.push(lessonId);
  }

  localStorage.setItem("np-completed", JSON.stringify(completed));
  displayLessons(currentLevel);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => displayLessons(button.dataset.level));
});

displayLessons(getStartingLevel());
