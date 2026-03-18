import { describe, expect, test } from 'vitest';
import { initialMetrics } from '../data/initialMetrics';
import { applyActionToState } from './applyAction';
import { GameStateSnapshot } from '../types/game';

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

function createState(): GameStateSnapshot {
  return {
    phase: 'playing',
    turn: 1,
    maxTurns: 5,
    actionsTaken: [],
    flags: createFlags(),
    metrics: { ...initialMetrics },
    history: [],
    attempts: 1,
    casePanelOpen: true,
    mobileTab: 'actions',
    openGroups: ['staffing'],
  };
}

function runSequence(sequence: string[]) {
  return sequence.reduce((state, actionId) => applyActionToState(state, actionId), createState());
}

describe('applyActionToState sequences', () => {
  test('dead-end chain collapses or dead-ends', () => {
    const state = runSequence([
      'add-another-till',
      'hire-temp-staff',
      'run-discount-promotion',
      'expand-menu-options',
      'add-self-service-pastries',
    ]);

    expect(state.outcome?.outcome === 'collapse' || state.outcome?.outcome === 'dead-end').toBe(true);
    expect(state.metrics.waitingTime).toBeGreaterThanOrEqual(initialMetrics.waitingTime);
    expect(state.metrics.budgetPressure).toBeGreaterThan(initialMetrics.budgetPressure);
  });

  test('staffing cost path is a dead-end', () => {
    const state = runSequence([
      'hire-temp-staff',
      'extend-weekday-hours',
      'run-discount-promotion',
      'introduce-sops',
      'mark-queue-path',
    ]);

    expect(state.outcome?.outcome).toBe('dead-end');
    expect(state.metrics.budgetPressure).toBeGreaterThan(initialMetrics.budgetPressure);
  });

  test('capacity and workflow path produces strong improvement', () => {
    const state = runSequence([
      'move-head-barista-earlier',
      'add-coffee-machine',
      'prep-before-peak',
      'create-work-zones',
      'introduce-sops',
    ]);

    expect(state.outcome?.outcome).toBe('strong-improvement');
    expect(state.metrics.waitingTime).toBeLessThan(initialMetrics.waitingTime);
    expect(state.metrics.throughput).toBeGreaterThan(initialMetrics.throughput);
  });

  test('rota-led strategy reaches full win', () => {
    const state = runSequence([
      'redesign-rota',
      'move-manager-earlier',
      'move-head-barista-earlier',
      'shorten-late-hours',
      'simplify-menu',
    ]);

    expect(state.outcome?.outcome).toBe('full-win');
    expect(state.metrics.waitingTime).toBeLessThanOrEqual(45);
    expect(state.metrics.budgetPressure).toBeLessThanOrEqual(50);
  });

  test('alternative full win also works', () => {
    const state = runSequence([
      'redesign-rota',
      'move-head-barista-earlier',
      'add-coffee-machine',
      'prep-before-peak',
      'shorten-late-hours',
    ]);

    expect(state.outcome?.outcome).toBe('full-win');
    expect(state.metrics.backlog).toBeLessThan(initialMetrics.backlog);
    expect(state.metrics.throughput).toBeGreaterThan(initialMetrics.throughput);
  });
});
