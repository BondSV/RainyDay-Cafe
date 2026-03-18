import { FileText, ThumbsDown, ThumbsUp } from 'lucide-react';
import { caseData } from '../../data/caseData';

type CaseDataPanelProps = {
  collapsed?: boolean;
  onToggle?: () => void;
};

export function CaseDataPanel({ collapsed = false, onToggle }: CaseDataPanelProps) {
  if (collapsed) {
    return (
      <button
        type="button"
        onClick={onToggle}
        className="hidden h-fit items-center gap-2 rounded-r-xl border border-l-0 border-border bg-bg-surface px-3 py-4 text-xs uppercase tracking-[0.12em] text-text-secondary lg:flex"
      >
        <FileText className="h-4 w-4" />
        Case
      </button>
    );
  }

  return (
    <aside className="panel h-full overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-4 py-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">Case Data</p>
          <h2 className="text-lg font-semibold text-text-primary">Operational Snapshot</h2>
        </div>
        {onToggle ? (
          <button type="button" onClick={onToggle} className="text-xs uppercase tracking-[0.12em] text-text-secondary">
            Hide
          </button>
        ) : null}
      </div>

      <div className="space-y-5 overflow-y-auto p-4 text-sm text-text-secondary">
        <section className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">Staff Roster</h3>
          <div className="space-y-2">
            {caseData.staffRoster.map((entry) => {
              const earlyGap = entry.role === 'Café Manager' || entry.role === 'Head Barista';
              return (
                <div
                  key={entry.role}
                  className={`rounded-lg border border-border bg-bg-alt px-3 py-3 ${earlyGap ? 'border-l-4 border-l-accent-amber' : ''}`}
                >
                  <div className="text-sm font-medium text-text-primary">{entry.role}</div>
                  <div className="mt-1 flex items-center justify-between gap-3 text-xs text-text-secondary">
                    <span>{entry.schedule}</span>
                    <span className="font-mono text-text-primary">{entry.hours}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">Operating Hours</h3>
          <div className="rounded-lg border border-border bg-bg-alt p-3">
            <div className="flex justify-between">
              <span>Weekdays</span>
              <span className="font-mono text-text-primary">{caseData.operatingHours.weekdays}</span>
            </div>
            <div className="mt-2 flex justify-between">
              <span>Weekends</span>
              <span className="font-mono text-text-primary">{caseData.operatingHours.weekends}</span>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">Key Numbers</h3>
          <div className="rounded-lg border border-border bg-bg-alt p-3">
            <div className="flex justify-between">
              <span>Footfall</span>
              <span className="font-mono text-text-primary">{caseData.footfall.weekdays} weekdays / {caseData.footfall.weekends} weekends</span>
            </div>
            <div className="mt-2 flex justify-between">
              <span>Transactions</span>
              <span className="font-mono text-text-primary">{caseData.transactions.weekdays} weekdays / {caseData.transactions.weekends} weekends</span>
            </div>
            <div className="mt-2 flex justify-between">
              <span>Average transaction</span>
              <span className="font-mono text-text-primary">{caseData.averageTransaction}</span>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">Prep Space</h3>
          <div className="rounded-lg border border-border bg-bg-alt p-3 text-sm leading-6 text-text-secondary">{caseData.prepSpace}</div>
        </section>

        <section className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">Customer Feedback</h3>
          <div className="space-y-2">
            {caseData.keyComplaints.map((item) => (
              <div key={item} className="flex items-start gap-2 rounded-lg border border-border bg-bg-alt px-3 py-3">
                <ThumbsDown className="mt-0.5 h-4 w-4 text-accent-red" />
                <span>{item}</span>
              </div>
            ))}
            {caseData.positives.map((item) => (
              <div key={item} className="flex items-start gap-2 rounded-lg border border-border bg-bg-alt px-3 py-3">
                <ThumbsUp className="mt-0.5 h-4 w-4 text-accent-green" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}
