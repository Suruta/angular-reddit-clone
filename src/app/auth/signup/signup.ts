import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SignupReqPayload } from './signup-req.payload';
import { Auth } from '../shared/auth';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  signupReqPayload: SignupReqPayload;

  private readonly fb = inject(FormBuilder);

  constructor (private auth: Auth) {
    this.signupReqPayload = {
      username: '',
      password: '',
      email: ''
    };
  }

  readonly signupForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  get email() { return this.signupForm.controls.email; }
  get username() { return this.signupForm.controls.username; }
  get password() { return this.signupForm.controls.password; }

  signup() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }
    
    this.signupReqPayload.email = this.signupForm.get('email')?.value!;
    this.signupReqPayload.username = this.signupForm.get('username')?.value!;
    this.signupReqPayload.password = this.signupForm.get('password')?.value!;

    this.auth.signup(this.signupReqPayload)
      .subscribe(data => {
        console.log(data);
      });
  }
}













