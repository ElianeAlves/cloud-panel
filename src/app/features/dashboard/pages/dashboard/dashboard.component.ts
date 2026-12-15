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
export class DashboardComponent {
  private authService = inject(AuthService);
  readonly menus: Array<PoMenuItem> = [
    { label: 'Dashboard', action: this.onClick.bind(this) },
    { label: 'Servidores', action: () => '' },
    { label: 'Bancos', action: () => '' },
    { label: 'Storage', action: () => '' },
    { label: 'Monitoramento', action: () => '' },
    { label: 'Usuários', action: () => '' },
    { label: 'Configurações', action: () => '' },
    { label: 'Logout', action: () => this.authService.logout() },
  ];

  private onClick() {
    alert('Clicked in menu item');
  }
}
