import { clamp, fmt, fmtFixed, $, $$ } from '../utils.js';

const INITIAL_A = [
  [2.0, 2.4],
  [2.8, 3.2],
  [3.6, 2.1],
  [1.9, 4.0],
  [4.1, 3.7],
  [3.2, 4.5],
  [2.3, 1.7],
];
const INITIAL_B = [
  [6.2, 6.1],
  [6.8, 7.3],
  [7.5, 6.0],
  [8.1, 7.7],
  [6.3, 8.5],
  [8.5, 5.3],
  [7.2, 4.9],
  [5.9, 5.2],
];
const INITIAL_QUERY = [5.0, 4.2];

const VB = { width: 560, height: 450 };
const MARGIN = { top: 16, right: 16, bottom: 42, left: 46 };
const DOMAIN = { min: 0, max: 10 };
const GRID_COLS = 32;
const GRID_ROWS = 26;
const MAX_POINTS = 40;

const PLOT_W = VB.width - MARGIN.left - MARGIN.right;
const PLOT_H = VB.height - MARGIN.top - MARGIN.bottom;

const px = (x) => MARGIN.left + ((x - DOMAIN.min) / (DOMAIN.max - DOMAIN.min)) * PLOT_W;
const py = (y) => MARGIN.top + ((DOMAIN.max - y) / (DOMAIN.max - DOMAIN.min)) * PLOT_H;

function round1(value) {
  return Math.round(value * 10) / 10;
}

function classify(queryX, queryY, points, k) {
  if (!points.length) return { prediction: null, counts: { A: 0, B: 0 }, neighbors: [], effectiveK: 0 };
  const distances = points
    .map((point, index) => ({
      ...point,
      index,
      distance: Math.hypot(point.x - queryX, point.y - queryY),
    }))
    .sort((a, b) => a.distance - b.distance || a.index - b.index);
  const effectiveK = Math.min(k, distances.length);
  const neighbors = distances.slice(0, effectiveK);
  const counts = { A: 0, B: 0 };
  neighbors.forEach((neighbor) => {
    counts[neighbor.label] += 1;
  });
  let prediction;
  if (counts.A > counts.B) prediction = 'A';
  else if (counts.B > counts.A) prediction = 'B';
  else prediction = 'tie';
  return { prediction, counts, neighbors, effectiveK };
}

function formatPoint(x, y) {
  return `(${fmt(x, 1)}, ${fmt(y, 1)})`;
}

export function mountKnn(container) {
  const uid = `knn-${Math.random().toString(36).slice(2, 8)}`;
  container.innerHTML = `
    <div class="demo demo--knn">
      <div class="demo__grid demo__grid--chart-controls">
        <div class="demo-panel demo-panel--chart">
          <div class="demo-panel__head">
            <div>
              <div class="demo-panel__eyebrow">Classification map</div>
              <h3>Decision regions and nearest neighbours</h3>
            </div>
            <div class="demo-legend" aria-hidden="true">
              <span><i class="legend-dot legend-dot--blue"></i>Class A</span>
              <span><i class="legend-diamond legend-diamond--orange"></i>Class B</span>
              <span><i class="legend-ring legend-ring--purple"></i>Query</span>
            </div>
          </div>
          <div class="demo-svg-wrap">
            <svg class="demo-svg demo-svg--interactive" data-role="chart" viewBox="0 0 ${VB.width} ${VB.height}" role="img" aria-label="K-nearest neighbours classification plane with training points and a movable query point"></svg>
          </div>
          <p class="demo-hint">Shaded regions show how KNN would classify every point for the current K and data. Drag the purple query or any training point.</p>
        </div>

        <div class="demo-panel demo-panel--controls">
          <div class="demo-panel__eyebrow">Interaction mode</div>
          <div class="segmented segmented--wrap" role="group" aria-label="Interaction mode">
            <button type="button" class="segmented__btn is-active" data-mode="query" aria-pressed="true">Move query</button>
            <button type="button" class="segmented__btn" data-mode="a" aria-pressed="false">+ Class A</button>
            <button type="button" class="segmented__btn" data-mode="b" aria-pressed="false">+ Class B</button>
          </div>
          <p class="demo-hint" data-role="mode-hint">Click anywhere on the plane to move the query point, or drag it directly.</p>

          <div class="control">
            <div class="control__head">
              <label for="${uid}-k">Number of neighbours (K)</label>
              <output for="${uid}-k" data-role="k-out">3</output>
            </div>
            <input id="${uid}-k" class="range" type="range" min="1" max="15" step="1" value="3" data-role="k">
            <div class="range-scale"><span>1</span><span>8</span><span>15</span></div>
          </div>

          <div class="knn-result" data-role="result"></div>

          <div class="iteration-log iteration-log--neighbors">
            <div class="iteration-log__head">Distances to the K nearest neighbours</div>
            <div class="iteration-log__scroll" data-role="neighbors">
              <table class="iteration-table neighbor-table">
                <thead><tr><th>#</th><th>Point</th><th>Class</th><th>Distance</th></tr></thead>
                <tbody data-role="neighbor-body"></tbody>
              </table>
            </div>
          </div>

          <div class="demo-actions">
            <button type="button" class="btn btn--ghost btn--sm" data-action="reset">Reset data</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const root = container.firstElementChild;
  const svg = $('[data-role="chart"]', root);
  const kInput = $('[data-role="k"]', root);
  const kOut = $('[data-role="k-out"]', root);
  const resultEl = $('[data-role="result"]', root);
  const neighborBody = $('[data-role="neighbor-body"]', root);
  const modeHint = $('[data-role="mode-hint"]', root);
  const modeBtns = $$('[data-mode]', root);
  const neighborsEl = $('[data-role="neighbors"]', root);

  const state = {
    points: [
      ...INITIAL_A.map(([x, y]) => ({ x, y, label: 'A' })),
      ...INITIAL_B.map(([x, y]) => ({ x, y, label: 'B' })),
    ],
    query: { x: INITIAL_QUERY[0], y: INITIAL_QUERY[1] },
    k: 3,
    mode: 'query',
    drag: null,
  };

  function eventToData(event) {
    const rect = svg.getBoundingClientRect();
    const sx = ((event.clientX - rect.left) / rect.width) * VB.width;
    const sy = ((event.clientY - rect.top) / rect.height) * VB.height;
    return {
      x: DOMAIN.min + ((sx - MARGIN.left) / PLOT_W) * (DOMAIN.max - DOMAIN.min),
      y: DOMAIN.min + ((MARGIN.top + PLOT_H - sy) / PLOT_H) * (DOMAIN.max - DOMAIN.min),
    };
  }

  function insidePlot(point) {
    return point.x >= DOMAIN.min && point.x <= DOMAIN.max && point.y >= DOMAIN.min && point.y <= DOMAIN.max;
  }

  function renderChart(result) {
    const { points, query } = state;
    const neighborSet = new Set(result.neighbors.map((neighbor) => neighbor.index));
    const cellW = PLOT_W / GRID_COLS;
    const cellH = PLOT_H / GRID_ROWS;

    let content = `
      <defs><clipPath id="${uid}-clip"><rect x="${MARGIN.left}" y="${MARGIN.top}" width="${PLOT_W}" height="${PLOT_H}"/></clipPath></defs>
      <rect class="chart-bg" x="0" y="0" width="${VB.width}" height="${VB.height}" rx="10"/>
      <rect class="chart-plot-bg" x="${MARGIN.left}" y="${MARGIN.top}" width="${PLOT_W}" height="${PLOT_H}"/>
    `;

    // Decision regions
    if (points.length) {
      content += '<g clip-path="url(#' + uid + '-clip)">';
      for (let row = 0; row < GRID_ROWS; row += 1) {
        for (let col = 0; col < GRID_COLS; col += 1) {
          const cx = DOMAIN.min + ((col + 0.5) / GRID_COLS) * (DOMAIN.max - DOMAIN.min);
          const cy = DOMAIN.max - ((row + 0.5) / GRID_ROWS) * (DOMAIN.max - DOMAIN.min);
          const region = classify(cx, cy, points, state.k).prediction;
          if (!region) continue;
          content += `<rect class="knn-region knn-region--${region.toLowerCase()}" x="${(MARGIN.left + col * cellW).toFixed(2)}" y="${(MARGIN.top + row * cellH).toFixed(2)}" width="${(cellW + 0.6).toFixed(2)}" height="${(cellH + 0.6).toFixed(2)}"/>`;
        }
      }
      content += '</g>';
    }

    // Grid and axes
    content += '<g clip-path="url(#' + uid + '-clip)">';
    for (let tick = 0; tick <= 10; tick += 1) {
      content += `<line class="chart-grid knn-grid-line" x1="${px(tick)}" y1="${MARGIN.top}" x2="${px(tick)}" y2="${MARGIN.top + PLOT_H}"/>`;
      content += `<line class="chart-grid knn-grid-line" x1="${MARGIN.left}" y1="${py(tick)}" x2="${MARGIN.left + PLOT_W}" y2="${py(tick)}"/>`;
    }
    content += '</g>';
    for (let tick = 0; tick <= 10; tick += 2) {
      content += `<text class="chart-tick" x="${px(tick)}" y="${MARGIN.top + PLOT_H + 19}" text-anchor="middle">${tick}</text>`;
      content += `<text class="chart-tick" x="${MARGIN.left - 9}" y="${py(tick) + 4}" text-anchor="end">${tick}</text>`;
    }
    content += `<line class="chart-axis" x1="${MARGIN.left}" y1="${MARGIN.top + PLOT_H}" x2="${MARGIN.left + PLOT_W}" y2="${MARGIN.top + PLOT_H}"/>`;
    content += `<line class="chart-axis" x1="${MARGIN.left}" y1="${MARGIN.top}" x2="${MARGIN.left}" y2="${MARGIN.top + PLOT_H}"/>`;
    content += `<text class="chart-axis-label" x="${MARGIN.left + PLOT_W / 2}" y="${VB.height - 8}" text-anchor="middle">Feature x₁</text>`;
    content += `<text class="chart-axis-label" x="14" y="${MARGIN.top + PLOT_H / 2}" text-anchor="middle" transform="rotate(-90 14 ${MARGIN.top + PLOT_H / 2})">Feature x₂</text>`;

    // Neighbour lines
    content += '<g clip-path="url(#' + uid + '-clip)">';
    result.neighbors.forEach((neighbor) => {
      content += `<line class="knn-neighbor-line knn-neighbor-line--${neighbor.label}" x1="${px(query.x)}" y1="${py(query.y)}" x2="${px(neighbor.x)}" y2="${py(neighbor.y)}"/>`;
    });
    content += '</g>';

    // Training points
    points.forEach((point, index) => {
      const cx = px(point.x);
      const cy = py(point.y);
      const isNeighbor = neighborSet.has(index);
      if (isNeighbor) {
        content += `<circle class="knn-neighbor-ring" cx="${cx}" cy="${cy}" r="11"/>`;
      }
      if (point.label === 'A') {
        content += `<g class="knn-point-group" data-point-index="${index}"><circle class="point-hit" cx="${cx}" cy="${cy}" r="15"/><circle class="knn-point knn-point--a" cx="${cx}" cy="${cy}" r="6.5"/></g>`;
      } else {
        content += `<g class="knn-point-group" data-point-index="${index}"><circle class="point-hit" cx="${cx}" cy="${cy}" r="15"/><path class="knn-point knn-point--b" d="M ${cx} ${cy - 8} L ${cx + 8} ${cy} L ${cx} ${cy + 8} L ${cx - 8} ${cy} Z"/></g>`;
      }
    });

    // Query point
    const qx = px(query.x);
    const qy = py(query.y);
    content += `<g class="knn-query-group" data-query="true">
      <circle class="point-hit" cx="${qx}" cy="${qy}" r="17"/>
      <circle class="knn-query-halo" cx="${qx}" cy="${qy}" r="12"/>
      <circle class="knn-query-dot" cx="${qx}" cy="${qy}" r="5.5"/>
    </g>`;
    const labelOnLeft = query.x > 7.2;
    content += `<text class="knn-query-label" x="${qx + (labelOnLeft ? -16 : 16)}" y="${qy - 14}" text-anchor="${labelOnLeft ? 'end' : 'start'}">query ${formatPoint(query.x, query.y)}</text>`;

    svg.innerHTML = content;
  }

  function renderControls(result) {
    kInput.value = String(state.k);
    kOut.textContent = String(state.k);
    modeBtns.forEach((button) => {
      const active = button.dataset.mode === state.mode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const hints = {
      query: 'Click anywhere on the plane to move the query point, or drag it directly.',
      a: 'Click an empty spot to add a Class A point. Drag any point to move it.',
      b: 'Click an empty spot to add a Class B point. Drag any point to move it.',
    };
    modeHint.textContent = hints[state.mode];

    const n = state.points.length;
    const { prediction, counts, effectiveK, neighbors } = result;

    if (!n) {
      resultEl.innerHTML = '<div class="knn-result__empty">Add some Class A and Class B points to classify the query.</div>';
      neighborBody.innerHTML = '<tr><td colspan="4" class="table-empty">No training points yet.</td></tr>';
      return;
    }

    const predictionLabel = prediction === 'A' ? 'Class A' : prediction === 'B' ? 'Class B' : 'Tie';
    const predictionClass = prediction === 'A' ? 'a' : prediction === 'B' ? 'b' : 'tie';
    const usedNote = effectiveK < state.k ? `Only ${n} point${n === 1 ? '' : 's'} exist, so all ${n} are used (K = ${state.k}).` : `${effectiveK} nearest neighbour${effectiveK === 1 ? '' : 's'} ${effectiveK === 1 ? 'votes' : 'vote'}.`;
    const voteText = prediction === 'tie' ? `Tie: ${counts.A} for A and ${counts.B} for B.` : `${counts.A} for A · ${counts.B} for B`;

    resultEl.innerHTML = `
      <div class="knn-result__top">
        <span class="knn-prediction knn-prediction--${predictionClass}">${predictionLabel}</span>
        <span class="knn-result__votes">${voteText}</span>
      </div>
      <div class="knn-vote-bar" aria-hidden="true">
        <span class="knn-vote-bar__a" style="width:${effectiveK ? (counts.A / effectiveK) * 100 : 0}%"></span>
        <span class="knn-vote-bar__b" style="width:${effectiveK ? (counts.B / effectiveK) * 100 : 0}%"></span>
      </div>
      <p class="knn-result__note">${prediction === 'tie' ? 'A tie means no majority. Try an odd K or move the query.' : `Prediction for query ${formatPoint(state.query.x, state.query.y)} with K = ${state.k}.`} ${usedNote}</p>
    `;

    neighborBody.innerHTML = neighbors.map((neighbor, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${formatPoint(neighbor.x, neighbor.y)}</td>
        <td><span class="class-badge class-badge--${neighbor.label.toLowerCase()}">${neighbor.label === 'A' ? '● A' : '◆ B'}</span></td>
        <td>${fmtFixed(neighbor.distance, 3)}</td>
      </tr>
    `).join('');
    neighborsEl.scrollTop = 0;
  }

  function renderAll() {
    const result = classify(state.query.x, state.query.y, state.points, state.k);
    renderChart(result);
    renderControls(result);
  }

  kInput.addEventListener('input', () => {
    state.k = clamp(Math.round(Number(kInput.value)), 1, 15);
    renderAll();
  });

  modeBtns.forEach((button) => {
    button.addEventListener('click', () => {
      state.mode = button.dataset.mode;
      renderAll();
    });
  });

  svg.addEventListener('pointerdown', (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    const pointNode = event.target.closest('[data-point-index]');
    const queryNode = event.target.closest('[data-query]');

    if (pointNode) {
      event.preventDefault();
      const index = Number(pointNode.dataset.pointIndex);
      state.drag = { type: 'point', index, pointerId: event.pointerId };
      try { svg.setPointerCapture(event.pointerId); } catch { /* best effort */ }
      return;
    }
    if (queryNode) {
      event.preventDefault();
      state.drag = { type: 'query', pointerId: event.pointerId };
      try { svg.setPointerCapture(event.pointerId); } catch { /* best effort */ }
      return;
    }

    const data = eventToData(event);
    if (!insidePlot(data)) return;
    const x = round1(clamp(data.x, DOMAIN.min, DOMAIN.max));
    const y = round1(clamp(data.y, DOMAIN.min, DOMAIN.max));

    if (state.mode === 'query') {
      event.preventDefault();
      state.query = { x, y };
      state.drag = { type: 'query', pointerId: event.pointerId };
      try { svg.setPointerCapture(event.pointerId); } catch { /* best effort */ }
      renderAll();
    } else {
      if (state.points.length >= MAX_POINTS) {
        modeHint.textContent = `Point limit reached (${MAX_POINTS}). Drag points or reset before adding more.`;
        return;
      }
      state.points.push({ x, y, label: state.mode === 'a' ? 'A' : 'B' });
      renderAll();
    }
  });

  svg.addEventListener('pointermove', (event) => {
    if (!state.drag) return;
    if (state.drag.pointerId !== undefined && event.pointerId !== undefined && state.drag.pointerId !== event.pointerId) return;
    const data = eventToData(event);
    const x = round1(clamp(data.x, DOMAIN.min, DOMAIN.max));
    const y = round1(clamp(data.y, DOMAIN.min, DOMAIN.max));
    if (state.drag.type === 'query') {
      state.query = { x, y };
    } else {
      state.points[state.drag.index] = { ...state.points[state.drag.index], x, y };
    }
    renderAll();
  });

  const endDrag = (event) => {
    if (!state.drag) return;
    if (state.drag.pointerId !== undefined && event.pointerId !== undefined && state.drag.pointerId !== event.pointerId) return;
    state.drag = null;
    try { svg.releasePointerCapture(event.pointerId); } catch { /* ignore */ }
  };
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  root.addEventListener('click', (event) => {
    if (!event.target.closest('[data-action="reset"]')) return;
    state.points = [
      ...INITIAL_A.map(([x, y]) => ({ x, y, label: 'A' })),
      ...INITIAL_B.map(([x, y]) => ({ x, y, label: 'B' })),
    ];
    state.query = { x: INITIAL_QUERY[0], y: INITIAL_QUERY[1] };
    state.k = 3;
    state.mode = 'query';
    state.drag = null;
    renderAll();
  });

  renderAll();
  return () => {};
}
