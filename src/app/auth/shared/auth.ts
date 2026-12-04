import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SignupReqPayload } from '../signup/signup-req.payload';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  constructor (private httpClient: HttpClient) {}

  signup(signupReqPayload: SignupReqPayload): Observable<any> {
    return this.httpClient.post("http://localhost:8080/api/v1/auth/signup", signupReqPayload, {responseType: 'text'});
  }
}
