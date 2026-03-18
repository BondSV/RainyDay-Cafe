import { TurnRecord } from '../../types/game';
import { MetricDeltaList } from './MetricDeltaList';
import { SystemMap } from './SystemMap';

type ResultPanelProps = {
  record: TurnRecord;
  onContinue: () => void;
};

export function ResultPanel({ record, onContinue }: ResultPanelProps) {
  return (
    <div className="fixed inset-0 z-40 bg-[rgba(11,15,25,0.75)] backdrop-blur-sm">
      <div className="mx-auto flex min-h-full max-w-[1400px] items-center justify-center p-0 md:p-5">
        <section className="flex min-h-full w-full max-w-3xl flex-col border border-border bg-bg-surface p-4 md:min-h-0 md:animate-fade-scale-in md:rounded-xl md:p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">Turn {record.turn}</p>
          <h2 className="mt-2 text-xl font-bold text-text-primary">{record.actionTitle}</h2>

          <div className="mt-5 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-5">
              <MetricDeltaList deltas={record.deltas} />
              <div className="rounded-xl border border-border bg-bg-alt p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">Observation</p>
                <p className="mt-2 text-sm leading-7 text-text-secondary">{record.eventText}</p>
              </div>
            </div>

            <SystemMap
              metrics={record.after}
              previousMetrics={record.before}
              activeNodes={record.affectedNodes}
              activeConnections={record.affectedConnections}
            />
          </div>

          <button
            type="button"
            onClick={onContinue}
            className="mt-5 w-full rounded-[10px] bg-accent-blue px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-px hover:bg-blue-600 hover:shadow-blue md:ml-auto md:w-auto"
          >
            Continue
          </button>
        </section>
      </div>
    </div>
  );
}
