export interface UserMetric {
  label: string;
  value: string;
  detail: string;
  accent: 'blue' | 'violet' | 'cyan';
}

export interface CloudPanelUser {
  name: string;
  email: string;
  initials: string;
  role: 'Administrador' | 'Operador' | 'Visualizador';
  roleType: 'info' | 'warning' | 'neutral';
  status: 'Ativo' | 'Convite pendente';
  statusType: 'success' | 'warning';
  lastAccess: string;
}

export interface UserActivity {
  title: string;
  description: string;
  time: string;
  kind: 'success' | 'info' | 'warning';
}
