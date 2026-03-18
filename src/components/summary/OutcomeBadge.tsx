import { AlertTriangle, Target, TrendingUp, Trophy, XCircle } from 'lucide-react';
import { outcomeLabels } from '../../data/labels';
import { OutcomeCategory } from '../../types/game';

type OutcomeBadgeProps = {
  outcome: OutcomeCategory;
};

function getOutcomeStyle(outcome: OutcomeCategory) {
  switch (outcome) {
    case 'collapse':
      return {
        container: 'bg-[var(--red-glow)] border-accent-red',
        text: 'text-accent-red',
        icon: AlertTriangle,
      };
    case 'dead-end':
      return {
        container: 'bg-[var(--red-glow)] border-accent-red',
        text: 'text-accent-red',
        icon: XCircle,
      };
    case 'near-miss':
      return {
        container: 'bg-[var(--amber-glow)] border-accent-amber',
        text: 'text-accent-amber',
        icon: Target,
      };
    case 'strong-improvement':
      return {
        container: 'bg-[var(--green-glow)] border-accent-green',
        text: 'text-accent-green',
        icon: TrendingUp,
      };
    case 'full-win':
      return {
        container: 'bg-[var(--green-glow)] border-accent-green',
        text: 'text-accent-green',
        icon: Trophy,
      };
  }
}

export function OutcomeBadge({ outcome }: OutcomeBadgeProps) {
  const style = getOutcomeStyle(outcome);
  const Icon = style.icon;

  return (
    <div className={`rounded-xl border p-6 text-center ${style.container}`}>
      <Icon className={`mx-auto h-10 w-10 ${style.text}`} />
      <div className="mt-4 text-2xl font-bold text-text-primary">{outcomeLabels[outcome]}</div>
    </div>
  );
}
