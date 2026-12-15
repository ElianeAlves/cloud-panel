export interface SettingItem {
  label: string;
  value: string;
  description: string;
  status?: 'Ativado' | 'Padrão';
  statusType?: 'success' | 'neutral';
}

export interface SettingGroup {
  title: string;
  description: string;
  items: SettingItem[];
}

export interface SettingsNotice {
  title: string;
  description: string;
  kind: 'success' | 'info' | 'warning';
}
