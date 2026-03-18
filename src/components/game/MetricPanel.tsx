import { metricLabels } from '../../data/labels';
import { normaliseForDisplay } from '../../engine/normaliseForDisplay';
import { MetricDeltaView, VisibleMetrics } from '../../types/game';
import { MetricRow } from './MetricRow';

type MetricPanelProps = {
  metrics: VisibleMetrics;
  deltas?: MetricDeltaView[];
  compact?: boolean;
};

export function MetricPanel({ metrics, deltas, compact = false }: MetricPanelProps) {
  return (
    <section className="panel p-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">Metrics</p>
          <h2 className="text-lg font-semibold text-text-primary">Observable Outcomes</h2>
        </div>
      </div>

      <div className={compact ? 'grid gap-2 md:grid-cols-2' : 'space-y-2'}>
        {(Object.keys(metrics) as (keyof VisibleMetrics)[]).map((key) => {
          const delta = deltas?.find((entry) => entry.key === key);

          return (
            <MetricRow
              key={key}
              label={metricLabels[key]}
              score={normaliseForDisplay(key, metrics[key])}
              status={delta?.status}
            />
          );
        })}
      </div>
    </section>
  );
}
