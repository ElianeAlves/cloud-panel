import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import {
  PoMenuItem,
  PoMenuModule,
  PoPageModule,
  PoToolbarModule,
} from '@po-ui/ng-components';
import { AuthService } from '../../../../core/services/auth.service';
@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, PoToolbarModule, PoMenuModule, PoPageModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {}
