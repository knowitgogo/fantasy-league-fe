import {
  ChangeDetectorRef,
  Component,
} from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { AuthService } from '../services/auth';
import { ProfileService } from '../services/profile';
import { UserStateService } from '../services/user-state';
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
    private cdr: ChangeDetectorRef,
    private userState: UserStateService,
  ) {}
  profile: any = null;

  ngOnInit() {
    this.profileService.getProfile().subscribe({
      next: (data: any) => {
        this.profile = data;
        this.cdr.detectChanges();
      },

      error: (err) => {
        console.log(err);
      },
    });
    //behaviour subject
    this.userState.user$.subscribe((user) => {
      if (user) {
        this.profile = user;
      }
    });
  }
  logout() {
    this.authService.logout().subscribe({
      next: () => {
        this.authService.clearAuth();
        this.router.navigate(['/login']);
      },
      error: () => {
        this.authService.clearAuth();

        this.router.navigate(['/login']);
      },
    });
  }
}
