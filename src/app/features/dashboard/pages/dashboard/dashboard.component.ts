import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PoTagModule, PoTagType } from '@po-ui/ng-components';

import {
  cloudServices,
  dashboardActivities,
  dashboardMetrics,
  resourceUsage,
} from '../../models/dashboard.mock';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, PoTagModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  readonly metrics = dashboardMetrics;
  readonly resources = resourceUsage;
  readonly services = cloudServices;
  readonly activities = dashboardActivities;
  readonly tagTypes = {
    success: PoTagType.Success,
    warning: PoTagType.Warning,
  };
}
