import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PoTagModule, PoTagType } from '@po-ui/ng-components';

import {
  storageActivities,
  storageBuckets,
  storageSummary,
} from '../../models/storage.mock';

@Component({
  selector: 'app-storage',
  imports: [CommonModule, PoTagModule],
  templateUrl: './storage.component.html',
  styleUrl: './storage.component.scss',
})
export class StorageComponent {
  readonly summary = storageSummary;
  readonly buckets = storageBuckets;
  readonly activities = storageActivities;
  readonly tagTypes = {
    private: PoTagType.Info,
    public: PoTagType.Warning,
    active: PoTagType.Success,
  };
}
