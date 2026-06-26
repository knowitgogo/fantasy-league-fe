import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TournamentService } from '../../services/tournament';

@Component({
  selector: 'app-match-leaderboard',
  imports: [],
  templateUrl: './match-leaderboard.html',
  styleUrl: './match-leaderboard.css',
})
export class AdminMatchLeaderboardComponent {
  constructor(
    private route: ActivatedRoute,
    private tournamentService: TournamentService,
    private cdr:ChangeDetectorRef,
  ) {}
  matchId = 0;

  match: any;

  leaderboards: any[] = [];
  ngOnInit() {
    this.matchId = +this.route.snapshot.params['id'];

    this.tournamentService
      .getLeaderboard(this.matchId)
      .subscribe({
        next: (response: any) => {
          this.match = response.match;

          this.leaderboards = response.leaderboards;
          this.cdr.detectChanges();
        },
      });
  }
}
