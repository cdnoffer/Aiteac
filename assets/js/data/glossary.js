// Searchable glossary. `notation` values are TeX source without delimiters.
export const GLOSSARY = [
  {
    term: 'Artificial Intelligence',
    category: 'Core concepts',
    definition:
      'The field of computer science concerned with building systems that perform tasks associated with intelligent behaviour, such as reasoning, learning, perception, language and decision-making.',
    simple: 'The science of making computers do things that normally require human intelligence.',
    notation: '',
    related: ['Machine Learning', 'Turing Test', 'Narrow AI', 'Artificial General Intelligence'],
    lesson: 1,
  },
  {
    term: 'Algorithm',
    category: 'Core concepts',
    definition:
      'A finite, unambiguous sequence of steps for solving a problem or performing a computation. An algorithm takes inputs and produces outputs, and its behaviour can be analysed mathematically.',
    simple: 'A precise recipe that a computer can follow.',
    notation: '',
    related: ['Machine Learning', 'Gradient Descent', 'Model'],
    lesson: 2,
  },
  {
    term: 'Turing Test',
    category: 'Core concepts',
    definition:
      'The “imitation game” proposed by Alan Turing in 1950. A human interrogator communicates by text with a hidden human and a hidden machine; if the interrogator cannot reliably distinguish them, the machine is said to pass.',
    simple: 'A conversation test: if you cannot tell whether you are texting a person or a machine, the machine passes.',
    notation: '',
    related: ['Artificial Intelligence', 'Large Language Model'],
    lesson: 1,
  },
  {
    term: 'Symbolic AI',
    category: 'History & practice',
    definition:
      'An approach to AI that represents knowledge explicitly as symbols, logical statements and rules, then manipulates them with search and inference. Expert systems are a classic example.',
    simple: 'Teaching a computer with written facts and if–then rules.',
    notation: '',
    related: ['Expert System', 'Connectionism', 'AI Winter'],
    lesson: 1,
  },
  {
    term: 'Connectionism',
    category: 'History & practice',
    definition:
      'The research tradition that models intelligence using networks of simple, interconnected units whose strengths are adjusted through learning, inspired by the nervous system.',
    simple: 'Building intelligence from many simple connected “neurons” that learn by changing their connections.',
    notation: '',
    related: ['Neural Network', 'Perceptron', 'Deep Learning'],
    lesson: 1,
  },
  {
    term: 'AI Winter',
    category: 'History & practice',
    definition:
      'A period of reduced funding, investment and confidence in AI research after inflated expectations were not met. The two most cited periods are roughly 1974–1980 and 1987–1993.',
    simple: 'A “cold” period when promises about AI outran results, so money and interest dried up.',
    notation: '',
    related: ['Expert System', 'Symbolic AI', 'Connectionism'],
    lesson: 1,
  },
  {
    term: 'Narrow AI',
    category: 'Core concepts',
    definition:
      'An AI system designed for a specific task or limited set of tasks, such as translation, image recognition or game playing. Almost all deployed AI systems today are narrow AI.',
    simple: 'AI that is excellent at one job but cannot generalise to unrelated jobs.',
    notation: '',
    related: ['Artificial General Intelligence', 'Artificial Intelligence'],
    lesson: 1,
  },
  {
    term: 'Artificial General Intelligence',
    category: 'Core concepts',
    definition:
      'A hypothetical system that can learn and perform well across a wide range of cognitive tasks, comparable to or beyond human flexibility. No system today is known to meet this standard; it lacks a single agreed operational definition.',
    simple: 'A machine that could learn almost any mental task, not just one narrow job.',
    notation: '',
    related: ['Narrow AI', 'Generalisation', 'Artificial Intelligence'],
    lesson: 10,
  },
  {
    term: 'Machine Learning',
    category: 'Core concepts',
    definition:
      'A branch of AI in which a program improves its performance on a task by finding patterns in data, rather than by having every rule written explicitly by a programmer.',
    simple: 'Computers learning from examples instead of being given every rule.',
    notation: String.raw`\hat{y} = f_\theta(x)`,
    related: ['Training Data', 'Model', 'Parameter', 'Regression', 'Classification'],
    lesson: 3,
  },
  {
    term: 'Model',
    category: 'Learning',
    definition:
      'A mathematical rule or function that maps inputs to predictions. In machine learning, a model has adjustable parameters and is fitted to data by an algorithm.',
    simple: 'The “rule” the computer has learned, such as a line that predicts a value from an input.',
    notation: String.raw`\hat{y} = f_\theta(x)`,
    related: ['Parameter', 'Training Data', 'Prediction', 'Loss Function'],
    lesson: 3,
  },
  {
    term: 'Training Data',
    category: 'Learning',
    definition:
      'The collection of examples used to adjust a model’s parameters. Each example usually contains an input (and, in supervised learning, a target label or value).',
    simple: 'The examples the computer learns from.',
    notation: String.raw`\{(x_i, y_i)\}_{i=1}^{n}`,
    related: ['Label', 'Feature', 'Model', 'Overfitting'],
    lesson: 4,
  },
  {
    term: 'Feature',
    category: 'Learning',
    definition:
      'A measurable property of an input used by a model, such as a house’s floor area, a pixel’s brightness or the position of a word in a sentence.',
    simple: 'One piece of information about an example, like its size or colour.',
    notation: String.raw`x = [x_1, x_2, \ldots, x_d]`,
    related: ['Label', 'Vector', 'Model'],
    lesson: 3,
  },
  {
    term: 'Label',
    category: 'Learning',
    definition:
      'The known target or “correct answer” attached to a training example, for example “cat” for an image or a price for a house.',
    simple: 'The answer we want the model to learn to predict.',
    notation: String.raw`y_i`,
    related: ['Feature', 'Supervised Learning', 'Classification'],
    lesson: 3,
  },
  {
    term: 'Parameter',
    category: 'Learning',
    definition:
      'A number inside a model that is learned from data during training, such as a weight or a bias. Large language models have billions of parameters.',
    simple: 'A setting the computer adjusts while it learns.',
    notation: String.raw`\theta`,
    related: ['Model', 'Weight', 'Bias', 'Hyperparameter'],
    lesson: 4,
  },
  {
    term: 'Hyperparameter',
    category: 'Learning',
    definition:
      'A setting chosen before or during training that controls how the learning algorithm works, such as the learning rate, number of layers or K in K-nearest neighbours. It is not learned by the standard training update.',
    simple: 'A setting we choose about how the model learns, rather than one the model learns itself.',
    notation: String.raw`\alpha,\; K,\; \text{number of layers}`,
    related: ['Parameter', 'Learning Rate', 'K-Nearest Neighbours'],
    lesson: 4,
  },
  {
    term: 'Prediction',
    category: 'Learning',
    definition:
      'The output a model produces for a given input. It is often written with a “hat”, such as ŷ, to distinguish an estimated value from the true value y.',
    simple: 'The model’s guess.',
    notation: String.raw`\hat{y}`,
    related: ['Model', 'Loss Function', 'Regression'],
    lesson: 3,
  },
  {
    term: 'Regression',
    category: 'Learning',
    definition:
      'A machine-learning task where the output is a continuous number, such as predicting a house price or temperature. Linear regression fits a straight line to data.',
    simple: 'Predicting a number on a continuous scale.',
    notation: String.raw`\hat{y} = wx + b`,
    related: ['Classification', 'Linear Regression', 'Mean Squared Error'],
    lesson: 3,
  },
  {
    term: 'Classification',
    category: 'Learning',
    definition:
      'A machine-learning task where the output is a category, such as “spam” or “not spam”, or one of several species. K-nearest neighbours is a simple classification algorithm.',
    simple: 'Sorting something into one of a set of categories.',
    notation: String.raw`\hat{y} \in \{1, 2, \ldots, C\}`,
    related: ['Regression', 'K-Nearest Neighbours', 'Supervised Learning'],
    lesson: 3,
  },
  {
    term: 'Supervised Learning',
    category: 'Learning',
    definition:
      'Learning from labelled examples, where the training data includes both inputs and the desired outputs. Regression and classification with labelled data are supervised tasks.',
    simple: 'Learning by studying examples that already have the correct answers written next to them.',
    notation: String.raw`\{(x_i, y_i)\}_{i=1}^{n}`,
    related: ['Label', 'Training Data', 'Classification', 'Regression'],
    lesson: 3,
  },
  {
    term: 'Unsupervised Learning',
    category: 'Learning',
    definition:
      'Learning from unlabelled data by discovering structure such as clusters, patterns or low-dimensional representations. There are no target answers during training.',
    simple: 'Finding patterns in data when nobody has supplied the “right answers”.',
    notation: String.raw`\{x_i\}_{i=1}^{n}`,
    related: ['Supervised Learning', 'Reinforcement Learning'],
    lesson: 7,
  },
  {
    term: 'Reinforcement Learning',
    category: 'Learning',
    definition:
      'Learning how to act by interacting with an environment and receiving rewards or penalties. The learner balances exploring new actions with using actions that already work well.',
    simple: 'Learning by trial and error, with rewards for good choices and penalties for bad ones.',
    notation: String.raw`a_t = \pi(s_t)`,
    related: ['Agent', 'Policy', 'Reward', 'Q-Learning', 'AlphaGo'],
    lesson: 7,
  },
  {
    term: 'Agent',
    category: 'Learning',
    definition:
      'The learner or decision-maker in reinforcement learning. At each step the agent observes the state of its environment, chooses an action and receives a reward.',
    simple: 'The part of an AI system that looks at the situation, chooses what to do and learns from the result.',
    notation: String.raw`a_t \sim \pi(\cdot \mid s_t)`,
    related: ['Reinforcement Learning', 'Policy', 'Reward'],
    lesson: 7,
  },
  {
    term: 'Policy',
    category: 'Learning',
    definition:
      'A rule or function that tells an agent which action to take in each state. In reinforcement learning, the goal is to learn a policy that maximises expected return.',
    simple: 'The agent’s strategy for deciding what to do next.',
    notation: String.raw`\pi(a \mid s)`,
    related: ['Reinforcement Learning', 'Agent', 'Q-Learning'],
    lesson: 7,
  },
  {
    term: 'Reward',
    category: 'Learning',
    definition:
      'A number the environment returns to an agent after an action, indicating how good or bad that step was. Rewards define the objective the agent learns to optimise.',
    simple: 'A score for a single step — a bonus for a good move or a penalty for a bad one.',
    notation: String.raw`r_{t+1} \in \mathbb{R}`,
    related: ['Reinforcement Learning', 'Q-Learning', 'Reward Hacking'],
    lesson: 7,
  },
  {
    term: 'Q-Learning',
    category: 'Learning',
    definition:
      'A reinforcement learning method that learns an action-value table Q(s,a) and updates each estimate toward the reward plus the discounted best value of the next state.',
    simple: 'A way for an agent to keep score of how good each action is in each situation and improve those scores from experience.',
    notation: String.raw`Q(s,a) \leftarrow Q(s,a) + \alpha\big[r + \gamma \max_{a'} Q(s',a') - Q(s,a)\big]`,
    related: ['Reinforcement Learning', 'Policy', 'Agent', 'Reward'],
    lesson: 7,
  },
  {
    term: 'Linear Regression',
    category: 'Learning',
    definition:
      'A model that predicts a numeric output as a linear function of one or more inputs. With one input it is a straight line: ŷ = wx + b.',
    simple: 'Drawing the best straight line through data so you can predict a value.',
    notation: String.raw`\hat{y} = wx + b`,
    related: ['Regression', 'Mean Squared Error', 'Gradient Descent'],
    lesson: 3,
  },
  {
    term: 'Mean Squared Error',
    category: 'Learning',
    definition:
      'A loss function that averages the squared differences between true values and predictions. Squaring makes all errors positive and penalises large errors more strongly.',
    simple: 'A way to score how wrong a model is: measure each miss, square it, then average.',
    notation: String.raw`\mathrm{MSE} = \frac{1}{n}\sum_{i=1}^{n}(y_i-\hat{y}_i)^2`,
    related: ['Loss Function', 'Linear Regression', 'Prediction'],
    lesson: 3,
  },
  {
    term: 'Loss Function',
    category: 'Learning',
    definition:
      'A mathematical function that measures how badly a model is performing on the training data. Training aims to adjust parameters to make the loss as small as possible.',
    simple: 'A numerical penalty for bad predictions. Lower is better.',
    notation: String.raw`J(\theta) = \frac{1}{n}\sum_{i=1}^{n} L\bigl(y_i, \hat{y}_i\bigr)`,
    related: ['Mean Squared Error', 'Gradient Descent', 'Parameter'],
    lesson: 4,
  },
  {
    term: 'Derivative',
    category: 'Mathematics',
    definition:
      'The instantaneous rate of change of a function with respect to its input. Geometrically, it is the gradient of the tangent line at a point.',
    simple: 'How steeply a function is changing at one particular point.',
    notation: String.raw`f'(x) = \frac{df}{dx} = \lim_{h \to 0}\frac{f(x+h)-f(x)}{h}`,
    related: ['Gradient', 'Partial Derivative', 'Gradient Descent'],
    lesson: 4,
  },
  {
    term: 'Partial Derivative',
    category: 'Mathematics',
    definition:
      'The derivative of a function of several variables with respect to one variable, while all the other variables are held constant.',
    simple: 'How much a quantity changes when you nudge just one of its input settings.',
    notation: String.raw`\frac{\partial f}{\partial x_i}`,
    related: ['Derivative', 'Gradient', 'Parameter'],
    lesson: 4,
  },
  {
    term: 'Gradient',
    category: 'Mathematics',
    definition:
      'The vector of partial derivatives of a function. It points in the direction in which the function increases most steeply.',
    simple: 'An arrow pointing “uphill” on a mathematical landscape.',
    notation: String.raw`\nabla J(\theta) = \left[\frac{\partial J}{\partial \theta_1}, \ldots, \frac{\partial J}{\partial \theta_d}\right]`,
    related: ['Derivative', 'Partial Derivative', 'Gradient Descent'],
    lesson: 4,
  },
  {
    term: 'Gradient Descent',
    category: 'Optimisation',
    definition:
      'An iterative optimisation algorithm that repeatedly moves parameters a small step in the direction opposite to the gradient, in order to reduce a loss function.',
    simple: 'Walking downhill on the error landscape, one small step at a time, until you reach a low point.',
    notation: String.raw`\theta_{\text{new}} = \theta_{\text{old}} - \alpha \nabla J(\theta)`,
    related: ['Gradient', 'Learning Rate', 'Loss Function'],
    lesson: 4,
  },
  {
    term: 'Learning Rate',
    category: 'Optimisation',
    definition:
      'A positive number, usually written α, that controls the size of each gradient-descent step. Too small and learning is slow; too large and the process can overshoot or diverge.',
    simple: 'How big a step the model takes downhill each time.',
    notation: String.raw`\alpha > 0`,
    related: ['Gradient Descent', 'Hyperparameter'],
    lesson: 4,
  },
  {
    term: 'Neural Network',
    category: 'Neural networks',
    definition:
      'A model built from layers of connected units. Each unit computes a weighted sum of its inputs plus a bias, then applies an activation function. Training adjusts the weights and biases.',
    simple: 'A network of simple mathematical “neurons” arranged in layers that work together to make a prediction.',
    notation: String.raw`a = f(Wx + b)`,
    related: ['Deep Learning', 'Perceptron', 'Hidden Layer', 'Forward Propagation'],
    lesson: 6,
  },
  {
    term: 'Perceptron',
    category: 'Neural networks',
    definition:
      'A single artificial neuron with adjustable weights and a threshold activation. Rosenblatt’s perceptron learning algorithm updates weights when it makes a classification error.',
    simple: 'The simplest artificial neuron: it multiplies inputs by weights, adds them up, and decides whether to “fire”.',
    notation: String.raw`y = \begin{cases} 1 & \text{if } \sum_i w_i x_i + b \ge 0 \\ 0 & \text{otherwise} \end{cases}`,
    related: ['Neural Network', 'Weight', 'Bias', 'Activation Function'],
    lesson: 5,
  },
  {
    term: 'Weight',
    category: 'Neural networks',
    definition:
      'A learned parameter that multiplies an input or another neuron’s output. The sign shows whether the input increases or decreases the unit’s activation, and the magnitude shows how strongly.',
    simple: 'How important one connection is: big weights mean a strong influence, negative weights mean opposition.',
    notation: String.raw`w_i`,
    related: ['Bias', 'Perceptron', 'Parameter', 'Neural Network'],
    lesson: 5,
  },
  {
    term: 'Bias',
    category: 'Neural networks',
    definition:
      'An adjustable number added to a weighted sum before the activation function. It shifts the unit’s response independently of its inputs.',
    simple: 'A baseline setting that lets a neuron fire more or less easily, even when its inputs are zero.',
    notation: String.raw`z = \sum_i w_i x_i + b`,
    related: ['Weight', 'Perceptron', 'Activation Function'],
    lesson: 5,
  },
  {
    term: 'Activation Function',
    category: 'Neural networks',
    definition:
      'A function applied to a neuron’s weighted sum to produce its output. Non-linear activation functions let networks represent curved and complex relationships; without them, stacked layers collapse into a single linear map.',
    simple: 'The rule that decides what output a neuron gives for a given total input.',
    notation: String.raw`a = f(z), \qquad z = \sum_i w_i x_i + b`,
    related: ['Sigmoid', 'ReLU', 'Step Function', 'Neural Network'],
    lesson: 5,
  },
  {
    term: 'Step Function',
    category: 'Neural networks',
    definition:
      'An activation function that outputs one value (often 0) below a threshold and another value (often 1) above it. It is the activation of the classic perceptron.',
    simple: 'A switch: off below the threshold, on above it.',
    notation: String.raw`f(z) = \begin{cases} 1 & z \ge 0 \\ 0 & z < 0 \end{cases}`,
    related: ['Perceptron', 'Sigmoid', 'ReLU'],
    lesson: 5,
  },
  {
    term: 'Sigmoid',
    category: 'Neural networks',
    definition:
      'A smooth S-shaped activation function, σ(z) = 1/(1 + e⁻ᶻ), that maps every real number into the interval (0, 1).',
    simple: 'A smooth “S” curve that squashes any input into a number between 0 and 1.',
    notation: String.raw`\sigma(z) = \frac{1}{1+e^{-z}}`,
    related: ['Activation Function', 'ReLU', 'Logistic Regression'],
    lesson: 5,
  },
  {
    term: 'ReLU',
    category: 'Neural networks',
    definition:
      'The rectified linear unit activation, f(z) = max(0, z). It outputs zero for negative inputs and the input itself for positive inputs. It is simple and helps train deep networks.',
    simple: 'A neuron that passes positive numbers through unchanged and blocks negative ones.',
    notation: String.raw`f(z) = \max(0, z)`,
    related: ['Activation Function', 'Sigmoid', 'Deep Learning'],
    lesson: 5,
  },
  {
    term: 'Hidden Layer',
    category: 'Neural networks',
    definition:
      'A layer of neurons between the input and output layers of a neural network. Hidden layers transform the input into intermediate representations.',
    simple: 'A middle layer of neurons that creates new ways of describing the input before the final answer.',
    notation: String.raw`h^{(1)} = f\bigl(W^{(1)}x + b^{(1)}\bigr)`,
    related: ['Neural Network', 'Deep Learning', 'Backpropagation'],
    lesson: 6,
  },
  {
    term: 'Forward Propagation',
    category: 'Neural networks',
    definition:
      'The process of passing an input through a neural network layer by layer to compute its output. Each layer applies a weighted sum, adds a bias and applies an activation function.',
    simple: 'Sending information forward through the network to get a prediction.',
    notation: String.raw`a^{(\ell)} = f\bigl(W^{(\ell)}a^{(\ell-1)} + b^{(\ell)}\bigr)`,
    related: ['Neural Network', 'Matrix Multiplication', 'Backpropagation'],
    lesson: 6,
  },
  {
    term: 'Backpropagation',
    category: 'Neural networks',
    definition:
      'An algorithm that applies the chain rule to compute how the loss depends on every weight in a neural network. Those gradients are then used by an optimiser such as gradient descent.',
    simple: 'Working backwards from the error to find out how much each weight was to blame, so it can be adjusted.',
    notation: String.raw`\frac{\partial J}{\partial w} = \frac{\partial J}{\partial a}\frac{\partial a}{\partial z}\frac{\partial z}{\partial w}`,
    related: ['Forward Propagation', 'Chain Rule', 'Gradient Descent'],
    lesson: 6,
  },
  {
    term: 'Deep Learning',
    category: 'Neural networks',
    definition:
      'Machine learning with neural networks that contain many layers, allowing the model to learn layered representations of data directly from raw inputs. It underpins modern speech, vision and language systems.',
    simple: 'Machine learning with neural networks that have many layers.',
    notation: '',
    related: ['Neural Network', 'Hidden Layer', 'Transformer'],
    lesson: 6,
  },
  {
    term: 'Overfitting',
    category: 'Learning',
    definition:
      'When a model learns the random noise and peculiarities of its training data so well that it performs worse on new, unseen data. Training error is low while test error is high.',
    simple: 'Memorising the practice questions instead of learning the subject, so you do badly on a new test.',
    notation: String.raw`J_{\text{train}} \ll J_{\text{test}}`,
    related: ['Underfitting', 'Generalisation', 'Model Complexity'],
    lesson: 9,
  },
  {
    term: 'Underfitting',
    category: 'Learning',
    definition:
      'When a model is too simple or insufficiently trained to capture the real pattern in the data, so both training and test error remain high.',
    simple: 'Using a rule that is too crude, so it gets both the practice questions and the real test wrong.',
    notation: String.raw`J_{\text{train}} \text{ high and } J_{\text{test}} \text{ high}`,
    related: ['Overfitting', 'Generalisation', 'Model Complexity'],
    lesson: 9,
  },
  {
    term: 'Generalisation',
    category: 'Learning',
    definition:
      'A model’s ability to make accurate predictions on new data drawn from the same kind of distribution as the training data, rather than only on the examples it was trained on.',
    simple: 'How well what the model learned works on situations it has never seen before.',
    notation: '',
    related: ['Overfitting', 'Underfitting', 'Training Data'],
    lesson: 9,
  },
  {
    term: 'Model Complexity',
    category: 'Learning',
    definition:
      'A measure of how flexible a model is — for example, the degree of a polynomial, the number of layers in a network or the number of neighbours K in KNN. More complexity can fit subtler patterns but also more noise.',
    simple: 'How flexible the model’s rule is allowed to be.',
    notation: '',
    related: ['Overfitting', 'Underfitting', 'Hyperparameter'],
    lesson: 9,
  },
  {
    term: 'K-Nearest Neighbours',
    category: 'Learning',
    definition:
      'A simple classification algorithm that predicts the class of a new point by finding the K closest training points and taking a majority vote among their labels.',
    simple: 'To classify something new, look at the K most similar examples you already know and let them vote.',
    notation: String.raw`d(p,q) = \sqrt{(p_1-q_1)^2 + (p_2-q_2)^2}`,
    related: ['Classification', 'Hyperparameter', 'Supervised Learning'],
    lesson: null,
    resource: { type: 'lab', id: 'knn', label: 'Laboratory 05 · K-Nearest Neighbours' },
  },
  {
    term: 'Tokenisation',
    category: 'Modern AI',
    definition:
      'The process of splitting text into smaller units called tokens, such as words, word pieces or characters, before a language model processes it.',
    simple: 'Chopping a sentence into pieces that a language model can handle.',
    notation: '',
    related: ['Token', 'Embedding', 'Large Language Model'],
    lesson: 8,
  },
  {
    term: 'Token',
    category: 'Modern AI',
    definition:
      'An individual unit produced by tokenisation. A token may be a whole word, part of a word, a punctuation mark or a number, depending on the tokeniser.',
    simple: 'One chunk of text, like a word or part of a word.',
    notation: String.raw`t_1, t_2, \ldots, t_n`,
    related: ['Tokenisation', 'Embedding', 'Transformer'],
    lesson: 8,
  },
  {
    term: 'Embedding',
    category: 'Modern AI',
    definition:
      'A dense vector representation of a token, word or other item. Embeddings place related items near one another in a high-dimensional space and are learned from data.',
    simple: 'A list of numbers that captures the “meaning” of a word well enough for maths to be done with it.',
    notation: String.raw`e_i \in \mathbb{R}^{d}`,
    related: ['Token', 'Vector', 'Attention'],
    lesson: 8,
  },
  {
    term: 'Transformer',
    category: 'Modern AI',
    definition:
      'A neural network architecture introduced in 2017 that uses self-attention to process sequences. Transformers are the foundation of BERT, GPT and most modern large language models.',
    simple: 'The network design behind modern language models, built around attention instead of reading one word at a time.',
    notation: String.raw`\mathrm{Attention}(Q,K,V) = \operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V`,
    related: ['Self-Attention', 'Large Language Model', 'Tokenisation'],
    lesson: 8,
  },
  {
    term: 'Attention',
    category: 'Modern AI',
    definition:
      'A mechanism in neural networks that lets a model weight the relevance of different pieces of information when producing an output. In self-attention, each token compares its query with every token’s key and mixes the corresponding values. Attention can also run across two different sequences (cross-attention), for example between a translation and its source sentence.',
    simple: 'A way for a model to focus on the most relevant pieces of information instead of treating everything equally.',
    notation: String.raw`\mathrm{Attention}(Q,K,V) = \operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V`,
    related: ['Self-Attention', 'Transformer', 'Query, Key and Value', 'Softmax'],
    lesson: 8,
  },
  {
    term: 'Self-Attention',
    category: 'Modern AI',
    definition:
      'An operation in which each token in a sequence computes a weighted combination of information from all tokens in the same sequence. The weights come from the similarity between queries and keys.',
    simple: 'A way for each word to look at the other words in the sentence and decide which ones matter most to it.',
    notation: String.raw`\mathrm{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)`,
    related: ['Transformer', 'Query, Key and Value', 'Softmax'],
    lesson: 8,
  },
  {
    term: 'Query, Key and Value',
    category: 'Modern AI',
    definition:
      'Three vectors derived from each token in self-attention. The query expresses what a token is looking for, the key expresses what a token offers for matching, and the value carries the information that is passed on. Queries and keys determine the attention weights; values are mixed using those weights.',
    simple: 'Query = what I’m looking for; key = what I offer; value = the information I pass along if chosen.',
    notation: String.raw`Q = XW_Q,\quad K = XW_K,\quad V = XW_V`,
    related: ['Self-Attention', 'Transformer', 'Dot Product'],
    lesson: 8,
  },
  {
    term: 'Softmax',
    category: 'Modern AI',
    definition:
      'A function that turns a list of real numbers into probabilities: each output is positive and the outputs sum to 1. It is used to turn attention scores into attention weights.',
    simple: 'A formula that converts scores into percentages that add up to 100%.',
    notation: String.raw`\operatorname{softmax}(z_i) = \frac{e^{z_i}}{\sum_j e^{z_j}}`,
    related: ['Self-Attention', 'Probability', 'Query, Key and Value'],
    lesson: 8,
  },
  {
    term: 'Large Language Model',
    category: 'Modern AI',
    definition:
      'A very large neural network, usually a Transformer trained on huge amounts of text, that models the probability of the next token in a sequence. This lets it generate, summarise, translate and answer questions about language.',
    simple: 'A large Transformer network trained to predict the next piece of text, which makes it able to write and converse.',
    notation: String.raw`P(t_k \mid t_1, \ldots, t_{k-1})`,
    related: ['Transformer', 'Tokenisation', 'Embedding', 'Hallucination'],
    lesson: 8,
  },
  {
    term: 'Reinforcement Learning from Human Feedback (RLHF)',
    category: 'Modern AI',
    definition:
      'A training method in which human preference comparisons are used to train a reward model, and reinforcement learning then optimises a language model against that reward.',
    simple: 'Teaching an AI assistant by having people compare answers, then training the assistant to produce the kind of answers people prefer.',
    notation: '',
    related: ['Reinforcement Learning', 'Large Language Model', 'Reward'],
    lesson: 7,
  },
  {
    term: 'Hallucination',
    category: 'Modern AI',
    definition:
      'When a language model produces fluent, confident output that is false or unsupported by evidence. It happens because models are trained to produce plausible text, not to verify truth.',
    simple: 'When an AI confidently makes something up that sounds right but is wrong.',
    notation: '',
    related: ['Large Language Model', 'Reliability', 'Bias in AI'],
    lesson: 9,
  },
  {
    term: 'Bias in AI',
    category: 'Modern AI',
    definition:
      'Systematic unfair or inaccurate behaviour that arises from data, model design, objectives or how a system is used. Biased training data can lead a model to reproduce or amplify patterns of inequality.',
    simple: 'When an AI gives unfair or skewed results because of what it learned from or how it was built.',
    notation: '',
    related: ['Training Data', 'Generalisation', 'Reliability'],
    lesson: 9,
  },
  {
    term: 'Reliability',
    category: 'Modern AI',
    definition:
      'The degree to which an AI system performs consistently and safely under the conditions where it is used, including unusual inputs, distribution changes and uncertainty.',
    simple: 'Whether an AI can be trusted to keep working correctly, not just on a good demo.',
    notation: '',
    related: ['Generalisation', 'Hallucination', 'Explainability'],
    lesson: 9,
  },
  {
    term: 'Explainability',
    category: 'Modern AI',
    definition:
      'The extent to which humans can understand why an AI system produced a particular output. Transparent models such as a single regression line are easy to explain; large neural networks are much harder.',
    simple: 'How easy it is to understand the reason behind an AI’s decision.',
    notation: '',
    related: ['Reliability', 'Bias in AI', 'Neural Network'],
    lesson: 9,
  },
  {
    term: 'Multimodal AI',
    category: 'Modern AI',
    definition:
      'AI systems that process or generate more than one type of data — for example text, images, audio and video — often within a single model.',
    simple: 'AI that can work with several kinds of information, such as pictures and words together.',
    notation: '',
    related: ['Large Language Model', 'Transformer'],
    lesson: 10,
  },
];
