import { SettingGroup, SettingsNotice } from './setting.model';

export const settingGroups: SettingGroup[] = [
  {
    title: 'Organização',
    description: 'Informações gerais da conta',
    items: [
      {
        label: 'Nome da organização',
        value: 'Cloud Panel Demo',
        description: 'Nome exibido para os membros da organização',
      },
      {
        label: 'E-mail de contato',
        value: 'admin@example.com',
        description: 'Endereço usado para comunicações da conta',
      },
    ],
  },
  {
    title: 'Infraestrutura',
    description: 'Preferências padrão para novos recursos',
    items: [
      {
        label: 'Região padrão',
        value: 'São Paulo · sa-east-1',
        description: 'Região sugerida ao provisionar recursos',
      },
      {
        label: 'Fuso horário',
        value: 'Brasília · UTC−03:00',
        description: 'Usado para exibir datas e horários',
      },
    ],
  },
  {
    title: 'Notificações',
    description: 'Como sua equipe recebe atualizações',
    items: [
      {
        label: 'Alertas críticos por e-mail',
        value: 'Habilitados para administradores',
        description: 'Incidentes críticos e indisponibilidade',
        status: 'Ativado',
        statusType: 'success',
      },
      {
        label: 'Resumo semanal',
        value: 'Toda segunda-feira',
        description: 'Resumo de uso e atividade da conta',
        status: 'Ativado',
        statusType: 'success',
      },
    ],
  },
  {
    title: 'Segurança',
    description: 'Controles de acesso da organização',
    items: [
      {
        label: 'Autenticação em dois fatores',
        value: '93% dos usuários com MFA',
        description: 'Recomendado para todos os membros',
        status: 'Ativado',
        statusType: 'success',
      },
      {
        label: 'Sessão inativa',
        value: '30 minutos',
        description: 'Tempo até o encerramento automático da sessão',
        status: 'Padrão',
        statusType: 'neutral',
      },
    ],
  },
];

export const settingsNotices: SettingsNotice[] = [
  {
    title: 'Proteção da conta ativa',
    description: 'A verificação em duas etapas está habilitada para administradores.',
    kind: 'success',
  },
  {
    title: 'Revisão de acessos recomendada',
    description: 'Há convites pendentes que ainda não foram aceitos.',
    kind: 'warning',
  },
];
