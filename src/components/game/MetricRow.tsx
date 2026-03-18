import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import { DeltaStatus } from '../../types/game';

type MetricRowProps = {
  label: string;
  score: number;
  status?: DeltaStatus;
};

function getStateColor(score: number) {
  if (score >= 70) {
    return 'bg-accent-green text-accent-green';
  }

  if (score >= 40) {
    return 'bg-accent-amber text-accent-amber';
  }

  return 'bg-accent-red text-accent-red';
}

function DeltaIcon({ status }: { status?: DeltaStatus }) {
  if (status === 'improved') {
    return <ArrowUp className="h-3.5 w-3.5 text-accent-green" />;
  }

  if (status === 'worsened') {
    return <ArrowDown className="h-3.5 w-3.5 text-accent-red" />;
  }

  return <Minus className="h-3.5 w-3.5 text-text-muted" />;
}

export function MetricRow({ label, score, status }: MetricRowProps) {
  const colorClass = getStateColor(score);

  return (
    <div className="rounded-lg border border-border bg-bg-alt px-3 py-3">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${colorClass.split(' ')[0]}`} />
        <span className="min-w-0 flex-1 text-sm font-medium text-text-primary">{label}</span>
        <span className={`font-mono text-sm font-bold ${colorClass.split(' ')[1]}`}>{score}</span>
        <DeltaIcon status={status} />
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/5">
        <div className={`metric-fill h-full rounded-full ${colorClass.split(' ')[0]}`} style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}
