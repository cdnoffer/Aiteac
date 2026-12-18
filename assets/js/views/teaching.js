import { icon } from '../icons.js';
import { updateChrome } from '../chrome.js';
import { getLesson, getCategoryForLesson, getAdjacentLessons } from '../data/lessons/index.js';
import { DEMO_META, LABS } from '../demos/meta.js';
import { mountDemo } from '../demos/index.js';
import { $, $$, pad2, escapeHTML, clamp, renderMath, isEditableTarget } from '../utils.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function buildSlides(lesson) {
  const slides = [];
  slides.push({ type: 'overview', id: 'overview' });
  let sectionNumber = 0;
  lesson.sections.forEach((section) => {
    sectionNumber += 1;
    slides.push({
      type: 'section',
      id: section.id,
      number: sectionNumber,
      totalSections: lesson.sections.length,
      title: section.title,
      teach: section.teach,
      formula: section.formula || null,
      image: section.image || null,
      demo: lesson.demo && lesson.demo.section === section.id ? lesson.demo.lab : null,
    });
  });
  lesson.knowledgeCheck.forEach((item, index) => {
    slides.push({
      type: 'quiz',
      id: `quiz-${item.id}`,
      question: item,
      qIndex: index,
      totalQuestions: lesson.knowledgeCheck.length,
    });
  });
  slides.push({ type: 'summary', id: 'summary' });
  return slides;
}

function slideTitle(slide, lesson) {
  if (slide.type === 'overview') return `Overview · ${lesson.title}`;
  if (slide.type === 'section') return slide.title;
  if (slide.type === 'quiz') return `Question ${slide.qIndex + 1} of ${slide.totalQuestions}`;
  return 'Summary';
}

function slideTypeLabel(slide) {
  if (slide.type === 'overview') return 'Overview';
  if (slide.type === 'section') {
    if (slide.demo) return 'Demo';
    if (slide.image) return 'Visual';
    return 'Concept';
  }
  if (slide.type === 'quiz') return 'Quiz';
  return 'Summary';
}

function figureCreditHTML(image) {
  const parts = [];
  if (image.credit) parts.push(escapeHTML(image.credit));
  if (image.creditUrl) parts.push(`<a href="${escapeHTML(image.creditUrl)}" target="_blank" rel="noopener noreferrer">source</a>`);
  if (image.licenseUrl) parts.push(`<a href="${escapeHTML(image.licenseUrl)}" target="_blank" rel="noopener noreferrer">license</a>`);
  return parts.join(' · ');
}

function figureHTML(image, { zoomable = false } = {}) {
  const caption = escapeHTML(image.caption || image.alt || '');
  const credit = figureCreditHTML(image);
  const imageTag = `<img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.alt || '')}" loading="lazy" decoding="async">`;
  if (zoomable) {
    return `
      <figure class="teach-figure">
        <button type="button" class="teach-figure__button" data-action="zoom-image" aria-label="Enlarge image: ${escapeHTML(image.caption || image.alt || '')}">
          ${imageTag}
          <span class="teach-figure__zoom-hint">${icon('maximize', 13)} Click to enlarge</span>
        </button>
        <figcaption>
          <span class="teach-figure__caption">${caption}</span>
          ${credit ? `<span class="teach-figure__credit">${credit}</span>` : ''}
        </figcaption>
      </figure>`;
  }
  return `
    <figure class="teach-figure">
      <div class="teach-figure__frame">${imageTag}</div>
      <figcaption>
        <span class="teach-figure__caption">${caption}</span>
        ${credit ? `<span class="teach-figure__credit">${credit}</span>` : ''}
      </figcaption>
    </figure>`;
}

function slideHTML(slide, lesson, state, category) {
  const lessonLabel = `Lesson ${pad2(lesson.id)} · ${category ? category.shortTitle : ''}`;

  if (slide.type === 'overview') {
    return `
      <article class="teach-slide teach-slide--overview">
        <div class="teach-kicker">${escapeHTML(lessonLabel)}</div>
        <h1 class="teach-title">${escapeHTML(lesson.title)}</h1>
        <p class="teach-lead">${escapeHTML(lesson.description)}</p>
        <div class="teach-overview-grid">
          <div class="teach-panel">
            <div class="teach-panel__label">In this lesson</div>
            <ul class="teach-objectives">
              ${lesson.objectives.map((objective, index) => `<li><span class="teach-objectives__num">${index + 1}</span><span>${escapeHTML(objective)}</span></li>`).join('')}
            </ul>
          </div>
          <div class="teach-question">
            <div class="teach-panel__label">Essential question</div>
            <blockquote>${escapeHTML(lesson.essentialQuestion)}</blockquote>
            <div class="teach-meta-row">
              <span>${icon('clock', 16)} ${lesson.duration} minutes</span>
              <span>${icon('layers', 16)} ${escapeHTML(lesson.level)}</span>
              <span>${icon('bookOpen', 16)} ${lesson.sections.length} sections</span>
            </div>
            <div class="teach-hint-card">Use <kbd>→</kbd> to begin. Interactive demonstrations are embedded where they belong in the lesson.</div>
          </div>
        </div>
      </article>`;
  }

  if (slide.type === 'section') {
    const meta = slide.demo ? DEMO_META[slide.demo] : null;
    const hasDemo = Boolean(slide.demo && meta);
    const hasImage = Boolean(slide.image);
    const useMediaLayout = hasImage && !hasDemo;
    const formulaHtml = slide.formula
      ? `<div class="teach-formula">
           <div class="teach-formula__label">${escapeHTML(slide.formula.caption || 'Key formula')}</div>
           \\[${slide.formula.tex}\\]
         </div>`
      : '';
    const rightPanel = hasDemo
      ? `
            <div class="teach-demo light-scope">
              <div class="teach-demo__label">${icon('flask', 15)} Interactive · ${escapeHTML(meta.title)}</div>
              ${meta.plain ? `<p class="teach-demo__plain"><strong>In plain words:</strong> ${escapeHTML(meta.plain)}</p>` : ''}
              ${meta.symbols ? `<details class="teach-demo__symbols"><summary>What the symbols mean</summary><dl>${meta.symbols.map(([sym, meaning]) => `<div><dt>${escapeHTML(sym)}</dt><dd>${escapeHTML(meaning)}</dd></div>`).join('')}</dl></details>` : ''}
              <div class="teach-demo__mount" data-teach-demo="${slide.demo}"></div>
            </div>`
      : useMediaLayout
        ? figureHTML(slide.image, { zoomable: true })
        : '';
    return `
      <article class="teach-slide teach-slide--section${hasDemo ? ' teach-slide--demo' : ''}${useMediaLayout ? ' teach-slide--media' : ''}">
        <div class="teach-slide__head">
          <div class="teach-kicker">Section ${pad2(slide.number)} of ${pad2(slide.totalSections)}</div>
          <h2 class="teach-heading">${escapeHTML(slide.title)}</h2>
        </div>
        <div class="teach-layout${hasDemo ? ' teach-layout--demo' : ''}${useMediaLayout ? ' teach-layout--media' : ''}${hasDemo ? ` teach-layout--${slide.demo}` : ''}">
          <div class="teach-content">
            <ul class="teach-points">
              ${slide.teach.map((point) => `<li><span class="teach-points__marker" aria-hidden="true"></span><span>${escapeHTML(point)}</span></li>`).join('')}
            </ul>
            ${formulaHtml}
            ${hasImage && hasDemo ? figureHTML(slide.image, { zoomable: true }) : ''}
          </div>
          ${rightPanel}
        </div>
      </article>`;
  }

  if (slide.type === 'quiz') {
    const item = slide.question;
    const revealed = state.currentRevealed;
    const picked = state.selectedOption;
    const pickedWrong = revealed && picked !== null && picked !== item.answer;
    return `
      <article class="teach-slide teach-slide--quiz">
        <div class="teach-slide__head">
          <div class="teach-kicker">Knowledge check · Question ${slide.qIndex + 1} of ${slide.totalQuestions}</div>
          <h2 class="teach-heading teach-heading--quiz">${escapeHTML(item.question)}</h2>
        </div>
        <div class="teach-quiz-options" role="group" aria-label="Answer choices. Click an option to vote, then reveal the answer.">
          ${item.options.map((option, index) => {
            const correct = revealed && index === item.answer;
            const selected = picked === index;
            const wrong = revealed && selected && !correct;
            return `<button type="button" class="teach-quiz-option${correct ? ' is-correct' : ''}${selected ? ' is-selected' : ''}${wrong ? ' is-wrong' : ''}" data-quiz-option="${index}" aria-pressed="${selected ? 'true' : 'false'}">
              <span class="teach-quiz-option__letter">${LETTERS[index]}</span>
              <span class="teach-quiz-option__text">${escapeHTML(option)}</span>
              ${correct ? `<span class="teach-quiz-option__tick">${icon('check', 24)}</span>` : ''}
              ${wrong ? `<span class="teach-quiz-option__tick teach-quiz-option__tick--wrong">${icon('x', 24)}</span>` : ''}
            </button>`;
          }).join('')}
        </div>
        <div class="teach-quiz-actions">
          ${revealed
            ? `<div class="teach-quiz-feedback${pickedWrong ? ' teach-quiz-feedback--wrong' : ''}">
                 <div class="teach-quiz-feedback__title">${icon(pickedWrong ? 'x' : 'check', 20)} ${pickedWrong ? `Not quite — the correct answer is ${LETTERS[item.answer]}` : (picked === item.answer ? `Correct — you chose ${LETTERS[item.answer]}` : `Correct answer: ${LETTERS[item.answer]}`)}</div>
                 <p>${escapeHTML(item.explanation)}</p>
               </div>`
            : `<button type="button" class="btn btn--teal btn--lg" data-action="reveal">${icon('eye', 19)} Reveal answer</button>
               <p class="teach-quiz-hint">Click an option to cast a class vote, then reveal the answer with the button or <kbd>R</kbd>.</p>`}
        </div>
      </article>`;
  }

  // Summary slide
  const { next } = getAdjacentLessons(lesson.id);
  return `
    <article class="teach-slide teach-slide--summary">
      <div class="teach-slide__head">
        <div class="teach-kicker">Lesson ${pad2(lesson.id)} · Summary</div>
        <h2 class="teach-heading">What you should take away</h2>
      </div>
      <ul class="teach-summary-list">
        ${lesson.summary.map((point, index) => `<li><span class="teach-summary-num">${index + 1}</span><span>${escapeHTML(point)}</span></li>`).join('')}
      </ul>
      <div class="teach-summary-footer">
        <a class="btn btn--light" href="#/lesson/${lesson.id}">${icon('bookOpen', 18)} Open in Reading Mode</a>
        ${next
          ? `<a class="btn btn--ghost-light" href="#/teach/${next.id}">Teach Lesson ${pad2(next.id)} · ${escapeHTML(next.title)} ${icon('arrowRight', 18)}</a>`
          : `<a class="btn btn--ghost-light" href="#/course">Return to the course ${icon('arrowRight', 18)}</a>`}
        <span class="teach-summary-footer__hint">Reading Mode adds fuller explanations, references, knowledge checks and a printable worksheet.</span>
      </div>
    </article>`;
}

export function renderTeaching(app, params, query) {
  const lesson = getLesson(params.id);
  if (!lesson) {
    updateChrome({ active: 'course', title: 'Lesson not found' });
    app.innerHTML = `<div class="teach-missing"><h1>Lesson not found</h1><a class="btn btn--light" href="#/course">Back to the course</a></div>`;
    return () => {};
  }

  const category = getCategoryForLesson(lesson);
  const slides = buildSlides(lesson);
  const initialIndex = clamp(Number(query.get('slide') || 1) - 1 || 0, 0, slides.length - 1);

  updateChrome({ active: null, title: `${lesson.title} · Teaching Mode`, chrome: 'teaching' });

  const state = {
    index: initialIndex,
    currentRevealed: false,
    selectedOption: null,
    autoRevealAnswers: false,
    teacherOpen: false,
    lightboxOpen: false,
    lastFocus: null,
  };

  const teacherSlidesHTML = slides.map((slide, index) => {
    const numberLabel = slide.type === 'section' ? pad2(slide.number) : slide.type === 'quiz' ? '?' : slide.type === 'summary' ? '✓' : '00';
    return `<li><button type="button" class="teacher-slide-link" data-slide-index="${index}">
      <span class="teacher-slide-link__num">${numberLabel}</span>
      <span class="teacher-slide-link__title">${escapeHTML(slideTitle(slide, lesson))}</span>
      <span class="teacher-slide-link__type">${slideTypeLabel(slide)}</span>
    </button></li>`;
  }).join('');

  app.innerHTML = `
    <div class="teach-shell">
      <header class="teach-topbar">
        <a class="teach-brand" href="#/course" title="Back to course overview">
          <span class="teach-brand__mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="26" height="26" fill="none"><path d="M8 22 16 7l8 15" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 22h16M12.5 15h7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="16" cy="7" r="2.6" fill="currentColor"/><circle cx="8" cy="22" r="2.6" fill="currentColor"/><circle cx="24" cy="22" r="2.6" fill="currentColor"/></svg>
          </span>
          <span class="teach-brand__text"><strong>AI Foundations</strong><span>Lesson ${pad2(lesson.id)} · ${escapeHTML(lesson.title)}</span></span>
        </a>
        <div class="teach-progress" aria-label="Slide progress">
          <div class="teach-progress__meta"><span data-role="slide-label">Slide 1 of ${slides.length}</span><span data-role="progress-title"></span></div>
          <div class="teach-progress__bar" role="progressbar" aria-valuemin="1" aria-valuemax="${slides.length}" aria-valuenow="1"><span data-role="progress-fill"></span></div>
        </div>
        <div class="teach-actions">
          <div class="lang-switch lang-switch--teach" data-no-i18n role="group" aria-label="Language / 语言">
            <button type="button" data-lang="en" aria-pressed="false" lang="en">EN</button>
            <button type="button" data-lang="zh" aria-pressed="false" lang="zh-CN">中文</button>
          </div>
          <button type="button" class="teach-btn" data-action="teacher" aria-haspopup="dialog" aria-label="Open teacher controls">${icon('users', 18)}<span>Teacher</span></button>
          <a class="teach-btn" href="#/lesson/${lesson.id}" data-role="reading-link" aria-label="Switch to Reading Mode">${icon('bookOpen', 18)}<span>Reading Mode</span></a>
          <button type="button" class="teach-btn teach-btn--icon" data-action="fullscreen" aria-label="Enter full-screen mode" title="Full-screen (F)">${icon('maximize', 18)}<span>Fullscreen</span></button>
        </div>
      </header>

      <div class="teach-stage" data-role="stage" tabindex="-1"></div>

      <footer class="teach-bottombar">
        <button type="button" class="teach-nav-btn" data-action="prev">${icon('arrowLeft', 20)}<span>Previous</span></button>
        <div class="teach-bottombar__hint"><kbd>←</kbd><kbd>→</kbd> navigate <span>·</span> <kbd>F</kbd> fullscreen <span>·</span> <kbd>Esc</kbd> exit fullscreen</div>
        <button type="button" class="teach-nav-btn teach-nav-btn--next" data-action="next"><span>Next</span>${icon('arrowRight', 20)}</button>
      </footer>

      <div class="teach-lightbox" data-role="lightbox" hidden></div>
      <div class="teacher-overlay" data-role="teacher-overlay" hidden></div>
      <aside class="teacher-panel" data-role="teacher-panel" role="dialog" aria-modal="true" aria-labelledby="teacher-panel-title" hidden>
        <div class="teacher-panel__head">
          <div>
            <div class="eyebrow eyebrow--light">Teacher controls</div>
            <h2 id="teacher-panel-title">Lesson ${pad2(lesson.id)} · ${escapeHTML(lesson.title)}</h2>
          </div>
          <button type="button" class="icon-btn icon-btn--dark" data-action="close-teacher" aria-label="Close teacher controls">${icon('x', 20)}</button>
        </div>
        <div class="teacher-panel__body">
          <section class="teacher-section">
            <h3>Jump to a slide</h3>
            <ol class="teacher-slide-list">${teacherSlidesHTML}</ol>
          </section>
          <section class="teacher-section">
            <h3>Open a demonstration</h3>
            <div class="teacher-lab-list">
              ${LABS.map((lab) => `<a class="teacher-lab-link" href="#/lab/${lab.id}"><span class="teacher-lab-link__num">${pad2(lab.number)}</span><span>${escapeHTML(lab.title)}</span>${icon('arrowUpRight', 15)}</a>`).join('')}
            </div>
            <p class="teacher-note">Labs open outside Teaching Mode, with full explanations and investigation prompts.</p>
          </section>
          <section class="teacher-section">
            <h3>Answers on quiz slides</h3>
            <p class="teacher-note" data-role="answer-mode-text"></p>
            <button type="button" class="btn btn--outline-light btn--sm btn--block" data-action="toggle-auto-reveal"></button>
          </section>
          <section class="teacher-section">
            <h3>Display and mode</h3>
            <div class="teacher-button-row">
              <button type="button" class="btn btn--outline-light btn--sm" data-action="fullscreen">${icon('maximize', 16)} <span data-role="fullscreen-label">Fullscreen</span></button>
              <a class="btn btn--outline-light btn--sm" href="#/lesson/${lesson.id}" data-role="reading-link">${icon('bookOpen', 16)} Reading Mode</a>
            </div>
          </section>
          <section class="teacher-section">
            <h3>Keyboard shortcuts</h3>
            <dl class="shortcut-list">
              <div><dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>Previous / next slide</dd></div>
              <div><dt><kbd>F</kbd></dt><dd>Enter or exit full-screen mode</dd></div>
              <div><dt><kbd>Esc</kbd></dt><dd>Exit full-screen mode or close this panel</dd></div>
              <div><dt><kbd>R</kbd></dt><dd>Reveal the answer on a quiz slide</dd></div>
              <div><dt><kbd>T</kbd></dt><dd>Open or close teacher controls</dd></div>
            </dl>
            <p class="teacher-note">Arrow keys adjust a slider when it has focus; click a heading or the slide background to return to slide navigation.</p>
          </section>
        </div>
      </aside>
    </div>
  `;

  const shell = $('.teach-shell', app);
  const stage = $('[data-role="stage"]', shell);
  const topbar = $('.teach-topbar', shell);
  const bottombar = $('.teach-bottombar', shell);
  const overlay = $('[data-role="teacher-overlay"]', shell);
  const panel = $('[data-role="teacher-panel"]', shell);
  const lightbox = $('[data-role="lightbox"]', shell);
  const slideLabelEl = $('[data-role="slide-label"]', shell);
  const progressTitleEl = $('[data-role="progress-title"]', shell);
  const progressFillEl = $('[data-role="progress-fill"]', shell);
  const progressBarEl = $('.teach-progress__bar', shell);
  const prevBtn = $('[data-action="prev"]', shell);
  const nextBtn = $('[data-action="next"]', shell);
  const fullscreenButtons = $$('[data-action="fullscreen"]', shell);
  const answerModeText = $('[data-role="answer-mode-text"]', shell);
  const autoRevealBtn = $('[data-action="toggle-auto-reveal"]', shell);
  const readingLinks = $$('[data-role="reading-link"]', shell);

  let demoCleanup = () => {};

  function currentSlide() {
    return slides[state.index];
  }

  function readingHrefForCurrentSlide() {
    const slide = currentSlide();
    if (slide.type === 'section') return `#/lesson/${lesson.id}?section=${encodeURIComponent(slide.id)}`;
    if (slide.type === 'quiz') return `#/lesson/${lesson.id}?section=knowledge-check`;
    if (slide.type === 'summary') return `#/lesson/${lesson.id}?section=lesson-summary`;
    return `#/lesson/${lesson.id}`;
  }

  function updateUrl() {
    try {
      const base = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, '', `${base}#/teach/${lesson.id}?slide=${state.index + 1}`);
    } catch {
      // History updates are a convenience for deep links; navigation still works if blocked.
    }
  }

  function syncTeacherUI() {
    $$('[data-slide-index]', panel).forEach((button) => {
      button.classList.toggle('is-current', Number(button.dataset.slideIndex) === state.index);
      if (Number(button.dataset.slideIndex) === state.index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    const slide = currentSlide();
    const quizCurrentlyVisible = slide.type === 'quiz' && state.currentRevealed;
    const showingAnswers = state.autoRevealAnswers || quizCurrentlyVisible;
    if (answerModeText) {
      answerModeText.textContent = state.autoRevealAnswers
        ? 'Answers are shown automatically whenever a quiz slide opens.'
        : showingAnswers
          ? 'The current quiz answer is visible. Other quiz slides start with answers hidden.'
          : 'Quiz slides start with answers hidden. Reveal them on the slide, press R, or turn on automatic reveal below.';
    }
    if (autoRevealBtn) {
      autoRevealBtn.innerHTML = showingAnswers
        ? `${icon('eye', 16)} Hide answers on quiz slides`
        : `${icon('eye', 16)} Reveal answers on quiz slides`;
    }
    const fsLabel = $('[data-role="fullscreen-label"]', shell);
    if (fsLabel) fsLabel.textContent = document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen';
  }

  function openLightbox() {
    const slide = currentSlide();
    if (slide.type !== 'section' || !slide.image) return;
    const image = slide.image;
    const credit = figureCreditHTML(image);
    lightbox.innerHTML = `
      <div class="teach-lightbox__backdrop" data-action="close-lightbox"></div>
      <div class="teach-lightbox__panel" role="dialog" aria-modal="true" aria-label="Enlarged image">
        <button type="button" class="teach-lightbox__close" data-action="close-lightbox" aria-label="Close enlarged image">${icon('x', 22)}</button>
        <img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.alt || '')}" decoding="async">
        <div class="teach-lightbox__caption">
          <strong>${escapeHTML(image.caption || image.alt || '')}</strong>
          ${credit ? `<span>${credit}</span>` : ''}
        </div>
      </div>`;
    lightbox.hidden = false;
    state.lightboxOpen = true;
    shell.classList.add('lightbox-open');
    const closeButton = $('[data-action="close-lightbox"]', lightbox);
    if (closeButton) closeButton.focus();
  }

  function closeLightbox({ restoreFocus = true } = {}) {
    if (!state.lightboxOpen) return;
    state.lightboxOpen = false;
    lightbox.hidden = true;
    lightbox.innerHTML = '';
    shell.classList.remove('lightbox-open');
    if (restoreFocus) {
      const zoomButton = $('[data-action="zoom-image"]', stage);
      if (zoomButton) zoomButton.focus();
    }
  }

  function renderSlide() {
    if (state.lightboxOpen) closeLightbox({ restoreFocus: false });
    // Mount/cleanup demos cleanly between slides.
    try { demoCleanup(); } catch (error) { console.warn(error); }
    demoCleanup = () => {};

    const slide = currentSlide();
    stage.innerHTML = slideHTML(slide, lesson, state, category);

    // Typeset any formulas in the slide.
    renderMath(stage);

    // Mount the demonstration if this slide has one.
    const demoMount = stage.querySelector('[data-teach-demo]');
    if (demoMount) {
      demoCleanup = mountDemo(demoMount.dataset.teachDemo, demoMount);
    }

    // Progress and controls
    slideLabelEl.textContent = `Slide ${state.index + 1} of ${slides.length}`;
    progressTitleEl.textContent = slideTitle(slide, lesson);
    progressFillEl.style.width = `${((state.index + 1) / slides.length) * 100}%`;
    progressBarEl.setAttribute('aria-valuenow', String(state.index + 1));
    prevBtn.disabled = state.index === 0;
    nextBtn.disabled = state.index === slides.length - 1;
    readingLinks.forEach((link) => { link.href = readingHrefForCurrentSlide(); });

    stage.scrollTop = 0;
    updateUrl();
    syncTeacherUI();
    document.title = `${slideTitle(slide, lesson)} · Teaching Mode · AI Foundations`;
  }

  function goTo(index, { keepReveal = false } = {}) {
    const nextIndex = clamp(index, 0, slides.length - 1);
    if (nextIndex === state.index && keepReveal) {
      renderSlide();
      return;
    }
    state.index = nextIndex;
    if (!keepReveal) {
      state.currentRevealed = slides[nextIndex].type === 'quiz' ? state.autoRevealAnswers : false;
      state.selectedOption = null;
    }
    renderSlide();
  }

  function revealCurrentQuiz() {
    if (currentSlide().type !== 'quiz' || state.currentRevealed) return;
    state.currentRevealed = true;
    renderSlide();
  }

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.warn('Full-screen mode is not available:', error);
    }
    syncFullscreenUI();
  }

  function syncFullscreenUI() {
    const isFullscreen = Boolean(document.fullscreenElement);
    fullscreenButtons.forEach((button) => {
      if (button.classList.contains('teach-btn')) {
        button.innerHTML = `${icon(isFullscreen ? 'minimize' : 'maximize', 18)}<span>${isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}</span>`;
      } else {
        button.innerHTML = `${icon(isFullscreen ? 'minimize' : 'maximize', 16)} <span data-role="fullscreen-label">${isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}</span>`;
      }
      button.setAttribute('aria-label', isFullscreen ? 'Exit full-screen mode' : 'Enter full-screen mode');
      button.setAttribute('title', isFullscreen ? 'Exit full-screen (Esc)' : 'Full-screen (F)');
    });
  }

  function openTeacher() {
    if (state.teacherOpen) return;
    state.teacherOpen = true;
    state.lastFocus = document.activeElement;
    panel.hidden = false;
    overlay.hidden = false;
    shell.classList.add('teacher-open');
    topbar.inert = true;
    stage.inert = true;
    bottombar.inert = true;
    syncTeacherUI();
    const closeButton = $('[data-action="close-teacher"]', panel);
    if (closeButton) closeButton.focus();
  }

  function closeTeacher({ restoreFocus = true } = {}) {
    if (!state.teacherOpen) return;
    state.teacherOpen = false;
    panel.hidden = true;
    overlay.hidden = true;
    shell.classList.remove('teacher-open');
    topbar.inert = false;
    stage.inert = false;
    bottombar.inert = false;
    if (restoreFocus && state.lastFocus && typeof state.lastFocus.focus === 'function' && document.contains(state.lastFocus)) {
      state.lastFocus.focus();
    }
  }

  function toggleTeacher() {
    if (state.teacherOpen) closeTeacher();
    else openTeacher();
  }

  function toggleAutoReveal() {
    const slide = currentSlide();
    const showingAnswers = state.autoRevealAnswers || (slide.type === 'quiz' && state.currentRevealed);
    if (showingAnswers) {
      // Hide answers on all quiz slides (current and future).
      state.autoRevealAnswers = false;
      state.currentRevealed = false;
      if (slide.type === 'quiz') renderSlide();
      else syncTeacherUI();
    } else {
      state.autoRevealAnswers = true;
      if (slide.type === 'quiz') {
        state.currentRevealed = true;
        renderSlide();
      } else {
        syncTeacherUI();
      }
    }
  }

  // Event delegation for controls inside the teaching shell.
  const handleShellClick = (event) => {
    const quizOption = event.target.closest('[data-quiz-option]');
    if (quizOption && currentSlide().type === 'quiz') {
      state.selectedOption = Number(quizOption.dataset.quizOption);
      renderSlide();
      const newOption = stage.querySelector(`[data-quiz-option="${state.selectedOption}"]`);
      if (newOption) newOption.focus();
      return;
    }
    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.dataset.action;
      if (action === 'prev') goTo(state.index - 1);
      else if (action === 'next') goTo(state.index + 1);
      else if (action === 'teacher') toggleTeacher();
      else if (action === 'close-teacher') closeTeacher();
      else if (action === 'fullscreen') toggleFullscreen();
      else if (action === 'reveal') revealCurrentQuiz();
      else if (action === 'toggle-auto-reveal') toggleAutoReveal();
      else if (action === 'zoom-image') openLightbox();
      else if (action === 'close-lightbox') closeLightbox();
      return;
    }
    const slideLink = event.target.closest('[data-slide-index]');
    if (slideLink) {
      const targetIndex = Number(slideLink.dataset.slideIndex);
      const restoreTo = state.lastFocus;
      closeTeacher({ restoreFocus: false });
      state.index = targetIndex;
      state.currentRevealed = slides[targetIndex].type === 'quiz' ? state.autoRevealAnswers : false;
      state.selectedOption = null;
      renderSlide();
      if (restoreTo && document.contains(restoreTo)) restoreTo.focus();
    }
  };
  shell.addEventListener('click', handleShellClick);

  const handleKeydown = (event) => {
    if (event.defaultPrevented) return;

    // Image lightbox takes priority while open.
    if (state.lightboxOpen) {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        closeLightbox();
      }
      return;
    }

    // Focus trap while the teacher panel is open.
    if (state.teacherOpen) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeTeacher();
        return;
      }
      if (event.key === 'Tab') {
        const focusables = $$('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])', panel)
          .filter((element) => !element.disabled && element.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }

    if (isEditableTarget(event.target)) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(state.index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(state.index - 1);
    } else if (event.key === 'f' || event.key === 'F') {
      event.preventDefault();
      toggleFullscreen();
    } else if (event.key === 'Escape') {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } else if (event.key === 'r' || event.key === 'R') {
      event.preventDefault();
      revealCurrentQuiz();
    } else if (event.key === 't' || event.key === 'T') {
      event.preventDefault();
      toggleTeacher();
    }
  };

  const handleOverlayClick = (event) => {
    if (event.target === overlay) closeTeacher();
  };

  const handleFullscreenChange = () => {
    syncFullscreenUI();
  };

  document.addEventListener('keydown', handleKeydown);
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  overlay.addEventListener('click', handleOverlayClick);

  // Initial slide.
  state.currentRevealed = slides[state.index].type === 'quiz' ? state.autoRevealAnswers : false;
  state.selectedOption = null;
  syncFullscreenUI();
  renderSlide();

  return () => {
    document.removeEventListener('keydown', handleKeydown);
    document.removeEventListener('fullscreenchange', handleFullscreenChange);
    shell.removeEventListener('click', handleShellClick);
    overlay.removeEventListener('click', handleOverlayClick);
    try { demoCleanup(); } catch (error) { console.warn(error); }
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };
}
