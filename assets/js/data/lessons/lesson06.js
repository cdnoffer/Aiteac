const raw = String.raw;

export default {
  id: 6,
  slug: 'deep-learning-neural-networks',
  title: 'Deep Learning and Neural Networks',
  categoryId: 'neural',
  duration: 40,
  level: 'Core',
  description:
    'Connect artificial neurons into layers, follow information forward with matrices, and understand how backpropagation assigns blame for errors.',
  essentialQuestion: 'How do layers of simple neurons learn complex patterns?',
  objectives: [
    'Describe the structure of a feed-forward neural network: input, hidden and output layers.',
    'Represent a layer operation as a = f(Wx + b) and check matrix dimensions.',
    'Carry out a forward propagation calculation for a small network.',
    'Explain why non-linear activation functions are required between layers.',
    'Describe how backpropagation uses the chain rule to compute gradients for every weight.',
  ],
  sections: [
    {
      id: 'what-is-neural-network',
      title: 'What Is a Neural Network?',
      image: {
        src: 'assets/images/neural-network-example.png',
        alt: 'Diagram of a simple neural network with an input layer, a hidden layer and an output layer.',
        caption: 'A simple feed-forward network: input layer, hidden layer and output layer.',
        credit: 'User:Wiso · Public domain',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:Neural_network_example.svg',
      },
      teach: [
        'A neural network is a stack of layers of artificial neurons. Each layer transforms the previous layer’s output.',
        'The input layer holds the raw features. Hidden layers build intermediate representations. The output layer produces the prediction.',
        'In a fully connected layer, every neuron receives every value from the previous layer.',
        '“Deep” learning means using networks with many hidden layers, so the model learns a hierarchy of features.',
      ],
      body: raw`
        <p class="lead">A single neuron draws one boundary or produces one score. A <strong>neural network</strong> arranges many neurons in layers so that the output of one layer becomes the input of the next.</p>

        <p>In a standard <strong>feed-forward network</strong>, information moves in one direction only: from inputs, through hidden layers, to outputs. A layer is called <strong>fully connected</strong> (or dense) if every neuron in it receives a value from every neuron in the previous layer.</p>

        <div class="info-grid">
          <div class="info-card">
            <div class="info-card__meta">Input layer</div>
            <h4>The features</h4>
            <p>One node for each input feature: pixel brightness, age, temperature, or the components of a word embedding. Input nodes usually perform no computation; they simply pass values in.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Hidden layers</div>
            <h4>Learned representations</h4>
            <p>Each hidden neuron computes a weighted sum plus bias and applies a non-linear activation. Its output is a new feature built from the previous layer’s outputs.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Output layer</div>
            <h4>The prediction</h4>
            <p>One neuron for a single numeric prediction, or several neurons for multiple classes. The activation depends on the task, such as sigmoid for binary classification.</p>
          </div>
        </div>

        <p>The word <strong>deep</strong> refers to having multiple hidden layers. There is no strict cutoff, but a network with two or more hidden layers is commonly called deep. Depth lets the network compose features: early layers might detect simple patterns, later layers combine them into more abstract ones. In image recognition, for instance, early layers tend to respond to edges and colour contrasts, while deeper layers respond to textures, parts and objects.</p>

        <div class="callout callout--warning">
          <div class="callout__label">What “neural” does and does not mean</div>
          <p>Despite the name, an artificial neural network is not a detailed simulation of the brain. It is a flexible mathematical function whose parameters are fitted by optimisation. Insights from neuroscience inspired the architecture, but modern engineering choices — ReLU, dropout, attention — come mostly from mathematics and experiment.</p>
        </div>
      `,
    },
    {
      id: 'layers-vectors-matrices',
      title: 'Layers as Vectors and Matrices',
      teach: [
        'A layer takes an input vector x, multiplies it by a weight matrix W, adds a bias vector b, and applies an activation f: a = f(Wx + b).',
        'If the layer has d inputs and m neurons, W has shape m × d and b has length m.',
        'Each row of W contains the weights of one neuron. Each entry of Wx is that neuron’s weighted sum.',
        'The bias vector adds one number to each neuron before activation.',
      ],
      formula: {
        tex: raw`\mathbf{a} = f(W\mathbf{x} + \mathbf{b})`,
        caption: 'x: input vector; W: weight matrix; b: bias vector; f: activation; a: output vector.',
      },
      body: raw`
        <p class="lead">Writing one equation per neuron becomes unwieldy quickly. Linear algebra lets us describe an entire layer in one compact line.</p>

        <div class="formula-box">
          <div class="formula-box__label">A neural-network layer</div>
          \[ \mathbf{a} = f(W\mathbf{x} + \mathbf{b}) \]
          <p class="formula-box__caption">The activation \(f\) is applied to each component of the vector \(W\mathbf{x}+\mathbf{b}\).</p>
        </div>

        <div class="table-wrap">
          <table class="symbol-table">
            <thead><tr><th>Symbol</th><th>Meaning</th><th>Shape</th></tr></thead>
            <tbody>
              <tr><td>\(\mathbf{x}\)</td><td>Input vector with one value per input feature (or per neuron in the previous layer).</td><td>\(d \times 1\)</td></tr>
              <tr><td>\(W\)</td><td>Weight matrix. Row \(j\) holds the weights for output neuron \(j\).</td><td>\(m \times d\)</td></tr>
              <tr><td>\(\mathbf{b}\)</td><td>Bias vector: one bias per output neuron.</td><td>\(m \times 1\)</td></tr>
              <tr><td>\(W\mathbf{x}+\mathbf{b}\)</td><td>The vector of weighted sums (pre-activations) for all \(m\) neurons.</td><td>\(m \times 1\)</td></tr>
              <tr><td>\(f\)</td><td>An activation function applied component by component.</td><td>element-wise</td></tr>
              <tr><td>\(\mathbf{a}\)</td><td>The output vector (activations) of the layer.</td><td>\(m \times 1\)</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Why the shapes work</h3>
        <p>An \(m \times d\) matrix multiplied by a \(d \times 1\) vector produces an \(m \times 1\) vector. The inner dimensions \(d\) must match, which simply says each neuron must have exactly one weight for each input. Adding an \(m \times 1\) bias vector keeps the shape \(m \times 1\).</p>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>A tiny layer with two inputs and two neurons</h4>
          <p>Let</p>
          \[ W = \begin{bmatrix} 0.5 & -0.5 \\ 1 & 0 \end{bmatrix}, \quad \mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 0 \\ 0.5 \end{bmatrix}, \quad f = \mathrm{ReLU}. \]
          <ol class="steps">
            <li><span>Multiply \(W\mathbf{x}\).</span> First neuron: \(0.5(1)+(-0.5)(2)=0.5-1=-0.5\). Second neuron: \(1(1)+0(2)=1\). So \(W\mathbf{x}=[-0.5,\ 1]\).</li>
            <li><span>Add the bias.</span> \(W\mathbf{x}+\mathbf{b}=[-0.5+0,\ 1+0.5]=[-0.5,\ 1.5]\).</li>
            <li><span>Apply ReLU.</span> \(\mathrm{ReLU}(-0.5)=0\) and \(\mathrm{ReLU}(1.5)=1.5\), so \(\mathbf{a}=[0,\ 1.5]\).</li>
          </ol>
          <p class="answer"><strong>The layer’s output is \([0, 1.5]\).</strong> The first neuron was “off” for this input; the second fired with strength 1.5.</p>
        </div>
      `,
    },
    {
      id: 'forward-propagation',
      title: 'Forward Propagation: A Worked Example',
      teach: [
        'Forward propagation means starting with the input and computing each layer’s output in order.',
        'At each layer: compute z = Wx + b, apply the activation, and pass the result to the next layer.',
        'Keep intermediate values — they are needed later for backpropagation.',
        'The final layer’s output is the network’s prediction.',
      ],
      body: raw`
        <p class="lead"><strong>Forward propagation</strong> is the calculation that turns an input into a prediction. We will use a small network with two inputs, one hidden layer of two sigmoid neurons, and one sigmoid output neuron.</p>

        <p>The parameters are</p>
        \[ W^{(1)} = \begin{bmatrix} 0.8 & 0.4 \\ -0.6 & 1.0 \end{bmatrix}, \quad \mathbf{b}^{(1)} = \begin{bmatrix} 0.1 \\ -0.1 \end{bmatrix}, \quad W^{(2)} = \begin{bmatrix} 1.2 & -0.8 \end{bmatrix}, \quad b^{(2)} = 0.05. \]
        <p>The input is \(\mathbf{x}=[1,\ 0.5]\).</p>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>Layer 1: input to hidden</h4>
          <ol class="steps">
            <li><span>First hidden neuron:</span> \(z^{(1)}_1 = 0.8(1)+0.4(0.5)+0.1 = 0.8+0.2+0.1 = 1.1\). Then \(h_1 = \sigma(1.1) \approx 0.750\).</li>
            <li><span>Second hidden neuron:</span> \(z^{(1)}_2 = -0.6(1)+1.0(0.5)-0.1 = -0.6+0.5-0.1 = -0.2\). Then \(h_2 = \sigma(-0.2) \approx 0.450\).</li>
            <li><span>Hidden output vector:</span> \(\mathbf{h} = [0.750,\ 0.450]\).</li>
          </ol>
        </div>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>Layer 2: hidden to output</h4>
          <ol class="steps">
            <li><span>Weighted sum:</span> \(z^{(2)} = 1.2(0.750) + (-0.8)(0.450) + 0.05 = 0.900 - 0.360 + 0.05 = 0.590\).</li>
            <li><span>Apply sigmoid:</span> \(\hat{y} = \sigma(0.590) = \dfrac{1}{1+e^{-0.590}} \approx 0.643\).</li>
          </ol>
          <p class="answer"><strong>Prediction:</strong> \(\hat{y}\approx 0.643\). If this were a binary classifier, we might interpret it as a 64.3% estimated probability of class 1 and threshold it at 0.5 to predict class 1.</p>
        </div>

        <p>Notice how the hidden layer changed the representation. The raw input \([1,0.5]\) became \([0.750,0.450]\). Each hidden value is a learned, non-linear combination of the original inputs. The output layer then combines those new features into a final score. With more layers, this process repeats: each layer feeds a new representation to the next.</p>

        <div class="try-it">
          <div class="try-it__label">Try it yourself</div>
          <p>Using the same network, what happens to the output if the input is doubled to \(\mathbf{x}=[2,\ 1]\)? Compute the new hidden vector and output. Does doubling the input double the output?</p>
          <details>
            <summary>Check your answer</summary>
            <div class="try-it__answer">
              <p>\(z^{(1)}_1=0.8(2)+0.4(1)+0.1=2.5\), so \(h_1=\sigma(2.5)\approx 0.924\). \(z^{(1)}_2=-0.6(2)+1.0(1)-0.1=-0.3\), so \(h_2=\sigma(-0.3)\approx 0.426\). Then \(z^{(2)}=1.2(0.924)-0.8(0.426)+0.05\approx 0.818\) and \(\hat{y}=\sigma(0.818)\approx 0.694\). The input doubled, but the output only moved from 0.643 to 0.694 — because the sigmoid is non-linear and saturates.</p>
            </div>
          </details>
        </div>
      `,
    },
    {
      id: 'why-nonlinearity',
      title: 'Why Hidden Layers Need Activation Functions',
      teach: [
        'If every layer is only a linear transformation, stacking layers is pointless: two linear maps combine into one linear map.',
        'A non-linear activation between layers prevents this collapse.',
        'With a non-linear hidden layer, a network can represent curved boundaries and interactions between features.',
        'A sufficiently wide network with suitable non-linear activations can approximate a wide class of functions — but that does not guarantee it will learn them from limited data.',
      ],
      body: raw`
        <p class="lead">It is worth seeing mathematically why activation functions matter. Suppose a hidden layer had no activation at all. Then the layer would simply compute \(W^{(1)}x + b^{(1)}\).</p>

        <p>Feed that into a second linear layer:</p>
        \[ W^{(2)}\bigl(W^{(1)}x+b^{(1)}\bigr)+b^{(2)} = \bigl(W^{(2)}W^{(1)}\bigr)x + \bigl(W^{(2)}b^{(1)}+b^{(2)}\bigr). \]
        <p>The result has the form \(W'x+b'\): it is still a single linear map. Ten layers without activations are no more expressive than one layer. The network can only draw straight boundaries or fit linear relationships.</p>

        <p>Now insert a non-linear activation \(f\) after the first layer:</p>
        \[ a = f\bigl(W^{(1)}x+b^{(1)}\bigr), \qquad \hat{y} = W^{(2)}a+b^{(2)}. \]
        <p>The outer layer is still linear in \(a\), but \(a\) is a non-linear function of \(x\). The composition can now bend and fold the input space. A hidden neuron can act like a “hinge” or “bend” (for ReLU) or a smooth S-shaped gate (for sigmoid), and combining several of them creates complex regions.</p>

        <div class="callout callout--note">
          <div class="callout__label">The universal approximation theorem</div>
          <p>A mathematical result called the universal approximation theorem says that a feedforward network with a single sufficiently wide hidden layer and a suitable non-linear activation can approximate any continuous function on a bounded region to any desired accuracy. This is a statement about what <em>can</em> be represented, not a promise that gradient descent will find those weights from a finite dataset. Depth is often much more efficient than width in practice.</p>
        </div>

        <p>Non-linearity also explains how a network solves XOR. The hidden layer can transform the four input points into a new space where the two classes become linearly separable; the output neuron then draws a single line in that new space.</p>
      `,
    },
    {
      id: 'backpropagation',
      title: 'Backpropagation: Learning from Error',
      teach: [
        'Forward propagation computes a prediction. A loss function then measures how wrong it is.',
        'Backpropagation applies the chain rule backwards through the network to find how the loss depends on every weight and bias.',
        'For one neuron with z = wx + b, activation σ and loss L, the gradient is dL/dw = (a − y)·σ′(z)·x.',
        'These gradients are then used by gradient descent to update the weights. Backpropagation computes gradients; the optimiser uses them.',
      ],
      formula: {
        tex: raw`\frac{\partial L}{\partial w} = \frac{\partial L}{\partial a}\cdot\frac{\partial a}{\partial z}\cdot\frac{\partial z}{\partial w}`,
        caption: 'The chain rule on a single neuron: how loss depends on the weight through the activation and weighted sum.',
      },
      body: raw`
        <p class="lead">Forward propagation gives us a prediction. To improve the network, we need to know how the loss would change if we nudged each weight. For a network with millions of weights, computing this naively would be impossibly slow. <strong>Backpropagation</strong> computes all the gradients efficiently in one backward pass.</p>

        <p>Backpropagation is not a separate learning algorithm from gradient descent; it is the method that supplies the gradients. The optimiser then decides how to use them.</p>

        <h3>The chain rule on one neuron</h3>
        <p>Consider a single sigmoid neuron with one input: \(z=wx+b\), \(a=\sigma(z)\), and squared-error loss \(L=\tfrac{1}{2}(a-y)^2\). To find \(\frac{\partial L}{\partial w}\), we trace how a small change in \(w\) affects \(z\), then \(a\), then \(L\):</p>

        <div class="formula-box">
          <div class="formula-box__label">Chain rule for one weight</div>
          \[ \frac{\partial L}{\partial w} = \frac{\partial L}{\partial a}\cdot\frac{\partial a}{\partial z}\cdot\frac{\partial z}{\partial w} \]
          <p class="formula-box__caption">Multiply the local derivatives along the path from the weight to the loss.</p>
        </div>

        <ul>
          <li>\(\frac{\partial L}{\partial a} = a-y\): how the loss changes with the output.</li>
          <li>\(\frac{\partial a}{\partial z} = \sigma'(z) = \sigma(z)(1-\sigma(z)) = a(1-a)\): how the output changes with the weighted sum.</li>
          <li>\(\frac{\partial z}{\partial w} = x\): how the weighted sum changes with the weight.</li>
          <li>\(\frac{\partial z}{\partial b} = 1\): the bias changes \(z\) one-for-one.</li>
        </ul>

        <p>So \(\frac{\partial L}{\partial w} = (a-y)\,a(1-a)\,x\), and \(\frac{\partial L}{\partial b} = (a-y)\,a(1-a)\).</p>

        <div class="worked-example">
          <div class="worked-example__label">Worked example</div>
          <h4>One gradient step for a sigmoid neuron</h4>
          <p>Let \(x=2,\ w=0.5,\ b=0,\ y=1\), and learning rate \(\eta=0.1\).</p>
          <ol class="steps">
            <li><span>Forward pass:</span> \(z = 0.5(2)+0 = 1\), and \(a=\sigma(1)\approx 0.7311\). Loss \(L=\tfrac{1}{2}(a-y)^2\approx 0.03616\).</li>
            <li><span>Output sensitivity:</span> \(a-y \approx 0.7311-1 = -0.2689\).</li>
            <li><span>Activation slope:</span> \(a(1-a)\approx 0.7311(0.2689)\approx 0.1966\).</li>
            <li><span>Gradient for \(z\):</span> \((-0.2689)(0.1966)\approx -0.05288\).</li>
            <li><span>Weight gradient:</span> \(\frac{\partial L}{\partial w} = (-0.05288)(2) \approx -0.1058\). Bias gradient: \(\frac{\partial L}{\partial b}\approx -0.05288\).</li>
            <li><span>Update:</span> \(w_{\text{new}} = 0.5 - 0.1(-0.1058) = 0.51058\); \(b_{\text{new}} = 0 - 0.1(-0.05288) = 0.00529\).</li>
          </ol>
          <p class="answer"><strong>Check:</strong> the new output is \(\sigma(0.51058\times 2+0.00529)=\sigma(1.0264)\approx 0.7362\), and the loss is about \(0.03479\) — lower than before. The negative gradient meant that increasing \(w\) and \(b\) moved the prediction toward the target.</p>
        </div>

        <h3>How it scales to many layers</h3>
        <p>In a deep network, each layer’s output affects the next layer and ultimately the loss. Backpropagation starts at the loss and works backwards. It computes an “error signal” for each neuron — how much the loss would change if that neuron’s pre-activation changed — and uses it to get the gradients for the weights feeding into that neuron. Each neuron reuses the error signals from the layer after it, so the whole gradient is computed with roughly the same amount of work as one forward pass, not one pass per weight.</p>

        <div class="callout callout--ai">
          <div class="callout__label">Two passes per training step</div>
          <p><strong>Forward pass:</strong> compute and store each layer’s activations to get the loss. <strong>Backward pass:</strong> propagate error signals from the loss toward the input, accumulating gradients for every weight and bias. Then the optimiser updates all parameters. Modern frameworks perform this automatically using a technique called automatic differentiation.</p>
        </div>
      `,
    },
    {
      id: 'training-deep-network',
      title: 'Training a Deep Network',
      teach: [
        'Training repeats: forward pass, compute loss, backpropagation, parameter update.',
        'Data is split into training, validation and test sets. The test set is used only once, at the end, to estimate generalisation.',
        'Mini-batch gradient descent updates weights from small groups of examples; one full pass through the data is an epoch.',
        'Initialisation, learning rate, architecture and regularisation all affect whether training succeeds.',
      ],
      body: raw`
        <p class="lead">Putting the pieces together, here is what it takes to train a deep neural network.</p>

        <ol class="steps">
          <li><span>Prepare the data.</span> Clean it, represent inputs as numbers or vectors, and split it into a <strong>training set</strong> (used to learn), a <strong>validation set</strong> (used to tune choices) and a <strong>test set</strong> (held back to estimate final performance).</li>
          <li><span>Choose an architecture.</span> How many layers? How many neurons per layer? Which activation functions? The architecture determines the space of functions the network can represent.</li>
          <li><span>Initialise the weights.</span> Random small values break symmetry so neurons can learn different things. Initialisation matters: very large or very small values can make gradients explode or vanish.</li>
          <li><span>Train in epochs.</span> In each epoch, shuffle the training data and process it in <strong>mini-batches</strong>. For each batch: forward pass, loss, backpropagation, update. One batch is one optimisation step.</li>
          <li><span>Monitor validation performance.</span> Training loss should fall, but if validation loss starts rising while training loss keeps falling, the model may be overfitting. Use techniques such as early stopping or weight decay.</li>
          <li><span>Evaluate on the test set.</span> Report final performance on data the model has never seen during training or tuning.</li>
        </ol>

        <h3>Counting parameters</h3>
        <p>A fully connected layer with \(d\) inputs and \(m\) outputs has \(m \times d\) weights plus \(m\) biases, for \(m(d+1)\) parameters. A network with 2 inputs, a hidden layer of 3 neurons and 1 output neuron has \(3(2+1)=9\) parameters in the first layer and \(1(3+1)=4\) in the second: 13 parameters in total. Large language models generalise this count to billions of parameters across many layers.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Low training loss is not the finish line</div>
          <p>A network large enough can memorise its training data. What we actually care about is performance on new examples. In Lesson 09 you will see how model complexity, data size and regularisation control the trade-off between underfitting and overfitting.</p>
        </div>
      `,
    },
    {
      id: 'interactive-network',
      title: 'Interactive: Inside a Neural Network',
      teach: [
        'Adjust the two inputs and watch the activations flow from left to right through every layer.',
        'Add or remove hidden layers and change the number of neurons in each hidden layer.',
        'The layer-by-layer panel shows the pre-activation z and output a for every neuron.',
        'This demo uses fixed weights and sigmoid activations to study forward propagation. It does not train; training would update the weights.',
      ],
      body: raw`
        <p class="lead">The demonstration below shows forward propagation in a fully connected network. Every value is calculated live from the same equations used in the worked example.</p>
        <ul>
          <li>Start with the default network. Change \(x_1\) and \(x_2\) and trace how the output changes. Which input seems to matter more?</li>
          <li>Load the <strong>XOR example</strong>. Try all four input combinations (0,0), (0,1), (1,0), (1,1). What does the network output? Why does it need a hidden layer?</li>
          <li>Add a second hidden layer. How does the number of edges and intermediate values change?</li>
          <li>Press <strong>New weights</strong> several times. Do some networks give almost the same output for every input? Why might that happen with random weights?</li>
        </ul>
      `,
    },
    {
      id: 'what-makes-deep',
      title: 'What Makes Deep Learning Powerful?',
      teach: [
        'Deep networks learn features automatically from raw data, instead of relying on humans to design them.',
        'Each layer transforms its input into a new representation. Stacking layers builds a hierarchy of features.',
        'Deep learning took off around 2012 because of three ingredients together: big datasets, fast GPUs and better training methods.',
        'Power comes at a cost: deep networks need large amounts of data and energy, and are difficult to interpret.',
      ],
      body: raw`
        <p class="lead">Before deep learning, many machine-learning systems relied on <strong>feature engineering</strong>: humans designed the measurements the model would use. Deep networks learn their own features from data.</p>

        <h3>Representation learning</h3>
        <p>Consider recognising a handwritten digit from a 28 × 28 grid of pixel values. The raw input is 784 numbers, and individual pixels are not very informative. A deep network might learn a first hidden layer that responds to small edge segments, a second layer that combines edges into curves and corners, and a deeper layer that combines those into digit parts and whole digits. Nobody programs “edge detector” or “loop of a 9” into the network; those representations emerge from training.</p>

        <p>This idea extends beyond images. In text, early layers of a Transformer learn token and positional representations, while deeper layers capture syntax and relationships between words. In audio, early layers respond to frequencies and later layers to phonemes and words.</p>

        <h3>Why it took until the 2010s</h3>
        <p>The core ideas — artificial neurons, hidden layers, backpropagation and convolutional networks — existed by the late 1980s and 1990s. Several developments had to come together:</p>
        <ul>
          <li><strong>Data:</strong> large labelled datasets such as ImageNet gave networks enough examples to learn from.</li>
          <li><strong>Compute:</strong> graphics processing units (GPUs) could perform the huge matrix multiplications needed for training in parallel.</li>
          <li><strong>Algorithms and tricks:</strong> ReLU activations, dropout regularisation, better initialisation and optimisers made deep networks easier to train.</li>
        </ul>
        <p>In 2012, AlexNet’s victory in the ImageNet challenge became the symbolic turning point. Similar revolutions followed in speech recognition, machine translation and, with the Transformer in 2017, language.</p>

        <div class="callout callout--note">
          <div class="callout__label">The other side of the ledger</div>
          <p>Deep learning is powerful but not magic. Training large networks consumes significant electricity and specialised hardware; their decisions are difficult to explain; and they can fail unpredictably when the test data differ from the training data. Lessons 09 and 10 examine these limitations and the scientific and social questions they raise.</p>
        </div>
      `,
    },
  ],
  demo: {
    section: 'interactive-network',
    lab: 'network',
  },
  knowledgeCheck: [
    {
      id: 'k1',
      question: 'What is the main role of hidden layers in a feed-forward neural network?',
      options: [
        'To store the original training data',
        'To transform inputs into intermediate representations before the output layer',
        'To display the final prediction to the user',
        'To replace the need for weights and biases',
      ],
      answer: 1,
      explanation:
        'Hidden layers compute new representations by applying weighted sums, biases and non-linear activations. The output layer then uses those representations to make a prediction.',
    },
    {
      id: 'k2',
      question: 'A layer takes 4 inputs and has 3 neurons. What are the shapes of the weight matrix W and bias vector b?',
      options: [
        'W is 4 × 3; b has length 4',
        'W is 3 × 4; b has length 3',
        'W is 3 × 3; b has length 4',
        'W is 4 × 4; b has length 3',
      ],
      answer: 1,
      explanation:
        'Each of the 3 neurons needs 4 weights, one per input, so W is 3 × 4. Each neuron also has one bias, so b has length 3.',
    },
    {
      id: 'k3',
      question: 'Why does stacking linear layers without activation functions fail to make a network more expressive?',
      options: [
        'Because matrices cannot be multiplied in sequence.',
        'Because the composition of linear functions is still a linear function.',
        'Because biases cancel out automatically.',
        'Because gradient descent cannot run on matrices.',
      ],
      answer: 1,
      explanation:
        'A composition of linear maps is another linear map. Without non-linear activations, the entire network is equivalent to a single linear transformation.',
    },
    {
      id: 'k4',
      question: 'What does backpropagation compute?',
      options: [
        'The final prediction of the network',
        'The gradients of the loss with respect to every weight and bias',
        'A new training dataset',
        'The optimal number of hidden layers',
      ],
      answer: 1,
      explanation:
        'Backpropagation applies the chain rule backwards through the network to compute how the loss depends on each parameter. Those gradients are then used by an optimiser such as gradient descent.',
    },
    {
      id: 'k5',
      question: 'A one-input sigmoid neuron has z = wx + b, a = σ(z), and loss L = ½(a − y)². Which expression is ∂L/∂w?',
      options: [
        '(a − y) · x',
        '(a − y) · a(1 − a) · x',
        'a(1 − a) · x',
        '(a − y) · a(1 − a)',
      ],
      answer: 1,
      explanation:
        'By the chain rule, ∂L/∂w = (∂L/∂a)(∂a/∂z)(∂z/∂w) = (a − y) · a(1 − a) · x.',
    },
  ],
  summary: [
    'A feed-forward neural network stacks layers: an input layer, one or more hidden layers and an output layer.',
    'A layer computes a = f(Wx + b). For d inputs and m neurons, W is m × d and b has length m.',
    'Forward propagation passes information from input to output. Each layer builds a new representation.',
    'Non-linear activation functions are essential; without them, stacked layers collapse to one linear function.',
    'Backpropagation applies the chain rule backwards to compute the gradient of the loss for every parameter efficiently.',
    'Deep learning combines layered representations with large datasets, fast hardware and gradient-based optimisation.',
  ],
  furtherReading: [
    {
      title: 'Neural Networks and Deep Learning',
      authors: 'Michael A. Nielsen',
      source: 'Online book (2015)',
      url: 'http://neuralnetworksanddeeplearning.com/',
      note: 'Chapters 1–2 give an intuitive, hands-on introduction to backpropagation and gradient descent.',
    },
    {
      title: 'Deep Learning',
      authors: 'Ian Goodfellow, Yoshua Bengio and Aaron Courville',
      source: 'MIT Press (2016); free online',
      url: 'https://www.deeplearningbook.org/',
      note: 'Chapters 6–8 cover feed-forward networks, regularisation and optimisation in depth.',
    },
    {
      title: 'Deep Learning',
      authors: 'Yann LeCun, Yoshua Bengio and Geoffrey Hinton',
      source: 'Nature, 521, 436–444 (2015)',
      url: 'https://doi.org/10.1038/nature14539',
      note: 'A concise review of representation learning and deep networks by three central researchers.',
    },
    {
      title: 'Neural Networks',
      authors: 'Grant Sanderson (3Blue1Brown)',
      source: 'Video series',
      url: 'https://www.3blue1brown.com/topics/neural-networks',
      note: 'Visual explanations of layers, gradient descent and backpropagation.',
    },
  ],
  worksheet: {
    title: 'Worksheet 06 · Deep Learning and Neural Networks',
    instructions:
      'Show matrix dimensions and intermediate values. Use the sigmoid values σ(1.1) ≈ 0.750, σ(−0.2) ≈ 0.450 and σ(0.590) ≈ 0.643 where needed.',
    tasks: [
      {
        prompt: '<strong>1. Dimensions.</strong> A hidden layer takes 5 inputs and has 4 neurons. (a) What are the shapes of W, x, b and the output a? (b) How many trainable parameters (weights and biases) are in this layer?',
        lines: 3,
        answer: '(a) W is 4 × 5; x is 5 × 1; b is 4 × 1; a is 4 × 1. (b) 4 × 5 = 20 weights plus 4 biases = 24 parameters.',
      },
      {
        prompt: raw`<strong>2. Layer calculation.</strong> Compute \(\mathbf{a}=\mathrm{ReLU}(W\mathbf{x}+\mathbf{b})\) for \(W=\begin{bmatrix} 1 & -2 \\ 0.5 & 0.5 \end{bmatrix}\), \(\mathbf{x}=\begin{bmatrix} 3 \\ 1 \end{bmatrix}\), \(\mathbf{b}=\begin{bmatrix} 0 \\ -1 \end{bmatrix}\).`,
        lines: 4,
        answer: 'Wx = [1(3) − 2(1), 0.5(3) + 0.5(1)] = [1, 2]. Wx + b = [1, 1]. ReLU gives a = [1, 1].',
      },
      {
        prompt: '<strong>3. Forward propagation.</strong> Using the network from the lesson: W⁽¹⁾ = [[0.8, 0.4], [−0.6, 1.0]], b⁽¹⁾ = [0.1, −0.1], W⁽²⁾ = [1.2, −0.8], b⁽²⁾ = 0.05, with sigmoid activations. For input x = [1, 0.5], compute the hidden outputs h₁ and h₂, then the final output ŷ.',
        lines: 5,
        answer: 'z₁⁽¹⁾ = 1.1 → h₁ = 0.750; z₂⁽¹⁾ = −0.2 → h₂ = 0.450. z⁽²⁾ = 1.2(0.750) − 0.8(0.450) + 0.05 = 0.590; ŷ = σ(0.590) ≈ 0.643.',
      },
      {
        prompt: '<strong>4. Explain non-linearity.</strong> A classmate proposes removing all activation functions from a 10-layer network to make it faster. Explain what would happen to the network’s expressive power, using the composition of two linear layers as part of your answer.',
        lines: 5,
        answer: 'Without activations, each layer computes a linear transformation. Two layers compose as W₂(W₁x + b₁) + b₂ = (W₂W₁)x + (W₂b₁ + b₂), which is still linear. Ten layers collapse to one linear map, so the network can only represent linear relationships and cannot learn curved boundaries or XOR.',
      },
      {
        prompt: '<strong>5. Backpropagation.</strong> For one sigmoid neuron, explain in your own words why the gradient with respect to a weight includes the factor a(1 − a), and what happens to this factor when a is very close to 0 or 1.',
        lines: 5,
        answer: 'a(1 − a) is the derivative of the sigmoid with respect to z. It measures how much the output changes when the weighted sum changes. When a is very close to 0 or 1, a(1 − a) is very small (the sigmoid is saturated), so the gradient becomes tiny and learning slows down.',
      },
      {
        prompt: '<strong>6. Training loop.</strong> List, in order, the steps of one mini-batch training iteration for a neural network. State clearly which step uses backpropagation.',
        lines: 4,
        answer: 'Take a mini-batch of training examples → forward propagation to compute predictions → compute the loss → backpropagation to compute gradients for all weights and biases → update parameters with an optimiser using the gradients. Backpropagation is the gradient-computation step.',
      },
    ],
  },
};
