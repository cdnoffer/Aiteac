import { mountRegression } from './regression.js';
import { mountCoordinatePlane } from './coordinate-plane.js';
import { mountGradientDescent } from './gradient-descent.js';
import { mountNeuron } from './neuron.js';
import { mountNetwork } from './network.js';
import { mountKnn } from './knn.js';
import { mountAttention } from './attention.js';
import { mountOverfitting } from './overfitting.js';
import { mountTimelineExplorer } from './timeline-explorer.js';
import { mountProjectPlanner } from './project-planner.js';
import { renderMath } from '../utils.js';

const EARLY_TIMELINE_IDS = ['1943-mcculloch-pitts', '1950-turing', '1956-dartmouth', '1958-rosenblatt'];

const MOUNTERS = {
  regression: (container) => mountRegression(container),
  'coordinate-plane': (container) => mountCoordinatePlane(container),
  'gradient-descent': (container) => mountGradientDescent(container),
  neuron: (container) => mountNeuron(container),
  network: (container) => mountNetwork(container),
  knn: (container) => mountKnn(container),
  attention: (container) => mountAttention(container),
  overfitting: (container) => mountOverfitting(container),
  planner: (container) => mountProjectPlanner(container),
  'timeline-early': (container) => mountTimelineExplorer(container, { ids: EARLY_TIMELINE_IDS, showFilters: false }),
  'timeline-modern': (container) => mountTimelineExplorer(container, { showFilters: true }),
};

export function mountDemo(labId, container) {
  const mounter = MOUNTERS[labId];
  if (!mounter) {
    container.innerHTML = '<p class="demo-error">This demonstration is not available.</p>';
    return () => {};
  }
  const cleanup = mounter(container);
  renderMath(container);
  return typeof cleanup === 'function' ? cleanup : () => {};
}

export function hasDemo(labId) {
  return Boolean(MOUNTERS[labId]);
}
