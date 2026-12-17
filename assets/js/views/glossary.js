import { icon } from '../icons.js';
import { updateChrome } from '../chrome.js';
import { GLOSSARY } from '../data/glossary.js';
import { getLesson } from '../data/lessons/index.js';
import { $, $$, pad2, renderMath, escapeHTML } from '../utils.js';

const CATEGORY_ORDER = ['Core concepts', 'Learning', 'Neural networks', 'Modern AI', 'Mathematics', 'Optimisation', 'History & practice'];

function resourceLink(entry) {
  if (entry.resource) {
    return `<a class="glossary-resource" href="#/lab/${entry.resource.id}">${icon('flask', 14)} ${escapeHTML(entry.resource.label)} ${icon('arrowRight', 14)}</a>`;
  }
  const lesson = entry.lesson ? getLesson(entry.lesson) : null;
  if (!lesson) return '';
  return `<a class="glossary-resource" href="#/lesson/${lesson.id}">${icon('bookOpen', 14)} Lesson ${pad2(lesson.id)} · ${escapeHTML(lesson.title)} ${icon('arrowRight', 14)}</a>`;
}

function entryHTML(entry, termSet) {
  const searchText = [entry.term, entry.category, entry.definition, entry.simple, ...(entry.related || [])].join(' ').toLowerCase();
  const related = (entry.related || []).map((term) => termSet.has(term)
    ? `<button type="button" class="related-chip" data-related-term="${escapeHTML(term)}">${escapeHTML(term)}</button>`
    : `<span class="related-chip related-chip--static">${escapeHTML(term)}</span>`).join('');
  return `
    <article class="glossary-card" id="term-${entry.term.toLowerCase().replace(/[^a-z0-9]+/g, '-')}" data-glossary-item data-category="${escapeHTML(entry.category)}" data-search="${escapeHTML(searchText)}">
      <div class="glossary-card__head">
        <h3>${escapeHTML(entry.term)}</h3>
        <span class="badge badge--muted">${escapeHTML(entry.category)}</span>
      </div>
      <p class="glossary-card__definition">${escapeHTML(entry.definition)}</p>
      <details class="glossary-card__more">
        <summary>Simple explanation, notation & related concepts ${icon('chevronDown', 16)}</summary>
        <div class="glossary-card__more-body">
          <div class="glossary-simple">
            <div class="glossary-simple__label">In simple terms</div>
            <p>${escapeHTML(entry.simple)}</p>
          </div>
          ${entry.notation ? `<div class="glossary-notation"><div class="glossary-simple__label">Mathematical notation</div><div class="glossary-notation__tex">\\[${entry.notation}\\]</div></div>` : ''}
          ${entry.related && entry.related.length ? `<div class="glossary-related"><div class="glossary-simple__label">Related concepts</div><div class="related-chips">${related}</div></div>` : ''}
          ${resourceLink(entry)}
        </div>
      </details>
    </article>
  `;
}

export function renderGlossary(app, params, query) {
  updateChrome({ active: 'glossary', title: 'Glossary' });
  const entries = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
  const termSet = new Set(GLOSSARY.map((entry) => entry.term));
  const categories = CATEGORY_ORDER.filter((category) => GLOSSARY.some((entry) => entry.category === category));
  const initialQuery = query.get('q') || '';

  app.innerHTML = `
    <div class="glossary-page">
      <header class="page-head page-head--glossary">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><span>Glossary</span></nav>
          <div class="page-head__grid">
            <div>
              <div class="eyebrow">Reference</div>
              <h1>Glossary of AI and Mathematics</h1>
              <p class="page-head__lead">Clear definitions for the terminology used across the course. Each entry includes a plain-language explanation, mathematical notation where relevant, related concepts and the lesson where it is developed.</p>
            </div>
            <div class="page-head__aside">
              <div class="info-tile"><strong>${GLOSSARY.length}</strong><span>terms and counting</span></div>
              <div class="info-tile"><strong>${categories.length}</strong><span>subject categories</span></div>
              <div class="info-tile"><strong>10</strong><span>lessons linked</span></div>
            </div>
          </div>
        </div>
      </header>

      <div class="container glossary-container">
        <div class="glossary-toolbar">
          <div class="search-field">
            ${icon('search', 19)}
            <input type="search" id="glossary-search" placeholder="Search terms, definitions or concepts…" value="${escapeHTML(initialQuery)}" autocomplete="off" aria-label="Search the glossary">
            <button type="button" class="search-field__clear" data-action="clear-search" aria-label="Clear search" hidden>${icon('x', 16)}</button>
          </div>
          <div class="glossary-categories" role="group" aria-label="Filter by category">
            <button type="button" class="filter-chip filter-chip--sm is-active" data-glossary-category="All" aria-pressed="true">All</button>
            ${categories.map((category) => `<button type="button" class="filter-chip filter-chip--sm" data-glossary-category="${escapeHTML(category)}" aria-pressed="false">${escapeHTML(category)}</button>`).join('')}
          </div>
        </div>

        <div class="glossary-count" data-role="glossary-count" aria-live="polite"></div>

        <div class="glossary-grid" data-role="glossary-grid">
          ${entries.map((entry) => entryHTML(entry, termSet)).join('')}
        </div>
        <div class="glossary-empty" data-role="glossary-empty" hidden>
          <div class="glossary-empty__icon">${icon('search', 24)}</div>
          <h2>No matching terms</h2>
          <p>Try a shorter search, a different spelling, or choose “All” categories.</p>
          <button type="button" class="btn btn--outline btn--sm" data-action="reset-filters">Reset search</button>
        </div>
      </div>
    </div>
  `;

  const page = app.firstElementChild;
  renderMath(page);

  const searchInput = $('#glossary-search', page);
  const clearButton = $('[data-action="clear-search"]', page);
  const countEl = $('[data-role="glossary-count"]', page);
  const emptyEl = $('[data-role="glossary-empty"]', page);
  const gridEl = $('[data-role="glossary-grid"]', page);
  const items = $$('[data-glossary-item]', page);
  const categoryButtons = $$('[data-glossary-category]', page);

  const state = { query: initialQuery, category: 'All' };

  function applyFilters() {
    const queryText = searchInput.value.trim().toLowerCase();
    state.query = queryText;
    const tokens = queryText.split(/\s+/).filter(Boolean);
    let shown = 0;

    items.forEach((item) => {
      const matchesCategory = state.category === 'All' || item.dataset.category === state.category;
      const haystack = item.dataset.search || '';
      const matchesQuery = tokens.every((token) => haystack.includes(token));
      const visible = matchesCategory && matchesQuery;
      item.hidden = !visible;
      if (visible) shown += 1;
    });

    categoryButtons.forEach((button) => {
      const active = button.dataset.glossaryCategory === state.category;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    clearButton.hidden = !searchInput.value;
    countEl.textContent = `Showing ${shown} of ${items.length} term${items.length === 1 ? '' : 's'}${state.category === 'All' ? '' : ` in ${state.category}`}${queryText ? ` matching “${searchInput.value.trim()}”` : ''}.`;
    emptyEl.hidden = shown !== 0;
    gridEl.hidden = shown === 0;
  }

  const handleInput = () => applyFilters();

  const handleClick = (event) => {
    const category = event.target.closest('[data-glossary-category]');
    if (category) {
      state.category = category.dataset.glossaryCategory;
      applyFilters();
      return;
    }
    if (event.target.closest('[data-action="clear-search"]')) {
      searchInput.value = '';
      applyFilters();
      searchInput.focus();
      return;
    }
    if (event.target.closest('[data-action="reset-filters"]')) {
      searchInput.value = '';
      state.category = 'All';
      applyFilters();
      searchInput.focus();
      return;
    }
    const related = event.target.closest('[data-related-term]');
    if (related) {
      searchInput.value = related.dataset.relatedTerm;
      state.category = 'All';
      applyFilters();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      searchInput.focus({ preventScroll: true });
    }
  };

  searchInput.addEventListener('input', handleInput);
  page.addEventListener('click', handleClick);
  applyFilters();

  return () => {
    page.removeEventListener('click', handleClick);
  };
}
