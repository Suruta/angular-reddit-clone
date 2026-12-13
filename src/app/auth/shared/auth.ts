import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { SignupReqPayload } from '../signup/signup-req.payload';
import { finalize, map, Observable, shareReplay, tap } from 'rxjs';
import { LocalStorageService } from 'ngx-webstorage';
import { LoginReqPayload } from '../login/login-req.payload';
import { LoginResPayload } from '../login/login-res.payload';
import { RefreshTokenReqPayload } from './refresh-token-req-payload';

const API_URL = 'http://localhost:8080/api/v1/auth';
const SESSION_KEYS = ['username', 'token', 'refreshToken', 'expiresAt'];

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly storage = inject(LocalStorageService);

  private refreshInFlight$?: Observable<LoginResPayload>;

  signup(signupReqPayload: SignupReqPayload): Observable<any> {
    return this.http
      .post(`${API_URL}/signup`, signupReqPayload, { responseType: 'text' });
  }

  login(loginReqPayload: LoginReqPayload): Observable<LoginResPayload> {
    return this.http
      .post<LoginResPayload>(`${API_URL}/login`, loginReqPayload)
      .pipe(tap(res => this.saveSession(res)));
  }

  refreshToken(): Observable<LoginResPayload> {
    return this.refreshInFlight$ ??= this.http
      .post<LoginResPayload>(`${API_URL}/refreshToken`, this.buildRefreshPayload())
      .pipe(
        tap(res => this.saveSession(res)),
        finalize(() => (this.refreshInFlight$ = undefined)),
        shareReplay(1),
      );
  }

  logout(): void {
    SESSION_KEYS.forEach(key => this.storage.clear(key));
  }

  isLoggedIn(): boolean {
    return !!this.getToken() || this.hasRefreshToken();
  }

  getToken(): string | null {
    return this.storage.retrieve('token');
  }

  hasRefreshToken(): boolean {
    return !!this.storage.retrieve('refreshToken');
  }

  getUsername(): string | null {
    return this.storage.retrieve('username');
  }

  private buildRefreshPayload(): RefreshTokenReqPayload {
    return {
      username: this.storage.retrieve('username'),
      refreshToken: this.storage.retrieve('refreshToken'),
    }
  }

  private saveSession(res: LoginResPayload): void {
    this.storage.store('username', res.username);
    this.storage.store('token', res.token);
    this.storage.store('refreshToken', res.refreshToken);
    this.storage.store('expiresAt', res.expiresAt);
  }
}












