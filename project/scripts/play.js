// Playground: four small interactive tools that turn lesson ideas into experiments

/* ---------- 1. Neuron simulator ---------- */
const neuronInputs = ["x1", "x2", "w1", "w2", "bias"].map((id) => document.querySelector(`#${id}`));

function sigmoid(value) {
  return 1 / (1 + Math.exp(-value));
}

function neuronOutput(x1, x2, w1, w2, bias) {
  return sigmoid(x1 * w1 + x2 * w2 + bias);
}

function updateNeuron() {
  const [x1, x2, w1, w2, bias] = neuronInputs.map((input) => Number(input.value));
  neuronInputs.forEach((input) => {
    document.querySelector(`#${input.id}-value`).textContent = `${Number(input.value).toFixed(1)}`;
  });

  const sum = x1 * w1 + x2 * w2 + bias;
  const output = sigmoid(sum);
  const fires = output >= 0.5;

  document.querySelector("#neuron-sum").textContent = `${x1.toFixed(1)} × ${w1.toFixed(1)} + ${x2.toFixed(1)} × ${w2.toFixed(1)} + ${bias.toFixed(1)} = ${sum.toFixed(2)}`;
  document.querySelector("#neuron-output").textContent = `${output.toFixed(3)}`;
  document.querySelector("#neuron-bar").style.width = `${(output * 100).toFixed(1)}%`;

  const status = document.querySelector("#neuron-status");
  status.textContent = fires ? `The neuron fires (output ≥ 0.5)` : `The neuron stays quiet (output < 0.5)`;
  status.className = `neuron-status${fires ? ` on` : ``}`;
}

function checkAndGate() {
  const [, , w1, w2, bias] = neuronInputs.map((input) => Number(input.value));
  const cases = [[0, 0, false], [0, 1, false], [1, 0, false], [1, 1, true]];
  const results = cases.map(([a, b, expected]) => ({ a, b, expected, fires: neuronOutput(a, b, w1, w2, bias) >= 0.5 }));
  const passed = results.every((row) => row.fires === row.expected);

  document.querySelector("#and-result").innerHTML = `
    <table class="truth-table">
      <thead><tr><th scope="col">x1</th><th scope="col">x2</th><th scope="col">Should fire?</th><th scope="col">Fires?</th></tr></thead>
      <tbody>
        ${results.map((row) => `<tr class="${row.fires === row.expected ? `ok` : `bad`}"><td>${row.a}</td><td>${row.b}</td><td>${row.expected ? `Yes` : `No`}</td><td>${row.fires ? `Yes` : `No`}</td></tr>`).join("")}
      </tbody>
    </table>
    <p class="game-message">${passed ? `Challenge solved! Your weights and bias make the neuron behave like an AND gate.` : `Not yet. Tip: keep both weights positive and make the bias negative enough that one input alone is not sufficient.`}</p>`;
}

neuronInputs.forEach((input) => input.addEventListener("input", updateNeuron));
document.querySelector("#and-check").addEventListener("click", checkAndGate);
updateNeuron();

/* ---------- 2. Tokenizer ---------- */
const tokenInput = document.querySelector("#token-input");
const commonWords = ["the", "a", "an", "is", "are", "and", "of", "to", "in", "it", "that", "for", "on", "with", "as", "was", "this", "by", "be", "at", "or", "from", "how", "what", "ai", "model", "data", "learn", "word"];

const prefixes = ["under", "over", "un", "re", "pre"];
const suffixes = ["ably", "ingly", "ing", "tion", "ment", "ness", "able", "ers", "er", "ed", "ly", "s"];

function splitWord(word) {
  const contraction = word.match(/^(.+?)(n't|'[a-z]+)$/i);
  if (contraction) {
    return [...splitWord(contraction[1]), contraction[2]];
  }
  if (word.length <= 5 || commonWords.includes(word.toLowerCase())) {
    return [word];
  }

  const pieces = [];
  let core = word;
  const prefix = prefixes.find((item) => core.toLowerCase().startsWith(item) && core.length - item.length >= 4);
  if (prefix) {
    pieces.push(core.slice(0, prefix.length));
    core = core.slice(prefix.length);
  }

  const endings = [];
  let suffix = suffixes.find((item) => core.toLowerCase().endsWith(item) && core.length - item.length >= 4);
  while (suffix && endings.length < 2) {
    endings.unshift(core.slice(core.length - suffix.length));
    core = core.slice(0, core.length - suffix.length);
    suffix = suffixes.find((item) => item !== "s" && core.toLowerCase().endsWith(item) && core.length - item.length >= 4);
  }

  if (core.length > 9) {
    const middle = Math.ceil(core.length / 2);
    pieces.push(core.slice(0, middle), core.slice(middle));
  } else {
    pieces.push(core);
  }
  return [...pieces, ...endings];
}

function tokenId(token) {
  return [...token].reduce((total, char) => (total * 31 + char.charCodeAt(0)) % 50000, 7);
}

function tokenize() {
  const text = tokenInput.value;
  const rough = text.match(/[A-Za-zÀ-ÿ]+(?:'[a-z]+)?|\d+|[^\sA-Za-zÀ-ÿ\d]/g) || [];
  const tokens = rough.flatMap(splitWord);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  document.querySelector("#token-chips").innerHTML = tokens
    .map((token, index) => `<span class="chip chip-${index % 4}" title="Token ID ${tokenId(token)}">${token}</span>`)
    .join("");
  document.querySelector("#token-stats").textContent = tokens.length === 0
    ? `Type something to see its tokens.`
    : `${words} words → ${tokens.length} tokens (about ${(tokens.length / Math.max(words, 1)).toFixed(2)} tokens per word). Hover a token to see its example ID.`;
}

tokenInput.addEventListener("input", tokenize);
tokenize();

/* ---------- 3. Gradient descent game ---------- */
const lossSvg = document.querySelector("#loss-curve");
const ball = document.querySelector("#ball");
const rateSelect = document.querySelector("#learning-rate");
const descentInfo = document.querySelector("#descent-info");
const stepButton = document.querySelector("#step-button");
const descent = { x: -4, steps: 0 };

function loss(x) {
  return (x - 3) ** 2 + 1;
}

function toScreen(x, y) {
  return { sx: 30 + (x + 5) * 34, sy: 210 - y * 2.6 };
}

function drawCurve() {
  const points = [];
  for (let x = -5; x <= 11; x += 0.25) {
    const { sx, sy } = toScreen(x, loss(x));
    points.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
  }
  lossSvg.querySelector("#curve").setAttribute("points", points.join(" "));
}

function drawBall() {
  const y = loss(descent.x);
  const { sx, sy } = toScreen(Math.max(-5, Math.min(11, descent.x)), Math.min(y, 80));
  ball.setAttribute("cx", `${sx}`);
  ball.setAttribute("cy", `${sy}`);

  let message = `Step ${descent.steps}: weight = ${descent.x.toFixed(3)}, loss = ${y.toFixed(3)}.`;
  if (y < 1.01) {
    message = `${message} You reached the bottom of the valley in ${descent.steps} steps! Press Reset to try another learning rate.`;
    stepButton.disabled = true;
    const best = Number(localStorage.getItem("np-descent-best")) || Infinity;
    if (descent.steps < best) {
      localStorage.setItem("np-descent-best", `${descent.steps}`);
    }
  } else if (y > 80) {
    message = `${message} The loss is exploding: the learning rate is too large.`;
  }
  const bestSaved = localStorage.getItem("np-descent-best");
  descentInfo.textContent = bestSaved ? `${message} Best: ${bestSaved} steps.` : message;
}

function takeStep() {
  const rate = Number(rateSelect.value);
  const gradient = 2 * (descent.x - 3);
  descent.x = descent.x - rate * gradient;
  descent.steps++;
  drawBall();
}

function resetDescent() {
  descent.x = -4;
  descent.steps = 0;
  stepButton.disabled = false;
  drawBall();
}

stepButton.addEventListener("click", takeStep);
document.querySelector("#reset-button").addEventListener("click", resetDescent);
rateSelect.addEventListener("change", resetDescent);
drawCurve();
drawBall();

/* ---------- 4. Next-word prediction game ---------- */
const rounds = [
  { prompt: "The cat sat on the", options: [["mat", 0.42], ["moon", 0.03], ["table", 0.21]] },
  { prompt: "Peanut butter and", options: [["jelly", 0.71], ["cheese", 0.04], ["bread", 0.09]] },
  { prompt: "Once upon a", options: [["time", 0.93], ["tree", 0.01], ["hill", 0.02]] },
  { prompt: "The capital of France is", options: [["Rome", 0.02], ["Paris", 0.88], ["London", 0.03]] },
  { prompt: "To train a neural network you need a lot of", options: [["data", 0.64], ["paint", 0.01], ["luck", 0.06]] },
  { prompt: "Thank you very", options: [["fast", 0.01], ["much", 0.94], ["well", 0.02]] }
];
const game = { round: 0, score: 0 };
const gameArea = document.querySelector("#word-game");

function showRound() {
  const current = rounds[game.round];
  gameArea.innerHTML = `
    <p class="game-progress">Round ${game.round + 1} of ${rounds.length} &middot; Score: ${game.score}</p>
    <p class="game-prompt">&ldquo;${current.prompt} ___&rdquo;</p>
    <div class="word-options">
      ${current.options.map(([word], index) => `<button type="button" class="filter-button" data-index="${index}">${word}</button>`).join("")}
    </div>
    <div id="word-result" aria-live="polite"></div>`;

  gameArea.querySelectorAll("[data-index]").forEach((button) => {
    button.addEventListener("click", () => answerRound(Number(button.dataset.index)));
  });
}

function answerRound(choice) {
  const current = rounds[game.round];
  const best = current.options.reduce((top, option, index) => (option[1] > current.options[top][1] ? index : top), 0);
  const correct = choice === best;
  if (correct) {
    game.score++;
  }

  gameArea.querySelectorAll("[data-index]").forEach((button) => {
    button.disabled = true;
  });

  document.querySelector("#word-result").innerHTML = `
    <p class="game-message">${correct ? `Yes! That is the word a language model would most likely pick.` : `A model would most likely pick "${current.options[best][0]}".`}</p>
    <div class="prob-bars">
      ${current.options.map(([word, probability]) => `
        <div class="prob-row">
          <span>${word}</span>
          <span class="prob-track"><span class="prob-fill" style="width: ${probability * 100}%"></span></span>
          <span>${Math.round(probability * 100)}%</span>
        </div>`).join("")}
    </div>
    <button type="button" class="button" id="next-round">${game.round + 1 < rounds.length ? `Next sentence` : `See my score`}</button>`;

  document.querySelector("#next-round").addEventListener("click", nextRound);
}

function nextRound() {
  game.round++;
  if (game.round < rounds.length) {
    showRound();
    return;
  }

  const best = Math.max(game.score, Number(localStorage.getItem("np-word-best")) || 0);
  localStorage.setItem("np-word-best", `${best}`);
  gameArea.innerHTML = `
    <p class="game-prompt">You scored ${game.score} of ${rounds.length}.</p>
    <p>Your best score: ${best} of ${rounds.length}. A real language model does exactly this, one token at a time, using probabilities learned from billions of sentences.</p>
    <button type="button" class="button" id="play-again">Play again</button>`;
  document.querySelector("#play-again").addEventListener("click", () => {
    game.round = 0;
    game.score = 0;
    showRound();
  });
}

showRound();
