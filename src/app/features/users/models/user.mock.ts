import {
  CloudPanelUser,
  UserActivity,
  UserMetric,
} from './user.model';

export const userMetrics: UserMetric[] = [
  {
    label: 'Usuários cadastrados',
    value: '18',
    detail: 'em toda a organização',
    accent: 'blue',
  },
  {
    label: 'Acessos ativos',
    value: '15',
    detail: '3 convites pendentes',
    accent: 'violet',
  },
  {
    label: 'Autenticação em dois fatores',
    value: '93%',
    detail: 'usuários com MFA ativado',
    accent: 'cyan',
  },
];

export const cloudPanelUsers: CloudPanelUser[] = [
  {
    name: 'Ana Martins',
    email: 'ana.martins@example.com',
    initials: 'AM',
    role: 'Administrador',
    roleType: 'info',
    status: 'Ativo',
    statusType: 'success',
    lastAccess: 'Agora',
  },
  {
    name: 'Rafael Costa',
    email: 'rafael.costa@cloudpanel.dev',
    initials: 'RC',
    role: 'Operador',
    roleType: 'warning',
    status: 'Ativo',
    statusType: 'success',
    lastAccess: 'Há 18 minutos',
  },
  {
    name: 'Marina Souza',
    email: 'marina.souza@cloudpanel.dev',
    initials: 'MS',
    role: 'Visualizador',
    roleType: 'neutral',
    status: 'Ativo',
    statusType: 'success',
    lastAccess: 'Ontem, 16:42',
  },
  {
    name: 'Bruno Lima',
    email: 'bruno.lima@cloudpanel.dev',
    initials: 'BL',
    role: 'Operador',
    roleType: 'warning',
    status: 'Convite pendente',
    statusType: 'warning',
    lastAccess: '—',
  },
];

export const userActivities: UserActivity[] = [
  {
    title: 'Novo usuário convidado',
    description: 'bruno.lima@cloudpanel.dev · perfil Operador',
    time: 'Há 22 minutos',
    kind: 'info',
  },
  {
    title: 'Permissões atualizadas',
    description: 'Rafael Costa · acesso aos servidores',
    time: 'Há 1 hora',
    kind: 'warning',
  },
  {
    title: 'Autenticação em dois fatores ativada',
    description: 'Marina Souza · aplicativo autenticador',
    time: 'Ontem, 16:42',
    kind: 'success',
  },
];
