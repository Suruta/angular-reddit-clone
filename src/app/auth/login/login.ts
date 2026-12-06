import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginReqPayload } from './login-req.payload';
import { Auth } from '../shared/auth';


@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginReqPayload: LoginReqPayload;

  private readonly fb = inject(FormBuilder);

  constructor (private auth: Auth) {
    this.loginReqPayload = {
      username: "",
      password: ""
    };
  }

  isError = false;
  registerSuccessMessage = '';

  readonly loginForm = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  get username() { return this.loginForm.controls.username };
  get password() { return this.loginForm.controls.password };

  login() {
    if (this.loginForm.invalid) {
      this.loginForm.markAsUntouched();
      return;
    }

    this.loginReqPayload.username = this.loginForm.get("username")?.value!;
    this.loginReqPayload.password = this.loginForm.get("password")?.value!;

    this.auth.login(this.loginReqPayload)
      .subscribe(data => {
        console.log("Login successful");
      });
  }
}
