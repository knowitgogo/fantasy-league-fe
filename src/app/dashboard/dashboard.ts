import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { DashboardService } from '../services/dashboard';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [Navbar],
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef,
  ) {}

  myTeams = 0;

  matchesJoined = 0;

  rank = 0;

  upcomingMatch: any = null;

  upcomingMatches: any[] = [];

  liveMatches: any[] = [];
  loading = true;
  errorMessage = '';

  ngOnInit() {
    this.dashboardService.getDashboardData().subscribe({
      next: (data: any) => {
        this.myTeams = data.myTeams;

        this.matchesJoined = data.matchesJoined;

        this.rank = data.rank;

        this.upcomingMatch = data.upcomingMatch;

        this.upcomingMatches = data.upcomingMatches;

        this.liveMatches = data.liveMatches;

        this.loading = false;

        this.cdr.detectChanges();
      },

      error: () => {
        this.errorMessage = 'Unable to load dashboard';

        this.loading = false;

        this.cdr.detectChanges();
      },
    });
  }
}
