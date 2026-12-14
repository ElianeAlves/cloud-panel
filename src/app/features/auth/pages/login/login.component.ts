import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PoButtonModule, PoFieldModule } from '@po-ui/ng-components';

import { AuthService } from '../../../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [PoButtonModule, PoFieldModule, FormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  login = signal('admin');
  password = signal('admin');
  errorMessage = signal('');
  loading = signal(false);

  entrar(): void {
    this.errorMessage.set('');
    this.loading.set(true);

    this.authService
      .login({
        login: this.login(),
        password: this.password(),
      })
      .subscribe({
        next: () => {
          this.router.navigate(['/dashboard']);
        },
        error: () => {
          this.errorMessage.set('Usuário ou senha inválidos.');
          this.loading.set(false);
        },
      });
  }
}
