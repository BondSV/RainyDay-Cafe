import { ActionConfig, ActionFlags, VisibleMetrics } from '../types/game';
import { clamp } from '../utils/clamp';

function applyDelta(metrics: VisibleMetrics, changes: Partial<VisibleMetrics>) {
  for (const [key, value] of Object.entries(changes)) {
    const metricKey = key as keyof VisibleMetrics;
    metrics[metricKey] = clamp(metrics[metricKey] + (value ?? 0));
  }
}

function secondTillCanRun(flags: ActionFlags) {
  return flags.tempStaffAdded || flags.rotaRedesigned || (flags.managerMovedEarlier && flags.headBaristaMovedEarlier);
}

function prepSideImproved(flags: ActionFlags) {
  return (
    flags.extraCoffeeMachineInstalled ||
    flags.menuSimplified ||
    flags.prepAheadEnabled ||
    flags.workZonesCreated ||
    flags.peakTaskSpecialisation
  );
}

export function applyConditionalRules(
  metrics: VisibleMetrics,
  action: ActionConfig,
  flags: ActionFlags,
): VisibleMetrics {
  const nextMetrics = { ...metrics };

  switch (action.id) {
    case 'add-another-till': {
      if (secondTillCanRun(flags)) {
        if (prepSideImproved(flags)) {
          applyDelta(nextMetrics, { throughput: 3, backlog: 4, waitingTime: 2, congestion: 4, budgetPressure: 2 });
        } else {
          applyDelta(nextMetrics, {
            throughput: 2,
            backlog: 12,
            waitingTime: 8,
            congestion: 8,
            budgetPressure: 2,
          });
        }
      }
      break;
    }

    case 'hire-temp-staff': {
      if (!flags.rotaRedesigned && !flags.lateHoursShortened) {
        applyDelta(nextMetrics, { budgetPressure: 6 });
      }

      if (!flags.sopsEnabled && !flags.peakTaskBoardEnabled && !flags.peakTaskSpecialisation) {
        applyDelta(nextMetrics, { serviceConsistency: -3 });
      }

      if (flags.extraTillInstalled) {
        if (prepSideImproved(flags)) {
          applyDelta(nextMetrics, { throughput: 3, backlog: 5, waitingTime: 3, congestion: 4, budgetPressure: 3 });
        } else {
          applyDelta(nextMetrics, {
            throughput: 3,
            backlog: 14,
            waitingTime: 10,
            congestion: 10,
            budgetPressure: 4,
          });
        }
      }
      break;
    }

    case 'extend-weekday-hours': {
      applyDelta(nextMetrics, { serviceConsistency: -2 });
      break;
    }

    case 'run-discount-promotion': {
      if (!prepSideImproved(flags)) {
        applyDelta(nextMetrics, { throughput: -1, serviceConsistency: -2 });
      }
      break;
    }

    case 'expand-menu-options': {
      if (!flags.stockRoutineEnabled) {
        applyDelta(nextMetrics, { stockAvailability: -4 });
      }
      if (flags.prepAheadEnabled) {
        applyDelta(nextMetrics, { backlog: -2, waitingTime: -1 });
      }
      break;
    }

    case 'add-self-service-pastries': {
      if (!flags.stockRoutineEnabled) {
        applyDelta(nextMetrics, { stockAvailability: -3 });
      }
      if (flags.queuePathMarked || flags.pickupSeparated) {
        applyDelta(nextMetrics, { congestion: -1 });
      }
      break;
    }

    case 'move-manager-earlier': {
      if (flags.rotaRedesigned) {
        applyDelta(nextMetrics, { serviceConsistency: 5, waitingTime: -4, congestion: -4 });
      }
      if (flags.headBaristaMovedEarlier) {
        applyDelta(nextMetrics, { throughput: 4, serviceConsistency: 2, congestion: -2 });
      }
      if (!flags.lateHoursShortened) {
        applyDelta(nextMetrics, { budgetPressure: 3 });
      }
      break;
    }

    case 'move-head-barista-earlier': {
      if (flags.rotaRedesigned) {
        applyDelta(nextMetrics, { throughput: 7, waitingTime: -6, backlog: -5, serviceConsistency: 2, congestion: -3 });
      }
      if (flags.prepAheadEnabled) {
        applyDelta(nextMetrics, { throughput: 4, waitingTime: -2, backlog: -3, congestion: -1 });
      }
      if (flags.menuSimplified) {
        applyDelta(nextMetrics, { throughput: 4, serviceConsistency: 2, backlog: -3, stockAvailability: 2 });
      }
      break;
    }

    case 'shorten-late-hours': {
      if (flags.managerMovedEarlier || flags.headBaristaMovedEarlier || flags.rotaRedesigned) {
        applyDelta(nextMetrics, { budgetPressure: -7, serviceConsistency: 3, waitingTime: -2 });
      }
      if (flags.rotaRedesigned && flags.headBaristaMovedEarlier) {
        applyDelta(nextMetrics, { throughput: 3, backlog: -3, congestion: -5 });
      }
      break;
    }

    case 'add-coffee-machine': {
      if (flags.menuSimplified) {
        applyDelta(nextMetrics, { throughput: 5, backlog: -4, waitingTime: -3, congestion: -1 });
      }
      if (flags.prepAheadEnabled) {
        applyDelta(nextMetrics, { throughput: 4, backlog: -3, waitingTime: -2, congestion: -1 });
      }
      if (!flags.workZonesCreated && !flags.peakTaskSpecialisation) {
        applyDelta(nextMetrics, { congestion: 2 });
      }
      break;
    }

    case 'simplify-menu': {
      if (flags.extraCoffeeMachineInstalled) {
        applyDelta(nextMetrics, { throughput: 3, backlog: -3, waitingTime: -2 });
      }
      if (flags.prepAheadEnabled) {
        applyDelta(nextMetrics, { throughput: 3, waitingTime: -3, backlog: -2, stockAvailability: 2 });
      }
      if (flags.expandedMenu) {
        applyDelta(nextMetrics, { serviceConsistency: 2, stockAvailability: 2 });
      }
      if (flags.rotaRedesigned && flags.headBaristaMovedEarlier) {
        applyDelta(nextMetrics, { throughput: 3, waitingTime: -3, backlog: -3, congestion: -2, stockAvailability: 2 });
      }
      break;
    }

    case 'prep-before-peak': {
      if (flags.menuSimplified) {
        applyDelta(nextMetrics, { throughput: 4, backlog: -3, waitingTime: -2 });
      }
      if (flags.headBaristaMovedEarlier) {
        applyDelta(nextMetrics, { throughput: 4, waitingTime: -3, backlog: -3, congestion: -1 });
      }
      if (flags.extraCoffeeMachineInstalled) {
        applyDelta(nextMetrics, { throughput: 2, backlog: -2, congestion: -5 });
      }
      break;
    }

    case 'create-work-zones': {
      if (flags.peakTaskSpecialisation) {
        applyDelta(nextMetrics, { throughput: 3, serviceConsistency: 2, congestion: -2 });
      }
      if (flags.extraCoffeeMachineInstalled) {
        applyDelta(nextMetrics, { throughput: 3, congestion: -3, waitingTime: -2 });
      }
      break;
    }

    case 'task-specialisation': {
      if (flags.sopsEnabled) {
        applyDelta(nextMetrics, { serviceConsistency: 3, throughput: 2 });
      }
      if (flags.workZonesCreated) {
        applyDelta(nextMetrics, { throughput: 3, congestion: -2 });
      }
      if (flags.headBaristaMovedEarlier) {
        applyDelta(nextMetrics, { throughput: 2, waitingTime: -1 });
      }
      break;
    }

    case 'introduce-sops': {
      if (flags.peakTaskSpecialisation) {
        applyDelta(nextMetrics, { serviceConsistency: 3, throughput: 2 });
      }
      if (flags.workZonesCreated) {
        applyDelta(nextMetrics, { serviceConsistency: 2, throughput: 2 });
      }
      break;
    }

    case 'mark-queue-path': {
      if (flags.pickupSeparated) {
        applyDelta(nextMetrics, { congestion: -4, waitingTime: -2 });
      }
      break;
    }

    case 'separate-pickup-point': {
      if (flags.queuePathMarked) {
        applyDelta(nextMetrics, { congestion: -4, waitingTime: -2 });
      }
      break;
    }

    case 'stock-sheet-routine': {
      if (flags.menuSimplified) {
        applyDelta(nextMetrics, { stockAvailability: 5, serviceConsistency: 2, budgetPressure: -2 });
      }
      break;
    }

    case 'redesign-rota': {
      if (flags.managerMovedEarlier) {
        applyDelta(nextMetrics, { serviceConsistency: 5, waitingTime: -3, congestion: -2 });
      }
      if (flags.headBaristaMovedEarlier) {
        applyDelta(nextMetrics, { throughput: 6, waitingTime: -6, backlog: -4, congestion: -3 });
      }
      if (flags.lateHoursShortened) {
        applyDelta(nextMetrics, { budgetPressure: -7, serviceConsistency: 3 });
      }
      break;
    }

    case 'peak-task-board': {
      if (flags.sopsEnabled) {
        applyDelta(nextMetrics, { serviceConsistency: 3, throughput: 2 });
      }
      if (flags.peakTaskSpecialisation) {
        applyDelta(nextMetrics, { throughput: 3, serviceConsistency: 2 });
      }
      break;
    }

    default:
      break;
  }

  return nextMetrics;
}
