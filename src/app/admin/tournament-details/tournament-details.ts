import {
  ChangeDetectorRef,
  Component,
} from '@angular/core';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { TournamentService } from '../../services/tournament';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';
@Component({
  selector: 'app-tournament-details',
  imports: [ReactiveFormsModule],
  templateUrl: './tournament-details.html',
  styleUrl: './tournament-details.css',
})
export class AdminTournamentDetailsComponent {
  constructor(
    private tournamentService: TournamentService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}
  tournamentId = 0;
  tournament: any;
  validationMessage = '';
  successMessage = '';
  errorMessage = '';
  ngOnInit() {
    this.tournamentId = +this.route.snapshot.params['id'];

    this.loadTournament();
    this.matchForm.valueChanges.subscribe(() => {
      this.saveDraft();
    });
  }

  loadTournament() {
    this.tournamentService
      .getTournament(this.tournamentId)
      .subscribe((response: any) => {
        this.tournament = response;

        this.restoreDraft();

        this.cdr.detectChanges();
      });
  }

  matchForm = new FormGroup({
    team1_id: new FormControl(''),

    team2_id: new FormControl(''),

    match_date: new FormControl(''),

    // status: new FormControl('Upcoming'),
  });
  createMatch() {
    this.validationMessage = '';
    this.tournamentService
      .createMatch(this.tournamentId, this.matchForm.value)
      .subscribe({
        next: (response: any) => {
          this.successMessage = response.message;

          this.validationMessage = '';
          this.clearDraft();
          this.matchForm.reset({
            team1_id: '',

            team2_id: '',

            match_date: '',
          });
          this.loadTournament();

          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
        },

        error: (error) => {
          this.validationMessage = '';

          this.cdr.detectChanges();

          this.validationMessage =
            error.error?.errors?.team2_id?.[0] ??
            error.error?.message ??
            'Validation failed';

          this.cdr.detectChanges();
        },
      });
  }
  deleteMatch(id: number) {
    if (!confirm('Delete Match?')) return;

    this.tournamentService.deleteMatch(id).subscribe({
      next: (response: any) => {
        alert(response.message);
        this.cdr.detectChanges();
        this.loadTournament();
      },
    });
  }
  selectedMatchId = 0;

  isEditMode = false;
  editMatch(match: any) {
    this.isEditMode = true;

    this.selectedMatchId = match.id;

    this.matchForm.patchValue({
      team1_id: match.team1_id,

      team2_id: match.team2_id,

      match_date: match.match_date,

      // status: match.status,
    });
    this.saveDraft();
  }
  updateMatch() {
    this.tournamentService
      .updateMatch(
        this.selectedMatchId,
        this.matchForm.value,
      )
      .subscribe({
        next: (response: any) => {
          alert(response.message);
          this.clearDraft();
          this.matchForm.reset({
            team1_id: '',

            team2_id: '',

            match_date: '',
          });

          this.isEditMode = false;

          this.loadTournament();
        },
      });
  }
  managePlayers(id: number) {
    this.router.navigate(['/admin/matches', id, 'players']);
  }
  manageScores(matchId: number) {
    this.router.navigate([
      '/admin/matches',
      matchId,
      'scores',
    ]);
  }
  generateLeaderboard(matchId: number) {
    this.tournamentService
      .generateLeaderboard(matchId)
      .subscribe({
        next: (response: any) => {
          alert(response.message);
        },

        error: (error) => {
          alert(error.error.message);
        },
      });
  }
  viewLeaderboard(matchId: number) {
    this.router.navigate([
      '/admin/matches',

      matchId,

      'leaderboard',
    ]);
  }

  //rehydration
  saveDraft() {
    const draft = {
      form: this.matchForm.value,

      isEditMode: this.isEditMode,

      selectedMatchId: this.selectedMatchId,
    };

    localStorage.setItem(
      `matchDraft_${this.tournamentId}`,

      JSON.stringify(draft),
    );
  }
  loadDraft() {
    const draft = localStorage.getItem(
      `matchDraft_${this.tournamentId}`,
    );

    return draft ? JSON.parse(draft) : null;
  }
  restoreDraft() {
    const draft = this.loadDraft();

    if (!draft) {
      return;
    }

    this.matchForm.patchValue(draft.form);

    this.isEditMode = draft.isEditMode;

    this.selectedMatchId = draft.selectedMatchId;
  }
  clearDraft() {
    localStorage.removeItem(
      `matchDraft_${this.tournamentId}`,
    );
  }
}
