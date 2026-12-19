import { icon } from '../icons.js';
import { updateChrome } from '../chrome.js';
import { DEMO_META, LABS, LAB_BY_ID } from '../demos/meta.js';
import { mountDemo } from '../demos/index.js';
import { getLesson } from '../data/lessons/index.js';
import { $, pad2, renderMath, escapeHTML } from '../utils.js';

const raw = String.raw;

const LAB_EXPLANATIONS = {
  regression: {
    body: raw`
      <p>Linear regression looks for the straight line \(\hat{y} = wx + b\) that best predicts an output \(y\) from an input \(x\). For each data point, the <strong>residual</strong> is the vertical distance between the actual value and the line: \(e_i = y_i - \hat{y}_i\). The demonstration squares each residual, adds them up and divides by the number of points.</p>
      <div class="formula-box">
        <div class="formula-box__label">What the demonstration minimises</div>
        \[ \mathrm{MSE} = \frac{1}{n}\sum_{i=1}^{n}\bigl(y_i - (wx_i+b)\bigr)^2 \]
        <p class="formula-box__caption">\(n\) is the number of points; \(w\) is the gradient; \(b\) is the intercept.</p>
      </div>
      <p>The teal dashed line is the exact <strong>least-squares</strong> solution, computed from \(w = \frac{\sum (x_i-\bar{x})(y_i-\bar{y})}{\sum (x_i-\bar{x})^2}\) and \(b = \bar{y} - w\bar{x}\). Because errors are squared, a single distant point can pull the line strongly toward it — try adding an outlier.</p>
    `,
  },
  'gradient-descent': {
    body: raw`
      <p>The demonstration minimises the mean squared error for the model \(\hat{y}=wx\) on four examples. Expanding the loss gives a quadratic function of the single weight:</p>
      <div class="formula-box">
        <div class="formula-box__label">Loss and its derivative</div>
        \[ J(w) = 7.5w^2 - 30.45w + 30.9175, \qquad J'(w) = 15w - 30.45 \]
        <p class="formula-box__caption">The minimum is at \(w = 2.03\), where \(J(w) = 0.01075\).</p>
      </div>
      <p>Each iteration applies \(w_{\text{new}} = w - \alpha J'(w)\). The gradient tells us the uphill direction; the minus sign sends us downhill. The learning rate \(\alpha\) scales the step. For this particular bowl the distance from the minimum is multiplied by \((1 - 15\alpha)\) each step, so \(\alpha = 0.06\) converges very quickly, \(\alpha = 0.005\) crawls, and \(\alpha = 0.14\) makes the error grow by 10% each step.</p>
      <p>Real neural networks have many parameters and non-convex losses, so the exact convergence condition does not apply — but the same intuition explains why learning rate is such an important hyperparameter.</p>
    `,
  },
  neuron: {
    body: raw`
      <p>A single artificial neuron first computes a weighted sum of its inputs, adds a bias and then applies an activation function:</p>
      <div class="formula-box">
        <div class="formula-box__label">Artificial neuron</div>
        \[ z = w_1x_1 + w_2x_2 + w_3x_3 + b, \qquad y = f(z) \]
        <p class="formula-box__caption">Positive weights push \(z\) up; negative weights push it down; the bias shifts the threshold.</p>
      </div>
      <p>The activation function determines the output. The <strong>step</strong> function outputs 1 if \(z \ge 0\) and 0 otherwise. The <strong>sigmoid</strong> \(\sigma(z) = 1/(1+e^{-z})\) gives a smooth output strictly between 0 and 1. <strong>ReLU</strong>, \(\max(0,z)\), blocks negative values and passes positive ones through. In the diagram, edge thickness shows the weight magnitude and colour shows its sign; edge labels show each contribution \(w_ix_i\).</p>
    `,
  },
  network: {
    body: raw`
      <p>This network is fully connected: every neuron in one layer feeds every neuron in the next. For a layer with weight matrix \(W\), bias vector \(b\) and input vector \(x\), the forward pass is:</p>
      <div class="formula-box">
        <div class="formula-box__label">Forward propagation through one layer</div>
        \[ \mathbf{a} = \sigma(W\mathbf{x} + \mathbf{b}) \]
        <p class="formula-box__caption">All activations in this demonstration use the sigmoid function \(\sigma\).</p>
      </div>
      <p>In the diagram, each edge is one weight. Blue edges are positive, orange edges are negative, and thicker edges carry larger weights. The shading of each node reflects its activation value. Click any layer card to inspect its actual \(W\), \(b\), pre-activation \(z\) and output \(a\).</p>
      <p>The <strong>XOR preset</strong> uses two hidden neurons with large weights to approximate an AND gate and an OR gate, which the output neuron combines into XOR. It is a hand-built example, not a trained one. Random weights are fixed for each sample: this laboratory illustrates forward propagation, not learning.</p>
    `,
  },
  knn: {
    body: raw`
      <p>K-nearest neighbours stores the training points and waits until a prediction is needed. To classify a query point, it computes the distance to every training point, selects the \(K\) closest and takes a majority vote among their labels.</p>
      <div class="formula-box">
        <div class="formula-box__label">Euclidean distance</div>
        \[ d(p,q) = \sqrt{(p_1-q_1)^2 + (p_2-q_2)^2} \]
        <p class="formula-box__caption">Here \(p\) and \(q\) are points in the two-feature plane: (feature \(x_1\), feature \(x_2\)).</p>
      </div>
      <p>Small \(K\) makes the boundary jagged and sensitive to individual points: with \(K=1\), every training point is its own island. Large \(K\) smooths the boundary and ignores local detail. The shaded regions are computed by applying the same KNN vote at the centre of each small grid cell, so they are a live picture of the model’s decisions — not a stored image. Ties are shown explicitly as a third colour.</p>
    `,
  },
  attention: {
    body: raw`
      <p>Each token is represented by a four-dimensional hand-designed embedding. Fixed matrices turn embeddings into queries \(Q\) and keys \(K\); the values are the embeddings themselves. Every token’s query is compared with every token’s key:</p>
      <div class="formula-box">
        <div class="formula-box__label">Scaled dot-product attention</div>
        \[ \operatorname{Attention}(Q,K,V) = \operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V \]
        <p class="formula-box__caption">\(d_k = 4\) in this model, so every raw dot product is divided by \(\sqrt{4}=2\).</p>
      </div>
      <p>For each row, the scaled scores are converted into weights by softmax, so the weights are positive and sum to 1. The output for a token is then the weight-averaged sum of all value vectors. Selecting a different token changes the query and therefore the entire weight distribution, which you can see in the chips, the matrix and the calculation panel.</p>
      <p><strong>Not a production LLM.</strong> This model has one attention head, four hand-designed features, fixed projection matrices and no training. A real Transformer learns its projections from data, adds positional information, uses many heads and stacks dozens of blocks.</p>
    `,
  },
};

function sectionLink(lab) {
  const lesson = getLesson(lab.lessonId);
  if (!lesson) return '';
  return `<a class="text-link" href="#/lesson/${lesson.id}">Lesson ${pad2(lesson.id)} · ${escapeHTML(lesson.title)} ${icon('arrowRight', 15)}</a>`;
}

export function renderLabs(app) {
  updateChrome({ active: 'laboratory', title: 'Interactive Laboratory' });

  app.innerHTML = `
    <header class="page-head page-head--lab">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><span>Interactive Laboratory</span></nav>
        <div class="page-head__grid">
          <div>
            <div class="eyebrow">Interactive Laboratory</div>
            <h1>Experiment with how AI works.</h1>
            <p class="page-head__lead">Six live demonstrations where you change the numbers and watch the mathematics respond. Every calculation runs in your browser using JavaScript — no accounts, no API keys, no external services.</p>
          </div>
          <div class="page-head__aside">
            <div class="info-tile"><strong>${LABS.length}</strong><span>interactive laboratories</span></div>
            <div class="info-tile"><strong>100%</strong><span>live calculations in your browser</span></div>
            <div class="info-tile"><strong>0</strong><span>logins or downloads required</span></div>
          </div>
        </div>
      </div>
    </header>

    <div class="container lab-overview">
      <div class="lab-principles">
        <div class="lab-principle"><span>${icon('sliders', 18)}</span><div><strong>Change the inputs</strong><p>Sliders, clicks and drags update the model immediately.</p></div></div>
        <div class="lab-principle"><span>${icon('zap', 18)}</span><div><strong>See the real calculation</strong><p>Each display is computed from the formula — nothing is pre-recorded.</p></div></div>
        <div class="lab-principle"><span>${icon('users', 18)}</span><div><strong>Built for a projector or a laptop</strong><p>Use a lab live in class, or let students explore in pairs on one screen.</p></div></div>
      </div>

      <div class="lab-grid">
        ${LABS.map((lab) => `
          <article class="lab-card">
            <div class="lab-card__top">
              <span class="lab-card__number">Lab ${pad2(lab.number)}</span>
              <span class="badge badge--muted">${escapeHTML(lab.tag)}</span>
            </div>
            <h2><a class="lab-card__title-link" href="#/lab/${lab.id}">${escapeHTML(lab.title)}</a></h2>
            <p class="lab-card__summary">${escapeHTML(lab.summary)}</p>
            <div class="lab-card__controls">
              <div class="lab-card__controls-label">What you can change</div>
              <ul>
                ${lab.controls.slice(0, 2).map((control) => `<li>${icon('check', 14)}<span>${escapeHTML(control)}</span></li>`).join('')}
                ${lab.controls.length > 2 ? `<li class="lab-card__more">+ ${lab.controls.length - 2} more inside the lab</li>` : ''}
              </ul>
            </div>
            <div class="lab-card__foot">
              <a class="btn btn--primary btn--sm" href="#/lab/${lab.id}">Open Lab ${pad2(lab.number)} ${icon('arrowRight', 15)}</a>
              ${sectionLink(lab)}
            </div>
          </article>`).join('')}
      </div>

      <div class="lab-more">
        <div>
          <div class="eyebrow">More interactive demonstrations</div>
          <h2>Embedded throughout the lessons</h2>
        </div>
        <div class="lab-more__links">
          <a href="#/lesson/2?section=interactive-coordinate"><span>${icon('sliders', 16)} The Coordinate Plane</span><small>Change gradient and intercept in Lesson 02</small></a>
          <a href="#/lesson/7?section=interactive-gridworld"><span>${icon('layers', 16)} The Learning Agent</span><small>Train a Q-learning agent in Lesson 07</small></a>
          <a href="#/lesson/9?section=interactive-overfitting"><span>${icon('layers', 16)} Overfitting and Underfitting</span><small>Change polynomial degree in Lesson 09</small></a>
          <a href="#/timeline"><span>${icon('clock', 16)} The Full AI Timeline</span><small>Explore every milestone and era</small></a>
        </div>
      </div>
    </div>
  `;

  return () => {};
}

export function renderLab(app, params) {
  const lab = LAB_BY_ID[params.labId];
  if (!lab) {
    updateChrome({ active: 'laboratory', title: 'Laboratory not found' });
    app.innerHTML = `
      <section class="section">
        <div class="container narrow">
          <div class="eyebrow">Not found</div>
          <h1>That laboratory does not exist.</h1>
          <p class="page-head__lead">Choose one of the six laboratories in the Interactive Laboratory.</p>
          <a class="btn btn--primary" href="#/lab">Back to the laboratory ${icon('arrowRight', 16)}</a>
        </div>
      </section>`;
    return () => {};
  }

  updateChrome({ active: 'laboratory', title: `Lab ${pad2(lab.number)} · ${lab.title}` });
  const explanation = LAB_EXPLANATIONS[lab.id];
  const lesson = getLesson(lab.lessonId);

  app.innerHTML = `
    <div class="lab-page">
      <header class="lab-head">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/lab">Interactive Laboratory</a><span>/</span><span>Lab ${pad2(lab.number)}</span></nav>
          <div class="lab-head__labels">
            <span class="lesson-num">Laboratory ${pad2(lab.number)}</span>
            <span class="badge badge--teal">${escapeHTML(lab.tag)}</span>
            <span class="badge badge--muted">Live calculation</span>
          </div>
          <h1>${escapeHTML(lab.title)}</h1>
          <p class="lab-head__lead">${escapeHTML(lab.description)}</p>
          <div class="lab-head__actions">
            ${lesson ? `<a class="btn btn--outline btn--sm" href="#/lesson/${lesson.id}">${icon('bookOpen', 15)} Related lesson: ${pad2(lesson.id)} · ${escapeHTML(lesson.title)}</a>` : ''}
            <a class="btn btn--ghost btn--sm" href="#/lab">${icon('arrowLeft', 15)} All laboratories</a>
          </div>
        </div>
      </header>

      <div class="container lab-detail">
        <section class="lab-demo-card" aria-label="Live demonstration">
          <div class="lab-demo-card__bar">
            <div class="lab-demo-card__status"><span class="live-dot" aria-hidden="true"></span> Live demonstration</div>
            <div class="lab-demo-card__meta">${escapeHTML(lab.note)}</div>
          </div>
          <div class="lab-demo-card__mount" data-lab-mount="${lab.id}"></div>
        </section>

        <div class="lab-info-grid">
          <div class="lab-info-main">
            <section class="lab-info-section">
              <div class="eyebrow">What is happening?</div>
              ${DEMO_META[lab.id] && DEMO_META[lab.id].plain ? `<p class="lab-plain"><strong>In plain words:</strong> ${escapeHTML(DEMO_META[lab.id].plain)}</p>` : ''}
              <h2>The mathematics behind the demonstration</h2>
              <div class="rich-text">${explanation.body}</div>
              ${DEMO_META[lab.id] && DEMO_META[lab.id].formulaInfo ? `
              <h3 class="lab-symbols__title">What each formula does</h3>
              <div class="formula-info-grid">
                ${DEMO_META[lab.id].formulaInfo.map((f) => `
                  <article class="formula-info">
                    <h4>${escapeHTML(f.title)}</h4>
                    <p><strong>What it does:</strong> ${escapeHTML(f.does)}</p>
                    <p><strong>Where it is used:</strong> ${escapeHTML(f.where)}</p>
                    <p><strong>What it helps with:</strong> ${escapeHTML(f.helps)}</p>
                  </article>`).join('')}
              </div>` : ''}
              ${DEMO_META[lab.id] && DEMO_META[lab.id].symbols ? `
              <h3 class="lab-symbols__title">What the symbols mean</h3>
              <dl class="lab-symbols">
                ${DEMO_META[lab.id].symbols.map(([sym, meaning]) => `<div><dt>${escapeHTML(sym)}</dt><dd>${escapeHTML(meaning)}</dd></div>`).join('')}
              </dl>` : ''}
            </section>
            <section class="lab-info-section">
              <div class="eyebrow">Investigate</div>
              <h2>Things to try</h2>
              <ol class="investigate-list">
                ${lab.investigate.map((prompt) => `<li>${escapeHTML(prompt)}</li>`).join('')}
              </ol>
            </section>
          </div>
          <aside class="lab-info-side">
            <section class="lab-side-card">
              <h3>${icon('sliders', 17)} Controls</h3>
              <ul class="lab-side-list">
                ${lab.controls.map((control) => `<li>${escapeHTML(control)}</li>`).join('')}
              </ul>
            </section>
            <section class="lab-side-card lab-side-card--note">
              <h3>${icon('info', 17)} Model note</h3>
              <p>${escapeHTML(lab.note)}</p>
            </section>
            ${lesson ? `
              <section class="lab-side-card lab-side-card--lesson">
                <div class="eyebrow">Related lesson</div>
                <h3>${pad2(lesson.id)} · ${escapeHTML(lesson.title)}</h3>
                <p>${escapeHTML(lesson.description)}</p>
                <a class="btn btn--primary btn--sm btn--block" href="#/lesson/${lesson.id}">Open lesson ${icon('arrowRight', 15)}</a>
              </section>` : ''}
          </aside>
        </div>
      </div>
    </div>
  `;

  const page = app.firstElementChild;
  renderMath(page);
  const mount = $('[data-lab-mount]', page);
  const cleanup = mountDemo(lab.id, mount);
  return () => {
    cleanup();
  };
}
