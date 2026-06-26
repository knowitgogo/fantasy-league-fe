import { ChangeDetectorRef, Component } from '@angular/core';
import { TournamentService } from '../../services/tournament';

@Component({
  selector: 'app-global-leaderboard',
  imports: [],
  templateUrl: './global-leaderboard.html',
  styleUrl: './global-leaderboard.css',
})
export class GlobalLeaderboard {
  users: any[] = [];

  constructor(
    private tournamentService: TournamentService,
    private cdr:ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.tournamentService
      .getGlobalLeaderboard()
      .subscribe({
        next: (response: any) => {
          this.users = response;
          console.log(response);
          this.cdr.detectChanges();
        },
      });
  }
}
