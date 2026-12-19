import { icon } from '../icons.js';
import { updateChrome } from '../chrome.js';
import { mountHeroNetwork } from '../demos/hero-network.js';
import { LESSONS, CATEGORIES, COURSE_STATS, getCategoryForLesson, getLesson } from '../data/lessons/index.js';
import { GLOSSARY } from '../data/glossary.js';
import { MATH_GROUPS } from '../data/mathematics.js';
import { TIMELINE } from '../data/timeline.js';
import { getCompletedLessons, isLessonComplete, getCompletionCount, resetProgress } from '../progress.js';
import { $, pad2, escapeHTML } from '../utils.js';

function categoryCard(category) {
  const lessons = category.lessonIds.map(getLesson).filter(Boolean);
  return `
    <a class="category-card category-card--${category.accent}" href="#/course?focus=${category.id}">
      <div class="category-card__top">
        <span class="category-card__number">${category.number}</span>
        <span class="category-card__meta">${lessons.length} lesson${lessons.length === 1 ? '' : 's'} · ${lessons.reduce((sum, lesson) => sum + lesson.duration, 0)} min</span>
      </div>
      <h3>${escapeHTML(category.title)}</h3>
      <p>${escapeHTML(category.description)}</p>
      <ul class="category-card__lessons">
        ${lessons.map((lesson) => `<li><span>${pad2(lesson.id)}</span>${escapeHTML(lesson.title)}</li>`).join('')}
      </ul>
      <span class="category-card__link">View in course ${icon('arrowRight', 15)}</span>
    </a>
  `;
}

function lessonRow(lesson) {
  const category = getCategoryForLesson(lesson);
  const complete = isLessonComplete(lesson.id);
  return `
    <a class="lesson-row${complete ? ' is-complete' : ''}" href="#/lesson/${lesson.id}">
      <span class="lesson-row__num">${pad2(lesson.id)}</span>
      <span class="lesson-row__main">
        <span class="lesson-row__title">${escapeHTML(lesson.title)}</span>
        <span class="lesson-row__desc">${escapeHTML(lesson.description)}</span>
        <span class="lesson-row__meta">
          <span>${icon('clock', 14)} ${lesson.duration} min</span>
          <span>${escapeHTML(category ? category.shortTitle : '')}</span>
        </span>
      </span>
      <span class="lesson-row__status">${complete ? `${icon('check', 15)} Complete` : 'Not started'} ${icon('arrowRight', 16)}</span>
    </a>
  `;
}

export function renderHome(app) {
  updateChrome({ active: 'home', title: 'Artificial Intelligence, Explained' });
  const completedCount = getCompletionCount();
  const completedIds = getCompletedLessons();
  const percent = Math.round((completedCount / LESSONS.length) * 100);
  const allDone = completedCount === LESSONS.length;

  app.innerHTML = `
    <section class="hero">
      <svg class="hero-cloud" viewBox="0 0 420 150" aria-hidden="true">
        <path d="M92 136 C54 136 30 114 30 88 C30 62 52 44 80 44 C90 18 130 6 162 24 C182 4 224 4 244 30 C278 20 318 40 322 74 C360 70 394 90 394 112 C394 128 376 136 352 136 Z" fill="#ffffff" stroke="#172554" stroke-width="5" stroke-linejoin="round"/>
        <path d="M42 120 C110 138 306 140 380 112" fill="none" stroke="#7dd3fc" stroke-width="9" stroke-linecap="round" opacity="0.65"/>
      </svg>
      <div class="container hero__inner">
        <div class="hero__copy">
          <div class="eyebrow"><span class="eyebrow__dot"></span> After-school CCA · Grades 7–9</div>
          <h1>Artificial Intelligence, <span class="hero__accent">Explained.</span></h1>
          <p class="hero__subtitle">Explore the history, mathematics and scientific principles behind intelligent machines.</p>
          <div class="hero__actions">
            <a class="btn btn--primary btn--lg" href="#/course">Explore the Course ${icon('arrowRight', 18)}</a>
            <a class="btn btn--outline btn--lg" href="#/lab">Enter the Interactive Laboratory ${icon('flask', 18)}</a>
          </div>
          <p class="hero__note">No coding experience needed. No account required. Designed for one computer and a projector — and for reading anywhere.</p>
        </div>
        <div class="hero__visual-wrap">
          <div class="hero__visual" data-hero-network></div>
          <span class="hero-sticker" aria-hidden="true"><strong>${COURSE_STATS.labs}</strong><small>LABS</small></span>
          <span class="hero-bubble" aria-hidden="true">Ready to build a thinking machine?</span>
        </div>
      </div>
    </section>

    <section class="stat-strip" aria-label="Course at a glance">
      <div class="container stat-strip__inner">
        <div class="stat"><strong>${COURSE_STATS.lessons}</strong><span>Lessons</span></div>
        <div class="stat"><strong>${COURSE_STATS.labs}</strong><span>Interactive labs</span></div>
        <div class="stat"><strong>${MATH_GROUPS.reduce((sum, group) => sum + group.topics.length, 0)}</strong><span>Maths reference topics</span></div>
        <div class="stat"><strong>${TIMELINE.length}</strong><span>Timeline milestones</span></div>
        <div class="stat"><strong>${GLOSSARY.length}</strong><span>Glossary terms</span></div>
      </div>
    </section>

    <section class="section" id="about-the-course">
      <div class="container">
        <div class="intro-grid">
          <div class="intro-grid__left">
            <div class="eyebrow">About the course</div>
            <h2>What is AI Foundations?</h2>
            <p class="intro-grid__lead">A genuine academic introduction to how AI works — not a course in how to use AI tools.</p>
            <div class="contrast-list">
              <div class="contrast-list__item contrast-list__item--yes">
                <span class="contrast-list__icon">${icon('check', 16)}</span>
                <div><strong>This course is about</strong><p>Understanding the mathematics, algorithms, history and scientific principles behind artificial intelligence.</p></div>
              </div>
              <div class="contrast-list__item contrast-list__item--no">
                <span class="contrast-list__icon">${icon('x', 16)}</span>
                <div><strong>This course is not about</strong><p>Prompt engineering, building apps with AI assistants, or learning to use AI coding tools.</p></div>
              </div>
            </div>
          </div>
          <div class="intro-grid__right">
            <p>Artificial Intelligence is one of the most influential technological developments in modern history. But behind every intelligent system lies a combination of <strong>mathematics</strong>, <strong>algorithms</strong>, <strong>data</strong> and <strong>scientific research</strong>.</p>
            <p>This course explores those foundations, from the earliest theories of machine intelligence to modern deep learning and large language models. You will learn how a line is fitted to data, how a machine lowers its error, how an artificial neuron computes, how networks learn from their mistakes, how an agent learns from rewards and how Transformers decide which words matter to which.</p>
            <p>Just as importantly, you will learn what AI cannot yet do, where it fails and why those failures matter. Each lesson combines clear explanations, worked mathematics, historical context and interactive experiments that run live in your browser.</p>
            <div class="intro-quote">
              <p>“The objective is not to learn how to use AI. It is to understand how AI works, why it works, and how mathematics made it possible.”</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--muted" id="course-overview">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="eyebrow">Course overview</div>
            <h2>Six subject areas. One connected story.</h2>
          </div>
          <a class="text-link" href="#/course">See all ten lessons ${icon('arrowRight', 16)}</a>
        </div>
        <div class="category-grid">
          ${CATEGORIES.map(categoryCard).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="progress">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="eyebrow">Course progress</div>
            <h2>Your learning path</h2>
            <p class="section-head__sub">Mark lessons complete as you go. Progress is saved only in this browser — no account, no personal data.</p>
          </div>
          <div class="progress-summary">
            <div class="progress-summary__top"><span>${completedCount} of ${LESSONS.length} complete</span><strong>${percent}%</strong></div>
            <div class="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-label="Course completion"><span style="width:${percent}%"></span></div>
          </div>
        </div>

        <div class="lesson-table">
          ${LESSONS.map(lessonRow).join('')}
        </div>

        <div class="progress-foot">
          <p>${allDone ? 'Every lesson is complete. Return to any lesson to revisit a demonstration, or explore the Mathematics library.' : completedIds.length ? 'Keep going — each lesson works on its own, and you can revisit any demonstration at any time.' : 'Tip: start with Lesson 01, or jump straight to the Interactive Laboratory to experiment first.'}</p>
          <div class="progress-foot__actions">
            ${completedCount > 0 ? '<button type="button" class="text-btn" data-action="reset-progress">Reset progress</button>' : ''}
            <a class="btn btn--outline btn--sm" href="#/course">Open course overview</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--muted" id="modes">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="eyebrow">Two ways to learn</div>
            <h2>Reading Mode and Teaching Mode</h2>
            <p class="section-head__sub">Both modes use the same lessons. Switch at any time without losing your place in the material.</p>
          </div>
        </div>
        <div class="mode-grid">
          <article class="mode-card">
            <div class="mode-card__icon">${icon('bookOpen', 24)}</div>
            <div class="eyebrow">For independent learning</div>
            <h3>Reading Mode</h3>
            <p>Full explanations, worked examples, complete derivations, knowledge checks, further reading and printable worksheets. Read at your own pace on a laptop, tablet or phone.</p>
            <ul class="tick-list">
              <li>${icon('check', 15)} Complete lesson text and exercises</li>
              <li>${icon('check', 15)} Inline interactive demonstrations</li>
              <li>${icon('check', 15)} Immediate feedback on knowledge checks</li>
            </ul>
            <a class="btn btn--outline" href="#/lesson/1">Start with Lesson 01 ${icon('arrowRight', 16)}</a>
          </article>
          <article class="mode-card mode-card--dark">
            <div class="mode-card__icon">${icon('projector', 24)}</div>
            <div class="eyebrow eyebrow--light">For the classroom projector</div>
            <h3>Teaching Mode</h3>
            <p>A focused, full-screen presentation built from the same lesson content. Large type, clear headings, keyboard navigation, a progress indicator and every demonstration ready to run.</p>
            <ul class="tick-list">
              <li>${icon('check', 15)} Arrow keys move between slides; F goes full-screen</li>
              <li>${icon('check', 15)} Quiz answers start hidden and reveal on demand</li>
              <li>${icon('check', 15)} Teacher panel jumps to any slide or lab</li>
            </ul>
            <a class="btn btn--light" href="#/teach/1">Open Lesson 01 in Teaching Mode ${icon('arrowRight', 16)}</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="cta-panel">
          <div class="cta-panel__eyebrow">Where it all began</div>
          <blockquote class="cta-panel__quote">“Can machines think?”</blockquote>
          <p class="cta-panel__attribution">Alan Turing, <em>Computing Machinery and Intelligence</em> (1950)</p>
          <div class="cta-panel__actions">
            <a class="btn btn--light" href="#/lesson/1">Begin Lesson 01 ${icon('arrowRight', 16)}</a>
            <a class="btn btn--ghost-light" href="#/timeline">Explore the AI Timeline</a>
          </div>
        </div>
      </div>
    </section>
  `;

  mountHeroNetwork($('[data-hero-network]', app));

  const resetButton = $('[data-action="reset-progress"]', app);
  if (resetButton) {
    resetButton.addEventListener('click', () => {
      const confirmed = window.confirm('Reset your lesson progress? This only clears the completion checkmarks saved in this browser.');
      if (!confirmed) return;
      resetProgress();
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
  }

  return () => {};
}
