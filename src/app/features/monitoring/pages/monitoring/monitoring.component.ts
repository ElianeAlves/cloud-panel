import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PoTagModule, PoTagType } from '@po-ui/ng-components';

import {
  cpuHistory,
  monitoredServices,
  monitoringAlerts,
  monitoringMetrics,
} from '../../models/monitoring.mock';

@Component({
  selector: 'app-monitoring',
  imports: [CommonModule, PoTagModule],
  templateUrl: './monitoring.component.html',
  styleUrl: './monitoring.component.scss',
})
export class MonitoringComponent {
  readonly metrics = monitoringMetrics;
  readonly cpuHistory = cpuHistory;
  readonly alerts = monitoringAlerts;
  readonly services = monitoredServices;
  readonly tagTypes = {
    success: PoTagType.Success,
    warning: PoTagType.Warning,
    danger: PoTagType.Danger,
    info: PoTagType.Info,
  };
}
