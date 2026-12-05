// Course content shared by the lessons, lesson, certificate and home pages

const levelNames = {
  basics: "Basics",
  intermediate: "Intermediate",
  advanced: "Advanced"
};

const lessons = [
  {
    id: "what-is-ai",
    level: "basics",
    title: "What Is Artificial Intelligence?",
    minutes: 8,
    summary: "AI is the field of building computer systems that do tasks that normally need human intelligence, such as recognizing images, understanding language and making decisions.",
    body: [
      "Artificial intelligence (AI) is a broad field of computer science. Its goal is to build systems that can perform tasks we usually associate with human thinking: recognizing a face in a photo, understanding a spoken question, translating a sentence or deciding which move to make in a game.",
      "Traditional software follows rules that a programmer writes by hand: \"if the user clicks this button, open that window.\" Many AI systems work differently. Instead of being told every rule, they learn patterns from examples. That is why the same basic technique can be used to sort spam, recommend movies or detect disease in X-rays.",
      "Almost all AI in use today is narrow AI. A narrow system can be excellent at one task, such as playing chess or transcribing speech, but it cannot transfer that skill to a completely different problem. Artificial general intelligence (AGI), a system that could learn any intellectual task a person can, is still a research goal, and experts disagree about when, or whether, it will arrive.",
      "You will often hear the terms AI, machine learning and deep learning used as if they mean the same thing. They are nested ideas: AI is the whole field, machine learning is the part of AI that learns from data, and deep learning is the part of machine learning that uses large neural networks."
    ],
    points: [
      "AI systems perform tasks that normally require human intelligence.",
      "Almost all AI today is narrow: very good at one specific task.",
      "AI contains machine learning, which contains deep learning."
    ],
    quiz: [
      { question: "Which statement best describes most AI in use today?", options: ["It can learn any task a person can", "It is very good at one specific task", "It follows only hand-written rules"], answer: 1, explain: "Today's systems are narrow AI: excellent at one task, but unable to transfer that skill to unrelated problems." },
      { question: "How are AI, machine learning and deep learning related?", options: ["They are three unrelated fields", "Deep learning contains machine learning, which contains AI", "AI contains machine learning, which contains deep learning"], answer: 2, explain: "AI is the whole field. Machine learning is one part of it, and deep learning is one part of machine learning." },
      { question: "What makes many AI systems different from traditional software?", options: ["They learn patterns from examples", "They never make mistakes", "They do not need any data"], answer: 0, explain: "Instead of following only hand-written rules, machine learning systems find patterns in example data." }
    ]
  },
  {
    id: "learning-from-data",
    level: "basics",
    title: "How Machines Learn from Data",
    minutes: 10,
    summary: "A machine learning model finds patterns in many examples and uses those patterns to make predictions about new data it has never seen.",
    body: [
      "Imagine teaching a child to recognize cats. You do not explain the geometry of ears and whiskers; you point at many cats and say \"cat.\" Machine learning works in a similar way. A program is shown a large collection of examples, called a dataset, and gradually adjusts itself until it can tell the examples apart.",
      "The thing that learns is called a model. You can think of a model as a very flexible formula with many adjustable numbers. During training, the program compares the model's answers with the correct answers and nudges those numbers so the next answers are a little better. After thousands or millions of small corrections, the model captures the pattern.",
      "The real test comes after training. A good model makes accurate predictions on new data it has never seen. That is why data scientists keep part of their dataset aside, called the test set, and only use it at the end to check whether the model truly learned the pattern or simply memorized the examples.",
      "Data quality matters as much as the algorithm. If the examples are few, mislabeled or unbalanced, the model will learn the wrong lesson. A face-recognition system trained mostly on one group of people, for example, will perform worse on everyone else. This is one of the main sources of bias in AI."
    ],
    points: [
      "A dataset is the collection of examples a model learns from.",
      "Training repeatedly adjusts the model to reduce its mistakes.",
      "A test set checks whether the model works on new, unseen data."
    ],
    quiz: [
      { question: "What is a dataset?", options: ["The collection of examples a model learns from", "The final answer a model gives", "A type of computer chip"], answer: 0, explain: "A dataset is the set of examples, such as labeled photos or sentences, used for training and testing." },
      { question: "Why is part of the data kept aside as a test set?", options: ["To make training faster", "To check the model on data it has never seen", "To store the model's weights"], answer: 1, explain: "The test set shows whether the model learned a general pattern or only memorized the training examples." },
      { question: "What can happen if the training data is unbalanced?", options: ["The model becomes faster", "Nothing, the algorithm fixes it", "The model may be biased and perform worse for some groups"], answer: 2, explain: "A model learns whatever its data shows. Unbalanced data leads to biased, less accurate results for under-represented cases." }
    ]
  },
  {
    id: "types-of-learning",
    level: "basics",
    title: "Three Types of Machine Learning",
    minutes: 9,
    summary: "Machine learning is usually divided into supervised, unsupervised and reinforcement learning, depending on what kind of feedback the model receives.",
    body: [
      "Supervised learning is the most common type. Every training example comes with the correct answer, called a label. An email is labeled \"spam\" or \"not spam\"; a house listing is labeled with its sale price. The model learns to map inputs to labels so it can predict the label for new examples.",
      "Unsupervised learning uses data with no labels at all. The model's job is to discover structure on its own, such as groups of customers who buy similar products or unusual transactions that might be fraud. Nobody tells the model what the groups should be; it finds them by measuring how similar the examples are.",
      "Reinforcement learning works through trial and error. An agent takes actions in an environment and receives rewards or penalties. Over many attempts it learns a strategy that earns the most reward. This is how computers learned to play games like Go at a superhuman level, and it is also used to fine-tune chatbots using human feedback.",
      "Real systems often combine these approaches. Large language models, for example, are first trained on huge amounts of unlabeled text to predict the next word, then refined with labeled examples and reinforcement learning so their answers are more helpful."
    ],
    points: [
      "Supervised learning uses labeled examples.",
      "Unsupervised learning finds patterns in unlabeled data.",
      "Reinforcement learning learns from rewards through trial and error."
    ],
    quiz: [
      { question: "Emails marked \"spam\" or \"not spam\" are used to train a filter. Which type of learning is this?", options: ["Supervised learning", "Unsupervised learning", "Reinforcement learning"], answer: 0, explain: "Each email comes with a label, so this is supervised learning." },
      { question: "A store groups its customers by shopping habits without any predefined categories. Which type is this?", options: ["Supervised learning", "Unsupervised learning", "Reinforcement learning"], answer: 1, explain: "There are no labels, so the model discovers the groups itself: unsupervised learning." },
      { question: "What does a reinforcement learning agent learn from?", options: ["Labels written by experts", "Rewards and penalties for its actions", "A list of hand-written rules"], answer: 1, explain: "Reinforcement learning improves by trial and error, guided by rewards and penalties." }
    ]
  },
  {
    id: "neurons-and-layers",
    level: "intermediate",
    title: "Neurons, Layers and Weights",
    minutes: 12,
    summary: "A neural network is made of simple units called neurons. Each neuron multiplies its inputs by weights, adds a bias and passes the result through an activation function.",
    body: [
      "An artificial neuron is a tiny calculation. It receives a few numbers as input, multiplies each one by a weight, adds them together with an extra number called the bias, and then passes the total through an activation function. The weights decide how much each input matters; the bias shifts how easily the neuron \"fires.\"",
      "The activation function adds non-linearity. Without it, stacking many neurons would still produce a simple straight-line relationship, no matter how many layers you add. Common activation functions include the sigmoid, which squeezes any number into a value between 0 and 1, and ReLU, which outputs zero for negative numbers and passes positive numbers through unchanged.",
      "Neurons are organized in layers. The input layer receives the raw data, such as the pixels of an image. One or more hidden layers transform that data step by step, and the output layer produces the final answer, such as the probability that the image shows a cat. Each layer builds on the patterns detected by the layer before it.",
      "The weights and biases are the network's parameters, the numbers it learns during training. A small network might have a few hundred; today's large language models have billions. You can experiment with a single neuron in the Playground to see exactly how weights and bias change its output."
    ],
    points: [
      "Neuron output = activation(inputs × weights + bias).",
      "Activation functions let networks learn complex, non-linear patterns.",
      "Networks have input, hidden and output layers."
    ],
    quiz: [
      { question: "What does a weight control in an artificial neuron?", options: ["How much an input influences the output", "The color of the output", "How many layers the network has"], answer: 0, explain: "Each input is multiplied by a weight, so larger weights give that input more influence." },
      { question: "Why do neural networks need activation functions?", options: ["To store the training data", "To add non-linearity so they can learn complex patterns", "To make training slower"], answer: 1, explain: "Without non-linear activation functions, any number of layers would still behave like a single straight-line model." },
      { question: "Which layer produces the network's final answer?", options: ["The input layer", "A hidden layer", "The output layer"], answer: 2, explain: "The output layer turns the work of the hidden layers into the final prediction." }
    ]
  },
  {
    id: "training-a-network",
    level: "intermediate",
    title: "How a Neural Network Is Trained",
    minutes: 14,
    summary: "Training compares the network's predictions with the correct answers, measures the error with a loss function and nudges every weight to make that error smaller.",
    body: [
      "A new network starts with random weights, so its first predictions are essentially guesses. Training is the process of turning those guesses into useful answers. It happens in a loop: make a prediction, measure how wrong it is, adjust the weights, and repeat.",
      "The error is measured by a loss function, a formula that produces a single number: high when the predictions are bad, low when they are good. The whole goal of training is to make the loss as small as possible.",
      "To lower the loss, the network uses gradient descent. Picture the loss as a hilly landscape and the current weights as a ball on it. The gradient tells the ball which direction is downhill, and the learning rate decides how big a step to take. A learning rate that is too small makes training painfully slow; one that is too large makes the ball overshoot the valley and bounce around. You can try this yourself in the Playground.",
      "Backpropagation is the technique that computes the gradient efficiently. It works backward from the output layer, calculating how much each weight contributed to the error. One full pass through the training data is called an epoch, and training usually takes many epochs. Engineers watch the loss on a separate validation set to stop before the model starts overfitting, that is, memorizing the training data instead of learning general patterns."
    ],
    points: [
      "A loss function turns prediction errors into one number to minimize.",
      "Gradient descent moves the weights downhill on the loss surface.",
      "Backpropagation calculates how much each weight caused the error."
    ],
    quiz: [
      { question: "What does the loss function measure?", options: ["How fast the computer is", "How wrong the model's predictions are", "How many neurons the model has"], answer: 1, explain: "The loss is a single number that is high when predictions are bad and low when they are good." },
      { question: "What usually happens if the learning rate is far too large?", options: ["Training overshoots and may never settle", "Training becomes perfectly stable", "The model needs less data"], answer: 0, explain: "Big steps jump past the bottom of the valley, so the loss bounces around or even grows." },
      { question: "What is backpropagation used for?", options: ["Collecting more training data", "Calculating how much each weight contributed to the error", "Drawing the network on screen"], answer: 1, explain: "Backpropagation works backward through the layers to compute the gradient for every weight." }
    ]
  },
  {
    id: "deep-learning-everyday",
    level: "intermediate",
    title: "Deep Learning in Everyday Life",
    minutes: 10,
    summary: "Deep learning means using neural networks with many layers. It powers many tools people use every day, often without noticing.",
    body: [
      "\"Deep\" simply refers to the number of layers. Deep networks can learn a hierarchy of features: in an image model, early layers detect edges, middle layers detect shapes such as eyes or wheels, and later layers recognize whole objects. This layered understanding is what made deep learning so successful after about 2012, when faster hardware and larger datasets became available.",
      "Convolutional neural networks (CNNs) are designed for images. They scan small filters across a picture to find patterns wherever they appear. CNNs power phone camera features, photo search, medical image analysis and the vision systems in driver-assistance cars.",
      "Speech recognition converts the sound waves of your voice into text. Voice assistants, automatic captions and dictation tools all rely on deep networks trained on thousands of hours of recorded speech. Translation apps then use other networks to turn that text into another language.",
      "Recommendation systems decide which videos, songs or products you see next. They learn from the behavior of millions of users to predict what you are likely to enjoy. Because these systems shape what people watch and buy, how they are designed and what they optimize for has become an important ethical question."
    ],
    points: [
      "Deep networks learn features in layers, from simple to complex.",
      "CNNs specialize in images; other networks handle speech and text.",
      "Recommendation systems are deep learning you meet every day."
    ],
    quiz: [
      { question: "What does \"deep\" mean in deep learning?", options: ["The network has many layers", "The data is stored underground", "The model is hard to understand"], answer: 0, explain: "Deep learning uses neural networks with many layers stacked on top of each other." },
      { question: "Which kind of network is designed especially for images?", options: ["Convolutional neural network", "Recommendation network", "Spreadsheet network"], answer: 0, explain: "CNNs slide small filters across an image to find visual patterns." },
      { question: "In an image model, what do the early layers usually detect?", options: ["Whole objects such as cars", "Simple features such as edges", "The name of the photographer"], answer: 1, explain: "Early layers find simple features like edges; later layers combine them into shapes and objects." }
    ]
  },
  {
    id: "tokens-and-embeddings",
    level: "advanced",
    title: "Tokens and Embeddings",
    minutes: 12,
    summary: "Language models do not read words the way people do. Text is split into tokens, and each token is turned into a list of numbers called an embedding.",
    body: [
      "Computers work with numbers, not letters, so the first step for any language model is tokenization: splitting text into small pieces called tokens. A token can be a whole common word like \"the,\" part of a longer word like \"un\" and \"believable,\" or a single punctuation mark. In English, one token is roughly three quarters of a word on average.",
      "Each token is then mapped to an ID number from the model's vocabulary, which usually contains tens of thousands of possible tokens. Splitting rare words into smaller pieces lets the model handle words it has never seen before, names and even typos.",
      "Next, every token ID is converted into an embedding: a long list of numbers, often hundreds or thousands of them, that represents the token's meaning. Embeddings are learned during training. Tokens used in similar ways end up with similar embeddings, so \"king\" and \"queen\" sit closer together than \"king\" and \"banana.\"",
      "Models can only look at a limited number of tokens at once. This limit is called the context window. Everything you type, plus the model's reply, has to fit inside it. Try the tokenizer in the Playground to see how a sentence breaks into tokens."
    ],
    points: [
      "Tokenization splits text into tokens: words, word pieces or symbols.",
      "Embeddings are lists of numbers that capture meaning.",
      "The context window limits how many tokens a model can consider."
    ],
    quiz: [
      { question: "What is a token?", options: ["A small piece of text such as a word or part of a word", "A password used by the model", "A type of neural network layer"], answer: 0, explain: "Tokens are the small pieces of text a language model reads and writes." },
      { question: "What does an embedding represent?", options: ["The color of a word", "The meaning of a token as a list of numbers", "The number of letters in a word"], answer: 1, explain: "An embedding is a learned list of numbers; similar meanings produce similar embeddings." },
      { question: "What is the context window?", options: ["The screen where you type", "The limit on how many tokens a model can consider at once", "The time it takes to train a model"], answer: 1, explain: "Your prompt and the model's answer must fit within the context window." }
    ]
  },
  {
    id: "transformer-attention",
    level: "advanced",
    title: "The Transformer and Attention",
    minutes: 15,
    summary: "The transformer, introduced in the 2017 paper \"Attention Is All You Need,\" is the architecture behind modern language models. Its key idea is self-attention.",
    body: [
      "Before 2017, most language models read text one word at a time, in order. That made them slow to train and forgetful about words far back in a sentence. The transformer, introduced by researchers at Google in the paper \"Attention Is All You Need,\" changed that by letting the model look at all the tokens at once.",
      "The core idea is self-attention. For every token, the model asks: which other tokens in this text are most relevant to understanding me? In the sentence \"The animal didn't cross the street because it was too tired,\" attention helps the model connect \"it\" with \"animal\" rather than \"street.\" Each token gathers information from the tokens it pays the most attention to.",
      "Transformers use many attention heads in parallel, each able to focus on a different kind of relationship, such as grammar, meaning or position. Because all tokens are processed at the same time, transformers make excellent use of modern graphics processors and can be trained on enormous datasets.",
      "A transformer stacks dozens of these attention layers. Each layer refines the representation of every token using the context around it. By the final layer, the model has a rich understanding of the text, which it uses to predict the next token."
    ],
    points: [
      "Self-attention lets each token weigh the relevance of every other token.",
      "Multiple attention heads capture different relationships in parallel.",
      "Parallel processing made training on huge datasets practical."
    ],
    quiz: [
      { question: "What is the key idea of the transformer?", options: ["Reading one word at a time", "Self-attention between all tokens", "Using only images as input"], answer: 1, explain: "Self-attention lets every token look at every other token to understand context." },
      { question: "In \"The animal didn't cross the street because it was too tired,\" what does attention help the model do?", options: ["Link \"it\" to \"animal\"", "Count the number of words", "Translate the sentence into French"], answer: 0, explain: "Attention connects \"it\" with the word it refers to, \"animal.\"" },
      { question: "Why are transformers efficient to train?", options: ["They process all tokens in parallel", "They have no parameters", "They do not need data"], answer: 0, explain: "Processing tokens at the same time makes great use of graphics processors and huge datasets." }
    ]
  },
  {
    id: "how-llms-are-trained",
    level: "advanced",
    title: "How Large Language Models Are Trained",
    minutes: 16,
    summary: "An LLM is first pretrained to predict the next token on a huge amount of text, then fine-tuned so it follows instructions and gives helpful answers.",
    body: [
      "A large language model (LLM) is a very large transformer, often with billions of parameters. Its training happens in stages. The first and most expensive stage is pretraining: the model reads an enormous amount of text from books, websites and code, and learns one simple task, predicting the next token.",
      "Predicting the next token sounds simple, but doing it well requires learning grammar, facts about the world and even patterns of reasoning. After pretraining, the model can continue any text convincingly, but it is not yet a good assistant. Asked a question, it might reply with more questions instead of an answer.",
      "The second stage is fine-tuning. The model is trained on examples of good conversations, where instructions are followed helpfully. Many developers then use reinforcement learning from human feedback (RLHF): people compare pairs of answers, a reward model learns their preferences, and the LLM is tuned to produce answers people rate as more helpful, honest and safe.",
      "Because an LLM generates the most likely next tokens rather than looking facts up, it can sometimes produce confident answers that are simply wrong. These are called hallucinations. That is why it is important to verify important information and why many tools now connect models to search engines or documents. Try the next-word game in the Playground to experience prediction from the model's point of view."
    ],
    points: [
      "Pretraining teaches the model to predict the next token on huge text collections.",
      "Fine-tuning and RLHF turn a text predictor into a helpful assistant.",
      "LLMs can hallucinate, so important answers should be verified."
    ],
    quiz: [
      { question: "What task does an LLM learn during pretraining?", options: ["Predicting the next token", "Drawing pictures", "Sorting numbers"], answer: 0, explain: "Pretraining teaches the model to predict the next token across a huge amount of text." },
      { question: "What is the purpose of RLHF?", options: ["To make the model smaller", "To tune the model toward answers people find helpful and safe", "To delete the training data"], answer: 1, explain: "Human preferences train a reward model, which is then used to make the LLM's answers more helpful and safe." },
      { question: "What is a hallucination?", options: ["A confident answer that is false", "A picture created by the model", "A very long answer"], answer: 0, explain: "Because LLMs predict likely text, they can produce believable statements that are not true." }
    ]
  }
];

function getCompleted() {
  return JSON.parse(localStorage.getItem("np-completed")) || [];
}

function saveCompleted(list) {
  localStorage.setItem("np-completed", JSON.stringify(list));
}
