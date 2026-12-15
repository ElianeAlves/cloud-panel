import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  PoMenuItem,
  PoMenuModule,
  PoPageModule,
  PoToolbarModule,
} from '@po-ui/ng-components';

import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-shell',
  imports: [PoMenuModule, PoPageModule, PoToolbarModule, RouterOutlet],
  templateUrl: './app-shell.component.html',
})
export class AppShellComponent {
  readonly menus: Array<PoMenuItem> = [
    { label: 'Dashboard', link: '/dashboard' },
    { label: 'Servidores', link: '/servers' },
    { label: 'Bancos', link: '/databases' },
    { label: 'Storage', link: '/storage' },
    { label: 'Monitoramento', link: '/monitoring' },
    { label: 'Usuários', link: '/users' },
    { label: 'Configurações', link: '/settings' },
    { label: 'Logout', action: () => this.authService.logout() },
  ];

  constructor(private readonly authService: AuthService) {}
}
