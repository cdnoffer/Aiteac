const raw = String.raw;

// Metadata shared by lesson embeds, the Interactive Laboratory and Teaching Mode.
export const DEMO_META = {
  'timeline-modern': {
    title: 'The Full Timeline',
    tag: 'History explorer',
    intro: 'Filter by era and expand any event to connect discoveries to the people and ideas around them.',
    note: 'Each entry separates documented events from historical interpretation.',
  },
  gridworld: {
    title: 'The Learning Agent',
    tag: 'Reinforcement learning demo',
    intro: 'Train a Q-learning agent in a small grid world and watch its policy arrows and state values improve with experience.',
    note: 'A tabular Q-learning agent with deterministic transitions and ε-greedy exploration. Every value updates live from the Q-learning rule. The highlighted trail is a separate greedy evaluation run that is not used for learning.',
  },
  'coordinate-plane': {
    title: 'The Coordinate Plane',
    tag: 'Algebra visualiser',
    intro: 'Explore how the gradient and intercept shape the line y = mx + c.',
    note: 'Every point and calculation updates live from the equation y = mx + c.',
  },
  regression: {
    title: 'Fit a Line to Data',
    tag: 'Interactive demonstration',
    intro: 'Add, drag and remove data points, then tune the line to minimise the mean squared error.',
    plain: 'Draw the straight line that fits the dots best. The gap between each dot and the line is the "error"; the best line makes the total error as small as possible.',
    formulaInfo: [
      {
        title: 'Mean squared error (MSE)',
        does: 'Gives one score for how badly a line fits the dots. Each gap is squared, then all the squares are averaged.',
        where: 'Used to judge predictions everywhere: house prices, exam scores, weather models and sports statistics.',
        helps: 'Comparing two lines and choosing the better one. A smaller MSE means the predictions are closer to reality.',
      },
      {
        title: 'Least-squares line (w and b)',
        does: 'Calculates the exact slope w and intercept b that make the MSE as small as possible, without guessing.',
        where: 'Simple statistics software and spreadsheets (the trendline button) use this calculation.',
        helps: 'Finding the best straight-line rule for a set of data, and checking whether a guessed line was close.',
      },
    ],
    symbols: [
      ['x', 'the input number on the horizontal axis (for example, hours studied)'],
      ['y', 'the real output for that input, the height of the dot'],
      ['ŷ (say "y-hat")', 'the output the line predicts for that x'],
      ['w (slope)', 'how steep the line is: how much y goes up when x goes up by 1'],
      ['b (intercept)', 'where the line crosses the vertical axis when x is 0'],
      ['eᵢ (residual)', 'the gap for dot number i: real y minus predicted ŷ'],
      ['n', 'how many dots there are'],
      ['Σ (sigma)', 'add up all the values that follow, one for each dot'],
      ['MSE', 'the average of the squared gaps. Squaring makes big misses count much more'],
      ['x̄ and ȳ (bars)', 'the average of all the x values and all the y values'],
    ],
    note: 'All statistics are computed live with the least-squares formulas. Nothing is pre-recorded.',
  },
  'gradient-descent': {
    title: 'Gradient Descent',
    tag: 'Interactive demonstration',
    intro: 'Step a weight down the loss curve and watch the effect of the learning rate on convergence.',
    plain: 'The computer tries a number, checks how wrong it is, then nudges the number in the direction that makes it less wrong. The learning rate decides how big each nudge is.',
    formulaInfo: [
      {
        title: 'Loss function J(w)',
        does: 'Turns one guess for w into a wrongness score. The higher the score, the worse the guess.',
        where: 'Every learning system has a loss. Spam filters and image recognisers use one to measure their mistakes.',
        helps: 'Giving the computer a clear target: make this number as small as possible.',
      },
      {
        title: 'Update rule w_new = w − α J′(w)',
        does: 'Moves the guess a small distance in the downhill direction. The slope J′(w) gives the direction and α sets the size of the step.',
        where: 'This is gradient descent, the method used to train almost all modern neural networks, including large language models.',
        helps: 'Letting a machine improve step by step from data, instead of being programmed with exact rules.',
      },
    ],
    symbols: [
      ['w', 'the number the computer is trying to improve (the "weight")'],
      ['J(w)', 'the "wrongness score" when the weight is w. Smaller is better'],
      ['J′(w) (say "J prime")', 'the slope of the score at w: which way is uphill and how steep'],
      ['α (alpha)', 'the learning rate: how big each step is'],
      ['w_new', 'the improved guess after one step'],
      ['←', 'replace the old value with the new value'],
      ['minimum', 'the lowest point of the curve, where the score is smallest (here w = 2.03)'],
    ],
    note: 'Each iteration uses w ← w − α J′(w) with J(w) = 7.5w² − 30.45w + 30.9175.',
  },
  neuron: {
    title: 'Build an Artificial Neuron',
    tag: 'Interactive demonstration',
    intro: 'Adjust inputs, weights and bias, choose an activation function and follow the calculation from z to output.',
    plain: 'A neuron adds up its inputs, each multiplied by an importance (weight), then decides how strongly to "fire". Change the numbers and watch the decision change.',
    formulaInfo: [
      {
        title: 'Weighted sum z = Σwᵢxᵢ + b',
        does: 'Combines all the inputs into one number. Important inputs (large weights) count more, and the bias shifts the total up or down.',
        where: 'Inside every artificial neuron, so in every neural network: voice assistants, face unlock and recommendation systems.',
        helps: 'Understanding how a network turns many signals into a single score it can act on.',
      },
      {
        title: 'Activation function y = f(z)',
        does: 'Decides the neuron output from its score z. Sigmoid squashes any number into 0 to 1; ReLU blocks negative values.',
        where: 'Used between layers in almost every network. Without it, stacked layers would collapse into one simple layer.',
        helps: 'Letting networks learn curved, non-straight patterns, such as the XOR problem in the network lab.',
      },
    ],
    symbols: [
      ['x₁, x₂, x₃', 'the three input signals (numbers) going into the neuron'],
      ['w₁, w₂, w₃', 'the weights: how important each input is. Negative means "push down"'],
      ['b', 'the bias: a fixed push that makes the neuron easier or harder to switch on'],
      ['z', 'the total score: each input times its weight, added up, plus the bias'],
      ['Σ (sigma)', 'add up the three inputs times weights'],
      ['f', 'the activation function: the rule that turns z into the final output'],
      ['y', 'the final output of the neuron'],
      ['σ (sigmoid)', 'a squashing rule that turns any number into a value between 0 and 1'],
      ['ReLU, max(0, z)', 'keep z if it is positive, otherwise output 0'],
    ],
    note: 'A single artificial neuron: z = Σwᵢxᵢ + b, y = f(z).',
  },
  network: {
    title: 'Inside a Neural Network',
    tag: 'Interactive demonstration',
    intro: 'Change the network structure and inputs, then inspect the forward propagation through every neuron.',
    plain: 'A network is many neurons in layers. Information flows from left to right, and each layer passes its result to the next. Watch the signal travel through the whole network.',
    formulaInfo: [
      {
        title: 'Forward propagation a = σ(Wx + b)',
        does: 'Passes the inputs through one layer: multiply by the weights, add the biases, then squash. The output becomes the next layer input.',
        where: 'This is the core calculation of every neural network, run millions of times when a model answers a question or recognises a photo.',
        helps: 'Following exactly how a network turns an input into an output, one layer at a time.',
      },
    ],
    symbols: [
      ['x', 'the list of input numbers (x₁ and x₂) that enter the network'],
      ['W (bold capital)', 'a table of weights: one weight for every connection between two layers'],
      ['b (bold)', 'a list of biases, one for each neuron in the layer'],
      ['a (bold)', 'the list of outputs (activations) of a layer, which become the inputs of the next one'],
      ['σ (sigma)', 'the squashing rule that keeps every output between 0 and 1'],
      ['Wx + b', 'multiply the inputs by the weights, add the biases: the layer’s raw score'],
    ],
    note: 'Fixed-weight educational network with sigmoid activations. This demo shows forward propagation only; it does not train.',
  },
  knn: {
    title: 'K-Nearest Neighbours',
    tag: 'Classification laboratory',
    intro: 'Add labelled points, move the query and change K to see how a majority vote shapes the decision boundary.',
    plain: 'To guess the group of a new dot, look at the K dots closest to it and follow the majority. Change K to see how the guessing area changes.',
    formulaInfo: [
      {
        title: 'Euclidean distance d(p, q)',
        does: 'Measures how far apart two points are, using the straight-line (Pythagoras) distance.',
        where: 'Used by KNN and many recommendation tools: finding similar songs, films, products or handwritten digits.',
        helps: 'Deciding which examples count as "nearby", which is the first step of any KNN prediction.',
      },
    ],
    symbols: [
      ['K', 'how many nearest neighbours get a vote (for example, K = 3 means the 3 closest dots)'],
      ['p and q', 'two dots. Each one has a position (x, y)'],
      ['p₁, q₁', 'the horizontal (x) position of p and q'],
      ['p₂, q₂', 'the vertical (y) position of p and q'],
      ['d(p, q)', 'the straight-line distance between the two dots'],
      ['√ (square root)', 'undo the squaring so we get back a normal distance'],
      ['(…)²', 'multiply a number by itself, so negative and positive gaps both count'],
    ],
    note: 'Distances are Euclidean and the vote uses the K closest training points. Ties are shown explicitly.',
  },
  attention: {
    title: 'Self-Attention Explorer',
    tag: 'Modern AI laboratory',
    intro: 'Select any token to see its attention weights, query and key dot products, softmax distribution and weighted output.',
    plain: 'Each word asks "which other words matter to me?" and gives each one a share of attention. Click a word to see which words it looks at most.',
    formulaInfo: [
      {
        title: 'Scaled dot-product attention',
        does: 'Scores how well each word query matches every other word key, turns the scores into shares that add to 100%, and mixes the word values using those shares.',
        where: 'The heart of Transformers: chatbots, translation tools and text summarisers all rely on this calculation.',
        helps: 'Seeing how a model decides which words are related, for example which earlier word "it" refers to.',
      },
    ],
    symbols: [
      ['Q (query)', 'what the chosen word is looking for'],
      ['K (key)', 'what each word "advertises" about itself, so others can find it'],
      ['V (value)', 'the information each word passes on when it is paid attention to'],
      ['QKᵀ', 'compare the query with every key: a bigger number means a better match'],
      ['√dₖ', 'divide by a fixed number (here 2) to keep the scores from getting too large'],
      ['softmax', 'turn the scores into shares that add up to 100%'],
      ['Attention(Q, K, V)', 'the final result: each word’s values, mixed together using those shares'],
    ],
    note: 'Simplified educational model: one attention head, four hand-designed embedding features and fixed projection matrices. A production LLM learns these matrices and stacks many heads and layers.',
  },
  planner: {
    title: 'Final Activity Planner',
    tag: 'Planning tool',
    intro: 'Choose a concept, see concept-specific starting points and track the six requirements of your final explanation.',
    note: 'A planning aid only. Your teacher will explain the format, length and deadline for the final activity.',
  },
  overfitting: {
    title: 'Overfitting and Underfitting',
    tag: 'Interactive demonstration',
    intro: 'Change the polynomial degree and compare training error with test error as the model becomes more flexible.',
    note: 'Each curve is a real least-squares polynomial fit to the training points only. Test points are never used to fit.',
  },
};

export const LABS = [
  {
    id: 'regression',
    number: 1,
    title: 'Linear Regression',
    tag: 'Machine Learning',
    summary:
      'Fit a line to data by hand, watch the residuals and minimise mean squared error.',
    description:
      'This laboratory turns the linear regression lesson into a live calculation. You can add and move data points, change the gradient and intercept, inspect each residual and compare your line with the exact least-squares solution.',
    controls: [
      'Click empty space to add a data point; drag points to move them.',
      'Adjust the gradient w and intercept b with sliders.',
      'Select a point and remove it, or reset the dataset.',
      'Toggle the best-fit line and compare MSE values.',
    ],
    investigate: [
      'Set w and b by eye until your MSE is as low as you can make it, then press “Best fit”. How close were you?',
      'Add a point far above the others. What happens to the best-fit line and MSE? Why does least squares react so strongly?',
      'Move a single point left and right while watching the residuals. Which points seem to pull the line most?',
    ],
    note: 'The best-fit line is computed with the closed-form least-squares solution. This is an educational one-feature regression, not a general-purpose statistical package.',
    lessonId: 3,
    formula: raw`\mathrm{MSE} = \frac{1}{n}\sum_{i=1}^{n}(y_i-\hat{y}_i)^2`,
  },
  {
    id: 'gradient-descent',
    number: 2,
    title: 'Gradient Descent',
    tag: 'Optimisation',
    summary:
      'Step a parameter down a real loss curve and see why learning rates matter.',
    description:
      'Watch optimisation happen one iteration at a time. The demonstration uses a real quadratic loss function, computes its derivative at the current weight and applies the update rule exactly. You can change the learning rate, starting weight and run the optimisation step by step.',
    controls: [
      'Choose a learning-rate preset or drag the α slider.',
      'Move the starting weight w₀ to anywhere on the curve.',
      'Press “Step” once, run ten steps, or use auto-run.',
      'Watch the trajectory, the tangent slope and the iteration table.',
    ],
    investigate: [
      'Run the “Balanced” preset and count how many steps it takes for the loss to stop changing visibly.',
      'Use the “Too small” preset for ten steps. How far has w moved toward the minimum?',
      'Use the “Too large” preset. What happens to the loss, and why does the trajectory leave the chart?',
      'Start at w₀ = 4 with a balanced learning rate. Does gradient descent still find the minimum at w = 2.03?',
    ],
    note: 'The loss is J(w) = 7.5w² − 30.45w + 30.9175, derived from four data points. The minimum is at w = 2.03. This is a one-parameter convex problem; deep networks have far more complex loss surfaces.',
    lessonId: 4,
    formula: raw`\theta_{\text{new}} = \theta_{\text{old}} - \alpha \nabla J(\theta)`,
  },
  {
    id: 'neuron',
    number: 3,
    title: 'Artificial Neuron',
    tag: 'Neural Networks',
    summary:
      'Adjust inputs, weights and bias, switch activation functions and calculate the output live.',
    description:
      'A complete artificial neuron with three inputs. Every change recalculates the weighted sum, draws the connection strengths, evaluates step, sigmoid or ReLU, and plots the current point on the activation curve.',
    controls: [
      'Set the three input values x₁, x₂ and x₃.',
      'Adjust each weight w₁, w₂ and w₃ to excite or inhibit the neuron.',
      'Change the bias b to make the neuron easier or harder to activate.',
      'Switch between Step, Sigmoid and ReLU activations.',
    ],
    investigate: [
      'Find input, weight and bias settings that make the sigmoid output approximately 0.5. What must z be?',
      'Make w₂ strongly negative. How does increasing x₂ change the output?',
      'Select ReLU and make z negative. What is the output? Now try step activation with the same z.',
      'Set a large negative bias. What happens to the neuron for all inputs?',
    ],
    note: 'This is a single artificial neuron, not a trained model. In a real network, weights and biases are learned by optimisation.',
    lessonId: 5,
    formula: raw`z = \sum_{i=1}^{3} w_i x_i + b, \qquad y = f(z)`,
  },
  {
    id: 'network',
    number: 4,
    title: 'Neural Network',
    tag: 'Neural Networks',
    summary:
      'Build a small network, change its shape and follow activations through every layer.',
    description:
      'An adjustable fully connected network with two inputs, up to three hidden layers and one output. Change the architecture, move the inputs and read off the pre-activation z and output a of every neuron. A preset reproduces XOR using two hidden neurons.',
    controls: [
      'Adjust inputs x₁ and x₂.',
      'Add or remove hidden layers and change each layer’s neuron count.',
      'Load the XOR preset or generate new deterministic weights.',
      'Click any layer card to inspect its weight matrix and bias vector.',
    ],
    investigate: [
      'With the default network, which input seems to influence the output more? Test by moving one slider at a time.',
      'Load the XOR preset and try all four binary inputs. What outputs do you get?',
      'Go back to random weights and add a third hidden layer. Does the output necessarily become more “correct”? Why not?',
      'Open the layer details. How many weights and biases does each layer contain?',
    ],
    note: 'This demonstration shows forward propagation in a fixed-weight network with sigmoid activations. It does not train. Real networks learn their weights through backpropagation and gradient descent.',
    lessonId: 6,
    formula: raw`\mathbf{a} = \sigma(W\mathbf{x} + \mathbf{b})`,
  },
  {
    id: 'knn',
    number: 5,
    title: 'K-Nearest Neighbours',
    tag: 'Classification',
    summary:
      'Place labelled points, move the query and see how the K-nearest vote shapes the boundary.',
    description:
      'K-nearest neighbours classifies a new point by finding the K closest training examples and taking a majority vote. This laboratory draws the decision regions for every K, shows the distance from the query to each neighbour and lets you add or drag points of either class.',
    controls: [
      'Choose “Move query”, “Add class A” or “Add class B”.',
      'Click the plane to move the query or add a point; drag any point to reposition it.',
      'Change K from 1 to 15 and watch the decision regions change.',
      'Reset the dataset at any time.',
    ],
    investigate: [
      'With the default data and query near the centre, compare K = 1, K = 3, K = 5 and K = 7. Does the prediction change? Why?',
      'Find an even K that produces a tie. Where is the query, and how could you break the tie?',
      'Add several class A points deep inside the class B region. How does the boundary respond for small K versus large K?',
      'What happens when K equals the total number of points? Is that a useful classifier?',
    ],
    note: 'Euclidean distance is used on two features. Ties are shown as “tie” rather than broken silently. Real KNN applications often have many features and need feature scaling.',
    lessonId: 3,
    formula: raw`d(p,q) = \sqrt{(p_1-q_1)^2 + (p_2-q_2)^2}`,
  },
  {
    id: 'attention',
    number: 6,
    title: 'Self-Attention',
    tag: 'Transformers',
    summary:
      'Select a token, inspect its attention weights and trace the query–key–value calculation.',
    description:
      'A transparent implementation of scaled dot-product attention for a short sentence. Token embeddings have four hand-designed dimensions, fixed matrices produce queries and keys, and values are the embeddings themselves. The explorer shows the full attention matrix and the calculation for the selected token.',
    controls: [
      'Choose one of three preset sentences.',
      'Click any token chip or heatmap row to select it as the query.',
      'Read the token weights, the full attention matrix and the top relationships.',
      'Open the calculation details to inspect Q, K, scores, softmax weights and the weighted output.',
    ],
    investigate: [
      'In “The cat sat on the mat because it was warm.” select “it”. Which tokens get the highest weights?',
      'Select a function word such as “the” and then a verb such as “was”. What kinds of tokens does each attend to?',
      'In the second sentence, compare the rows for “bank” and “river”. What relationship is captured?',
      'Click a token and check that its row of weights sums to 100%. What is the self-attention weight?',
    ],
    note: 'Simplified educational model: one head, four hand-designed features, fixed projections and no training. It is not a complete production LLM. Real Transformers learn Q, K and V projections, use many heads and stack many layers.',
    lessonId: 8,
    formula: raw`\operatorname{Attention}(Q,K,V) = \operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V`,
  },
];

export const LAB_BY_ID = Object.fromEntries(LABS.map((lab) => [lab.id, lab]));
