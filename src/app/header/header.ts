import { Component, inject } from '@angular/core';
import { Router, RouteReuseStrategy, RouterLink } from '@angular/router';
import { Auth } from '../auth/shared/auth';
import { faUser } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly authService = inject(Auth);
  private router = inject(Router);

  faUser = faUser;
  menuOpen = false;

  get isLoggedIn(): boolean { return this.authService.isLoggedIn(); }
  get username(): string { return this.authService.getUsername() ?? ''; }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  goToUserProfile() {
    this.router.navigate(['/user-profile', this.username]);
  }

  logout() {
    this.authService.logout();
    this.router.navigateByUrl('');
  }
}
