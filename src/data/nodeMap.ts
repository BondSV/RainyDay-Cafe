import { SystemMapConnection, SystemMapNode } from '../types/game';

export const systemNodes: SystemMapNode[] = [
  { id: 'orderPoint', label: 'Order Point', drivingMetrics: ['waitingTime', 'congestion'], x: 48, y: 14 },
  { id: 'preparation', label: 'Preparation', drivingMetrics: ['throughput', 'backlog'], x: 78, y: 34 },
  { id: 'customerFlow', label: 'Customer Flow', drivingMetrics: ['congestion', 'waitingTime'], x: 22, y: 36 },
  { id: 'staffing', label: 'Staffing', drivingMetrics: ['serviceConsistency', 'throughput'], x: 48, y: 56 },
  { id: 'menuStock', label: 'Menu & Stock', drivingMetrics: ['stockAvailability', 'serviceConsistency'], x: 78, y: 76 },
  { id: 'costs', label: 'Costs', drivingMetrics: ['budgetPressure'], x: 22, y: 76 },
];

export const systemConnections: SystemMapConnection[] = [
  { id: 'orderPoint-preparation', from: 'orderPoint', to: 'preparation' },
  { id: 'orderPoint-customerFlow', from: 'orderPoint', to: 'customerFlow' },
  { id: 'orderPoint-costs', from: 'orderPoint', to: 'costs' },
  { id: 'preparation-staffing', from: 'preparation', to: 'staffing' },
  { id: 'preparation-menuStock', from: 'preparation', to: 'menuStock' },
  { id: 'staffing-costs', from: 'staffing', to: 'costs' },
  { id: 'menuStock-costs', from: 'menuStock', to: 'costs' },
  { id: 'customerFlow-staffing', from: 'customerFlow', to: 'staffing' },
];
