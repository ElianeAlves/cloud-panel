export interface StorageSummaryItem {
  label: string;
  value: string;
  detail: string;
  accent: 'blue' | 'violet' | 'cyan';
}

export interface StorageBucket {
  name: string;
  region: string;
  used: string;
  capacity: string;
  usedPercentage: number;
  objects: string;
  accessLabel: string;
  accessType: 'private' | 'public';
  statusLabel: string;
  statusType: 'active';
}

export interface StorageActivity {
  title: string;
  description: string;
  time: string;
  kind: 'success' | 'info' | 'warning';
}
