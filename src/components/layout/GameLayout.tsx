import { useEffect, useState } from 'react';
import { FileText, GitCompare, Map, PanelsTopLeft } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { TurnHeader } from '../game/TurnHeader';
import { CaseDataPanel } from '../game/CaseDataPanel';
import { SystemMap } from '../game/SystemMap';
import { MetricPanel } from '../game/MetricPanel';
import { ActionGrid } from '../game/ActionGrid';
import { ResultPanel } from '../game/ResultPanel';

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 1024);

  useEffect(() => {
    const listener = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', listener);
    return () => window.removeEventListener('resize', listener);
  }, []);

  return isDesktop;
}

export function GameLayout() {
  const {
    turn,
    maxTurns,
    attempts,
    metrics,
    actionsTaken,
    phase,
    history,
    casePanelOpen,
    mobileTab,
    openGroups,
    takeAction,
    continueAfterTurn,
    toggleCasePanel,
    setMobileTab,
    toggleGroup,
  } = useGameStore((state) => state);

  const isDesktop = useIsDesktop();
  const lastTurn = history[history.length - 1];

  const mainMap = (
    <div className="space-y-4">
      <SystemMap
        metrics={metrics}
        previousMetrics={phase === 'turn-result' ? lastTurn?.before : undefined}
        activeNodes={phase === 'turn-result' ? lastTurn?.affectedNodes : undefined}
        activeConnections={phase === 'turn-result' ? lastTurn?.affectedConnections : undefined}
      />
      <MetricPanel metrics={metrics} />
    </div>
  );

  const actionsPanel = (
    <ActionGrid
      usedActions={actionsTaken}
      openGroups={openGroups}
      multipleOpen={isDesktop}
      disabled={phase === 'turn-result'}
      onToggle={toggleGroup}
      onSelect={takeAction}
    />
  );

  const casePanel = <CaseDataPanel />;

  return (
    <main className="min-h-screen bg-bg-primary">
      <TurnHeader turn={turn} maxTurns={maxTurns} attempts={attempts} metrics={metrics} />

      <div className="border-b border-border bg-bg-surface md:hidden">
        <div className="grid grid-cols-3">
          <button
            type="button"
            onClick={() => setMobileTab('map')}
            className={`flex h-11 items-center justify-center gap-2 text-sm ${mobileTab === 'map' ? 'border-b-2 border-b-accent-blue text-text-primary' : 'text-text-secondary'}`}
          >
            <Map className="h-4 w-4" />
            Map
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('actions')}
            className={`flex h-11 items-center justify-center gap-2 text-sm ${mobileTab === 'actions' ? 'border-b-2 border-b-accent-blue text-text-primary' : 'text-text-secondary'}`}
          >
            <PanelsTopLeft className="h-4 w-4" />
            Actions
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('case')}
            className={`flex h-11 items-center justify-center gap-2 text-sm ${mobileTab === 'case' ? 'border-b-2 border-b-accent-blue text-text-primary' : 'text-text-secondary'}`}
          >
            <FileText className="h-4 w-4" />
            Case
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 py-4 md:px-5 md:py-5">
        <div className="mb-4 rounded-xl border border-border bg-bg-surface px-4 py-3 text-sm text-text-secondary">
          <div className="flex items-center gap-2 text-text-primary">
            <GitCompare className="h-4 w-4" />
            You have {maxTurns - actionsTaken.length} moves left. Performance outcomes are visible; the hidden rule logic is not.
          </div>
        </div>

        <div className="hidden gap-4 lg:grid lg:grid-cols-[260px_minmax(400px,1fr)_340px]">
          <div className="min-h-[calc(100vh-160px)]">
            {casePanelOpen ? <CaseDataPanel onToggle={toggleCasePanel} /> : <CaseDataPanel collapsed onToggle={toggleCasePanel} />}
          </div>
          <div className="space-y-4">{mainMap}</div>
          <div>{actionsPanel}</div>
        </div>

        <div className="space-y-4 lg:hidden">
          {mobileTab === 'map' ? mainMap : null}
          {mobileTab === 'actions' ? actionsPanel : null}
          {mobileTab === 'case' ? casePanel : null}
        </div>
      </div>

      {phase === 'turn-result' && lastTurn ? <ResultPanel record={lastTurn} onContinue={continueAfterTurn} /> : null}
    </main>
  );
}
