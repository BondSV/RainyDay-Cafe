import { create } from 'zustand';
import { applyActionToState } from '../engine/applyAction';
import { GamePhase, GameStateSnapshot, OutcomeCategory } from '../types/game';
import { initialMetrics } from '../data/initialMetrics';
import { safeGet, safeSet } from '../utils/storage';

const STORAGE_KEY = 'fix-rainyday-cafe-state';

const outcomeRank: Record<OutcomeCategory, number> = {
  collapse: 0,
  'dead-end': 1,
  'near-miss': 2,
  'strong-improvement': 3,
  'full-win': 4,
};

function createFlags() {
  return {
    extraTillInstalled: false,
    tempStaffAdded: false,
    extendedHours: false,
    discountPromotion: false,
    expandedMenu: false,
    selfServicePastries: false,
    managerMovedEarlier: false,
    headBaristaMovedEarlier: false,
    lateHoursShortened: false,
    extraCoffeeMachineInstalled: false,
    menuSimplified: false,
    prepAheadEnabled: false,
    workZonesCreated: false,
    peakTaskSpecialisation: false,
    sopsEnabled: false,
    queuePathMarked: false,
    pickupSeparated: false,
    stockRoutineEnabled: false,
    rotaRedesigned: false,
    peakTaskBoardEnabled: false,
  };
}

function createRunState(phase: GamePhase, attempts: number, bestOutcome?: OutcomeCategory): GameStateSnapshot {
  return {
    phase,
    turn: 1,
    maxTurns: 5,
    actionsTaken: [],
    flags: createFlags(),
    metrics: { ...initialMetrics },
    history: [],
    outcome: undefined,
    bestOutcome,
    attempts,
    casePanelOpen: true,
    mobileTab: 'actions',
    openGroups: ['staffing'],
  };
}

function parseState() {
  const stored = safeGet(STORAGE_KEY);

  if (!stored) {
    return createRunState('intro', 0);
  }

  try {
    return JSON.parse(stored) as GameStateSnapshot;
  } catch {
    return createRunState('intro', 0);
  }
}

function persistSnapshot(snapshot: GameStateSnapshot) {
  safeSet(STORAGE_KEY, JSON.stringify(snapshot));
}

type GameStore = GameStateSnapshot & {
  startGame: () => void;
  takeAction: (actionId: string) => void;
  continueAfterTurn: () => void;
  restartRun: () => void;
  toggleCasePanel: () => void;
  setMobileTab: (tab: GameStateSnapshot['mobileTab']) => void;
  toggleGroup: (group: GameStateSnapshot['openGroups'][number], multiple?: boolean) => void;
};

const initialSnapshot = parseState();

function nextBestOutcome(currentBest: OutcomeCategory | undefined, nextOutcome: OutcomeCategory | undefined) {
  if (!nextOutcome) {
    return currentBest;
  }

  if (!currentBest) {
    return nextOutcome;
  }

  return outcomeRank[nextOutcome] > outcomeRank[currentBest] ? nextOutcome : currentBest;
}

export const useGameStore = create<GameStore>((set) => ({
  ...initialSnapshot,
  startGame: () =>
    set((state) => {
      const attempts = state.attempts + 1;
      const nextState = createRunState('playing', attempts, state.bestOutcome);
      persistSnapshot(nextState);
      return nextState;
    }),
  takeAction: (actionId) =>
    set((state) => {
      const snapshot: GameStateSnapshot = {
        phase: state.phase,
        turn: state.turn,
        maxTurns: state.maxTurns,
        actionsTaken: state.actionsTaken,
        flags: state.flags,
        metrics: state.metrics,
        history: state.history,
        outcome: state.outcome,
        bestOutcome: state.bestOutcome,
        attempts: state.attempts,
        casePanelOpen: state.casePanelOpen,
        mobileTab: state.mobileTab,
        openGroups: state.openGroups,
      };
      const next = applyActionToState(snapshot, actionId);
      next.bestOutcome = nextBestOutcome(state.bestOutcome, next.outcome?.outcome);
      persistSnapshot(next);
      return next;
    }),
  continueAfterTurn: () =>
    set((state) => {
      const nextState = { ...state, phase: 'playing' as const };
      persistSnapshot(nextState);
      return nextState;
    }),
  restartRun: () =>
    set((state) => {
      const attempts = state.attempts + 1;
      const nextState = createRunState('playing', attempts, state.bestOutcome);
      persistSnapshot(nextState);
      return nextState;
    }),
  toggleCasePanel: () =>
    set((state) => {
      const nextState = { ...state, casePanelOpen: !state.casePanelOpen };
      persistSnapshot(nextState);
      return nextState;
    }),
  setMobileTab: (tab) =>
    set((state) => {
      const nextState = { ...state, mobileTab: tab };
      persistSnapshot(nextState);
      return nextState;
    }),
  toggleGroup: (group, multiple = false) =>
    set((state) => {
      const currentlyOpen = state.openGroups.includes(group);
      let openGroups = state.openGroups;

      if (multiple) {
        openGroups = currentlyOpen ? state.openGroups.filter((entry) => entry !== group) : [...state.openGroups, group];
      } else {
        openGroups = currentlyOpen ? [] : [group];
      }

      const nextState = { ...state, openGroups };
      persistSnapshot(nextState);
      return nextState;
    }),
}));
