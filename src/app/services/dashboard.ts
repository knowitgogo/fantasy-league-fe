import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DashboardData } from '../models/dashboard';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  constructor(private http: HttpClient) {}

  getDashboardData() {
    return this.http.get<DashboardData>(
      'http://127.0.0.1:8000/api/dashboard-data',
    );
  }
}
