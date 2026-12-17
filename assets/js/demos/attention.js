import { clamp, dot, fmt, fmtFixed, fmtPct, softmax, $, $$ } from '../utils.js';

// A small, transparent self-attention model.
// Each token gets a 4-dimensional hand-designed "meaning" vector:
//   [entity-like, action-like, grammar-like, reference/modifier-like]
// Fixed matrices W_Q and W_K turn embeddings into queries and keys; W_V is the identity.
// The attention calculation itself (scores, scaling, softmax, weighted values) is exact.

const CLASS_EMBEDDINGS = {
  noun: [1.0, 0.0, 0.1, 0.0],
  pronoun: [0.7, 0.0, 0.2, 0.9],
  verb: [0.15, 1.0, 0.1, 0.0],
  function: [0.0, 0.0, 1.0, 0.0],
  adjective: [0.55, 0.0, 0.15, 0.25],
  punct: [0.0, 0.0, 0.4, 0.1],
};

const WORD_CLASSES = {
  the: 'function', a: 'function', an: 'function', on: 'function', by: 'function', from: 'function',
  into: 'function', because: 'function', of: 'function', with: 'function', and: 'function', to: 'function',
  in: 'function', for: 'function',
  cat: 'noun', mat: 'noun', bank: 'noun', river: 'noun', water: 'noun', pitcher: 'noun', glass: 'noun',
  dog: 'noun', park: 'noun', ball: 'noun', scientist: 'noun', star: 'noun', telescope: 'noun',
  sat: 'verb', was: 'verb', poured: 'verb', saw: 'verb', watched: 'verb', chased: 'verb', studied: 'verb',
  is: 'verb', has: 'verb', runs: 'verb',
  it: 'pronoun', she: 'pronoun', he: 'pronoun', they: 'pronoun', her: 'pronoun', his: 'pronoun',
  warm: 'adjective', steep: 'adjective', bright: 'adjective', small: 'adjective', old: 'adjective',
  '.': 'punct', ',': 'punct', '!': 'punct', '?': 'punct',
};

const W_Q = [
  [0.0, 0.0, 0.0, 1.4],
  [1.05, 0.49, 0.0, 0.0],
  [0.0, 0.8, 0.0, 0.0],
  [0.0, 0.0, 1.2, 0.0],
];
const W_K = [
  [1.4, 0.0, 0.0, 0.0],
  [1.4, 0.63, 0.0, 0.0],
  [0.0, 0.8, 0.0, 0.0],
  [0.0, 0.0, 1.2, 0.0],
];
// W_V is the identity matrix, so each value vector equals the token's embedding.
const D_K = 4;
const SCALE = Math.sqrt(D_K);

const SENTENCES = [
  {
    id: 'cat',
    text: 'The cat sat on the mat because it was warm.',
    focus: 7,
    hint: 'Try “it” first, then a noun such as “cat”, a verb such as “was” and a function word such as “the”.',
  },
  {
    id: 'bank',
    text: 'The bank by the river was steep.',
    focus: 1,
    hint: 'Compare “bank” and “river”, then look at the verb “was”.',
  },
  {
    id: 'pitcher',
    text: 'She poured water from the pitcher into the glass.',
    focus: 0,
    hint: '“She” is a pronoun. Which nouns receive the most attention?',
  },
];

function matVec(matrix, vector) {
  return matrix.map((row) => dot(row, vector));
}

function embeddingForToken(token) {
  const key = token.toLowerCase();
  const tokenClass = WORD_CLASSES[key] || 'noun';
  return { tokenClass, embedding: [...CLASS_EMBEDDINGS[tokenClass]] };
}

function buildModel(sentence) {
  // Split words and punctuation marks into separate tokens (a simple word-level tokeniser for the demo).
  const tokens = sentence.text.match(/[A-Za-z]+(?:['’][A-Za-z]+)?|[.,!?]/g) || [];
  const embeddings = tokens.map((token) => embeddingForToken(token).embedding);
  const classes = tokens.map((token) => embeddingForToken(token).tokenClass);
  const Q = embeddings.map((e) => matVec(W_Q, e));
  const K = embeddings.map((e) => matVec(W_K, e));
  const V = embeddings.map((e) => [...e]);
  const n = tokens.length;

  const rawScores = [];
  const scaledScores = [];
  const weights = [];
  const outputs = [];
  for (let i = 0; i < n; i += 1) {
    const rawRow = [];
    for (let j = 0; j < n; j += 1) rawRow.push(dot(Q[i], K[j]));
    const scaledRow = rawRow.map((value) => value / SCALE);
    const weightRow = softmax(scaledRow);
    rawScores.push(rawRow);
    scaledScores.push(scaledRow);
    weights.push(weightRow);
    const output = [0, 0, 0, 0];
    for (let j = 0; j < n; j += 1) {
      for (let d = 0; d < D_K; d += 1) output[d] += weightRow[j] * V[j][d];
    }
    outputs.push(output);
  }
  return { tokens, embeddings, classes, Q, K, V, rawScores, scaledScores, weights, outputs };
}

function vec(values, digits = 2) {
  return `[${values.map((value) => fmt(value, digits).replace('-', '−')).join(', ')}]`;
}

function escapeText(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function mountAttention(container) {
  const uid = `attn-${Math.random().toString(36).slice(2, 8)}`;
  container.innerHTML = `
    <div class="demo demo--attention">
      <div class="attn-top">
        <div class="attn-sentence-row">
          <div class="control attn-sentence-select">
            <label for="${uid}-sentence">Sentence</label>
            <select id="${uid}-sentence" class="select" data-role="sentence">
              ${SENTENCES.map((sentence, index) => `<option value="${index}">${sentence.text}</option>`).join('')}
            </select>
          </div>
          <div class="attn-model-badge">
            <span class="attn-model-badge__dot"></span>
            Simplified model: 1 head · dₖ = 4 · fixed weights · no training
          </div>
        </div>
        <div class="attn-token-area">
          <div class="attn-token-head">
            <div>
              <div class="demo-panel__eyebrow">Tokens</div>
              <div class="attn-token-caption">Selected token: <strong data-role="selected-token">it</strong> — percentages show how much attention it pays to each token.</div>
            </div>
            <div class="attn-token-nav">
              <button type="button" class="icon-btn icon-btn--sm" data-action="prev-token" aria-label="Select previous token">←</button>
              <button type="button" class="icon-btn icon-btn--sm" data-action="next-token" aria-label="Select next token">→</button>
            </div>
          </div>
          <div class="attn-tokens" data-role="tokens"></div>
          <p class="demo-hint" data-role="hint"></p>
        </div>
      </div>

      <div class="attn-grid">
        <div class="demo-panel attn-heatmap-panel">
          <div class="demo-panel__head">
            <div>
              <div class="demo-panel__eyebrow">Attention matrix</div>
              <h3>Rows attend to columns</h3>
            </div>
            <div class="attn-heatmap-legend" aria-hidden="true">
              <span>Low</span><i class="attn-heat-swatch"></i><span>High</span>
            </div>
          </div>
          <div class="attn-heatmap-scroll">
            <div class="attn-heatmap" data-role="heatmap"></div>
          </div>
          <p class="demo-hint">Each row is a softmax distribution: its entries add to 1.00 (100%). Click any token label to make it the selected query.</p>
        </div>

        <div class="demo-panel attn-detail-panel" data-role="detail"></div>
      </div>
    </div>
  `;

  const root = container.firstElementChild;
  const sentenceSelect = $('[data-role="sentence"]', root);
  const tokensEl = $('[data-role="tokens"]', root);
  const heatmapEl = $('[data-role="heatmap"]', root);
  const detailEl = $('[data-role="detail"]', root);
  const selectedTokenEl = $('[data-role="selected-token"]', root);
  const hintEl = $('[data-role="hint"]', root);

  const state = {
    sentenceIndex: 0,
    selected: SENTENCES[0].focus,
    model: null,
  };

  function loadSentence(index) {
    state.sentenceIndex = clamp(Number(index), 0, SENTENCES.length - 1);
    state.model = buildModel(SENTENCES[state.sentenceIndex]);
    state.selected = clamp(SENTENCES[state.sentenceIndex].focus, 0, state.model.tokens.length - 1);
  }

  function renderTokens() {
    const { tokens, weights } = state.model;
    const row = weights[state.selected];
    const maxWeight = Math.max(...row);
    tokensEl.innerHTML = tokens.map((token, index) => {
      const weight = row[index];
      const rel = maxWeight > 0 ? weight / maxWeight : 0;
      const alpha = (0.05 + 0.55 * rel).toFixed(3);
      const isSelected = index === state.selected;
      return `<button type="button" class="attn-token${isSelected ? ' is-selected' : ''}" data-token-index="${index}" style="--token-fill: rgba(37, 99, 235, ${alpha});" aria-pressed="${isSelected}" title="Attention weight from ${escapeText(tokens[state.selected])} to ${escapeText(token)}: ${fmt(weight, 3)}">
        <span class="attn-token__text">${escapeText(token)}</span>
        <span class="attn-token__weight">${fmtPct(weight, 1)}</span>
      </button>`;
    }).join('');
  }

  function renderHeatmap() {
    const { tokens, weights } = state.model;
    const n = tokens.length;
    const minWidth = 92 + n * 58;
    let html = `<div class="attn-heatmap__inner" style="min-width:${minWidth}px; grid-template-columns: 92px repeat(${n}, minmax(58px, 1fr));">`;
    // Header row
    html += '<div class="attn-heatmap__corner">query ↓ · key →</div>';
    tokens.forEach((token, columnIndex) => {
      html += `<button type="button" class="attn-heatmap__col-label${columnIndex === state.selected ? ' is-selected' : ''}" data-token-index="${columnIndex}" title="Select “${escapeText(token)}” as the query">${escapeText(token)}</button>`;
    });
    // Rows
    tokens.forEach((rowToken, rowIndex) => {
      const row = weights[rowIndex];
      const rowMax = Math.max(...row);
      const isSelectedRow = rowIndex === state.selected;
      html += `<button type="button" class="attn-heatmap__row-label${isSelectedRow ? ' is-selected' : ''}" data-token-index="${rowIndex}" title="Select “${escapeText(rowToken)}” as the query"><span class="attn-heatmap__row-index">${rowIndex + 1}</span>${escapeText(rowToken)}</button>`;
      row.forEach((weight, columnIndex) => {
        const rel = rowMax > 0 ? weight / rowMax : 0;
        const alpha = isSelectedRow ? 0.05 + 0.5 * rel : 0.025 + 0.22 * rel;
        const isMax = isSelectedRow && weight === rowMax;
        html += `<div class="attn-cell${isSelectedRow ? ' is-selected-row' : ''}${isMax ? ' is-max' : ''}" style="background-color: rgba(37, 99, 235, ${alpha.toFixed(3)});" title="Weight from “${escapeText(rowToken)}” to “${escapeText(tokens[columnIndex])}”: ${fmt(weight, 3)}">${fmt(weight, 2).replace(/^0/, '')}</div>`;
      });
    });
    html += '</div>';
    heatmapEl.innerHTML = html;
  }

  function renderDetail() {
    const { tokens, classes, embeddings, Q, K, V, rawScores, scaledScores, weights, outputs } = state.model;
    const i = state.selected;
    const token = tokens[i];
    const row = weights[i];
    const order = tokens.map((_, index) => index).sort((a, b) => row[b] - row[a] || a - b);
    const top = order.slice(0, 5);
    const topMax = row[order[0]];

    const topRows = top.map((j, rank) => `
      <tr>
        <td>${rank + 1}</td>
        <td><strong>${escapeText(tokens[j])}</strong></td>
        <td>${fmt(scaledScores[i][j], 3)}</td>
        <td>${fmt(row[j], 3)}</td>
        <td class="attn-weight-cell"><span class="attn-weight-bar"><i style="width:${topMax > 0 ? (row[j] / topMax) * 100 : 0}%"></i></span></td>
      </tr>`).join('');

    const fullRows = tokens.map((other, j) => `
      <tr>
        <td>${escapeText(other)}</td>
        <td class="mono-nowrap">${vec(K[j], 2)}</td>
        <td>${fmt(rawScores[i][j], 2)}</td>
        <td>${fmt(scaledScores[i][j], 3)}</td>
        <td>${fmt(Math.exp(scaledScores[i][j]), 3)}</td>
        <td>${fmt(row[j], 3)}</td>
      </tr>`).join('');

    const sumWeights = row.reduce((sum, value) => sum + value, 0);

    detailEl.innerHTML = `
      <div class="demo-panel__eyebrow">Calculation for “${escapeText(token)}”</div>
      <h3>From query to weighted output</h3>

      <div class="attn-vectors">
        <div class="attn-vector">
          <div class="attn-vector__label">Token embedding <span class="attn-feature-tag">${classes[i]}</span></div>
          <code>e = ${vec(embeddings[i], 2)}</code>
        </div>
        <div class="attn-vector attn-vector--highlight">
          <div class="attn-vector__label">Query <span>q = eW<sub>Q</sub></span></div>
          <code>q = ${vec(Q[i], 2)}</code>
        </div>
      </div>

      <div class="attn-formula-line">
        <span>scaled score</span>
        <code>s<sub>ij</sub> = (q<sub>i</sub> · k<sub>j</sub>) / √d<sub>k</sub> = (q<sub>i</sub> · k<sub>j</sub>) / 2</code>
      </div>

      <div class="attn-detail-block">
        <div class="attn-detail-block__head">
          <span>Top 5 attended tokens</span>
          <span>row sum = ${fmt(sumWeights, 3)}</span>
        </div>
        <div class="table-wrap table-wrap--tight">
          <table class="mini-table attn-top-table">
            <thead><tr><th>#</th><th>Token</th><th>Scaled score</th><th>Weight</th><th>Relative</th></tr></thead>
            <tbody>${topRows}</tbody>
          </table>
        </div>
      </div>

      <div class="attn-detail-block">
        <div class="attn-detail-block__head">
          <span>Weighted output</span>
          <span>o<sub>i</sub> = Σ<sub>j</sub> w<sub>ij</sub> v<sub>j</sub></span>
        </div>
        <code class="attn-output-vector">o = ${vec(outputs[i], 3)}</code>
        <p class="attn-detail-note">Values are the token embeddings (W<sub>V</sub> = I), so the output mixes the features of all tokens in proportion to their attention weights.</p>
      </div>

      <details class="attn-full-details">
        <summary>Show the full calculation for all ${tokens.length} tokens</summary>
        <div class="table-wrap table-wrap--tight attn-full-table">
          <table class="mini-table">
            <thead><tr><th>Key token</th><th>Key vector k<sub>j</sub></th><th>Raw q·k</th><th>Scaled</th><th>exp(score)</th><th>Weight</th></tr></thead>
            <tbody>${fullRows}</tbody>
          </table>
        </div>
        <p class="attn-detail-note">Raw score = q·k; scaled score = raw / √4 = raw / 2; weight = exp(scaled score) / sum of exp(scaled scores). Rounded values may differ by 0.001.</p>
      </details>
    `;
  }

  function renderAll() {
    const sentence = SENTENCES[state.sentenceIndex];
    const { tokens } = state.model;
    selectedTokenEl.textContent = `“${tokens[state.selected]}”`;
    hintEl.textContent = sentence.hint;
    sentenceSelect.value = String(state.sentenceIndex);
    renderTokens();
    renderHeatmap();
    renderDetail();
  }

  sentenceSelect.addEventListener('change', () => {
    loadSentence(Number(sentenceSelect.value));
    renderAll();
  });

  root.addEventListener('click', (event) => {
    const tokenButton = event.target.closest('[data-token-index]');
    if (tokenButton) {
      state.selected = Number(tokenButton.dataset.tokenIndex);
      renderAll();
      return;
    }
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const count = state.model.tokens.length;
    if (actionButton.dataset.action === 'prev-token') {
      state.selected = (state.selected - 1 + count) % count;
      renderAll();
    } else if (actionButton.dataset.action === 'next-token') {
      state.selected = (state.selected + 1) % count;
      renderAll();
    }
  });

  loadSentence(0);
  renderAll();
  return () => {};
}
