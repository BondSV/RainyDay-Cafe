import { ClipboardList, LayoutGrid, Users, UtensilsCrossed } from 'lucide-react';
import { groupTagLabels } from '../../data/labels';
import { ActionConfig } from '../../types/game';

type ActionCardProps = {
  action: ActionConfig;
  used: boolean;
  disabled: boolean;
  onSelect: (id: string) => void;
};

function ActionIcon({ group }: Pick<ActionConfig, 'group'>) {
  switch (group) {
    case 'staffing':
      return <Users className="h-4 w-4" />;
    case 'layout':
      return <LayoutGrid className="h-4 w-4" />;
    case 'menu':
      return <UtensilsCrossed className="h-4 w-4" />;
    case 'process':
      return <ClipboardList className="h-4 w-4" />;
  }
}

export function ActionCard({ action, used, disabled, onSelect }: ActionCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(action.id)}
      disabled={used || disabled}
      className={`w-full rounded-[10px] border border-border bg-bg-alt p-4 text-left transition ${
        used
          ? 'cursor-not-allowed opacity-30'
          : 'hover:-translate-y-px hover:border-border-focus hover:bg-bg-hover hover:shadow-blue'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className={`text-base font-semibold text-text-primary ${used ? 'line-through' : ''}`}>{action.title}</h3>
            <span className="mt-0.5 text-text-secondary">
              <ActionIcon group={action.group} />
            </span>
          </div>
          <p className="mt-2 text-sm leading-6 text-text-secondary">{action.description}</p>
        </div>
      </div>

      <div className="mt-3 flex justify-end">
        <span className="rounded-full border border-border bg-bg-surface px-2.5 py-1 text-[11px] uppercase tracking-[0.08em] text-text-muted">
          {groupTagLabels[action.group]}
        </span>
      </div>
    </button>
  );
}
