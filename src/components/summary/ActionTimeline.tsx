import { actions } from '../../data/actions';

type ActionTimelineProps = {
  actionIds: string[];
};

export function ActionTimeline({ actionIds }: ActionTimelineProps) {
  return (
    <div className="space-y-3">
      {actionIds.map((actionId, index) => {
        const action = actions.find((entry) => entry.id === actionId);
        if (!action) {
          return null;
        }

        return (
          <div key={actionId} className="flex items-center gap-3 rounded-xl border border-border bg-bg-alt px-4 py-3">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold ${
                action.category === 'harmful'
                  ? 'bg-[var(--red-glow)] text-accent-red'
                  : 'bg-[var(--green-glow)] text-accent-green'
              }`}
            >
              {index + 1}
            </div>
            <span className="text-sm font-medium text-text-primary">{action.title}</span>
          </div>
        );
      })}
    </div>
  );
}
