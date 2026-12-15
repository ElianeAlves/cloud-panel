export interface DashboardMetric {
  label: string;
  value: string;
  caption: string;
  trend: string;
  trendDirection: 'up' | 'down';
  accent: 'blue' | 'violet' | 'cyan' | 'amber';
}

export interface ResourceUsage {
  name: string;
  detail: string;
  percentage: number;
  color: 'blue' | 'violet' | 'cyan';
}

export interface CloudService {
  name: string;
  description: string;
  status: 'Operacional' | 'Atenção';
  statusType: 'success' | 'warning';
  region: string;
  updatedAt: string;
}

export interface DashboardActivity {
  title: string;
  description: string;
  time: string;
  kind: 'success' | 'info' | 'warning';
}
