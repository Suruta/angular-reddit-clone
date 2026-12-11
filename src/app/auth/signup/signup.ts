import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SignupReqPayload } from './signup-req.payload';
import { Auth } from '../shared/auth';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(Auth);
  private readonly toastr = inject(ToastrService);
  private readonly router = inject(Router);

  readonly signupForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  constructor () {}

  get email() { return this.signupForm.controls.email; }
  get username() { return this.signupForm.controls.username; }
  get password() { return this.signupForm.controls.password; }

  signup() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    this.auth.signup(this.signupForm.getRawValue()).subscribe({
      next: () => {
        this.router.navigate(['/login'], { queryParams: { registered: 'true' }});
      },
      error: (err) => {
        console.error(err);
        this.toastr.error('Registration failed! Please try again');
      }
    });
  }
}













