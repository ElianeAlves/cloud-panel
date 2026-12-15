import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly STORAGE_KEY = 'cloud-panel-session';
  private readonly router = inject(Router);

  private authenticated = signal(!!sessionStorage.getItem(this.STORAGE_KEY));

  isAuthenticated(): boolean {
    return this.authenticated();
  }

  login(credentials: { login: string; password: string }): Observable<boolean> {
    // Simulação de autenticação
    if (credentials.login !== 'admin' || credentials.password !== 'admin') {
      return throwError(() => new Error('Usuário ou senha inválidos.'));
    }

    return of(true).pipe(
      delay(800),
      tap(() => {
        sessionStorage.setItem(
          this.STORAGE_KEY,
          JSON.stringify({
            user: 'admin',
            authenticatedAt: new Date().toISOString(),
          }),
        );

        this.authenticated.set(true);
      }),
    );
  }

  logout(): void {
    sessionStorage.removeItem(this.STORAGE_KEY);
    this.authenticated.set(false);
    this.router.navigateByUrl('/login');
  }
}
