import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/pages/login/login.component').then(
        (m) => m.LoginComponent,
      ),
  },
  {
    path: '',
    canActivateChild: [authGuard],
    loadComponent: () =>
      import('./layouts/app-shell/app-shell.component').then(
        (m) => m.AppShellComponent,
      ),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard.component').then(
            (m) => m.DashboardComponent,
          ),
      },
      {
        path: 'storage',
        loadComponent: () =>
          import('./features/storage/pages/storage/storage.component').then(
            (m) => m.StorageComponent,
          ),
      },
      {
        path: 'servers',
        loadComponent: () =>
          import('./features/servers/pages/servers/servers.component').then(
            (m) => m.ServersComponent,
          ),
      },
      {
        path: 'databases',
        loadComponent: () =>
          import('./features/databases/pages/databases/databases.component').then(
            (m) => m.DatabasesComponent,
          ),
      },
      {
        path: 'monitoring',
        loadComponent: () =>
          import('./features/monitoring/pages/monitoring/monitoring.component').then(
            (m) => m.MonitoringComponent,
          ),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./features/users/pages/users/users.component').then(
            (m) => m.UsersComponent,
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/settings/pages/settings/settings.component').then(
            (m) => m.SettingsComponent,
          ),
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
