import { Routes } from '@angular/router';
import { Signup } from './auth/signup/signup';
import { Login } from './auth/login/login';
import { Home } from './home/home';

export const routes: Routes = [
	{ path: '', component: Home },
	{ path: 'sign-up', component: Signup},
	{ path: 'login', component: Login},
];
