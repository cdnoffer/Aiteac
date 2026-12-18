const raw = String.raw;

export default {
  id: 4,
  slug: 'how-machines-learn',
  title: 'How Machines Learn: Optimisation',
  categoryId: 'ml',
  duration: 40,
  level: 'Core',
  description:
    'Loss functions, derivatives and gradient descent: how a machine turns prediction errors into a step-by-step search for better parameters.',
  essentialQuestion: 'How does a machine know which way to adjust its parameters?',
  objectives: [
    'Describe what it means for a machine to learn from data.',
    'Distinguish parameters from hyperparameters.',
    'Explain what a loss function measures and why lower is better.',
    'Interpret a derivative as a slope and a direction of change.',
    'Apply the gradient descent update and explain the effect of the learning rate.',
  ],
  sections: [
    {
      id: 'what-is-learning',
      title: 'What Does It Mean for a Machine to Learn?',
      teach: [
        'A machine learns when it improves at a task through experience — here, training data — without every rule being written by hand.',
        'The model makes predictions, a loss function measures the errors, and an update rule adjusts the parameters.',
        'This loop repeats many times. Each pass through the data is an epoch.',
        'Learning is not memorising the training answers; it is finding parameters that work on new examples too.',
      ],
      body: raw`
        <p class="lead">In Lesson 03 we found the best line using a closed-form formula. But most modern models are far too complicated for exact formulas. Instead, they learn by repeating a simple loop: predict, measure the error, adjust.</p>

        <p>Computer scientist Tom Mitchell offered a widely used definition: a computer program is said to learn from experience \(E\) with respect to some class of tasks \(T\) and performance measure \(P\) if its performance at tasks in \(T\), as measured by \(P\), improves with experience \(E\). For our regression model, \(T\) is predicting a number, \(E\) is a set of labelled examples and \(P\) is a low MSE.</p>

        <div class="callout callout--definition">
          <div class="callout__label">The training loop</div>
          <ol class="steps">
            <li><span>Initialise the parameters</span> with starting values (often small random numbers).</li>
            <li><span>Predict</span> the output for each training example using the current parameters.</li>
            <li><span>Measure the loss</span> — how wrong the predictions are on average.</li>
            <li><span>Compute the gradient</span> to learn how the loss would change if each parameter changed.</li>
            <li><span>Update the parameters</span> by taking a small step that lowers the loss.</li>
            <li><span>Repeat</span> steps 2–5 until the loss stops improving or a set number of iterations is reached.</li>
          </ol>
        </div>

        <p>This loop is the engine of nearly all modern machine learning, from a single regression line to a large language model. The details change — the model, the loss and the optimiser — but the structure stays remarkably constant.</p>
      `,
    },
    {
      id: 'data-parameters',
      title: 'Training Data and Parameters',
      teach: [
        'Training data is the collection of examples used to adjust the model. Each example has an input and (in supervised learning) a target.',
        'Parameters are numbers the model learns from data, such as weights and biases.',
        'Hyperparameters are settings chosen by the human, such as the learning rate or the number of hidden layers.',
        'The same model can produce different parameters depending on its starting point and training data.',
      ],
      body: raw`
        <p class="lead">Before a model can learn, we need three ingredients: examples, a model with adjustable numbers, and a way to score its predictions.</p>

        <p>Our running dataset for this lesson has four examples. Each pair \((x_i, y_i)\) is one training example: an input and its correct output.</p>

        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Example \(i\)</th><th>Input \(x_i\)</th><th>Target \(y_i\)</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>1</td><td>2.1</td></tr>
              <tr><td>2</td><td>2</td><td>3.9</td></tr>
              <tr><td>3</td><td>3</td><td>6.2</td></tr>
              <tr><td>4</td><td>4</td><td>8.1</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Parameters versus hyperparameters</h3>
        <p>To keep the mathematics focused, we will use a model with no bias: \(\hat{y} = wx\). It has one <strong>parameter</strong>, the weight \(w\). The learning algorithm adjusts \(w\) automatically. By contrast, the <strong>learning rate</strong> \(\alpha\) and the initial value \(w_0\) are <strong>hyperparameters</strong>: a human (or a separate tuning procedure) chooses them, and the gradient update does not change them.</p>

        <div class="callout callout--note">
          <div class="callout__label">Why omit the bias?</div>
          <p>Leaving out \(b\) lets us draw the loss landscape as a simple two-dimensional curve: horizontal axis \(w\), vertical axis loss. The same ideas apply with many parameters, but the picture becomes a high-dimensional surface that we cannot draw directly.</p>
        </div>
      `,
    },
    {
      id: 'loss-functions',
      title: 'Loss Functions: Turning Error into a Number',
      teach: [
        'For ŷ = wx, the MSE loss is J(w) = (1/n) Σ(yᵢ − wxᵢ)².',
        'J(w) depends only on w. Changing w changes the loss.',
        'The graph of J(w) is a bowl-shaped parabola because the errors are squared.',
        'The bottom of the bowl is the value of w with the smallest possible MSE.',
      ],
      formula: {
        tex: raw`J(w) = \frac{1}{n}\sum_{i=1}^{n}(y_i - wx_i)^2`,
        caption: 'The loss as a function of the single parameter w.',
      },
      body: raw`
        <p class="lead">A <strong>loss function</strong> turns “how wrong is the model?” into a single number. For regression we use the mean squared error, now written as a function of the parameter \(w\).</p>

        <div class="formula-box">
          <div class="formula-box__label">Mean squared error as a loss function</div>
          \[ J(w) = \frac{1}{n}\sum_{i=1}^{n}(y_i - wx_i)^2 \]
          <p class="formula-box__caption">\(J(w)\) is the average squared error when the weight is \(w\). Our goal is to find the \(w\) that makes \(J(w)\) as small as possible.</p>
        </div>

        <p>Let us expand this for our four points. The predictions are \(w, 2w, 3w, 4w\). So</p>
        \[ J(w) = \frac{(2.1-w)^2 + (3.9-2w)^2 + (6.2-3w)^2 + (8.1-4w)^2}{4}. \]
        <p>Expanding the squares and collecting terms gives a quadratic:</p>
        \[ J(w) = 7.5w^2 - 30.45w + 30.9175. \]
        <p>You do not need to expand it by hand to use it, but the expanded form reveals the shape: a parabola opening upward. Its lowest point is at \(w = 2.03\), where \(J(2.03) = 0.01075\).</p>

        <div class="callout callout--ai">
          <div class="callout__label">The loss landscape</div>
          <p>Think of \(w\) as a position along the ground and \(J(w)\) as the height of the terrain. Training means finding the lowest valley. For this model the terrain is a single smooth bowl. For a deep neural network the terrain has billions of dimensions and is far more rugged — but the goal is still to reduce the loss.</p>
        </div>
      `,
    },
    {
      id: 'derivatives-intuition',
      title: 'Derivatives Without Calculus',
      teach: [
        'A derivative measures how steeply a function changes at a point — its slope.',
        'For the loss J(w), the derivative J′(w) tells us how much J changes if w increases by a tiny amount.',
        'If J′(w) is negative, increasing w lowers the loss, so we should move right (increase w).',
        'If J′(w) is positive, increasing w raises the loss, so we should move left (decrease w).',
        'At the minimum, the derivative is zero: the curve is flat.',
      ],
      formula: {
        tex: raw`J(w) = 7.5w^2 - 30.45w + 30.9175 \quad\Longrightarrow\quad J'(w) = 15w - 30.45`,
        caption: 'The derivative of our quadratic loss: a straight line that is zero at w = 2.03.',
      },
      body: raw`
        <p class="lead">How can we lower the loss without trying every possible value of \(w\)? We need to know which way the loss slopes at our current position. That is what a derivative tells us.</p>

        <p>The <strong>derivative</strong> of a function at a point is the slope of its graph there, or equivalently the instantaneous rate of change. For a straight line \(y=mx+c\), the slope is the same everywhere: \(m\). For a curve, the slope changes from point to point.</p>

        <div class="formula-box">
          <div class="formula-box__label">Derivative of the loss</div>
          \[ J(w) = 7.5w^2 - 30.45w + 30.9175, \qquad J'(w) = 15w - 30.45 \]
          <p class="formula-box__caption">\(J'(w)\) is read “J prime of w”. It is the slope of the loss curve at \(w\).</p>
        </div>

        <p>We can find the derivative using the power rule: the derivative of \(aw^2\) is \(2aw\), the derivative of \(bw\) is \(b\), and the derivative of a constant is 0. So the derivative of \(7.5w^2 - 30.45w + 30.9175\) is \(15w - 30.45\).</p>

        <h3>Reading the sign</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Current \(w\)</th><th>Derivative \(J'(w)\)</th><th>What it means</th><th>Which way to move?</th></tr></thead>
            <tbody>
              <tr><td>0</td><td>−30.45</td><td>The curve slopes downward as we move right.</td><td>Increase \(w\) (move right).</td></tr>
              <tr><td>1.827</td><td>−3.045</td><td>Still downhill to the right, but less steep.</td><td>Increase \(w\) a little.</td></tr>
              <tr><td>2.03</td><td>0</td><td>The curve is flat.</td><td>At the minimum: stop.</td></tr>
              <tr><td>3</td><td>14.55</td><td>The curve slopes upward as we move right.</td><td>Decrease \(w\) (move left).</td></tr>
            </tbody>
          </table>
        </div>

        <p>Notice the pattern: <strong>move in the opposite direction to the sign of the derivative</strong>. That single sentence is the idea behind gradient descent. If the slope is negative, stepping right goes downhill; so we subtract a negative number, which means adding. If the slope is positive, stepping left goes downhill; we subtract a positive number. The formula \(w_{\text{new}} = w_{\text{old}} - \alpha J'(w_{\text{old}})\) encodes both cases at once.</p>

        <div class="callout callout--note">
          <div class="callout__label">Why not just jump to where the slope is zero?</div>
          <p>For this one-parameter bowl, we could solve \(15w-30.45=0\) directly. But a neural network’s loss depends on millions of parameters, and there is no simple equation to solve. Gradient descent uses only local slope information, so it scales to huge models.</p>
        </div>
      `,
    },
    {
      id: 'gradient-descent',
      title: 'Gradient Descent: Walking Downhill',
      image: {
        src: 'assets/images/gradient-descent.png',
        alt: 'Contour plot with arrows following gradient descent steps into the centre of nested rings.',
        caption: 'On a contour map, each gradient descent step moves downhill, across the contour lines.',
        credit: 'Zerodamage (based on Olegalexandrov) · Public domain',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:Gradient_descent.svg',
      },
      teach: [
        'The update rule is w_new = w_old − α J′(w_old).',
        'α is the learning rate: it controls how large each step is.',
        'The gradient J′(w) gives the direction; α scales the step size.',
        'Repeat the update, recomputing the derivative each time, and the parameter approaches the minimum.',
      ],
      formula: {
        tex: raw`\theta_{\text{new}} = \theta_{\text{old}} - \alpha\nabla J(\theta)`,
        caption: 'The general gradient descent update. Here θ is just w, and ∇J(θ) is J′(w).',
      },
      body: raw`
        <p class="lead"><strong>Gradient descent</strong> is an algorithm for finding a low point of a function by repeatedly taking small steps downhill. It is the basic optimisation method behind most machine learning.</p>

        <div class="formula-box">
          <div class="formula-box__label">General update rule</div>
          \[ \theta_{\text{new}} = \theta_{\text{old}} - \alpha\nabla J(\theta) \]
          <p class="formula-box__caption">For one parameter \(w\), this becomes \(w_{\text{new}} = w_{\text{old}} - \alpha J'(w_{\text{old}})\).</p>
        </div>

        <div class="table-wrap">
          <table class="symbol-table">
            <thead><tr><th>Symbol</th><th>Meaning</th><th>Role in the update</th></tr></thead>
            <tbody>
              <tr><td>\(\theta\)</td><td>The parameter(s) being learned. Here \(\theta = w\).</td><td>The position on the loss landscape.</td></tr>
              <tr><td>\(J(\theta)\)</td><td>The loss function.</td><td>Measures how bad the current parameters are.</td></tr>
              <tr><td>\(\nabla J(\theta)\)</td><td>The gradient: the derivative(s) of the loss. Here \(J'(w)\).</td><td>Points uphill; tells us the direction of steepest increase.</td></tr>
              <tr><td>\(\alpha\)</td><td>The learning rate.</td><td>Controls the size of the step.</td></tr>
              <tr><td>\(-\)</td><td>Minus sign.</td><td>Moves opposite to the gradient, i.e. downhill.</td></tr>
            </tbody>
          </table>
        </div>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>Three steps of gradient descent</h4>
          <p>Use \(J(w)=7.5w^2-30.45w+30.9175\), so \(J'(w)=15w-30.45\). Start at \(w_0=0\) with learning rate \(\alpha=0.06\).</p>
          <ol class="steps">
            <li><span>At \(w_0=0\):</span> \(J'(0)=-30.45\), so \(w_1 = 0 - 0.06(-30.45) = 1.827\). The loss falls from \(30.9175\) to \(0.3198\).</li>
            <li><span>At \(w_1=1.827\):</span> \(J'(1.827)=15(1.827)-30.45=-3.045\), so \(w_2 = 1.827 - 0.06(-3.045) = 2.0097\). The loss is now \(0.01384\).</li>
            <li><span>At \(w_2=2.0097\):</span> \(J'(2.0097)=-0.3045\), so \(w_3 = 2.0097 - 0.06(-0.3045) = 2.02797\). The loss is \(0.01078\), very close to the minimum \(0.01075\) at \(w=2.03\).</li>
          </ol>
          <p class="answer"><strong>Result:</strong> after only three steps, the weight has moved from \(0\) to about \(2.028\). As the slope gets flatter near the bottom, the steps automatically become smaller.</p>
        </div>

        <p>The algorithm does not know in advance that the minimum is at 2.03. It discovers it by repeatedly asking one local question: “Which way is downhill from here, and how steep is it?”</p>
      `,
    },
    {
      id: 'learning-rate',
      title: 'Learning Rates: Too Small, Too Large',
      teach: [
        'A tiny learning rate makes progress painfully slow.',
        'A suitable learning rate reaches the minimum in a few steps.',
        'A learning rate that is too large can overshoot, oscillate or diverge so the loss grows.',
        'For this particular bowl, the error shrinks only when 0 < α < 2/15 ≈ 0.1333.',
      ],
      body: raw`
        <p class="lead">The learning rate \(\alpha\) is the most important hyperparameter in gradient descent. It multiplies the gradient, so it directly sets the size of each step.</p>

        <p>For our loss \(J(w)=7.5w^2-30.45w+30.9175\), the gradient is \(J'(w)=15w-30.45=15(w-2.03)\). If we write the distance from the minimum as \(e=w-2.03\), the update becomes</p>
        \[ e_{\text{new}} = e - \alpha(15e) = (1-15\alpha)e. \]
        <p>So each step multiplies the distance from the minimum by the factor \((1-15\alpha)\). That single number tells us almost everything:</p>

        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Learning rate \(\alpha\)</th><th>Factor \(1-15\alpha\)</th><th>Behaviour</th><th>Verdict</th></tr></thead>
            <tbody>
              <tr><td>0.005</td><td>0.925</td><td>Error shrinks by only 7.5% per step</td><td>Too small — very slow</td></tr>
              <tr><td>0.06</td><td>0.10</td><td>Error drops to 10% of its size each step</td><td>Fast, stable convergence</td></tr>
              <tr><td>0.10</td><td>−0.50</td><td>Overshoots back and forth, shrinking each time</td><td>Converges, with oscillation</td></tr>
              <tr><td>0.1333</td><td>≈ −1.00</td><td>Flips to the other side by the same distance forever</td><td>Oscillates, never settles</td></tr>
              <tr><td>0.14</td><td>−1.10</td><td>Overshoots by more each step</td><td>Diverges — loss explodes</td></tr>
            </tbody>
          </table>
        </div>

        <div class="callout callout--warning">
          <div class="callout__label">Why “too large” is dangerous</div>
          <p>When \(\alpha\) is too large, a step crosses the valley and lands higher on the opposite side. The next gradient is even larger, so the following step overshoots even further. In a real network this appears as a loss that jumps around wildly or becomes <em>NaN</em> (not a number) because the values overflow.</p>
        </div>

        <p>In practice, the best learning rate is not universal. It depends on the scale of the loss, the parameters and the optimiser. Modern deep learning often starts with a moderate rate and gradually reduces it, or uses adaptive methods such as Adam that adjust each parameter’s step size.</p>
      `,
    },
    {
      id: 'interactive-gradient',
      title: 'Interactive: Gradient Descent in Action',
      teach: [
        'Choose a learning rate and a starting weight, then run the optimisation step by step.',
        'Watch the point on the loss curve, the trajectory on the w-axis and the table of values.',
        'Try one learning rate from each column: too small, balanced and too large.',
      ],
      body: raw`
        <p class="lead">The demonstration solves the exact problem from this lesson: \(J(w)=7.5w^2-30.45w+30.9175\). Every step is computed live, not animated from a recording.</p>
        <ul>
          <li>Start with the <strong>Balanced</strong> preset and press <strong>Step</strong> a few times. How many steps until the change is tiny?</li>
          <li>Switch to the <strong>Too small</strong> preset. Run ten steps. Has the point moved far?</li>
          <li>Switch to the <strong>Too large</strong> preset. What happens to the loss after a few steps? Why does the point disappear off the chart?</li>
          <li>Set the initial weight to the right of the minimum, around 4, and use the balanced rate. Does gradient descent still find the bottom?</li>
        </ul>
      `,
    },
    {
      id: 'beyond-simple',
      title: 'From One Parameter to Millions',
      teach: [
        'Real models have many parameters, so the derivative becomes a gradient vector of partial derivatives.',
        'The update rule has the same form: subtract the learning rate times the gradient.',
        'Stochastic gradient descent uses small batches of data instead of the whole dataset each step.',
        'A low training loss is not the goal by itself; the model must generalise to new data.',
      ],
      body: raw`
        <p class="lead">Our one-parameter example captures the core idea, but real models have thousands or billions of parameters. How does gradient descent scale up?</p>

        <h3>From derivative to gradient</h3>
        <p>When the loss depends on several parameters, say \(w_1, w_2, \ldots, w_d\), we compute a partial derivative for each one: how the loss changes if only that parameter is nudged. Together these partial derivatives form the <strong>gradient vector</strong> \(\nabla J\). The update rule stays the same in form:</p>
        \[ \theta_{\text{new}} = \theta_{\text{old}} - \alpha \nabla J(\theta_{\text{old}}). \]
        <p>Every parameter is adjusted at once, each in the direction that lowers the loss most directly for that parameter, scaled by the shared learning rate.</p>

        <h3>Stochastic and mini-batch gradient descent</h3>
        <p>Computing the loss and gradient over the entire dataset for every single step can be expensive. Instead, practitioners usually use <strong>mini-batch gradient descent</strong>: sample a small batch of examples, compute an estimate of the gradient on that batch, and take a step. The estimate is noisy, but it is fast and often helps the optimiser escape flat or poor regions. When the batch is a single example, the method is called stochastic gradient descent (SGD).</p>

        <h3>More than one valley</h3>
        <p>Our bowl has one minimum, so gradient descent is guaranteed to reach it if the learning rate is suitable. Deep networks have non-convex loss surfaces with many flat directions and saddle points. Remarkably, variants of gradient descent still work very well in practice, but there is no general guarantee that they find the global minimum or that a low training loss means good performance on new data. That is why Lesson 09 is devoted to generalisation, overfitting and reliability.</p>

        <div class="callout callout--ai">
          <div class="callout__label">The training loop, upgraded</div>
          <p>In a neural network, the gradient of the loss with respect to every weight is computed efficiently by backpropagation (Lesson 06) and then fed into an optimiser such as gradient descent with momentum or Adam. The names change, the dimensions grow, but the underlying question is the same one we answered here: <em>which way is downhill?</em></p>
        </div>
      `,
    },
  ],
  demo: {
    section: 'interactive-gradient',
    lab: 'gradient-descent',
  },
  knowledgeCheck: [
    {
      id: 'k1',
      question: 'In gradient descent, which quantity is a hyperparameter chosen by the human rather than learned from the gradient?',
      options: ['The weight w', 'The learning rate α', 'The derivative J′(w)', 'The bias b'],
      answer: 1,
      explanation:
        'The learning rate α controls the step size and is a hyperparameter. Parameters such as weights and biases are adjusted by the training algorithm.',
    },
    {
      id: 'k2',
      question: 'At the current weight w, the derivative of the loss is J′(w) = −4. What should gradient descent do?',
      options: [
        'Decrease w, because the derivative is negative.',
        'Increase w, because subtracting a negative gradient increases w and moves downhill.',
        'Leave w unchanged because the loss is already minimal.',
        'Set w to zero.',
      ],
      answer: 1,
      explanation:
        'A negative derivative means the loss decreases as w increases. The update w_new = w − α(−4) = w + 4α increases w.',
    },
    {
      id: 'k3',
      question: 'A loss function has derivative J′(w) = 2w − 8. Using α = 0.1 and starting at w = 0, what is w after one update?',
      options: ['0.8', '−0.8', '8', '4'],
      answer: 0,
      explanation:
        'At w = 0, J′(0) = −8. Then w_new = 0 − 0.1(−8) = 0.8.',
    },
    {
      id: 'k4',
      question: 'During gradient descent, the loss starts small, then grows larger and larger with every step. What is the most likely cause?',
      options: [
        'The learning rate is too small.',
        'The learning rate is too large, causing the steps to overshoot and diverge.',
        'The model has too little training data to compute any gradient.',
        'The derivative is zero.',
      ],
      answer: 1,
      explanation:
        'Divergence — a loss that grows — is the classic symptom of an excessively large learning rate. Each step overshoots the minimum by more than the previous one.',
    },
    {
      id: 'k5',
      question: 'Why does gradient descent need to recompute the gradient after each parameter update?',
      options: [
        'Because the learning rate changes automatically every step.',
        'Because the slope of the loss function is different at the new parameter value.',
        'Because the training data changes after every update.',
        'It does not; the first gradient can be reused for every step.',
      ],
      answer: 1,
      explanation:
        'The gradient is local: it describes the slope at the current position. After moving to a new parameter value, the slope is generally different, so it must be computed again.',
    },
  ],
  summary: [
    'Machine learning follows a loop: predict, measure loss, compute gradients, update parameters, repeat.',
    'Parameters (weights, biases) are learned; hyperparameters (learning rate, initial value) are chosen.',
    'A loss function turns prediction errors into one number. Our regression loss J(w) is a quadratic bowl.',
    'The derivative J′(w) gives the slope of the loss. Gradient descent moves opposite to it: w_new = w_old − α J′(w_old).',
    'The learning rate controls step size: too small is slow, too large can overshoot or diverge.',
    'Real models use gradient vectors and mini-batches, but the core update rule is the same.',
  ],
  furtherReading: [
    {
      title: 'An Overview of Gradient Descent Optimization Algorithms',
      authors: 'Sebastian Ruder',
      source: 'arXiv:1609.04747 (2016)',
      url: 'https://arxiv.org/abs/1609.04747',
      note: 'A widely cited survey of gradient descent variants, momentum, Adagrad, RMSProp and Adam.',
    },
    {
      title: 'Essence of Calculus',
      authors: 'Grant Sanderson (3Blue1Brown)',
      source: 'Video series',
      url: 'https://www.3blue1brown.com/topics/calculus',
      note: 'Visual introduction to derivatives, the chain rule and optimisation.',
    },
    {
      title: 'Mathematics for Machine Learning',
      authors: 'Marc Peter Deisenroth, A. Aldo Faisal and Cheng Soon Ong',
      source: 'Cambridge University Press (2020); free PDF online',
      url: 'https://mml-book.github.io/',
      note: 'Chapters 5–7 cover vector calculus, gradients and gradient-based optimisation rigorously.',
    },
    {
      title: 'Deep Learning',
      authors: 'Ian Goodfellow, Yoshua Bengio and Aaron Courville',
      source: 'MIT Press (2016); free online',
      url: 'https://www.deeplearningbook.org/',
      note: 'Chapter 4 covers numerical computation, gradient-based optimisation and the calculus behind it.',
    },
  ],
  worksheet: {
    title: 'Worksheet 04 · How Machines Learn',
    instructions:
      'Use the data (1, 2.1), (2, 3.9), (3, 6.2), (4, 8.1) with the model ŷ = wx and loss J(w) = (1/4)Σ(yᵢ − wxᵢ)². You are given J(w) = 7.5w² − 30.45w + 30.9175 and J′(w) = 15w − 30.45.',
    tasks: [
      {
        prompt: '<strong>1. Interpret the loss.</strong> Calculate J(1) and J(2) using the formula. Which weight gives the lower loss on this data?</p>',
        lines: 4,
        answer: 'J(1) = 7.5 − 30.45 + 30.9175 = 7.9675. J(2) = 7.5(4) − 30.45(2) + 30.9175 = 30 − 60.9 + 30.9175 = 0.0175. w = 2 gives the much lower loss.',
      },
      {
        prompt: '<strong>2. Derivative.</strong> Calculate J′(0), J′(2) and J′(4). For each, state whether gradient descent should increase or decrease w.',
        lines: 4,
        answer: 'J′(0) = −30.45 → increase w. J′(2) = −0.45 → increase w (slightly). J′(4) = 29.55 → decrease w.',
      },
      {
        prompt: '<strong>3. Two updates.</strong> Starting from w₀ = 0 with learning rate α = 0.06, compute w₁ and w₂. Show the gradient you used at each step.',
        lines: 5,
        answer: 'Step 1: J′(0) = −30.45; w₁ = 0 − 0.06(−30.45) = 1.827. Step 2: J′(1.827) = 15(1.827) − 30.45 = −3.045; w₂ = 1.827 − 0.06(−3.045) = 2.0097.',
      },
      {
        prompt: '<strong>4. Learning rates.</strong> For this loss, the distance from the minimum is multiplied by (1 − 15α) each step. Describe what happens for α = 0.005, α = 0.06 and α = 0.14. Which would you choose, and why?',
        lines: 5,
        answer: 'α = 0.005 gives factor 0.925: converges very slowly. α = 0.06 gives factor 0.10: converges rapidly and smoothly. α = 0.14 gives factor −1.1: each step overshoots by more and the loss diverges. Choose α = 0.06 (or a similar stable value); it reaches the minimum quickly without oscillating wildly or diverging.',
      },
      {
        prompt: '<strong>5. Concepts.</strong> (a) Give one example of a parameter and one example of a hyperparameter in this lesson. (b) Explain in your own words why the minus sign is essential in gradient descent.',
        lines: 4,
        answer: '(a) Parameter: w (learned). Hyperparameter: learning rate α, or initial weight w₀. (b) The gradient points uphill (toward increasing loss). Subtracting it moves in the opposite direction, downhill, so the loss decreases.',
      },
      {
        prompt: '<strong>6. Explain.</strong> A classmate says: “If the learning rate is bigger, the model learns faster, so we should make it as large as possible.” Explain why this is not true, using the idea of overshooting.',
        lines: 4,
        answer: 'If the step is too large, it can jump across the minimum to the other side of the valley, where the gradient is even larger. The next step overshoots even further. Instead of converging, the weight and loss oscillate and may diverge.',
      },
    ],
  },
};
