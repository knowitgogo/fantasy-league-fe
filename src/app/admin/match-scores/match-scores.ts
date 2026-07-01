import {
  ChangeDetectorRef,
  Component,
} from '@angular/core';
import { TournamentService } from '../../services/tournament';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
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
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}
  matchId = 0;

  match: any;

  players: any[] = [];

  scores: any = {};
  successMessage = '';

  errorMessage = '';
  ngOnInit() {
    this.matchId = +this.route.snapshot.params['id'];

    this.loadScores();
  }

  loadScores() {
    this.tournamentService
      .getMatchScores(this.matchId)
      .subscribe({
        next: (response: any) => {
          this.match = response.match;

          this.players = response.players;

          this.scores = {};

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
          this.successMessage = response.message;

          this.errorMessage = '';

          this.clearDraft();
          this.router.navigate([
            '/admin/tournaments',
            this.match.tournament_id,
          ]);
        },

        error: (error) => {
          this.successMessage = '';

          this.errorMessage =
            error.error?.message || 'Unable to save scores';

          setTimeout(() => {
            this.errorMessage = '';
          }, 3000);
        },
      });
  }

  //rehydration
  saveDraft() {
    localStorage.setItem(
      `matchScores_${this.matchId}`,

      JSON.stringify(this.scores),
    );
  }
  loadDraft() {
    const draft = localStorage.getItem(
      `matchScores_${this.matchId}`,
    );

    return draft ? JSON.parse(draft) : null;
  }
  restoreDraft() {
    const draft = this.loadDraft();

    if (!draft) {
      return;
    }

    this.scores = {
      ...this.scores,

      ...draft,
    };
  }
  clearDraft() {
    localStorage.removeItem(`matchScores_${this.matchId}`);
  }
}
