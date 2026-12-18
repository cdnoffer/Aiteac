const raw = String.raw;

export default {
  id: 2,
  slug: 'mathematical-foundations',
  title: 'Mathematical Foundations of AI',
  categoryId: 'math',
  duration: 40,
  level: 'Foundations',
  description:
    'Variables, functions, coordinates, vectors, matrices and probability — the mathematical language every learning machine is built from.',
  essentialQuestion: 'Why can a mathematical equation describe a pattern in data?',
  objectives: [
    'Use variables and functions to describe relationships between quantities.',
    'Read and interpret a linear equation y = mx + c on a coordinate plane.',
    'Represent data and features as vectors and matrices.',
    'Calculate basic probabilities and interpret statistical relationships in data.',
    'Explain how each mathematical idea is used inside an AI model.',
  ],
  sections: [
    {
      id: 'why-math',
      title: 'Why Mathematics Is the Language of AI',
      teach: [
        'An AI model is a mathematical function. Its inputs are numbers, its parameters are numbers, and its output is a number or a list of numbers.',
        'Mathematics lets us make predictions precise, measure errors and improve a model systematically.',
        'You do not need university calculus to begin. You need to understand what each symbol means and what it represents.',
        'Five ideas carry most of this course: functions, lines, vectors, matrices and probability.',
      ],
      body: raw`
        <p class="lead">Computers do not see cats, sentences or stock prices directly. They receive numbers — brightness values, token codes, prices, measurements — and transform those numbers according to mathematical rules. Mathematics is how we describe those rules precisely.</p>

        <p>Suppose a shop wants to predict how much a customer will spend. We might record the number of items bought, \(x\), and the total spent, \(y\). A simple model could propose that \(y\) is roughly twice \(x\) plus a fixed amount. Written as an equation, that guess is \(y = 2x + 3\). Now we can test it: if a customer buys 4 items, the model predicts \(11\).</p>

        <p>This is the basic pattern behind every model in this course:</p>
        <ol class="steps">
          <li><span>Represent the situation with numbers.</span> Decide which quantities are inputs and which is the output.</li>
          <li><span>Choose a mathematical function.</span> It might be a line, a polynomial, a neural network or a probability distribution.</li>
          <li><span>Measure how wrong it is.</span> Compare predictions with real data using a loss function.</li>
          <li><span>Adjust the numbers inside the function</span> until the predictions improve.</li>
        </ol>

        <div class="callout callout--note">
          <div class="callout__label">How to read this lesson</div>
          <p>Do not try to memorise formulas as strings of letters. For every formula, ask three questions: <em>What does each symbol stand for? What does the whole expression calculate? What happens if I change one number?</em> The interactive coordinate plane later in the lesson lets you experiment with exactly that.</p>
        </div>
      `,
    },
    {
      id: 'variables-functions',
      title: 'Variables and Functions',
      teach: [
        'A variable is a symbol for a quantity that can change: x is the input, y is the output.',
        'A function is a rule that gives exactly one output for each input: y = f(x).',
        'f(x) means “apply the rule f to x”, not f multiplied by x.',
        'In AI, the model itself is a function, and its adjustable parameters are numbers inside that function.',
      ],
      formula: {
        tex: raw`y = f(x)`,
        caption: 'A function turns each input into exactly one output.',
      },
      body: raw`
        <p class="lead">A <strong>variable</strong> is a letter that stands for a number which can change. In the linear model \(y = mx + c\), the variables \(x\) and \(y\) change from example to example, while \(m\) and \(c\) stay fixed for a particular line.</p>

        <p>A <strong>function</strong> is a rule that assigns exactly one output to every allowed input. We write \(y = f(x)\), read as “\(y\) equals \(f\) of \(x\)”. The letter \(f\) names the rule, \(x\) is the input and \(f(x)\) is the output.</p>

        <div class="formula-box">
          <div class="formula-box__label">Function notation</div>
          \[ y = f(x) \]
          <p class="formula-box__caption">For each input \(x\), the function \(f\) produces a single output \(f(x)\).</p>
        </div>

        <div class="table-wrap">
          <table class="symbol-table">
            <thead><tr><th>Symbol</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>\(x\)</td><td>The input (independent variable).</td></tr>
              <tr><td>\(f\)</td><td>The name of the rule that transforms the input.</td></tr>
              <tr><td>\(f(x)\)</td><td>The output (dependent variable) produced by applying \(f\) to \(x\).</td></tr>
            </tbody>
          </table>
        </div>

        <p>Consider the rule \(f(x) = 2x + 1\): double the input, then add one. If \(x=3\), then \(f(3)=2(3)+1=7\). If \(x=-2\), then \(f(-2)=2(-2)+1=-3\). The same rule handles every input.</p>

        <p>Why does this matter for AI? A machine-learning model is a function with <strong>parameters</strong> inside it. Write it as \(f_\theta(x)\), where \(\theta\) (theta) stands for the collection of adjustable numbers. Linear regression has just two parameters; a large language model has billions. Training is the process of finding parameter values that make the function’s outputs useful.</p>

        <div class="try-it">
          <div class="try-it__label">Try it yourself</div>
          <p>For \(f(x) = 3x - 4\), calculate \(f(0)\), \(f(2)\) and \(f(-1)\). Then find the input \(x\) that gives \(f(x) = 11\).</p>
          <details>
            <summary>Check your answer</summary>
            <div class="try-it__answer">
              <p>\(f(0) = -4\), \(f(2) = 2\), \(f(-1) = -7\). For \(f(x)=11\): \(3x-4=11\), so \(3x=15\) and \(x=5\).</p>
            </div>
          </details>
        </div>
      `,
    },
    {
      id: 'coordinates-lines',
      title: 'Coordinates and Linear Equations',
      image: {
        src: 'assets/images/cartesian-coordinate-system.png',
        alt: 'Cartesian coordinate plane with labelled points, including (−3, 1), (2, 3) and (−1.5, −2.5).',
        caption: 'Every point in the plane is named by an ordered pair of coordinates (x, y).',
        credit: 'K. Bolino · Public domain',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:Cartesian-coordinate-system.svg',
      },
      teach: [
        'A coordinate plane locates points using (x, y): x is horizontal, y is vertical.',
        'The equation y = mx + c describes a straight line. m is the gradient (steepness); c is the y-intercept.',
        'Changing m tilts the line. Changing c moves it up or down without tilting it.',
        'Lines are the simplest models: they say that a fixed change in x produces a fixed change in y.',
      ],
      formula: {
        tex: raw`y = mx + c`,
        caption: 'm is the gradient; c is the value of y when x = 0.',
      },
      body: raw`
        <p class="lead">A <strong>coordinate plane</strong> gives every point an address \((x,y)\). The first number tells us how far to move horizontally; the second tells us how far to move vertically.</p>

        <p>A <strong>linear equation</strong> relates \(x\) and \(y\) so that its graph is a straight line. The most useful form is the gradient–intercept form:</p>

        <div class="formula-box">
          <div class="formula-box__label">Linear equation</div>
          \[ y = mx + c \]
          <p class="formula-box__caption">For every 1 unit increase in \(x\), \(y\) changes by \(m\). The line crosses the vertical axis at \((0,c)\).</p>
        </div>

        <div class="table-wrap">
          <table class="symbol-table">
            <thead><tr><th>Symbol</th><th>What it means</th><th>How it changes the line</th></tr></thead>
            <tbody>
              <tr><td>\(x\)</td><td>Input (horizontal coordinate).</td><td>Move right for larger \(x\).</td></tr>
              <tr><td>\(y\)</td><td>Output (vertical coordinate).</td><td>Height of the line at that \(x\).</td></tr>
              <tr><td>\(m\)</td><td>Gradient (slope): change in \(y\) divided by change in \(x\).</td><td>Larger \(|m|\) makes the line steeper; negative \(m\) slopes downward.</td></tr>
              <tr><td>\(c\)</td><td>\(y\)-intercept: the value of \(y\) when \(x=0\).</td><td>Larger \(c\) shifts the whole line upward.</td></tr>
            </tbody>
          </table>
        </div>

        <h3>What the gradient means</h3>
        <p>If \(m = 2\), then every step of 1 to the right raises the line by 2. Between \((1,5)\) and \((4,11)\) on the line \(y=2x+3\), the change in \(y\) is \(11-5=6\) and the change in \(x\) is \(4-1=3\), so the gradient is \(\frac{6}{3}=2\).</p>
        <p>If \(m\) is negative, the line falls as \(x\) increases. If \(m=0\), the line is horizontal: \(y=c\) stays the same regardless of \(x\).</p>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>Reading a line</h4>
          <p>A line has equation \(y = 3x - 2\).</p>
          <ol class="steps">
            <li><span>Find the \(y\)-intercept.</span> Set \(x=0\): \(y = 3(0)-2 = -2\). The line crosses the \(y\)-axis at \((0,-2)\).</li>
            <li><span>Find another point.</span> Set \(x=2\): \(y = 3(2)-2 = 4\). The point \((2,4)\) is on the line.</li>
            <li><span>Check the gradient.</span> From \((0,-2)\) to \((2,4)\), \(y\) rises by 6 while \(x\) rises by 2, so the gradient is \(6/2=3\). This matches \(m=3\).</li>
            <li><span>Predict at \(x=10\).</span> \(y = 3(10)-2 = 28\).</li>
          </ol>
          <p class="answer"><strong>Interpretation:</strong> Each increase of 1 in \(x\) raises \(y\) by 3, starting from \(-2\) when \(x=0\).</p>
        </div>

        <div class="callout callout--ai">
          <div class="callout__label">Why AI cares</div>
          <p>Linear regression (Lesson 03) fits a line to data. The parameter \(w\) plays the role of \(m\), and \(b\) plays the role of \(c\). A neural network is built from many such weighted sums joined together. Even a language model’s final decision between possible next words is a kind of weighted combination of features.</p>
        </div>
      `,
    },
    {
      id: 'vectors',
      title: 'Vectors: Lists of Numbers',
      teach: [
        'A vector is an ordered list of numbers. Its length is its dimension.',
        'A feature vector stores everything we know about one example, such as [area, bedrooms, age].',
        'Vectors can be added and scaled component by component.',
        'In AI, data points and word embeddings are vectors.',
      ],
      formula: {
        tex: raw`\mathbf{v} = [x_1, x_2, x_3]`,
        caption: 'A three-dimensional vector: three numbers in a fixed order.',
      },
      body: raw`
        <p class="lead">A <strong>vector</strong> is an ordered list of numbers. Where a scalar is one number, a vector bundles several numbers together and treats them as a single object.</p>

        <div class="formula-box">
          <div class="formula-box__label">A vector</div>
          \[ \mathbf{v} = [x_1, x_2, x_3] \]
          <p class="formula-box__caption">The vector \(\mathbf{v}\) has three components: \(x_1\), \(x_2\) and \(x_3\). Its dimension is 3.</p>
        </div>

        <p>Suppose we describe a house by three features: floor area \(x_1 = 120\ \text{m}^2\), bedrooms \(x_2 = 3\), and age \(x_3 = 8\) years. The house becomes the vector \(\mathbf{x} = [120, 3, 8]\). A second house might be \([90, 2, 15]\). The order matters: the first position always means floor area, the second always bedrooms.</p>

        <h3>Vector arithmetic</h3>
        <p>We add vectors component by component: \([120,3,8] + [90,2,15] = [210,5,23]\). We can multiply a vector by a scalar: \(0.5\,[120,3,8] = [60,1.5,4]\). In AI, scaling a vector is how a learning rate scales an update, and adding vectors is how a weight update changes a parameter vector.</p>

        <div class="callout callout--ai">
          <div class="callout__label">Vectors in AI</div>
          <p>Every input to a model is turned into a feature vector. In Lesson 08, each word token is represented by an <strong>embedding</strong> — a vector with hundreds or thousands of dimensions. Words used in similar ways end up with vectors pointing in similar directions. No human decides what each dimension means; the model learns the numbers from data.</p>
        </div>
      `,
    },
    {
      id: 'matrices',
      title: 'Matrices: Organising Data and Transformations',
      teach: [
        'A matrix is a rectangular grid of numbers with rows and columns.',
        'A table of data is a matrix: each row is an example, each column is a feature.',
        'In a neural-network layer, a weight matrix stores one weight for every input–output connection.',
        'Matrix shape is written rows × columns.',
      ],
      formula: {
        tex: raw`A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}`,
        caption: 'A 2 × 2 matrix: two rows and two columns.',
      },
      body: raw`
        <p class="lead">A <strong>matrix</strong> is a rectangular array of numbers. It is the natural way to store a whole dataset or a whole layer of weights.</p>

        <div class="formula-box">
          <div class="formula-box__label">A 2 × 2 matrix</div>
          \[ A = \begin{bmatrix} a & b \\ c & d \end{bmatrix} \]
          <p class="formula-box__caption">The entry in row 1, column 2 is \(b\). The matrix has 2 rows and 2 columns, so its shape is \(2 \times 2\).</p>
        </div>

        <p>The matrix below has shape \(3 \times 2\): three rows and two columns. Each row could be one house and each column one feature.</p>
        \[ H = \begin{bmatrix} 120 & 3 \\ 90 & 2 \\ 150 & 4 \end{bmatrix} \]
        <p>The entry \(h_{21}=90\) is in row 2, column 1. Notice that we always state the number of rows first.</p>

        <h3>Weight matrices</h3>
        <p>Suppose a neural-network layer takes 2 inputs and produces 3 outputs. Each of the 3 output neurons needs one weight for each of the 2 inputs, so we need \(3 \times 2 = 6\) weights. They fit perfectly into a \(3 \times 2\) matrix:</p>
        \[ W = \begin{bmatrix} w_{11} & w_{12} \\ w_{21} & w_{22} \\ w_{31} & w_{32} \end{bmatrix} \]
        <p>Row \(i\) contains all the weights used by output neuron \(i\). When the layer runs, it multiplies this matrix by the input vector. That operation, matrix multiplication, is the core calculation of Lesson 06.</p>

        <div class="try-it">
          <div class="try-it__label">Try it yourself</div>
          <p>A dataset records 50 students, each with 4 test scores. What is the shape of the data matrix if each row is a student? If each column is a student instead, what is the shape?</p>
          <details>
            <summary>Check your answer</summary>
            <div class="try-it__answer"><p>Students as rows: \(50 \times 4\). Students as columns: \(4 \times 50\). Both store the same 200 numbers, but the shape tells us how to interpret them.</p></div>
          </details>
        </div>
      `,
    },
    {
      id: 'probability',
      title: 'Probability: Reasoning About Uncertainty',
      teach: [
        'Probability measures how likely an event is, on a scale from 0 (impossible) to 1 (certain).',
        'For equally likely outcomes: P(event) = favourable outcomes ÷ total outcomes.',
        'Probabilities of all possible outcomes add to 1. The complement rule is P(not A) = 1 − P(A).',
        'AI systems use probability to express confidence, classify data and predict the next word.',
      ],
      formula: {
        tex: raw`P(A) = \frac{\text{number of favourable outcomes}}{\text{total number of equally likely outcomes}}`,
        caption: 'This counting formula applies only when all outcomes are equally likely.',
      },
      body: raw`
        <p class="lead">The world is full of uncertainty, and AI systems must reason about it. Probability gives us a precise language for “how likely”.</p>

        <div class="formula-box">
          <div class="formula-box__label">Probability of an event</div>
          \[ P(A) = \frac{\text{number of favourable outcomes}}{\text{total number of equally likely outcomes}} \]
          <p class="formula-box__caption">\(P(A)\) is always between 0 and 1. It is 0 for an impossible event and 1 for a certain event.</p>
        </div>

        <p>When rolling a fair six-sided die, there are six equally likely outcomes: 1, 2, 3, 4, 5, 6. The probability of rolling a 4 is \(P(4)=\frac{1}{6}\approx 0.167\). The probability of rolling an even number is \(\frac{3}{6}=\frac{1}{2}=0.5\), because 2, 4 and 6 are favourable.</p>

        <p>The <strong>complement rule</strong> says \(P(\text{not }A)=1-P(A)\). If the chance of rain is 0.3, the chance of no rain is 0.7. The probabilities of all mutually exclusive outcomes must add up to 1.</p>

        <h3>Where AI uses probability</h3>
        <p>When an image classifier says an image is “90% cat”, it is outputting a probability estimate. When a language model chooses the next word, it produces a probability for every token in its vocabulary and samples from that distribution. These numbers are the model’s best estimates given its training — they are not guarantees. A model can be 0.95 confident and still wrong.</p>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>Counting outcomes</h4>
          <p>A bag contains 4 red, 3 blue and 5 green counters, all identical except for colour. One counter is drawn at random.</p>
          <ol class="steps">
            <li><span>Total outcomes:</span> \(4+3+5=12\) equally likely counters.</li>
            <li><span>Blue or green:</span> \(3+5=8\) favourable counters, so \(P(\text{blue or green})=\frac{8}{12}=\frac{2}{3}\approx 0.667\).</li>
            <li><span>Not red:</span> \(P(\text{not red})=1-P(\text{red})=1-\frac{4}{12}=\frac{8}{12}=\frac{2}{3}\). The two methods agree.</li>
          </ol>
        </div>
      `,
    },
    {
      id: 'statistics',
      title: 'Statistical Relationships in Data',
      teach: [
        'Statistics summarises data and describes relationships between variables.',
        'A scatter plot shows pairs (x, y): a trend suggests a relationship, but it does not prove cause and effect.',
        'The mean gives a typical value; spread tells us how much values vary around it.',
        'AI learns statistical patterns from data, so understanding correlation and variation is essential.',
      ],
      formula: {
        tex: raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i`,
        caption: 'The mean adds all n values and divides by n.',
      },
      body: raw`
        <p class="lead">A <strong>statistical relationship</strong> describes how two or more quantities tend to vary together. If students who study more tend to score higher, that is a relationship we can see in data — and a regression model can try to capture it.</p>

        <p>We usually begin with a <strong>scatter plot</strong>, where each dot is one example \((x,y)\). If the dots trend upward from left to right, the variables have a positive association. If they trend downward, the association is negative. If there is no pattern, we say there is little or no linear association.</p>

        <h3>Measuring the centre and spread</h3>
        <p>The <strong>mean</strong> is the sum of the values divided by how many there are. For quiz scores \(6, 8, 7, 10, 9\), the mean is \((6+8+7+10+9)/5 = 40/5 = 8\). The mean summarises a typical value, but it does not tell us everything. The two datasets \(7, 8, 9\) and \(2, 8, 14\) both have mean 8; the second is far more spread out.</p>

        <div class="formula-box">
          <div class="formula-box__label">The mean</div>
          \[ \bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i \]
          <p class="formula-box__caption">\(\bar{x}\) is “x-bar”; \(n\) is the number of values; the \(\sum\) symbol means add up all the \(x_i\).</p>
        </div>

        <p>Later, in the Mathematics reference, you will meet <strong>variance</strong> and <strong>standard deviation</strong>, which measure spread. For now, notice how they matter in AI: a feature such as income (thousands of dollars) and a feature such as age (tens of years) have very different spreads. Models often work better when features are scaled to similar ranges.</p>

        <h3>Correlation is not causation</h3>
        <p>Two variables can be correlated because one causes the other, because both are caused by a third factor, or by coincidence. Ice-cream sales and drowning incidents rise together — because both are more common in hot weather, not because ice cream causes drowning. A machine-learning model trained only on observational data may learn such spurious correlations. When the model is used in a new setting, those shortcuts can fail or cause harm.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Caution</div>
          <p>A strong pattern in data is evidence of a statistical relationship, not proof of a causal one. Before trusting an AI system’s prediction, ask what data it learned from and whether the same relationship will hold where the system is actually used.</p>
        </div>
      `,
    },
    {
      id: 'interactive-coordinate',
      title: 'Interactive: The Coordinate Plane',
      teach: [
        'Change the gradient m and watch the line tilt around its intercept.',
        'Change the intercept c and watch the whole line shift up or down.',
        'Enter a value of x to see exactly how the corresponding y is calculated.',
      ],
      body: raw`
        <p class="lead">Use the demonstration below to build intuition for \(y = mx + c\). Try each of these experiments before moving on:</p>
        <ul>
          <li>Set \(m = 2\) and \(c = 1\). Predict the value of \(y\) when \(x = 3\), then check it.</li>
          <li>Keep \(c\) fixed and change \(m\) from positive to negative. What happens to the line?</li>
          <li>Set \(m = 0\). What does the “line” look like? Why is this still a linear function?</li>
          <li>Set \(m = 1\) and vary \(c\). Describe how the line moves.</li>
        </ul>
      `,
    },
    {
      id: 'synthesis',
      title: 'Putting the Pieces Together',
      teach: [
        'A dataset is a matrix; each example is a vector of features.',
        'A model is a function with adjustable parameters.',
        'A linear model is a line; its error is measured with statistics and optimised step by step.',
        'Probability describes uncertainty, and matrices make the calculations fast.',
      ],
      body: raw`
        <p class="lead">It can be hard to see how these topics fit together when they are studied separately. Here is the map for the rest of the course.</p>

        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Idea from this lesson</th><th>Where it is used next</th></tr></thead>
            <tbody>
              <tr><td>Functions and lines</td><td>Lessons 03–04: linear regression, loss functions and derivatives.</td></tr>
              <tr><td>Vectors</td><td>Lesson 05: a neuron combines an input vector with a weight vector. Lesson 08: word embeddings.</td></tr>
              <tr><td>Matrices</td><td>Lesson 06: each neural-network layer multiplies by a weight matrix. Lesson 08: query, key and value matrices.</td></tr>
              <tr><td>Probability</td><td>Lesson 08: softmax turns scores into a probability distribution over tokens.</td></tr>
              <tr><td>Statistical relationships</td><td>Lessons 01, 03 and 09: learning patterns from data, evaluating models and avoiding spurious correlations.</td></tr>
            </tbody>
          </table>
        </div>

        <p>You now have the vocabulary. In the next lesson you will use a line, a loss function and a dataset to build your first complete learning system: linear regression.</p>
      `,
    },
  ],
  demo: {
    section: 'interactive-coordinate',
    lab: 'coordinate-plane',
  },
  knowledgeCheck: [
    {
      id: 'k1',
      question: 'In the equation y = 3x − 2, what does the number 3 tell you?',
      options: [
        'The value of y when x = 0',
        'The gradient: y increases by 3 for every 1-unit increase in x',
        'The total number of points on the line',
        'The value of x when y = 0',
      ],
      answer: 1,
      explanation:
        'In y = mx + c, m is the gradient. Here m = 3, so each step of 1 to the right raises y by 3. The number −2 is the y-intercept.',
    },
    {
      id: 'k2',
      question: 'A vector describes a car by [top speed, seats, fuel efficiency]. What is the dimension of this vector?',
      options: ['1', '2', '3', 'It depends on the units'],
      answer: 2,
      explanation:
        'Dimension means the number of components. This vector has three components, so its dimension is 3.',
    },
    {
      id: 'k3',
      question: 'A matrix has 4 rows and 6 columns. What is its shape?',
      options: ['6 × 4', '4 × 6', '24', '10'],
      answer: 1,
      explanation:
        'Matrix shape is always written as rows × columns, so this matrix is 4 × 6.',
    },
    {
      id: 'k4',
      question: 'A bag has 5 red, 2 yellow and 3 white marbles. One marble is chosen at random. What is P(not red)?',
      options: ['1/2', '5/10', '1/5', '3/10'],
      answer: 0,
      explanation:
        'There are 10 marbles in total and 5 are not red (2 yellow + 3 white), so P(not red) = 5/10 = 1/2. Equivalently, 1 − P(red) = 1 − 5/10 = 1/2.',
    },
    {
      id: 'k5',
      question: 'A study finds that towns with more bookshops have higher average income. Which conclusion is best supported?',
      options: [
        'Opening more bookshops will make a town richer.',
        'There is a positive statistical association, but causation has not been established.',
        'Income causes people to read more.',
        'The data must be wrong because the variables cannot be related.',
      ],
      answer: 1,
      explanation:
        'The data show a positive association. It could be caused by a third factor (for example, larger or wealthier towns support more bookshops and have higher incomes), by reverse causation, or by coincidence. Correlation alone does not establish causation.',
    },
  ],
  summary: [
    'A function y = f(x) turns each input into one output. Models are functions with adjustable parameters.',
    'The line y = mx + c has gradient m and y-intercept c. Changing m tilts the line; changing c shifts it.',
    'Vectors store features for one example; matrices store datasets or weight tables.',
    'Probability assigns likelihoods between 0 and 1. AI systems use it to express uncertainty, and a model’s probabilities can be wrong.',
    'Statistical relationships describe patterns in data, but correlation does not prove causation.',
  ],
  furtherReading: [
    {
      title: 'Mathematics for Machine Learning',
      authors: 'Marc Peter Deisenroth, A. Aldo Faisal and Cheng Soon Ong',
      source: 'Cambridge University Press (2020); free PDF online',
      url: 'https://mml-book.github.io/',
      note: 'A rigorous, free textbook. Parts I–II cover the linear algebra and probability introduced here at a deeper level.',
    },
    {
      title: 'Essence of Linear Algebra',
      authors: 'Grant Sanderson (3Blue1Brown)',
      source: 'Video series',
      url: 'https://www.3blue1brown.com/topics/linear-algebra',
      note: 'Visual explanations of vectors, matrices and linear transformations.',
    },
    {
      title: 'College Algebra 2e',
      authors: 'OpenStax',
      source: 'Open educational textbook',
      url: 'https://openstax.org/details/books/college-algebra-2e',
      note: 'Review of functions, linear equations and exponents with practice exercises.',
    },
    {
      title: 'Seeing Theory',
      authors: 'Daniel Kunin, Jingru Guo, Tyler Dae Devlin and Daniel Xiang',
      source: 'Brown University interactive resource',
      url: 'https://seeing-theory.brown.edu/',
      note: 'Interactive visual introduction to probability and statistics.',
    },
  ],
  worksheet: {
    title: 'Worksheet 02 · Mathematical Foundations of AI',
    instructions:
      'Show your working for calculation questions. You may use a calculator, but write down the formula you are using.',
    tasks: [
      {
        prompt: raw`<strong>1. Functions.</strong> For \(f(x) = 4x - 3\), calculate \(f(2)\), \(f(0)\) and \(f(-1.5)\). Then solve \(f(x) = 17\).`,
        lines: 4,
        answer: raw`\(f(2)=5\), \(f(0)=-3\), \(f(-1.5)=-9\). For \(f(x)=17\): \(4x-3=17\), \(4x=20\), so \(x=5\).`,
      },
      {
        prompt: raw`<strong>2. Lines.</strong> A line has equation \(y = -2x + 5\). (a) State its gradient and \(y\)-intercept. (b) Find \(y\) when \(x = 3\). (c) Find \(x\) when \(y = 1\). (d) Does the line rise or fall as \(x\) increases? Explain.`,
        lines: 5,
        answer: raw`(a) Gradient \(m=-2\); \(y\)-intercept \(c=5\). (b) \(y=-2(3)+5=-1\). (c) \(1=-2x+5\), so \(2x=4\) and \(x=2\). (d) It falls, because the gradient is negative.`,
      },
      {
        prompt: raw`<strong>3. Vectors and matrices.</strong> A student is described by the vector \([0.82,\ 3,\ 7]\): attendance rate, hours of study per week, hours of sleep per night. (a) What is the dimension? (b) A second student is \([0.90,\ 2,\ 8]\). Add the two vectors. (c) A class dataset has 30 students and 3 features. If each row is a student, what is the shape of the data matrix?`,
        lines: 3,
        answer: raw`(a) 3. (b) \([1.72,\ 5,\ 15]\). (c) \(30 \times 3\).`,
      },
      {
        prompt: raw`<strong>4. Probability.</strong> A spinner has 8 equal sectors numbered 1 to 8. Find: (a) \(P(\text{an even number})\); (b) \(P(\text{a number greater than 5})\); (c) \(P(\text{not a multiple of 3})\).`,
        lines: 4,
        answer: raw`(a) Even numbers 2, 4, 6, 8: \(4/8 = 1/2\). (b) 6, 7, 8: \(3/8\). (c) Multiples of 3 are 3 and 6 (2 outcomes), so not a multiple of 3 is \(6/8 = 3/4\).`,
      },
      {
        prompt: '<strong>5. Explain.</strong> A news headline says: “Students who own more books get higher grades, so buying books raises grades.” Explain why this headline may be misleading. Use the phrase “correlation is not causation” in your answer.',
        lines: 4,
        answer: 'The data show a correlation, but other explanations are possible: students from wealthier or more educated homes may own more books and also have more academic support; students who enjoy reading may both buy books and earn higher grades. Correlation is not causation: without a controlled experiment, we cannot conclude that buying books itself raises grades.',
      },
      {
        prompt: '<strong>6. Connect to AI.</strong> Choose one idea from this lesson (functions, vectors, matrices or probability) and explain in two or three sentences how it is used in an AI system.',
        lines: 4,
        answer: 'Accept any accurate connection. Examples: a model is a function that maps inputs to predictions; an image is represented as a vector of pixel values or an embedding; a neural-network layer multiplies its input by a weight matrix; a language model outputs a probability for each possible next token.',
      },
    ],
  },
};
