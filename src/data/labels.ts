import { ActionGroup, MetricKey, OutcomeCategory } from '../types/game';

export const metricLabels: Record<MetricKey, string> = {
  waitingTime: 'Customer Waiting Time',
  throughput: 'Orders Completed / Hour',
  backlog: 'Order Backlog',
  congestion: 'Counter Congestion',
  serviceConsistency: 'Service Consistency',
  stockAvailability: 'Stock Availability',
  budgetPressure: 'Budget Pressure',
};

export const groupLabels: Record<ActionGroup, string> = {
  staffing: 'Staffing & Scheduling',
  layout: 'Layout & Equipment',
  menu: 'Menu & Inventory',
  process: 'Process & Promotion',
};

export const groupTagLabels: Record<ActionGroup, string> = {
  staffing: 'Staffing',
  layout: 'Layout',
  menu: 'Menu',
  process: 'Process',
};

export const outcomeLabels: Record<OutcomeCategory, string> = {
  collapse: 'Collapse',
  'dead-end': 'Dead-end',
  'near-miss': 'Near miss',
  'strong-improvement': 'Strong improvement',
  'full-win': 'Full win',
};
