import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth';
@Component({
  selector: 'app-admin-header',
  standalone: true,
  templateUrl: './admin-header.html',
  styleUrl: './admin-header.css',
})
export class AdminHeaderComponent {
  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}
  logout() {
    this.authService.logout().subscribe({
      next: () => {
        localStorage.removeItem('token');

        localStorage.removeItem('user');

        this.router.navigate(['/login']);
      },

      error: () => {
        // Even if backend logout fails,
        // clear local data so the user is logged out locally.

        localStorage.removeItem('token');

        localStorage.removeItem('user');

        this.router.navigate(['/login']);
      },
    });
  }
}
