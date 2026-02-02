
export interface SystemUpdate {
  id: string;
  category: 'CORE' | 'UI' | 'RADAR' | 'ALERTS';
  description: string;
  status: 'DONE' | 'IN_PROGRESS';
}

export enum MaintenanceState {
  CALIBRATING = 'CALIBRATING',
  UPGRADING = 'UPGRADING',
  TESTING = 'TESTING'
}
