# Fix RainyDay Café – Systems Thinking Game

A browser-based, turn-based educational game for Level 4 Operations and Project Management students. Players get 5 turns to improve RainyDay Café using a deterministic, rule-based action system grounded in the case brief.

## Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS 3
- Zustand
- Lucide React
- Vitest

## Features

- 20 case-grounded actions grouped into 4 mobile-friendly categories
- 5-turn deterministic gameplay with exactly 1 action per turn
- 7 player-facing outcome metrics, all normalised so higher is always better
- Hidden flag-based rule engine with conditional synergies and dead-end chains
- Persistent case data panel
- Animated SVG system map with node health and connection pulses
- Two-pass end-state evaluator with harmful-action caps
- Replay support with persisted current run, best outcome, and attempt count

## Run Locally

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Test

```bash
npm run test
```

The test suite covers the deterministic validation paths from the game schema, including dead-end and full-win runs.

## Build

```bash
npm run build
```

Vite outputs the production site to `dist/`, which works with Vercel Hobby static deployment.

## Deploy to Vercel

1. Push the repository to Git.
2. Import the repo into Vercel.
3. Keep the default Vite static build settings.
4. Deploy.

## Project Structure

```text
src/
  app/
  components/
    game/
    intro/
    layout/
    summary/
  data/
  engine/
  store/
  types/
  utils/
```

## Tweaking the Game

- Edit [src/data/actions.ts](/Users/SBondarenko/Downloads/Vibe Coding Projects/Systems Thinking Game/RD Version/RD Cafe Codex/src/data/actions.ts) to change action descriptions, categories, base effects, or system-map propagation.
- Edit [src/engine/applyConditionalRules.ts](/Users/SBondarenko/Downloads/Vibe Coding Projects/Systems Thinking Game/RD Version/RD Cafe Codex/src/engine/applyConditionalRules.ts) to rebalance the deterministic rule logic.
- Edit [src/engine/generateTurnEventText.ts](/Users/SBondarenko/Downloads/Vibe Coding Projects/Systems Thinking Game/RD Version/RD Cafe Codex/src/engine/generateTurnEventText.ts) to rewrite the observational result text.
- Edit [src/data/caseData.ts](/Users/SBondarenko/Downloads/Vibe Coding Projects/Systems Thinking Game/RD Version/RD Cafe Codex/src/data/caseData.ts) to change the persistent case panel content.
