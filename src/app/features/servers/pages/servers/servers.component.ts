import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PoTagModule, PoTagType } from '@po-ui/ng-components';

import {
  cloudServers,
  serverActivities,
  serverMetrics,
} from '../../models/server.mock';

@Component({
  selector: 'app-servers',
  imports: [CommonModule, PoTagModule],
  templateUrl: './servers.component.html',
  styleUrl: './servers.component.scss',
})
export class ServersComponent {
  readonly metrics = serverMetrics;
  readonly servers = cloudServers;
  readonly activities = serverActivities;
  readonly tagTypes = {
    success: PoTagType.Success,
    neutral: PoTagType.Neutral,
  };
}
