import { actions } from '../data/actions';
import { metricLabels } from '../data/labels';
import { systemConnections } from '../data/nodeMap';
import { ActionFlags, GameStateSnapshot, MetricDeltaView } from '../types/game';
import { applyBaseEffects } from './applyBaseEffects';
import { applyConditionalRules } from './applyConditionalRules';
import { evaluateRun } from './evaluateRun';
import { generateTurnEventText } from './generateTurnEventText';
import { getMetricDeltaStatus } from './getMetricDeltaStatus';
import { normaliseForDisplay } from './normaliseForDisplay';

function buildConnections(affectedNodes: string[]) {
  return systemConnections
    .filter((connection) => affectedNodes.includes(connection.from) || affectedNodes.includes(connection.to))
    .map((connection) => connection.id);
}

function setFlag(flags: ActionFlags, flag: keyof ActionFlags): ActionFlags {
  return { ...flags, [flag]: true };
}

function buildDeltas(before: GameStateSnapshot['metrics'], after: GameStateSnapshot['metrics']): MetricDeltaView[] {
  return (Object.keys(before) as (keyof typeof before)[]).map((key) => {
    const displayBefore = normaliseForDisplay(key, before[key]);
    const displayAfter = normaliseForDisplay(key, after[key]);

    return {
      key,
      label: metricLabels[key],
      displayBefore,
      displayAfter,
      status: getMetricDeltaStatus(displayBefore, displayAfter),
    };
  });
}

export function applyActionToState(state: GameStateSnapshot, actionId: string): GameStateSnapshot {
  if (state.actionsTaken.includes(actionId) || state.turn > state.maxTurns) {
    return state;
  }

  const action = actions.find((entry) => entry.id === actionId);

  if (!action) {
    return state;
  }

  const before = state.metrics;
  const flags = setFlag(state.flags, action.setFlag);
  const afterBase = applyBaseEffects(before, action);
  const after = applyConditionalRules(afterBase, action, flags);
  const deltas = buildDeltas(before, after);
  const eventText = generateTurnEventText(action, before, after, flags);
  const turnRecord = {
    turn: state.turn,
    actionId: action.id,
    actionTitle: action.title,
    before,
    after,
    deltas,
    eventText,
    affectedNodes: action.affectedNodes,
    affectedConnections: buildConnections(action.affectedNodes),
  };

  const nextTurn = state.turn + 1;
  const actionsTaken = [...state.actionsTaken, action.id];
  const history = [...state.history, turnRecord];
  const finished = history.length >= state.maxTurns;
  const outcome = finished ? evaluateRun(actionsTaken, after) : undefined;

  return {
    ...state,
    phase: finished ? 'summary' : 'turn-result',
    turn: nextTurn,
    actionsTaken,
    flags,
    metrics: after,
    history,
    outcome,
  };
}
