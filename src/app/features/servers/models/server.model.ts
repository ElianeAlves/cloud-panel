export interface ServerMetric {
  label: string;
  value: string;
  detail: string;
  accent: 'blue' | 'violet' | 'cyan';
}

export interface CloudServer {
  name: string;
  address: string;
  plan: string;
  region: string;
  status: 'Executando' | 'Parado';
  statusType: 'success' | 'neutral';
  cpu: number;
  memory: number;
  uptime: string;
}

export interface ServerActivity {
  title: string;
  description: string;
  time: string;
  kind: 'success' | 'info' | 'warning';
}
