import { ZH } from './i18n-zh.js';

// Lightweight English ⇄ Simplified Chinese switcher.
// English is the source language written by the views. When Chinese is active,
// a DOM translator swaps text nodes and a few attributes using a bundled
// dictionary (plus a few patterns for counters and dynamic labels), and tracks
// the original English so switching back is lossless. A MutationObserver keeps
// dynamically rendered views, demos and quiz feedback translated.

const STORAGE_KEY = 'ai-foundations-lang';
const SKIP_SELECTOR = 'script,style,noscript,svg,.katex,.katex-display,code,pre,textarea,[data-no-i18n]';
const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

let lang = 'en';
try {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'zh' || saved === 'en') lang = saved;
} catch {
  // Storage may be unavailable in private mode; default to English.
}

const textState = new WeakMap();
const attrState = new WeakMap();
let observer = null;

const PATTERNS = [
  [/^Slide (\d+) of (\d+)$/, (m) => `幻灯片 ${m[1]} / ${m[2]}`],
  [/^(\d+) of (\d+) complete$/, (m) => `已完成 ${m[1]} / ${m[2]}`],
  [/^(\d+) episodes?$/, (m) => `${m[1]} 回合`],
  [/^Iteration (\d+) → (\d+) · running$/, (m) => `迭代 ${m[1]} → ${m[2]} · 运行中`],
  [/^Iteration (\d+)$/, (m) => `迭代 ${m[1]}`],
  [/^Not quite — the correct answer is ([A-E])$/, (m) => `不对 — 正确答案是 ${m[1]}`],
  [/^Correct — you chose ([A-E])$/, (m) => `正确 — 你选了 ${m[1]}`],
  [/^Correct answer: ([A-E])$/, (m) => `正确答案：${m[1]}`],
  [/^Lesson (\d+)$/, (m) => `第 ${m[1]} 课`],
  [/^Lesson (\d+) · (.+)$/, (m) => `第 ${m[1]} 课 · ${lookup(m[2])}`],
  [/^Knowledge check · Question (\d+) of (\d+)$/, (m) => `知识检查 · 第 ${m[1]} 题 / 共 ${m[2]} 题`],
  [/^Question (\d+) of (\d+)$/, (m) => `第 ${m[1]} 题 / 共 ${m[2]} 题`],
  [/^Era: (.+)$/, (m) => `时代：${lookup(m[1])}`],
];

function lookup(core) {
  if (!core) return core;
  const key = core.replace(/\s+/g, ' ').trim();
  const direct = ZH[key];
  if (typeof direct === 'string' && direct.length) return direct;
  for (const [re, fn] of PATTERNS) {
    const match = key.match(re);
    if (match) return fn(match);
  }
  return core;
}

function translatePreservingSpace(source) {
  if (typeof source !== 'string' || !source) return source;
  const leadMatch = source.match(/^\s*/);
  const trailMatch = source.match(/\s*$/);
  const lead = leadMatch ? leadMatch[0] : '';
  const trail = trailMatch ? trailMatch[0] : '';
  const core = source.slice(lead.length, source.length - trail.length);
  if (!core) return source;
  const translated = lookup(core);
  return translated === core ? source : lead + translated + trail;
}

function applyTextNode(node, target) {
  const parent = node.parentElement;
  if (parent && parent.closest(SKIP_SELECTOR)) return;
  const current = node.nodeValue;
  const state = textState.get(node);
  if (target === 'zh') {
    const source = state && current === state.applied ? state.source : current;
    const applied = translatePreservingSpace(source);
    if (node.nodeValue !== applied) node.nodeValue = applied;
    textState.set(node, { source, applied });
  } else if (state) {
    if (current === state.applied) node.nodeValue = state.source;
    textState.delete(node);
  }
}

function applyAttrs(el, target) {
  if (!el || el.nodeType !== 1) return;
  if (el.closest(SKIP_SELECTOR)) return;
  let map = attrState.get(el);
  for (const attr of ATTRS) {
    const current = el.getAttribute(attr);
    if (current === null) continue;
    if (target === 'zh') {
      if (!map) {
        map = {};
        attrState.set(el, map);
      }
      const st = map[attr];
      const source = st && current === st.applied ? st.source : current;
      const applied = translatePreservingSpace(source);
      if (applied !== current) el.setAttribute(attr, applied);
      map[attr] = { source, applied };
    } else if (map && map[attr]) {
      const st = map[attr];
      if (current === st.applied) el.setAttribute(attr, st.source);
      delete map[attr];
    }
  }
}

function walkAndApply(root, target) {
  if (!root) return;
  if (root.nodeType === 3) {
    applyTextNode(root, target);
    return;
  }
  if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
  if (root.nodeType === 1 && root.closest(SKIP_SELECTOR)) return;
  if (root.nodeType === 1) applyAttrs(root, target);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) applyTextNode(node, target);
  const rootEl = root.nodeType === 1 ? root : null;
  const attrEls = (rootEl ? [rootEl] : []).concat(Array.from(root.querySelectorAll('[placeholder],[title],[aria-label],[alt]')));
  attrEls.forEach((el) => applyAttrs(el, target));
}

function syncButtons() {
  document.querySelectorAll('[data-lang]').forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function startObserver() {
  if (observer || !document.body) return;
  observer = new MutationObserver((mutations) => {
    if (lang !== 'zh') return;
    observer.disconnect();
    try {
      for (const mutation of mutations) {
        if (mutation.type === 'characterData') {
          applyTextNode(mutation.target, 'zh');
        } else if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => walkAndApply(node, 'zh'));
        }
      }
      syncButtons();
    } finally {
      if (observer) observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
}

function stopObserver() {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
}

export function applyLanguage(target, { persist = true } = {}) {
  const next = target === 'zh' ? 'zh' : 'en';
  lang = next;
  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures.
    }
  }
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  stopObserver();
  walkAndApply(document.body, lang);
  syncButtons();
  if (lang === 'zh') startObserver();
}

export function refreshI18n() {
  if (lang !== 'zh') return;
  stopObserver();
  walkAndApply(document.body, 'zh');
  syncButtons();
  startObserver();
}

export function getLang() {
  return lang;
}

export function initI18n() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-lang]');
    if (!button) return;
    const target = button.dataset.lang === 'zh' ? 'zh' : 'en';
    if (target !== lang) applyLanguage(target);
  });
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  syncButtons();
  if (lang === 'zh') {
    walkAndApply(document.body, 'zh');
    syncButtons();
    startObserver();
  }
}

window.addEventListener('ai-foundations:refresh-i18n', refreshI18n);
