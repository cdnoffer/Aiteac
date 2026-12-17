import { updateChrome } from '../chrome.js';
import { TIMELINE } from '../data/timeline.js';
import { mountTimelineExplorer } from '../demos/timeline-explorer.js';
import { icon } from '../icons.js';
import { $ } from '../utils.js';

export function renderTimeline(app) {
  updateChrome({ active: 'ai-timeline', title: 'AI Timeline' });
  const firstYear = TIMELINE[0].year;
  const lastYear = '2024';

  app.innerHTML = `
    <header class="page-head page-head--timeline">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><span>AI Timeline</span></nav>
        <div class="page-head__grid">
          <div>
            <div class="eyebrow">Historical timeline</div>
            <h1>The History of Artificial Intelligence</h1>
            <p class="page-head__lead">From McCulloch and Pitts’ mathematical neuron in 1943 to today’s multimodal generative models: the discoveries, winters, people and ideas that made modern AI possible.</p>
          </div>
          <div class="page-head__aside">
            <div class="info-tile"><strong>${TIMELINE.length}</strong><span>milestones</span></div>
            <div class="info-tile"><strong>${firstYear}–${lastYear}</strong><span>years covered</span></div>
            <div class="info-tile"><strong>5</strong><span>historical eras</span></div>
          </div>
        </div>
      </div>
    </header>

    <div class="container timeline-page">
      <div class="timeline-guide">
        <div class="timeline-guide__item">
          <span class="timeline-guide__icon">${icon('clock', 18)}</span>
          <div><strong>Filter by era or browse all</strong><p>Use the era buttons to follow one period, from the mathematical foundations to generative AI.</p></div>
        </div>
        <div class="timeline-guide__item">
          <span class="timeline-guide__icon">${icon('bookOpen', 18)}</span>
          <div><strong>Click any milestone to expand it</strong><p>Each entry gives the people, the discovery, why it mattered and how it connects to what came next.</p></div>
        </div>
        <div class="timeline-guide__item">
          <span class="timeline-guide__icon">${icon('shield', 18)}</span>
          <div><strong>Facts are separated from interpretation</strong><p>Look for the “Fact vs interpretation” note: it flags common myths and simplifies where historians disagree.</p></div>
        </div>
      </div>

      <div data-timeline-full></div>

      <div class="timeline-footnote">
        <h2>About this timeline</h2>
        <p>Dates and descriptions were checked against the original papers, publisher records and the reference works linked in each entry. Where a popular story oversimplifies the history — for example, attributing all of neural-network history to one paper or treating an “AI winter” as a single worldwide event — the entry says so explicitly.</p>
        <p>Historical interpretation continues to change as new documents are studied. For a longer treatment, see the sources in Lesson 07 and Lesson 01, and the Stanford Encyclopedia of Philosophy’s entry on artificial intelligence.</p>
      </div>
    </div>
  `;

  const mount = $('[data-timeline-full]', app);
  mountTimelineExplorer(mount, { showFilters: true, initialOpen: 'first' });
  return () => {};
}
