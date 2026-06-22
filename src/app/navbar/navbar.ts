import { Component } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { AuthService } from '../services/auth';
import { ProfileService } from '../services/profile';
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  constructor(
    private authService: AuthService,
    private router: Router,
    private profileService: ProfileService,
  ) {}
  profile: any = null;

  ngOnInit() {
    this.profileService.getProfile().subscribe({
      next: (data: any) => {
        this.profile = data;
      },

      error: (err) => {
        console.log(err);
      },
    });
  }
  logout() {
    this.authService.logout();
    // this.router.navigate(['/login']);
  }
}
