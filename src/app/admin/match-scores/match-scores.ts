import { ChangeDetectorRef, Component } from '@angular/core';
import { TournamentService } from '../../services/tournament';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-match-scores',
  imports: [FormsModule],
  templateUrl: './match-scores.html',
  styleUrl: './match-scores.css',
})
export class AdminMatchScoresComponent {
  constructor(
    private tournamentService: TournamentService,
    private route: ActivatedRoute,
    private cdr:ChangeDetectorRef
  ) {}
  matchId = 0;

  match: any;

  players: any[] = [];

  scores: any = {};
  ngOnInit() {
    this.matchId = +this.route.snapshot.params['id'];

    this.tournamentService
      .getMatchScores(this.matchId)
      .subscribe({
        next: (response: any) => {
          this.match = response.match;

          this.players = response.players;

          this.players.forEach((player: any) => {
            this.scores[player.player.id] =
              player.current_score;
          });

          this.cdr.detectChanges();
        },
      });
  }
  saveScores() {
    this.tournamentService
      .saveScores(this.matchId, this.scores)
      .subscribe({
        next: (response: any) => {
          alert(response.message);
        },

        error: (error) => {
          console.log(error);
        },
      });
  }
}
