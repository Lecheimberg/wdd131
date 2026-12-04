// Glossary page: show AI terms in alphabetical order and filter them as the user types

const terms = [
  { term: "Algorithm", definition: "A step-by-step set of instructions a computer follows to solve a problem or complete a task." },
  { term: "Artificial Intelligence (AI)", definition: "The field of building computer systems that perform tasks that normally require human intelligence." },
  { term: "Machine Learning", definition: "A part of AI in which programs learn patterns from data instead of following only hand-written rules." },
  { term: "Dataset", definition: "A collection of examples, such as images, text or numbers, used to train or test a model." },
  { term: "Model", definition: "The result of training: a mathematical system that takes an input and produces a prediction." },
  { term: "Neural Network", definition: "A model made of layers of connected units called neurons, loosely inspired by the brain." },
  { term: "Weight", definition: "A number inside a neural network that controls how strongly one neuron influences another. Training adjusts the weights." },
  { term: "Deep Learning", definition: "Machine learning with neural networks that have many layers." },
  { term: "Loss Function", definition: "A formula that measures how far a model's predictions are from the correct answers." },
  { term: "Gradient Descent", definition: "A method that changes a model's weights in small steps to reduce the loss." },
  { term: "Backpropagation", definition: "The technique used to calculate how much each weight contributed to the error so it can be corrected." },
  { term: "Overfitting", definition: "When a model memorizes its training data so closely that it performs poorly on new data." },
  { term: "Token", definition: "A small piece of text, such as a word or part of a word, that a language model reads and writes." },
  { term: "Embedding", definition: "A list of numbers that represents the meaning of a token, so that similar meanings are close together." },
  { term: "Attention", definition: "A mechanism that lets a model decide which other tokens are most important for understanding each token." },
  { term: "Transformer", definition: "The neural network architecture, introduced in 2017, that uses attention and powers modern language models." },
  { term: "Large Language Model (LLM)", definition: "A very large transformer trained on huge amounts of text to predict the next token, such as the models behind ChatGPT and Claude." },
  { term: "Fine-Tuning", definition: "Extra training on a smaller, focused dataset to adapt a pretrained model to a specific task or behavior." },
  { term: "Prompt", definition: "The instructions or question a user gives to an AI model." },
  { term: "Hallucination", definition: "When an AI model gives an answer that sounds confident and believable but is false." }
];

const glossaryList = document.querySelector("#glossary");
const searchInput = document.querySelector("#term-search");
const termCount = document.querySelector("#term-count");

const sortedTerms = [...terms].sort((a, b) => a.term.localeCompare(b.term));

function displayTerms(list) {
  glossaryList.innerHTML = list
    .map((item) => `<dt>${item.term}</dt><dd>${item.definition}</dd>`)
    .join("");

  if (list.length === 0) {
    termCount.textContent = `No terms match "${searchInput.value.trim()}". Try a different word.`;
    glossaryList.hidden = true;
  } else {
    termCount.textContent = `Showing ${list.length} of ${terms.length} terms.`;
    glossaryList.hidden = false;
  }
}

function filterTerms() {
  const query = searchInput.value.trim().toLowerCase();
  const matches = sortedTerms.filter((item) =>
    item.term.toLowerCase().includes(query) || item.definition.toLowerCase().includes(query)
  );
  displayTerms(matches);
}

searchInput.addEventListener("input", filterTerms);

displayTerms(sortedTerms);
