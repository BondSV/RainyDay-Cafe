import { useGameStore } from '../store/useGameStore';
import { IntroScreen } from '../components/intro/IntroScreen';
import { GameLayout } from '../components/layout/GameLayout';
import { FinalSummary } from '../components/summary/FinalSummary';

export function App() {
  const phase = useGameStore((state) => state.phase);

  if (phase === 'intro') {
    return <IntroScreen />;
  }

  if (phase === 'summary') {
    return <FinalSummary />;
  }

  return <GameLayout />;
}
