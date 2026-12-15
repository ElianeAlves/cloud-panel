import {
  CloudService,
  DashboardActivity,
  DashboardMetric,
  ResourceUsage,
} from './dashboard.model';

export const dashboardMetrics: DashboardMetric[] = [
  {
    label: 'Instâncias ativas',
    value: '24',
    caption: 'de 30 instâncias contratadas',
    trend: '+12,5%',
    trendDirection: 'up',
    accent: 'blue',
  },
  {
    label: 'Armazenamento',
    value: '1,8 TB',
    caption: 'de 5 TB disponíveis',
    trend: '+8,2%',
    trendDirection: 'up',
    accent: 'violet',
  },
  {
    label: 'Tráfego mensal',
    value: '842 GB',
    caption: 'de 2 TB no período',
    trend: '+4,3%',
    trendDirection: 'up',
    accent: 'cyan',
  },
  {
    label: 'Disponibilidade',
    value: '99,98%',
    caption: 'nos últimos 30 dias',
    trend: '+0,02%',
    trendDirection: 'up',
    accent: 'amber',
  },
];

export const resourceUsage: ResourceUsage[] = [
  {
    name: 'CPU',
    detail: '12 vCPU de 32 vCPU',
    percentage: 38,
    color: 'blue',
  },
  {
    name: 'Memória',
    detail: '48 GB de 128 GB',
    percentage: 62,
    color: 'violet',
  },
  {
    name: 'Armazenamento',
    detail: '1,8 TB de 5 TB',
    percentage: 36,
    color: 'cyan',
  },
];

export const cloudServices: CloudService[] = [
  {
    name: 'Compute',
    description: 'Máquinas virtuais e containers',
    status: 'Operacional',
    statusType: 'success',
    region: 'São Paulo · sa-east-1',
    updatedAt: 'Atualizado há 2 min',
  },
  {
    name: 'Object Storage',
    description: 'Buckets e arquivos',
    status: 'Operacional',
    statusType: 'success',
    region: 'São Paulo · sa-east-1',
    updatedAt: 'Atualizado há 5 min',
  },
  {
    name: 'Banco de dados',
    description: 'Bancos gerenciados',
    status: 'Atenção',
    statusType: 'warning',
    region: 'São Paulo · sa-east-1',
    updatedAt: 'Atualizado há 1 min',
  },
  {
    name: 'Rede',
    description: 'VPC, firewall e balanceadores',
    status: 'Operacional',
    statusType: 'success',
    region: 'São Paulo · sa-east-1',
    updatedAt: 'Atualizado há 3 min',
  },
];

export const dashboardActivities: DashboardActivity[] = [
  {
    title: 'Backup concluído',
    description: 'Produção · banco principal',
    time: 'Há 12 minutos',
    kind: 'success',
  },
  {
    title: 'Nova instância criada',
    description: 'web-server-03 · sa-east-1',
    time: 'Há 48 minutos',
    kind: 'info',
  },
  {
    title: 'Uso de CPU acima de 80%',
    description: 'api-worker-02 · monitoramento',
    time: 'Há 2 horas',
    kind: 'warning',
  },
];
