import { AlertTriangle, Play, RotateCcw } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { outcomeLabels } from '../../data/labels';

export function IntroScreen() {
  const startGame = useGameStore((state) => state.startGame);
  const attempts = useGameStore((state) => state.attempts);
  const bestOutcome = useGameStore((state) => state.bestOutcome);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl space-y-8">
        <div className="space-y-4 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-text-secondary">A Systems Thinking Game</p>
          <h1 className="text-4xl font-bold tracking-tight text-text-primary md:text-6xl">Fix RainyDay Café</h1>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-text-secondary md:text-base">
            RainyDay Café is under pressure: queues have stretched from roughly 3 minutes to 8, the counter is crowded,
            the morning peak is under-covered, and food and drinks are being made in one tight shared space. You have 5
            moves to improve what students and staff can actually observe in the café.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
          <section className="panel p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-accent-blue">How It Works</p>
            <ol className="space-y-3 text-sm leading-6 text-text-secondary">
              <li>1. Choose exactly 1 action per turn from the 20 available options.</li>
              <li>2. Watch the café&apos;s visible performance metrics update after each move.</li>
              <li>3. Use the case data panel throughout play. Some obvious fixes create new problems elsewhere.</li>
              <li>4. The game ends after turn 5. Replay and compare attempts to improve your outcome.</li>
            </ol>
          </section>

          <section className="panel flex flex-col justify-between p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-border bg-bg-alt p-4">
                <AlertTriangle className="mt-0.5 h-5 w-5 text-accent-amber" />
                <p className="text-sm leading-6 text-text-secondary">
                  The game is deterministic. Better runs come from balancing staffing, workflow, complexity, and cost
                  together, not from chasing a single symptom.
                </p>
              </div>

              <div className="space-y-2 text-sm text-text-secondary">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-text-muted">Attempts</p>
                <p className="font-mono text-lg font-bold text-text-primary">{attempts === 0 ? 'No runs yet' : `Attempt #${attempts}`}</p>
                {bestOutcome ? (
                  <p className="text-sm text-text-secondary">Best result so far: {outcomeLabels[bestOutcome]}</p>
                ) : null}
              </div>
            </div>

            <button
              type="button"
              onClick={startGame}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-[10px] bg-accent-blue px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-px hover:bg-blue-600 hover:shadow-blue"
            >
              {attempts === 0 ? <Play className="h-4 w-4" /> : <RotateCcw className="h-4 w-4" />}
              {attempts === 0 ? 'Start the Game' : 'Start a New Attempt'}
            </button>
          </section>
        </div>
      </div>
    </main>
  );
}
