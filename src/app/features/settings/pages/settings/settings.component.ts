import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PoTagModule, PoTagType } from '@po-ui/ng-components';

import {
  settingGroups,
  settingsNotices,
} from '../../models/setting.mock';

@Component({
  selector: 'app-settings',
  imports: [CommonModule, PoTagModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent {
  readonly groups = settingGroups;
  readonly notices = settingsNotices;
  readonly tagTypes = {
    success: PoTagType.Success,
    neutral: PoTagType.Neutral,
  };
}
