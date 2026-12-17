import { clamp, fmtFixed, $ } from '../utils.js';

// Deterministic train/test data (scaled x in [-1, 1]). A fixed seed was used to
// generate noisy samples from a smooth curve so the bias–variance pattern is clear.
const TRAIN = [
  [-0.9, -0.77], [-0.7, -1.065], [-0.5, -1.077], [-0.3, -1.038], [-0.1, -0.126],
  [0.1, 0.519], [0.3, 0.45], [0.5, 1.125], [0.7, 0.631], [0.9, 0.388],
];
const TEST = [
  [-0.98, -0.214], [-0.865, -0.819], [-0.749, -0.948], [-0.634, -1.064], [-0.519, -0.967],
  [-0.404, -0.797], [-0.288, -0.794], [-0.173, -0.48], [-0.058, -0.043], [0.058, 0.09],
  [0.173, 0.203], [0.288, 0.882], [0.404, 1.087], [0.519, 0.655], [0.634, 0.825],
  [0.749, 0.587], [0.865, 0.712], [0.98, 0.1],
];

const VB = { width: 520, height: 400 };
const MARGIN = { top: 20, right: 20, bottom: 44, left: 50 };
const X_DOMAIN = { min: -1.12, max: 1.12 };
const Y_DOMAIN = { min: -4.2, max: 4.6 };
const DEGREES = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const DEFAULT_DEGREE = 1;

// Chebyshev basis T_0 ... T_k via the stable recurrence T_{k+1}(x) = 2x T_k(x) - T_{k-1}(x).
function chebyshevBasis(x, count) {
  const values = [1];
  if (count > 1) values.push(x);
  for (let k = 2; k < count; k += 1) values.push(2 * x * values[k - 1] - values[k - 2]);
  return values;
}

function solveLinearSystem(A, b) {
  const n = A.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col += 1) {
    let pivot = col;
    for (let row = col + 1; row < n; row += 1) {
      if (Math.abs(M[row][col]) > Math.abs(M[pivot][col])) pivot = row;
    }
    if (Math.abs(M[pivot][col]) < 1e-12) return null;
    [M[col], M[pivot]] = [M[pivot], M[col]];
    const pivotValue = M[col][col];
    for (let j = col; j <= n; j += 1) M[col][j] /= pivotValue;
    for (let row = 0; row < n; row += 1) {
      if (row === col) continue;
      const factor = M[row][col];
      if (factor === 0) continue;
      for (let j = col; j <= n; j += 1) M[row][j] -= factor * M[col][j];
    }
  }
  return M.map((row) => row[n]);
}

function fitPolynomial(points, degree) {
  const p = degree + 1;
  const normal = Array.from({ length: p }, () => new Array(p).fill(0));
  const rhs = new Array(p).fill(0);
  for (const [x, y] of points) {
    const phi = chebyshevBasis(x, p);
    for (let i = 0; i < p; i += 1) {
      rhs[i] += phi[i] * y;
      for (let j = 0; j < p; j += 1) normal[i][j] += phi[i] * phi[j];
    }
  }
  const coefficients = solveLinearSystem(normal, rhs);
  return coefficients;
}

function predict(coefficients, x) {
  if (!coefficients) return NaN;
  const basis = chebyshevBasis(x, coefficients.length);
  let total = 0;
  for (let k = 0; k < coefficients.length; k += 1) total += coefficients[k] * basis[k];
  return total;
}

function meanSquaredError(coefficients, points) {
  if (!coefficients) return NaN;
  let sum = 0;
  for (const [x, y] of points) {
    const error = y - predict(coefficients, x);
    sum += error * error;
  }
  return sum / points.length;
}

function evaluateModel(points, degree) {
  const coefficients = fitPolynomial(points, degree);
  return {
    degree,
    coefficients,
    trainMse: meanSquaredError(coefficients, TRAIN),
    testMse: meanSquaredError(coefficients, TEST),
  };
}

export function mountOverfitting(container) {
  const uid = `of-${Math.random().toString(36).slice(2, 8)}`;
  container.innerHTML = `
    <div class="demo demo--overfitting">
      <div class="demo__grid demo__grid--chart-controls">
        <div class="demo-panel demo-panel--chart">
          <div class="demo-panel__head">
            <div>
              <div class="demo-panel__eyebrow">Polynomial regression</div>
              <h3>Training data and held-out test data</h3>
            </div>
            <div class="demo-legend" aria-hidden="true">
              <span><i class="legend-dot legend-dot--blue"></i>Training (fit)</span>
              <span><i class="legend-diamond legend-diamond--orange"></i>Test (held out)</span>
              <span><i class="legend-line legend-line--blue"></i>Model</span>
            </div>
          </div>
          <div class="demo-svg-wrap">
            <svg class="demo-svg" data-role="chart" viewBox="0 0 ${VB.width} ${VB.height}" role="img" aria-label="Polynomial curve fitted to training points with held-out test points"></svg>
          </div>
          <p class="demo-hint">The curve is fitted by least squares to the 10 training points only. The 18 test points are never used to fit it.</p>
        </div>

        <div class="demo-panel demo-panel--controls">
          <div class="demo-panel__eyebrow">Model complexity</div>
          <div class="status-row">
            <span class="status-pill" data-role="status">Underfitting</span>
            <span class="status-row__meta" data-role="complexity-label">Polynomial degree 1</span>
          </div>

          <div class="control">
            <div class="control__head">
              <label for="${uid}-degree">Polynomial degree</label>
              <output for="${uid}-degree" data-role="degree-out">1</output>
            </div>
            <input id="${uid}-degree" class="range" type="range" min="1" max="9" step="1" value="${DEFAULT_DEGREE}" data-role="degree">
            <div class="range-scale"><span>1 · simple</span><span>5</span><span>9 · flexible</span></div>
          </div>

          <div class="metric-grid">
            <div class="metric-card metric-card--train">
              <div class="metric-card__label">Training MSE</div>
              <div class="metric-card__value" data-role="train-mse">0.000</div>
              <div class="metric-card__sub">10 points used to fit</div>
            </div>
            <div class="metric-card metric-card--test">
              <div class="metric-card__label">Test MSE</div>
              <div class="metric-card__value" data-role="test-mse">0.000</div>
              <div class="metric-card__sub">18 unseen points</div>
            </div>
          </div>

          <div class="of-gap">
            <span class="of-gap__label">Generalisation gap (test − train)</span>
            <strong data-role="gap">0.000</strong>
          </div>

          <div class="of-status-text" data-role="status-text"></div>

          <div class="complexity-chart">
            <div class="complexity-chart__head">
              <span>Test MSE by degree</span>
              <span>bar height ∝ √(test MSE) · click a bar</span>
            </div>
            <div class="complexity-bars" data-role="bars" role="group" aria-label="Test mean squared error for polynomial degrees 1 to 9"></div>
          </div>

          <div class="chip-row" role="group" aria-label="Degree presets">
            <button type="button" class="chip-btn" data-degree-preset="underfit">Underfit · 1</button>
            <button type="button" class="chip-btn" data-degree-preset="balanced">Good fit · <span data-role="best-degree">4</span></button>
            <button type="button" class="chip-btn" data-degree-preset="overfit">Overfit · 9</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const root = container.firstElementChild;
  const svg = $('[data-role="chart"]', root);
  const degreeInput = $('[data-role="degree"]', root);
  const degreeOut = $('[data-role="degree-out"]', root);
  const statusEl = $('[data-role="status"]', root);
  const complexityLabel = $('[data-role="complexity-label"]', root);
  const trainMseEl = $('[data-role="train-mse"]', root);
  const testMseEl = $('[data-role="test-mse"]', root);
  const gapEl = $('[data-role="gap"]', root);
  const statusTextEl = $('[data-role="status-text"]', root);
  const barsEl = $('[data-role="bars"]', root);
  const bestDegreeEl = $('[data-role="best-degree"]', root);

  // Precompute fits for every degree once.
  const models = DEGREES.map((degree) => evaluateModel(TRAIN, degree));
  const modelByDegree = Object.fromEntries(models.map((model) => [model.degree, model]));
  const bestModel = models.reduce((best, model) => (model.testMse < best.testMse ? model : best), models[0]);
  const maxSqrtTest = Math.max(...models.map((model) => Math.sqrt(model.testMse)));
  bestDegreeEl.textContent = String(bestModel.degree);

  const state = { degree: DEFAULT_DEGREE };

  const plotW = VB.width - MARGIN.left - MARGIN.right;
  const plotH = VB.height - MARGIN.top - MARGIN.bottom;
  const px = (x) => MARGIN.left + ((x - X_DOMAIN.min) / (X_DOMAIN.max - X_DOMAIN.min)) * plotW;
  const py = (y) => MARGIN.top + ((Y_DOMAIN.max - y) / (Y_DOMAIN.max - Y_DOMAIN.min)) * plotH;

  function statusFor(model) {
    const ratio = model.testMse / bestModel.testMse;
    if (ratio > 1.5) {
      return model.degree < bestModel.degree
        ? { label: 'Underfitting', className: 'status-pill--bad', tone: 'underfit' }
        : { label: 'Overfitting', className: 'status-pill--bad', tone: 'overfit' };
    }
    if (ratio > 1.15) {
      return { label: 'Slight overfitting', className: 'status-pill--warn', tone: 'slight' };
    }
    return { label: 'Good fit', className: 'status-pill--ok', tone: 'good' };
  }

  const STATUS_TEXT = {
    underfit: 'The model is too rigid to follow the pattern in the data. Both training and test errors are high: this is underfitting.',
    good: 'The curve follows the overall pattern without chasing individual noisy points. Test error is near its lowest value, so the model generalises well on this data.',
    slight: 'Training error keeps falling, but test error has started to rise. The extra flexibility is beginning to fit noise rather than signal.',
    overfit: 'The curve is contorting to pass near noisy training points. Training error is very low, but test error is high: the model has memorised instead of generalising.',
  };

  function renderChart(model) {
    const { coefficients } = model;
    let content = `
      <defs><clipPath id="${uid}-clip"><rect x="${MARGIN.left}" y="${MARGIN.top}" width="${plotW}" height="${plotH}"/></clipPath></defs>
      <rect class="chart-bg" x="0" y="0" width="${VB.width}" height="${VB.height}" rx="10"/>
      <rect class="chart-plot-bg" x="${MARGIN.left}" y="${MARGIN.top}" width="${plotW}" height="${plotH}"/>
    `;

    // Vertical grid at x = -1, -0.5, 0, 0.5, 1
    [-1, -0.5, 0, 0.5, 1].forEach((tick) => {
      const gx = px(tick);
      content += `<line class="chart-grid" x1="${gx}" y1="${MARGIN.top}" x2="${gx}" y2="${MARGIN.top + plotH}"/>`;
      content += `<text class="chart-tick" x="${gx}" y="${MARGIN.top + plotH + 19}" text-anchor="middle">${String(tick).replace('-', '−')}</text>`;
    });
    [-4, -2, 0, 2, 4].forEach((tick) => {
      const gy = py(tick);
      content += `<line class="chart-grid" x1="${MARGIN.left}" y1="${gy}" x2="${MARGIN.left + plotW}" y2="${gy}"/>`;
      content += `<text class="chart-tick" x="${MARGIN.left - 9}" y="${gy + 4}" text-anchor="end">${String(tick).replace('-', '−')}</text>`;
    });

    // Axes through origin
    content += `<line class="chart-axis" x1="${MARGIN.left}" y1="${py(0)}" x2="${MARGIN.left + plotW}" y2="${py(0)}"/>`;
    content += `<line class="chart-axis" x1="${px(0)}" y1="${MARGIN.top}" x2="${px(0)}" y2="${MARGIN.top + plotH}"/>`;
    content += `<text class="chart-axis-label" x="${MARGIN.left + plotW - 4}" y="${py(0) - 8}" text-anchor="end">x</text>`;
    content += `<text class="chart-axis-label" x="${px(0) + 8}" y="${MARGIN.top + 12}">y</text>`;

    // Model curve
    if (coefficients) {
      const samples = 300;
      const points = [];
      for (let i = 0; i <= samples; i += 1) {
        const x = X_DOMAIN.min + ((X_DOMAIN.max - X_DOMAIN.min) * i) / samples;
        const y = predict(coefficients, x);
        if (Number.isFinite(y)) points.push(`${px(x).toFixed(2)},${py(clamp(y, -200, 200)).toFixed(2)}`);
      }
      content += `<polyline class="chart-line chart-line--current" clip-path="url(#${uid}-clip)" points="${points.join(' ')}"/>`;
    }

    // Test points first (diamonds)
    TEST.forEach(([x, y]) => {
      const cx = px(x);
      const cy = py(y);
      content += `<path class="of-test-point" d="M ${cx} ${cy - 6} L ${cx + 6} ${cy} L ${cx} ${cy + 6} L ${cx - 6} ${cy} Z"/>`;
    });

    // Training points
    TRAIN.forEach(([x, y]) => {
      content += `<circle class="of-train-point" cx="${px(x)}" cy="${py(y)}" r="5.5"/>`;
    });

    svg.innerHTML = content;
  }

  function renderBars() {
    barsEl.innerHTML = models.map((model) => {
      const heightPct = 10 + 88 * (Math.sqrt(model.testMse) / maxSqrtTest);
      const isActive = model.degree === state.degree;
      const isBest = model.degree === bestModel.degree;
      return `<button type="button" class="complexity-bar${isActive ? ' is-active' : ''}${isBest ? ' is-best' : ''}" data-bar-degree="${model.degree}" style="--bar-height:${heightPct.toFixed(1)}%" title="Degree ${model.degree}: training MSE ${fmtFixed(model.trainMse, 3)}, test MSE ${fmtFixed(model.testMse, 3)}" aria-label="Set polynomial degree ${model.degree}. Test MSE ${fmtFixed(model.testMse, 3)}">
        <span class="complexity-bar__track"><i class="complexity-bar__fill"></i>${isBest ? '<span class="complexity-bar__best-dot"></span>' : ''}</span>
        <span class="complexity-bar__label">${model.degree}</span>
      </button>`;
    }).join('');
  }

  function renderReadouts(model) {
    const status = statusFor(model);
    degreeInput.value = String(state.degree);
    degreeOut.textContent = String(state.degree);
    statusEl.textContent = status.label;
    statusEl.className = `status-pill ${status.className}`;
    complexityLabel.textContent = `Polynomial degree ${state.degree}`;
    trainMseEl.textContent = fmtFixed(model.trainMse, 3);
    testMseEl.textContent = fmtFixed(model.testMse, 3);
    const gap = model.testMse - model.trainMse;
    gapEl.textContent = `${gap > 0 ? '+' : ''}${fmtFixed(gap, 3)}`;
    gapEl.className = gap > bestModel.testMse ? 'is-large' : '';
    statusTextEl.textContent = STATUS_TEXT[status.tone];
    statusTextEl.dataset.tone = status.tone;
  }

  function renderAll() {
    const model = modelByDegree[state.degree];
    renderChart(model);
    renderReadouts(model);
    renderBars();
  }

  degreeInput.addEventListener('input', () => {
    state.degree = clamp(Math.round(Number(degreeInput.value)), 1, 9);
    renderAll();
  });

  root.addEventListener('click', (event) => {
    const bar = event.target.closest('[data-bar-degree]');
    if (bar) {
      state.degree = Number(bar.dataset.barDegree);
      renderAll();
      return;
    }
    const preset = event.target.closest('[data-degree-preset]');
    if (preset) {
      const key = preset.dataset.degreePreset;
      if (key === 'underfit') state.degree = 1;
      else if (key === 'balanced') state.degree = bestModel.degree;
      else if (key === 'overfit') state.degree = 9;
      renderAll();
    }
  });

  renderAll();
  return () => {};
}
