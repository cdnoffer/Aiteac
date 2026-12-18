// Mathematics reference library. `notation` values are TeX source without delimiters.
// `example` and `aiConnection` are trusted HTML strings rendered by the Mathematics view.
const raw = String.raw;

export const MATH_LEVELS = ['Introductory', 'Intermediate', 'Advanced'];

export const MATH_GROUPS = [
  {
    id: 'algebra',
    code: 'A',
    title: 'Algebra',
    blurb: 'The language of variables, relationships and change that every model is written in.',
    topics: [
      {
        id: 'variables',
        title: 'Variables',
        level: 'Introductory',
        definition:
          'A variable is a symbol that stands for a number or quantity that can change. In an equation or model, variables are given letters so that we can describe a whole family of situations at once.',
        notation: raw`y = mx + c`,
        symbols: [
          { symbol: 'x', meaning: 'The input or independent variable.' },
          { symbol: 'y', meaning: 'The output or dependent variable.' },
          { symbol: 'm, c', meaning: 'Numbers that stay fixed for a particular line: its gradient and intercept.' },
        ],
        example: raw`
          <p>A taxi charges a fixed pick-up fee of $3 plus $2 for every kilometre travelled. Let \(x\) be the distance in kilometres and \(C\) the total cost in dollars.</p>
          <p>The relationship is \(C = 2x + 3\). If \(x = 5\), then \(C = 2(5) + 3 = 13\). If \(x = 10\), then \(C = 23\).</p>
          <p>Here \(x\) and \(C\) vary from journey to journey, while \(2\) and \(3\) describe this taxi’s pricing rule.</p>`,
        aiConnection:
          raw`A machine-learning model is a recipe for relating variables. The inputs are called <strong>features</strong> (for example \(x_1, x_2, x_3\)), the output is the <strong>prediction</strong> \(\hat{y}\), and the adjustable numbers inside the model are <strong>parameters</strong>. Keeping clear track of which symbol means what is the first step in understanding any AI model.`,
        mistakes: [
          'Thinking a variable must always be the “unknown”. In a model, variables can be known inputs, predicted outputs or parameters.',
          raw`Using the same letter for two different quantities in one problem. Choose clear subscripts such as \(x_1\) and \(x_2\).`,
          raw`Forgetting units. A variable such as \(x\) means nothing unless we say whether it is measured in kilometres, seconds or kilograms.`,
        ],
      },
      {
        id: 'functions',
        title: 'Functions',
        level: 'Introductory',
        definition:
          raw`A function is a rule that assigns exactly one output to each allowed input. We write \(f(x)\) to mean “the output of function f when the input is x”.`,
        notation: raw`y = f(x)`,
        symbols: [
          { symbol: 'f', meaning: 'The name of the rule or function.' },
          { symbol: 'x', meaning: 'The input value placed inside the function.' },
          { symbol: 'f(x)', meaning: 'The single output produced by the rule.' },
        ],
        example: raw`
          <p>Let \(f(x) = 2x + 1\). This rule says: “double the input, then add one.”</p>
          <p>For \(x = 3\): \(f(3) = 2(3) + 1 = 7\). For \(x = -1\): \(f(-1) = 2(-1) + 1 = -1\).</p>
          <p>Every input has exactly one output, so this is a function. A rule such as “\(y^2 = x\)” does not give a single \(y\) for each positive \(x\) (there are two square roots), so it is not a function \(y = f(x)\) without an extra restriction.</p>`,
        aiConnection:
          raw`Every model is a function. A linear regression is \(f(x) = wx + b\); a neural network is a much more complicated function \(f_\theta(x)\) with parameters \(\theta\). <strong>Learning</strong> means searching for parameter values that make the function’s outputs match reality as closely as possible.`,
        mistakes: [
          raw`Reading \(f(x)\) as \(f\) multiplied by \(x\). The notation means “apply the rule \(f\) to \(x\)”.`,
          raw`Assuming different inputs must give different outputs. \(f(2) = 5\) and \(f(3) = 7\) are fine, but a constant function also gives the same output for every input.`,
          raw`Confusing the function with one of its outputs. \(f\) is the rule; \(f(3)\) is a number.`,
        ],
      },
      {
        id: 'equations',
        title: 'Equations',
        level: 'Introductory',
        definition:
          'An equation states that two expressions are equal. Solving an equation means finding the value or values of the variable that make the statement true.',
        notation: raw`ax + b = c`,
        symbols: [
          { symbol: 'a, b, c', meaning: 'Known numbers (constants) for a particular equation.' },
          { symbol: 'x', meaning: 'The value we are trying to find.' },
          { symbol: '=', meaning: 'A promise that the left side and right side have the same value.' },
        ],
        example: raw`
          <p>Solve \(3x + 5 = 20\).</p>
          <ol class="steps">
            <li><span>Subtract 5 from both sides:</span> \(3x = 15\).</li>
            <li><span>Divide both sides by 3:</span> \(x = 5\).</li>
            <li><span>Check:</span> \(3(5) + 5 = 15 + 5 = 20\). It works.</li>
          </ol>
          <p>Whatever operation we apply to one side must also be applied to the other, so the balance is preserved.</p>`,
        aiConnection:
          'Some classical models are solved with equations: for example, setting derivatives to zero gives equations whose solutions are the best-fit parameters of linear regression. Iterative methods such as gradient descent are used when those equations are too difficult to solve directly.',
        mistakes: [
          'Performing an operation on only one side of the equation.',
          raw`Forgetting to distribute a negative sign: \(-(x - 3) = -x + 3\), not \(-x - 3\).`,
          'Dividing by a variable or expression that might be zero. Check whether zero is a possible value first.',
        ],
      },
      {
        id: 'exponents',
        title: 'Exponents',
        level: 'Introductory',
        definition:
          raw`An exponent tells us how many times a base is multiplied by itself: \(a^n\) means \(a\) multiplied by itself \(n\) times when \(n\) is a positive whole number. The rules of exponents extend this idea to negative, zero and fractional powers.`,
        notation: raw`a^n,\qquad a^m a^n = a^{m+n},\qquad a^{-n} = \frac{1}{a^n}`,
        symbols: [
          { symbol: 'a', meaning: 'The base — the number being multiplied.' },
          { symbol: 'n', meaning: 'The exponent — how many times the base is used, or a more general power.' },
          { symbol: 'a^0 = 1', meaning: 'For any non-zero base, raising it to the power 0 gives 1.' },
        ],
        example: raw`
          <p>Using the base \(2\):</p>
          <ul>
            <li>\(2^3 \cdot 2^4 = (2\cdot2\cdot2)(2\cdot2\cdot2\cdot2) = 2^7 = 128\).</li>
            <li>\(2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8} = 0.125\).</li>
            <li>\(\dfrac{2^5}{2^2} = 2^{5-2} = 2^3 = 8\).</li>
          </ul>
          <p>Note that \((2+3)^2 = 5^2 = 25\), whereas \(2^2 + 3^2 = 4 + 9 = 13\). Powers do not distribute over addition.</p>`,
        aiConnection:
          raw`Exponents appear everywhere in AI: errors are <strong>squared</strong> in mean squared error, polynomial features raise inputs to powers, and the exponential function \(e^z\) turns scores into positive weights in softmax and sigmoid. Exponential growth also explains why doubling model size or data can be expensive.`,
        mistakes: [
          raw`Writing \((a+b)^2 = a^2 + b^2\). The correct expansion is \(a^2 + 2ab + b^2\).`,
          raw`Thinking \(a^{-n}\) is negative. It is a reciprocal: \(2^{-3} = 1/8\), which is positive.`,
          raw`Assuming \(0^0\) is always 1. In many algebraic contexts it is left undefined; in polynomials and power series it is often convenient to define it as 1.`,
        ],
      },
      {
        id: 'logarithms',
        title: 'Logarithms',
        level: 'Intermediate',
        definition:
          raw`A logarithm answers the question “what exponent do I need?”. \(\log_b(x)\) is the power to which the base \(b\) must be raised to produce \(x\). Logarithms turn multiplication into addition and undo exponentiation.`,
        notation: raw`\log_b(x) = y \iff b^y = x`,
        symbols: [
          { symbol: 'b', meaning: raw`The base of the logarithm; \(b \gt 0\) and \(b \ne 1\).` },
          { symbol: 'x', meaning: raw`The number whose logarithm we take; \(x \gt 0\).` },
          { symbol: 'y', meaning: raw`The exponent such that \(b^y = x\).` },
        ],
        example: raw`
          <p>Because \(2^3 = 8\), we have \(\log_2(8) = 3\). Because \(10^{-2} = 0.01\), we have \(\log_{10}(0.01) = -2\).</p>
          <p>Logarithms satisfy \(\log_b(xy) = \log_b(x) + \log_b(y)\) and \(\log_b(x^k) = k\log_b(x)\). For example, \(\log_2(8 \cdot 4) = \log_2(8) + \log_2(4) = 3 + 2 = 5\), which matches \(\log_2(32) = 5\).</p>`,
        aiConnection:
          raw`Logarithms measure surprising events in information theory. A language model’s cross-entropy loss uses \(-\log P(\text{correct token})\): if the model gives the right next word probability 0.9, the penalty is small; if it gives 0.01, the penalty is large. Logs also appear in logistic regression and in interpreting quantities that grow multiplicatively.`,
        mistakes: [
          raw`Splitting a sum: \(\log(x+y)\) is not \(\log x + \log y\). The product rule is for multiplication inside the log.`,
          raw`Taking the logarithm of zero or a negative number. Over the real numbers, \(\log(x)\) requires \(x \gt 0\).`,
          raw`Forgetting the base. \(\log_2(8) = 3\) but \(\log_{10}(8) \approx 0.903\). In AI, \(\log\) often means natural logarithm \(\ln\).`,
        ],
      },
    ],
  },
  {
    id: 'linear-algebra',
    code: 'B',
    title: 'Linear Algebra',
    blurb: 'How AI represents lists of features, whole datasets and layers of computation.',
    topics: [
      {
        id: 'scalars',
        title: 'Scalars',
        level: 'Introductory',
        definition:
          'A scalar is a single number, as opposed to a list or an array of numbers. Scalars are the basic building blocks from which vectors and matrices are made.',
        notation: raw`a \in \mathbb{R}`,
        symbols: [
          { symbol: 'a', meaning: 'A scalar quantity.' },
          { symbol: raw`\mathbb{R}`, meaning: 'The set of all real numbers.' },
          { symbol: raw`\in`, meaning: '“Belongs to” or “is an element of”.' },
        ],
        example: raw`
          <p>A room’s temperature is \(21.5^\circ\text{C}\) — a single scalar. A learning rate \(\alpha = 0.01\), a bias \(b = -0.4\) and the loss value \(J = 2.75\) are also scalars.</p>
          <p>By contrast, the vector \([21.5, 48, 60]\) might store temperature, humidity and fan speed together. Each individual entry is a scalar, but the whole list is not.</p>`,
        aiConnection:
          raw`Learning rates, individual weights, biases and loss values are scalars. Multiplying a vector or matrix by a scalar scales every entry, which is exactly what gradient descent does when it subtracts \(\alpha\) times a gradient.`,
        mistakes: [
          'Calling a vector a scalar just because it has one entry. A 1-element vector is technically a different object from a scalar.',
          'Ignoring units when combining scalars. A loss and a learning rate cannot be meaningfully added.',
        ],
      },
      {
        id: 'vectors',
        title: 'Vectors',
        level: 'Introductory',
        definition:
          'A vector is an ordered list of numbers. Its length is called its dimension, and its entries are called components. A vector can represent a point in space, a direction or a list of features.',
        notation: raw`\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_d \end{bmatrix} \in \mathbb{R}^d`,
        symbols: [
          { symbol: raw`\mathbf{x}`, meaning: 'The vector as a whole (bold type is common).' },
          { symbol: 'x_i', meaning: raw`The \(i\)-th component of the vector.` },
          { symbol: 'd', meaning: 'The number of components, called the dimension.' },
        ],
        example: raw`
          <p>Suppose a house is described by three features: floor area \(x_1 = 120\ \text{m}^2\), number of bedrooms \(x_2 = 3\), and age \(x_3 = 8\) years. We can write</p>
          <p>\[ \mathbf{x} = [120,\; 3,\; 8]. \]</p>
          <p>Two houses \(\mathbf{a} = [80, 2, 15]\) and \(\mathbf{b} = [100, 3, 10]\) can be added component by component: \(\mathbf{a} + \mathbf{b} = [180, 5, 25]\). Component-wise addition of raw feature vectors may not always be meaningful physically, but the algebra is well defined.</p>`,
        aiConnection:
          'Every input to a model is represented as a vector of features: pixels for an image, measurements for a patient, or numbers representing a molecule. Word embeddings are also vectors: each token becomes a list of hundreds or thousands of numbers, and words with related uses end up pointing in similar directions.',
        mistakes: [
          raw`Treating a vector like a set. Order matters: \([1, 2]\) is different from \([2, 1]\).`,
          raw`Adding vectors of different dimensions. \([1, 2] + [3, 4, 5]\) is undefined.`,
          'Mixing up a point and a direction. Both can be written as vectors, but they are interpreted differently in geometry.',
        ],
      },
      {
        id: 'matrices',
        title: 'Matrices',
        level: 'Introductory',
        definition:
          raw`A matrix is a rectangular array of numbers arranged in rows and columns. An \(m \times n\) matrix has \(m\) rows and \(n\) columns and can represent a table of data or a linear transformation.`,
        notation: raw`A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}`,
        symbols: [
          { symbol: 'A', meaning: 'The matrix as a whole.' },
          { symbol: 'a_{ij}', meaning: raw`The entry in row \(i\), column \(j\).` },
          { symbol: raw`m \times n`, meaning: raw`The shape: \(m\) rows by \(n\) columns.` },
        ],
        example: raw`
          <p>The matrix</p>
          <p>\[ A = \begin{bmatrix} 2 & 5 & 1 \\ 4 & 0 & 3 \end{bmatrix} \]</p>
          <p>has shape \(2 \times 3\). Its entry in row 2, column 3 is \(a_{23} = 3\). As a data table, the two rows could be two students and the three columns three test scores.</p>`,
        aiConnection:
          raw`A dataset with \(n\) examples and \(d\) features is an \(n \times d\) matrix. A neural-network layer stores its weights in a matrix \(W\), where each row controls one output neuron and each column corresponds to one input. Matrix operations let a computer process many examples efficiently using linear algebra hardware.`,
        mistakes: [
          'Saying “row × column” in the wrong order. The shape is always rows first, then columns.',
          'Assuming every matrix is square. Most weight matrices are rectangular.',
          raw`Confusing a matrix entry \(a_{23}\) with row 23. The first index is the row, the second is the column.`,
        ],
      },
      {
        id: 'matrix-multiplication',
        title: 'Matrix Multiplication',
        level: 'Intermediate',
        definition:
          raw`Matrix multiplication combines two matrices by taking dot products of rows of the first with columns of the second. If \(A\) is \(m \times k\) and \(B\) is \(k \times n\), then \(C = AB\) is \(m \times n\).`,
        notation: raw`(AB)_{ij} = \sum_{k=1}^{n} a_{ik}b_{kj}`,
        symbols: [
          { symbol: 'A, B', meaning: 'The two matrices being multiplied, in that order.' },
          { symbol: 'C = AB', meaning: 'The product matrix.' },
          { symbol: 'k', meaning: 'The shared inner dimension; it is summed over.' },
        ],
        example: raw`
          <p>Let \(A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}\) and \(B = \begin{bmatrix} 5 & 6 \\ 7 & 8 \end{bmatrix}\). Then</p>
          <p>\[ AB = \begin{bmatrix} 1(5)+2(7) & 1(6)+2(8) \\ 3(5)+4(7) & 3(6)+4(8) \end{bmatrix} = \begin{bmatrix} 19 & 22 \\ 43 & 50 \end{bmatrix}. \]</p>
          <p>By contrast, multiplying entry by entry gives \(\begin{bmatrix} 5 & 12 \\ 21 & 32 \end{bmatrix}\), which is a different operation called the Hadamard product.</p>`,
        aiConnection:
          raw`A neural-network layer computes \(Wx\): the weight matrix multiplies the input vector. Each row of \(W\) produces one weighted sum, and the whole layer is evaluated at once. Matrix multiplication is also how GPUs accelerate deep learning: many dot products are computed in parallel.`,
        mistakes: [
          'Multiplying matrices entry by entry. Matrix multiplication uses row–column dot products.',
          raw`Reversing the order. In general \(AB \ne BA\); the order matters.`,
          raw`Ignoring dimensions. \(AB\) is defined only when the number of columns of \(A\) equals the number of rows of \(B\).`,
        ],
      },
      {
        id: 'dot-products',
        title: 'Dot Products',
        level: 'Intermediate',
        definition:
          'The dot product of two vectors of the same dimension is the sum of their component-wise products. It produces a scalar that measures how much the two vectors point in the same direction.',
        notation: raw`\mathbf{a}\cdot\mathbf{b} = \sum_{i=1}^{d} a_i b_i = \lVert\mathbf{a}\rVert\,\lVert\mathbf{b}\rVert\cos\theta`,
        symbols: [
          { symbol: raw`\mathbf{a}, \mathbf{b}`, meaning: 'Two vectors with the same number of components.' },
          { symbol: 'a_i b_i', meaning: raw`The product of the \(i\)-th components.` },
          { symbol: raw`\theta`, meaning: 'The angle between the two vectors.' },
        ],
        example: raw`
          <p>Let \(\mathbf{a} = [2, -1, 3]\) and \(\mathbf{b} = [4, 5, -2]\). Then</p>
          <p>\[ \mathbf{a}\cdot\mathbf{b} = (2)(4) + (-1)(5) + (3)(-2) = 8 - 5 - 6 = -3. \]</p>
          <p>The result is negative, so the angle between the vectors is greater than \(90^\circ\). If two vectors are perpendicular, their dot product is zero; if they point the same way, it is positive.</p>`,
        aiConnection:
          raw`A neuron’s weighted sum is a dot product: \(w_1x_1 + w_2x_2 + \cdots + w_dx_d = \mathbf{w}\cdot\mathbf{x}\). Self-attention scores how well a query matches a key using a dot product, and embeddings are compared with dot products to measure semantic similarity.`,
        mistakes: [
          'Expecting a vector as the answer. The dot product of two vectors is a scalar.',
          'Taking the dot product of vectors with different dimensions.',
          'Thinking a negative dot product always means the vectors are “wrong” for each other. It means they point in opposing directions.',
        ],
      },
    ],
  },
  {
    id: 'probability-statistics',
    code: 'C',
    title: 'Probability & Statistics',
    blurb: 'How AI reasons under uncertainty, summarises data and measures performance.',
    topics: [
      {
        id: 'probability',
        title: 'Probability',
        level: 'Introductory',
        definition:
          'Probability is a number between 0 and 1 that measures how likely an event is. For equally likely outcomes, it is the number of favourable outcomes divided by the total number of possible outcomes.',
        notation: raw`P(A) = \frac{\text{number of favourable outcomes}}{\text{total number of equally likely outcomes}}`,
        symbols: [
          { symbol: 'P(A)', meaning: raw`The probability that event \(A\) happens.` },
          { symbol: 'A', meaning: 'An event — a set of possible outcomes.' },
          { symbol: raw`0 \le P(A) \le 1`, meaning: 'Probability 0 means impossible; 1 means certain.' },
        ],
        example: raw`
          <p>A fair six-sided die has six equally likely outcomes: \(1, 2, 3, 4, 5, 6\).</p>
          <p>The probability of rolling an even number is \(P(\text{even}) = \frac{3}{6} = \frac{1}{2} = 0.5\), because 2, 4 and 6 are favourable.</p>
          <p>The probability of rolling a number less than 5 is \(\frac{4}{6} = \frac{2}{3} \approx 0.667\). The complement rule says \(P(\text{not }A) = 1 - P(A)\).</p>`,
        aiConnection:
          'A classifier often outputs a probability for each class. A language model outputs a probability distribution over the next token. These probabilities are the model’s estimates, not guarantees: a model can be confidently wrong, which is one reason calibration and reliability matter.',
        mistakes: [
          'Writing a probability greater than 1 or less than 0.',
          raw`Using \(P(A)=\frac{\text{favourable}}{\text{total}}\) when outcomes are not equally likely. That shortcut only works for equally likely outcomes.`,
          raw`Confusing probability with odds. Probability \(1/4\) corresponds to odds of 1 to 3 against, not 1 to 4.`,
        ],
      },
      {
        id: 'conditional-probability',
        title: 'Conditional Probability',
        level: 'Intermediate',
        definition:
          'Conditional probability is the probability of an event given that another event has already happened. It updates the sample space to include only outcomes consistent with the condition.',
        notation: raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(B) \gt 0`,
        symbols: [
          { symbol: raw`P(A \mid B)`, meaning: raw`The probability of \(A\) given that \(B\) is known to have occurred.` },
          { symbol: raw`A \cap B`, meaning: raw`The event that both \(A\) and \(B\) occur.` },
          { symbol: 'P(B)', meaning: 'The probability of the condition; it cannot be zero.' },
        ],
        example: raw`
          <p>Draw one card from a standard 52-card deck. Let \(A\) be “the card is a heart” and \(B\) be “the card is red”. There are 26 red cards, and 13 of them are hearts.</p>
          <p>So \(P(\text{heart}\mid\text{red}) = \frac{13}{26} = 0.5\).</p>
          <p>Now reverse the condition: \(P(\text{red}\mid\text{heart}) = \frac{13}{13} = 1\), because every heart is red. The two conditional probabilities are different — the condition changes what we take as the starting set of possibilities.</p>`,
        aiConnection:
          raw`A language model estimates \(P(\text{next token}\mid\text{previous tokens})\). Medical screening illustrates why base rates matter: if a disease is rare, even a very accurate test can produce many false positives, so \(P(\text{disease}\mid\text{positive test})\) may be much lower than \(P(\text{positive test}\mid\text{disease})\). AI systems that make decisions about people must account for this carefully.`,
        mistakes: [
          raw`Reversing the condition: \(P(A\mid B)\) is generally not equal to \(P(B\mid A)\).`,
          'Forgetting the base rate — how common an event is before the evidence.',
          raw`Using the multiplication rule \(P(A\cap B)=P(A)P(B)\) when events are not independent.`,
        ],
      },
      {
        id: 'mean',
        title: 'Mean',
        level: 'Introductory',
        definition:
          'The arithmetic mean, or average, is the sum of a set of values divided by how many values there are. It is a measure of the centre of a dataset.',
        notation: raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i`,
        symbols: [
          { symbol: raw`\bar{x}`, meaning: 'The mean of the values (“x-bar”).' },
          { symbol: 'n', meaning: 'The number of values.' },
          { symbol: raw`\sum`, meaning: 'The Greek letter sigma; it means “add up all the terms”.' },
        ],
        example: raw`
          <p>Five students score \(6, 8, 7, 10, 9\) on a quiz. The mean is</p>
          <p>\[ \bar{x} = \frac{6+8+7+10+9}{5} = \frac{40}{5} = 8. \]</p>
          <p>The mean need not be one of the actual scores. If one student scored 20 instead of 10, the mean would jump to \(\frac{50}{5}=10\), showing that the mean is sensitive to extreme values (outliers).</p>`,
        aiConnection:
          'Loss functions are usually averages over training examples: mean squared error averages the squared errors, and cross-entropy averages the information cost of each prediction. Averages also summarise evaluation results across many test cases, though a single mean can hide important variation.',
        mistakes: [
          'Thinking the mean is always one of the data values.',
          'Using the mean to describe skewed data without checking the median as well.',
          'Forgetting to count how many values there are, especially when some values are repeated.',
        ],
      },
      {
        id: 'variance',
        title: 'Variance',
        level: 'Intermediate',
        definition:
          'Variance measures how spread out a set of values is around its mean. It is the average of the squared distances from each value to the mean. Squaring prevents positive and negative deviations from cancelling.',
        notation: raw`\sigma^2 = \frac{1}{n}\sum_{i=1}^{n}(x_i-\mu)^2, \qquad s^2 = \frac{1}{n-1}\sum_{i=1}^{n}(x_i-\bar{x})^2`,
        symbols: [
          { symbol: raw`\sigma^2`, meaning: raw`Population variance: average squared deviation from the population mean \(\mu\).` },
          { symbol: 's^2', meaning: raw`Sample variance: uses \(n-1\) in the denominator to correct bias when estimating from a sample.` },
          { symbol: raw`\mu, \bar{x}`, meaning: 'The mean of the population or sample.' },
        ],
        example: raw`
          <p>Take the values \(2, 4, 4, 4, 5, 5, 7, 9\). Their mean is \(\mu = 5\).</p>
          <p>The squared deviations are \(9, 1, 1, 1, 0, 0, 4, 16\), which sum to 32. Dividing by \(n = 8\) gives</p>
          <p>\[ \sigma^2 = \frac{32}{8} = 4. \]</p>
          <p>If these eight values were a sample used to estimate a wider population, the sample variance would be \(s^2 = \frac{32}{7} \approx 4.57\), using \(n-1\) instead of \(n\).</p>`,
        aiConnection:
          'Before training, features with very different scales (for example age in years and income in dollars) are often standardised using the mean and variance so that gradient descent behaves better. When evaluating AI systems, variance across random seeds or test sets tells us how stable a result is.',
        mistakes: [
          'Forgetting to square the deviations, which makes the sum always zero.',
          raw`Mixing up the population formula (divide by \(n\)) and the sample formula (divide by \(n-1\)).`,
          'Reporting variance in the original units. Variance is in squared units; the standard deviation brings it back to the original scale.',
        ],
      },
      {
        id: 'standard-deviation',
        title: 'Standard Deviation',
        level: 'Intermediate',
        definition:
          'The standard deviation is the square root of the variance. It measures spread in the same units as the original data, so it is easier to interpret than variance.',
        notation: raw`\sigma = \sqrt{\sigma^2} = \sqrt{\frac{1}{n}\sum_{i=1}^{n}(x_i-\mu)^2}`,
        symbols: [
          { symbol: raw`\sigma`, meaning: 'The population standard deviation.' },
          { symbol: raw`\sigma^2`, meaning: 'The variance whose square root we take.' },
          { symbol: raw`\mu`, meaning: 'The mean of the values.' },
        ],
        example: raw`
          <p>In the previous example the variance was \(\sigma^2 = 4\), so the standard deviation is</p>
          <p>\[ \sigma = \sqrt{4} = 2. \]</p>
          <p>This means the typical distance of a value from the mean of 5 is about 2 units. For data that follow a roughly normal (bell-shaped) distribution, about 68% of values lie within one standard deviation of the mean and about 95% within two.</p>`,
        aiConnection:
          'Standardising a feature to have mean 0 and standard deviation 1 is a common preprocessing step. In evaluation, reporting the mean accuracy together with the standard deviation across several runs gives a more honest picture than a single number.',
        mistakes: [
          'Thinking standard deviation can be negative. It is a non-negative square root.',
          'Treating the 68–95–99.7 rule as universal. It applies to approximately normal distributions, not every dataset.',
          'Confusing standard deviation with standard error. Standard error describes the uncertainty of an estimate such as a mean, not the spread of individual values.',
        ],
      },
      {
        id: 'probability-distributions',
        title: 'Probability Distributions',
        level: 'Intermediate',
        definition:
          'A probability distribution describes which outcomes are possible and how likely each one is. A discrete distribution lists probabilities for separate outcomes; a continuous distribution describes probabilities over intervals using a probability density function.',
        notation: raw`\sum_x P(X=x) = 1 \quad\text{(discrete)}, \qquad \int_{-\infty}^{\infty} f(x)\,dx = 1 \quad\text{(continuous)}`,
        symbols: [
          { symbol: 'X', meaning: 'A random variable — a quantity whose value depends on chance.' },
          { symbol: 'P(X=x)', meaning: raw`The probability that \(X\) takes the specific value \(x\).` },
          { symbol: 'f(x)', meaning: 'A probability density function for a continuous random variable.' },
        ],
        example: raw`
          <p>A fair six-sided die has a discrete uniform distribution: each of the outcomes \(1,2,3,4,5,6\) has probability \(\frac{1}{6}\). The probabilities add to 1.</p>
          <p>A biased coin with probability \(p\) of heads can be modelled by a Bernoulli distribution: \(P(\text{heads}) = p\) and \(P(\text{tails}) = 1-p\). If we flip it \(n\) times, the number of heads follows a binomial distribution.</p>
          <p>For a continuous distribution, probability is measured over an interval. For a normal distribution, the probability of an exact value is zero, even though values near it can be likely.</p>`,
        aiConnection:
          'A language model’s final layer produces a probability distribution over its vocabulary — the estimated chance of each possible next token. A classifier produces a distribution over classes. Generative image models learn distributions over images. Mathematically, these are discrete or continuous distributions shaped by neural networks.',
        mistakes: [
          'Thinking a probability density can never exceed 1. A density can be greater than 1; it is the area under the curve over an interval that gives a probability.',
          'Assuming a continuous random variable has a non-zero probability of equalling an exact value.',
          'Using a normal distribution for data that is clearly bounded, skewed or categorical.',
        ],
      },
    ],
  },
  {
    id: 'calculus',
    code: 'D',
    title: 'Calculus',
    blurb: 'The mathematics of change — the tool that tells a learning algorithm which way to adjust.',
    topics: [
      {
        id: 'functions-limits',
        title: 'Functions and Limits',
        level: 'Intermediate',
        definition:
          'A limit describes the value a function approaches as its input gets arbitrarily close to a particular point. Limits let us talk about instantaneous change, which is what a derivative measures.',
        notation: raw`\lim_{x \to a} f(x) = L`,
        symbols: [
          { symbol: raw`x \to a`, meaning: raw`“\(x\) approaches \(a\)” — \(x\) gets closer and closer to \(a\), without necessarily equalling \(a\).` },
          { symbol: 'L', meaning: raw`The value that \(f(x)\) approaches.` },
        ],
        example: raw`
          <p>For \(f(x) = x^2\), as \(x\) gets close to 3, \(f(x)\) gets close to 9: \(\lim_{x\to 3} x^2 = 9\).</p>
          <p>More interesting is \(g(x) = \dfrac{x^2 - 1}{x - 1}\) for \(x \ne 1\). Direct substitution gives \(\frac{0}{0}\), which is undefined. But factoring gives \(g(x) = \dfrac{(x-1)(x+1)}{x-1} = x+1\) for \(x \ne 1\). Therefore</p>
          <p>\[ \lim_{x\to 1} g(x) = 1 + 1 = 2. \]</p>
          <p>The function never equals 2 at \(x=1\) (it has a hole there), but it approaches 2.</p>`,
        aiConnection:
          'Derivatives are defined as limits of average rates of change over shorter and shorter intervals. The same idea of “approach a value” underlies convergence in optimisation: gradient descent approaches a minimum as the number of steps grows.',
        mistakes: [
          raw`Thinking \(\lim_{x\to a} f(x)\) must equal \(f(a)\). A limit can exist even when the function is undefined at \(a\).`,
          raw`Concluding that \(\frac{0}{0}\) is a number. It is an indeterminate form that may have a limit after algebraic simplification.`,
          'Assuming a limit exists at every point. Step functions and functions that blow up show that limits can fail to exist.',
        ],
      },
      {
        id: 'derivatives',
        title: 'Derivatives',
        level: 'Intermediate',
        definition:
          'The derivative of a function at a point is the instantaneous rate of change of the function there. Geometrically, it is the slope of the tangent line. For a straight line it is the constant gradient; for a curve it can change from point to point.',
        notation: raw`f'(x) = \frac{df}{dx} = \lim_{h \to 0}\frac{f(x+h)-f(x)}{h}`,
        symbols: [
          { symbol: raw`f'(x)`, meaning: raw`The derivative of \(f\) with respect to \(x\).` },
          { symbol: 'h', meaning: 'A small change in the input; the limit makes it arbitrarily small.' },
          { symbol: raw`\frac{df}{dx}`, meaning: raw`Leibniz notation for the same derivative — the rate of change of \(f\) per unit change in \(x\).` },
        ],
        example: raw`
          <p>For \(f(x) = x^2\), a small input change \(h\) gives</p>
          <p>\[ \frac{(x+h)^2 - x^2}{h} = \frac{x^2 + 2xh + h^2 - x^2}{h} = 2x + h. \]</p>
          <p>As \(h\to 0\), this approaches \(2x\). So \(f'(x) = 2x\). The power rule \(\frac{d}{dx}x^n = nx^{n-1}\) gives the same result.</p>
          <p>At \(x=3\), the slope of \(y=x^2\) is \(f'(3)=6\). At \(x=0\), the slope is 0: the curve is flat at the bottom.</p>`,
        aiConnection:
          'A derivative tells us how a small change in a parameter changes the loss. If the derivative is positive, increasing the parameter increases the loss, so gradient descent decreases the parameter. If it is negative, gradient descent increases it. This is the core idea of Lesson 04.',
        mistakes: [
          raw`Confusing the value of a function with its slope. \(f(3)=9\) is a height; \(f'(3)=6\) is a gradient.`,
          'Differentiating a constant incorrectly. The derivative of 5 is 0, not 5.',
          raw`Forgetting the chain rule for composite functions such as \((3x+1)^2\).`,
        ],
      },
      {
        id: 'partial-derivatives',
        title: 'Partial Derivatives',
        level: 'Advanced',
        definition:
          'For a function of several variables, a partial derivative measures how the function changes when one variable changes while all the others are held constant.',
        notation: raw`\frac{\partial f}{\partial x_i} = \lim_{h\to 0}\frac{f(x_1,\ldots,x_i+h,\ldots,x_d)-f(x_1,\ldots,x_i,\ldots,x_d)}{h}`,
        symbols: [
          { symbol: raw`\partial`, meaning: 'The “curly d” symbol, used to signal a partial derivative.' },
          { symbol: 'x_i', meaning: 'The one variable being varied.' },
          { symbol: 'f', meaning: 'A function of several variables, such as a loss that depends on many weights.' },
        ],
        example: raw`
          <p>Let \(f(x,y) = x^2y + 3y\).</p>
          <ul>
            <li>To find \(\frac{\partial f}{\partial x}\), treat \(y\) as a constant: \(\frac{\partial f}{\partial x} = 2xy\).</li>
            <li>To find \(\frac{\partial f}{\partial y}\), treat \(x\) as a constant: \(\frac{\partial f}{\partial y} = x^2 + 3\).</li>
          </ul>
          <p>At the point \((x,y)=(2,4)\): \(\frac{\partial f}{\partial x}=2(2)(4)=16\) and \(\frac{\partial f}{\partial y}=2^2+3=7\). Increasing \(x\) slightly has a much larger effect on \(f\) at this point than increasing \(y\) slightly.</p>`,
        aiConnection:
          'A loss function depends on every weight and bias in a model — sometimes billions of them. Backpropagation computes the partial derivative of the loss with respect to each parameter. Each partial derivative answers: “If I nudged only this weight, how would the loss change?”',
        mistakes: [
          'Differentiating with respect to one variable while accidentally treating another variable as a constant when it is not.',
          'Thinking partial derivatives capture interactions between variables. They measure one-at-a-time effects; the full picture needs the gradient and sometimes second derivatives.',
          'Forgetting to substitute all variables when evaluating a partial derivative at a point.',
        ],
      },
      {
        id: 'gradients',
        title: 'Gradients',
        level: 'Advanced',
        definition:
          'The gradient of a function of several variables is the vector of all its partial derivatives. It points in the direction of steepest increase, and its negative points in the direction of steepest decrease.',
        notation: raw`\nabla J(\theta) = \begin{bmatrix} \frac{\partial J}{\partial \theta_1} \\ \frac{\partial J}{\partial \theta_2} \\ \vdots \\ \frac{\partial J}{\partial \theta_d} \end{bmatrix}`,
        symbols: [
          { symbol: raw`\nabla`, meaning: 'Nabla, the gradient operator.' },
          { symbol: raw`J(\theta)`, meaning: raw`The loss function, depending on parameters \(\theta = (\theta_1,\ldots,\theta_d)\).` },
          { symbol: raw`\frac{\partial J}{\partial \theta_i}`, meaning: raw`How the loss changes when only parameter \(\theta_i\) changes.` },
        ],
        example: raw`
          <p>Let \(J(x,y) = x^2 + 3y^2\). Then \(\nabla J(x,y) = [2x,\; 6y]\).</p>
          <p>At the point \((1,-2)\), the gradient is \([2,\; -12]\). This vector points uphill most steeply. Moving in the opposite direction, \([ -2,\; 12]\), decreases \(J\).</p>
          <p>At \((0,0)\), the gradient is \([0,0]\). The function is at its minimum there, so there is no uphill direction.</p>`,
        aiConnection:
          raw`Training a neural network means minimising a loss \(J(\theta)\) with many parameters. The gradient \(\nabla J\) tells gradient descent how to change all parameters at once. Modern deep learning uses an algorithm called automatic differentiation to compute these gradients efficiently.`,
        mistakes: [
          'Thinking the gradient is a single number. It is a vector with one partial derivative per parameter.',
          'Moving in the direction of the gradient when trying to minimise. The gradient points uphill; descent moves opposite to it.',
          'Assuming a zero gradient always means a minimum. It can also be a maximum or a saddle point.',
        ],
      },
      {
        id: 'chain-rule',
        title: 'Chain Rule',
        level: 'Advanced',
        definition:
          raw`The chain rule tells us how to differentiate a composite function. If \(y\) depends on \(u\), and \(u\) depends on \(x\), then the rate of change of \(y\) with respect to \(x\) is the product of the two rates.`,
        notation: raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}, \qquad \frac{d}{dx}f\bigl(g(x)\bigr) = f'\bigl(g(x)\bigr)\cdot g'(x)`,
        symbols: [
          { symbol: 'y', meaning: 'The outer quantity.' },
          { symbol: 'u', meaning: raw`An intermediate quantity that itself depends on \(x\).` },
          { symbol: raw`f'(g(x))`, meaning: 'The derivative of the outer function evaluated at the inner function.' },
        ],
        example: raw`
          <p>Differentiate \(y = (3x + 1)^2\). Let \(u = 3x + 1\), so \(y = u^2\).</p>
          <p>Then \(\frac{dy}{du} = 2u\) and \(\frac{du}{dx} = 3\). By the chain rule,</p>
          <p>\[ \frac{dy}{dx} = 2u \cdot 3 = 6(3x+1) = 18x + 6. \]</p>
          <p>Check by expanding: \(y = 9x^2 + 6x + 1\), whose derivative is \(18x + 6\). The results agree.</p>`,
        aiConnection:
          'A neural network is a chain of functions: each layer feeds the next. Backpropagation applies the chain rule repeatedly, layer by layer backwards, to find how the final loss depends on every weight. Without the chain rule, training deep networks would be intractable.',
        mistakes: [
          'Forgetting to multiply by the derivative of the inner function.',
          'Applying the chain rule only once for a composition of three or more functions. Keep introducing intermediate variables.',
          raw`Confusing \(f'(g(x))g'(x)\) with \(f'(g'(x))\). The outer derivative is evaluated at \(g(x)\), then multiplied by \(g'(x)\).`,
        ],
      },
    ],
  },
  {
    id: 'optimisation',
    code: 'E',
    title: 'Optimisation',
    blurb: 'How machines search for better parameters — and why the search can fail.',
    topics: [
      {
        id: 'loss-functions',
        title: 'Loss Functions',
        level: 'Intermediate',
        definition:
          'A loss function measures how far a model’s predictions are from the true targets. It turns “how wrong is the model?” into a single number that training can try to minimise.',
        notation: raw`J(\theta) = \frac{1}{n}\sum_{i=1}^{n} L\bigl(y_i, f_\theta(x_i)\bigr)`,
        symbols: [
          { symbol: raw`J(\theta)`, meaning: raw`The overall loss (or cost) for parameters \(\theta\).` },
          { symbol: 'L', meaning: 'The loss for a single example.' },
          { symbol: raw`y_i, f_\theta(x_i)`, meaning: raw`The true target and the model’s prediction for example \(i\).` },
        ],
        example: raw`
          <p>Suppose three houses cost \(200, 260, 300\) (thousands of dollars), and our model predicts \(210, 250, 310\). Using squared error:</p>
          <ul>
            <li>Errors: \(-10, 10, -10\).</li>
            <li>Squared errors: \(100, 100, 100\).</li>
            <li>Mean squared error: \(\frac{100+100+100}{3} = 100\).</li>
          </ul>
          <p>A loss of 0 would mean perfect predictions on this data. The units here are “thousands of dollars squared”, which is why we often also report root mean squared error, about \(10\) thousand dollars.</p>`,
        aiConnection:
          'Training chooses parameters that make the loss small. Mean squared error is common for regression; cross-entropy is common for classification and language modelling. Choosing a loss function is choosing what kind of mistake the model is punished for most.',
        mistakes: [
          'Trying to maximise the loss. Optimisation minimises it; for accuracy, you would instead define an error or negative accuracy.',
          'Evaluating the final model only on the training loss. A low training loss can hide overfitting.',
          'Using a loss whose units or scale you do not understand, making it hard to judge whether the value is good.',
        ],
      },
      {
        id: 'gradient-descent',
        title: 'Gradient Descent',
        level: 'Intermediate',
        definition:
          'Gradient descent is an iterative algorithm for minimising a differentiable function. At each step it computes the gradient of the loss and moves the parameters a little in the opposite direction.',
        notation: raw`\theta_{\text{new}} = \theta_{\text{old}} - \alpha\nabla J(\theta_{\text{old}})`,
        symbols: [
          { symbol: raw`\theta_{\text{old}}, \theta_{\text{new}}`, meaning: 'The parameter values before and after one update.' },
          { symbol: raw`\alpha`, meaning: 'The learning rate — the size of the step.' },
          { symbol: raw`\nabla J(\theta_{\text{old}})`, meaning: 'The gradient of the loss at the current parameters.' },
        ],
        example: raw`
          <p>Minimise \(J(w) = (w-3)^2\). Its derivative is \(J'(w) = 2(w-3)\). Start at \(w_0 = 0\) with learning rate \(\alpha = 0.1\).</p>
          <ol class="steps">
            <li>\(J'(0) = -6\), so \(w_1 = 0 - 0.1(-6) = 0.6\).</li>
            <li>\(J'(0.6) = -4.8\), so \(w_2 = 0.6 - 0.1(-4.8) = 1.08\).</li>
            <li>\(J'(1.08) = -3.84\), so \(w_3 = 1.08 - 0.1(-3.84) = 1.464\).</li>
          </ol>
          <p>The values move steadily toward the true minimum \(w=3\), and the size of each step shrinks as the gradient gets closer to zero.</p>`,
        aiConnection:
          'Gradient descent, in variants such as stochastic gradient descent and Adam, is how neural networks are trained. Backpropagation supplies the gradient; the optimiser decides how to use it to update every weight and bias.',
        mistakes: [
          'Adding the gradient instead of subtracting it. That moves uphill and increases the loss.',
          raw`Thinking the step size equals \(\alpha\). The actual step is \(\alpha\) times the gradient, so it shrinks near a minimum.`,
          'Forgetting to recompute the gradient after each update, or making the learning rate far too large.',
        ],
      },
      {
        id: 'learning-rates',
        title: 'Learning Rates',
        level: 'Intermediate',
        definition:
          raw`The learning rate \(\alpha\) controls how far each gradient-descent step moves. It is a hyperparameter: it is chosen by the human, not learned from data by the gradient update itself.`,
        notation: raw`\theta_{t+1} = \theta_t - \alpha\,\nabla J(\theta_t), \qquad \alpha \gt 0`,
        symbols: [
          { symbol: raw`\alpha`, meaning: 'The learning rate.' },
          { symbol: 't', meaning: 'The current iteration number.' },
          { symbol: raw`\theta_{t+1}`, meaning: 'The parameter value after the update.' },
        ],
        example: raw`
          <p>For \(J(w) = (w-2)^2\), the gradient is \(2(w-2)\). The distance from the minimum gets multiplied by \(|1-2\alpha|\) at each step.</p>
          <ul>
            <li>\(\alpha = 0.01\): factor \(0.98\) — convergence is very slow.</li>
            <li>\(\alpha = 0.1\): factor \(0.8\) — steady progress.</li>
            <li>\(\alpha = 1.1\): factor \(-1.2\) — each step overshoots by 20% more, so the values diverge.</li>
          </ul>
          <p>So “larger learning rate” is not always faster. Beyond a critical value, the method becomes unstable.</p>`,
        aiConnection:
          'Choosing a learning rate is one of the most important practical decisions in deep learning. Too small: training takes forever. Too large: the loss oscillates or explodes. Practitioners use schedules that reduce the learning rate over time, or adaptive optimisers such as Adam.',
        mistakes: [
          'Believing a bigger learning rate is always better. Stability matters.',
          'Using one fixed learning rate for every problem. The useful range depends on the loss landscape and parameter scale.',
          'Confusing learning rate with the number of training epochs.',
        ],
      },
      {
        id: 'local-global-minima',
        title: 'Local and Global Minima',
        level: 'Advanced',
        definition:
          'A global minimum is the lowest value of a function over its entire domain. A local minimum is lower than all nearby points but may not be the lowest overall. A saddle point is flat in some directions but is not a minimum.',
        notation: raw`J(\theta^*) \le J(\theta) \ \text{for all } \theta \quad\text{(global minimum)}`,
        symbols: [
          { symbol: raw`\theta^*`, meaning: 'A parameter value that minimises the loss.' },
          { symbol: raw`J(\theta^*)`, meaning: 'The loss at that parameter value.' },
          { symbol: 'J', meaning: 'The loss landscape — the function whose low points we seek.' },
        ],
        example: raw`
          <p>Consider \(J(w) = w^4 - 3w^3 + 2w^2 + 1\). Its derivative is \(J'(w) = 4w^3 - 9w^2 + 4w = w(4w^2 - 9w + 4)\).</p>
          <p>Setting the derivative to zero gives three flat points: \(w = 0\), \(w \approx 0.61\) and \(w \approx 1.64\).</p>
          <ul>
            <li>\(w=0\): \(J(0)=1\), a local minimum.</li>
            <li>\(w\approx 0.61\): \(J\approx 1.20\), a local maximum.</li>
            <li>\(w\approx 1.64\): \(J\approx 0.38\), the global minimum.</li>
          </ul>
          <p>Starting gradient descent to the left of the hill at \(w\approx 0.61\) can leave it trapped in the local minimum at \(w=0\), even though \(w\approx 1.64\) is better.</p>`,
        aiConnection:
          'Loss landscapes for small models such as linear regression are bowl-shaped (convex): every local minimum is global. Deep neural networks have complicated, non-convex landscapes with saddle points and many flat regions. In practice, stochastic gradient descent often finds very good solutions, but there is no general guarantee of reaching the global minimum.',
        mistakes: [
          'Assuming every local minimum is the global minimum.',
          'Thinking gradient descent is guaranteed to find the global minimum for any model.',
          'Calling every flat point a minimum. A saddle point has some directions that go up and some that go down.',
        ],
      },
    ],
  },
];

export const FORMULA_CARDS = [
  {
    id: 'linear-model',
    title: 'Linear model',
    about:
      'Describes a straight-line relationship: it predicts an output by multiplying an input by a weight and adding a bias. It is the starting point of linear regression.',
    tex: raw`\hat{y} = wx + b`,
    symbols:
      'ŷ = predicted output; x = input; w = weight (gradient or slope); b = bias (intercept).',
    example: 'If w = 2 and b = 1, then x = 4 gives ŷ = 2(4) + 1 = 9.',
    lesson: 3,
  },
  {
    id: 'mse',
    title: 'Mean squared error',
    about:
      'Measures how far a model’s predictions are from the true values, on average. Squaring makes every error positive and penalises large mistakes more heavily.',
    tex: raw`\mathrm{MSE} = \frac{1}{n}\sum_{i=1}^{n}(y_i-\hat{y}_i)^2`,
    symbols:
      'MSE = mean squared error; n = number of examples; yᵢ = true value of example i; ŷᵢ = predicted value of example i; Σ = sum over i = 1 to n; squaring makes every error positive; dividing by n averages them.',
    example: 'Errors 1 and −2 give MSE = (1² + (−2)²)/2 = 2.5.',
    lesson: 3,
  },
  {
    id: 'derivative-definition',
    title: 'Derivative as a limit',
    about:
      'Defines the derivative as the slope of a curve at a single point, by taking the limit of average slopes over ever-smaller intervals.',
    tex: raw`f'(x) = \lim_{h \to 0}\frac{f(x+h)-f(x)}{h}`,
    symbols:
      'f′(x) = derivative (slope) at x; df/dx = the same slope written as a ratio of changes; f = the function; x = input; h = a small change in the input; lim h→0 = the value approached as h gets arbitrarily close to 0.',
    example: 'For f(x) = x², the difference quotient simplifies to 2x + h, which tends to 2x.',
    lesson: 4,
  },
  {
    id: 'gradient-descent-update',
    title: 'Gradient descent update',
    about:
      'The update rule that moves parameters a small step in the direction that lowers the loss. Repeating it is how many machine-learning models are trained.',
    tex: raw`\theta_{\text{new}} = \theta_{\text{old}} - \alpha\nabla J(\theta_{\text{old}})`,
    symbols:
      'θ = parameter(s); θ_new = updated value; θ_old = current value; α = learning rate (step size); J(θ) = loss function; ∇J = gradient of the loss (direction of steepest increase); the minus sign means move opposite to the gradient.',
    example: 'If θ = 1, α = 0.1 and J′(1) = 4, then θ_new = 1 − 0.1(4) = 0.6.',
    lesson: 4,
  },
  {
    id: 'neuron',
    title: 'Artificial neuron',
    about:
      'Computes the output of one artificial neuron: a weighted sum of its inputs plus a bias, passed through an activation function.',
    tex: raw`z = \sum_{i=1}^{d} w_i x_i + b, \qquad y = f(z)`,
    symbols:
      'xᵢ = input i; wᵢ = weight of input i; b = bias (shifts the sum); z = weighted sum Σwᵢxᵢ + b; f = activation function; y = output f(z); d = number of inputs; Σ = sum from i = 1 to d.',
    example: 'x = [1, 2], w = [0.5, −1], b = 0.2 gives z = 0.5 − 2 + 0.2 = −1.3.',
    lesson: 5,
  },
  {
    id: 'sigmoid',
    title: 'Sigmoid activation',
    about:
      'Squashes any real number into a smooth value between 0 and 1, often used to turn a score into a probability.',
    tex: raw`\sigma(z) = \frac{1}{1+e^{-z}}`,
    symbols:
      'σ(z) = sigmoid output; z = weighted sum (any real number); e ≈ 2.718 (Euler’s number); the output always lies strictly between 0 and 1.',
    example: 'σ(0) = 1/(1+1) = 0.5; σ(2) ≈ 0.881.',
    lesson: 5,
  },
  {
    id: 'relu',
    title: 'ReLU activation',
    about:
      'A simple activation function that keeps positive values unchanged and replaces negative values with zero.',
    tex: raw`f(z) = \max(0, z)`,
    symbols:
      'f(z) = output; z = weighted sum; max(0, z) = take the larger of 0 and z, so negative values become 0 and positive values pass through unchanged.',
    example: 'f(−3) = 0; f(0) = 0; f(2.5) = 2.5.',
    lesson: 5,
  },
  {
    id: 'layer-forward',
    title: 'Neural-network layer',
    about:
      'Shows how one layer of a neural network transforms an input vector into an output vector using a matrix of weights, a bias vector and an activation function.',
    tex: raw`\mathbf{a} = f(W\mathbf{x} + \mathbf{b})`,
    symbols:
      'a = output (activation) vector of the layer; f = activation function applied element by element; W = weight matrix (one row per output neuron); x = input vector; b = bias vector; Wx + b = weighted sums before activation.',
    example: 'If W = [[2, 0], [0, 3]], x = [1, 2], b = [0, 1], then Wx + b = [2, 7].',
    lesson: 6,
  },
  {
    id: 'softmax',
    title: 'Softmax',
    about:
      'Turns a list of raw scores into probabilities that are all positive and add up to 1. It is used to choose the next token or class.',
    tex: raw`\operatorname{softmax}(\mathbf{z})_i = \frac{e^{z_i}}{\sum_{j=1}^{n} e^{z_j}}`,
    symbols:
      'z = vector of raw scores; zᵢ = score for class i; e^{zᵢ} = exponential of score i (always positive); n = number of classes; Σ = sum over j = 1 to n; the output is the probability of class i, and all outputs sum to 1.',
    example: 'Scores [1, 2] give [e/(e+e²), e²/(e+e²)] ≈ [0.269, 0.731].',
    lesson: 8,
  },
  {
    id: 'attention',
    title: 'Scaled dot-product attention',
    about:
      'The scaled dot-product attention formula: compares each query with every key, scales the scores, converts them to weights with softmax and takes a weighted sum of the values.',
    tex: raw`\operatorname{Attention}(Q,K,V) = \operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V`,
    symbols:
      'Q = matrix of queries; K = matrix of keys; V = matrix of values; Kᵀ = transpose of K (its rows become columns); dₖ = dimension of each key vector; √dₖ = scaling factor that keeps scores from becoming too large; softmax = turns each row of scores into weights that sum to 1.',
    example: 'Two tokens with scaled score 1 each receive weights softmax([1, 1]) = [0.5, 0.5].',
    lesson: 8,
  },
  {
    id: 'conditional-probability',
    title: 'Conditional probability',
    about:
      'Gives the probability of event A when we already know that event B has happened, by restricting attention to the cases inside B.',
    tex: raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`,
    symbols:
      'P(A | B) = probability of A given that B has occurred; A ∩ B = event that both A and B occur; P(A ∩ B) = probability of both; P(B) = probability of B; P(B) > 0 is required because we cannot condition on an impossible event.',
    example: '13 hearts among 26 red cards gives P(heart | red) = 13/26 = 0.5.',
    lesson: 8,
  },
  {
    id: 'chain-rule',
    title: 'Chain rule',
    about:
      'Tells us how to differentiate a function built from other functions: multiply the rates of change along the chain. It is the mathematical basis of backpropagation.',
    tex: raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}`,
    symbols:
      'dy/dx = derivative of y with respect to x; dy/du = derivative of y with respect to the intermediate variable u; du/dx = derivative of u with respect to x; u = inner function that links y to x.',
    example: 'y = (3x + 1)²: dy/du = 2u, du/dx = 3, so dy/dx = 6(3x + 1).',
    lesson: 6,
  },
  {
    id: 'discounted-return',
    title: 'Discounted return',
    about:
      'Measures the total reward an agent expects to collect from step t onward, weighting sooner rewards more heavily than distant ones.',
    tex: raw`G_t = \sum_{k=0}^{\infty} \gamma^k r_{t+k+1}`,
    symbols:
      'G_t = return starting at step t; r_{t+k+1} = reward received k + 1 steps later; γ = discount factor between 0 and 1 (smaller values care less about the future); k = number of steps into the future; Σ = sum over all future steps.',
    example: 'Rewards +2, +4 and +6 with γ = 0.5 give G = 2 + 0.5(4) + 0.25(6) = 5.5.',
    lesson: 7,
  },
  {
    id: 'q-learning-update',
    title: 'Q-learning update',
    about:
      'Updates an estimate of how good an action is in a state by moving it toward the reward just received plus the discounted value of the best next action.',
    tex: raw`Q(s,a) \leftarrow Q(s,a) + \alpha\big[r + \gamma \max_{a'} Q(s',a') - Q(s,a)\big]`,
    symbols:
      'Q(s,a) = estimated value of taking action a in state s; s = current state; a = chosen action; s′ = next state; a′ = any possible next action; r = reward just received; α = learning rate; γ = discount factor; max over a′ = value of the best next action; the bracket is the temporal-difference error (target minus current estimate).',
    example:
      'Q(s,a) = 1.2, r = 1, γ = 0.9, max Q(s′,a′) = 2.0 and α = 0.1 give target 2.8, error 1.6 and new Q = 1.36.',
    lesson: 7,
  },
];
