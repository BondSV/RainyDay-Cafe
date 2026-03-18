import { ChevronDown, ClipboardList, LayoutGrid, Users, UtensilsCrossed } from 'lucide-react';
import { groupLabels } from '../../data/labels';
import { ActionConfig, ActionGroup } from '../../types/game';
import { ActionCard } from './ActionCard';

type ActionCategoryAccordionProps = {
  group: ActionGroup;
  actions: ActionConfig[];
  open: boolean;
  usedActions: string[];
  disabled: boolean;
  onToggle: (group: ActionGroup) => void;
  onSelect: (actionId: string) => void;
};

function GroupIcon({ group }: { group: ActionGroup }) {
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

export function ActionCategoryAccordion({
  group,
  actions,
  open,
  usedActions,
  disabled,
  onToggle,
  onSelect,
}: ActionCategoryAccordionProps) {
  return (
    <section className="rounded-xl border border-border bg-bg-surface">
      <button
        type="button"
        onClick={() => onToggle(group)}
        className="flex h-12 w-full items-center justify-between px-4 text-left"
      >
        <span className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] ${open ? 'text-text-primary' : 'text-text-secondary'}`}>
          <GroupIcon group={group} />
          {groupLabels[group]}
        </span>
        <ChevronDown className={`h-4 w-4 text-text-secondary transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open ? (
        <div className="space-y-2 border-t border-border p-3">
          {actions.map((action) => (
            <ActionCard
              key={action.id}
              action={action}
              used={usedActions.includes(action.id)}
              disabled={disabled}
              onSelect={onSelect}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
