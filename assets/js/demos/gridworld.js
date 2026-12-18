import { $, fmtFixed, mulberry32 } from '../utils.js';

// A small deterministic grid world for tabular Q-learning.
// Coordinates are (c = column, r = row); row 0 is the top row.
const COLS = 6;
const ROWS = 5;
const START = { c: 0, r: 4 };
const GOAL = { c: 5, r: 0 };
const HAZARDS = [
  { c: 2, r: 1 },
  { c: 3, r: 3 },
];

const ACTIONS = [
  { id: 'up', dc: 0, dr: -1, arrow: '↑', label: 'Up' },
  { id: 'right', dc: 1, dr: 0, arrow: '→', label: 'Right' },
  { id: 'down', dc: 0, dr: 1, arrow: '↓', label: 'Down' },
  { id: 'left', dc: -1, dr: 0, arrow: '←', label: 'Left' },
];

const GOAL_REWARD = 10;
const HAZARD_REWARD = -10;
const STEP_REWARD = -1;
const MAX_STEPS = 60;
const DEFAULT_SEED = 2026;
const DEFAULTS = { epsilon: 0.2, alpha: 0.2, gamma: 0.9 };

const minus = (text) => String(text).replace('-', '−');
const sameCell = (a, b) => Boolean(a && b && a.c === b.c && a.r === b.r);
const isGoal = (c, r) => c === GOAL.c && r === GOAL.r;
const isHazard = (c, r) => HAZARDS.some((h) => h.c === c && h.r === r);
const isStart = (c, r) => c === START.c && r === START.r;
const cellKey = (c, r) => `${c}-${r}`;

function makeTable() {
  return Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => new Array(ACTIONS.length).fill(0)));
}

function argmax(values, random = null) {
  const best = Math.max(...values);
  const ties = [];
  for (let i = 0; i < values.length; i += 1) {
    if (Math.abs(values[i] - best) < 1e-9) ties.push(i);
  }
  if (random && ties.length > 1) return ties[Math.floor(random() * ties.length)];
  return ties[0];
}

function step(c, r, actionIndex) {
  const action = ACTIONS[actionIndex];
  let nc = c + action.dc;
  let nr = r + action.dr;
  if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) {
    nc = c;
    nr = r;
  }
  if (isGoal(nc, nr)) return { c: nc, r: nr, reward: GOAL_REWARD, done: true, terminal: 'goal' };
  if (isHazard(nc, nr)) return { c: nc, r: nr, reward: HAZARD_REWARD, done: true, terminal: 'hazard' };
  return { c: nc, r: nr, reward: STEP_REWARD, done: false, terminal: null };
}

export function mountGridWorld(container) {
  const uid = `gw-${Math.random().toString(36).slice(2, 8)}`;
  container.innerHTML = `
    <div class="demo demo--gridworld">
      <div class="demo__grid demo__grid--chart-controls">
        <div class="demo-panel demo-panel--chart">
          <div class="demo-panel__head">
            <div>
              <div class="demo-panel__eyebrow">Tabular Q-learning</div>
              <h3>The learning agent</h3>
            </div>
            <div class="demo-legend" aria-hidden="true">
              <span><i class="legend-dot legend-dot--blue"></i>Start</span>
              <span><i class="legend-dot legend-dot--teal"></i>Goal +10</span>
              <span><i class="legend-dot legend-dot--purple"></i>Hazard −10</span>
            </div>
          </div>
          <div class="gw-grid" data-role="grid" role="group" aria-label="Six column by five row grid world. S marks the start, G the goal and X the hazards."></div>
          <p class="demo-hint">Each cell shows the agent’s current best action and its estimated state value — the largest Q-value for that cell. The dashed trail is a greedy evaluation run with exploration switched off; it is not used for learning.</p>
        </div>

        <div class="demo-panel demo-panel--controls">
          <div class="demo-panel__eyebrow">Training</div>
          <div class="status-row">
            <span class="status-pill status-pill--idle" data-role="status">Untrained</span>
            <span class="status-row__meta" data-role="episodes">0 episodes</span>
          </div>

          <div class="metric-grid metric-grid--three">
            <div class="metric-card">
              <div class="metric-card__label">Path steps</div>
              <div class="metric-card__value" data-role="steps">—</div>
              <div class="metric-card__sub">max 60</div>
            </div>
            <div class="metric-card">
              <div class="metric-card__label">Path reward</div>
              <div class="metric-card__value" data-role="reward">—</div>
              <div class="metric-card__sub">goal +10, step −1</div>
            </div>
            <div class="metric-card">
              <div class="metric-card__label">Reached goal</div>
              <div class="metric-card__value" data-role="goal">—</div>
              <div class="metric-card__sub">last evaluation</div>
            </div>
          </div>

          <div class="control">
            <div class="control__head">
              <label for="${uid}-eps">Exploration ε</label>
              <output for="${uid}-eps" data-role="eps-out">0.20</output>
            </div>
            <input id="${uid}-eps" class="range" type="range" min="0" max="0.5" step="0.01" value="${DEFAULTS.epsilon}" data-role="eps">
            <div class="range-scale"><span>0 · always greedy</span><span>0.5 · often random</span></div>
          </div>

          <div class="control">
            <div class="control__head">
              <label for="${uid}-alpha">Learning rate α</label>
              <output for="${uid}-alpha" data-role="alpha-out">0.20</output>
            </div>
            <input id="${uid}-alpha" class="range" type="range" min="0.05" max="0.5" step="0.01" value="${DEFAULTS.alpha}" data-role="alpha">
            <div class="range-scale"><span>0.05 · slow</span><span>0.50 · fast</span></div>
          </div>

          <div class="control">
            <div class="control__head">
              <label for="${uid}-gamma">Discount factor γ</label>
              <output for="${uid}-gamma" data-role="gamma-out">0.90</output>
            </div>
            <input id="${uid}-gamma" class="range" type="range" min="0" max="0.99" step="0.01" value="${DEFAULTS.gamma}" data-role="gamma">
            <div class="range-scale"><span>0 · only now</span><span>0.99 · very patient</span></div>
          </div>

          <div class="demo-actions">
            <button type="button" class="btn btn--primary btn--sm" data-action="train-100">Train 100 episodes</button>
            <button type="button" class="btn btn--outline btn--sm" data-action="train-20">Train 20</button>
            <button type="button" class="btn btn--outline btn--sm" data-action="train-1">Train 1</button>
            <button type="button" class="btn btn--ghost btn--sm" data-action="reset">Reset</button>
          </div>
          <p class="demo-hint" data-role="control-note">Slider changes apply to future training episodes. Reset clears the Q-table and restores the defaults.</p>

          <div class="gw-detail" data-role="detail" aria-live="polite"></div>
        </div>
      </div>
    </div>
  `;

  const root = container.firstElementChild;
  const gridEl = $('[data-role="grid"]', root);
  const detailEl = $('[data-role="detail"]', root);
  const statusEl = $('[data-role="status"]', root);
  const episodesEl = $('[data-role="episodes"]', root);
  const stepsEl = $('[data-role="steps"]', root);
  const rewardEl = $('[data-role="reward"]', root);
  const goalEl = $('[data-role="goal"]', root);
  const epsInput = $('[data-role="eps"]', root);
  const alphaInput = $('[data-role="alpha"]', root);
  const gammaInput = $('[data-role="gamma"]', root);
  const epsOut = $('[data-role="eps-out"]', root);
  const alphaOut = $('[data-role="alpha-out"]', root);
  const gammaOut = $('[data-role="gamma-out"]', root);

  const cellEls = {};
  let Q = makeTable();
  let rng = mulberry32(DEFAULT_SEED);
  let episodes = 0;
  let evaluation = null;
  let selected = { c: START.c, r: START.r };
  const state = { epsilon: DEFAULTS.epsilon, alpha: DEFAULTS.alpha, gamma: DEFAULTS.gamma };

  // Build the grid once; each cell is a button so it can be selected for inspection.
  let gridHTML = '';
  for (let r = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLS; c += 1) {
      gridHTML += `<button type="button" class="gw-cell" data-cell="${cellKey(c, r)}"></button>`;
    }
  }
  gridEl.innerHTML = gridHTML;
  Object.values(gridEl.querySelectorAll('[data-cell]')).forEach((el) => {
    const [c, r] = el.dataset.cell.split('-').map(Number);
    el._cell = { c, r };
    cellEls[cellKey(c, r)] = el;
  });

  function trainEpisode() {
    let c = START.c;
    let r = START.r;
    for (let t = 0; t < MAX_STEPS; t += 1) {
      let action;
      if (rng() < state.epsilon) {
        action = Math.floor(rng() * ACTIONS.length);
      } else {
        action = argmax(Q[r][c], rng);
      }
      const result = step(c, r, action);
      const q = Q[r][c][action];
      const nextBest = result.done ? 0 : Math.max(...Q[result.r][result.c]);
      const target = result.reward + state.gamma * nextBest;
      Q[r][c][action] = q + state.alpha * (target - q);
      c = result.c;
      r = result.r;
      if (result.done) break;
    }
  }

  function evaluatePolicy() {
    let c = START.c;
    let r = START.r;
    const path = [{ c, r }];
    let totalReward = 0;
    for (let t = 0; t < MAX_STEPS; t += 1) {
      const action = argmax(Q[r][c]);
      const result = step(c, r, action);
      totalReward += result.reward;
      c = result.c;
      r = result.r;
      path.push({ c, r });
      if (result.done) {
        return { path, steps: t + 1, reward: totalReward, reachedGoal: result.terminal === 'goal' };
      }
    }
    return { path, steps: MAX_STEPS, reward: totalReward, reachedGoal: false };
  }

  function pathKeys() {
    const set = new Set();
    if (evaluation) evaluation.path.forEach(({ c, r }) => set.add(cellKey(c, r)));
    return set;
  }

  function cellText(c, r, q) {
    if (isGoal(c, r)) return { center: '★', value: `+${GOAL_REWARD}`, kind: 'goal' };
    if (isHazard(c, r)) return { center: '✕', value: minus(HAZARD_REWARD), kind: 'hazard' };
    const best = Math.max(...q);
    const allSame = best - Math.min(...q) < 1e-9;
    const arrow = allSame ? '·' : ACTIONS[argmax(q)].arrow;
    return { center: arrow, value: minus(fmtFixed(best, 1)), kind: isStart(c, r) ? 'start' : 'normal' };
  }

  function renderGrid() {
    const onPath = pathKeys();
    for (let r = 0; r < ROWS; r += 1) {
      for (let c = 0; c < COLS; c += 1) {
        const el = cellEls[cellKey(c, r)];
        const q = Q[r][c];
        const { center, value, kind } = cellText(c, r, q);
        const isTerminal = kind === 'goal' || kind === 'hazard';
        const bestIndex = argmax(q);
        const bestLabel = isTerminal ? '' : ` Best action: ${ACTIONS[bestIndex].label}.`;
        const valueLabel = kind === 'goal' ? 'Goal' : kind === 'hazard' ? 'Hazard' : `Value ${minus(fmtFixed(Math.max(...q), 1))}`;
        el.className = `gw-cell gw-cell--${kind}${onPath.has(cellKey(c, r)) ? ' is-path' : ''}${sameCell(selected, { c, r }) ? ' is-selected' : ''}`;
        el.innerHTML = `
          ${isStart(c, r) ? '<span class="gw-cell__badge" aria-hidden="true">S</span>' : ''}
          <span class="gw-cell__center${isTerminal ? ' gw-cell__center--glyph' : ''}" aria-hidden="true">${center}</span>
          <span class="gw-cell__value" aria-hidden="true">${value}</span>
        `;
        el.setAttribute(
          'aria-label',
          `${kind === 'goal' ? 'Goal cell' : kind === 'hazard' ? 'Hazard cell' : `Column ${c + 1}, row ${r + 1}${isStart(c, r) ? ' (start)' : ''}`}.${bestLabel} ${valueLabel}.${onPath.has(cellKey(c, r)) ? ' On the current greedy path.' : ''}`
        );
        el.setAttribute('aria-pressed', sameCell(selected, { c, r }) ? 'true' : 'false');
      }
    }
  }

  function renderDetail() {
    if (!selected) {
      detailEl.innerHTML = '<p class="gw-detail__empty">Click any cell to inspect its action-values.</p>';
      return;
    }
    const { c, r } = selected;
    if (isGoal(c, r)) {
      detailEl.innerHTML = `
        <div class="gw-detail__head"><strong>Cell (${c + 1}, ${r + 1}) · goal</strong><span>terminal</span></div>
        <p class="gw-detail__note">Entering the goal gives a reward of +10 and ends the episode. The value of a terminal state is 0 because no further rewards can be collected.</p>`;
      return;
    }
    if (isHazard(c, r)) {
      detailEl.innerHTML = `
        <div class="gw-detail__head"><strong>Cell (${c + 1}, ${r + 1}) · hazard</strong><span>terminal</span></div>
        <p class="gw-detail__note">Entering a hazard gives a reward of −10 and ends the episode. Once the agent has tried it, its Q-values around this cell usually become more negative.</p>`;
      return;
    }
    const q = Q[r][c];
    const best = Math.max(...q);
    const allZero = q.every((value) => Math.abs(value) < 1e-9);
    const rows = ACTIONS.map((action, index) => {
      const isBest = Math.abs(q[index] - best) < 1e-9 && !allZero;
      return `<li class="${isBest ? 'is-best' : ''}"><span class="gw-detail__action">${action.arrow} ${action.label}</span><span class="gw-detail__q">${minus(fmtFixed(q[index], 2))}${isBest ? ' <em>best</em>' : ''}</span></li>`;
    }).join('');
    detailEl.innerHTML = `
      <div class="gw-detail__head"><strong>Cell (${c + 1}, ${r + 1})${isStart(c, r) ? ' · start' : ''}</strong><span>V(s) = ${minus(fmtFixed(best, 2))}</span></div>
      <ul class="gw-detail__list">${rows}</ul>
      ${allZero ? '<p class="gw-detail__note">Every Q-value starts at 0. Train the agent to see these estimates change.</p>' : '<p class="gw-detail__note">Q(s,a) estimates the return from taking each action here. The agent’s arrow follows the largest value.</p>'}
    `;
  }

  function renderStatus() {
    episodesEl.textContent = `${episodes} episode${episodes === 1 ? '' : 's'}`;
    if (!evaluation) {
      statusEl.textContent = 'Untrained';
      statusEl.className = 'status-pill status-pill--idle';
      stepsEl.textContent = '—';
      rewardEl.textContent = '—';
      goalEl.textContent = '—';
      return;
    }
    if (evaluation.reachedGoal) {
      statusEl.textContent = 'Goal reached';
      statusEl.className = 'status-pill status-pill--ok';
    } else {
      statusEl.textContent = 'Still exploring';
      statusEl.className = 'status-pill status-pill--progress';
    }
    stepsEl.textContent = String(evaluation.steps);
    rewardEl.textContent = `${evaluation.reward >= 0 ? '+' : ''}${minus(fmtFixed(evaluation.reward, 1))}`;
    goalEl.textContent = evaluation.reachedGoal ? 'Yes' : 'No';
  }

  function renderAll() {
    renderGrid();
    renderDetail();
    renderStatus();
  }

  function syncOutputs() {
    epsOut.textContent = state.epsilon.toFixed(2);
    alphaOut.textContent = state.alpha.toFixed(2);
    gammaOut.textContent = state.gamma.toFixed(2);
  }

  function train(count) {
    for (let i = 0; i < count; i += 1) trainEpisode();
    episodes += count;
    evaluation = evaluatePolicy();
    renderAll();
  }

  function reset() {
    Q = makeTable();
    rng = mulberry32(DEFAULT_SEED);
    episodes = 0;
    evaluation = null;
    selected = { c: START.c, r: START.r };
    state.epsilon = DEFAULTS.epsilon;
    state.alpha = DEFAULTS.alpha;
    state.gamma = DEFAULTS.gamma;
    epsInput.value = String(DEFAULTS.epsilon);
    alphaInput.value = String(DEFAULTS.alpha);
    gammaInput.value = String(DEFAULTS.gamma);
    syncOutputs();
    renderAll();
  }

  epsInput.addEventListener('input', () => {
    state.epsilon = Number(epsInput.value);
    syncOutputs();
  });
  alphaInput.addEventListener('input', () => {
    state.alpha = Number(alphaInput.value);
    syncOutputs();
  });
  gammaInput.addEventListener('input', () => {
    state.gamma = Number(gammaInput.value);
    syncOutputs();
  });

  root.addEventListener('click', (event) => {
    const cell = event.target.closest('[data-cell]');
    if (cell && cell._cell) {
      selected = { ...cell._cell };
      renderGrid();
      renderDetail();
      return;
    }
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'train-100') train(100);
    else if (action === 'train-20') train(20);
    else if (action === 'train-1') train(1);
    else if (action === 'reset') reset();
  });

  syncOutputs();
  renderAll();
  return () => {};
}
