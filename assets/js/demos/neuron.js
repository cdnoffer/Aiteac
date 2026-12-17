import { clamp, fmt, fmtFixed, fmtSigned, sigmoid, relu, $, $$ } from '../utils.js';

const DEFAULTS = {
  x: [0.8, 0.4, 0.9],
  w: [0.9, -0.6, 1.2],
  b: 0.1,
  activation: 'sigmoid',
};

const ACTIVATIONS = {
  step: {
    label: 'Step',
    short: 'step(z)',
    formula: 'f(z) = 1 if z ≥ 0, otherwise 0',
    fn: (z) => (z >= 0 ? 1 : 0),
    yDomain: { min: -0.25, max: 1.25 },
    yTicks: [0, 0.5, 1],
  },
  sigmoid: {
    label: 'Sigmoid',
    short: 'σ(z)',
    formula: 'σ(z) = 1 / (1 + e⁻ᶻ)',
    fn: sigmoid,
    yDomain: { min: -0.25, max: 1.25 },
    yTicks: [0, 0.5, 1],
  },
  relu: {
    label: 'ReLU',
    short: 'ReLU(z)',
    formula: 'f(z) = max(0, z)',
    fn: relu,
    yDomain: { min: -0.7, max: 5.4 },
    yTicks: [0, 1, 2, 3, 4, 5],
  },
};

const DIAGRAM = { width: 520, height: 260 };
const GRAPH = { width: 520, height: 215 };
const GRAPH_MARGIN = { top: 18, right: 20, bottom: 36, left: 46 };
const Z_DOMAIN = { min: -5, max: 5 };

const SUB = ['₁', '₂', '₃'];
const NAMES = ['x₁', 'x₂', 'x₃'];
const WNAMES = ['w₁', 'w₂', 'w₃'];

export function mountNeuron(container) {
  const uid = `neuron-${Math.random().toString(36).slice(2, 8)}`;
  container.innerHTML = `
    <div class="demo demo--neuron">
      <div class="demo__grid demo__grid--chart-controls">
        <div class="demo-panel demo-panel--chart">
          <div class="demo-panel__head">
            <div>
              <div class="demo-panel__eyebrow">Artificial neuron</div>
              <h3>From weighted sum to activation</h3>
            </div>
            <div class="demo-legend" aria-hidden="true">
              <span><i class="legend-line legend-line--blue"></i>Positive weight</span>
              <span><i class="legend-line legend-line--orange"></i>Negative weight</span>
            </div>
          </div>
          <div class="demo-svg-wrap demo-svg-wrap--diagram">
            <svg class="demo-svg" data-role="diagram" viewBox="0 0 ${DIAGRAM.width} ${DIAGRAM.height}" role="img" aria-label="Diagram of an artificial neuron with three inputs, weights, bias, weighted sum and activation"></svg>
          </div>
          <div class="demo-activation-graph">
            <div class="demo-activation-graph__head">
              <span data-role="graph-title">Sigmoid activation</span>
              <code data-role="graph-formula">σ(z) = 1 / (1 + e⁻ᶻ)</code>
            </div>
            <div class="demo-svg-wrap">
              <svg class="demo-svg" data-role="graph" viewBox="0 0 ${GRAPH.width} ${GRAPH.height}" role="img" aria-label="Graph of the selected activation function with the current weighted sum marked"></svg>
            </div>
          </div>
        </div>

        <div class="demo-panel demo-panel--controls">
          <div class="demo-panel__eyebrow">Inputs and parameters</div>

          <div class="control-group">
            <div class="control-group__title">Inputs</div>
            ${[0, 1, 2].map((i) => `
              <div class="control control--compact">
                <div class="control__head">
                  <label for="${uid}-x${i}">${NAMES[i]}</label>
                  <output for="${uid}-x${i}" data-role="x-out-${i}">0.00</output>
                </div>
                <input id="${uid}-x${i}" class="range" type="range" min="0" max="1" step="0.01" value="${DEFAULTS.x[i]}" data-role="x-${i}">
              </div>`).join('')}
          </div>

          <div class="control-group">
            <div class="control-group__title">Weights</div>
            ${[0, 1, 2].map((i) => `
              <div class="control control--compact">
                <div class="control__head">
                  <label for="${uid}-w${i}">${WNAMES[i]}</label>
                  <output for="${uid}-w${i}" data-role="w-out-${i}">0.00</output>
                </div>
                <input id="${uid}-w${i}" class="range" type="range" min="-2" max="2" step="0.05" value="${DEFAULTS.w[i]}" data-role="w-${i}">
              </div>`).join('')}
            <div class="control control--compact">
              <div class="control__head">
                <label for="${uid}-b">Bias b</label>
                <output for="${uid}-b" data-role="b-out">${DEFAULTS.b.toFixed(2)}</output>
              </div>
              <input id="${uid}-b" class="range" type="range" min="-2" max="2" step="0.05" value="${DEFAULTS.b}" data-role="b">
            </div>
          </div>

          <div class="control-group">
            <div class="control-group__title">Activation function</div>
            <div class="segmented" role="group" aria-label="Activation function">
              ${Object.entries(ACTIVATIONS).map(([key, act]) => `<button type="button" class="segmented__btn${key === DEFAULTS.activation ? ' is-active' : ''}" data-activation="${key}" aria-pressed="${key === DEFAULTS.activation}">${act.label}</button>`).join('')}
            </div>
          </div>

          <div class="calc-box calc-box--neuron" data-role="readout"></div>

          <div class="demo-actions">
            <button type="button" class="btn btn--ghost btn--sm" data-action="reset">Reset neuron</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const root = container.firstElementChild;
  const diagramSvg = $('[data-role="diagram"]', root);
  const graphSvg = $('[data-role="graph"]', root);
  const graphTitle = $('[data-role="graph-title"]', root);
  const graphFormula = $('[data-role="graph-formula"]', root);
  const readoutEl = $('[data-role="readout"]', root);
  const activationBtns = $$('[data-activation]', root);
  const xInputs = [0, 1, 2].map((i) => $(`[data-role="x-${i}"]`, root));
  const wInputs = [0, 1, 2].map((i) => $(`[data-role="w-${i}"]`, root));
  const bInput = $('[data-role="b"]', root);

  const state = {
    x: [...DEFAULTS.x],
    w: [...DEFAULTS.w],
    b: DEFAULTS.b,
    activation: DEFAULTS.activation,
  };

  function compute() {
    const terms = state.x.map((x, i) => state.w[i] * x);
    const z = terms.reduce((sum, value) => sum + value, 0) + state.b;
    const act = ACTIVATIONS[state.activation];
    const y = act.fn(z);
    return { terms, z, y, act };
  }

  function edgeColor(weight) {
    if (Math.abs(weight) < 0.001) return 'var(--chart-muted)';
    return weight > 0 ? 'var(--accent)' : 'var(--warm)';
  }

  function renderDiagram(z) {
    const { x, w, b } = state;
    const act = ACTIVATIONS[state.activation];
    const inputY = [62, 130, 198];
    const inputX = 62;
    const sumX = 258;
    const sumY = 130;
    const box = { x: 314, y: 102, w: 72, h: 56 };
    const outX = 466;
    const outY = 130;

    let svgContent = `
      <defs>
        <marker id="${uid}-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--chart-axis)"/>
        </marker>
      </defs>
      <rect class="chart-bg" x="0" y="0" width="${DIAGRAM.width}" height="${DIAGRAM.height}" rx="10"/>
    `;

    // Edges from inputs to the sum node
    x.forEach((value, i) => {
      const weight = w[i];
      const color = edgeColor(weight);
      const startX = inputX + 24;
      const startY = inputY[i];
      const endX = sumX - 26;
      const endY = sumY;
      const strokeWidth = 1.5 + 3.2 * Math.min(1, Math.abs(weight) / 2);
      const midX = startX + (endX - startX) * 0.42;
      const midY = startY + (endY - startY) * 0.42;
      const labelY = midY + (i === 0 ? -9 : i === 2 ? 18 : -8);
      svgContent += `<line x1="${startX}" y1="${startY}" x2="${endX}" y2="${endY}" stroke="${color}" stroke-width="${strokeWidth.toFixed(2)}" stroke-linecap="round" opacity="0.9"/>`;
      svgContent += `<text class="edge-label" x="${midX}" y="${labelY}" text-anchor="middle" fill="${color}">w${SUB[i]}x${SUB[i]} = ${fmtSigned(weight * value, 2)}</text>`;
    });

    // Bias edge
    const biasColor = edgeColor(b);
    svgContent += `<line x1="${sumX}" y1="${sumY + 64}" x2="${sumX}" y2="${sumY + 27}" stroke="${biasColor}" stroke-width="${(1.5 + 3.2 * Math.min(1, Math.abs(b) / 2)).toFixed(2)}" stroke-linecap="round" opacity="0.9"/>`;

    // Input nodes
    x.forEach((value, i) => {
      const cy = inputY[i];
      svgContent += `<circle class="neuron-node neuron-node--input" cx="${inputX}" cy="${cy}" r="23"/>`;
      svgContent += `<text class="neuron-node-label" x="${inputX}" y="${cy - 31}" text-anchor="middle">x${SUB[i]}</text>`;
      svgContent += `<text class="neuron-node-value" x="${inputX}" y="${cy + 4}" text-anchor="middle">${fmtFixed(value, 2)}</text>`;
    });

    // Sum node
    svgContent += `<circle class="neuron-node neuron-node--sum" cx="${sumX}" cy="${sumY}" r="27"/>`;
    svgContent += `<text class="neuron-node-symbol" x="${sumX}" y="${sumY + 1}" text-anchor="middle">Σ</text>`;
    svgContent += `<text class="neuron-node-label" x="${sumX}" y="${sumY - 34}" text-anchor="middle">weighted sum</text>`;
    svgContent += `<text class="neuron-node-caption" x="${sumX}" y="${sumY + 45}" text-anchor="middle">z = ${fmt(z, 2)}</text>`;
    svgContent += `<text class="neuron-bias-label" x="${sumX}" y="${sumY + 86}" text-anchor="middle">bias b = ${fmtSigned(b, 2)}</text>`;

    // Arrow sum -> activation
    svgContent += `<line x1="${sumX + 28}" y1="${sumY}" x2="${box.x - 3}" y2="${sumY}" stroke="var(--chart-axis)" stroke-width="1.8" marker-end="url(#${uid}-arrow)"/>`;

    // Activation box
    svgContent += `<rect class="neuron-node neuron-node--activation" x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="12"/>`;
    svgContent += `<text class="neuron-node-symbol neuron-node-symbol--small" x="${box.x + box.w / 2}" y="${box.y + 24}" text-anchor="middle">${act.short}</text>`;
    svgContent += `<text class="neuron-node-caption" x="${box.x + box.w / 2}" y="${box.y + 42}" text-anchor="middle">${act.label}</text>`;

    // Arrow activation -> output
    svgContent += `<line x1="${box.x + box.w + 3}" y1="${sumY}" x2="${outX - 38}" y2="${sumY}" stroke="var(--chart-axis)" stroke-width="1.8" marker-end="url(#${uid}-arrow)"/>`;

    // Output node
    svgContent += `<circle class="neuron-node neuron-node--output" cx="${outX}" cy="${outY}" r="34"/>`;
    svgContent += `<text class="neuron-node-output-value" x="${outX}" y="${outY + 2}" text-anchor="middle">${fmt(yValueFor(z), 2)}</text>`;
    svgContent += `<text class="neuron-node-output-label" x="${outX}" y="${outY + 20}" text-anchor="middle">output y</text>`;
    svgContent += `<text class="neuron-node-label" x="${outX}" y="${outY - 46}" text-anchor="middle">${act.short}</text>`;

    diagramSvg.innerHTML = svgContent;
  }

  function yValueFor(z) {
    return ACTIVATIONS[state.activation].fn(z);
  }

  function renderGraph(z, y) {
    const act = ACTIVATIONS[state.activation];
    const gm = GRAPH_MARGIN;
    const plotW = GRAPH.width - gm.left - gm.right;
    const plotH = GRAPH.height - gm.top - gm.bottom;
    const px = (value) => gm.left + ((value - Z_DOMAIN.min) / (Z_DOMAIN.max - Z_DOMAIN.min)) * plotW;
    const py = (value) => gm.top + ((act.yDomain.max - value) / (act.yDomain.max - act.yDomain.min)) * plotH;

    let content = `
      <defs><clipPath id="${uid}-gclip"><rect x="${gm.left}" y="${gm.top}" width="${plotW}" height="${plotH}"/></clipPath></defs>
      <rect class="chart-bg" x="0" y="0" width="${GRAPH.width}" height="${GRAPH.height}" rx="10"/>
      <rect class="chart-plot-bg" x="${gm.left}" y="${gm.top}" width="${plotW}" height="${plotH}"/>
    `;

    [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].forEach((tick) => {
      const gx = px(tick);
      content += `<line class="chart-grid" x1="${gx}" y1="${gm.top}" x2="${gx}" y2="${gm.top + plotH}"/>`;
      if (tick % 2 !== 0) return;
      content += `<text class="chart-tick" x="${gx}" y="${gm.top + plotH + 18}" text-anchor="middle">${String(tick).replace('-', '−')}</text>`;
    });
    act.yTicks.forEach((tick) => {
      const gy = py(tick);
      content += `<line class="chart-grid" x1="${gm.left}" y1="${gy}" x2="${gm.left + plotW}" y2="${gy}"/>`;
      content += `<text class="chart-tick" x="${gm.left - 8}" y="${gy + 4}" text-anchor="end">${fmt(tick, 1)}</text>`;
    });
    // Axes through origin
    content += `<line class="chart-axis" x1="${gm.left}" y1="${py(0)}" x2="${gm.left + plotW}" y2="${py(0)}"/>`;
    content += `<line class="chart-axis" x1="${px(0)}" y1="${gm.top}" x2="${px(0)}" y2="${gm.top + plotH}"/>`;
    content += `<text class="chart-axis-label" x="${gm.left + plotW - 4}" y="${py(0) - 7}" text-anchor="end">z</text>`;
    content += `<text class="chart-axis-label" x="${px(0) + 8}" y="${gm.top + 11}">y</text>`;

    // Curve
    if (state.activation === 'step') {
      content += `<line class="chart-line chart-line--current" clip-path="url(#${uid}-gclip)" x1="${px(Z_DOMAIN.min)}" y1="${py(0)}" x2="${px(0)}" y2="${py(0)}"/>`;
      content += `<line class="chart-line chart-line--current" clip-path="url(#${uid}-gclip)" x1="${px(0)}" y1="${py(1)}" x2="${px(Z_DOMAIN.max)}" y2="${py(1)}"/>`;
      content += `<line class="chart-line chart-line--step-jump" clip-path="url(#${uid}-gclip)" x1="${px(0)}" y1="${py(0)}" x2="${px(0)}" y2="${py(1)}"/>`;
      content += `<circle class="chart-point chart-point--hollow" cx="${px(0)}" cy="${py(0)}" r="4"/>`;
      content += `<circle class="chart-point chart-point--current" cx="${px(0)}" cy="${py(1)}" r="4"/>`;
    } else {
      const points = [];
      const samples = 200;
      for (let i = 0; i <= samples; i += 1) {
        const sampleZ = Z_DOMAIN.min + ((Z_DOMAIN.max - Z_DOMAIN.min) * i) / samples;
        const sampleY = clamp(act.fn(sampleZ), act.yDomain.min, act.yDomain.max);
        points.push(`${px(sampleZ).toFixed(2)},${py(sampleY).toFixed(2)}`);
      }
      content += `<polyline class="chart-line chart-line--current" clip-path="url(#${uid}-gclip)" points="${points.join(' ')}"/>`;
    }

    // Marker for current z
    const markerZ = clamp(z, Z_DOMAIN.min, Z_DOMAIN.max);
    const markerY = clamp(act.fn(z), act.yDomain.min, act.yDomain.max);
    content += `<line class="guide-line guide-line--teal" x1="${px(markerZ)}" y1="${py(markerY)}" x2="${px(markerZ)}" y2="${py(0)}"/>`;
    content += `<line class="guide-line guide-line--teal" x1="${px(markerZ)}" y1="${py(markerY)}" x2="${px(0)}" y2="${py(markerY)}"/>`;
    content += `<circle class="current-point-ring" cx="${px(markerZ)}" cy="${py(markerY)}" r="9"/>`;
    content += `<circle class="current-point" cx="${px(markerZ)}" cy="${py(markerY)}" r="5"/>`;
    const labelAnchor = markerZ > 2.5 ? 'end' : 'start';
    const labelX = px(markerZ) + (labelAnchor === 'end' ? -10 : 10);
    const labelY = clamp(py(markerY) - 11, gm.top + 14, gm.top + plotH - 4);
    content += `<text class="chart-annotation chart-annotation--strong" x="${labelX}" y="${labelY}" text-anchor="${labelAnchor}">z = ${fmt(z, 2)}, y = ${fmt(y, 2)}</text>`;
    if (z < Z_DOMAIN.min || z > Z_DOMAIN.max) {
      content += `<text class="chart-annotation" x="${gm.left + plotW - 8}" y="${gm.top + 16}" text-anchor="end">Marker pinned at edge: z is outside the plotted range</text>`;
    }

    graphSvg.innerHTML = content;
  }

  function renderReadouts(result) {
    const { terms, z, y, act } = result;
    const productParts = terms.map((term) => fmtSigned(term, 2));
    const signedProducts = productParts.map((text, index) => (index === 0 ? text : `${text.startsWith('-') || text.startsWith('−') ? '−' : '+'} ${text.replace(/^[+−-]\s*/, '')}`)).join(' ');

    graphTitle.textContent = `${act.label} activation`;
    graphFormula.textContent = act.formula;

    readoutEl.innerHTML = `
      <div class="calc-box__label">Weighted sum</div>
      <div class="calc-box__line">z = (${fmt(state.w[0], 2)})(${fmt(state.x[0], 2)}) + (${fmt(state.w[1], 2)})(${fmt(state.x[1], 2)}) + (${fmt(state.w[2], 2)})(${fmt(state.x[2], 2)}) + (${fmt(state.b, 2)})</div>
      <div class="calc-box__line calc-box__line--muted">z = ${signedProducts} ${state.b < 0 ? '−' : '+'} ${fmt(Math.abs(state.b), 2)} = <strong>${fmt(z, 2)}</strong></div>
      <div class="calc-box__result">y = ${act.short.replace('(z)', `(${fmt(z, 2)})`)} = <strong>${fmt(y, 3)}</strong></div>
      <div class="calc-box__meta">${state.activation === 'step' ? (z >= 0 ? 'z ≥ 0, so the neuron fires: output 1.' : 'z < 0, so the neuron stays off: output 0.') : state.activation === 'sigmoid' ? 'The sigmoid output is always strictly between 0 and 1.' : z > 0 ? 'z is positive, so ReLU passes it through unchanged.' : 'z is negative, so ReLU outputs 0.'}</div>
    `;

    xInputs.forEach((input, i) => {
      input.value = String(state.x[i]);
      $(`[data-role="x-out-${i}"]`, root).textContent = fmtFixed(state.x[i], 2);
    });
    wInputs.forEach((input, i) => {
      input.value = String(state.w[i]);
      $(`[data-role="w-out-${i}"]`, root).textContent = fmtSigned(state.w[i], 2);
    });
    bInput.value = String(state.b);
    $('[data-role="b-out"]', root).textContent = fmtSigned(state.b, 2);

    activationBtns.forEach((button) => {
      const active = button.dataset.activation === state.activation;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function renderAll() {
    const result = compute();
    renderDiagram(result.z);
    renderGraph(result.z, result.y);
    renderReadouts(result);
  }

  xInputs.forEach((input, i) => {
    input.addEventListener('input', () => {
      state.x[i] = Number(input.value);
      renderAll();
    });
  });
  wInputs.forEach((input, i) => {
    input.addEventListener('input', () => {
      state.w[i] = Number(input.value);
      renderAll();
    });
  });
  bInput.addEventListener('input', () => {
    state.b = Number(bInput.value);
    renderAll();
  });

  root.addEventListener('click', (event) => {
    const activationButton = event.target.closest('[data-activation]');
    if (activationButton) {
      state.activation = activationButton.dataset.activation;
      renderAll();
      return;
    }
    if (event.target.closest('[data-action="reset"]')) {
      state.x = [...DEFAULTS.x];
      state.w = [...DEFAULTS.w];
      state.b = DEFAULTS.b;
      state.activation = DEFAULTS.activation;
      renderAll();
    }
  });

  renderAll();
  return () => {};
}
