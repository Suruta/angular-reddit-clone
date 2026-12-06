import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SignupReqPayload } from '../signup/signup-req.payload';
import { map, Observable } from 'rxjs';
import { LocalStorageService } from 'ngx-webstorage';
import { LoginReqPayload } from '../login/login-req.payload';
import { LoginResPayload } from '../login/login-res.payload';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  constructor (private httpClient: HttpClient,
    private localStorage: LocalStorageService) {
  }

  signup(signupReqPayload: SignupReqPayload): Observable<any> {
    return this.httpClient.post("http://localhost:8080/api/v1/auth/signup", signupReqPayload, {responseType: 'text'});
  }

  login(loginReqPayload: LoginReqPayload): Observable<boolean> {
    return this.httpClient.post<LoginResPayload>("http://localhost:8080/api/v1/auth/login", loginReqPayload).pipe(map(data => {
      this.localStorage.store("username", data.username);
      this.localStorage.store("token", data.token);
      this.localStorage.store("refreshToken", data.refreshToken);
      this.localStorage.store("expiresAt", data.expiresAt);

      return true;
    }));
  }
}
