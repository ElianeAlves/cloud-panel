import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PoTagModule, PoTagType } from '@po-ui/ng-components';

import {
  databaseActivities,
  databaseMetrics,
  managedDatabases,
} from '../../models/database.mock';

@Component({
  selector: 'app-databases',
  imports: [CommonModule, PoTagModule],
  templateUrl: './databases.component.html',
  styleUrl: './databases.component.scss',
})
export class DatabasesComponent {
  readonly metrics = databaseMetrics;
  readonly databases = managedDatabases;
  readonly activities = databaseActivities;
  readonly tagTypes = {
    success: PoTagType.Success,
    warning: PoTagType.Warning,
  };
}
