import { TIMELINE, TIMELINE_ERAS } from '../data/timeline.js';
import { icon } from '../icons.js';
import { $, $$, escapeHTML } from '../utils.js';

let widgetCounter = 0;

export function mountTimelineExplorer(container, options = {}) {
  const {
    ids = null,
    showFilters = true,
    initialOpen = 'first',
  } = options;

  widgetCounter += 1;
  const widgetId = `timeline-${widgetCounter}`;
  const sourceEvents = ids
    ? ids.map((id) => TIMELINE.find((event) => event.id === id)).filter(Boolean)
    : TIMELINE;
  const availableEras = TIMELINE_ERAS.filter((era) => sourceEvents.some((event) => event.era === era));

  const state = {
    era: 'All',
    openId: initialOpen === 'none' ? null : initialOpen === 'first' ? sourceEvents[0]?.id ?? null : initialOpen,
  };

  container.innerHTML = `
    <div class="timeline-explorer" data-timeline-widget>
      ${showFilters ? `
        <div class="timeline-toolbar">
          <div class="timeline-filters" role="group" aria-label="Filter timeline by era">
            <button type="button" class="filter-chip is-active" data-era="All">All eras</button>
            ${availableEras.map((era) => `<button type="button" class="filter-chip" data-era="${escapeHTML(era)}">${escapeHTML(era)}</button>`).join('')}
          </div>
          <div class="timeline-count" data-role="count" aria-live="polite"></div>
        </div>` : ''}
      <ol class="timeline-list" data-role="list"></ol>
    </div>
  `;

  const root = container.firstElementChild;
  const listEl = $('[data-role="list"]', root);
  const countEl = $('[data-role="count"]', root);
  const filterButtons = $$('[data-era]', root);

  function filteredEvents() {
    return state.era === 'All' ? sourceEvents : sourceEvents.filter((event) => event.era === state.era);
  }

  function renderList() {
    const events = filteredEvents();
    if (countEl) {
      countEl.textContent = `${events.length} milestone${events.length === 1 ? '' : 's'}${state.era === 'All' ? '' : ` in ${state.era}`}`;
    }
    if (!events.length) {
      listEl.innerHTML = '<li class="timeline-empty">No events match this filter.</li>';
      return;
    }
    const openEvent = events.find((event) => event.id === state.openId);
    listEl.innerHTML = events.map((event) => {
      const isOpen = openEvent && event.id === state.openId;
      const bodyId = `${widgetId}-${event.id}`;
      const source = event.source || {};
      const sourceHtml = source.url
        ? `<a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.label)} ${icon('external', 13)}</a>`
        : `<span>${escapeHTML(source.label || 'Historical literature')}</span>`;
      return `
        <li class="timeline-item timeline-item--${event.era.toLowerCase().replace(/[^a-z]+/g, '-')}${isOpen ? ' is-open' : ''}" data-event-id="${event.id}">
          <div class="timeline-item__rail" aria-hidden="true"><span class="timeline-item__dot"></span></div>
          <div class="timeline-item__card">
            <button type="button" class="timeline-item__summary" data-toggle="${event.id}" aria-expanded="${isOpen ? 'true' : 'false'}" aria-controls="${bodyId}">
              <span class="timeline-item__year">${escapeHTML(event.yearLabel)}</span>
              <span class="timeline-item__main">
                <span class="timeline-item__era">${escapeHTML(event.era)}</span>
                <span class="timeline-item__title">${escapeHTML(event.title)}</span>
                <span class="timeline-item__people">${escapeHTML(event.people)}</span>
              </span>
              <span class="timeline-item__chevron" aria-hidden="true">${icon('chevronDown', 20)}</span>
            </button>
            <div class="timeline-item__detail" id="${bodyId}" ${isOpen ? '' : 'hidden'}>
              <div class="tl-detail__grid">
                <div class="tl-detail__block">
                  <div class="tl-detail__label">Discovery</div>
                  <p>${event.discovery}</p>
                </div>
                <div class="tl-detail__block">
                  <div class="tl-detail__label">Why it matters</div>
                  <p>${event.importance}</p>
                </div>
                <div class="tl-detail__block">
                  <div class="tl-detail__label">Connection to later work</div>
                  <p>${event.connection}</p>
                </div>
              </div>
              <div class="tl-caution">
                <div class="tl-caution__label">${icon('info', 15)} Fact vs interpretation</div>
                <p>${event.caution}</p>
              </div>
              <div class="tl-source"><span>Source:</span> ${sourceHtml}</div>
            </div>
          </div>
        </li>
      `;
    }).join('');
  }

  function updateFilters() {
    filterButtons.forEach((button) => {
      const active = button.dataset.era === state.era;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  root.addEventListener('click', (event) => {
    const filter = event.target.closest('[data-era]');
    if (filter) {
      state.era = filter.dataset.era;
      const events = filteredEvents();
      if (!events.some((item) => item.id === state.openId)) {
        state.openId = events[0]?.id ?? null;
      }
      updateFilters();
      renderList();
      return;
    }
    const toggle = event.target.closest('[data-toggle]');
    if (toggle) {
      const id = toggle.dataset.toggle;
      state.openId = state.openId === id ? null : id;
      renderList();
    }
  });

  updateFilters();
  renderList();
  return () => {};
}
