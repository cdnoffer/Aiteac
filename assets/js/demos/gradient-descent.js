import { clamp, fmt, fmtFixed, fmtSigned, $, $$ } from '../utils.js';

// Four examples: x = 1,2,3,4; y = 2.1,3.9,6.2,8.1. Model y_hat = w*x.
// J(w) = 7.5 w^2 - 30.45 w + 30.9175; J'(w) = 15 w - 30.45; minimum at w = 2.03.
const MIN_W = 2.03;
const MIN_J = 0.01075;
const DATA_POINTS = [
  [1, 2.1],
  [2, 3.9],
  [3, 6.2],
  [4, 8.1],
];

function loss(w) {
  return 7.5 * w * w - 30.45 * w + 30.9175;
}

function gradient(w) {
  return 15 * w - 30.45;
}

const VB = { width: 640, height: 470 };
const MARGIN = { top: 26, right: 28, bottom: 54, left: 62 };
const X_DOMAIN = { min: -1.2, max: 5.2 };
const Y_DOMAIN = { min: 0, max: 80 };

const DV = { width: 640, height: 176 };
const DM = { top: 14, right: 24, bottom: 30, left: 46 };
const DX = { min: -0.2, max: 5.4 };
const DY = { min: -1.2, max: 11.5 };

const PRESETS = [
  { id: 'small', label: 'Too small', alpha: 0.005 },
  { id: 'balanced', label: 'Balanced', alpha: 0.06 },
  { id: 'large', label: 'Too large', alpha: 0.14 },
];

const MAX_ITERATIONS = 180;
const AUTO_STEP_MS = 1200;
const AUTO_HOLD_MS = 180;
const SVG_NS = 'http://www.w3.org/2000/svg';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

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
          <p class="demo-hint">The tangent line shows the slope at the current weight. Gradient descent steps in the opposite direction. Auto-run animates one step every 1.2 seconds so the descent is easy to follow.</p>

          <div class="gd-data">
            <div class="gd-data__head">
              <span class="demo-panel__eyebrow">The training data behind the loss</span>
              <span class="gd-data__model" data-role="model-line">Model: ŷ = 0.00x</span>
            </div>
            <svg class="demo-svg gd-data__svg" data-role="data-chart" viewBox="0 0 ${DV.width} ${DV.height}" role="img" aria-label="Scatter plot of four training points with the current fitted line y equals w times x"></svg>
            <p class="demo-hint">Each dot is one of the four training examples. The teal line is the current model ŷ = wx; as w changes, the line rotates around the origin.</p>
          </div>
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
  const dataSvg = $('[data-role="data-chart"]', root);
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
  const modelLineEl = $('[data-role="model-line"]', root);
  const autoBtn = $('[data-action="auto"]', root);
  const stepBtn = $('[data-action="step"]', root);
  const tenBtn = $('[data-action="ten"]', root);
  const presetBtns = $$('[data-preset]', root);

  const state = {
    alpha: 0.06,
    w0: 0,
    w: 0,
    displayW: 0,
    history: [{ w: 0, J: loss(0), grad: gradient(0) }],
    anim: null,
  };

  const plotW = VB.width - MARGIN.left - MARGIN.right;
  const plotH = VB.height - MARGIN.top - MARGIN.bottom;
  const px = (w) => MARGIN.left + ((w - X_DOMAIN.min) / (X_DOMAIN.max - X_DOMAIN.min)) * plotW;
  const py = (j) => MARGIN.top + ((Y_DOMAIN.max - j) / (Y_DOMAIN.max - Y_DOMAIN.min)) * plotH;

  const dPlotW = DV.width - DM.left - DM.right;
  const dPlotH = DV.height - DM.top - DM.bottom;
  const dpx = (x) => DM.left + ((x - DX.min) / (DX.max - DX.min)) * dPlotW;
  const dpy = (y) => DM.top + ((DY.max - y) / (DY.max - DY.min)) * dPlotH;

  function inView(w, j) {
    return Number.isFinite(w) && Number.isFinite(j) && w >= X_DOMAIN.min && w <= X_DOMAIN.max && j >= Y_DOMAIN.min && j <= Y_DOMAIN.max;
  }

  function statusFor(history) {
    const t = history.length - 1;
    const current = history[t];
    if (t === 0) return { key: 'idle', label: 'Ready', className: 'status-pill--idle' };
    if (!Number.isFinite(current.w) || !Number.isFinite(current.J) || Math.abs(current.w) > 25 || Math.abs(current.J) > 5000 || !inView(current.w, current.J)) {
      return { key: 'diverged', label: 'Diverged', className: 'status-pill--bad' };
    }
    const stepSize = t >= 1 ? Math.abs(current.w - history[t - 1].w) : 0;
    if (Math.abs(current.grad) < 0.002 || stepSize < 0.00005) {
      return { key: 'converged', label: 'Converged', className: 'status-pill--ok' };
    }
    if (t >= 3 && current.J > history[t - 1].J && history[t - 1].J > history[t - 2].J && history[t - 2].J > history[t - 3].J) {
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

  function getStatus() {
    return statusFor(state.history);
  }

  function isTerminal(status) {
    // “Diverging” is a warning, not a stopping point: auto-run continues until
    // the point actually leaves the chart (“Diverged”) so students see it vanish.
    return ['converged', 'diverged'].includes(status.key);
  }

  function computeNext(w) {
    const grad = gradient(w);
    return { grad, nextW: w - state.alpha * grad };
  }

  // ---------------------------------------------------------------------------
  // Main loss chart: static layer built once, then only the dynamic elements
  // (current point, tangent, next-step preview) are updated each frame.
  // ---------------------------------------------------------------------------
  let dynamic = {};

  function buildChart() {
    const curve = [];
    const samples = 220;
    for (let i = 0; i <= samples; i += 1) {
      const sampleW = X_DOMAIN.min + ((X_DOMAIN.max - X_DOMAIN.min) * i) / samples;
      curve.push(`${px(sampleW).toFixed(2)},${py(clamp(loss(sampleW), -50, 500)).toFixed(2)}`);
    }

    let content = `
      <defs>
        <clipPath id="${uid}-clip"><rect x="${MARGIN.left}" y="${MARGIN.top}" width="${plotW}" height="${plotH}"/></clipPath>
      </defs>
      <rect class="chart-bg" x="0" y="0" width="${VB.width}" height="${VB.height}" rx="12"/>
      <rect class="chart-plot-bg" x="${MARGIN.left}" y="${MARGIN.top}" width="${plotW}" height="${plotH}" rx="6"/>
    `;
    for (let tick = -1; tick <= 5; tick += 1) {
      const gx = px(tick);
      content += `<line class="chart-grid" x1="${gx.toFixed(1)}" y1="${MARGIN.top}" x2="${gx.toFixed(1)}" y2="${MARGIN.top + plotH}"/>`;
      content += `<text class="chart-tick" x="${gx.toFixed(1)}" y="${MARGIN.top + plotH + 22}" text-anchor="middle">${tick}</text>`;
    }
    for (let tick = 0; tick <= 80; tick += 10) {
      const gy = py(tick);
      content += `<line class="chart-grid" x1="${MARGIN.left}" y1="${gy.toFixed(1)}" x2="${MARGIN.left + plotW}" y2="${gy.toFixed(1)}"/>`;
      if (tick % 20 === 0) {
        content += `<text class="chart-tick" x="${MARGIN.left - 11}" y="${(gy + 5).toFixed(1)}" text-anchor="end">${tick}</text>`;
      }
    }
    content += `<line class="chart-axis" x1="${MARGIN.left}" y1="${MARGIN.top + plotH}" x2="${MARGIN.left + plotW}" y2="${MARGIN.top + plotH}"/>`;
    content += `<line class="chart-axis" x1="${MARGIN.left}" y1="${MARGIN.top}" x2="${MARGIN.left}" y2="${MARGIN.top + plotH}"/>`;
    content += `<text class="chart-axis-label" x="${MARGIN.left + plotW / 2}" y="${VB.height - 10}" text-anchor="middle">Weight w</text>`;
    content += `<text class="chart-axis-label" x="17" y="${MARGIN.top + plotH / 2}" text-anchor="middle" transform="rotate(-90 17 ${MARGIN.top + plotH / 2})">Loss J(w)</text>`;
    content += `<polyline class="chart-line chart-line--loss" clip-path="url(#${uid}-clip)" points="${curve.join(' ')}"/>`;
    content += `<line class="guide-line guide-line--teal" x1="${px(MIN_W).toFixed(1)}" y1="${py(MIN_J).toFixed(1)}" x2="${px(MIN_W).toFixed(1)}" y2="${py(0).toFixed(1)}"/>`;
    content += `<circle class="chart-point chart-point--teal" cx="${px(MIN_W).toFixed(1)}" cy="${py(MIN_J).toFixed(1)}" r="5"/>`;
    content += `<text class="chart-annotation" x="${(px(MIN_W) + 12).toFixed(1)}" y="${py(26).toFixed(1)}">minimum: w = 2.03, J = 0.01</text>`;
    content += `<g data-role="history-layer"></g>`;
    content += `<polyline class="trajectory-line" data-role="trajectory" clip-path="url(#${uid}-clip)" points=""/>`;
    content += `<line class="tangent-line" data-role="tangent" clip-path="url(#${uid}-clip)"/>`;
    content += `<circle class="next-point" data-role="next-point" r="7.5"/>`;
    content += `<circle class="current-point-ring" data-role="ring" r="16"/>`;
    content += `<circle class="current-point" data-role="point" r="8.5"/>`;
    content += `<g data-role="warning" style="display:none">
        <rect class="chart-warning-bg" x="${(MARGIN.left + (plotW - 370) / 2).toFixed(1)}" y="${MARGIN.top + 14}" width="370" height="38" rx="8"/>
        <text class="chart-warning-text" x="${(MARGIN.left + plotW / 2).toFixed(1)}" y="${MARGIN.top + 38}" text-anchor="middle">Point is off the chart — w or J is too large.</text>
      </g>`;

    svg.innerHTML = content;
    dynamic = {
      historyLayer: $('[data-role="history-layer"]', svg),
      trajectory: $('[data-role="trajectory"]', svg),
      tangent: $('[data-role="tangent"]', svg),
      nextPoint: $('[data-role="next-point"]', svg),
      ring: $('[data-role="ring"]', svg),
      point: $('[data-role="point"]', svg),
      warning: $('[data-role="warning"]', svg),
    };
  }

  function buildDataChart() {
    let content = `
      <defs><clipPath id="${uid}-dclip"><rect x="${DM.left}" y="${DM.top}" width="${dPlotW}" height="${dPlotH}"/></clipPath></defs>
      <rect class="chart-bg" x="0" y="0" width="${DV.width}" height="${DV.height}" rx="10"/>
      <rect class="chart-plot-bg" x="${DM.left}" y="${DM.top}" width="${dPlotW}" height="${dPlotH}" rx="5"/>
    `;
    for (let tick = 1; tick <= 4; tick += 1) {
      const gx = dpx(tick);
      content += `<line class="chart-grid" x1="${gx.toFixed(1)}" y1="${DM.top}" x2="${gx.toFixed(1)}" y2="${DM.top + dPlotH}"/>`;
      content += `<text class="chart-tick" x="${gx.toFixed(1)}" y="${DM.top + dPlotH + 20}" text-anchor="middle">${tick}</text>`;
    }
    for (let tick = 2; tick <= 10; tick += 2) {
      const gy = dpy(tick);
      content += `<line class="chart-grid" x1="${DM.left}" y1="${gy.toFixed(1)}" x2="${DM.left + dPlotW}" y2="${gy.toFixed(1)}"/>`;
      content += `<text class="chart-tick" x="${DM.left - 9}" y="${(gy + 4.5).toFixed(1)}" text-anchor="end">${tick}</text>`;
    }
    content += `<line class="chart-axis" x1="${DM.left}" y1="${dpy(0).toFixed(1)}" x2="${DM.left + dPlotW}" y2="${dpy(0).toFixed(1)}"/>`;
    content += `<line class="chart-axis" x1="${dpx(0).toFixed(1)}" y1="${DM.top}" x2="${dpx(0).toFixed(1)}" y2="${DM.top + dPlotH}"/>`;
    content += `<text class="chart-axis-label" x="${DM.left + dPlotW / 2}" y="${DV.height - 7}" text-anchor="middle">Input x</text>`;
    content += `<text class="chart-axis-label" x="14" y="${DM.top + dPlotH / 2}" text-anchor="middle" transform="rotate(-90 14 ${DM.top + dPlotH / 2})">Output y</text>`;
    content += `<line class="gd-fit-line" data-role="data-line" clip-path="url(#${uid}-dclip)" x1="${dpx(0).toFixed(1)}" y1="${dpy(0).toFixed(1)}" x2="${dpx(DX.max).toFixed(1)}" y2="${dpy(0).toFixed(1)}"/>`;
    DATA_POINTS.forEach(([x, y]) => {
      content += `<circle class="gd-point" cx="${dpx(x).toFixed(1)}" cy="${dpy(y).toFixed(1)}" r="7.5"><title>Training example: x = ${x}, y = ${y}</title></circle>`;
    });
    dataSvg.innerHTML = content;
    dynamic.dataLine = $('[data-role="data-line"]', dataSvg);
  }

  function updateTrajectory() {
    const visible = state.history
      .map((entry, index) => ({ ...entry, index }))
      .filter((entry) => inView(entry.w, entry.J));
    if (visible.length > 1) {
      dynamic.trajectory.setAttribute('points', visible.map((entry) => `${px(entry.w).toFixed(2)},${py(clamp(entry.J, Y_DOMAIN.min, Y_DOMAIN.max)).toFixed(2)}`).join(' '));
    } else {
      dynamic.trajectory.setAttribute('points', '');
    }
  }

  function addHistoryPoint(entry, index) {
    if (!dynamic.historyLayer || !inView(entry.w, entry.J)) return;
    const dot = document.createElementNS(SVG_NS, 'circle');
    dot.setAttribute('class', 'trajectory-point');
    dot.setAttribute('cx', px(entry.w).toFixed(2));
    dot.setAttribute('cy', py(entry.J).toFixed(2));
    dot.setAttribute('r', '5');
    dot.setAttribute('opacity', (0.3 + 0.5 * Math.min(1, index / 10)).toFixed(2));
    dynamic.historyLayer.appendChild(dot);
  }

  // Update everything that depends on the currently displayed weight w.
  function paintFrame(w) {
    const j = loss(w);
    const grad = gradient(w);

    wValueEl.textContent = Number.isFinite(w) ? fmt(w, 4) : '∞';
    jValueEl.textContent = Number.isFinite(j) ? fmt(j, 4) : '∞';
    gValueEl.textContent = Number.isFinite(grad) ? fmtSigned(grad, 3) : '∞';

    // Loss chart dynamic layer
    const visible = inView(w, j) && Number.isFinite(grad);
    if (visible) {
      const cx = px(w).toFixed(2);
      const cy = py(j).toFixed(2);
      dynamic.point.setAttribute('cx', cx);
      dynamic.point.setAttribute('cy', cy);
      dynamic.point.style.display = '';
      dynamic.ring.setAttribute('cx', cx);
      dynamic.ring.setAttribute('cy', cy);
      dynamic.ring.style.display = '';
      const delta = 0.55;
      const jA = j - grad * delta;
      const jB = j + grad * delta;
      dynamic.tangent.setAttribute('x1', px(w - delta).toFixed(2));
      dynamic.tangent.setAttribute('y1', py(clamp(jA, -200, 400)).toFixed(2));
      dynamic.tangent.setAttribute('x2', px(w + delta).toFixed(2));
      dynamic.tangent.setAttribute('y2', py(clamp(jB, -200, 400)).toFixed(2));
      dynamic.tangent.style.display = '';
      dynamic.warning.style.display = 'none';
    } else {
      dynamic.point.style.display = 'none';
      dynamic.ring.style.display = 'none';
      dynamic.tangent.style.display = 'none';
      dynamic.warning.style.display = '';
    }

    // Next-step preview from the last completed state.
    const next = computeNext(state.w);
    if (inView(next.nextW, loss(next.nextW)) && state.history.length - 1 < MAX_ITERATIONS) {
      dynamic.nextPoint.setAttribute('cx', px(next.nextW).toFixed(2));
      dynamic.nextPoint.setAttribute('cy', py(loss(next.nextW)).toFixed(2));
      dynamic.nextPoint.style.display = '';
    } else {
      dynamic.nextPoint.style.display = 'none';
    }

    // Training data chart
    if (dynamic.dataLine) {
      dynamic.dataLine.setAttribute('x2', dpx(DX.max).toFixed(2));
      dynamic.dataLine.setAttribute('y2', dpy(clamp(w * DX.max, -40, 60)).toFixed(2));
    }
    modelLineEl.textContent = `Model: ŷ = ${Number.isFinite(w) ? fmt(w, 2) : '∞'}x`;
  }

  // ---------------------------------------------------------------------------
  // Iteration log (append-only so animation stays smooth)
  // ---------------------------------------------------------------------------
  function appendLogRow(entry, index) {
    const previous = logBody.querySelector('tr.is-current');
    if (previous) previous.classList.remove('is-current');
    const outOfRange = !Number.isFinite(entry.w) || Math.abs(entry.w) > 9999;
    const row = document.createElement('tr');
    row.className = 'is-current';
    row.innerHTML = `<td>${index}</td>
      <td>${outOfRange ? '±∞' : fmt(entry.w, 4)}</td>
      <td>${Number.isFinite(entry.J) && Math.abs(entry.J) < 1e7 ? fmt(entry.J, 4) : 'large'}</td>
      <td>${Number.isFinite(entry.grad) && Math.abs(entry.grad) < 1e7 ? fmtSigned(entry.grad, 3) : 'large'}</td>`;
    logBody.appendChild(row);
    while (logBody.children.length > 260) logBody.removeChild(logBody.firstElementChild);
    logEl.scrollTop = logEl.scrollHeight;
  }

  function resetLog() {
    logBody.innerHTML = '';
    state.history.forEach((entry, index) => appendLogRow(entry, index));
  }

  // ---------------------------------------------------------------------------
  // Readouts and controls
  // ---------------------------------------------------------------------------
  function renderControls() {
    const current = state.history[state.history.length - 1];
    const t = state.history.length - 1;
    const busy = Boolean(state.anim);
    const status = getStatus();
    const terminal = isTerminal(status);
    const atMax = t >= MAX_ITERATIONS;

    if (busy) {
      statusEl.textContent = 'Descending';
      statusEl.className = 'status-pill status-pill--progress';
      iterationEl.textContent = `Iteration ${t} → ${t + 1} · running`;
    } else {
      statusEl.textContent = status.label;
      statusEl.className = `status-pill ${status.className}`;
      iterationEl.textContent = `Iteration ${t}`;
    }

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

    const disableStepping = terminal || atMax;
    stepBtn.disabled = disableStepping || busy;
    tenBtn.disabled = disableStepping || busy;
    autoBtn.disabled = disableStepping;
    autoBtn.textContent = busy ? 'Pause' : 'Auto-run';
    autoBtn.setAttribute('aria-pressed', busy ? 'true' : 'false');
  }

  // ---------------------------------------------------------------------------
  // Stepping and animation
  // ---------------------------------------------------------------------------
  function stopAuto() {
    if (state.anim) {
      window.cancelAnimationFrame(state.anim.rafId);
      state.anim = null;
    }
    state.displayW = state.w;
    paintFrame(state.displayW);
    renderControls();
  }

  function appendStep() {
    const current = state.history[state.history.length - 1];
    if (state.history.length - 1 >= MAX_ITERATIONS) return false;
    const { nextW } = computeNext(current.w);
    const entry = { w: nextW, J: loss(nextW), grad: gradient(nextW) };
    state.w = nextW;
    state.history.push(entry);
    addHistoryPoint(entry, state.history.length - 1);
    appendLogRow(entry, state.history.length - 1);
    updateTrajectory();
    return true;
  }

  function resetRun() {
    stopAuto();
    state.w = state.w0;
    state.displayW = state.w;
    state.history = [{ w: state.w, J: loss(state.w), grad: gradient(state.w) }];
    if (dynamic.historyLayer) dynamic.historyLayer.innerHTML = '';
    updateTrajectory();
    resetLog();
    paintFrame(state.displayW);
    renderControls();
  }

  function stepAction() {
    stopAuto();
    const status = getStatus();
    if (isTerminal(status) || state.history.length - 1 >= MAX_ITERATIONS) return;
    appendStep();
    state.displayW = state.w;
    paintFrame(state.displayW);
    renderControls();
  }

  function runSteps(count) {
    stopAuto();
    for (let i = 0; i < count; i += 1) {
      const status = getStatus();
      if (isTerminal(status) || state.history.length - 1 >= MAX_ITERATIONS) break;
      appendStep();
    }
    state.displayW = state.w;
    paintFrame(state.displayW);
    renderControls();
  }

  function prepareNextMove(now) {
    const current = state.history[state.history.length - 1];
    const { nextW } = computeNext(current.w);
    if (!Number.isFinite(nextW) || Math.abs(nextW) > 1e6) {
      // Extreme divergence: record it immediately and stop.
      appendStep();
      state.displayW = state.w;
      paintFrame(state.displayW);
      stopAuto();
      return false;
    }
    state.anim.fromW = state.w;
    state.anim.toW = nextW;
    state.anim.startTime = now;
    state.anim.phase = 'move';
    renderControls();
    return true;
  }

  function autoFrame(now) {
    if (!state.anim) return;
    if (state.anim.phase === 'hold') {
      if (now >= state.anim.holdUntil) {
        const ok = prepareNextMove(now);
        if (!ok) return;
      }
    } else if (state.anim.phase === 'move') {
      const t = clamp((now - state.anim.startTime) / AUTO_STEP_MS, 0, 1);
      const eased = easeInOutCubic(t);
      const w = state.anim.fromW + (state.anim.toW - state.anim.fromW) * eased;
      state.displayW = w;
      paintFrame(w);
      if (t >= 1) {
        appendStep();
        state.displayW = state.w;
        paintFrame(state.displayW);
        const status = getStatus();
        if (isTerminal(status) || state.history.length - 1 >= MAX_ITERATIONS) {
          stopAuto();
          return;
        }
        state.anim.phase = 'hold';
        state.anim.holdUntil = now + AUTO_HOLD_MS;
        renderControls();
      }
    }
    if (state.anim) state.anim.rafId = window.requestAnimationFrame(autoFrame);
  }

  function startAuto() {
    if (state.anim) return;
    const status = getStatus();
    if (isTerminal(status) || state.history.length - 1 >= MAX_ITERATIONS) return;
    state.anim = { rafId: null, phase: 'move', fromW: state.w, toW: state.w, startTime: 0, holdUntil: 0 };
    const ok = prepareNextMove(performance.now());
    if (!ok) return;
    state.anim.rafId = window.requestAnimationFrame(autoFrame);
  }

  function applyAlpha(value) {
    stopAuto();
    state.alpha = clamp(Number(value), 0.001, 0.2);
    if (!Number.isFinite(state.alpha)) state.alpha = 0.06;
    resetRun();
  }

  function applyInitial(value) {
    stopAuto();
    state.w0 = clamp(Number(value), -1, 5);
    if (!Number.isFinite(state.w0)) state.w0 = 0;
    resetRun();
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
    });
  });

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button || button.disabled) return;
    const action = button.dataset.action;
    if (action === 'step') {
      stepAction();
    } else if (action === 'ten') {
      runSteps(10);
    } else if (action === 'auto') {
      if (state.anim) {
        stopAuto();
      } else {
        startAuto();
      }
    } else if (action === 'reset') {
      stopAuto();
      resetRun();
    }
  });

  buildChart();
  buildDataChart();
  state.w = state.w0;
  state.displayW = state.w;
  state.history = [{ w: state.w, J: loss(state.w), grad: gradient(state.w) }];
  addHistoryPoint(state.history[0], 0);
  updateTrajectory();
  resetLog();
  paintFrame(state.displayW);
  renderControls();

  return () => {
    if (state.anim) {
      window.cancelAnimationFrame(state.anim.rafId);
      state.anim = null;
    }
  };
}
