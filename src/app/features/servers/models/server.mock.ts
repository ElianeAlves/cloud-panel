import {
  CloudServer,
  ServerActivity,
  ServerMetric,
} from './server.model';

export const serverMetrics: ServerMetric[] = [
  {
    label: 'Servidores ativos',
    value: '12',
    detail: 'de 16 instâncias',
    accent: 'blue',
  },
  {
    label: 'Uso médio de CPU',
    value: '38%',
    detail: 'nas instâncias ativas',
    accent: 'violet',
  },
  {
    label: 'Memória alocada',
    value: '96 GB',
    detail: 'de 160 GB disponíveis',
    accent: 'cyan',
  },
];

export const cloudServers: CloudServer[] = [
  {
    name: 'web-server-01',
    address: '10.0.1.12',
    plan: 'Standard · 4 vCPU / 16 GB',
    region: 'sa-east-1a',
    status: 'Executando',
    statusType: 'success',
    cpu: 32,
    memory: 58,
    uptime: '24 dias',
  },
  {
    name: 'api-worker-02',
    address: '10.0.1.24',
    plan: 'Compute · 8 vCPU / 32 GB',
    region: 'sa-east-1a',
    status: 'Executando',
    statusType: 'success',
    cpu: 82,
    memory: 71,
    uptime: '12 dias',
  },
  {
    name: 'database-replica',
    address: '10.0.2.08',
    plan: 'Memory · 8 vCPU / 64 GB',
    region: 'sa-east-1b',
    status: 'Executando',
    statusType: 'success',
    cpu: 24,
    memory: 46,
    uptime: '38 dias',
  },
  {
    name: 'staging-worker',
    address: '10.0.3.15',
    plan: 'Basic · 2 vCPU / 8 GB',
    region: 'sa-east-1a',
    status: 'Parado',
    statusType: 'neutral',
    cpu: 0,
    memory: 0,
    uptime: '—',
  },
];

export const serverActivities: ServerActivity[] = [
  {
    title: 'Instância reiniciada',
    description: 'web-server-01 · reinício programado',
    time: 'Há 18 minutos',
    kind: 'success',
  },
  {
    title: 'Alerta de CPU',
    description: 'api-worker-02 · uso acima de 80%',
    time: 'Há 32 minutos',
    kind: 'warning',
  },
  {
    title: 'Snapshot concluído',
    description: 'database-replica · snapshot diário',
    time: 'Há 2 horas',
    kind: 'info',
  },
];
