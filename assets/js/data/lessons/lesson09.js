const raw = String.raw;

export default {
  id: 9,
  slug: 'limitations-problems-ai',
  title: 'Limitations and Problems in AI',
  categoryId: 'future',
  duration: 40,
  level: 'Core',
  description:
    'Why a low training error can be misleading: overfitting, underfitting, bias, hallucination, computational limits and the challenge of trusting complex systems.',
  essentialQuestion: 'When should we trust an AI system — and how can we tell when we should not?',
  objectives: [
    'Distinguish training data, validation data and test data, and explain why each is needed.',
    'Explain overfitting and underfitting using training and test error.',
    'Describe sources of bias in AI data and models and at least one mitigation strategy.',
    'Explain why large language models hallucinate and how their outputs can be checked.',
    'Discuss computational, environmental, explainability and reliability limitations of modern AI.',
  ],
  sections: [
    {
      id: 'training-vs-testing',
      title: 'Training Accuracy Is Not the Goal',
      teach: [
        'A model is useful only if it works on new examples, not just the examples it was trained on.',
        'We split data into a training set, a validation set and a test set.',
        'The test set must stay untouched until the final evaluation, otherwise it leaks information into our choices.',
        'Good generalisation means low error on data the model has never seen.',
      ],
      body: raw`
        <p class="lead">Imagine a student who memorises the answers to every practice question but cannot solve a new problem. Their practice score is perfect; their real understanding is weak. Machine-learning models can fail in exactly the same way.</p>

        <p>The goal of machine learning is <strong>generalisation</strong>: performing well on new examples drawn from the same kind of situation as the training data. A model that only performs well on its training examples has not learned the underlying pattern; it has memorised.</p>

        <h3>Three datasets</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Dataset</th><th>Used for</th><th>Can the model train on it?</th></tr></thead>
            <tbody>
              <tr><td><strong>Training set</strong></td><td>Adjusting weights and biases by gradient descent.</td><td>Yes.</td></tr>
              <tr><td><strong>Validation set</strong></td><td>Choosing hyperparameters, comparing architectures, deciding when to stop training.</td><td>No direct training, but our choices are guided by it.</td></tr>
              <tr><td><strong>Test set</strong></td><td>Estimating final performance on unseen data.</td><td>No. It is locked away until the end.</td></tr>
            </tbody>
          </table>
        </div>

        <p>Why do we need a separate validation set? Because every time we choose a model based on a score, a little information about that dataset leaks into our decisions. If we used the test set to pick the best of a hundred models, the winning test score would be optimistically biased. The test set gives an honest estimate only if it is used once, at the end.</p>

        <h3>Data leakage and distribution shift</h3>
        <p><strong>Data leakage</strong> happens when information from the test set or the future sneaks into training. For example, if a medical dataset includes a “patient discharged” field that is only filled in for survivors, a model could use it as a shortcut. Leakage produces excellent test scores that collapse in deployment.</p>
        <p><strong>Distribution shift</strong> happens when the real-world data differ from the training data: a new hospital uses different scanners, a spammer changes tactics, or a pandemic changes shopping habits. Even a well-tested model can become unreliable when the world moves away from what it learned.</p>

        <div class="callout callout--note">
          <div class="callout__label">Accuracy can hide failure</div>
          <p>Suppose 99% of emails are not spam. A program that labels every email “not spam” has 99% accuracy — and catches zero spam. On imbalanced data, always inspect precision, recall and confusion matrices alongside accuracy, and ask what kind of error matters most.</p>
        </div>
      `,
    },
    {
      id: 'overfitting',
      title: 'Overfitting and Underfitting',
      teach: [
        'Underfitting: the model is too simple to capture the pattern, so training and test error are both high.',
        'Overfitting: the model is so flexible that it fits noise in the training data, so training error is low but test error is high.',
        'Model complexity, training-set size and regularisation control the balance between the two.',
        'The goal is a model that captures the real pattern without memorising random noise.',
      ],
      body: raw`
        <p class="lead">The central tension in supervised learning is the trade-off between a model that is too simple and one that is too flexible. The first <strong>underfits</strong>; the second <strong>overfits</strong>.</p>

        <div class="info-grid">
          <div class="info-card">
            <div class="info-card__meta">Too simple</div>
            <h4>Underfitting</h4>
            <p>A straight line fitted to a clearly curved pattern. Training error is high, and test error is high too. The model has not captured the real structure of the data.</p>
          </div>
          <div class="info-card">
            <div class="info-card__meta">Too flexible</div>
            <h4>Overfitting</h4>
            <p>A very wiggly curve that passes through every training point, including noisy ones. Training error is very low, but test error is high because the curve has learned accidents, not the pattern.</p>
          </div>
        </div>

        <h3>Seeing it with polynomial regression</h3>
        <p>In the demonstration below, a model predicts \(y\) from one input \(x\) using a polynomial of degree \(d\). A degree-1 polynomial is a straight line. A degree-9 polynomial has ten coefficients and can bend up to nine times.</p>
        <ul>
          <li>At degree 1, the line cannot follow the curve: both training and test errors are high (underfitting).</li>
          <li>At a moderate degree, the curve follows the true pattern without chasing individual noisy points: test error is lowest.</li>
          <li>At high degrees, the curve starts passing through training points but oscillates wildly near the edges, where test points lie. Training error approaches zero while test error explodes (overfitting).</li>
        </ul>

        <h3>What causes overfitting, and what helps?</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Factor</th><th>Effect</th><th>Remedy</th></tr></thead>
            <tbody>
              <tr><td>Very flexible model (many parameters)</td><td>Can memorise noise</td><td>Simpler model, fewer features</td></tr>
              <tr><td>Small training set</td><td>Few examples to distinguish pattern from chance</td><td>More data or data augmentation</td></tr>
              <tr><td>Training for too long</td><td>Eventually fits idiosyncrasies</td><td>Early stopping on validation loss</td></tr>
              <tr><td>Noisy inputs or labels</td><td>Model learns the noise</td><td>Clean data, robust loss functions</td></tr>
              <tr><td>No constraint on weights</td><td>Extreme weights amplify noise</td><td>Regularisation (L1/L2 weight decay), dropout</td></tr>
            </tbody>
          </table>
        </div>

        <p><strong>Regularisation</strong> adds a penalty for complexity. L2 regularisation, for example, adds a term proportional to the sum of squared weights to the loss, discouraging very large weights. <strong>Dropout</strong> randomly switches off neurons during training so the network cannot rely too heavily on any single pathway. Both techniques make it harder for the model to memorise noise.</p>

        <div class="callout callout--warning">
          <div class="callout__label">A note on the word “bias”</div>
          <p>Statisticians describe underfitting as <strong>high bias</strong> (the model makes strong, oversimplified assumptions) and overfitting as <strong>high variance</strong> (the model’s predictions change a lot if the training data change). This “bias” is unrelated to the bias parameter \(b\) in a neuron and to social bias in the next section.</p>
        </div>
      `,
    },
    {
      id: 'interactive-overfitting',
      title: 'Interactive: Overfitting in Action',
      teach: [
        'Change the polynomial degree from 1 to 9 and watch how the curve fits the blue training points.',
        'The dashed orange points are test data. They are never used to fit the curve.',
        'Compare the training MSE with the test MSE as complexity increases.',
        'Notice the sweet spot: a moderate degree gives the lowest test error. Too simple underfits; too complex overfits.',
      ],
      body: raw`
        <p class="lead">The graph below uses a real least-squares polynomial fit, computed live each time you move the complexity slider. The training points are blue circles; the test points are orange diamonds.</p>
        <ul>
          <li>Start at degree 1. Is the fit too simple, about right or too complex? Compare the training and test MSE.</li>
          <li>Move gradually through degrees 2, 3, 4 and 5. At which degree is the test MSE lowest? Does training MSE reach its minimum at the same degree?</li>
          <li>Try degrees 7, 8 and 9. What happens to the curve at the edges? What happens to the gap between training and test MSE?</li>
          <li>Explain in one sentence why choosing the model with the lowest <em>training</em> error would be a mistake here.</li>
        </ul>
      `,
    },
    {
      id: 'bias',
      title: 'Bias in Data and Models',
      teach: [
        'AI systems learn patterns from data, and data reflect history, sampling choices and human decisions.',
        'Bias can enter through who is included in the data, how labels are defined, what is measured and how the model is used.',
        'A model can be accurate on average yet systematically worse for a particular group.',
        'Mitigation requires diverse data, careful problem framing, audits for different groups, transparency and human oversight.',
      ],
      body: raw`
        <p class="lead">When an AI system makes unfair or systematically skewed decisions, the cause is often not a bug in the code. It is bias embedded in the data, the objective or the way the system is deployed.</p>

        <h3>Where bias comes from</h3>
        <ul>
          <li><strong>Historical bias:</strong> data record past discrimination. If a company historically hired mostly one group, a model trained on past hiring decisions may reproduce that pattern.</li>
          <li><strong>Representation bias:</strong> some groups are under-represented in the data. Facial-recognition systems trained mostly on one skin tone can perform worse on others.</li>
          <li><strong>Measurement or proxy bias:</strong> the variable we can measure is not the variable we care about. A famous 2019 study found that a US health-system algorithm used predicted healthcare costs as a proxy for health needs. Because less money had historically been spent on Black patients at the same level of illness, the algorithm under-estimated their needs and reduced their access to extra care. Correcting the target variable substantially reduced the disparity.</li>
          <li><strong>Label bias:</strong> human annotators bring their own assumptions. What counts as “aggressive”, “professional” or “high-risk” is not neutral.</li>
          <li><strong>Deployment bias:</strong> a model built for one purpose is used for another, or its predictions influence the very data it will later see (a feedback loop).</li>
        </ul>

        <h3>Avg performance can conceal unequal performance</h3>
        <p>Suppose a medical AI has 90% accuracy overall. That headline could hide 94% accuracy for one group and 78% for another. Because the second group is smaller, the average stays high. Responsible evaluation therefore reports error rates for relevant subgroups, not only one global number.</p>

        <div class="callout callout--warning">
          <div class="callout__label">Fairness is contested</div>
          <p>There are several mathematical definitions of fairness — equal accuracy across groups, equal true-positive rates, equal error rates, and others — and researchers have shown that some of them cannot all hold at once in certain situations. Choosing a fairness criterion is therefore a value judgement, not a purely technical calculation. It should involve the people affected by the system.</p>
        </div>

        <h3>What can be done?</h3>
        <p>No single fix removes bias. Useful practices include collecting more representative and better-labelled data, auditing model performance across groups, choosing targets that measure the outcome we actually care about, documenting datasets and models, involving domain experts and affected communities, keeping humans able to review consequential decisions, and monitoring the system after deployment as conditions change.</p>
      `,
    },
    {
      id: 'hallucination',
      title: 'Hallucinations and Fluent Falsehoods',
      teach: [
        'A hallucination is output that is fluent and confident but false or unsupported by evidence.',
        'Language models are trained to produce plausible text, not to verify facts. They can therefore invent citations, dates, events and quotations.',
        'Fluent style is not a signal of truth; models do not have a built-in reliability indicator.',
        'Mitigations include retrieval with sources, tool use, asking for uncertainty, independent fact-checking and keeping a human in the loop.',
      ],
      body: raw`
        <p class="lead">Large language models can write clear, confident prose about things that do not exist. This is one of the most practically important limitations of modern AI.</p>

        <p>A <strong>hallucination</strong> is when a model produces information that is false or unsupported by evidence, while presenting it as if it were reliable. Examples include inventing a book that was never written, citing a court case that does not exist, misstating a historical date or attributing a quotation to the wrong person.</p>

        <h3>Why do language models hallucinate?</h3>
        <ul>
          <li><strong>The objective is plausibility, not truth.</strong> Next-token training rewards text that looks like a likely continuation. A realistic-looking but fake citation is still a very plausible sequence of tokens.</li>
          <li><strong>No built-in fact database.</strong> The model does not look up an answer in a verified encyclopedia. Knowledge is encoded indirectly in billions of weights and can be incomplete or tangled.</li>
          <li><strong>Gaps are filled smoothly.</strong> When the model lacks a specific detail, it may generate a plausible-sounding substitute rather than stop. Unlike a cautious student, it may not say “I don’t know.”</li>
          <li><strong>Prompts and context can mislead.</strong> Models tend to continue the pattern in the prompt, even if the prompt contains a false assumption.</li>
        </ul>

        <div class="callout callout--history">
          <div class="callout__label">A real consequence</div>
          <p>In 2023, a US law firm submitted a legal brief that cited several nonexistent court decisions generated with the help of ChatGPT. When asked to verify them, the lawyer submitted further fabricated quotations. The court sanctioned the lawyers in June 2023. The case has become a standard warning: a human remains responsible for checking consequential AI outputs.</p>
        </div>

        <h3>How to reduce the risk</h3>
        <p><strong>Retrieval-augmented generation (RAG)</strong> searches a trusted document collection and places relevant passages in the model’s context, often asking it to cite sources. <strong>Tool use</strong> lets the model call a calculator, database or search engine instead of relying on memory. Clear instructions can encourage the model to say when it is unsure. None of these eliminates hallucination, so high-stakes uses still need independent verification.</p>

        <div class="callout callout--discussion">
          <div class="callout__label">Classroom check</div>
          <p>You ask a chatbot for three facts about a historical event and source for each. It answers instantly. List three concrete steps you would take before putting those facts in a school report. Which step would catch an invented source most reliably?</p>
        </div>
      `,
    },
    {
      id: 'compute',
      title: 'Computational and Environmental Limits',
      teach: [
        'Training large models requires enormous amounts of computation, specialised hardware and electricity.',
        'Running a trained model (inference) also has a cost, and can add up when a service is used by millions of people.',
        'Bigger models tend to perform better, but with diminishing returns and rising cost.',
        'Efficiency techniques such as distillation, pruning, quantisation and smaller specialised models can reduce the footprint.',
      ],
      body: raw`
        <p class="lead">Modern AI is not only a mathematical achievement; it is an industrial one. Training and running large models consumes real resources — computing time, electricity, water for cooling and rare or constrained hardware.</p>

        <h3>The cost of scale</h3>
        <p>A large language model with hundreds of billions of parameters must be trained on enormous datasets for weeks or months across thousands of specialised chips. The energy used depends on the hardware, data centre and electricity grid. Estimates vary widely, and published figures quickly become outdated, but training a frontier model can produce emissions comparable to hundreds of cars over a year, and the largest data centres draw as much power as small towns. The training run is only part of the picture: every query also uses computation, and popular services serve billions of queries.</p>

        <p>There are also material costs: chips require silicon, water and rare elements, and cloud providers face limits on power and cooling. These burdens are not distributed evenly; communities near data centres may bear local environmental costs while the benefits accrue elsewhere.</p>

        <h3>Scaling and diminishing returns</h3>
        <p>Research has found that, up to a point, model performance improves predictably as model size, data and compute increase — these patterns are called <strong>scaling laws</strong>. But scaling is not free: each doubling of performance often requires far more than a doubling of resources, and some capabilities may improve slowly or unevenly. Smaller, specialised models can be better suited to a task than a giant general model, and can run on a laptop or a phone.</p>

        <h3>Doing more with less</h3>
        <ul>
          <li><strong>Distillation:</strong> train a small “student” model to imitate a large “teacher” model.</li>
          <li><strong>Quantisation:</strong> store weights with fewer bits, reducing memory and energy use with modest accuracy loss.</li>
          <li><strong>Pruning:</strong> remove weights or structures that contribute little to performance.</li>
          <li><strong>Efficient architectures and attention:</strong> reduce the quadratic cost of attention or reuse computations across repeated prompts.</li>
          <li><strong>Right-sizing:</strong> use a rule-based or classical method when it solves the problem more cheaply and transparently.</li>
        </ul>

        <div class="callout callout--note">
          <div class="callout__label">Ask the right question</div>
          <p>“Can we build it?” is not the only question. Also ask: “Is this the most efficient way to solve the problem, and who pays the energy and material costs?”</p>
        </div>
      `,
    },
    {
      id: 'explainability-reliability',
      title: 'Explainability and Reliability',
      image: {
        src: 'assets/images/waymo-self-driving-car.jpg',
        alt: 'A white Waymo self-driving car with roof-mounted sensors driving along a city street.',
        caption: 'A self-driving car must perceive, predict and act in real time. High-stakes systems need robust testing and human accountability.',
        credit: 'Daniel Ramirez · CC BY 2.0',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:Waymo_self-driving_car._(52194843144).jpg',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      },
      teach: [
        'Simple models such as linear regression are easy to interpret; deep networks with billions of parameters are not.',
        'Attention maps and feature-importance scores can be useful, but they are not a complete explanation of a model’s reasoning.',
        'Reliability requires robustness to unusual inputs, calibration, monitoring after deployment and freedom from harmful shortcuts.',
        'In high-stakes settings, interpretable models, human oversight and clear accountability are essential.',
      ],
      body: raw`
        <p class="lead">If a model denies a loan, flags a patient for extra tests or removes a post, “the algorithm said so” is not an adequate explanation. AI systems must be reliable and, in many settings, understandable enough to be held accountable.</p>

        <h3>The interpretability trade-off</h3>
        <p>A linear regression predicts \(y\) from a weighted sum of features. Its coefficients show how each feature pushes the prediction up or down, and the model can be explained in a sentence. A deep neural network distributes its computation across many interacting layers. Its behaviour can be tested, but it cannot be reduced to a short list of rules.</p>

        <p>Researchers have developed <strong>explainability</strong> methods that highlight which input features or training examples most influenced a prediction. In image models, a saliency map might show which pixels mattered most. In a Transformer, attention weights show which tokens a head looked at. These tools are valuable for debugging and building trust, but they must be interpreted cautiously: high attention does not automatically mean high causal importance, and a convincing visualisation is not proof that the model “reasoned” the way a human would.</p>

        <h3>What reliability requires</h3>
        <ul>
          <li><strong>Robustness:</strong> small, irrelevant changes to an input — a different camera angle, a typo, a slight background change — should not cause wildly different outputs. Some models are vulnerable to deliberately crafted <em>adversarial examples</em>.</li>
          <li><strong>Calibration:</strong> when a model says it is 80% confident, it should be right about 80% of the time on similar cases. Many neural networks are overconfident.</li>
          <li><strong>Monitoring:</strong> performance must be tracked after deployment, because data distributions change. A model trained before a change in the world may silently degrade.</li>
          <li><strong>Accountability:</strong> there should be a clear answer to “who is responsible if this system harms someone, and how can the decision be reviewed or appealed?”</li>
        </ul>

        <p>In medicine, criminal justice and hiring, opaque models can be inappropriate even when they are accurate on a benchmark. A slightly less accurate but understandable model may be safer and more justifiable. In 2019, computer scientist Cynthia Rudin argued that for high-stakes decisions, interpretable models should be used rather than trying to explain black boxes after the fact.</p>

        <div class="callout callout--ai">
          <div class="callout__label">Question to carry forward</div>
          <p>Would you rather be diagnosed by a slightly more accurate model that cannot explain its reasoning, or by a slightly less accurate model whose reasoning a doctor can check? What additional information would help you decide?</p>
        </div>
      `,
    },
    {
      id: 'ethics',
      title: 'Responsibility, Privacy and Power',
      teach: [
        'AI systems affect privacy, employment, education, information, creative work and political life.',
        'Ethical analysis asks who benefits, who is harmed, who consented and who can challenge a decision.',
        'Technical fixes alone cannot resolve value conflicts; laws, institutions and public discussion matter too.',
        'Being AI-literate means asking critical questions, not just knowing how the technology works.',
      ],
      body: raw`
        <p class="lead">The limitations of AI are not only technical. As these systems become part of everyday institutions, they raise questions about privacy, fairness, responsibility and power that cannot be solved by better mathematics alone.</p>

        <h3>Privacy and surveillance</h3>
        <p>AI makes it cheap to analyse faces, voices, movement and text at scale. The same technology that detects tumours in scans can identify protesters; the same recommendation system that personalises learning can profile children. Questions of consent, data minimisation and secondary use are central. Data protection laws such as the GDPR in Europe and similar frameworks elsewhere give people rights over personal data, but enforcement and cross-border flows remain difficult.</p>

        <h3>Work, creativity and education</h3>
        <p>AI automates tasks, not whole occupations. Some jobs will shrink, others will change, and new ones will appear. The distribution of gains matters: productivity gains may flow mainly to owners of capital unless institutions, training and bargaining arrangements share them. In creative fields, generative models raise unresolved questions about consent, attribution and compensation for the human work used in training. In education, AI tutors can widen access to feedback, but over-reliance can undermine learning and assessment.</p>

        <h3>Information and democracy</h3>
        <p>Generative AI makes it cheap to produce convincing text, images, audio and video, increasing the risk of misinformation and fraud. Recommendation algorithms shape what millions of people see, and can amplify outrage or spread falsehoods. Transparency about AI-generated content, platform accountability and media literacy are all part of the response.</p>

        <h3>Who decides?</h3>
        <p>Many consequential choices are made before any model is trained: what problem to solve, what data to collect, what outcome to optimise, what error rate is acceptable, who can appeal. These are political and ethical choices. Governance frameworks such as the EU AI Act (in force since August 2024) classify uses by risk and impose obligations for transparency and oversight, but regulation is only one tool. Researchers, companies, schools, civil-society groups and citizens all shape how the technology develops.</p>

        <div class="callout callout--discussion">
          <div class="callout__label">Structured discussion: can we trust this system?</div>
          <p>Consider four proposed uses of AI: (1) triaging patients in an emergency department; (2) grading students’ essays; (3) summarising news articles for a social-media feed; (4) a self-driving car on residential streets. For each, identify: the cost of an error, who is affected, what evidence of reliability you would demand, what explanation or appeal should exist, and whether a human must make the final decision. Rank the four uses from “most acceptable now” to “least acceptable now” and justify your order.</p>
        </div>
      `,
    },
  ],
  demo: {
    section: 'interactive-overfitting',
    lab: 'overfitting',
  },
  knowledgeCheck: [
    {
      id: 'k1',
      question: 'A model has 99.5% accuracy on its training data and 61% accuracy on unseen test data. What is the best description of this behaviour?',
      options: [
        'Underfitting: the model is too simple.',
        'Overfitting: the model has fit the training data very closely but does not generalise well.',
        'The test data must be corrupted.',
        'The model has achieved perfect generalisation.',
      ],
      answer: 1,
      explanation:
        'A large gap between very low training error and much higher test error is the classic sign of overfitting: the model has memorised training-specific noise instead of the general pattern.',
    },
    {
      id: 'k2',
      question: 'A model has high training error and high test error. What would be the most sensible next step?',
      options: [
        'Make the model more complex or train it for longer, because it appears to be underfitting.',
        'Collect less training data to reduce overfitting.',
        'Increase regularisation strongly.',
        'Stop training immediately; the model is already overfitting.',
      ],
      answer: 0,
      explanation:
        'High error on both training and test data points to underfitting. Increasing model capacity, improving features or training longer may help, provided generalisation is monitored.',
    },
    {
      id: 'k3',
      question: 'Why must the test set be kept separate from the training and validation sets?',
      options: [
        'Because test data are always easier than training data.',
        'So that the final estimate of performance is not biased by the model having been tuned on those examples.',
        'Because models cannot process more than two datasets.',
        'To make training faster.',
      ],
      answer: 1,
      explanation:
        'If the test set influences choices, it effectively becomes part of training and its score becomes optimistic. A held-out test set used once gives a more honest estimate of generalisation.',
    },
    {
      id: 'k4',
      question: 'Which statement best explains why large language models can hallucinate?',
      options: [
        'They are trained to retrieve every answer from a verified database.',
        'They are trained to produce statistically plausible text, not to guarantee that the content is true.',
        'They deliberately hide the truth from users.',
        'They only fail when the prompt contains spelling mistakes.',
      ],
      answer: 1,
      explanation:
        'Next-token training rewards plausible continuations. Without a built-in truth check, a model can produce fluent, confident statements and citations that are false.',
    },
    {
      id: 'k5',
      question: 'A company trains a hiring model on ten years of its own past hiring decisions and finds it historically hired mostly one demographic group. Which source of bias is most directly involved?',
      options: [
        'Historical bias in the training labels',
        'Quadratic attention cost',
        'Sigmoid saturation',
        'The learning rate being too small',
      ],
      answer: 0,
      explanation:
        'The training labels encode past hiring patterns, including any historical discrimination. A model trained to imitate those decisions can reproduce and amplify that bias.',
    },
  ],
  summary: [
    'Generalisation — performance on unseen data — is the real goal. Use separate training, validation and test sets, and beware data leakage and distribution shift.',
    'Underfitting means the model is too simple (high training and test error). Overfitting means it has memorised noise (low training error, high test error).',
    'Regularisation, more data, simpler models and early stopping help control overfitting.',
    'Bias can enter through historical data, poor representation, proxies, labels and deployment. Audit performance across groups and involve affected people.',
    'Hallucination arises because language models generate plausible text, not verified facts. Use sources, tools and independent checking.',
    'Large models have significant computational and environmental costs. Reliability also requires robustness, calibration, monitoring and accountability.',
  ],
  furtherReading: [
    {
      title: 'Stop explaining black box machine learning models for high stakes decisions and use interpretable models instead',
      authors: 'Cynthia Rudin',
      source: 'Nature Machine Intelligence, 1, 206–215 (2019)',
      url: 'https://doi.org/10.1038/s42256-019-0048-x',
      note: 'A clear argument for interpretable models in high-stakes settings such as medicine and criminal justice.',
    },
    {
      title: 'Dissecting racial bias in an algorithm used to manage the health of populations',
      authors: 'Ziad Obermeyer, Brian Powers, Christine Vogeli and Sendhil Mullainathan',
      source: 'Science, 366(6464), 447–453 (2019)',
      url: 'https://doi.org/10.1126/science.aax2342',
      note: 'The health-cost proxy study discussed in the lesson, with a careful analysis of how bias entered the target variable.',
    },
    {
      title: 'Survey of Hallucination in Natural Language Generation',
      authors: 'Ziwei Ji et al.',
      source: 'ACM Computing Surveys, 55(12), 1–38 (2023)',
      url: 'https://arxiv.org/abs/2202.03629',
      note: 'A taxonomy of hallucination types, causes and evaluation methods for language generation.',
    },
    {
      title: 'Stochastic Parrots: On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?',
      authors: 'Emily M. Bender, Timnit Gebru, Angelina McMillan-Major and Shmargaret Shmitchell',
      source: 'Proceedings of FAccT 2021',
      url: 'https://doi.org/10.1145/3442188.3445922',
      note: 'An influential critical paper on environmental costs, bias and documentation practices for large language models.',
    },
    {
      title: 'Hidden Technical Debt in Machine Learning Systems',
      authors: 'D. Sculley et al.',
      source: 'NeurIPS (2015)',
      url: 'https://papers.nips.cc/paper/5656-hidden-technical-debt-in-machine-learning-systems',
      note: 'Why real-world machine-learning systems fail in ways that benchmark accuracy does not reveal.',
    },
  ],
  worksheet: {
    title: 'Worksheet 09 · Limitations and Problems in AI',
    instructions:
      'Read each scenario carefully. Explain your reasoning in full sentences; there may be more than one reasonable answer for the discussion questions.',
    tasks: [
      {
        prompt: '<strong>1. Diagnose the problem.</strong> For each model, state whether it is more likely underfitting, overfitting or well-fitted, and explain why. (a) Training error 0.02, test error 0.85. (b) Training error 0.90, test error 0.88. (c) Training error 0.12, test error 0.14.',
        lines: 4,
        answer: '(a) Overfitting: training error is very low but test error is much higher, so the model has memorised training-specific noise. (b) Underfitting: both errors are high, so the model is too simple or insufficiently trained. (c) Likely well-fitted: both errors are low and close, suggesting good generalisation (though more validation would help).',
      },
      {
        prompt: '<strong>2. Data splitting.</strong> A team trains 50 different models, evaluates each on the same test set, and reports the best test score as the final result. Explain why this final score may be too optimistic, and describe the correct use of validation and test sets.',
        lines: 4,
        answer: 'Choosing the best of 50 models based on test performance uses the test set for selection, so the winning score is optimistically biased. The team should compare models on a validation set, choose one using that set, and evaluate the chosen model once on a held-out test set.',
      },
      {
        prompt: '<strong>3. Bias scenario.</strong> A school uses an AI system to predict which students need extra tutoring. It is trained on data from a previous year in which students from one neighbourhood received less tutoring support. Explain how this could create a biased training set and how the model might disadvantage those students. Suggest two safeguards.',
        lines: 5,
        answer: 'Past support decisions may reflect unequal access rather than actual need, so the labels encode historical disadvantage. The model may learn to predict who previously received tutoring (mostly students from better-served neighbourhoods) rather than who truly needs it, sending extra support disproportionately to the already-advantaged group. Safeguards: audit predicted need and support allocation across neighbourhoods; define the target using independent measures of learning need; involve teachers and families; allow human review and appeals.',
      },
      {
        prompt: '<strong>4. Hallucination.</strong> A student uses a chatbot to find two sources for a history essay. Explain why the sources might be invented, and describe three steps the student should take before citing them.',
        lines: 4,
        answer: 'The model generates plausible text rather than checking a verified database, so it can compose realistic but nonexistent titles, authors and links. Steps: search independently for each source in a library catalogue or search engine; open the actual source and confirm the author, title and claim; cross-check key facts with a second reliable source; ask the chatbot to explain its uncertainty rather than trusting confident phrasing.',
      },
      {
        prompt: '<strong>5. Explainability.</strong> “The model has 95% accuracy, so we do not need to understand how it decides.” Give two reasons why this statement is problematic in a high-stakes decision such as a medical diagnosis or a loan refusal.',
        lines: 4,
        answer: 'Accuracy on a benchmark does not guarantee reliability for every patient or applicant; errors may be concentrated in specific groups, and the data may differ from deployment conditions. Without understanding the model, people cannot check whether it relies on spurious shortcuts, cannot explain or appeal decisions, and cannot identify bias or unexpected failure modes.',
      },
      {
        prompt: '<strong>6. Discussion.</strong> Choose one AI application you use or have heard about. Identify one benefit and one ethical or reliability risk. Describe one action a user, school or government could take to reduce that risk.',
        lines: 5,
        answer: 'Answers will vary. A strong answer names a specific application, describes a concrete benefit and risk, and proposes a proportionate action with a clear responsible actor. Example: AI study assistant — benefit: instant feedback; risk: confident false explanations lead to wrong learning; action: the school teaches verification and requires students to acknowledge and check AI-generated material.',
      },
    ],
  },
};
