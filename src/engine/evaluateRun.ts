import { actions } from '../data/actions';
import { metricLabels } from '../data/labels';
import { EvaluationResult, OutcomeCategory, VisibleMetrics } from '../types/game';
import { normaliseForDisplay } from './normaliseForDisplay';

const outcomeRank: Record<OutcomeCategory, number> = {
  collapse: 0,
  'dead-end': 1,
  'near-miss': 2,
  'strong-improvement': 3,
  'full-win': 4,
};

function capOutcome(outcome: OutcomeCategory, cap: OutcomeCategory): OutcomeCategory {
  return outcomeRank[outcome] <= outcomeRank[cap] ? outcome : cap;
}

function getReflection(outcome: OutcomeCategory) {
  switch (outcome) {
    case 'collapse':
      return 'Pressure built across the café faster than your changes could absorb it. Runs like this usually improve one local issue while making flow, complexity, and cost harder to balance elsewhere.';
    case 'dead-end':
      return 'Some visible changes landed, but the system stayed trapped in a structurally weak direction. Stronger runs usually align staffing, flow, fulfilment, and cost at the same time.';
    case 'near-miss':
      return 'Your choices improved important parts of the café, but pressure still remained in at least one major area. Better outcomes usually come from pairing flow gains with stronger demand and cost alignment.';
    case 'strong-improvement':
      return 'Most major pressures eased and the café became noticeably more stable. The remaining gap suggests that one part of the system was still carrying more strain than the rest.';
    case 'full-win':
      return 'This run produced a balanced improvement across flow, capacity, and cost. The result suggests that coordinated operational changes can lift the whole system without leaving major pressure points behind.';
  }
}

function metricOutcome(finalMetrics: VisibleMetrics) {
  const scoreMap = Object.fromEntries(
    (Object.keys(finalMetrics) as (keyof VisibleMetrics)[]).map((key) => [key, normaliseForDisplay(key, finalMetrics[key])]),
  ) as Record<keyof VisibleMetrics, number>;
  const scores = Object.values(scoreMap);
  const average = Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
  const redCount = scores.filter((score) => score < 40).length;
  const greenCount = scores.filter((score) => score >= 70).length;
  const severeProblems = scores.filter((score) => score <= 25).length;

  let outcome: OutcomeCategory;

  if (average < 20 || severeProblems >= 5 || (redCount >= 5 && severeProblems >= 4)) {
    outcome = 'collapse';
  } else if (average < 40 || redCount >= 4 || severeProblems >= 3) {
    outcome = 'dead-end';
  } else if (
    redCount === 0 &&
    average >= 58 &&
    scoreMap.waitingTime >= 55 &&
    scoreMap.backlog >= 50 &&
    scoreMap.budgetPressure >= 45 &&
    scoreMap.serviceConsistency >= 60
  ) {
    outcome = 'full-win';
  } else if (average >= 52 && redCount <= 1 && greenCount >= 1) {
    outcome = 'strong-improvement';
  } else {
    outcome = 'near-miss';
  }

  return { outcome, average };
}

export function evaluateRun(actionsTaken: string[], finalMetrics: VisibleMetrics): EvaluationResult {
  const harmfulCount = actionsTaken.filter((id) => actions.find((action) => action.id === id)?.category === 'harmful').length;

  let cap: OutcomeCategory;
  if (harmfulCount >= 3) {
    cap = 'dead-end';
  } else if (harmfulCount >= 2) {
    cap = 'near-miss';
  } else if (harmfulCount >= 1) {
    cap = 'strong-improvement';
  } else {
    cap = 'full-win';
  }

  const metricResult = metricOutcome(finalMetrics);
  const outcome = capOutcome(metricResult.outcome, cap);

  return {
    outcome,
    cap,
    harmfulCount,
    overallScore: metricResult.average,
    reflection: getReflection(outcome),
  };
}

export function getTopWeakMetrics(finalMetrics: VisibleMetrics) {
  return (Object.keys(finalMetrics) as (keyof VisibleMetrics)[])
    .map((key) => ({
      key,
      label: metricLabels[key],
      score: normaliseForDisplay(key, finalMetrics[key]),
    }))
    .sort((a, b) => a.score - b.score)
    .slice(0, 2);
}
