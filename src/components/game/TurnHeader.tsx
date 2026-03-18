import { normaliseForDisplay } from '../../engine/normaliseForDisplay';
import { VisibleMetrics } from '../../types/game';

type TurnHeaderProps = {
  turn: number;
  maxTurns: number;
  attempts: number;
  metrics: VisibleMetrics;
};

export function TurnHeader({ turn, maxTurns, attempts, metrics }: TurnHeaderProps) {
  const systemScore = Math.round(
    (Object.keys(metrics) as (keyof VisibleMetrics)[]).reduce(
      (sum, key) => sum + normaliseForDisplay(key, metrics[key]),
      0,
    ) / Object.keys(metrics).length,
  );

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg-surface backdrop-blur">
      <div className="mx-auto flex h-11 max-w-[1400px] items-center gap-3 px-4 md:h-[52px] md:px-5">
        <div className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-text-primary md:text-sm">
          Turn {Math.min(turn, maxTurns)} of {maxTurns}
        </div>

        <div className="hidden min-w-0 flex-1 items-center gap-3 md:flex">
          <span className="text-xs font-medium uppercase tracking-[0.12em] text-text-muted">System Health</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-accent-blue transition-all duration-500"
              style={{ width: `${systemScore}%` }}
            />
          </div>
          <span className="font-mono text-xs font-bold text-text-primary">{systemScore}</span>
        </div>

        <div className="ml-auto font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary md:text-xs">
          Attempts {attempts}
        </div>
      </div>
    </header>
  );
}
