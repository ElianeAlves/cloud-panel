export interface DatabaseMetric {
  label: string;
  value: string;
  detail: string;
  accent: 'blue' | 'violet' | 'cyan';
}

export interface ManagedDatabase {
  name: string;
  engine: string;
  version: string;
  region: string;
  storage: string;
  connections: string;
  status: 'Operacional' | 'Manutenção';
  statusType: 'success' | 'warning';
  backup: string;
}

export interface DatabaseActivity {
  title: string;
  description: string;
  time: string;
  kind: 'success' | 'info' | 'warning';
}
