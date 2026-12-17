import { clamp, fmt, $ } from '../utils.js';

const VB = { width: 520, height: 400 };
const MARGIN = { top: 18, right: 18, bottom: 42, left: 46 };
const DOMAIN = { min: -6, max: 6 };
const TICKS = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];

const PRESETS = [
  { label: 'Rising', m: 2, c: 1, x: 2 },
  { label: 'Falling', m: -1.5, c: 3, x: 2 },
  { label: 'Flat', m: 0, c: 2, x: 4 },
];

function formatLine(m, c) {
  const mPart = m === 1 ? 'x' : m === -1 ? '−x' : `${fmt(m, 1)}x`.replace('-', '−');
  if (Math.abs(c) < 1e-9) return `y = ${mPart}`;
  return `y = ${mPart} ${c < 0 ? '−' : '+'} ${fmt(Math.abs(c), 1)}`;
}

export function mountCoordinatePlane(container) {
  const uid = `coord-${Math.random().toString(36).slice(2, 8)}`;
  container.innerHTML = `
    <div class="demo demo--coordinate">
      <div class="demo__grid demo__grid--chart-controls">
        <div class="demo-panel demo-panel--chart">
          <div class="demo-panel__head">
            <div>
              <div class="demo-panel__eyebrow">Coordinate plane</div>
              <h3>Graph of <span data-role="eq-short">y = 2x + 1</span></h3>
            </div>
            <div class="demo-legend" aria-hidden="true">
              <span><i class="legend-line legend-line--blue"></i>Line</span>
              <span><i class="legend-dot legend-dot--teal"></i>Intercept</span>
              <span><i class="legend-dot legend-dot--purple"></i>Point at x</span>
            </div>
          </div>
          <div class="demo-svg-wrap">
            <svg class="demo-svg" data-role="chart" viewBox="0 0 ${VB.width} ${VB.height}" role="img" aria-label="Graph of a straight line on a coordinate plane"></svg>
          </div>
          <p class="demo-hint">Drag the sliders to change the gradient and intercept. Enter any x value to place a point on the line.</p>
        </div>

        <div class="demo-panel demo-panel--controls">
          <div class="demo-panel__eyebrow">Equation</div>
          <div class="demo-equation" data-role="equation">y = 2x + 1</div>

          <div class="control">
            <div class="control__head">
              <label for="${uid}-m">Gradient (m)</label>
              <output for="${uid}-m" data-role="m-out">2.0</output>
            </div>
            <input id="${uid}-m" class="range" type="range" min="-5" max="5" step="0.1" value="2" data-role="m">
          </div>

          <div class="control">
            <div class="control__head">
              <label for="${uid}-c">Intercept (c)</label>
              <output for="${uid}-c" data-role="c-out">1.0</output>
            </div>
            <input id="${uid}-c" class="range" type="range" min="-5" max="5" step="0.1" value="1" data-role="c">
          </div>

          <div class="control">
            <div class="control__head">
              <label for="${uid}-x">Input x</label>
              <span class="control__inline">
                <input id="${uid}-x-num" class="number-input" type="number" min="-10" max="10" step="0.1" value="2" data-role="x-num" aria-label="Enter a value for x">
              </span>
            </div>
            <input id="${uid}-x" class="range" type="range" min="-6" max="6" step="0.1" value="2" data-role="x">
          </div>

          <div class="calc-box" data-role="calculation"></div>

          <div class="demo-actions">
            <span class="demo-actions__label">Try a preset:</span>
            ${PRESETS.map((preset) => `<button type="button" class="chip-btn" data-preset="${preset.label}">${preset.label}</button>`).join('')}
            <button type="button" class="btn btn--ghost btn--sm" data-action="reset">Reset</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const root = container.firstElementChild;
  const svg = $('[data-role="chart"]', root);
  const mInput = $('[data-role="m"]', root);
  const cInput = $('[data-role="c"]', root);
  const xInput = $('[data-role="x"]', root);
  const xNum = $('[data-role="x-num"]', root);
  const eqEl = $('[data-role="equation"]', root);
  const eqShort = $('[data-role="eq-short"]', root);
  const calcEl = $('[data-role="calculation"]', root);

  const state = { m: 2, c: 1, x: 2 };

  const plotW = VB.width - MARGIN.left - MARGIN.right;
  const plotH = VB.height - MARGIN.top - MARGIN.bottom;
  const px = (x) => MARGIN.left + ((x - DOMAIN.min) / (DOMAIN.max - DOMAIN.min)) * plotW;
  const py = (y) => MARGIN.top + ((DOMAIN.max - y) / (DOMAIN.max - DOMAIN.min)) * plotH;

  function renderChart() {
    const { m, c, x } = state;
    const y = m * x + c;
    let content = `
      <defs><clipPath id="${uid}-clip"><rect x="${MARGIN.left}" y="${MARGIN.top}" width="${plotW}" height="${plotH}"/></clipPath></defs>
      <rect class="chart-bg" x="0" y="0" width="${VB.width}" height="${VB.height}" rx="10"/>
      <rect class="chart-plot-bg" x="${MARGIN.left}" y="${MARGIN.top}" width="${plotW}" height="${plotH}"/>
    `;
    for (const tick of TICKS) {
      const gx = px(tick);
      const gy = py(tick);
      content += `<line class="chart-grid" x1="${gx}" y1="${MARGIN.top}" x2="${gx}" y2="${MARGIN.top + plotH}"/>`;
      content += `<line class="chart-grid" x1="${MARGIN.left}" y1="${gy}" x2="${MARGIN.left + plotW}" y2="${gy}"/>`;
      if (tick % 2 === 0) {
        content += `<text class="chart-tick" x="${gx}" y="${MARGIN.top + plotH + 19}" text-anchor="middle">${tick}</text>`;
        content += `<text class="chart-tick" x="${MARGIN.left - 9}" y="${gy + 4}" text-anchor="end">${tick}</text>`;
      }
    }
    // Axes through the origin
    content += `<line class="chart-axis" x1="${MARGIN.left}" y1="${py(0)}" x2="${MARGIN.left + plotW}" y2="${py(0)}"/>`;
    content += `<line class="chart-axis" x1="${px(0)}" y1="${MARGIN.top}" x2="${px(0)}" y2="${MARGIN.top + plotH}"/>`;
    content += `<text class="chart-axis-label" x="${MARGIN.left + plotW - 4}" y="${py(0) - 8}" text-anchor="end">x</text>`;
    content += `<text class="chart-axis-label" x="${px(0) + 9}" y="${MARGIN.top + 12}">y</text>`;

    // Line: compute at domain edges, clip to plot.
    const yLeft = m * DOMAIN.min + c;
    const yRight = m * DOMAIN.max + c;
    content += `<line class="chart-line chart-line--current" clip-path="url(#${uid}-clip)" x1="${px(DOMAIN.min)}" y1="${py(yLeft)}" x2="${px(DOMAIN.max)}" y2="${py(yRight)}"/>`;

    // Intercept
    if (c >= DOMAIN.min && c <= DOMAIN.max) {
      content += `<circle class="chart-point chart-point--teal" cx="${px(0)}" cy="${py(c)}" r="5.5"/><text class="chart-annotation" x="${px(0) + 10}" y="${py(c) - 9}">(0, ${fmt(c, 1)})</text>`;
    }

    // Point at x
    if (x >= DOMAIN.min && x <= DOMAIN.max && y >= DOMAIN.min && y <= DOMAIN.max) {
      content += `<line class="guide-line" x1="${px(x)}" y1="${py(y)}" x2="${px(x)}" y2="${py(0)}"/>`;
      content += `<line class="guide-line" x1="${px(x)}" y1="${py(y)}" x2="${px(0)}" y2="${py(y)}"/>`;
      content += `<circle class="chart-point chart-point--purple" cx="${px(x)}" cy="${py(y)}" r="6.5"/>`;
      content += `<text class="chart-annotation chart-annotation--strong" x="${px(x) + 11}" y="${py(y) - 10}">(${fmt(x, 1)}, ${fmt(y, 1)})</text>`;
    } else {
      content += `<text class="chart-annotation" x="${MARGIN.left + plotW - 10}" y="${MARGIN.top + 24}" text-anchor="end">The point is outside the viewing window</text>`;
    }
    svg.innerHTML = content;
  }

  function renderReadouts() {
    const { m, c, x } = state;
    const y = m * x + c;
    const eq = formatLine(m, c);
    eqEl.textContent = eq;
    eqShort.textContent = eq;
    mInput.value = String(m);
    cInput.value = String(c);
    xInput.value = String(clamp(x, -6, 6));
    xNum.value = String(Number(x.toFixed(2)));
    $('[data-role="m-out"]', root).textContent = fmt(m, 1);
    $('[data-role="c-out"]', root).textContent = fmt(c, 1);
    const mTerm = m < 0 ? `(${fmt(m, 1)})` : fmt(m, 1);
    const cTerm = c < 0 ? `(${fmt(c, 1)})` : fmt(c, 1);
    calcEl.innerHTML = `
      <div class="calc-box__label">Calculation for x = ${fmt(x, 2)}</div>
      <div class="calc-box__formula">y = m · x + c</div>
      <div class="calc-box__line">y = ${mTerm} · ${fmt(x, 2)} + ${cTerm}</div>
      <div class="calc-box__result">y = <strong>${fmt(y, 2)}</strong></div>
      <div class="calc-box__meta">${m > 0 ? 'Increasing x raises y.' : m < 0 ? 'Increasing x lowers y.' : 'y stays the same for every x.'}</div>
    `;
  }

  function renderAll() {
    renderChart();
    renderReadouts();
  }

  function setState(next) {
    state.m = clamp(Number(next.m), -5, 5);
    state.c = clamp(Number(next.c), -5, 5);
    state.x = clamp(Number(next.x), -10, 10);
    if (!Number.isFinite(state.m)) state.m = 0;
    if (!Number.isFinite(state.c)) state.c = 0;
    if (!Number.isFinite(state.x)) state.x = 0;
    renderAll();
  }

  mInput.addEventListener('input', () => setState({ ...state, m: Number(mInput.value) }));
  cInput.addEventListener('input', () => setState({ ...state, c: Number(cInput.value) }));
  xInput.addEventListener('input', () => setState({ ...state, x: Number(xInput.value) }));
  xNum.addEventListener('input', () => {
    if (xNum.value === '' || xNum.value === '-') return;
    const value = Number(xNum.value);
    if (Number.isFinite(value)) {
      state.x = clamp(value, -10, 10);
      renderAll();
    }
  });
  xNum.addEventListener('blur', () => {
    if (xNum.value === '' || !Number.isFinite(Number(xNum.value))) {
      xNum.value = String(state.x);
    }
  });

  root.addEventListener('click', (event) => {
    const presetButton = event.target.closest('[data-preset]');
    if (presetButton) {
      const preset = PRESETS.find((item) => item.label === presetButton.dataset.preset);
      if (preset) setState(preset);
      return;
    }
    if (event.target.closest('[data-action="reset"]')) {
      setState({ m: 2, c: 1, x: 2 });
    }
  });

  renderAll();
  return () => {};
}
