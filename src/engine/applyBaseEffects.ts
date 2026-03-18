import { ActionConfig, VisibleMetrics } from '../types/game';
import { clamp } from '../utils/clamp';

export function applyBaseEffects(metrics: VisibleMetrics, action: ActionConfig): VisibleMetrics {
  const nextMetrics = { ...metrics };

  for (const [key, delta] of Object.entries(action.baseEffects)) {
    const metricKey = key as keyof VisibleMetrics;
    nextMetrics[metricKey] = clamp(nextMetrics[metricKey] + (delta ?? 0));
  }

  return nextMetrics;
}
