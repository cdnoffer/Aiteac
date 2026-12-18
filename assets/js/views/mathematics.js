import { icon } from '../icons.js';
import { updateChrome } from '../chrome.js';
import { MATH_GROUPS, FORMULA_CARDS } from '../data/mathematics.js';
import { getLesson } from '../data/lessons/index.js';
import { $, $$, pad2, renderMath, escapeHTML } from '../utils.js';

const LEVEL_CLASS = {
  Introductory: 'intro',
  Intermediate: 'intermediate',
  Advanced: 'advanced',
};

function symbolRows(symbols) {
  return symbols.map((entry) => `<tr><td class="symbol-cell">\\(${entry.symbol}\\)</td><td>${escapeHTML(entry.meaning)}</td></tr>`).join('');
}

function topicHTML(topic, open) {
  const levelClass = LEVEL_CLASS[topic.level] || 'intro';
  return `
    <details class="math-topic" id="topic-${topic.id}" data-topic data-level="${topic.level}"${open ? ' open' : ''}>
      <summary class="math-topic__summary">
        <span class="math-topic__summary-main">
          <span class="math-topic__title">${escapeHTML(topic.title)}</span>
          <span class="level-badge level-badge--${levelClass}">${escapeHTML(topic.level)}</span>
        </span>
        <span class="math-topic__toggle" aria-hidden="true">${icon('chevronDown', 20)}</span>
      </summary>
      <div class="math-topic__body">
        <div class="math-topic__intro-grid">
          <div class="math-block">
            <div class="math-block__label"><span>1</span> Definition</div>
            <p>${escapeHTML(topic.definition)}</p>
          </div>
          <div class="math-block math-block--notation">
            <div class="math-block__label"><span>2</span> Mathematical notation</div>
            <div class="math-notation">\\[${topic.notation}\\]</div>
          </div>
        </div>

        <div class="math-block">
          <div class="math-block__label"><span>3</span> What the symbols mean</div>
          <div class="table-wrap">
            <table class="symbol-table math-symbol-table">
              <thead><tr><th>Symbol</th><th>Meaning</th></tr></thead>
              <tbody>${symbolRows(topic.symbols)}</tbody>
            </table>
          </div>
        </div>

        <div class="math-block math-block--example">
          <div class="math-block__label"><span>4</span> Worked example</div>
          <div class="rich-text rich-text--compact">${topic.example}</div>
        </div>

        <div class="math-topic__bottom-grid">
          <div class="math-block math-block--ai">
            <div class="math-block__label"><span>5</span> Connection to artificial intelligence</div>
            <div class="rich-text rich-text--compact">${topic.aiConnection}</div>
          </div>
          <div class="math-block math-block--mistakes">
            <div class="math-block__label"><span>6</span> Common mistakes</div>
            <ul class="mistake-list">
              ${topic.mistakes.map((mistake) => `<li>${escapeHTML(mistake)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </details>
  `;
}

function formulaCardHTML(card) {
  const lesson = getLesson(card.lesson);
  return `
    <article class="formula-card">
      <div class="formula-card__head">
        <h3>${escapeHTML(card.title)}</h3>
        ${lesson ? `<a class="formula-card__lesson" href="#/lesson/${lesson.id}">Lesson ${pad2(lesson.id)} ${icon('arrowRight', 13)}</a>` : ''}
      </div>
      <div class="formula-card__tex">\\[${card.tex}\\]</div>
      <dl class="formula-card__details">
        ${card.about ? `<div><dt>What it is about</dt><dd>${escapeHTML(card.about)}</dd></div>` : ''}
        <div><dt>Symbols</dt><dd>${escapeHTML(card.symbols)}</dd></div>
        <div><dt>Example</dt><dd>${escapeHTML(card.example)}</dd></div>
      </dl>
    </article>
  `;
}

export function renderMathematics(app, params, query) {
  updateChrome({ active: 'mathematics', title: 'Mathematics Reference' });
  const topicCount = MATH_GROUPS.reduce((sum, group) => sum + group.topics.length, 0);
  const initialView = query.get('view') === 'cards' ? 'cards' : 'library';

  app.innerHTML = `
    <div class="math-page">
      <header class="page-head page-head--math">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><span>Mathematics</span></nav>
          <div class="page-head__grid">
            <div>
              <div class="eyebrow">Reference library</div>
              <h1>Mathematics for AI</h1>
              <p class="page-head__lead">Every mathematical idea in the course, organised from algebra to optimisation. Each topic gives a definition, notation, symbol table, worked example, AI connection and common mistakes.</p>
            </div>
            <div class="page-head__aside">
              <div class="info-tile"><strong>${MATH_GROUPS.length}</strong><span>branches of mathematics</span></div>
              <div class="info-tile"><strong>${topicCount}</strong><span>reference topics</span></div>
              <div class="info-tile"><strong>${FORMULA_CARDS.length}</strong><span>formula cards</span></div>
            </div>
          </div>
        </div>
      </header>

      <div class="container math-container">
        <div class="tab-bar" role="tablist" aria-label="Mathematics views">
          <button type="button" class="tab-btn${initialView === 'library' ? ' is-active' : ''}" data-math-tab="library" role="tab" aria-selected="${initialView === 'library'}" aria-controls="math-library">Reference library</button>
          <button type="button" class="tab-btn${initialView === 'cards' ? ' is-active' : ''}" data-math-tab="cards" role="tab" aria-selected="${initialView === 'cards'}" aria-controls="math-cards">Formula cards <span class="tab-btn__count">${FORMULA_CARDS.length}</span></button>
        </div>

        <section class="math-panel" id="math-library" data-math-panel="library" role="tabpanel"${initialView === 'library' ? '' : ' hidden'}>
          <div class="math-toolbar">
            <div class="math-jump" aria-label="Jump to a branch">
              ${MATH_GROUPS.map((group) => `<button type="button" class="filter-chip" data-group-jump="group-${group.id}">${group.code} · ${escapeHTML(group.title)}</button>`).join('')}
            </div>
            <div class="math-level-filter" role="group" aria-label="Filter topics by level">
              <span class="math-level-filter__label">Level:</span>
              ${['All', 'Introductory', 'Intermediate', 'Advanced'].map((level) => `<button type="button" class="filter-chip filter-chip--sm${level === 'All' ? ' is-active' : ''}" data-math-level="${level}" aria-pressed="${level === 'All'}">${level}</button>`).join('')}
            </div>
          </div>
          <p class="math-filter-note" data-role="math-filter-note" aria-live="polite"></p>

          <div class="math-groups">
            ${MATH_GROUPS.map((group, groupIndex) => `
              <section class="math-group" id="group-${group.id}" data-math-group>
                <div class="math-group__head">
                  <div class="math-group__code">${group.code}</div>
                  <div>
                    <h2>${escapeHTML(group.title)}</h2>
                    <p>${escapeHTML(group.blurb)}</p>
                  </div>
                  <div class="math-group__count">${group.topics.length} topic${group.topics.length === 1 ? '' : 's'}</div>
                </div>
                <div class="math-topics">
                  ${group.topics.map((topic, topicIndex) => topicHTML(topic, groupIndex === 0 && topicIndex === 0)).join('')}
                </div>
              </section>`).join('')}
          </div>
        </section>

        <section class="math-panel" id="math-cards" data-math-panel="cards" role="tabpanel"${initialView === 'cards' ? '' : ' hidden'}>
          <div class="math-cards-head">
            <div>
              <h2>Formula reference cards</h2>
              <p>Concise summaries of the most important formulas in the course: what each symbol means and one quick example. Each card links to the lesson where the idea is developed.</p>
            </div>
            <a class="btn btn--outline btn--sm" href="#/print/formulas">${icon('printer', 16)} Print formula sheet</a>
          </div>
          <div class="formula-grid">
            ${FORMULA_CARDS.map(formulaCardHTML).join('')}
          </div>
        </section>
      </div>
    </div>
  `;

  const page = app.firstElementChild;
  renderMath(page);

  function switchTab(name) {
    $$('[data-math-tab]', page).forEach((button) => {
      const active = button.dataset.mathTab === name;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
    $$('[data-math-panel]', page).forEach((panel) => {
      panel.hidden = panel.dataset.mathPanel !== name;
    });
    try {
      const base = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, '', `${base}#/mathematics${name === 'cards' ? '?view=cards' : ''}`);
    } catch {
      // Deep-link URL update is optional.
    }
  }

  function applyLevel(level) {
    let shown = 0;
    $$('[data-math-level]', page).forEach((button) => {
      const active = button.dataset.mathLevel === level;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    $$('[data-topic]', page).forEach((topic) => {
      const visible = level === 'All' || topic.dataset.level === level;
      topic.hidden = !visible;
      if (visible) shown += 1;
    });
    $$('[data-math-group]', page).forEach((group) => {
      const anyVisible = $$('[data-topic]', group).some((topic) => !topic.hidden);
      group.hidden = !anyVisible;
    });
    const note = $('[data-role="math-filter-note"]', page);
    note.textContent = level === 'All'
      ? `Showing all ${topicCount} topics across five branches. Open any topic to see its definition, notation, example, AI connection and common mistakes.`
      : `Showing ${shown} ${level.toLowerCase()} topic${shown === 1 ? '' : 's'}. Select “All” to see the full library.`;
  }

  const handleClick = (event) => {
    const tab = event.target.closest('[data-math-tab]');
    if (tab) {
      switchTab(tab.dataset.mathTab);
      return;
    }
    const jump = event.target.closest('[data-group-jump]');
    if (jump) {
      const target = document.getElementById(jump.dataset.groupJump);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const levelButton = event.target.closest('[data-math-level]');
    if (levelButton) applyLevel(levelButton.dataset.mathLevel);
  };
  page.addEventListener('click', handleClick);

  return () => {
    page.removeEventListener('click', handleClick);
  };
}
