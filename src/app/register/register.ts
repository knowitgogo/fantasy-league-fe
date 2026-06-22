import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router,RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule,RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  name = '';
  email = '';
  password = '';

  errorMessage = '';

  constructor(private router: Router) {}

  register() {
    this.errorMessage = '';

    if (!this.name.trim()) {
      this.errorMessage = 'Name is required';

      return;
    }

    if (!this.email.trim()) {
      this.errorMessage = 'Email is required';

      return;
    }

    if (!this.password.trim()) {
      this.errorMessage = 'Password is required';

      return;
    }

    alert('Registration Successful');

    this.router.navigate(['/']);
  }
}
