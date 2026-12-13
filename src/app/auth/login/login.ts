import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginReqPayload } from './login-req.payload';
import { Auth } from '../shared/auth';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(Auth);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly toastr = inject(ToastrService);

  isError = false;
  registerSuccessMessage = '';

  readonly loginForm = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  constructor () {
    if (this.route.snapshot.queryParamMap.get('registered') === 'true') {
      this.toastr.success('Signup successful');
      this.registerSuccessMessage = 
        'Please check your inbox for the activation email.' + 
        'Activate your account before you log in!';
    }
  }

  get username() { return this.loginForm.controls.username };
  get password() { return this.loginForm.controls.password };

  login() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.auth.login(this.loginForm.getRawValue()).subscribe({
      next: () => {
        this.isError = false;
        this.toastr.success('Login succesful');
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/';
        this.router.navigateByUrl(returnUrl);
      },
      error: () => {
        this.isError = true;
      }
    });
  }
}
