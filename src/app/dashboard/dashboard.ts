import { Component, signal, computed } from '@angular/core';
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

  myTeams = signal(0);

  matchesJoined = signal(0);

  rank = signal(0);

  upcomingMatch: any = null;

  upcomingMatches: any[] = [];

  liveMatches: any[] = [];
  loading = signal(true);
  errorMessage = '';

  ngOnInit() {
    this.dashboardService.getDashboardData().subscribe({
      next: (data: any) => {
        this.myTeams.set(data.myTeams);

        this.matchesJoined.set(data.matchesJoined);

        this.rank.set(data.rank);

        this.upcomingMatch = data.upcomingMatch;

        this.upcomingMatches = data.upcomingMatches;

        this.liveMatches = data.liveMatches;

        this.loading.set(false);

        this.cdr.detectChanges();
      },

      error: () => {
        this.errorMessage = 'Unable to load dashboard';

        this.loading.set(false);

        this.cdr.detectChanges();
      },
    });
  }
}
