import { clamp, fmt, fmtFixed, fmtSigned, $, $$ } from '../utils.js';

// Four examples: x = 1,2,3,4; y = 2.1,3.9,6.2,8.1. Model y_hat = w*x.
// J(w) = 7.5 w^2 - 30.45 w + 30.9175; J'(w) = 15 w - 30.45; minimum at w = 2.03.
const MIN_W = 2.03;
const MIN_J = 0.01075;

function loss(w) {
  return 7.5 * w * w - 30.45 * w + 30.9175;
}

function gradient(w) {
  return 15 * w - 30.45;
}

const VB = { width: 520, height: 400 };
const MARGIN = { top: 22, right: 22, bottom: 46, left: 54 };
const X_DOMAIN = { min: -1.2, max: 5.2 };
const Y_DOMAIN = { min: 0, max: 80 };

const PRESETS = [
  { id: 'small', label: 'Too small', alpha: 0.005 },
  { id: 'balanced', label: 'Balanced', alpha: 0.06 },
  { id: 'large', label: 'Too large', alpha: 0.14 },
];

export function mountGradientDescent(container) {
  const uid = `gd-${Math.random().toString(36).slice(2, 8)}`;
  container.innerHTML = `
    <div class="demo demo--gradient">
      <div class="demo__grid demo__grid--chart-controls">
        <div class="demo-panel demo-panel--chart">
          <div class="demo-panel__head">
            <div>
              <div class="demo-panel__eyebrow">Loss landscape</div>
              <h3>J(w) = 7.5w² − 30.45w + 30.9175</h3>
            </div>
            <div class="demo-legend" aria-hidden="true">
              <span><i class="legend-dot legend-dot--teal"></i>Minimum</span>
              <span><i class="legend-dot legend-dot--blue"></i>Trajectory</span>
              <span><i class="legend-line legend-line--orange"></i>Tangent</span>
            </div>
          </div>
          <div class="demo-svg-wrap">
            <svg class="demo-svg" data-role="chart" viewBox="0 0 ${VB.width} ${VB.height}" role="img" aria-label="Loss curve J of w with gradient descent trajectory"></svg>
          </div>
          <p class="demo-hint">The tangent line shows the slope at the current weight. Gradient descent steps in the opposite direction.</p>
        </div>

        <div class="demo-panel demo-panel--controls">
          <div class="demo-panel__eyebrow">Optimisation status</div>
          <div class="status-row">
            <span class="status-pill" data-role="status">Ready</span>
            <span class="status-row__meta" data-role="iteration">Iteration 0</span>
          </div>

          <div class="metric-grid metric-grid--three">
            <div class="metric-card">
              <div class="metric-card__label">Weight w</div>
              <div class="metric-card__value" data-role="w-value">0</div>
            </div>
            <div class="metric-card">
              <div class="metric-card__label">Loss J(w)</div>
              <div class="metric-card__value" data-role="j-value">30.918</div>
            </div>
            <div class="metric-card">
              <div class="metric-card__label">Slope J′(w)</div>
              <div class="metric-card__value" data-role="g-value">−30.45</div>
            </div>
          </div>

          <div class="control">
            <div class="control__head">
              <label for="${uid}-alpha">Learning rate (α)</label>
              <output for="${uid}-alpha" data-role="alpha-out">0.060</output>
            </div>
            <input id="${uid}-alpha" class="range" type="range" min="0.001" max="0.2" step="0.001" value="0.06" data-role="alpha">
          </div>

          <div class="control">
            <div class="control__head">
              <label for="${uid}-w0">Initial weight (w₀)</label>
              <output for="${uid}-w0" data-role="w0-out">0.00</output>
            </div>
            <input id="${uid}-w0" class="range" type="range" min="-1" max="5" step="0.01" value="0" data-role="w0">
          </div>

          <div class="chip-row" role="group" aria-label="Learning rate presets">
            ${PRESETS.map((preset) => `<button type="button" class="chip-btn" data-preset="${preset.id}">${preset.label} <span>α = ${preset.alpha}</span></button>`).join('')}
          </div>

          <div class="demo-actions">
            <button type="button" class="btn btn--primary btn--sm" data-action="step">Step</button>
            <button type="button" class="btn btn--outline btn--sm" data-action="ten">Run 10 steps</button>
            <button type="button" class="btn btn--outline btn--sm" data-action="auto" aria-pressed="false">Auto-run</button>
            <button type="button" class="btn btn--ghost btn--sm" data-action="reset">Reset</button>
          </div>

          <div class="calc-box" data-role="calculation"></div>

          <div class="iteration-log">
            <div class="iteration-log__head">Iteration log</div>
            <div class="iteration-log__scroll" data-role="log">
              <table class="iteration-table">
                <thead><tr><th>t</th><th>w</th><th>J(w)</th><th>J′(w)</th></tr></thead>
                <tbody data-role="log-body"></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const root = container.firstElementChild;
  const svg = $('[data-role="chart"]', root);
  const alphaInput = $('[data-role="alpha"]', root);
  const w0Input = $('[data-role="w0"]', root);
  const alphaOut = $('[data-role="alpha-out"]', root);
  const w0Out = $('[data-role="w0-out"]', root);
  const statusEl = $('[data-role="status"]', root);
  const iterationEl = $('[data-role="iteration"]', root);
  const wValueEl = $('[data-role="w-value"]', root);
  const jValueEl = $('[data-role="j-value"]', root);
  const gValueEl = $('[data-role="g-value"]', root);
  const calcEl = $('[data-role="calculation"]', root);
  const logEl = $('[data-role="log"]', root);
  const logBody = $('[data-role="log-body"]', root);
  const autoBtn = $('[data-action="auto"]', root);
  const presetBtns = $$('[data-preset]', root);

  const state = {
    alpha: 0.06,
    w0: 0,
    w: 0,
    history: [{ w: 0, J: loss(0), grad: gradient(0) }],
    timer: null,
    maxIterations: 80,
  };

  const plotW = VB.width - MARGIN.left - MARGIN.right;
  const plotH = VB.height - MARGIN.top - MARGIN.bottom;
  const px = (w) => MARGIN.left + ((w - X_DOMAIN.min) / (X_DOMAIN.max - X_DOMAIN.min)) * plotW;
  const py = (j) => MARGIN.top + ((Y_DOMAIN.max - j) / (Y_DOMAIN.max - Y_DOMAIN.min)) * plotH;

  function inView(w, j) {
    return Number.isFinite(w) && Number.isFinite(j) && w >= X_DOMAIN.min && w <= X_DOMAIN.max && j >= Y_DOMAIN.min && j <= Y_DOMAIN.max;
  }

  function getStatus() {
    const history = state.history;
    const t = history.length - 1;
    const current = history[t];
    if (t === 0) return { key: 'idle', label: 'Ready', className: 'status-pill--idle' };
    if (!Number.isFinite(current.w) || !Number.isFinite(current.J) || Math.abs(current.w) > 25 || Math.abs(current.J) > 5000) {
      return { key: 'diverged', label: 'Diverged', className: 'status-pill--bad' };
    }
    const stepSize = t >= 1 ? Math.abs(current.w - history[t - 1].w) : 0;
    if (Math.abs(current.grad) < 0.002 || stepSize < 0.00005) {
      return { key: 'converged', label: 'Converged', className: 'status-pill--ok' };
    }
    if (t >= 2 && current.J > history[t - 1].J && history[t - 1].J > history[t - 2].J) {
      return { key: 'diverging', label: 'Diverging', className: 'status-pill--bad' };
    }
    if (t >= 2) {
      const lastStep = current.w - history[t - 1].w;
      const previousStep = history[t - 1].w - history[t - 2].w;
      if (lastStep * previousStep < 0) {
        return { key: 'oscillating', label: 'Oscillating', className: 'status-pill--warn' };
      }
    }
    return { key: 'running', label: 'Descending', className: 'status-pill--progress' };
  }

  function stopAuto() {
    if (state.timer !== null) {
      window.clearInterval(state.timer);
      state.timer = null;
    }
    autoBtn.setAttribute('aria-pressed', 'false');
    autoBtn.textContent = 'Auto-run';
  }

  function resetRun({ keepWeights = false } = {}) {
    stopAuto();
    if (!keepWeights) {
      // state.w0 unchanged
    }
    state.w = state.w0;
    state.history = [{ w: state.w, J: loss(state.w), grad: gradient(state.w) }];
  }

  function computeNext(w) {
    const grad = gradient(w);
    return { grad, nextW: w - state.alpha * grad };
  }

  function appendStep() {
    const current = state.history[state.history.length - 1];
    if (state.history.length - 1 >= state.maxIterations) return false;
    const { nextW } = computeNext(current.w);
    if (!Number.isFinite(nextW) || Math.abs(nextW) > 1e9) {
      state.history.push({ w: nextW, J: loss(nextW), grad: gradient(nextW) });
      return false;
    }
    state.w = nextW;
    state.history.push({ w: nextW, J: loss(nextW), grad: gradient(nextW) });
    const status = getStatus();
    return !['converged', 'diverged', 'diverging'].includes(status.key);
  }

  function renderChart() {
    const history = state.history;
    const current = history[history.length - 1];
    const { w, J, grad } = current;

    let content = `
      <defs>
        <clipPath id="${uid}-clip"><rect x="${MARGIN.left}" y="${MARGIN.top}" width="${plotW}" height="${plotH}"/></clipPath>
      </defs>
      <rect class="chart-bg" x="0" y="0" width="${VB.width}" height="${VB.height}" rx="10"/>
      <rect class="chart-plot-bg" x="${MARGIN.left}" y="${MARGIN.top}" width="${plotW}" height="${plotH}"/>
    `;

    // Grid, ticks
    for (let tick = -1; tick <= 5; tick += 1) {
      const gx = px(tick);
      content += `<line class="chart-grid" x1="${gx}" y1="${MARGIN.top}" x2="${gx}" y2="${MARGIN.top + plotH}"/>`;
      content += `<text class="chart-tick" x="${gx}" y="${MARGIN.top + plotH + 20}" text-anchor="middle">${tick}</text>`;
    }
    for (let tick = 0; tick <= 80; tick += 10) {
      const gy = py(tick);
      content += `<line class="chart-grid" x1="${MARGIN.left}" y1="${gy}" x2="${MARGIN.left + plotW}" y2="${gy}"/>`;
      if (tick % 20 === 0) {
        content += `<text class="chart-tick" x="${MARGIN.left - 9}" y="${gy + 4}" text-anchor="end">${tick}</text>`;
      }
    }
    content += `<line class="chart-axis" x1="${MARGIN.left}" y1="${MARGIN.top + plotH}" x2="${MARGIN.left + plotW}" y2="${MARGIN.top + plotH}"/>`;
    content += `<line class="chart-axis" x1="${MARGIN.left}" y1="${MARGIN.top}" x2="${MARGIN.left}" y2="${MARGIN.top + plotH}"/>`;
    content += `<text class="chart-axis-label" x="${MARGIN.left + plotW / 2}" y="${VB.height - 8}" text-anchor="middle">Weight w</text>`;
    content += `<text class="chart-axis-label" x="15" y="${MARGIN.top + plotH / 2}" text-anchor="middle" transform="rotate(-90 15 ${MARGIN.top + plotH / 2})">Loss J(w)</text>`;

    // Loss curve
    const samples = 180;
    const curvePoints = [];
    for (let i = 0; i <= samples; i += 1) {
      const sampleW = X_DOMAIN.min + ((X_DOMAIN.max - X_DOMAIN.min) * i) / samples;
      const sampleJ = loss(sampleW);
      curvePoints.push(`${px(sampleW).toFixed(2)},${py(clamp(sampleJ, -50, 500)).toFixed(2)}`);
    }
    content += `<polyline class="chart-line chart-line--loss" clip-path="url(#${uid}-clip)" points="${curvePoints.join(' ')}"/>`;

    // Minimum guide
    content += `<line class="guide-line guide-line--teal" x1="${px(MIN_W)}" y1="${py(MIN_J)}" x2="${px(MIN_W)}" y2="${py(0)}"/>`;
    content += `<circle class="chart-point chart-point--teal" cx="${px(MIN_W)}" cy="${py(MIN_J)}" r="4.5"/>`;
    content += `<text class="chart-annotation" x="${px(MIN_W) + 10}" y="${py(22)}">minimum: w = 2.03, J = 0.01</text>`;

    // Trajectory (visible points only)
    const visibleHistory = history.map((entry, index) => ({ ...entry, index })).filter((entry) => inView(entry.w, entry.J));
    if (visibleHistory.length > 1) {
      const trajectory = visibleHistory.map((entry) => `${px(entry.w).toFixed(2)},${py(entry.J).toFixed(2)}`).join(' ');
      content += `<polyline class="trajectory-line" clip-path="url(#${uid}-clip)" points="${trajectory}"/>`;
      visibleHistory.slice(0, -1).forEach((entry) => {
        const opacity = 0.25 + 0.45 * (entry.index / Math.max(1, history.length - 1));
        content += `<circle class="trajectory-point" cx="${px(entry.w).toFixed(2)}" cy="${py(entry.J).toFixed(2)}" r="3.3" opacity="${opacity.toFixed(2)}"/>`;
      });
    }

    // Tangent at current w
    if (inView(w, J) && Number.isFinite(grad)) {
      const delta = 0.55;
      const wA = w - delta;
      const wB = w + delta;
      const jA = J - grad * delta;
      const jB = J + grad * delta;
      content += `<line class="tangent-line" clip-path="url(#${uid}-clip)" x1="${px(wA)}" y1="${py(clamp(jA, -200, 400))}" x2="${px(wB)}" y2="${py(clamp(jB, -200, 400))}"/>`;
    }

    // Next-step preview
    const next = computeNext(w);
    if (inView(next.nextW, loss(next.nextW)) && history.length <= state.maxIterations) {
      content += `<circle class="next-point" cx="${px(next.nextW)}" cy="${py(loss(next.nextW))}" r="5"/>`;
    }

    // Current point
    if (inView(w, J)) {
      content += `<circle class="current-point-ring" cx="${px(w)}" cy="${py(J)}" r="11"/>`;
      content += `<circle class="current-point" cx="${px(w)}" cy="${py(J)}" r="6"/>`;
    } else {
      // Off-chart indicator strip
      content += `<g><rect class="chart-warning-bg" x="${MARGIN.left + 10}" y="${MARGIN.top + 10}" width="344" height="30" rx="6"/><text class="chart-warning-text" x="${MARGIN.left + 22}" y="${MARGIN.top + 30}">Point is off the chart — w or J is too large.</text></g>`;
    }

    svg.innerHTML = content;
  }

  function renderLog() {
    const rows = state.history.map((entry, index) => {
      const isLast = index === state.history.length - 1;
      const outOfRange = !Number.isFinite(entry.w) || Math.abs(entry.w) > 9999;
      return `<tr class="${isLast ? 'is-current' : ''}">
        <td>${index}</td>
        <td>${outOfRange ? '±∞' : fmt(entry.w, 4)}</td>
        <td>${Number.isFinite(entry.J) && Math.abs(entry.J) < 1e7 ? fmt(entry.J, 4) : 'large'}</td>
        <td>${Number.isFinite(entry.grad) && Math.abs(entry.grad) < 1e7 ? fmtSigned(entry.grad, 3) : 'large'}</td>
      </tr>`;
    }).join('');
    logBody.innerHTML = rows;
    logEl.scrollTop = logEl.scrollHeight;
  }

  function renderReadouts() {
    const history = state.history;
    const current = history[history.length - 1];
    const t = history.length - 1;
    const status = getStatus();

    statusEl.textContent = status.label;
    statusEl.className = `status-pill ${status.className}`;
    iterationEl.textContent = `Iteration ${t}` + (state.timer !== null ? ' · running' : '');
    wValueEl.textContent = Number.isFinite(current.w) ? fmt(current.w, 4) : '∞';
    jValueEl.textContent = Number.isFinite(current.J) ? fmt(current.J, 4) : '∞';
    gValueEl.textContent = Number.isFinite(current.grad) ? fmtSigned(current.grad, 3) : '∞';

    alphaOut.textContent = fmt(state.alpha, 3);
    w0Out.textContent = fmt(state.w0, 2);
    alphaInput.value = String(state.alpha);
    w0Input.value = String(state.w0);
    presetBtns.forEach((button) => {
      const preset = PRESETS.find((item) => item.id === button.dataset.preset);
      button.classList.toggle('is-active', Boolean(preset && Math.abs(preset.alpha - state.alpha) < 1e-9));
    });

    const next = computeNext(current.w);
    const nextJ = loss(next.nextW);
    if (!Number.isFinite(next.nextW)) {
      calcEl.innerHTML = `<div class="calc-box__label">Next update</div><div class="calc-box__line">The weight has overflowed — the learning rate is too large.</div>`;
    } else {
      calcEl.innerHTML = `
        <div class="calc-box__label">Next update</div>
        <div class="calc-box__formula">w<sub>new</sub> = w − α · J′(w)</div>
        <div class="calc-box__line">w<sub>new</sub> = ${fmt(current.w, 4)} − ${fmt(state.alpha, 3)} × (${fmtSigned(current.grad, 3)}) = <strong>${fmt(next.nextW, 4)}</strong></div>
        <div class="calc-box__meta">Predicted loss after this step: J(w<sub>new</sub>) = ${Number.isFinite(nextJ) ? fmt(nextJ, 4) : '∞'}${status.key === 'converged' ? ' · The gradient is essentially zero, so further steps change almost nothing.' : ''}</div>
      `;
    }

    const disableStepping = ['converged', 'diverged', 'diverging'].includes(status.key) || t >= state.maxIterations;
    $$('[data-action="step"], [data-action="ten"], [data-action="auto"]', root).forEach((button) => {
      button.disabled = disableStepping;
    });
    if (disableStepping) stopAuto();
  }

  function renderAll() {
    renderChart();
    renderReadouts();
    renderLog();
  }

  function stepOnce() {
    const status = getStatus();
    if (['converged', 'diverged', 'diverging'].includes(status.key) || state.history.length - 1 >= state.maxIterations) {
      stopAuto();
      return false;
    }
    const keepGoing = appendStep();
    return keepGoing;
  }

  function runSteps(count) {
    stopAuto();
    for (let i = 0; i < count; i += 1) {
      const status = getStatus();
      if (['converged', 'diverged', 'diverging'].includes(status.key) || state.history.length - 1 >= state.maxIterations) break;
      appendStep();
    }
    renderAll();
  }

  function applyAlpha(value) {
    stopAuto();
    state.alpha = clamp(Number(value), 0.001, 0.2);
    if (!Number.isFinite(state.alpha)) state.alpha = 0.06;
    resetRun();
    renderAll();
  }

  function applyInitial(value) {
    stopAuto();
    state.w0 = clamp(Number(value), -1, 5);
    if (!Number.isFinite(state.w0)) state.w0 = 0;
    resetRun();
    renderAll();
  }

  alphaInput.addEventListener('input', () => applyAlpha(alphaInput.value));
  w0Input.addEventListener('input', () => applyInitial(w0Input.value));

  presetBtns.forEach((button) => {
    button.addEventListener('click', () => {
      const preset = PRESETS.find((item) => item.id === button.dataset.preset);
      if (!preset) return;
      stopAuto();
      state.alpha = preset.alpha;
      resetRun();
      renderAll();
    });
  });

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button || button.disabled) return;
    const action = button.dataset.action;
    if (action === 'step') {
      stopAuto();
      stepOnce();
      renderAll();
    } else if (action === 'ten') {
      runSteps(10);
    } else if (action === 'auto') {
      if (state.timer !== null) {
        stopAuto();
        renderReadouts();
      } else {
        const status = getStatus();
        if (['converged', 'diverged', 'diverging'].includes(status.key)) return;
        autoBtn.textContent = 'Pause';
        autoBtn.setAttribute('aria-pressed', 'true');
        state.timer = window.setInterval(() => {
          const keepGoing = stepOnce();
          renderAll();
          if (state.timer !== null) autoBtn.textContent = 'Pause';
          if (!keepGoing) {
            stopAuto();
            renderReadouts();
          }
        }, 650);
        renderReadouts();
      }
    } else if (action === 'reset') {
      stopAuto();
      resetRun();
      renderAll();
    }
  });

  // Initial state respects defaults.
  state.w = state.w0;
  renderAll();

  return () => {
    stopAuto();
  };
}
