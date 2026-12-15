import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PoTagModule, PoTagType } from '@po-ui/ng-components';

import {
  cloudPanelUsers,
  userActivities,
  userMetrics,
} from '../../models/user.mock';

@Component({
  selector: 'app-users',
  imports: [CommonModule, PoTagModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent {
  readonly metrics = userMetrics;
  readonly users = cloudPanelUsers;
  readonly activities = userActivities;
  readonly tagTypes = {
    info: PoTagType.Info,
    warning: PoTagType.Warning,
    neutral: PoTagType.Neutral,
    success: PoTagType.Success,
  };
}
