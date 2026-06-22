import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  loginData = {
    email: '',

    password: '',
  };

  loading = false;

  errorMessage = '';

  constructor(
    private router: Router,
    private authService: AuthService,
  ) {}

  login() {
    this.errorMessage = '';

    if (!this.loginData.email.trim()) {
      this.errorMessage = 'Email is required';

      return;
    }

    if (!this.loginData.password.trim()) {
      this.errorMessage = 'Password is required';

      return;
    }

    //using authentication service instead of directly render dashboard to validate credentials
    this.authService
      .login(this.loginData.email, this.loginData.password)
      .subscribe({
        next: (response) => {
          console.log(response);

          this.router.navigate(['/dashboard']);
        },

        error: (error) => {
          this.errorMessage = 'Invalid Email or Password';
        },
      });
  }
}
