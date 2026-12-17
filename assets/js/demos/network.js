import { clamp, fmt, fmtFixed, mulberry32, sigmoid, formatVector, $, $$ } from '../utils.js';

const DEFAULTS = {
  inputs: [0.8, 0.3],
  layers: [3, 2],
  seed: 7,
};

const XOR_WEIGHTS = [
  { W: [[20, 20], [20, 20]], b: [-10, -30] },
  { W: [[20, -20]], b: [-10] },
];

const SVG = { width: 760, height: 400 };
const NODE_RADIUS = 17;
const SUPERSCRIPTS = ['¹', '²', '³', '⁴'];

function buildRandomWeights(layers, seed) {
  const sizes = [2, ...layers, 1];
  const seedNumber = seed * 9973 + sizes.reduce((acc, size, index) => acc + size * (index + 3), 0);
  const rand = mulberry32(seedNumber);
  const weights = [];
  for (let l = 0; l < sizes.length - 1; l += 1) {
    const inputs = sizes[l];
    const outputs = sizes[l + 1];
    const W = [];
    const b = [];
    for (let j = 0; j < outputs; j += 1) {
      const row = [];
      for (let i = 0; i < inputs; i += 1) {
        row.push(Math.round((rand() * 2 - 1) * 1.4 * 100) / 100);
      }
      W.push(row);
      b.push(Math.round((rand() * 2 - 1) * 0.4 * 100) / 100);
    }
    weights.push({ W, b });
  }
  return weights;
}

function forward(inputs, weights) {
  const activations = [inputs.slice()];
  const preActivations = [];
  let current = inputs.slice();
  for (const layer of weights) {
    const z = layer.W.map((row, j) => row.reduce((sum, weight, i) => sum + weight * current[i], 0) + layer.b[j]);
    const a = z.map((value) => sigmoid(value));
    preActivations.push(z);
    activations.push(a);
    current = a;
  }
  return { activations, preActivations };
}

function formatMatrix(matrix) {
  return matrix
    .map((row) => `[ ${row.map((value) => fmtFixed(value, 2).padStart(6)).join('  ')} ]`)
    .join('\n');
}

function formatBias(vector) {
  return `[ ${vector.map((value) => fmtFixed(value, 2).padStart(6)).join('  ')} ]`;
}

export function mountNetwork(container) {
  const uid = `nn-${Math.random().toString(36).slice(2, 8)}`;
  container.innerHTML = `
    <div class="demo demo--network">
      <div class="demo__grid demo__grid--chart-controls">
        <div class="demo-panel demo-panel--chart">
          <div class="demo-panel__head">
            <div>
              <div class="demo-panel__eyebrow">Network diagram</div>
              <h3>Forward propagation</h3>
            </div>
            <div class="demo-legend" aria-hidden="true">
              <span><i class="legend-line legend-line--blue"></i>Positive weight</span>
              <span><i class="legend-line legend-line--orange"></i>Negative weight</span>
              <span class="legend-note">node shade = activation</span>
            </div>
          </div>
          <div class="demo-svg-wrap">
            <svg class="demo-svg" data-role="diagram" viewBox="0 0 ${SVG.width} ${SVG.height}" role="img" aria-label="Diagram of a fully connected neural network with adjustable hidden layers"></svg>
          </div>
          <p class="demo-hint">Each edge is a weight. Blue edges are positive, orange edges are negative; thicker edges mean larger weights.</p>
        </div>

        <div class="demo-panel demo-panel--controls">
          <div class="demo-panel__eyebrow">Inputs</div>
          <div class="control control--compact">
            <div class="control__head">
              <label for="${uid}-x0">Input x₁</label>
              <output for="${uid}-x0" data-role="x-out-0">0.80</output>
            </div>
            <input id="${uid}-x0" class="range" type="range" min="0" max="1" step="0.01" value="0.8" data-role="x-0">
          </div>
          <div class="control control--compact">
            <div class="control__head">
              <label for="${uid}-x1">Input x₂</label>
              <output for="${uid}-x1" data-role="x-out-1">0.30</output>
            </div>
            <input id="${uid}-x1" class="range" type="range" min="0" max="1" step="0.01" value="0.3" data-role="x-1">
          </div>

          <div class="control-group">
            <div class="control-group__title">Hidden layers</div>
            <div class="arch-list" data-role="arch-list"></div>
            <button type="button" class="btn btn--outline btn--sm btn--block" data-action="add-layer">+ Add hidden layer</button>
          </div>

          <div class="demo-actions">
            <button type="button" class="btn btn--primary btn--sm" data-action="new-weights">New weights</button>
            <button type="button" class="btn btn--outline btn--sm" data-action="xor">XOR preset</button>
            <button type="button" class="btn btn--ghost btn--sm" data-action="reset">Reset</button>
          </div>

          <div class="nn-output" data-role="output"></div>
        </div>
      </div>

      <div class="nn-layers-section">
        <div class="nn-layers-head">
          <div>
            <div class="demo-panel__eyebrow">Layer by layer</div>
            <h3>z = Wx + b, then a = σ(z)</h3>
          </div>
          <span class="nn-param-count" data-role="param-count"></span>
        </div>
        <div class="nn-layer-cards" data-role="layer-cards" role="tablist" aria-label="Network layers"></div>
        <div class="nn-layer-detail" data-role="layer-detail"></div>
      </div>
    </div>
  `;

  const root = container.firstElementChild;
  const diagramSvg = $('[data-role="diagram"]', root);
  const xInputs = [0, 1].map((i) => $(`[data-role="x-${i}"]`, root));
  const archList = $('[data-role="arch-list"]', root);
  const addLayerBtn = $('[data-action="add-layer"]', root);
  const outputEl = $('[data-role="output"]', root);
  const layerCardsEl = $('[data-role="layer-cards"]', root);
  const layerDetailEl = $('[data-role="layer-detail"]', root);
  const paramCountEl = $('[data-role="param-count"]', root);

  const state = {
    inputs: [...DEFAULTS.inputs],
    layers: [...DEFAULTS.layers],
    seed: DEFAULTS.seed,
    weights: [],
    preset: null,
    selectedLayer: 0,
  };

  function regenerate() {
    state.weights = buildRandomWeights(state.layers, state.seed);
    state.preset = null;
  }

  function layerTransitionCount() {
    return state.layers.length + 1;
  }

  function countParameters() {
    return state.weights.reduce((total, layer) => {
      const weightCount = layer.W.reduce((sum, row) => sum + row.length, 0);
      return total + weightCount + layer.b.length;
    }, 0);
  }

  function columnName(columnIndex) {
    if (columnIndex === 0) return 'Input';
    if (columnIndex === layerTransitionCount()) return 'Output';
    return `Hidden ${columnIndex}`;
  }

  const SUBSCRIPTS = ['₁', '₂', '₃', '₄', '₅'];

  function nodeSubscript(layerIndex, nodeIndex) {
    return `${SUBSCRIPTS[nodeIndex] || nodeIndex + 1}${layerIndex > 0 ? SUPERSCRIPTS[layerIndex - 1] : ''}`;
  }

  function renderDiagram(result) {
    const { activations } = result;
    const columnCount = state.layers.length + 2;
    const sizes = [2, ...state.layers, 1];
    const maxNodes = Math.max(...sizes);
    const height = Math.max(400, maxNodes * 64 + 112);
    diagramSvg.setAttribute('viewBox', `0 0 ${SVG.width} ${height}`);

    const xForColumn = (index) => 92 + index * ((SVG.width - 184) / (columnCount - 1));
    const yForNode = (index, count) => {
      const top = 58;
      const bottom = height - 86;
      if (count === 1) return (top + bottom) / 2;
      return top + (index * (bottom - top)) / (count - 1);
    };

    const positions = sizes.map((count, columnIndex) =>
      Array.from({ length: count }, (_, nodeIndex) => ({
        x: xForColumn(columnIndex),
        y: yForNode(nodeIndex, count),
      })),
    );

    let svgContent = `<rect class="chart-bg" x="0" y="0" width="${SVG.width}" height="${height}" rx="10"/>`;

    // Column headers
    sizes.forEach((_, columnIndex) => {
      svgContent += `<text class="nn-column-title" x="${xForColumn(columnIndex)}" y="26" text-anchor="middle">${columnName(columnIndex)}</text>`;
    });

    // Edges
    for (let l = 0; l < state.weights.length; l += 1) {
      const layer = state.weights[l];
      const fromPositions = positions[l];
      const toPositions = positions[l + 1];
      for (let j = 0; j < layer.W.length; j += 1) {
        for (let i = 0; i < layer.W[j].length; i += 1) {
          const weight = layer.W[j][i];
          const magnitude = Math.min(1, Math.abs(weight) / 1.5);
          const color = weight >= 0 ? 'var(--accent)' : 'var(--warm)';
          const opacity = (0.22 + 0.42 * magnitude).toFixed(2);
          const width = (0.8 + 2.4 * magnitude).toFixed(2);
          svgContent += `<line x1="${fromPositions[i].x.toFixed(1)}" y1="${fromPositions[i].y.toFixed(1)}" x2="${toPositions[j].x.toFixed(1)}" y2="${toPositions[j].y.toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}"/>`;
        }
      }
    }

    // Nodes and labels
    sizes.forEach((count, columnIndex) => {
      positions[columnIndex].forEach((pos, nodeIndex) => {
        const value = activations[columnIndex][nodeIndex];
        const strength = clamp(value, 0, 1);
        const isInput = columnIndex === 0;
        const isOutput = columnIndex === sizes.length - 1;
        let name;
        if (isInput) name = `x${nodeSubscript(0, nodeIndex)}`;
        else if (isOutput) name = 'ŷ';
        else name = `h${nodeSubscript(columnIndex, nodeIndex)}`;
        const fill = isInput ? 'var(--teal)' : isOutput ? 'var(--highlight)' : 'var(--accent)';
        const fillOpacity = isInput ? 0.16 + 0.5 * strength : 0.14 + 0.68 * strength;
        const strokeColor = isInput ? 'var(--teal)' : isOutput ? 'var(--highlight)' : 'var(--accent)';
        svgContent += `<circle cx="${pos.x}" cy="${pos.y}" r="${NODE_RADIUS}" fill="${fill}" fill-opacity="${fillOpacity.toFixed(2)}" stroke="${strokeColor}" stroke-width="1.8"/>`;
        svgContent += `<text class="nn-node-name" x="${pos.x}" y="${pos.y + NODE_RADIUS + 15}" text-anchor="middle">${name}</text>`;
        svgContent += `<text class="nn-node-value" x="${pos.x}" y="${pos.y + NODE_RADIUS + 29}" text-anchor="middle">${fmtFixed(value, 2)}</text>`;
      });
    });

    diagramSvg.innerHTML = svgContent;
  }

  function renderArchitecture() {
    archList.innerHTML = state.layers.map((count, index) => `
      <div class="arch-row">
        <span class="arch-row__name">Hidden ${index + 1}</span>
        <div class="arch-stepper">
          <button type="button" class="icon-btn icon-btn--sm" data-arch="dec" data-layer-index="${index}" aria-label="Remove one neuron from hidden layer ${index + 1}" ${count <= 1 ? 'disabled' : ''}>−</button>
          <span class="arch-stepper__count" aria-label="${count} neurons">${count}</span>
          <button type="button" class="icon-btn icon-btn--sm" data-arch="inc" data-layer-index="${index}" aria-label="Add one neuron to hidden layer ${index + 1}" ${count >= 5 ? 'disabled' : ''}>+</button>
        </div>
        <button type="button" class="icon-btn icon-btn--sm" data-arch="remove" data-layer-index="${index}" aria-label="Remove hidden layer ${index + 1}" ${state.layers.length <= 1 ? 'disabled' : ''}>×</button>
      </div>
    `).join('');
    addLayerBtn.disabled = state.layers.length >= 3;
    addLayerBtn.textContent = state.layers.length >= 3 ? 'Maximum 3 hidden layers' : '+ Add hidden layer';
  }

  function renderLayerCards(result) {
    const { activations } = result;
    const cards = [];
    let html = '';
    for (let l = 0; l < layerTransitionCount(); l += 1) {
      const isOutput = l === layerTransitionCount() - 1;
      const prevName = l === 0 ? 'Input' : `Hidden ${l}`;
      const currName = isOutput ? 'Output' : `Hidden ${l + 1}`;
      const count = state.weights[l].b.length;
      cards.push(`${currName}: ${formatVector(activations[l + 1], 2)}`);
      html += `
        <button type="button" class="nn-layer-card${state.selectedLayer === l ? ' is-active' : ''}" data-layer-card="${l}" role="tab" aria-selected="${state.selectedLayer === l}">
          <span class="nn-layer-card__kicker">Layer ${l + 1} · ${prevName} → ${currName}</span>
          <span class="nn-layer-card__title">${count} neuron${count === 1 ? '' : 's'}</span>
          <span class="nn-layer-card__vector">a = ${formatVector(activations[l + 1], 2)}</span>
        </button>`;
    }
    layerCardsEl.innerHTML = html;
  }

  function renderLayerDetail(result) {
    const l = clamp(state.selectedLayer, 0, layerTransitionCount() - 1);
    const layer = state.weights[l];
    const isOutput = l === layerTransitionCount() - 1;
    const prevName = l === 0 ? 'Input x' : `Hidden ${l} output a${SUPERSCRIPTS[l - 1] || ''}`;
    const currName = isOutput ? 'Output ŷ' : `Hidden ${l + 1} output a${SUPERSCRIPTS[l] || ''}`;
    const z = result.preActivations[l];
    const a = result.activations[l + 1];
    const inputVector = result.activations[l];
    layerDetailEl.innerHTML = `
      <div class="nn-detail__head">
        <div>
          <div class="demo-panel__eyebrow">Layer ${l + 1} calculation</div>
          <h4>${prevName} → ${currName}</h4>
        </div>
        <div class="nn-detail__dims">W: ${layer.b.length} × ${inputVector.length} · b: ${layer.b.length}</div>
      </div>
      <div class="nn-detail__grid">
        <div class="nn-matrix">
          <div class="nn-matrix__label">Weight matrix W</div>
          <pre>${formatMatrix(layer.W)}</pre>
        </div>
        <div class="nn-vector-block">
          <div class="nn-matrix__label">Input vector</div>
          <pre>${formatVector(inputVector, 2)}</pre>
          <div class="nn-matrix__label">Bias vector b</div>
          <pre>${formatBias(layer.b)}</pre>
        </div>
        <div class="nn-vector-block">
          <div class="nn-matrix__label">Pre-activation z = Wx + b</div>
          <pre>${formatVector(z, 3)}</pre>
          <div class="nn-matrix__label">Output a = σ(z)</div>
          <pre class="nn-output-vector">${formatVector(a, 3)}</pre>
        </div>
      </div>
    `;
  }

  function renderReadouts(result) {
    const output = result.activations[result.activations.length - 1][0];
    const hiddenCount = state.layers.length;
    paramCountEl.textContent = `${countParameters()} parameters · ${hiddenCount} hidden layer${hiddenCount === 1 ? '' : 's'}`;
    outputEl.innerHTML = `
      <div class="nn-output__label">Network output</div>
      <div class="nn-output__value" data-role="output-value">ŷ = ${fmt(output, 4)}</div>
      <div class="nn-output__meta">${state.preset === 'xor' ? 'XOR preset: large weights make sigmoid act like a sharp switch. Try inputs 0 or 1.' : 'Random fixed weights. Press “New weights” for another sample.'}</div>
    `;
    xInputs.forEach((input, i) => {
      input.value = String(state.inputs[i]);
      $(`[data-role="x-out-${i}"]`, root).textContent = fmtFixed(state.inputs[i], 2);
    });
  }

  function renderAll() {
    state.selectedLayer = clamp(state.selectedLayer, 0, layerTransitionCount() - 1);
    const result = forward(state.inputs, state.weights);
    renderArchitecture();
    renderDiagram(result);
    renderReadouts(result);
    renderLayerCards(result);
    renderLayerDetail(result);
  }

  xInputs.forEach((input, i) => {
    input.addEventListener('input', () => {
      state.inputs[i] = Number(input.value);
      renderAll();
    });
  });

  root.addEventListener('click', (event) => {
    const archButton = event.target.closest('[data-arch]');
    if (archButton) {
      if (archButton.disabled) return;
      const index = Number(archButton.dataset.layerIndex);
      const action = archButton.dataset.arch;
      if (action === 'inc' && state.layers[index] < 5) state.layers[index] += 1;
      else if (action === 'dec' && state.layers[index] > 1) state.layers[index] -= 1;
      else if (action === 'remove' && state.layers.length > 1) state.layers.splice(index, 1);
      regenerate();
      state.selectedLayer = clamp(state.selectedLayer, 0, layerTransitionCount() - 1);
      renderAll();
      return;
    }

    const layerCard = event.target.closest('[data-layer-card]');
    if (layerCard) {
      state.selectedLayer = Number(layerCard.dataset.layerCard);
      const result = forward(state.inputs, state.weights);
      renderLayerCards(result);
      renderLayerDetail(result);
      return;
    }

    const actionButton = event.target.closest('[data-action]');
    if (!actionButton || actionButton.disabled) return;
    const action = actionButton.dataset.action;
    if (action === 'add-layer') {
      if (state.layers.length >= 3) return;
      state.layers.push(3);
      regenerate();
      renderAll();
    } else if (action === 'new-weights') {
      state.seed += 1;
      regenerate();
      renderAll();
    } else if (action === 'xor') {
      state.layers = [2];
      state.weights = XOR_WEIGHTS.map((layer) => ({ W: layer.W.map((row) => [...row]), b: [...layer.b] }));
      state.inputs = [1, 0];
      state.preset = 'xor';
      state.selectedLayer = 0;
      renderAll();
    } else if (action === 'reset') {
      state.inputs = [...DEFAULTS.inputs];
      state.layers = [...DEFAULTS.layers];
      state.seed = DEFAULTS.seed;
      state.selectedLayer = 0;
      regenerate();
      renderAll();
    }
  });

  regenerate();
  renderAll();
  return () => {};
}
