import { icon } from '../icons.js';
import { updateChrome } from '../chrome.js';
import { LESSONS, CATEGORIES, getLessonsForCategory } from '../data/lessons/index.js';
import { getCompletedLessons, isLessonComplete } from '../progress.js';
import { $, pad2, escapeHTML } from '../utils.js';

function lessonCard(lesson, accent) {
  const complete = isLessonComplete(lesson.id);
  return `
    <article class="course-card course-card--${accent}${complete ? ' is-complete' : ''}">
      <div class="course-card__top">
        <span class="course-card__num">Lesson ${pad2(lesson.id)}</span>
        <span class="completion-chip${complete ? ' is-complete' : ''}">${complete ? `${icon('check', 13)} Complete` : 'Not started'}</span>
      </div>
      <h3>${escapeHTML(lesson.title)}</h3>
      <p class="course-card__desc">${escapeHTML(lesson.description)}</p>
      <div class="course-card__meta">
        <span>${icon('clock', 14)} ${lesson.duration} min</span>
        <span>${icon('layers', 14)} ${escapeHTML(lesson.level)}</span>
      </div>
      <div class="course-card__objectives">
        <div class="course-card__objectives-label">You will be able to</div>
        <ul>
          ${lesson.objectives.slice(0, 3).map((objective) => `<li>${icon('check', 14)}<span>${escapeHTML(objective)}</span></li>`).join('')}
        </ul>
      </div>
      <div class="course-card__actions">
        <a class="btn btn--primary btn--sm" href="#/lesson/${lesson.id}">Read lesson ${icon('arrowRight', 15)}</a>
        <a class="btn btn--outline btn--sm" href="#/teach/${lesson.id}">${icon('projector', 15)} Teach</a>
        <a class="text-link text-link--sm" href="#/print/lesson/${lesson.id}" title="Printable worksheet">${icon('printer', 15)} Worksheet</a>
      </div>
    </article>
  `;
}

export function renderCourse(app, params, query) {
  updateChrome({ active: 'course', title: 'The Course' });
  const completed = getCompletedLessons().length;
  const focus = query.get('focus');

  app.innerHTML = `
    <header class="page-head">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><span>Course</span></nav>
        <div class="page-head__grid">
          <div>
            <div class="eyebrow">Curriculum</div>
            <h1>The Course</h1>
            <p class="page-head__lead">Ten lessons that build from one question — <em>can machines think?</em> — to the history of AI, the mathematics of learning, neural networks, reinforcement learning, Transformers and the limits of modern AI.</p>
          </div>
          <div class="page-head__aside">
            <div class="info-tile"><strong>${LESSONS.length}</strong><span>lessons · ${LESSONS.reduce((sum, lesson) => sum + lesson.duration, 0)} minutes</span></div>
            <div class="info-tile"><strong>${completed}<span>/${LESSONS.length}</span></strong><span>lessons completed</span></div>
            <div class="info-tile"><strong>Grades 7–9</strong><span>no coding required</span></div>
          </div>
        </div>
      </div>
    </header>

    <div class="container course-body">
      <section class="course-path" aria-label="How the course builds">
        <div class="course-path__step"><span class="course-path__num">A</span><div><strong>Foundations</strong><span>Lessons 01–02 · AI’s history and the mathematical language</span></div></div>
        <div class="course-path__arrow" aria-hidden="true">${icon('arrowRight', 18)}</div>
        <div class="course-path__step"><span class="course-path__num">B</span><div><strong>Learning machines</strong><span>Lessons 03–06 · Regression, optimisation, neurons and deep networks</span></div></div>
        <div class="course-path__arrow" aria-hidden="true">${icon('arrowRight', 18)}</div>
        <div class="course-path__step"><span class="course-path__num">C</span><div><strong>Modern AI & consequences</strong><span>Lessons 07–10 · Reinforcement learning, Transformers, limitations and the future</span></div></div>
      </section>

      <nav class="category-jump" aria-label="Jump to a subject area">
        ${CATEGORIES.map((category) => `<button type="button" class="filter-chip" data-jump="category-${category.id}">${category.number} · ${escapeHTML(category.shortTitle)}</button>`).join('')}
      </nav>

      ${CATEGORIES.map((category) => {
        const lessons = getLessonsForCategory(category);
        return `
          <section class="course-group course-group--${category.accent}" id="category-${category.id}">
            <div class="course-group__head">
              <div class="course-group__number">${category.number}</div>
              <div class="course-group__intro">
                <div class="eyebrow">Subject area ${category.number}</div>
                <h2>${escapeHTML(category.title)}</h2>
                <p>${escapeHTML(category.description)}</p>
              </div>
              <div class="course-group__count">${lessons.length} lesson${lessons.length === 1 ? '' : 's'}<span>${lessons.reduce((sum, lesson) => sum + lesson.duration, 0)} min</span></div>
            </div>
            <div class="course-cards">
              ${lessons.map((lesson) => lessonCard(lesson, category.accent)).join('')}
            </div>
          </section>
        `;
      }).join('')}

      <section class="course-next">
        <div>
          <div class="eyebrow eyebrow--light">Not sure where to begin?</div>
          <h2>Start with the question that started a field.</h2>
          <p>Lesson 01 assumes no prior knowledge of AI. You can also jump directly into the Interactive Laboratory and explore a demonstration first.</p>
        </div>
        <div class="course-next__actions">
          <a class="btn btn--light" href="#/lesson/1">Open Lesson 01 ${icon('arrowRight', 16)}</a>
          <a class="btn btn--ghost-light" href="#/lab">Open the Laboratory</a>
        </div>
      </section>
    </div>
  `;

  const handleClick = (event) => {
    const jump = event.target.closest('[data-jump]');
    if (!jump) return;
    const target = document.getElementById(jump.dataset.jump);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  app.addEventListener('click', handleClick);

  if (focus) {
    const target = document.getElementById(`category-${focus}`);
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.classList.add('is-highlighted');
        window.setTimeout(() => target.classList.remove('is-highlighted'), 1800);
      }, 120);
    }
  }

  return () => {
    app.removeEventListener('click', handleClick);
  };
}
