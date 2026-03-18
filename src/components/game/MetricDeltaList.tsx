import { MetricDeltaView } from '../../types/game';
import { MetricRow } from './MetricRow';

type MetricDeltaListProps = {
  deltas: MetricDeltaView[];
};

export function MetricDeltaList({ deltas }: MetricDeltaListProps) {
  return (
    <div className="space-y-2">
      {deltas.map((delta) => (
        <MetricRow key={delta.key} label={delta.label} score={delta.displayAfter} status={delta.status} />
      ))}
    </div>
  );
}
