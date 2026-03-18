import { systemNodes } from '../data/nodeMap';
import { SystemNodeId, VisibleMetrics } from '../types/game';
import { normaliseForDisplay } from './normaliseForDisplay';

export function deriveNodeHealth(nodeId: SystemNodeId, metrics: VisibleMetrics): number {
  const node = systemNodes.find((entry) => entry.id === nodeId);

  if (!node) {
    return 0;
  }

  const values = node.drivingMetrics.map((metricKey) => normaliseForDisplay(metricKey, metrics[metricKey]));
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}
