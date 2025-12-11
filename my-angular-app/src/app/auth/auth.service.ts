import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { UserProfile } from './auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // simple storage keys (demo)
  private TOKEN_KEY = 'app_token';
  private USER_KEY = 'app_user';

  constructor(private router: Router) {}

  // MOCK: login with username / password (replace with HttpClient.post)
  loginWithCredentials(username: string, password: string, remember: boolean): Observable<any> {
    // demo credentials
    const valid = username === 'admin' && password === 'password123';
    if (!valid) {
      return throwError(() => ({ message: 'Invalid username or password' })).pipe(delay(400));
    }

    const fakeToken = 'FAKE_JWT_TOKEN';
    const user: UserProfile = { sub: '1', name: 'Admin User', username: 'admin', email: 'admin@example.com' };

    // store token
    if (remember) localStorage.setItem(this.TOKEN_KEY, fakeToken);
    else sessionStorage.setItem(this.TOKEN_KEY, fakeToken);

    localStorage.setItem(this.USER_KEY, JSON.stringify(user));

    // simulate async
    return of({ token: fakeToken, user }).pipe(
      delay(400),
      map(res => {
        // navigate to dashboard after login
        this.router.navigateByUrl('/dashboard').catch(() => {});
        return res;
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    sessionStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.router.navigateByUrl('/login').catch(() => {});
  }

  isLoggedIn(): boolean {
    return !!(localStorage.getItem(this.TOKEN_KEY) || sessionStorage.getItem(this.TOKEN_KEY));
  }

  getUserProfile(): UserProfile | null {
    const raw = localStorage.getItem(this.USER_KEY);
    if (raw) return JSON.parse(raw);
    return null;
  }

  // SSO placeholders (to implement when using angular-oauth2-oidc)
  initSsoLogin(): void {
    // Use OAuthService.initLoginFlow() when configured
    console.warn('initSsoLogin not implemented - configure OIDC client');
  }
}
