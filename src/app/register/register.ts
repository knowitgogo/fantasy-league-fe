import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm = new FormGroup({
    name: new FormControl('', [Validators.required]),

    email: new FormControl('', [
      Validators.required,
      Validators.email,
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
  });

  errorMessage = '';
  successMessage = '';
  constructor(
    private router: Router,
    private authService: AuthService,
  ) {}

  register() {
    this.errorMessage = '';

    // if (!this.name.trim()) {
    //   this.errorMessage = 'Name is required';

    //   return;
    // }

    // if (!this.email.trim()) {
    //   this.errorMessage = 'Email is required';

    //   return;
    // }

    // if (!this.password.trim()) {
    //   this.errorMessage = 'Password is required';

    //   return;
    // }
    const name = this.registerForm.value.name ?? '';

    const email = this.registerForm.value.email ?? '';

    const password = this.registerForm.value.password ?? '';

    this.authService
      .register(name, email, password)
      .subscribe({
        next: (response:any) => {
          this.successMessage = response.message;
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },

        error: (error) => {
          const errors = error.error.errors;

          if (errors) {
            this.errorMessage = Object.values(
              errors,
            ).flat()[0] as string;
          } else {
            this.errorMessage =
              error.error.message || 'Registration Failed';
          }
        },
      });
  }
}
