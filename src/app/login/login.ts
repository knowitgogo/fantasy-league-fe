import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  constructor(
    private router: Router,
    private authService: AuthService,
  ) {}
  // loginData = {
  //   email: '',

  //   password: '',
  // };
  loginForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email,
    ]),

    password: new FormControl('', [Validators.required]),
  });

  loading = false;

  errorMessage = '';
  login() {
    this.errorMessage = '';

    // if (!this.loginData.email.trim()) {
    //   this.errorMessage = 'Email is required';

    //   return;
    // }

    // if (!this.loginData.password.trim()) {
    //   this.errorMessage = 'Password is required';

    //   return;
    // }
    if (this.loginForm.invalid) {
      return;
    }
    if (this.loginForm.invalid) {
      return;
    }
    const email = this.loginForm.value.email ?? '';
    const password = this.loginForm.value.password ?? '';

    //using authentication service instead of directly render dashboard to validate credentials
    //this.authService.login(this.loginData.email, this.loginData.password)
    this.authService.login(email, password).subscribe({
      next: (response) => {
        console.log(response);

        if (response.user.role === 'admin') {
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.router.navigate(['/dashboard']);
        }
      },

      error: (error) => {
        this.errorMessage = 'Invalid Email or Password';
      },
    });
  }
}
