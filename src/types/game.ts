export type VisibleMetrics = {
  waitingTime: number;
  throughput: number;
  backlog: number;
  congestion: number;
  serviceConsistency: number;
  stockAvailability: number;
  budgetPressure: number;
};

export type MetricKey = keyof VisibleMetrics;

export type ActionFlags = {
  extraTillInstalled: boolean;
  tempStaffAdded: boolean;
  extendedHours: boolean;
  discountPromotion: boolean;
  expandedMenu: boolean;
  selfServicePastries: boolean;
  managerMovedEarlier: boolean;
  headBaristaMovedEarlier: boolean;
  lateHoursShortened: boolean;
  extraCoffeeMachineInstalled: boolean;
  menuSimplified: boolean;
  prepAheadEnabled: boolean;
  workZonesCreated: boolean;
  peakTaskSpecialisation: boolean;
  sopsEnabled: boolean;
  queuePathMarked: boolean;
  pickupSeparated: boolean;
  stockRoutineEnabled: boolean;
  rotaRedesigned: boolean;
  peakTaskBoardEnabled: boolean;
};

export type DeltaStatus = 'improved' | 'worsened' | 'unchanged';

export type MetricDeltaView = {
  key: MetricKey;
  label: string;
  displayBefore: number;
  displayAfter: number;
  status: DeltaStatus;
};

export type OutcomeCategory =
  | 'collapse'
  | 'dead-end'
  | 'near-miss'
  | 'strong-improvement'
  | 'full-win';

export type ActionGroup = 'staffing' | 'layout' | 'menu' | 'process';
export type ActionCategory = 'harmful' | 'core' | 'support';
export type GamePhase = 'intro' | 'playing' | 'turn-result' | 'summary';

export type SystemNodeId =
  | 'orderPoint'
  | 'preparation'
  | 'customerFlow'
  | 'staffing'
  | 'menuStock'
  | 'costs';

export type ActionConfig = {
  id: string;
  title: string;
  category: ActionCategory;
  group: ActionGroup;
  description: string;
  setFlag: keyof ActionFlags;
  baseEffects: Partial<VisibleMetrics>;
  affectedNodes: SystemNodeId[];
};

export type SystemMapNode = {
  id: SystemNodeId;
  label: string;
  drivingMetrics: MetricKey[];
  x: number;
  y: number;
};

export type SystemMapConnection = {
  id: string;
  from: SystemNodeId;
  to: SystemNodeId;
};

export type TurnRecord = {
  turn: number;
  actionId: string;
  actionTitle: string;
  before: VisibleMetrics;
  after: VisibleMetrics;
  deltas: MetricDeltaView[];
  eventText: string;
  affectedNodes: SystemNodeId[];
  affectedConnections: string[];
};

export type EvaluationResult = {
  outcome: OutcomeCategory;
  cap: OutcomeCategory;
  overallScore: number;
  harmfulCount: number;
  reflection: string;
};

export type GameStateSnapshot = {
  phase: GamePhase;
  turn: number;
  maxTurns: number;
  actionsTaken: string[];
  flags: ActionFlags;
  metrics: VisibleMetrics;
  history: TurnRecord[];
  outcome?: EvaluationResult;
  bestOutcome?: OutcomeCategory;
  attempts: number;
  casePanelOpen: boolean;
  mobileTab: 'map' | 'actions' | 'case';
  openGroups: ActionGroup[];
};

export type CaseRosterEntry = {
  role: string;
  schedule: string;
  hours: string;
  type: string;
};
