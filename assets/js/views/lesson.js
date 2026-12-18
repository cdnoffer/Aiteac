import { icon } from '../icons.js';
import { updateChrome } from '../chrome.js';
import { getLesson, getCategoryForLesson, getAdjacentLessons, LESSONS } from '../data/lessons/index.js';
import { DEMO_META } from '../demos/meta.js';
import { mountDemo } from '../demos/index.js';
import { knowledgeCheckHTML, mountKnowledgeCheck } from '../components/knowledge-check.js';
import { isLessonComplete, toggleLessonComplete } from '../progress.js';
import { $, $$, pad2, renderMath, escapeHTML } from '../utils.js';

function lessonFigureHTML(image) {
  const creditParts = [];
  if (image.credit) creditParts.push(escapeHTML(image.credit));
  if (image.creditUrl) creditParts.push(`<a href="${escapeHTML(image.creditUrl)}" target="_blank" rel="noopener noreferrer">source</a>`);
  if (image.licenseUrl) creditParts.push(`<a href="${escapeHTML(image.licenseUrl)}" target="_blank" rel="noopener noreferrer">license</a>`);
  return `
    <figure class="lesson-figure">
      <a class="lesson-figure__link" href="${escapeHTML(image.src)}" target="_blank" rel="noopener" title="Open the full image">
        <img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.alt || '')}" loading="lazy" decoding="async">
      </a>
      <figcaption>
        <span class="lesson-figure__caption">${escapeHTML(image.caption || image.alt || '')}</span>
        ${creditParts.length ? `<span class="lesson-figure__credit">${creditParts.join(' · ')}</span>` : ''}
      </figcaption>
    </figure>`;
}

function demoCardHTML(lab) {
  const meta = DEMO_META[lab];
  if (!meta) return '';
  return `
    <div class="demo-card" id="demo-${lab}">
      <div class="demo-card__head">
        <div>
          <div class="eyebrow">Interactive demonstration</div>
          <h3>${escapeHTML(meta.title)}</h3>
          <p>${escapeHTML(meta.intro)}</p>
        </div>
        <span class="demo-card__tag">${escapeHTML(meta.tag)}</span>
      </div>
      <div class="demo-card__body" data-demo-mount="${lab}"></div>
      <div class="demo-card__note">${icon('info', 15)}<span>${escapeHTML(meta.note)}</span></div>
    </div>
  `;
}

function readingLink(item) {
  const external = item.url && !item.url.startsWith('#');
  const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `
    <li class="ref-item">
      <div class="ref-item__main">
        <a class="ref-item__title" href="${escapeHTML(item.url || '#')}"${attrs}>${escapeHTML(item.title)} ${external ? icon('external', 14) : icon('arrowRight', 14)}</a>
        <div class="ref-item__meta">${escapeHTML(item.authors || '')}${item.source ? ` · ${escapeHTML(item.source)}` : ''}</div>
        ${item.note ? `<p class="ref-item__note">${escapeHTML(item.note)}</p>` : ''}
      </div>
    </li>
  `;
}

export function renderLesson(app, params, query) {
  const lesson = getLesson(params.id);
  if (!lesson) {
    updateChrome({ active: 'course', title: 'Lesson not found' });
    app.innerHTML = `
      <section class="section">
        <div class="container narrow">
          <div class="eyebrow">Not found</div>
          <h1>That lesson does not exist.</h1>
          <p class="page-head__lead">Choose a lesson from the course overview.</p>
          <a class="btn btn--primary" href="#/course">Back to the course ${icon('arrowRight', 16)}</a>
        </div>
      </section>`;
    return () => {};
  }

  updateChrome({ active: 'course', title: `${pad2(lesson.id)} · ${lesson.title}` });
  const category = getCategoryForLesson(lesson);
  const { previous, next } = getAdjacentLessons(lesson.id);
  const total = LESSONS.length;
  const complete = isLessonComplete(lesson.id);
  const demoLab = lesson.demo?.lab;
  const tocSections = lesson.sections.map((section, index) => ({
    id: section.id,
    title: section.title,
    number: pad2(index + 1),
    hasDemo: Boolean(demoLab && lesson.demo.section === section.id),
  }));

  function tocLinks() {
    return `
      <button type="button" class="toc__link" data-goto="section-${tocSections[0].id}"><span class="toc__num">00</span><span>Overview</span></button>
      ${tocSections.map((section) => `
        <button type="button" class="toc__link" data-goto="section-${section.id}">
          <span class="toc__num">${section.number}</span>
          <span>${escapeHTML(section.title)}</span>
          ${section.hasDemo ? '<span class="toc__badge">Lab</span>' : ''}
        </button>`).join('')}
      <div class="toc__divider"></div>
      <button type="button" class="toc__link" data-goto="knowledge-check"><span class="toc__num">?</span><span>Knowledge check</span></button>
      <button type="button" class="toc__link" data-goto="lesson-summary"><span class="toc__num">✓</span><span>Summary</span></button>
      <button type="button" class="toc__link" data-goto="further-reading"><span class="toc__num">→</span><span>Further reading</span></button>
    `;
  }

  app.innerHTML = `
    <header class="lesson-head">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/course">Course</a><span>/</span><span>Lesson ${pad2(lesson.id)}</span></nav>
        <div class="lesson-head__top">
          <div class="lesson-head__labels">
            <span class="lesson-num">Lesson ${pad2(lesson.id)}</span>
            <span class="badge badge--${category?.accent || 'blue'}">${escapeHTML(category?.shortTitle || '')}</span>
            <span class="badge badge--muted">Reading Mode</span>
          </div>
          <div class="lesson-head__actions">
            <button type="button" class="btn btn--outline btn--sm${complete ? ' is-complete' : ''}" data-action="toggle-complete" aria-pressed="${complete}"></button>
            <a class="btn btn--outline btn--sm" href="#/print/lesson/${lesson.id}">${icon('printer', 15)} Printable worksheet</a>
            <a class="btn btn--primary btn--sm" href="#/teach/${lesson.id}">${icon('projector', 15)} Teaching Mode</a>
          </div>
        </div>
        <h1>${escapeHTML(lesson.title)}</h1>
        <p class="lesson-head__desc">${escapeHTML(lesson.description)}</p>
        <div class="lesson-head__meta">
          <span>${icon('clock', 15)} ${lesson.duration} minutes</span>
          <span>${icon('layers', 15)} ${escapeHTML(lesson.level)}</span>
          <span>${icon('bookOpen', 15)} ${lesson.sections.length} sections</span>
          <span>${icon('list', 15)} ${lesson.knowledgeCheck.length} knowledge-check questions</span>
        </div>
      </div>
    </header>

    <div class="container">
      <details class="toc-mobile">
        <summary>${icon('list', 17)} On this page</summary>
        <nav class="toc-mobile__nav">${tocLinks()}</nav>
      </details>
    </div>

    <div class="container lesson-layout">
      <aside class="lesson-aside" aria-label="Lesson navigation">
        <div class="toc">
          <div class="toc__label">On this page</div>
          <nav class="toc__nav" aria-label="Lesson sections">${tocLinks()}</nav>
          <div class="toc__status" data-toc-status></div>
        </div>
      </aside>

      <div class="lesson-main">
        <section class="lesson-overview" id="lesson-overview">
          <div class="objectives-card">
            <div class="eyebrow">Learning objectives</div>
            <h2>By the end of this lesson</h2>
            <ul class="objectives-list">
              ${lesson.objectives.map((objective) => `<li>${icon('check', 15)}<span>${escapeHTML(objective)}</span></li>`).join('')}
            </ul>
          </div>
          <aside class="question-card">
            <div class="eyebrow eyebrow--light">Essential question</div>
            <p>${escapeHTML(lesson.essentialQuestion)}</p>
          </aside>
        </section>

        ${lesson.sections.map((section, index) => `
          <section class="lesson-section" id="section-${section.id}" data-section>
            <div class="lesson-section__head">
              <span class="lesson-section__num">${pad2(index + 1)}</span>
              <h2>${escapeHTML(section.title)}</h2>
            </div>
            <div class="rich-text">${section.body}</div>
            ${section.image ? lessonFigureHTML(section.image) : ''}
            ${demoLab && lesson.demo.section === section.id ? demoCardHTML(demoLab) : ''}
          </section>`).join('')}

        ${knowledgeCheckHTML(lesson)}

        <section class="lesson-summary" id="lesson-summary">
          <div class="eyebrow">Summary</div>
          <h2>What you should take away</h2>
          <ul class="summary-list">
            ${lesson.summary.map((point) => `<li>${icon('check', 16)}<span>${escapeHTML(point)}</span></li>`).join('')}
          </ul>
          <div class="lesson-summary__complete">
            <div>
              <strong>Finished this lesson?</strong>
              <p>Mark it complete to update your course progress. You can change this at any time.</p>
            </div>
            <button type="button" class="btn btn--primary" data-action="toggle-complete" aria-pressed="${complete}"></button>
          </div>
        </section>

        <section class="lesson-refs" id="further-reading">
          <div class="eyebrow">Further reading and references</div>
          <h2>Go deeper</h2>
          <ul class="ref-list">
            ${lesson.furtherReading.map(readingLink).join('')}
          </ul>
        </section>

        <nav class="lesson-pager" aria-label="Lesson navigation">
          ${previous ? `
            <a class="pager-card pager-card--prev" href="#/lesson/${previous.id}">
              <span class="pager-card__label">${icon('arrowLeft', 15)} Previous lesson</span>
              <span class="pager-card__title"><span>${pad2(previous.id)}</span> ${escapeHTML(previous.title)}</span>
            </a>` : `
            <a class="pager-card pager-card--prev" href="#/course">
              <span class="pager-card__label">${icon('arrowLeft', 15)} Back to</span>
              <span class="pager-card__title">Course overview</span>
            </a>`}
          ${next ? `
            <a class="pager-card pager-card--next" href="#/lesson/${next.id}">
              <span class="pager-card__label">Next lesson ${icon('arrowRight', 15)}</span>
              <span class="pager-card__title"><span>${pad2(next.id)}</span> ${escapeHTML(next.title)}</span>
            </a>` : `
            <a class="pager-card pager-card--next" href="#/course">
              <span class="pager-card__label">You have reached the end ${icon('arrowRight', 15)}</span>
              <span class="pager-card__title">Return to the course</span>
            </a>`}
        </nav>
      </div>
    </div>

    <a class="mode-fab" href="#/teach/${lesson.id}" aria-label="Switch to Teaching Mode for this lesson">${icon('projector', 17)}<span>Teaching Mode</span></a>
  `;

  renderMath(app);
  mountKnowledgeCheck(app, lesson);

  // Mount the live demonstration (if this lesson has one).
  let demoCleanup = () => {};
  const demoMount = app.querySelector('[data-demo-mount]');
  if (demoMount) {
    demoCleanup = mountDemo(demoMount.dataset.demoMount, demoMount);
  }

  // Completion state lives in localStorage; update every control that shows it.
  function syncCompleteUI() {
    const nowComplete = isLessonComplete(lesson.id);
    $$('[data-action="toggle-complete"]', app).forEach((button) => {
      button.classList.toggle('is-complete', nowComplete);
      button.classList.toggle('btn--success', nowComplete);
      button.setAttribute('aria-pressed', String(nowComplete));
      const isLarge = button.closest('.lesson-summary__complete');
      if (nowComplete) {
        button.innerHTML = `${icon('check', 16)} ${isLarge ? 'Lesson completed' : 'Completed'}`;
      } else {
        button.innerHTML = isLarge ? `${icon('check', 16)} Mark lesson as complete` : `${icon('check', 16)} Mark complete`;
      }
    });
    const badge = $('[data-toc-status]', app);
    if (badge) {
      badge.innerHTML = nowComplete
        ? `${icon('check', 15)} <span>Lesson marked complete</span>`
        : `${icon('info', 15)} <span>Not marked complete yet</span>`;
      badge.classList.toggle('is-complete', nowComplete);
    }
  }
  syncCompleteUI();

  const handleClick = (event) => {
    const completeButton = event.target.closest('[data-action="toggle-complete"]');
    if (completeButton) {
      toggleLessonComplete(lesson.id);
      syncCompleteUI();
      return;
    }
    const gotoButton = event.target.closest('[data-goto]');
    if (gotoButton) {
      const target = document.getElementById(gotoButton.dataset.goto);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const details = gotoButton.closest('details');
        if (details) details.open = false;
      }
    }
  };
  app.addEventListener('click', handleClick);

  // Highlight the current section in the table of contents while scrolling.
  const tocButtons = $$('.lesson-aside [data-goto]', app);
  const observed = ['lesson-overview', ...tocSections.map((section) => `section-${section.id}`), 'knowledge-check', 'lesson-summary', 'further-reading']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  let observer = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (!visible) return;
      tocButtons.forEach((button) => button.classList.toggle('is-active', button.dataset.goto === visible.target.id));
    }, { rootMargin: '-110px 0px -62% 0px', threshold: 0 });
    observed.forEach((section) => observer.observe(section));
  }

  // Deep links such as #/lesson/3?section=interactive-regression scroll to the section.
  let scrollTimer = null;
  const sectionQuery = query.get('section');
  if (sectionQuery) {
    const target = document.getElementById(sectionQuery.startsWith('section-') ? sectionQuery : `section-${sectionQuery}`) || document.getElementById(sectionQuery);
    if (target) {
      scrollTimer = window.setTimeout(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }), 90);
    }
  }

  return () => {
    app.removeEventListener('click', handleClick);
    demoCleanup();
    if (observer) observer.disconnect();
    if (scrollTimer) window.clearTimeout(scrollTimer);
  };
}
