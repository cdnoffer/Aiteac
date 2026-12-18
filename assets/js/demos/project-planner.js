import { $, $$ } from '../utils.js';

const CONCEPTS = [
  {
    id: 'linear-regression',
    label: 'Linear Regression',
    lesson: 3,
    equation: 'ŷ = wx + b',
    what: 'A model that predicts a continuous number by fitting a straight line to data.',
    maths: 'Write ŷ = wx + b and MSE = (1/n) Σ (yᵢ − ŷᵢ)². Define every symbol and work through one table of predictions, residuals and MSE.',
    history: 'Connect least squares to 19th-century statistics and to Lesson 03. Explain how it became a baseline for modern machine learning.',
    applications: 'House prices, exam scores, electricity demand, and the final layer of more complex models.',
    limitations: 'Only captures straight-line relationships, is sensitive to outliers, and cannot by itself prove causation.',
  },
  {
    id: 'gradient-descent',
    label: 'Gradient Descent',
    lesson: 4,
    equation: 'θ_new = θ_old − α ∇J(θ)',
    what: 'An iterative algorithm that lowers a loss by stepping in the direction opposite to the gradient.',
    maths: 'Use θ_new = θ_old − α ∇J(θ). Explain θ, α and ∇J, then compute two steps on a simple quadratic such as J(w) = (w − 3)².',
    history: 'Trace optimisation from classical calculus to modern neural-network training; mention stochastic gradient descent and Adam.',
    applications: 'Training linear regression, neural networks and almost all modern deep-learning models.',
    limitations: 'A poor learning rate can diverge, local minima and saddle points complicate non-convex problems, and training uses significant energy.',
  },
  {
    id: 'perceptron',
    label: 'The Perceptron',
    lesson: 5,
    equation: 'y = step(Σ wᵢxᵢ + b)',
    what: 'A single artificial neuron that classifies inputs using a weighted sum, a bias and a threshold.',
    maths: 'Present z = Σ wᵢxᵢ + b and y = f(z), then show the perceptron update wᵢ ← wᵢ + η(t − y)xᵢ with a numerical example.',
    history: 'Rosenblatt (1958), the Mark I Perceptron, and Minsky and Papert’s 1969 analysis of single-layer limits.',
    applications: 'Simple binary classification and the basic building block of multi-layer neural networks.',
    limitations: 'Only one straight decision boundary, so it cannot solve XOR; it also depends on hand-designed input features.',
  },
  {
    id: 'backpropagation',
    label: 'Backpropagation',
    lesson: 6,
    equation: '∂L/∂w = (∂L/∂a)(∂a/∂z)(∂z/∂w)',
    what: 'An algorithm that applies the chain rule backwards through a network to compute every gradient.',
    maths: 'Derive ∂L/∂w for one sigmoid neuron using the chain rule, then show how the same idea reuses error signals across layers.',
    history: 'Earlier work by Linnainmaa and Werbos; the influential 1986 paper by Rumelhart, Hinton and Williams; modern automatic differentiation.',
    applications: 'Training deep neural networks, including vision systems and Transformers.',
    limitations: 'Computationally expensive at scale, can suffer vanishing or exploding gradients, and computes only local sensitivity — not an explanation.',
  },
  {
    id: 'reinforcement-learning',
    label: 'Reinforcement Learning',
    lesson: 7,
    equation: 'Q(s,a) ← Q(s,a) + α[r + γ max Q(s′,a′) − Q(s,a)]',
    what: 'A way of learning decisions by interacting with an environment and improving from rewards and penalties.',
    maths: 'Explain the Q-learning update: define s, a, r, α, γ and the temporal-difference error, then work through one numerical update as in Lesson 07.',
    history: 'From Samuel’s checkers program and TD-Gammon (1992) to DQN playing Atari from pixels (2013–2015), AlphaGo (2016) and RLHF for language models.',
    applications: 'Game playing, robot control, recommendation systems and the human-feedback stage of training language assistants.',
    limitations: 'Sample inefficiency, unstable training, reward hacking and unsafe exploration; a policy trained in simulation may fail in the real world.',
  },
  {
    id: 'self-attention',
    label: 'Self-Attention',
    lesson: 8,
    equation: 'Attention(Q,K,V) = softmax(QKᵀ/√dₖ)V',
    what: 'An operation that lets every token weigh information from every other token in a sequence.',
    maths: 'Explain Q, K, V, dₖ, transpose, scaling and softmax. Work through the two-token example from Lesson 08.',
    history: 'The Transformer paper (Vaswani et al., 2017), followed by BERT and GPT and the modern large language model era.',
    applications: 'Language models, translation, image and audio Transformers, and multimodal systems.',
    limitations: 'Cost grows roughly with the square of sequence length; the model has a finite context window and remains hard to interpret.',
  },
  {
    id: 'overfitting',
    label: 'Overfitting',
    lesson: 9,
    equation: 'J_train ≪ J_test',
    what: 'When a model memorises noise in the training data and performs worse on new examples.',
    maths: 'Define MSE for training and test sets. Compare a degree-1, degree-4 and degree-9 polynomial on the same data from Lesson 09.',
    history: 'Connect to the bias–variance trade-off in statistics and to regularisation methods used in modern deep learning.',
    applications: 'Every predictive model: spotting overfitting is part of validating medical AI, spam filters and language models.',
    limitations: 'A high test score can still hide distribution shift, data leakage or unfair performance on subgroups.',
  },
  {
    id: 'hallucination',
    label: 'Hallucination in Language Models',
    lesson: 9,
    equation: 'P(next token | previous tokens)',
    what: 'Fluent output from a language model that is false or unsupported by evidence.',
    maths: 'Explain next-token prediction and cross-entropy: the model learns plausible text, not a truth check. Use a simple probability example.',
    history: 'The rise of large language models (GPT-3, 2020; ChatGPT, 2022) made the problem visible at scale.',
    applications: 'Chatbots, search assistants, coding tools and any setting where users might trust confident text.',
    limitations: 'Retrieval, tools and human checking reduce risk but do not eliminate it; over-trust is a serious practical danger.',
  },
  {
    id: 'alphafold',
    label: 'AlphaFold and AI in Science',
    lesson: 10,
    equation: 'sequence → 3D protein structure',
    what: 'A deep-learning system that predicts the three-dimensional structure of proteins from their amino-acid sequence.',
    maths: 'You do not need the full architecture: explain inputs, representations and a probability/confidence measure, and note the scale of parameters and data.',
    history: 'CASP14 (2020), the open AlphaFold Protein Structure Database, and the 2024 Nobel Prize in Chemistry.',
    applications: 'Structural biology, drug discovery, enzyme design and understanding disease-related mutations.',
    limitations: 'Predictions can be wrong in some regions and complexes, need experimental validation, and do not by themselves explain biological function.',
  },
];

const CHECKLIST = [
  { id: 'explain', label: 'What it is and how it works', hint: 'what' },
  { id: 'maths', label: 'Mathematics: formula, symbols and a numerical example', hint: 'maths' },
  { id: 'history', label: 'Historical development and two timeline connections', hint: 'history' },
  { id: 'apps', label: 'Two real applications', hint: 'applications' },
  { id: 'limits', label: 'Two limitations or risks', hint: 'limitations' },
  { id: 'sources', label: 'Two credible sources and a rehearsal with a classmate', hint: null },
];

const HINT_LABELS = {
  what: 'What it is',
  maths: 'Mathematics',
  history: 'History',
  applications: 'Applications',
  limitations: 'Limitations',
};

export function mountProjectPlanner(container) {
  const uid = `planner-${Math.random().toString(36).slice(2, 8)}`;
  container.innerHTML = `
    <div class="demo demo--planner">
      <div class="demo__grid demo__grid--planner">
        <div class="demo-panel">
          <div class="demo-panel__eyebrow">Step 1 · Choose a concept</div>
          <div class="control">
            <label for="${uid}-concept">My final-activity concept</label>
            <select id="${uid}-concept" class="select" data-role="concept">
              ${CONCEPTS.map((concept) => `<option value="${concept.id}">${concept.label}</option>`).join('')}
            </select>
          </div>
          <div class="planner-concept" data-role="concept-card"></div>
          <div class="planner-links">
            <a class="text-link" data-role="lesson-link" href="#/lesson/3">Revisit the related lesson</a>
            <a class="text-link" href="#/print/lesson/10">Printable planning sheet</a>
          </div>
        </div>

        <div class="demo-panel">
          <div class="demo-panel__eyebrow">Step 2 · Plan your explanation</div>
          <div class="planner-progress">
            <div class="planner-progress__head"><span data-role="progress-label">0 of 6 planned</span><span data-role="progress-pct">0%</span></div>
            <div class="planner-progress__bar" role="progressbar" aria-valuemin="0" aria-valuemax="6" aria-valuenow="0"><span data-role="progress-fill"></span></div>
          </div>
          <div class="planner-checklist" data-role="checklist" role="group" aria-label="Final activity checklist"></div>
          <p class="planner-message" data-role="message" aria-live="polite"></p>
          <div class="demo-actions">
            <button type="button" class="btn btn--ghost btn--sm" data-action="reset-plan">Reset checklist</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const root = container.firstElementChild;
  const select = $('[data-role="concept"]', root);
  const conceptCard = $('[data-role="concept-card"]', root);
  const lessonLink = $('[data-role="lesson-link"]', root);
  const checklistEl = $('[data-role="checklist"]', root);
  const progressLabel = $('[data-role="progress-label"]', root);
  const progressPct = $('[data-role="progress-pct"]', root);
  const progressFill = $('[data-role="progress-fill"]', root);
  const progressBar = $('.planner-progress__bar', root);
  const messageEl = $('[data-role="message"]', root);

  const state = {
    conceptId: CONCEPTS[0].id,
    checked: new Set(),
  };

  function currentConcept() {
    return CONCEPTS.find((concept) => concept.id === state.conceptId) || CONCEPTS[0];
  }

  function render() {
    const concept = currentConcept();
    conceptCard.innerHTML = `
      <div class="planner-concept__head">
        <h3>${concept.label}</h3>
        <code>${concept.equation}</code>
      </div>
      <p>${concept.what}</p>
      <ul class="planner-hints">
        ${CHECKLIST.filter((item) => item.hint).map((item) => `<li><strong>${HINT_LABELS[item.hint]}:</strong> ${concept[item.hint]}</li>`).join('')}
      </ul>
    `;
    lessonLink.href = `#/lesson/${concept.lesson}`;
    lessonLink.textContent = `Revisit Lesson ${String(concept.lesson).padStart(2, '0')}`;

    checklistEl.innerHTML = CHECKLIST.map((item) => {
      const checked = state.checked.has(item.id);
      return `<label class="planner-check${checked ? ' is-checked' : ''}">
        <input type="checkbox" data-plan-item="${item.id}"${checked ? ' checked' : ''}>
        <span class="planner-check__box" aria-hidden="true"></span>
        <span class="planner-check__text">${item.label}</span>
      </label>`;
    }).join('');

    const done = state.checked.size;
    progressLabel.textContent = `${done} of ${CHECKLIST.length} planned`;
    const pct = Math.round((done / CHECKLIST.length) * 100);
    progressPct.textContent = `${pct}%`;
    progressFill.style.width = `${pct}%`;
    progressBar.setAttribute('aria-valuenow', String(done));
    if (done === CHECKLIST.length) {
      messageEl.textContent = 'Plan complete. Now build your five-minute talk, two-page explainer or annotated poster — and check every formula and source before you present.';
      messageEl.classList.add('is-complete');
    } else {
      messageEl.textContent = 'Tick each item when you have planned it. Use the prompts on the left for concept-specific starting points.';
      messageEl.classList.remove('is-complete');
    }
  }

  select.addEventListener('change', () => {
    state.conceptId = select.value;
    render();
  });

  checklistEl.addEventListener('change', (event) => {
    const checkbox = event.target.closest('[data-plan-item]');
    if (!checkbox) return;
    if (checkbox.checked) state.checked.add(checkbox.dataset.planItem);
    else state.checked.delete(checkbox.dataset.planItem);
    render();
  });

  root.addEventListener('click', (event) => {
    if (!event.target.closest('[data-action="reset-plan"]')) return;
    state.checked.clear();
    render();
  });

  render();
  return () => {};
}
