import { mulberry32 } from '../utils.js';

const LAYERS = [
  { name: 'Input', nodes: 4 },
  { name: 'Hidden 1', nodes: 5 },
  { name: 'Hidden 2', nodes: 5 },
  { name: 'Output', nodes: 3 },
];

const CAPTIONS = [
  'Input layer · Raw features enter the network as a vector x.',
  'Hidden 1 · Each neuron takes a weighted sum of the inputs and applies a non-linear activation.',
  'Hidden 2 · Stacked layers combine simple features into richer intermediate representations.',
  'Output layer · The final layer turns those representations into a prediction.',
];

const VB = { width: 560, height: 430 };

export function mountHeroNetwork(container) {
  const rand = mulberry32(42);
  const top = 62;
  const bottom = 356;
  const xPositions = [86, 216, 344, 474];
  const positions = LAYERS.map((layer, layerIndex) =>
    Array.from({ length: layer.nodes }, (_, nodeIndex) => {
      const usable = bottom - top;
      const step = usable / Math.max(1, layer.nodes - 1);
      const usedHeight = step * (layer.nodes - 1);
      const startY = top + (usable - usedHeight) / 2;
      return { x: xPositions[layerIndex], y: startY + step * nodeIndex };
    }),
  );

  // Deterministic edge visibility/weights for a clean diagram.
  let edgesSvg = '';
  for (let layerIndex = 0; layerIndex < LAYERS.length - 1; layerIndex += 1) {
    for (let from = 0; from < positions[layerIndex].length; from += 1) {
      for (let to = 0; to < positions[layerIndex + 1].length; to += 1) {
        const a = positions[layerIndex][from];
        const b = positions[layerIndex + 1][to];
        const weight = rand();
        const opacity = 0.13 + weight * 0.2;
        const width = 0.7 + weight * 1.1;
        edgesSvg += `<line class="hero-edge" data-edge-layer="${layerIndex}" x1="${a.x}" y1="${a.y.toFixed(1)}" x2="${b.x}" y2="${b.y.toFixed(1)}" stroke-width="${width.toFixed(2)}" opacity="${opacity.toFixed(2)}"/>`;
      }
    }
  }

  let nodesSvg = '';
  positions.forEach((layerPositions, layerIndex) => {
    layerPositions.forEach((pos, nodeIndex) => {
      nodesSvg += `<g class="hero-node" data-node-layer="${layerIndex}" data-node-index="${nodeIndex}">
        <circle class="hero-node__halo" cx="${pos.x}" cy="${pos.y.toFixed(1)}" r="15"/>
        <circle class="hero-node__core" cx="${pos.x}" cy="${pos.y.toFixed(1)}" r="6.5"/>
      </g>`;
    });
  });

  const labelsSvg = LAYERS.map((layer, index) => `<text class="hero-layer-label" x="${xPositions[index]}" y="404" text-anchor="middle">${layer.name.toUpperCase()}</text>`).join('');
  const gridLines = Array.from({ length: 9 }, (_, i) => `<line class="hero-grid-line" x1="0" y1="${40 + i * 45}" x2="${VB.width}" y2="${40 + i * 45}"/>`).join('');

  container.innerHTML = `
    <div class="hero-stage">
      <div class="hero-bubble" aria-hidden="true">Let’s decode how AI thinks!</div>
      <span class="hero-star hero-star--1" aria-hidden="true">✦</span>
      <span class="hero-star hero-star--2" aria-hidden="true">✦</span>
      <figure class="hero-figure">
      <div class="hero-figure__head">
        <div>
          <div class="hero-figure__eyebrow">Fig. 1 · Feed-forward network</div>
          <div class="hero-figure__title">A function built from layers</div>
        </div>
        <div class="hero-figure__equation">a = f(Wx + b)</div>
      </div>
      <div class="hero-figure__canvas">
        <svg class="hero-network-svg" viewBox="0 0 ${VB.width} ${VB.height}" role="img" aria-label="Abstract diagram of a neural network with four input nodes, two hidden layers of five nodes each and three output nodes">
          ${gridLines}
          <g class="hero-edges">${edgesSvg}</g>
          ${nodesSvg}
          ${labelsSvg}
        </svg>
      </div>
      <figcaption class="hero-figure__foot">
        <div class="hero-layer-tabs" role="tablist" aria-label="Highlight a layer of the network">
          ${LAYERS.map((layer, index) => `<button type="button" class="hero-layer-tab${index === 0 ? ' is-active' : ''}" data-hero-layer="${index}" role="tab" aria-selected="${index === 0}">${layer.name}</button>`).join('')}
        </div>
        <p class="hero-figure__caption" data-role="hero-caption">${CAPTIONS[0]}</p>
      </figcaption>
      </figure>
    </div>
  `;

  const root = container.firstElementChild;
  const tabs = Array.from(root.querySelectorAll('[data-hero-layer]'));
  const nodes = Array.from(root.querySelectorAll('[data-node-layer]'));
  const edges = Array.from(root.querySelectorAll('[data-edge-layer]'));
  const caption = root.querySelector('[data-role="hero-caption"]');
  let activeLayer = 0;

  function setActiveLayer(index) {
    activeLayer = Number(index);
    tabs.forEach((tab) => {
      const isActive = Number(tab.dataset.heroLayer) === activeLayer;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });
    nodes.forEach((node) => {
      const layerIndex = Number(node.dataset.nodeLayer);
      node.classList.toggle('is-active', layerIndex === activeLayer);
      node.classList.toggle('is-source', layerIndex === activeLayer - 1);
    });
    edges.forEach((edge) => {
      edge.classList.toggle('is-active', Number(edge.dataset.edgeLayer) === activeLayer - 1);
    });
    caption.textContent = CAPTIONS[activeLayer];
    root.dataset.activeLayer = String(activeLayer);
  }

  root.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-hero-layer]');
    if (tab) setActiveLayer(Number(tab.dataset.heroLayer));
  });

  // Clicking a node selects its layer too, so the diagram itself is interactive.
  root.querySelector('.hero-network-svg').addEventListener('click', (event) => {
    const group = event.target.closest('[data-node-layer]');
    if (group) setActiveLayer(Number(group.dataset.nodeLayer));
  });

  setActiveLayer(0);
  return () => {};
}
