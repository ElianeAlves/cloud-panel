import {
  DatabaseActivity,
  DatabaseMetric,
  ManagedDatabase,
} from './database.model';

export const databaseMetrics: DatabaseMetric[] = [
  {
    label: 'Bancos ativos',
    value: '6',
    detail: 'em 2 regiões',
    accent: 'blue',
  },
  {
    label: 'Armazenamento total',
    value: '684 GB',
    detail: 'de 1 TB provisionado',
    accent: 'violet',
  },
  {
    label: 'Conexões ativas',
    value: '142',
    detail: 'no momento',
    accent: 'cyan',
  },
];

export const managedDatabases: ManagedDatabase[] = [
  {
    name: 'production-main',
    engine: 'PostgreSQL',
    version: '16.2',
    region: 'sa-east-1',
    storage: '248 GB',
    connections: '64 / 200',
    status: 'Operacional',
    statusType: 'success',
    backup: 'Há 18 min',
  },
  {
    name: 'analytics-db',
    engine: 'MySQL',
    version: '8.0.36',
    region: 'sa-east-1',
    storage: '312 GB',
    connections: '42 / 150',
    status: 'Operacional',
    statusType: 'success',
    backup: 'Há 1 hora',
  },
  {
    name: 'staging-db',
    engine: 'PostgreSQL',
    version: '15.6',
    region: 'us-east-1',
    storage: '124 GB',
    connections: '36 / 100',
    status: 'Manutenção',
    statusType: 'warning',
    backup: 'Há 3 horas',
  },
];

export const databaseActivities: DatabaseActivity[] = [
  {
    title: 'Backup automático concluído',
    description: 'production-main · snapshot diário',
    time: 'Há 18 minutos',
    kind: 'success',
  },
  {
    title: 'Manutenção programada',
    description: 'staging-db · atualização de versão',
    time: 'Há 42 minutos',
    kind: 'warning',
  },
  {
    title: 'Nova réplica adicionada',
    description: 'analytics-db · réplica de leitura',
    time: 'Ontem, 16:40',
    kind: 'info',
  },
];
