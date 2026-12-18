import { initChrome, updateChrome } from './chrome.js';
import { initI18n, refreshI18n } from './i18n.js';
import { icon } from './icons.js';
import { renderHome } from './views/home.js';
import { renderCourse } from './views/course.js';
import { renderLesson } from './views/lesson.js';
import { renderTeaching } from './views/teaching.js';
import { renderMathematics } from './views/mathematics.js';
import { renderTimeline } from './views/timeline.js';
import { renderLabs, renderLab } from './views/lab.js';
import { renderGlossary } from './views/glossary.js';
import { renderAbout } from './views/about.js';
import { renderWorksheet, renderFormulaPrint } from './views/print.js';

const ROUTES = [
  { re: /^\/$/, view: renderHome },
  { re: /^\/course$/, view: renderCourse },
  { re: /^\/lesson\/([^/]+)$/, view: renderLesson, keys: ['id'] },
  { re: /^\/teach\/([^/]+)$/, view: renderTeaching, keys: ['id'] },
  { re: /^\/mathematics$/, view: renderMathematics },
  { re: /^\/timeline$/, view: renderTimeline },
  { re: /^\/lab$/, view: renderLabs },
  { re: /^\/lab\/([^/]+)$/, view: renderLab, keys: ['labId'] },
  { re: /^\/glossary$/, view: renderGlossary },
  { re: /^\/about$/, view: renderAbout },
  { re: /^\/print\/lesson\/([^/]+)$/, view: renderWorksheet, keys: ['id'] },
  { re: /^\/print\/formulas$/, view: renderFormulaPrint },
];

let activeCleanup = null;

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [rawPath, ...rest] = raw.split('?');
  const queryString = rest.join('?');
  let path = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  path = path.replace(/\/+$/, '') || '/';
  return { path, query: new URLSearchParams(queryString) };
}

function matchRoute(path) {
  for (const route of ROUTES) {
    const match = route.re.exec(path);
    if (!match) continue;
    const params = {};
    (route.keys || []).forEach((key, index) => {
      try {
        params[key] = decodeURIComponent(match[index + 1]);
      } catch {
        params[key] = match[index + 1];
      }
    });
    return { route, params };
  }
  return null;
}

function renderNotFound(app) {
  updateChrome({ active: null, title: 'Page not found' });
  app.innerHTML = `
    <section class="section">
      <div class="container narrow">
        <div class="eyebrow">404 · Page not found</div>
        <h1>We could not find that page.</h1>
        <p class="page-head__lead">The link may be mistyped, or the page may have moved. Try the course, the Interactive Laboratory or the home page.</p>
        <div class="button-row">
          <a class="btn btn--primary" href="#/">Back to Home ${icon('arrowRight', 16)}</a>
          <a class="btn btn--outline" href="#/course">Browse the Course</a>
        </div>
      </div>
    </section>`;
  return () => {};
}

function router() {
  if (activeCleanup) {
    try {
      activeCleanup();
    } catch (error) {
      console.warn('Cleanup failed:', error);
    }
    activeCleanup = null;
  }

  const app = document.getElementById('app');
  if (!app) return;

  // Remove view-specific body classes before the next view sets its own.
  document.body.classList.remove('teaching-mode', 'print-mode', 'menu-open');
  app.innerHTML = '';

  const { path, query } = parseHash();
  const matched = matchRoute(path);

  window.scrollTo(0, 0);

  try {
    if (!matched) {
      activeCleanup = renderNotFound(app);
      return;
    }
    const cleanup = matched.route.view(app, matched.params, query);
    activeCleanup = typeof cleanup === 'function' ? cleanup : null;
    refreshI18n();
  } catch (error) {
    console.error('Failed to render route:', error);
    updateChrome({ active: null, title: 'Something went wrong' });
    document.body.classList.remove('teaching-mode', 'print-mode');
    app.innerHTML = `
      <section class="section">
        <div class="container narrow">
          <div class="eyebrow">Something went wrong</div>
          <h1>This page could not be displayed.</h1>
          <p class="page-head__lead">An unexpected error occurred while rendering this page. Try reloading or returning to the home page.</p>
          <div class="button-row">
            <a class="btn btn--primary" href="#/">Back to Home</a>
            <button type="button" class="btn btn--outline" onclick="window.location.reload()">Reload page</button>
          </div>
        </div>
      </section>`;
  }
}

initChrome();
initI18n();

if (!window.location.hash) {
  try {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/`);
  } catch {
    // If the URL cannot be updated, the router still treats an empty hash as the home page.
  }
}

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

window.addEventListener('hashchange', router);
router();
