import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { UserStateService } from './user-state';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    private http: HttpClient,
    private userState: UserStateService,
  ) {}

  //private apiUrl = 'http://127.0.0.1:8000/api';

  register(name: string, email: string, password: string) {
    return this.http.post(
      'http://127.0.0.1:8000/api/register-api',
      {
        name,
        email,
        password,
      },
    );
  }

  login(email: string, password: string): Observable<any> {
    return this.http
      .post(`http://127.0.0.1:8000/login-api`, {
        email,
        password,
      })
      .pipe(
        tap((response: any) => {
          localStorage.setItem('token', response.token);

          localStorage.setItem(
            'user',
            JSON.stringify(response.user),
          );
          //behaviour subject
          this.userState.setUser(response.user);
        }),
      );
  }

  logout() {
    return this.http.post(
      'http://127.0.0.1:8000/api/logout-api',
      {},
    );
  }
  clearAuth() {
    localStorage.removeItem('token');

    localStorage.removeItem('user');

    this.userState.clearUser();
  }

  getToken() {
    return localStorage.getItem('token');
  }

  getUser() {
    return JSON.parse(localStorage.getItem('user') || '{}');
  }

  isLoggedIn() {
    return !!localStorage.getItem('token');
  }
}
