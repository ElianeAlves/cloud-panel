import {
  StorageActivity,
  StorageBucket,
  StorageSummaryItem,
} from './storage.model';

export const storageSummary: StorageSummaryItem[] = [
  {
    label: 'Armazenamento utilizado',
    value: '1,8 TB',
    detail: 'de 5 TB disponíveis',
    accent: 'blue',
  },
  {
    label: 'Buckets ativos',
    value: '4',
    detail: 'em 2 regiões',
    accent: 'violet',
  },
  {
    label: 'Objetos armazenados',
    value: '124.680',
    detail: 'arquivos e objetos',
    accent: 'cyan',
  },
];

export const storageBuckets: StorageBucket[] = [
  {
    name: 'production-assets',
    region: 'sa-east-1',
    used: '842 GB',
    capacity: '2 TB',
    usedPercentage: 42,
    objects: '48.291',
    accessLabel: 'Privado',
    accessType: 'private',
    statusLabel: 'Ativo',
    statusType: 'active',
  },
  {
    name: 'database-backups',
    region: 'sa-east-1',
    used: '612 GB',
    capacity: '2 TB',
    usedPercentage: 31,
    objects: '1.204',
    accessLabel: 'Privado',
    accessType: 'private',
    statusLabel: 'Ativo',
    statusType: 'active',
  },
  {
    name: 'public-media',
    region: 'us-east-1',
    used: '238 GB',
    capacity: '1 TB',
    usedPercentage: 24,
    objects: '75.185',
    accessLabel: 'Público',
    accessType: 'public',
    statusLabel: 'Ativo',
    statusType: 'active',
  },
  {
    name: 'logs-archive',
    region: 'sa-east-1',
    used: '108 GB',
    capacity: '1 TB',
    usedPercentage: 11,
    objects: '10.000',
    accessLabel: 'Privado',
    accessType: 'private',
    statusLabel: 'Ativo',
    statusType: 'active',
  },
];

export const storageActivities: StorageActivity[] = [
  {
    title: 'Backup enviado',
    description: 'database-backups · backup-2026-12-15.tar.gz',
    time: 'Há 12 minutos',
    kind: 'success',
  },
  {
    title: 'Novos arquivos adicionados',
    description: 'production-assets · 128 objetos',
    time: 'Há 46 minutos',
    kind: 'info',
  },
  {
    title: 'Política de retenção atualizada',
    description: 'logs-archive · retenção de 90 dias',
    time: 'Há 3 horas',
    kind: 'warning',
  },
];
