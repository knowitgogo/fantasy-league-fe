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
  ngOnInit() {
    this.tournamentId = +this.route.snapshot.params['id'];

    this.tournamentService
      .getTournament(this.tournamentId)
      .subscribe((response: any) => {
        this.tournament = response;
        this.cdr.detectChanges();
      });
  }
  matchForm = new FormGroup({
    team1_id: new FormControl(''),

    team2_id: new FormControl(''),

    match_date: new FormControl(''),

    status: new FormControl('Upcoming'),
  });
  createMatch() {
    this.tournamentService
      .createMatch(this.tournamentId, this.matchForm.value)
      .subscribe({
        next: (response: any) => {
          alert(response.message);

          this.matchForm.reset({
            status: 'Upcoming',
          });

          this.ngOnInit();
        },

        error: (error) => {
          console.log(error);
        },
      });
  }
  deleteMatch(id: number) {
    if (!confirm('Delete Match?')) return;

    this.tournamentService.deleteMatch(id).subscribe({
      next: (response: any) => {
        alert(response.message);
        this.cdr.detectChanges();
        this.ngOnInit();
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

      status: match.status,
    });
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

          this.matchForm.reset({
            status: 'Upcoming',
          });

          this.isEditMode = false;

          this.ngOnInit();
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
}
