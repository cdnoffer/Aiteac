import { icon } from '../icons.js';
import { updateChrome } from '../chrome.js';
import { getLesson } from '../data/lessons/index.js';
import { FORMULA_CARDS } from '../data/mathematics.js';
import { $, pad2, renderMath, escapeHTML } from '../utils.js';

export function renderWorksheet(app, params, query) {
  const lesson = getLesson(params.id);
  if (!lesson) {
    updateChrome({ active: 'course', title: 'Worksheet not found' });
    app.innerHTML = `<section class="section"><div class="container narrow"><h1>Worksheet not found</h1><p class="page-head__lead">Choose a lesson to print its worksheet.</p><a class="btn btn--primary" href="#/course">Back to the course</a></div></section>`;
    return () => {};
  }

  const includeKeyInitially = query.get('answers') === '1';
  updateChrome({ active: null, title: `Worksheet ${pad2(lesson.id)} · ${lesson.title}`, chrome: 'print' });

  app.innerHTML = `
    <div class="print-page">
      <div class="print-toolbar no-print">
        <a class="btn btn--ghost btn--sm" href="#/lesson/${lesson.id}">${icon('arrowLeft', 16)} Back to lesson</a>
        <div class="print-toolbar__title">Printable worksheet · Lesson ${pad2(lesson.id)}</div>
        <div class="print-toolbar__actions">
          <label class="check-control"><input type="checkbox" data-role="include-key"${includeKeyInitially ? ' checked' : ''}><span>Include answer key</span></label>
          <button type="button" class="btn btn--primary btn--sm" data-action="print">${icon('printer', 16)} Print worksheet</button>
        </div>
      </div>

      <article class="worksheet" id="worksheet">
        <header class="worksheet__head">
          <div class="worksheet__brand"><span>AI Foundations</span><span>Printable worksheet · Lesson ${pad2(lesson.id)}</span></div>
          <h1>${escapeHTML(lesson.worksheet.title)}</h1>
          <p class="worksheet__subtitle">${escapeHTML(lesson.title)} · ${escapeHTML(lesson.level)} · ${lesson.duration} minutes</p>
          <div class="worksheet__fields">
            <span>Name: <i></i></span>
            <span>Class: <i></i></span>
            <span>Date: <i></i></span>
          </div>
          <p class="worksheet__instructions"><strong>Instructions.</strong> ${escapeHTML(lesson.worksheet.instructions)}</p>
        </header>

        <div class="worksheet__tasks">
          ${lesson.worksheet.tasks.map((task, index) => `
            <section class="worksheet-task">
              <div class="worksheet-task__prompt">${task.prompt}</div>
              <div class="worksheet-task__lines" aria-hidden="true">
                ${Array.from({ length: Math.max(2, Math.min(8, Number(task.lines) || 4)) }, () => '<span class="write-line"></span>').join('')}
              </div>
            </section>`).join('')}
        </div>

        <footer class="worksheet__foot">
          <span>AI Foundations · ${escapeHTML(lesson.title)}</span>
          <span>Worksheet ${pad2(lesson.id)} · ${lesson.worksheet.tasks.length} tasks</span>
        </footer>

        <section class="answer-key" data-role="answer-key"${includeKeyInitially ? '' : ' hidden'}>
          <div class="answer-key__head">
            <div class="worksheet__brand"><span>AI Foundations</span><span>Teacher copy · Answer key</span></div>
            <h2>Answer key · ${escapeHTML(lesson.worksheet.title)}</h2>
            <p>For teacher use. Answers are guides: accept equivalent correct reasoning and working, especially for explanation questions.</p>
          </div>
          <ol class="answer-key__list">
            ${lesson.worksheet.tasks.map((task) => `<li><div class="answer-key__prompt">${task.prompt.replace(/<strong>.*?<\/strong>\s*/, '')}</div><div class="answer-key__answer">${task.answer}</div></li>`).join('')}
          </ol>
        </section>
      </article>
    </div>
  `;

  const page = app.firstElementChild;
  renderMath(page);
  const keyCheckbox = $('[data-role="include-key"]', page);
  const answerKey = $('[data-role="answer-key"]', page);

  const syncKey = () => {
    answerKey.hidden = !keyCheckbox.checked;
  };
  keyCheckbox.addEventListener('change', syncKey);

  const handleClick = (event) => {
    if (event.target.closest('[data-action="print"]')) window.print();
  };
  page.addEventListener('click', handleClick);
  syncKey();

  return () => {
    page.removeEventListener('click', handleClick);
  };
}

export function renderFormulaPrint(app) {
  updateChrome({ active: null, title: 'Formula Reference Sheet', chrome: 'print' });

  app.innerHTML = `
    <div class="print-page">
      <div class="print-toolbar no-print">
        <a class="btn btn--ghost btn--sm" href="#/mathematics?view=cards">${icon('arrowLeft', 16)} Back to formula cards</a>
        <div class="print-toolbar__title">Printable formula sheet</div>
        <div class="print-toolbar__actions">
          <button type="button" class="btn btn--primary btn--sm" data-action="print">${icon('printer', 16)} Print formula sheet</button>
        </div>
      </div>

      <article class="formula-sheet" id="formula-sheet">
        <header class="formula-sheet__head">
          <div class="worksheet__brand"><span>AI Foundations</span><span>Formula reference cards</span></div>
          <h1>Formula Reference Sheet</h1>
          <p>Core formulas from the course, with the meaning of each symbol and a quick numerical example. Each card refers to the lesson where the formula is developed.</p>
        </header>
        <div class="formula-sheet__grid">
          ${FORMULA_CARDS.map((card) => `
            <article class="formula-sheet-card">
              <div class="formula-sheet-card__head">
                <h2>${escapeHTML(card.title)}</h2>
                <span>Lesson ${pad2(card.lesson)}</span>
              </div>
              <div class="formula-sheet-card__tex">\\[${card.tex}\\]</div>
              <dl>
                ${card.about ? `<div><dt>What it is about</dt><dd>${escapeHTML(card.about)}</dd></div>` : ''}
                <div><dt>Symbols</dt><dd>${escapeHTML(card.symbols)}</dd></div>
                <div><dt>Example</dt><dd>${escapeHTML(card.example)}</dd></div>
              </dl>
            </article>`).join('')}
        </div>
        <footer class="formula-sheet__foot">
          <span>AI Foundations · Formula reference sheet</span>
          <span>${FORMULA_CARDS.length} cards</span>
        </footer>
      </article>
    </div>
  `;

  const page = app.firstElementChild;
  renderMath(page);
  const handleClick = (event) => {
    if (event.target.closest('[data-action="print"]')) window.print();
  };
  page.addEventListener('click', handleClick);
  return () => {
    page.removeEventListener('click', handleClick);
  };
}
