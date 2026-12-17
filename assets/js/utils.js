export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

export function escapeHTML(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function pad2(value) {
  return String(value).padStart(2, '0');
}

export function fmt(value, digits = 2) {
  if (!Number.isFinite(value)) return '—';
  const rounded = Number(value.toFixed(digits));
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

export function fmtFixed(value, digits = 2) {
  if (!Number.isFinite(value)) return '—';
  const text = value.toFixed(digits);
  return /^-0(\.0+)?$/.test(text) ? text.slice(1) : text;
}

export function fmtSigned(value, digits = 2) {
  if (!Number.isFinite(value)) return '—';
  const text = fmt(value, digits);
  return Number(text) > 0 ? `+${text}` : text;
}

export function fmtPct(value, digits = 0) {
  return `${(value * 100).toFixed(digits)}%`;
}

export function mean(values) {
  if (!values.length) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function sigmoid(z) {
  if (z >= 0) return 1 / (1 + Math.exp(-z));
  const ez = Math.exp(z);
  return ez / (1 + ez);
}

export function relu(z) {
  return Math.max(0, z);
}

export function softmax(scores) {
  if (!scores.length) return [];
  const max = Math.max(...scores);
  const exps = scores.map((score) => Math.exp(score - max));
  const total = exps.reduce((sum, value) => sum + value, 0);
  return exps.map((value) => value / total);
}

export function dot(a, b) {
  let total = 0;
  const length = Math.min(a.length, b.length);
  for (let i = 0; i < length; i += 1) total += a[i] * b[i];
  return total;
}

export function matVec(matrix, vector) {
  return matrix.map((row) => dot(row, vector));
}

export function transpose(matrix) {
  if (!matrix.length) return [];
  return matrix[0].map((_, column) => matrix.map((row) => row[column]));
}

export function matMul(a, b) {
  const bt = transpose(b);
  return a.map((row) => bt.map((column) => dot(row, column)));
}

export function formatVector(vector, digits = 3) {
  return `[${vector.map((value) => fmt(value, digits)).join(', ')}]`;
}

// Small deterministic PRNG (Mulberry32) so demonstrations are reproducible.
export function mulberry32(seed) {
  let state = seed >>> 0;
  return function random() {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function storageGet(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function storageSet(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function storageRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Storage can be unavailable in private or restricted contexts; fail quietly.
  }
}

export function katexHTML(tex, displayMode = false) {
  if (!window.katex) return escapeHTML(tex);
  try {
    return window.katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      output: 'htmlAndMathml',
    });
  } catch {
    return escapeHTML(tex);
  }
}

// Typeset all \( ... \) and \[ ... \] delimiters inside a freshly rendered container.
export function renderMath(root = document) {
  if (!window.renderMathInElement || !root) return;
  try {
    window.renderMathInElement(root, {
      delimiters: [
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false },
      ],
      throwOnError: false,
      strict: 'ignore',
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'select'],
      errorCallback(message, error) {
        if (error && !String(message).includes('Undefined control sequence')) {
          console.warn('KaTeX:', message, error);
        }
      },
    });
  } catch (error) {
    console.warn('Math rendering failed:', error);
  }
}

export function isEditableTarget(target) {
  if (!(target instanceof Element)) return false;
  const tag = target.tagName.toLowerCase();
  if (['input', 'select', 'textarea', 'option'].includes(tag)) return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[contenteditable="true"]'));
}

export function debounce(fn, wait = 150) {
  let timer = null;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), wait);
  };
}
