import { MetricKey } from '../types/game';
import { clamp } from '../utils/clamp';

const lowerIsBetter: MetricKey[] = ['waitingTime', 'backlog', 'congestion', 'budgetPressure'];

export function normaliseForDisplay(key: MetricKey, rawValue: number): number {
  const value = lowerIsBetter.includes(key) ? 100 - rawValue : rawValue;
  return clamp(Math.round(value));
}
