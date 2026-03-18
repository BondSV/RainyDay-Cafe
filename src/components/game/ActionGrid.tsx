import { actions } from '../../data/actions';
import { ActionGroup } from '../../types/game';
import { ActionCategoryAccordion } from './ActionCategoryAccordion';

type ActionGridProps = {
  usedActions: string[];
  openGroups: ActionGroup[];
  multipleOpen: boolean;
  disabled: boolean;
  onToggle: (group: ActionGroup, multiple?: boolean) => void;
  onSelect: (actionId: string) => void;
};

const groupOrder: ActionGroup[] = ['staffing', 'layout', 'menu', 'process'];

export function ActionGrid({ usedActions, openGroups, multipleOpen, disabled, onToggle, onSelect }: ActionGridProps) {
  return (
    <section className="panel p-4">
      <div className="mb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">Actions</p>
        <h2 className="text-lg font-semibold text-text-primary">Choose 1 Action This Turn</h2>
      </div>

      <div className="space-y-3">
        {groupOrder.map((group) => (
          <ActionCategoryAccordion
            key={group}
            group={group}
            actions={actions.filter((action) => action.group === group)}
            open={openGroups.includes(group)}
            usedActions={usedActions}
            disabled={disabled}
            onToggle={(value) => onToggle(value, multipleOpen)}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
