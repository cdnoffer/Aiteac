const raw = String.raw;

export default {
  id: 5,
  slug: 'artificial-neurons-perceptron',
  title: 'Artificial Neurons and the Perceptron',
  categoryId: 'neural',
  duration: 40,
  level: 'Core',
  description:
    'Build a single artificial neuron from inputs, weights, a bias and an activation function — then see how Rosenblatt’s perceptron learns from its mistakes.',
  essentialQuestion: 'How can a few numbers and a simple rule make a decision?',
  objectives: [
    'Describe how a biological neuron inspired, but does not fully explain, the artificial neuron.',
    'Calculate the weighted sum z = Σwᵢxᵢ + b and the output y = f(z) of an artificial neuron.',
    'Compare the step, sigmoid and ReLU activation functions and explain why non-linearity matters.',
    'Apply the perceptron learning rule to update weights after a misclassification.',
    'Explain why a single perceptron cannot solve the XOR problem.',
  ],
  sections: [
    {
      id: 'biological-inspiration',
      title: 'Biological Neurons and the Inspiration for AI',
      image: {
        src: 'assets/images/neuron-diagram.png',
        alt: 'Labelled diagram of a biological neuron showing dendrites, cell body, axon and synapses.',
        caption: 'A biological neuron. Artificial neurons borrow the vocabulary of inputs, connections and firing — but simplify heavily.',
        credit: 'LadyofHats · Public domain',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:Complete_neuron_cell_diagram_en.svg',
      },
      teach: [
        'A biological neuron receives signals through dendrites, combines them in the cell body and sends an output along its axon.',
        'The artificial neuron borrows the big idea: combine many inputs, and fire if the total is strong enough.',
        'The comparison is a simplification. Real neurons involve complex chemistry, timing and many kinds of cells.',
        'An artificial neural network is not a simulated brain; it is a mathematical model inspired by one.',
      ],
      body: raw`
        <p class="lead">The artificial neuron began as a deliberately simplified model of a nerve cell. Understanding the biology helps explain the vocabulary — and also shows where the analogy breaks down.</p>

        <p>A typical biological neuron has three main parts. <strong>Dendrites</strong> receive chemical signals from other neurons. The <strong>cell body</strong> (soma) combines those signals. If the combined excitation is strong enough, the neuron sends an electrical impulse along its <strong>axon</strong> to junctions called <strong>synapses</strong>, where it passes a signal to other cells.</p>

        <div class="info-grid">
          <div class="info-card">
            <div class="info-card__meta">Biology</div>
            <h4>A real neuron</h4>
            <p>Receives signals through thousands of synapses. Their strengths change with experience. Signals are timed spikes, and the neuron’s response depends on complex chemistry and network context.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">The model</div>
            <h4>An artificial neuron</h4>
            <p>Receives a list of numbers \(x_i\), multiplies each by a weight \(w_i\), adds a bias \(b\), and applies an activation function \(f\) to produce one output number.</p>
          </div>
        </div>

        <p>The human brain contains roughly 86 billion neurons, with many trillions of connections between them. The artificial neuron is vastly simpler: one weighted sum followed by a simple function. Yet when many artificial neurons are arranged in layers, they can represent surprisingly complex patterns. This is why the model is useful — not because it reproduces the brain in detail.</p>

        <div class="callout callout--warning">
          <div class="callout__label">An analogy, not a literal description</div>
          <p>“Neural network” is a historical name. Artificial neurons do not fire spikes, release neurotransmitters or learn in the same way as biological synapses. When this course says a network “learns”, it means its numerical weights are adjusted by an algorithm.</p>
        </div>
      `,
    },
    {
      id: 'artificial-neuron',
      title: 'The Artificial Neuron',
      teach: [
        'Each input xᵢ is multiplied by a weight wᵢ. The weight says how strongly that input matters and whether it pushes the neuron up or down.',
        'The products are added with a bias b to give the weighted sum z = Σwᵢxᵢ + b.',
        'The activation function f turns z into the neuron’s output: y = f(z).',
        'Weights and bias are the neuron’s parameters; training adjusts them.',
      ],
      formula: {
        tex: raw`z = \sum_{i=1}^{d} w_i x_i + b, \qquad y = f(z)`,
        caption: 'Weighted sum z, then activation f to produce output y.',
      },
      body: raw`
        <p class="lead">An artificial neuron is a tiny mathematical machine with two stages: first it <strong>adds up</strong> its inputs, then it <strong>decides</strong> what output to produce.</p>

        <div class="formula-box">
          <div class="formula-box__label">The artificial neuron</div>
          \[ z = \sum_{i=1}^{d} w_i x_i + b, \qquad y = f(z) \]
          <p class="formula-box__caption">First compute the weighted sum \(z\). Then apply the activation function \(f\) to get the output \(y\).</p>
        </div>

        <div class="table-wrap">
          <table class="symbol-table">
            <thead><tr><th>Symbol</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>\(x_i\)</td><td>Input number \(i\). For example, a measurement or the output of an earlier neuron.</td></tr>
              <tr><td>\(w_i\)</td><td><strong>Weight</strong> for input \(i\). Positive weights excite the neuron; negative weights inhibit it. A larger magnitude means a stronger influence.</td></tr>
              <tr><td>\(b\)</td><td><strong>Bias</strong>. It shifts the weighted sum up or down, making the neuron easier or harder to activate regardless of the inputs.</td></tr>
              <tr><td>\(z\)</td><td>The <strong>weighted sum</strong> (also called the pre-activation): \(w_1x_1 + w_2x_2 + \cdots + w_dx_d + b\).</td></tr>
              <tr><td>\(f\)</td><td>The <strong>activation function</strong>: a rule applied to \(z\).</td></tr>
              <tr><td>\(y\)</td><td>The neuron’s final output, \(f(z)\).</td></tr>
              <tr><td>\(\sum\)</td><td>Sigma: add the terms for \(i=1\) up to \(i=d\).</td></tr>
            </tbody>
          </table>
        </div>

        <h3>What the weights and bias do</h3>
        <p>Suppose a neuron has two inputs. If \(w_1 = 2\) and \(w_2 = -1\), then input 1 pushes the neuron upward twice as strongly as input 2 pushes it downward. If \(b = -0.5\), the neuron needs the weighted inputs to exceed 0.5 before \(z\) becomes positive. Changing \(w\) rotates the neuron’s “decision boundary”; changing \(b\) shifts it.</p>

        <p>Notice that the weighted sum is a <strong>dot product</strong>: \(z = \mathbf{w}\cdot\mathbf{x} + b\). This is why vectors from Lesson 02 are essential. A neuron compares its weight vector with the input vector and produces a single score.</p>
      `,
    },
    {
      id: 'activation-functions',
      title: 'Step, Sigmoid and ReLU',
      teach: [
        'The activation function decides what output a neuron gives for the weighted sum z.',
        'Step function: outputs 0 or 1 with a sharp threshold. It is the original perceptron activation.',
        'Sigmoid: a smooth S-curve that outputs a number between 0 and 1. Useful when we want a probability-like output.',
        'ReLU: outputs max(0, z). Simple, fast and common in hidden layers of deep networks.',
        'Without a non-linear activation, stacked layers would collapse into one linear function.',
      ],
      body: raw`
        <p class="lead">The weighted sum \(z\) can be any real number. The activation function shapes that number into the neuron’s output, and different activation functions give neurons very different behaviour.</p>

        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Activation</th><th>Formula</th><th>Output range</th><th>Shape and use</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>Step</strong></td>
                <td>\(f(z) = \begin{cases} 1 & z \ge 0 \\ 0 & z \lt 0 \end{cases}\)</td>
                <td>\(\{0,1\}\)</td>
                <td>A sharp switch. Used by the classic perceptron for yes/no decisions. Its jump makes gradient-based learning awkward.</td>
              </tr>
              <tr>
                <td><strong>Sigmoid</strong></td>
                <td>\(\sigma(z) = \dfrac{1}{1+e^{-z}}\)</td>
                <td>\((0,1)\)</td>
                <td>A smooth S-curve. Outputs near 0 for very negative \(z\), near 1 for very positive \(z\), and 0.5 at \(z=0\). Useful for probabilities and gates.</td>
              </tr>
              <tr>
                <td><strong>ReLU</strong></td>
                <td>\(f(z) = \max(0,z)\)</td>
                <td>\([0,\infty)\)</td>
                <td>Zero for negative \(z\), then a straight line of slope 1. Cheap to compute and widely used in hidden layers of deep networks.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Step function</h3>
        <p>The step function is the simplest activation: the neuron is either “off” (0) or “on” (1). The boundary is exactly at \(z=0\). This is the activation used in Rosenblatt’s perceptron and in McCulloch and Pitts’ original neuron. Its drawback is that a tiny change in \(z\) near zero can flip the output completely, and the function is not differentiable at zero, so gradient descent cannot use it directly.</p>

        <h3>Sigmoid</h3>
        <p>The sigmoid replaces the jump with a smooth S. It is defined for every real \(z\), always outputs a number strictly between 0 and 1, and is differentiable everywhere. For large positive \(z\), \(\sigma(z)\) approaches 1; for large negative \(z\), it approaches 0. This makes it useful as a gate or as the output of a binary classifier, where the output can be read as an estimated probability. Its weakness is that it <strong>saturates</strong>: when \(z\) is very large or very small, the curve becomes almost flat, and the gradient becomes tiny, slowing learning.</p>

        <h3>ReLU</h3>
        <p>The rectified linear unit is even simpler: if \(z\) is negative, output 0; otherwise output \(z\) itself. ReLU does not saturate for positive inputs, so gradients stay strong, and it is very fast to compute. It became a standard choice for hidden layers in the 2010s. It has a potential failure mode called a “dead” ReLU: if a neuron’s weighted sum is negative for every input in the data, its gradient is always zero and it may stop updating.</p>

        <div class="callout callout--ai">
          <div class="callout__label">Why activation functions are necessary</div>
          <p>Suppose a neuron had no activation function, so its output was just \(z = w x + b\). Stack two such layers: the second layer computes \(w_2(w_1x + b_1) + b_2 = (w_2w_1)x + (w_2b_1+b_2)\), which is still just a straight line. Any number of linear layers collapses to a single linear map. A <strong>non-linear</strong> activation such as sigmoid or ReLU is what lets a network bend, fold and represent curved relationships.</p>
        </div>
      `,
    },
    {
      id: 'worked-neuron',
      title: 'Worked Example: One Neuron by Hand',
      teach: [
        'Substitute the inputs and weights into z = w₁x₁ + w₂x₂ + w₃x₃ + b.',
        'For x = [0.8, 0.4, 0.9], w = [0.9, −0.6, 1.2] and b = 0.1, the weighted sum is z = 1.66.',
        'With z = 1.66: step gives 1, sigmoid gives about 0.840, and ReLU gives 1.66.',
        'The same weighted sum produces different outputs depending on the activation function.',
      ],
      body: raw`
        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>From inputs to output</h4>
          <p>A neuron has three inputs \(x_1=0.8,\ x_2=0.4,\ x_3=0.9\), weights \(w_1=0.9,\ w_2=-0.6,\ w_3=1.2\), and bias \(b=0.1\).</p>
          <ol class="steps">
            <li><span>Multiply each input by its weight:</span> \(w_1x_1 = 0.9(0.8) = 0.72\); \(w_2x_2 = -0.6(0.4) = -0.24\); \(w_3x_3 = 1.2(0.9) = 1.08\).</li>
            <li><span>Add the products and the bias:</span> \(z = 0.72 - 0.24 + 1.08 + 0.1 = 1.66\).</li>
            <li><span>Apply the activation function.</span> The output depends on which one we choose:
              <ul>
                <li><strong>Step:</strong> \(z=1.66 \ge 0\), so \(y=1\).</li>
                <li><strong>Sigmoid:</strong> \(y = \dfrac{1}{1+e^{-1.66}} \approx \dfrac{1}{1+0.190} \approx 0.840\).</li>
                <li><strong>ReLU:</strong> \(y = \max(0, 1.66) = 1.66\).</li>
              </ul>
            </li>
          </ol>
          <p class="answer"><strong>Answer:</strong> the weighted sum is \(z=1.66\). The outputs are 1 (step), approximately 0.840 (sigmoid) and 1.66 (ReLU).</p>
        </div>

        <div class="try-it">
          <div class="try-it__label">Try it yourself</div>
          <p>Using the same weights and bias, change the second input to \(x_2 = 1.5\) while keeping \(x_1=0.8\) and \(x_3=0.9\). Compute the new \(z\), then find the step, sigmoid (to two decimal places) and ReLU outputs.</p>
          <details>
            <summary>Check your answer</summary>
            <div class="try-it__answer">
              <p>\(w_2x_2 = -0.6(1.5) = -0.9\), so \(z = 0.72 - 0.9 + 1.08 + 0.1 = 1.0\). Step: 1. Sigmoid: \(1/(1+e^{-1})\approx 0.731\). ReLU: 1.0. The negative weight means increasing \(x_2\) actually reduced the weighted sum.</p>
            </div>
          </details>
        </div>
      `,
    },
    {
      id: 'perceptron',
      title: 'The Perceptron Learning Algorithm',
      teach: [
        'Rosenblatt’s perceptron (1958) is a single neuron with a step activation and an adjustable weight for each input.',
        'It predicts 1 if the weighted sum is at least zero, otherwise 0.',
        'If the prediction is wrong, update: wᵢ ← wᵢ + η(target − output)xᵢ and b ← b + η(target − output).',
        'If the prediction is correct, nothing changes. For linearly separable data, this rule is guaranteed to converge.',
      ],
      formula: {
        tex: raw`w_i \leftarrow w_i + \eta\,(t-y)\,x_i, \qquad b \leftarrow b + \eta\,(t-y)`,
        caption: 'Perceptron update rule. η is a positive learning rate; t is the true label; y is the prediction.',
      },
      body: raw`
        <p class="lead">In 1958 Frank Rosenblatt introduced the perceptron: a single artificial neuron that could learn to classify patterns by adjusting its weights after each mistake. It was an early milestone in machine learning.</p>

        <p>For a perceptron with a step activation, the prediction is \(y=1\) if \(z=\sum_i w_ix_i+b \ge 0\), and \(y=0\) otherwise. How should the weights change when the prediction is wrong?</p>

        <div class="formula-box">
          <div class="formula-box__label">Perceptron learning rule</div>
          \[ w_i \leftarrow w_i + \eta\,(t-y)\,x_i, \qquad b \leftarrow b + \eta\,(t-y) \]
          <p class="formula-box__caption">Update only when \(t \ne y\). \(\eta\) (eta) is the learning rate, \(t\) is the true target and \(y\) is the prediction.</p>
        </div>

        <div class="table-wrap">
          <table class="symbol-table">
            <thead><tr><th>Symbol</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>\(w_i\)</td><td>The weight on input \(i\), before the update.</td></tr>
              <tr><td>\(\eta\)</td><td>The learning rate: a positive number controlling the update size.</td></tr>
              <tr><td>\(t\)</td><td>The true target label, 0 or 1.</td></tr>
              <tr><td>\(y\)</td><td>The perceptron’s predicted label, 0 or 1.</td></tr>
              <tr><td>\(t-y\)</td><td>The error: 0 if correct, +1 if it should have fired but did not, −1 if it fired incorrectly.</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Why the rule makes sense</h3>
        <ul>
          <li>If the prediction is correct, \(t-y=0\), so nothing changes.</li>
          <li>If the target is 1 but the neuron output 0, then \(t-y=+1\). Each weight grows by \(\eta x_i\) (in the direction of the input), and the bias grows by \(\eta\). This makes \(z\) larger, so the neuron is more likely to fire next time.</li>
          <li>If the target is 0 but the neuron output 1, then \(t-y=-1\). Each weight shrinks by \(\eta x_i\), and the bias shrinks by \(\eta\), making \(z\) smaller.</li>
        </ul>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>Correcting a false positive</h4>
          <p>A perceptron has two inputs, weights \(w_1=0.2,\ w_2=-0.1\), bias \(b=0\), and step activation. It receives input \(x=[0,1]\) with target \(t=1\), and learning rate \(\eta=0.5\).</p>
          <ol class="steps">
            <li><span>Predict:</span> \(z = 0.2(0) + (-0.1)(1) + 0 = -0.1\). Since \(z \lt 0\), \(y=0\).</li>
            <li><span>Compute the error:</span> \(t-y = 1-0 = +1\). The perceptron should have fired but did not.</li>
            <li><span>Update the weights:</span> \(w_1 \leftarrow 0.2 + 0.5(1)(0) = 0.2\); \(w_2 \leftarrow -0.1 + 0.5(1)(1) = 0.4\).</li>
            <li><span>Update the bias:</span> \(b \leftarrow 0 + 0.5(1) = 0.5\).</li>
            <li><span>Check again:</span> the new weighted sum for \(x=[0,1]\) is \(0.2(0)+0.4(1)+0.5=0.9 \ge 0\), so the prediction is now \(y=1\), correct.</li>
          </ol>
          <p class="answer"><strong>New parameters:</strong> \(w=[0.2, 0.4]\), \(b=0.5\). One mistake produced a targeted correction.</p>
        </div>

        <div class="callout callout--note">
          <div class="callout__label">Convergence — and its limits</div>
          <p>The perceptron convergence theorem states that if the two classes can be separated by a straight line (or hyperplane), the perceptron learning rule will find such a separating boundary in a finite number of updates. If the data are <em>not</em> linearly separable, the algorithm may never settle: it keeps adjusting whenever it meets a misclassified point.</p>
        </div>
      `,
    },
    {
      id: 'decision-boundary',
      title: 'The Decision Boundary and the XOR Problem',
      teach: [
        'The perceptron changes its decision when z = w₁x₁ + w₂x₂ + b = 0. This equation is a straight line in the input plane.',
        'A single perceptron can represent linearly separable functions such as AND or OR.',
        'XOR (exclusive OR) is not linearly separable: no single straight line can separate its two classes.',
        'A hidden layer can solve XOR by transforming the inputs into a new representation.',
      ],
      formula: {
        tex: raw`w_1x_1 + w_2x_2 + b = 0`,
        caption: 'With two inputs, the points where the perceptron is undecided lie on a straight line.',
      },
      body: raw`
        <p class="lead">A perceptron with two inputs divides the input plane with a straight line. On one side it outputs 0; on the other it outputs 1. Which Boolean functions can such a line represent?</p>

        <p>Set \(z=0\): the boundary is \(w_1x_1+w_2x_2+b=0\). If we solve for \(x_2\), it is the line \(x_2 = -\frac{w_1}{w_2}x_1 - \frac{b}{w_2}\), with slope \(-w_1/w_2\) and intercept \(-b/w_2\). The weights choose the slope; the bias shifts the line. For example, \(w_1=w_2=1,\ b=-0.5\) gives boundary \(x_1+x_2=0.5\), which computes OR: (0,0) gives \(z=-0.5\to 0\), while (1,0), (0,1) and (1,1) all give \(z\ge 0.5\to 1\).</p>

        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>\(x_1\)</th><th>\(x_2\)</th><th>AND</th><th>OR</th><th>XOR</th></tr></thead>
            <tbody>
              <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
              <tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr>
              <tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
              <tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Why XOR cannot be solved by one neuron</h3>
        <p>AND is easy: only (1,1) should output 1, so a line can separate that single corner from the other three. OR is easy: only (0,0) should output 0. But for XOR, the positive examples (0,1) and (1,0) lie on one diagonal, while the negative examples (0,0) and (1,1) lie on the other. Any straight line that puts (0,1) and (1,0) on the positive side must also put at least one of (0,0) or (1,1) there.</p>

        <p>In 1969, Marvin Minsky and Seymour Papert proved that single-layer perceptrons cannot compute XOR. The solution is to add a <strong>hidden layer</strong>. For XOR, one hidden layer can compute two intermediate features — for example, “at least one input is 1” (OR) and “both inputs are 1” (AND) — and the output neuron can combine them as “OR but not AND”. This is the idea behind multi-layer neural networks in Lesson 06.</p>

        <div class="callout callout--history">
          <div class="callout__label">A historical turning point</div>
          <p>Minsky and Papert’s analysis was mathematically correct, but it was often interpreted as showing that neural networks were a dead end. Interest and funding shifted toward symbolic AI. Multi-layer networks trained by backpropagation later showed that the limitation belonged to single-layer perceptrons, not to neural networks in general.</p>
        </div>
      `,
    },
    {
      id: 'interactive-neuron',
      title: 'Interactive: Build an Artificial Neuron',
      teach: [
        'Adjust the three inputs, their weights and the bias. The weighted sum and output update immediately.',
        'Switch between step, sigmoid and ReLU to see how the same z produces different outputs.',
        'Watch the activation graph: the highlighted point shows where the current z falls on the curve.',
      ],
      body: raw`
        <p class="lead">The demonstration below is a live implementation of the formula in this lesson. Use it to test your intuition.</p>
        <ul>
          <li>With the sigmoid selected, find settings that make the output close to 0.5. What is \(z\) then?</li>
          <li>Make one weight strongly negative. How does the output respond when you increase that input?</li>
          <li>Set the bias to a large negative value. What happens to the neuron for all inputs? Now set it to a large positive value.</li>
          <li>Switch to ReLU and set \(z\) to a negative number. What is the output? What is the gradient of ReLU there? (It is 0, which is why a ReLU neuron can get stuck.)</li>
        </ul>
      `,
    },
    {
      id: 'perceptron-to-networks',
      title: 'From One Neuron to Networks',
      teach: [
        'A single neuron can only draw one straight decision boundary.',
        'Many neurons in parallel can represent many features; layers of neurons can combine them into complex non-linear functions.',
        'Modern neurons usually use smooth or piecewise-linear activations such as sigmoid, ReLU or GELU rather than the step function.',
        'The perceptron is the basic building block of deep learning.',
      ],
      body: raw`
        <p class="lead">A single neuron is a useful classifier, but its limits are clear: one weighted sum, one straight boundary and no way to learn intermediate concepts. The leap to modern AI comes from connecting many neurons into layers.</p>

        <h3>One neuron versus a layer</h3>
        <p>If a layer contains 4 neurons, each receives the same input vector and produces its own weighted sum and activation. Each neuron learns — or is given — a different weight vector, so each can detect a different pattern. The outputs of those 4 neurons form a new vector that can be fed into another layer. This is how a network builds new representations: raw inputs first, then combinations of them, then combinations of combinations.</p>

        <h3>What changed since Rosenblatt?</h3>
        <ul>
          <li><strong>Depth and scale:</strong> networks now stack dozens or hundreds of layers and contain billions of parameters.</li>
          <li><strong>Activation functions:</strong> smooth sigmoid and ReLU-style functions allow gradients to flow through many layers.</li>
          <li><strong>Learning algorithm:</strong> backpropagation (Lesson 06) computes how every weight in a multi-layer network contributes to the error.</li>
          <li><strong>Data and hardware:</strong> large labelled datasets and GPUs made deep networks practical.</li>
        </ul>

        <div class="callout callout--ai">
          <div class="callout__label">Looking ahead</div>
          <p>The perceptron is to deep learning what a single brick is to a building. In the next lesson you will put the bricks together, follow information forward through a network and see how errors are sent backward to adjust every weight.</p>
        </div>
      `,
    },
  ],
  demo: {
    section: 'interactive-neuron',
    lab: 'neuron',
  },
  knowledgeCheck: [
    {
      id: 'k1',
      question: 'A neuron has inputs x = [2, 1], weights w = [0.5, −1], and bias b = 0.3. What is the weighted sum z?',
      options: ['0.3', '1.3', '−0.7', '2.8'],
      answer: 0,
      explanation: 'z = w₁x₁ + w₂x₂ + b = 0.5(2) + (−1)(1) + 0.3 = 1 − 1 + 0.3 = 0.3.',
    },
    {
      id: 'k2',
      question: 'Which statement about the sigmoid function is correct?',
      options: [
        'It outputs exactly 0 or 1.',
        'It outputs a value strictly between 0 and 1 and is smooth.',
        'It outputs only non-negative values with no upper bound.',
        'It is the same as the step function for positive inputs.',
      ],
      answer: 1,
      explanation:
        'σ(z) = 1/(1+e⁻ᶻ) is a smooth S-curve whose output always lies between 0 and 1. It approaches 1 for large positive z and 0 for large negative z, but never reaches them.',
    },
    {
      id: 'k3',
      question: 'What is the output of the ReLU function for z = −2.5?',
      options: ['−2.5', '0', '2.5', '1'],
      answer: 1,
      explanation: 'ReLU(z) = max(0, z), so negative inputs give 0. ReLU(−2.5) = 0.',
    },
    {
      id: 'k4',
      question: 'Why is a non-linear activation function necessary in a multi-layer neural network?',
      options: [
        'It makes the numbers larger so training is faster.',
        'Without it, stacking linear layers produces only another linear function, so the network cannot learn curved relationships.',
        'It guarantees that the network will never make mistakes.',
        'It removes the need for weights and biases.',
      ],
      answer: 1,
      explanation:
        'If every layer computes only a weighted sum, composing layers still gives a weighted sum. Non-linear activations allow the network to represent complex, curved functions.',
    },
    {
      id: 'k5',
      question: 'A perceptron with a step activation receives x = [1, 1], has weights w = [−0.5, −0.5], bias b = 0.2, and target t = 1. With learning rate η = 0.4, what is the bias after one update?',
      options: ['−0.2', '0.2', '0.6', '1.0'],
      answer: 2,
      explanation:
        'First z = −0.5 − 0.5 + 0.2 = −0.8, so y = 0. The error is t − y = 1. Update: b ← b + η(t − y) = 0.2 + 0.4(1) = 0.6.',
    },
  ],
  summary: [
    'An artificial neuron multiplies inputs by weights, adds a bias and applies an activation function: z = Σwᵢxᵢ + b, y = f(z).',
    'Step, sigmoid and ReLU activations have different shapes. Non-linearity is what makes layers useful.',
    'The perceptron learning rule updates weights only when a prediction is wrong, moving the decision boundary toward fixing the error.',
    'A single perceptron can only separate classes that are linearly separable; it cannot solve XOR.',
    'Hidden layers of neurons can represent non-linear functions, leading to deep neural networks.',
  ],
  furtherReading: [
    {
      title: 'The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain',
      authors: 'Frank Rosenblatt',
      source: 'Psychological Review, 65(6), 386–408 (1958)',
      url: 'https://doi.org/10.1037/h0042519',
      note: 'The original paper introducing the perceptron.',
    },
    {
      title: 'Neural Networks and Deep Learning',
      authors: 'Michael A. Nielsen',
      source: 'Online book (2015)',
      url: 'http://neuralnetworksanddeeplearning.com/',
      note: 'Chapter 1 builds the perceptron and sigmoid neuron from scratch with clear examples.',
    },
    {
      title: 'But What Is a Neural Network?',
      authors: 'Grant Sanderson (3Blue1Brown)',
      source: 'Video series',
      url: 'https://www.3blue1brown.com/topics/neural-networks',
      note: 'A visual explanation of neurons, layers and learned representations.',
    },
    {
      title: 'Perceptrons: An Introduction to Computational Geometry',
      authors: 'Marvin L. Minsky and Seymour A. Papert',
      source: 'MIT Press (1969; expanded edition 1988)',
      url: 'https://mitpress.mit.edu/9780262631112/perceptrons/',
      note: 'The book that analysed the limits of single-layer perceptrons, including XOR.',
    },
  ],
  worksheet: {
    title: 'Worksheet 05 · Artificial Neurons and the Perceptron',
    instructions:
      'Show the formula you use and substitute the numbers. Give decimal answers to three decimal places where appropriate.',
    tasks: [
      {
        prompt: raw`<strong>1. Weighted sum.</strong> A neuron has inputs \(x=[1.5,\ 0.5,\ 2]\), weights \(w=[0.4,\ -0.8,\ 0.25]\) and bias \(b=-0.1\). Compute the weighted sum \(z\).`,
        lines: 4,
        answer: 'z = 0.4(1.5) + (−0.8)(0.5) + 0.25(2) − 0.1 = 0.6 − 0.4 + 0.5 − 0.1 = 0.6.',
      },
      {
        prompt: raw`<strong>2. Activations.</strong> Using \(z=0.6\) from Question 1, find: (a) the step output; (b) the sigmoid output; (c) the ReLU output.`,
        lines: 3,
        answer: '(a) Step: 1 (since 0.6 ≥ 0). (b) σ(0.6) = 1/(1+e⁻⁰·⁶) ≈ 0.646. (c) ReLU(0.6) = 0.6.',
      },
      {
        prompt: raw`<strong>3. Perceptron update.</strong> A perceptron has \(x=[2,1]\), \(w=[0.3,0.3]\), \(b=-0.2\), step activation and learning rate \(\eta=0.5\). The target is \(t=0\). Compute the prediction, then update the weights and bias.`,
        lines: 5,
        answer: 'z = 0.3(2)+0.3(1)−0.2 = 0.7 ≥ 0, so y = 1. Error t−y = −1. w₁ ← 0.3 + 0.5(−1)(2) = −0.7; w₂ ← 0.3 + 0.5(−1)(1) = −0.2; b ← −0.2 + 0.5(−1) = −0.7.',
      },
      {
        prompt: raw`<strong>4. Boundary.</strong> A perceptron with two inputs has \(w_1=2,\ w_2=-1,\ b=1\). (a) Write the equation of its decision boundary. (b) Does the point \((0,0)\) produce output 0 or 1? (c) Does \((1,1)\) produce 0 or 1?`,
        lines: 4,
        answer: '(a) 2x₁ − x₂ + 1 = 0, or x₂ = 2x₁ + 1. (b) z = 1 ≥ 0, so y = 1. (c) z = 2 − 1 + 1 = 2 ≥ 0, so y = 1.',
      },
      {
        prompt: '<strong>5. Explain.</strong> Why can a single perceptron not compute XOR? How does adding a hidden layer help? Use a diagram or truth table if it helps your explanation.',
        lines: 6,
        answer: 'XOR has positive outputs at (0,1) and (1,0) and negative outputs at (0,0) and (1,1). No single straight line can separate the two classes, so a single linear boundary cannot represent XOR. A hidden layer can first compute intermediate features such as OR and AND, and an output neuron can combine them (“OR but not AND”) to produce XOR.',
      },
    ],
  },
};
