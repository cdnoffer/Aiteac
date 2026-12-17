import { icon } from '../icons.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function knowledgeCheckHTML(lesson) {
  const total = lesson.knowledgeCheck.length;
  return `
    <section class="knowledge-check" id="knowledge-check" aria-labelledby="kc-title">
      <div class="knowledge-check__head">
        <div>
          <div class="eyebrow">Knowledge check</div>
          <h2 id="kc-title">Check your understanding</h2>
          <p class="knowledge-check__intro">Choose one answer for each question. You will see an explanation straight away. Your answers are not graded or stored.</p>
        </div>
        <div class="knowledge-check__score" data-kc-score aria-live="polite">0 of ${total} answered</div>
      </div>
      <div class="quiz-list">
        ${lesson.knowledgeCheck.map((item, qIndex) => `
          <article class="quiz-question" data-question="${item.id}">
            <div class="quiz-question__number">Question ${qIndex + 1}</div>
            <p class="quiz-question__prompt">${item.question}</p>
            <div class="quiz-options" role="group" aria-label="Answer choices for question ${qIndex + 1}">
              ${item.options.map((option, oIndex) => `
                <button type="button" class="quiz-option" data-option="${oIndex}" aria-pressed="false">
                  <span class="quiz-option__letter">${LETTERS[oIndex]}</span>
                  <span class="quiz-option__text">${option}</span>
                  <span class="quiz-option__icon" aria-hidden="true"></span>
                </button>`).join('')}
            </div>
            <div class="quiz-feedback" data-feedback hidden></div>
          </article>`).join('')}
      </div>
    </section>
  `;
}

export function mountKnowledgeCheck(container, lesson) {
  const root = container.querySelector('.knowledge-check');
  if (!root) return;
  const total = lesson.knowledgeCheck.length;
  const scoreEl = root.querySelector('[data-kc-score]');
  const state = new Map();

  function updateScore() {
    let answered = 0;
    let correct = 0;
    lesson.knowledgeCheck.forEach((item) => {
      if (state.has(item.id)) {
        answered += 1;
        if (state.get(item.id) === item.answer) correct += 1;
      }
    });
    scoreEl.textContent = answered
      ? `${answered} of ${total} answered · ${correct} correct`
      : `0 of ${total} answered`;
  }

  function renderQuestion(item) {
    const article = root.querySelector(`[data-question="${item.id}"]`);
    if (!article) return;
    const selected = state.get(item.id);
    const answered = selected !== undefined;
    const options = Array.from(article.querySelectorAll('.quiz-option'));
    options.forEach((button) => {
      const index = Number(button.dataset.option);
      button.classList.remove('is-selected', 'is-correct', 'is-incorrect', 'is-correct-answer', 'is-muted');
      button.setAttribute('aria-pressed', String(answered && index === selected));
      button.disabled = answered;
      if (!answered) {
        button.querySelector('.quiz-option__icon').innerHTML = '';
        return;
      }
      const isSelected = index === selected;
      const isCorrect = index === item.answer;
      if (isCorrect) {
        button.classList.add('is-correct-answer');
        if (isSelected) button.classList.add('is-correct');
        button.querySelector('.quiz-option__icon').innerHTML = icon('check', 18);
      } else if (isSelected) {
        button.classList.add('is-incorrect', 'is-selected');
        button.querySelector('.quiz-option__icon').innerHTML = icon('x', 18);
      } else {
        button.classList.add('is-muted');
      }
    });
    const feedback = article.querySelector('[data-feedback]');
    feedback.hidden = false;
    const wasCorrect = selected === item.answer;
    feedback.className = `quiz-feedback ${wasCorrect ? 'is-correct' : 'is-incorrect'}`;
    feedback.innerHTML = `
      <div class="quiz-feedback__title">${wasCorrect ? icon('check', 17) + ' Correct' : icon('info', 17) + ` Not quite — the correct answer is ${LETTERS[item.answer]}`}</div>
      <p>${item.explanation}</p>
    `;
  }

  root.addEventListener('click', (event) => {
    const button = event.target.closest('.quiz-option');
    if (!button) return;
    const article = button.closest('[data-question]');
    if (!article) return;
    const item = lesson.knowledgeCheck.find((entry) => entry.id === article.dataset.question);
    if (!item || state.has(item.id)) return;
    state.set(item.id, Number(button.dataset.option));
    renderQuestion(item);
    updateScore();
  });

  updateScore();
}
