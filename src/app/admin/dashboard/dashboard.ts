import {
  ChangeDetectorRef,
  Component,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminDashboardService } from '../../services/admin-dashboard';
import { Router } from '@angular/router';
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
  upcomingMatches: any[] = [];

  liveMatches: any[] = [];
  constructor(
    private dashboardService: AdminDashboardService,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}

  ngOnInit() {
    this.dashboardService.getDashboardStats().subscribe({
      next: (response: any) => {
        this.stats = response;

        this.upcomingMatches = response.upcomingMatchesList;

        this.liveMatches = response.liveMatchesList;

        this.cdr.detectChanges();
        console.log(response);
      },
    });
  }
  goToPage(page: string) {
    switch (page) {
      case 'users':
        this.router.navigate(['/admin/users']);

        break;

      case 'players':
        this.router.navigate(['/admin/players']);

        break;

      case 'teams':
        this.router.navigate(['/admin/teams']);

        break;

      case 'tournaments':
        this.router.navigate(['/admin/tournaments']);

        break;

      case 'matches':
        this.router.navigate(['/admin/tournaments']);

        break;

      case 'live':
        this.router.navigate(['/admin/tournaments']);

        break;

      case 'upcoming':
        this.router.navigate(['/admin/tournaments']);

        break;

      case 'completed':
        this.router.navigate(['/admin/tournaments']);

        break;
    }
  }
}
