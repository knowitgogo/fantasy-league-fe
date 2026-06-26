import {
  ChangeDetectorRef,
  Component,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminDashboardService } from '../../services/admin-dashboard';

import { DashboardStats } from '../../models/dashboard-stats';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class AdminDashboardComponent implements OnInit {
  stats: any;

  constructor(
    private dashboardService: AdminDashboardService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.dashboardService.getDashboardStats().subscribe({
      next: (response: any) => {
        this.stats = response;

        this.cdr.detectChanges();
        console.log(response);
      },
    });
  }
}
