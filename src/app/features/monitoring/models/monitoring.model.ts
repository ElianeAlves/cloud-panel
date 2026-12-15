export interface MonitoringMetric {
  label: string;
  value: string;
  detail: string;
  accent: 'blue' | 'violet' | 'cyan';
}

export interface MonitoringPoint {
  time: string;
  cpu: number;
}

export interface MonitoringAlert {
  title: string;
  description: string;
  time: string;
  severity: 'Crítico' | 'Aviso' | 'Informativo';
  type: 'danger' | 'warning' | 'info';
}

export interface MonitoredService {
  name: string;
  region: string;
  availability: string;
  status: 'Normal' | 'Atenção';
  statusType: 'success' | 'warning';
}
