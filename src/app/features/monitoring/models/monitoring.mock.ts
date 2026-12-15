import {
  MonitoredService,
  MonitoringAlert,
  MonitoringMetric,
  MonitoringPoint,
} from './monitoring.model';

export const monitoringMetrics: MonitoringMetric[] = [
  {
    label: 'Disponibilidade',
    value: '99,98%',
    detail: 'nos últimos 30 dias',
    accent: 'blue',
  },
  {
    label: 'Latência média',
    value: '124 ms',
    detail: 'últimos 60 minutos',
    accent: 'violet',
  },
  {
    label: 'Alertas ativos',
    value: '3',
    detail: '1 crítico · 2 avisos',
    accent: 'cyan',
  },
];

export const cpuHistory: MonitoringPoint[] = [
  { time: '09:00', cpu: 38 },
  { time: '09:10', cpu: 44 },
  { time: '09:20', cpu: 41 },
  { time: '09:30', cpu: 57 },
  { time: '09:40', cpu: 52 },
  { time: '09:50', cpu: 69 },
  { time: '10:00', cpu: 62 },
  { time: '10:10', cpu: 78 },
  { time: '10:20', cpu: 73 },
  { time: '10:30', cpu: 59 },
  { time: '10:40', cpu: 47 },
  { time: '10:50', cpu: 54 },
];

export const monitoringAlerts: MonitoringAlert[] = [
  {
    title: 'Uso elevado de CPU',
    description: 'api-worker-02 · acima do limite de 80%',
    time: 'Há 8 minutos',
    severity: 'Crítico',
    type: 'danger',
  },
  {
    title: 'Latência acima do normal',
    description: 'API pública · média de 420 ms',
    time: 'Há 24 minutos',
    severity: 'Aviso',
    type: 'warning',
  },
  {
    title: 'Backup concluído',
    description: 'production-main · execução automática',
    time: 'Há 1 hora',
    severity: 'Informativo',
    type: 'info',
  },
];

export const monitoredServices: MonitoredService[] = [
  {
    name: 'API pública',
    region: 'sa-east-1',
    availability: '99,99%',
    status: 'Normal',
    statusType: 'success',
  },
  {
    name: 'Banco principal',
    region: 'sa-east-1',
    availability: '99,97%',
    status: 'Atenção',
    statusType: 'warning',
  },
  {
    name: 'Object Storage',
    region: 'sa-east-1',
    availability: '100%',
    status: 'Normal',
    statusType: 'success',
  },
];
