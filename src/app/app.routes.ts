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
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/dashboard/pages/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent,
      ),
  },
  {
    path: 'storage',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/storage/pages/storage/storage.component').then(
        (m) => m.StorageComponent,
      ),
  },
  {
    path: 'servers',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/servers/pages/servers/servers.component').then(
        (m) => m.ServersComponent,
      ),
  },
  {
    path: 'databases',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/databases/pages/databases/databases.component').then(
        (m) => m.DatabasesComponent,
      ),
  },
  {
    path: 'monitoring',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/monitoring/pages/monitoring/monitoring.component').then(
        (m) => m.MonitoringComponent,
      ),
  },
  {
    path: 'users',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/users/pages/users/users.component').then(
        (m) => m.UsersComponent,
      ),
  },
  {
    path: 'settings',
    canActivate: [authGuard],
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
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
