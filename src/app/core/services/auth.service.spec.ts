import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let router: Router;

  beforeEach(() => {
    sessionStorage.removeItem('cloud-panel-session');
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
    service = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should clear the session and navigate to login on logout', () => {
    sessionStorage.setItem('cloud-panel-session', 'session');
    const navigateByUrl = spyOn(router, 'navigateByUrl').and.returnValue(
      Promise.resolve(true),
    );

    service.logout();

    expect(sessionStorage.getItem('cloud-panel-session')).toBeNull();
    expect(service.isAuthenticated()).toBeFalse();
    expect(navigateByUrl).toHaveBeenCalledWith('/login');
  });
});
