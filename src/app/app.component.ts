import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import {
  PoMenuItem,
  PoMenuModule,
  PoPageModule,
  PoToolbarModule,
} from '@po-ui/ng-components';
import { RouterModule } from '@angular/router';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    PoToolbarModule,
    PoMenuModule,
    PoPageModule,
    RouterModule,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  private authService = inject(AuthService);
  readonly menus: Array<PoMenuItem> = [
    { label: 'Dashboard', link: '/dashboard' },
    { label: 'Servidores', link: '/servers' },
    { label: 'Bancos', link: '/databases' },
    { label: 'Storage', link: '/storage' },
    { label: 'Monitoramento', link: '/monitoring' },
    { label: 'Usuários', action: () => '' },
    { label: 'Configurações', action: () => '' },
    { label: 'Logout', action: () => this.authService.logout() },
  ];
}
