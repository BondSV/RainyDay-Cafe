import { RotateCcw } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { OutcomeBadge } from './OutcomeBadge';
import { ActionTimeline } from './ActionTimeline';
import { MetricPanel } from '../game/MetricPanel';

export function FinalSummary() {
  const { outcome, actionsTaken, metrics, restartRun } = useGameStore((state) => state);

  if (!outcome) {
    return null;
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-4xl space-y-6">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-text-muted">Final Outcome</p>
          <h1 className="mt-2 text-3xl font-bold text-text-primary md:text-4xl">Run Summary</h1>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <OutcomeBadge outcome={outcome.outcome} />
            <div className="rounded-xl border border-border bg-bg-alt p-4 text-sm leading-7 text-text-secondary">
              {outcome.reflection}
            </div>
            <div className="rounded-xl border border-border bg-bg-alt p-4 text-sm text-text-secondary">
              <div className="flex justify-between">
                <span>Overall score</span>
                <span className="font-mono text-text-primary">{outcome.overallScore}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span>Harmful actions used</span>
                <span className="font-mono text-text-primary">{outcome.harmfulCount}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span>Maximum possible outcome after cap</span>
                <span className="font-mono text-text-primary">{outcome.cap}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <section className="panel p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">Action Timeline</p>
              <h2 className="mb-4 text-lg font-semibold text-text-primary">Your 5 Turns</h2>
              <ActionTimeline actionIds={actionsTaken} />
            </section>

            <MetricPanel metrics={metrics} compact />
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={restartRun}
            className="inline-flex items-center gap-2 rounded-[10px] bg-accent-blue px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-px hover:bg-blue-600 hover:shadow-blue"
          >
            <RotateCcw className="h-4 w-4" />
            Run Another Attempt
          </button>
        </div>
      </div>
    </main>
  );
}
