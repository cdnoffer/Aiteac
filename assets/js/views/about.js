import { icon } from '../icons.js';
import { updateChrome } from '../chrome.js';
import { resetProgress, getCompletionCount } from '../progress.js';
import { LESSONS, COURSE_STATS } from '../data/lessons/index.js';
import { $, escapeHTML } from '../utils.js';

const SESSION_PLAN = [
  { session: '1', lesson: 'Lesson 01 · The History of Artificial Intelligence', extra: 'Full timeline exploration; discussion and exit ticket' },
  { session: '2', lesson: 'Lesson 02 · Mathematical Foundations of AI', extra: 'Coordinate plane demonstration' },
  { session: '3', lesson: 'Lesson 03 · Linear Regression', extra: 'Lab 01: Linear Regression (Lab 05: KNN as extension)' },
  { session: '4', lesson: 'Lesson 04 · How Machines Learn: Optimisation', extra: 'Lab 02: Gradient Descent' },
  { session: '5', lesson: 'Lesson 05 · Artificial Neurons and the Perceptron', extra: 'Lab 03: Artificial Neuron' },
  { session: '6', lesson: 'Lesson 06 · Deep Learning and Neural Networks', extra: 'Lab 04: Neural Network' },
  { session: '7', lesson: 'Lesson 07 · Reinforcement Learning', extra: 'The Learning Agent: train a Q-learning grid-world agent' },
  { session: '8', lesson: 'Lesson 08 · Transformers and Large Language Models', extra: 'Lab 06: Self-Attention' },
  { session: '9', lesson: 'Lesson 09 · Limitations and Problems in AI', extra: 'Overfitting demonstration; structured discussion' },
  { session: '10', lesson: 'Lesson 10 · The Future of Artificial Intelligence', extra: 'Final activity planning and presentations' },
];

export function renderAbout(app) {
  updateChrome({ active: 'about', title: 'About' });

  app.innerHTML = `
    <div class="about-page">
      <header class="page-head">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><span>About</span></nav>
          <div class="page-head__grid">
            <div>
              <div class="eyebrow">About the course</div>
              <h1>About AI Foundations</h1>
              <p class="page-head__lead">An interactive academic course that teaches students in Grades 7–9 how artificial intelligence works — not how to use it.</p>
            </div>
            <div class="page-head__aside">
              <div class="info-tile"><strong>${COURSE_STATS.lessons}</strong><span>lessons · ${COURSE_STATS.minutes} minutes</span></div>
              <div class="info-tile"><strong>6</strong><span>interactive laboratories</span></div>
              <div class="info-tile"><strong>Grades 7–9</strong><span>after-school CCA</span></div>
            </div>
          </div>
        </div>
      </header>

      <div class="container about-container">
        <section class="about-section about-section--intro">
          <div class="about-prose">
            <div class="eyebrow">Why this course exists</div>
            <h2>Understanding AI is not the same as using AI.</h2>
            <p>Most introductions to artificial intelligence teach students how to prompt a chatbot or ask a coding assistant to build an app. Those are useful skills, but they leave the deeper questions untouched: <em>What is a model? How does it learn? Why does a Transformer attend to one word rather than another? Why can a confident system be wrong?</em></p>
            <p>AI Foundations was written to answer those questions for students in Grades 7–9. It treats AI as a scientific field built from mathematics, algorithms, data and decades of research. Every formula is introduced symbol by symbol. Every algorithm is demonstrated live. Every historical claim is separated from simplified storytelling.</p>
            <p>The course assumes no programming experience and no advanced mathematics beyond basic arithmetic and an open mind. It is designed for an after-school Co-Curricular Activity (CCA), where a teacher can project one computer to the whole class, but every lesson also works for independent reading on a laptop, tablet or phone.</p>
          </div>
          <aside class="about-principles">
            <h3>Design principles</h3>
            <ul class="tick-list">
              <li>${icon('check', 15)} <span><strong>Real mathematics, explained simply.</strong> Formulas are derived, applied to numbers and connected to AI.</span></li>
              <li>${icon('check', 15)} <span><strong>Live experiments, not animations.</strong> Every demonstration computes its outputs with JavaScript.</span></li>
              <li>${icon('check', 15)} <span><strong>Honest history.</strong> Facts, interpretations and common myths are clearly distinguished.</span></li>
              <li>${icon('check', 15)} <span><strong>Critical thinking.</strong> Limitations, bias, reliability and ethics are part of the core course, not an afterthought.</span></li>
              <li>${icon('check', 15)} <span><strong>One computer is enough.</strong> No student accounts, no devices required, printable alternatives included.</span></li>
            </ul>
          </aside>
        </section>

        <section class="about-section">
          <div class="eyebrow">How to use the site</div>
          <h2>Three ways to work with the course</h2>
          <div class="about-use-grid">
            <article class="about-use-card">
              <div class="about-use-card__icon">${icon('bookOpen', 22)}</div>
              <h3>Read independently</h3>
              <p>Open any lesson in Reading Mode. Work through the explanations, try each demonstration, answer the knowledge-check questions and use the further-reading list to go deeper. Mark lessons complete to track your progress in this browser.</p>
              <a class="text-link" href="#/course">Browse the course ${icon('arrowRight', 15)}</a>
            </article>
            <article class="about-use-card about-use-card--teal">
              <div class="about-use-card__icon">${icon('projector', 22)}</div>
              <h3>Teach with a projector</h3>
              <p>Open any lesson in Teaching Mode. Each section becomes a focused slide with large text, formulas and its demonstration embedded. Use the arrow keys to move through the lesson, <kbd>F</kbd> for full-screen and the Teacher panel to jump to any slide, open a laboratory or reveal quiz answers.</p>
              <a class="text-link" href="#/teach/1">Open Lesson 01 in Teaching Mode ${icon('arrowRight', 15)}</a>
            </article>
            <article class="about-use-card about-use-card--purple">
              <div class="about-use-card__icon">${icon('flask', 22)}</div>
              <h3>Experiment and look things up</h3>
              <p>The Interactive Laboratory contains six standalone demonstrations with investigation prompts. The Mathematics library holds definitions, notation, worked examples and common mistakes. The Glossary and AI Timeline are quick references for any lesson.</p>
              <div class="about-use-card__links">
                <a class="text-link" href="#/lab">Interactive Laboratory</a>
                <a class="text-link" href="#/mathematics">Mathematics reference</a>
                <a class="text-link" href="#/glossary">Glossary</a>
              </div>
            </article>
          </div>
        </section>

        <section class="about-section">
          <div class="eyebrow">Teacher guide</div>
          <h2>A suggested ten-session plan</h2>
          <p class="about-section__lead">Each lesson is designed to support roughly 40 minutes of classroom teaching. Demonstrations, discussion and the final activity can fill a longer CCA session, or be assigned as extension work. The plan below is a suggestion, not a requirement.</p>
          <div class="table-wrap">
            <table class="data-table session-table">
              <thead><tr><th>Session</th><th>Core lesson</th><th>Classroom demonstration / activity</th></tr></thead>
              <tbody>
                ${SESSION_PLAN.map((row) => `<tr><td><strong>${row.session}</strong></td><td>${escapeHTML(row.lesson)}</td><td>${escapeHTML(row.extra)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="teacher-tips">
            <div class="teacher-tip"><strong>Before the lesson</strong><p>Open the lesson in Teaching Mode and step through the slides once. Every demo runs locally; check that the projector shows the light presentation layout clearly.</p></div>
            <div class="teacher-tip"><strong>During the lesson</strong><p>Ask students to predict what a slider will do before moving it. Pause on quiz slides and ask for a vote before pressing <kbd>R</kbd> to reveal the answer.</p></div>
            <div class="teacher-tip"><strong>Without student devices</strong><p>Use a single projector for demonstrations and discussions. Print the lesson worksheet for individual written practice. Each lesson includes classroom-based alternatives and discussion prompts.</p></div>
          </div>
        </section>

        <section class="about-section">
          <div class="eyebrow">Modes and controls</div>
          <h2>Reading Mode and Teaching Mode</h2>
          <div class="about-modes-grid">
            <div class="about-mode">
              <h3>${icon('bookOpen', 18)} Reading Mode</h3>
              <p>Reading Mode contains the complete lesson: detailed explanations, worked examples, derivations, interactive demonstrations, knowledge checks with explanations, summaries, references and printable exercises. It is designed for independent study and revision.</p>
            </div>
            <div class="about-mode about-mode--dark">
              <h3>${icon('projector', 18)} Teaching Mode</h3>
              <p>Teaching Mode is a full-screen presentation generated from the same lesson content. It is not a separate slide deck to maintain: every section, demonstration and quiz question comes from the lesson itself. Use the persistent <strong>Reading Mode</strong> and <strong>Teaching Mode</strong> buttons to switch at any time.</p>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table shortcut-table">
              <thead><tr><th>Key</th><th>Action in Teaching Mode</th></tr></thead>
              <tbody>
                <tr><td><kbd>←</kbd></td><td>Previous slide</td></tr>
                <tr><td><kbd>→</kbd></td><td>Next slide</td></tr>
                <tr><td><kbd>F</kbd></td><td>Enter or exit full-screen mode</td></tr>
                <tr><td><kbd>Esc</kbd></td><td>Exit full-screen mode; if full-screen is not active, close the Teacher panel</td></tr>
                <tr><td><kbd>R</kbd></td><td>Reveal the answer on a quiz slide</td></tr>
                <tr><td><kbd>T</kbd></td><td>Open or close the Teacher panel</td></tr>
              </tbody>
            </table>
          </div>
          <p class="about-footnote">When a slider or input inside a demonstration has focus, the left and right arrow keys adjust that control instead of changing slides. Click a heading or the slide background to return to slide navigation.</p>
        </section>

        <section class="about-section">
          <div class="eyebrow">Privacy and progress</div>
          <h2>No accounts. No tracking. No backend.</h2>
          <div class="about-privacy-grid">
            <div class="about-prose">
              <p>AI Foundations is a static website. It has no server, no login, no analytics and no advertising. It does not send your progress or answers anywhere.</p>
              <p>Lesson completion is stored only in your browser using <strong>localStorage</strong>. If you use a different browser or clear your site data, the checkmarks disappear. Knowledge-check answers and laboratory settings are not saved at all.</p>
              <p>All fonts, the KaTeX mathematical typesetting library and all code are bundled with the site, so the page makes no third-party requests at runtime. External links appear only in the “Further reading” lists and open in a new tab.</p>
            </div>
            <div class="about-progress-card">
              <h3>Your saved progress</h3>
              <p><strong data-role="about-progress-count">${getCompletionCount()} of ${LESSONS.length}</strong> lessons are marked complete in this browser.</p>
              <button type="button" class="btn btn--outline btn--sm" data-action="reset-progress">${icon('reset', 15)} Reset progress</button>
              <p class="about-progress-card__status" data-role="about-progress-status" aria-live="polite"></p>
            </div>
          </div>
        </section>

        <section class="about-section">
          <div class="eyebrow">Accuracy, sources and credits</div>
          <h2>How this site was built</h2>
          <div class="about-credits-grid">
            <div>
              <h3>Historical and scientific accuracy</h3>
              <p>Historical dates and descriptions were checked against primary papers, publisher records and reputable reference works; each timeline entry cites a source and includes a “Fact vs interpretation” note. Mathematical explanations were checked for correctness, and every interactive demonstration performs live calculations from the formulas shown.</p>
              <p>Where the course uses a simplified model — for example, the four-dimensional self-attention explorer, the single-head attention model or the fixed-weight neural network — the interface says so explicitly and explains how it differs from production systems.</p>
            </div>
            <div>
              <h3>Technology and licences</h3>
              <p>The site is built with standard HTML, CSS and JavaScript modules, with no build step. Mathematical notation is typeset with <strong>KaTeX</strong> (MIT licence), bundled locally. Typography uses <strong>Inter</strong> and <strong>JetBrains Mono</strong> (SIL Open Font License), also bundled locally.</p>
              <p>All lesson text, diagrams and interactive demonstrations were created for this course. The site is deployable as a static website on GitHub Pages. See the <code>README.md</code> in the project folder for local preview and deployment steps.</p>
            </div>
          </div>
        </section>

        <div class="about-cta">
          <div>
            <h2>Ready to begin?</h2>
            <p>Start with the question Alan Turing asked in 1950, or explore the full course overview.</p>
          </div>
          <div class="about-cta__actions">
            <a class="btn btn--primary" href="#/lesson/1">Open Lesson 01 ${icon('arrowRight', 16)}</a>
            <a class="btn btn--outline" href="#/course">View the course</a>
          </div>
        </div>
      </div>
    </div>
  `;

  const page = app.firstElementChild;
  const handleClick = (event) => {
    if (!event.target.closest('[data-action="reset-progress"]')) return;
    const confirmed = window.confirm('Reset your lesson progress? This only clears the completion checkmarks saved in this browser.');
    if (!confirmed) return;
    resetProgress();
    const countEl = $('[data-role="about-progress-count"]', page);
    const statusEl = $('[data-role="about-progress-status"]', page);
    if (countEl) countEl.textContent = `0 of ${LESSONS.length}`;
    if (statusEl) statusEl.textContent = 'Progress reset. The completion checkmarks on the Home and Course pages will update when you open them.';
  };
  page.addEventListener('click', handleClick);

  return () => {
    page.removeEventListener('click', handleClick);
  };
}
