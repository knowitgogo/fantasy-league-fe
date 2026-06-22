import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}

  // isLoggedIn = false;
  // login(
  //   email: string,
  //   password: string,
  // ): Observable<boolean> {
  //   this.isLoggedIn = true;
  //   console.log(this.isLoggedIn);

  //   return of(true);
  // }
  // logout() {
  //   this.isLoggedIn = false;

  // }

  private apiUrl = 'http://127.0.0.1:8000';
  login(email: string, password: string): Observable<any> {
    return this.http
      .post(`${this.apiUrl}/login-api`, {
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
        }),
      );
  }

  logout() {
    localStorage.removeItem('token');

    localStorage.removeItem('user');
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
