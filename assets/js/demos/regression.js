import { clamp, fmt, fmtFixed, $, $$ } from '../utils.js';

const INITIAL_POINTS = [
  { x: 1, y: 2.2 },
  { x: 2, y: 3.8 },
  { x: 2.5, y: 2.9 },
  { x: 3, y: 4.5 },
  { x: 4, y: 4.2 },
  { x: 5, y: 6.1 },
  { x: 6, y: 6.4 },
  { x: 7, y: 7.5 },
  { x: 8, y: 7.2 },
  { x: 9, y: 8.8 },
];

const VB = { width: 520, height: 400 };
const MARGIN = { top: 20, right: 18, bottom: 44, left: 48 };
const DOMAIN = { xMin: 0, xMax: 10, yMin: 0, yMax: 10 };
const TICKS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function round1(value) {
  return Math.round(value * 10) / 10;
}

function leastSquares(points) {
  const n = points.length;
  if (n < 2) return null;
  const meanX = points.reduce((sum, p) => sum + p.x, 0) / n;
  const meanY = points.reduce((sum, p) => sum + p.y, 0) / n;
  let numerator = 0;
  let denominator = 0;
  for (const point of points) {
    numerator += (point.x - meanX) * (point.y - meanY);
    denominator += (point.x - meanX) ** 2;
  }
  if (denominator < 1e-9) return null;
  const w = numerator / denominator;
  const b = meanY - w * meanX;
  return { w, b, mse: computeMse(points, w, b) };
}

function computeMse(points, w, b) {
  if (!points.length) return NaN;
  let sum = 0;
  for (const point of points) {
    const residual = point.y - (w * point.x + b);
    sum += residual * residual;
  }
  return sum / points.length;
}

export function mountRegression(container) {
  const uid = `reg-${Math.random().toString(36).slice(2, 8)}`;
  container.innerHTML = `
    <div class="demo demo--regression">
      <div class="demo__grid demo__grid--chart-controls">
        <div class="demo-panel demo-panel--chart">
          <div class="demo-panel__head">
            <div>
              <div class="demo-panel__eyebrow">Scatter plot</div>
              <h3>Data and current line</h3>
            </div>
            <div class="demo-legend" aria-hidden="true">
              <span><i class="legend-dot legend-dot--blue"></i>Data</span>
              <span><i class="legend-line legend-line--blue"></i>Your line</span>
              <span><i class="legend-line legend-line--teal"></i>Best fit</span>
            </div>
          </div>
          <div class="demo-svg-wrap">
            <svg class="demo-svg demo-svg--interactive" data-role="chart" viewBox="0 0 ${VB.width} ${VB.height}" role="img" aria-label="Scatter plot with ten draggable data points. Click empty space to add a point and drag points to move them."></svg>
          </div>
          <p class="demo-hint">Click empty space to add a point. Drag any point to move it. Select a point to remove it.</p>
        </div>

        <div class="demo-panel demo-panel--controls">
          <div class="demo-panel__eyebrow">Model parameters</div>
          <div class="demo-equation" data-role="equation" aria-live="polite"></div>

          <div class="control">
            <div class="control__head">
              <label for="${uid}-w">Gradient (w)</label>
              <output for="${uid}-w" data-role="w-out">1.20</output>
            </div>
            <input id="${uid}-w" class="range" type="range" min="-1" max="4" step="0.01" value="1.2" data-role="w">
          </div>

          <div class="control">
            <div class="control__head">
              <label for="${uid}-b">Intercept (b)</label>
              <output for="${uid}-b" data-role="b-out">1.00</output>
            </div>
            <input id="${uid}-b" class="range" type="range" min="-4" max="10" step="0.01" value="1" data-role="b">
          </div>

          <div class="demo-metrics">
            <div class="metric-card metric-card--primary">
              <div class="metric-card__label">Your MSE</div>
              <div class="metric-card__value" data-role="mse">0.000</div>
              <div class="metric-card__sub"><span data-role="n">10</span> data points</div>
            </div>
            <div class="metric-card">
              <div class="metric-card__label">Best-fit MSE</div>
              <div class="metric-card__value" data-role="best-mse">0.000</div>
              <div class="metric-card__sub">least squares</div>
            </div>
          </div>

          <div class="comparison" data-role="comparison"></div>

          <div class="demo-actions">
            <button type="button" class="btn btn--primary btn--sm" data-action="best">Use best fit</button>
            <button type="button" class="btn btn--outline btn--sm" data-action="remove" disabled>Remove selected</button>
            <button type="button" class="btn btn--ghost btn--sm" data-action="reset">Reset data</button>
          </div>

          <div class="check-group">
            <label class="check-control"><input type="checkbox" data-role="show-best" checked><span>Show least-squares line</span></label>
            <label class="check-control"><input type="checkbox" data-role="show-residuals" checked><span>Show residuals</span></label>
          </div>
        </div>
      </div>
    </div>
  `;

  const root = container.firstElementChild;
  const svg = $('[data-role="chart"]', root);
  const wInput = $('[data-role="w"]', root);
  const bInput = $('[data-role="b"]', root);
  const wOut = $('[data-role="w-out"]', root);
  const bOut = $('[data-role="b-out"]', root);
  const equationEl = $('[data-role="equation"]', root);
  const mseEl = $('[data-role="mse"]', root);
  const bestMseEl = $('[data-role="best-mse"]', root);
  const nEl = $('[data-role="n"]', root);
  const comparisonEl = $('[data-role="comparison"]', root);
  const removeBtn = $('[data-action="remove"]', root);
  const showBestInput = $('[data-role="show-best"]', root);
  const showResidualsInput = $('[data-role="show-residuals"]', root);

  const state = {
    points: INITIAL_POINTS.map((point) => ({ ...point })),
    w: 1.2,
    b: 0.8,
    selected: null,
    showBest: true,
    showResiduals: true,
    drag: null,
  };

  const xPix = (x) => MARGIN.left + ((x - DOMAIN.xMin) / (DOMAIN.xMax - DOMAIN.xMin)) * plotWidth();
  const yPix = (y) => MARGIN.top + ((DOMAIN.yMax - y) / (DOMAIN.yMax - DOMAIN.yMin)) * plotHeight();
  function plotWidth() {
    return VB.width - MARGIN.left - MARGIN.right;
  }
  function plotHeight() {
    return VB.height - MARGIN.top - MARGIN.bottom;
  }

  function eventToData(event) {
    const rect = svg.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * VB.width;
    const py = ((event.clientY - rect.top) / rect.height) * VB.height;
    return {
      x: DOMAIN.xMin + ((px - MARGIN.left) / plotWidth()) * (DOMAIN.xMax - DOMAIN.xMin),
      y: DOMAIN.yMin + ((MARGIN.top + plotHeight() - py) / plotHeight()) * (DOMAIN.yMax - DOMAIN.yMin),
    };
  }

  function renderChart() {
    const best = leastSquares(state.points);
    const { points, w, b, selected } = state;
    let svgContent = `
      <defs>
        <clipPath id="${uid}-clip"><rect x="${MARGIN.left}" y="${MARGIN.top}" width="${plotWidth()}" height="${plotHeight()}"/></clipPath>
      </defs>
      <rect class="chart-bg" x="0" y="0" width="${VB.width}" height="${VB.height}" rx="10"/>
      <rect class="chart-plot-bg" x="${MARGIN.left}" y="${MARGIN.top}" width="${plotWidth()}" height="${plotHeight()}"/>
    `;

    // Grid and axes
    for (const tick of TICKS) {
      const gx = xPix(tick);
      const gy = yPix(tick);
      svgContent += `<line class="chart-grid" x1="${gx}" y1="${MARGIN.top}" x2="${gx}" y2="${MARGIN.top + plotHeight()}"/>`;
      svgContent += `<line class="chart-grid" x1="${MARGIN.left}" y1="${gy}" x2="${MARGIN.left + plotWidth()}" y2="${gy}"/>`;
      if (tick % 2 === 0) {
        svgContent += `<text class="chart-tick" x="${gx}" y="${MARGIN.top + plotHeight() + 20}" text-anchor="middle">${tick}</text>`;
        svgContent += `<text class="chart-tick" x="${MARGIN.left - 10}" y="${gy + 4}" text-anchor="end">${tick}</text>`;
      }
    }
    svgContent += `<line class="chart-axis" x1="${MARGIN.left}" y1="${MARGIN.top + plotHeight()}" x2="${MARGIN.left + plotWidth()}" y2="${MARGIN.top + plotHeight()}"/>`;
    svgContent += `<line class="chart-axis" x1="${MARGIN.left}" y1="${MARGIN.top}" x2="${MARGIN.left}" y2="${MARGIN.top + plotHeight()}"/>`;
    svgContent += `<text class="chart-axis-label" x="${MARGIN.left + plotWidth() / 2}" y="${VB.height - 8}" text-anchor="middle">Input x</text>`;
    svgContent += `<text class="chart-axis-label" x="14" y="${MARGIN.top + plotHeight() / 2}" text-anchor="middle" transform="rotate(-90 14 ${MARGIN.top + plotHeight() / 2})">Output y</text>`;

    const line = (ww, bb) => {
      const y1 = ww * DOMAIN.xMin + bb;
      const y2 = ww * DOMAIN.xMax + bb;
      return `x1="${xPix(DOMAIN.xMin)}" y1="${yPix(y1)}" x2="${xPix(DOMAIN.xMax)}" y2="${yPix(y2)}"`;
    };

    // Residuals (drawn under the lines and points)
    if (state.showResiduals) {
      svgContent += '<g clip-path="url(#' + uid + '-clip)">';
      points.forEach((point) => {
        const predicted = w * point.x + b;
        if (Number.isFinite(predicted)) {
          svgContent += `<line class="residual-line" x1="${xPix(point.x)}" y1="${yPix(point.y)}" x2="${xPix(point.x)}" y2="${yPix(predicted)}"/>`;
        }
      });
      svgContent += '</g>';
    }

    // Best-fit line
    if (state.showBest && best) {
      svgContent += `<line class="chart-line chart-line--best" clip-path="url(#${uid}-clip)" ${line(best.w, best.b)}/>`;
    }

    // Current line
    svgContent += `<line class="chart-line chart-line--current" clip-path="url(#${uid}-clip)" ${line(w, b)}/>`;

    // Points
    points.forEach((point, index) => {
      const px = xPix(point.x);
      const py = yPix(point.y);
      const isSelected = selected === index;
      svgContent += `
        <g class="point-group${isSelected ? ' is-selected' : ''}" data-point-index="${index}" tabindex="-1">
          <circle class="point-hit" cx="${px}" cy="${py}" r="15"/>
          ${isSelected ? `<circle class="point-ring" cx="${px}" cy="${py}" r="11"/>` : ''}
          <circle class="data-point" cx="${px}" cy="${py}" r="${isSelected ? 6.5 : 5.5}"/>
        </g>`;
    });

    if (!points.length) {
      svgContent += `<text class="chart-empty" x="${MARGIN.left + plotWidth() / 2}" y="${MARGIN.top + plotHeight() / 2}" text-anchor="middle">No data points — click to add one</text>`;
    }

    svg.innerHTML = svgContent;
  }

  function syncSliders() {
    const wMin = Math.min(-1, Math.floor(state.w * 10) / 10 - 0.5);
    const wMax = Math.max(4, Math.ceil(state.w * 10) / 10 + 0.5);
    const bMin = Math.min(-4, Math.floor(state.b) - 1);
    const bMax = Math.max(10, Math.ceil(state.b) + 1);
    wInput.min = String(wMin);
    wInput.max = String(wMax);
    bInput.min = String(bMin);
    bInput.max = String(bMax);
    wInput.value = String(state.w);
    bInput.value = String(state.b);
    wOut.textContent = fmt(state.w, 2);
    bOut.textContent = fmt(state.b, 2);
  }

  function renderReadouts() {
    const n = state.points.length;
    const mse = computeMse(state.points, state.w, state.b);
    const best = leastSquares(state.points);
    nEl.textContent = String(n);
    equationEl.innerHTML = `ŷ = ${fmt(state.w, 2)}x ${state.b < 0 ? '−' : '+'} ${fmt(Math.abs(state.b), 2)}`;
    mseEl.textContent = n ? fmtFixed(mse, 3) : '—';
    bestMseEl.textContent = best ? fmtFixed(best.mse, 3) : '—';

    removeBtn.disabled = state.selected === null;
    removeBtn.textContent = state.selected === null ? 'Remove selected' : `Remove point ${state.selected + 1}`;

    if (!best) {
      comparisonEl.innerHTML = '<p class="comparison-empty">Add at least two points with different x-values to compute a least-squares line.</p>';
      return;
    }
    const gap = mse - best.mse;
    // Slider values are rounded to two decimals, so allow for that rounding when comparing.
    const isBest = Math.abs(state.w - best.w) < 0.011 && Math.abs(state.b - best.b) < 0.011;
    comparisonEl.innerHTML = `
      <div class="comparison__row">
        <span class="swatch swatch--current"></span>
        <div class="comparison__text">
          <strong>Your line</strong>
          <span>ŷ = ${fmt(state.w, 2)}x ${state.b < 0 ? '−' : '+'} ${fmt(Math.abs(state.b), 2)} · MSE ${fmtFixed(mse, 3)}</span>
        </div>
      </div>
      <div class="comparison__row">
        <span class="swatch swatch--best"></span>
        <div class="comparison__text">
          <strong>Least-squares line</strong>
          <span>ŷ = ${fmt(best.w, 2)}x ${best.b < 0 ? '−' : '+'} ${fmt(Math.abs(best.b), 2)} · MSE ${fmtFixed(best.mse, 3)}</span>
        </div>
      </div>
      <p class="comparison__verdict ${isBest ? 'is-best' : ''}">${isBest ? 'Your line matches the least-squares fit.' : `Your MSE is ${gap >= 0 ? '' : '−'}${fmtFixed(Math.abs(gap), 3)} ${gap >= 0 ? 'higher' : 'lower'} than the least-squares MSE.`}</p>
    `;
  }

  function renderAll() {
    syncSliders();
    renderChart();
    renderReadouts();
  }

  wInput.addEventListener('input', () => {
    state.w = Number(wInput.value);
    renderReadouts();
    renderChart();
    wOut.textContent = fmt(state.w, 2);
    bOut.textContent = fmt(state.b, 2);
  });

  bInput.addEventListener('input', () => {
    state.b = Number(bInput.value);
    renderReadouts();
    renderChart();
    bOut.textContent = fmt(state.b, 2);
    wOut.textContent = fmt(state.w, 2);
  });

  showBestInput.addEventListener('change', () => {
    state.showBest = showBestInput.checked;
    renderChart();
  });

  showResidualsInput.addEventListener('change', () => {
    state.showResiduals = showResidualsInput.checked;
    renderChart();
  });

  root.addEventListener('click', (event) => {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const action = actionButton.dataset.action;
    if (action === 'best') {
      const best = leastSquares(state.points);
      if (!best) return;
      state.w = Number(best.w.toFixed(2));
      state.b = Number(best.b.toFixed(2));
      // Using rounded slider values is intentional: the displayed parameters always match the plotted line.
      renderAll();
    } else if (action === 'remove') {
      if (state.selected === null) return;
      state.points.splice(state.selected, 1);
      state.selected = null;
      renderAll();
    } else if (action === 'reset') {
      state.points = INITIAL_POINTS.map((point) => ({ ...point }));
      state.w = 1.2;
      state.b = 0.8;
      state.selected = null;
      state.showBest = true;
      state.showResiduals = true;
      showBestInput.checked = true;
      showResidualsInput.checked = true;
      renderAll();
    }
  });

  svg.addEventListener('pointerdown', (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    const pointNode = event.target.closest('[data-point-index]');
    if (pointNode) {
      event.preventDefault();
      const index = Number(pointNode.dataset.pointIndex);
      state.selected = index;
      state.drag = { index, pointerId: event.pointerId };
      try {
        svg.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is best-effort; dragging still works while the pointer stays over the SVG.
      }
      renderAll();
      return;
    }
    // Clicking empty plot space adds a point.
    const data = eventToData(event);
    if (data.x < DOMAIN.xMin || data.x > DOMAIN.xMax || data.y < DOMAIN.yMin || data.y > DOMAIN.yMax) return;
    if (state.points.length >= 28) {
      comparisonEl.insertAdjacentHTML('beforeend', '<p class="comparison__verdict">Point limit reached (28). Remove a point before adding another.</p>');
      return;
    }
    state.points.push({ x: round1(clamp(data.x, 0, 10)), y: round1(clamp(data.y, 0, 10)) });
    state.selected = state.points.length - 1;
    renderAll();
  });

  svg.addEventListener('pointermove', (event) => {
    if (!state.drag) return;
    if (state.drag.pointerId !== undefined && event.pointerId !== undefined && state.drag.pointerId !== event.pointerId) return;
    const data = eventToData(event);
    state.points[state.drag.index] = {
      x: round1(clamp(data.x, DOMAIN.xMin, DOMAIN.xMax)),
      y: round1(clamp(data.y, DOMAIN.yMin, DOMAIN.yMax)),
    };
    renderAll();
  });

  const endDrag = (event) => {
    if (!state.drag) return;
    if (state.drag.pointerId !== undefined && event.pointerId !== undefined && state.drag.pointerId !== event.pointerId) return;
    state.drag = null;
    try {
      svg.releasePointerCapture(event.pointerId);
    } catch {
      // Ignore if capture was not set.
    }
  };
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  renderAll();

  return () => {
    // All listeners were attached to elements inside `container`, which is discarded on unmount.
  };
}
