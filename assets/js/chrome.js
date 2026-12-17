import { icon } from './icons.js';
import { $, $$ } from './utils.js';

const MOBILE_BREAKPOINT = 1100;

function closeMenu() {
  document.body.classList.remove('menu-open');
  const toggle = $('#menu-toggle');
  if (toggle) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = icon('menu', 22);
    toggle.setAttribute('aria-label', 'Open navigation menu');
  }
}

function openMenu() {
  document.body.classList.add('menu-open');
  const toggle = $('#menu-toggle');
  if (toggle) {
    toggle.setAttribute('aria-expanded', 'true');
    toggle.innerHTML = icon('x', 22);
    toggle.setAttribute('aria-label', 'Close navigation menu');
  }
}

export function initChrome() {
  const menuToggle = $('#menu-toggle');
  if (menuToggle) {
    menuToggle.innerHTML = icon('menu', 22);
    menuToggle.addEventListener('click', () => {
      if (document.body.classList.contains('menu-open')) closeMenu();
      else openMenu();
    });
  }

  const nav = $('#primary-nav');
  if (nav) {
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
      closeMenu();
      menuToggle?.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > MOBILE_BREAKPOINT) closeMenu();
  });

  window.addEventListener('hashchange', closeMenu);
}

export function updateChrome({ active = null, title = '', chrome = 'default' } = {}) {
  document.title = title ? `${title} · AI Foundations` : 'AI Foundations · History, Mathematics & Science of AI';
  const links = $$('[data-nav]');
  links.forEach((link) => {
    const isActive = active !== null && link.dataset.nav === active;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  document.body.classList.toggle('teaching-mode', chrome === 'teaching');
  document.body.classList.toggle('print-mode', chrome === 'print');
  const header = $('#site-header');
  const footer = $('#site-footer');
  if (header) header.setAttribute('aria-hidden', chrome === 'default' ? 'false' : 'true');
  if (footer) footer.setAttribute('aria-hidden', chrome === 'default' ? 'false' : 'true');
  closeMenu();
}
