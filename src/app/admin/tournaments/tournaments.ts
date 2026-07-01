import {
  ChangeDetectorRef,
  Component,
} from '@angular/core';
import { TournamentService } from '../../services/tournament';
import { Router } from '@angular/router';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tournaments',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './tournaments.html',
  styleUrl: './tournaments.css',
})
export class AdminTournamentsComponent {
  constructor(
    private tournamentService: TournamentService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}
  tournaments: any[] = [];
  teams: any[] = [];
  searchText = '';
  lastPage = 1;
  currentPage = 1;
  itemsPerPage = 10;
  successMessage = '';
  errorMessage = '';
  showCreateModal = false;
  isEditMode = false;
  selectedTournamentId = 0;
  ngOnInit(): void {
    this.loadTournaments();
    this.loadTeams();
    this.restoreDraft();

    this.tournamentForm.valueChanges.subscribe(() => {
      this.saveDraft();
    });
  }
  loadTournaments(page: number = 1) {
    this.tournamentService
      .getAdminTournaments(page)
      .subscribe({
        next: (response: any) => {
          this.tournaments = response.data;

          this.cdr.detectChanges();

          this.currentPage = response.current_page;

          this.lastPage = response.last_page;

          console.log(response);
        },
      });
  }
  //to load teams in tournament
  loadTeams() {
    this.tournamentService.getTeams().subscribe({
      next: (response: any) => {
        this.teams = response;
        this.restoreDraft();

        this.cdr.detectChanges();
      },
    });
  }

  tournamentForm = new FormGroup({
    name: new FormControl(''),

    start_date: new FormControl(''),

    end_date: new FormControl(''),

    // status: new FormControl('Upcoming'),

    teams: new FormControl<number[] | null>([]),
  });
  onTeamChange(event: any) {
    const selectedTeams: number[] =
      (this.tournamentForm.value.teams as number[]) || [];
    if (event.target.checked) {
      selectedTeams.push(+event.target.value);
    } else {
      const index = selectedTeams.indexOf(
        +event.target.value,
      );

      if (index > -1) {
        selectedTeams.splice(index, 1);
      }
    }

    this.tournamentForm.patchValue({
      teams: selectedTeams,
    });
    console.log(this.tournamentForm.value);
  }

  addTournament() {
    this.tournamentService
      .addTournament(this.tournamentForm.value)
      .subscribe({
        next: (response: any) => {
          this.successMessage = response.message;
          this.clearDraft();
          this.closeCreateModal();

          this.loadTournaments();
          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
        },

        error: (error) => {
          this.errorMessage =
            error.error?.message ||
            'Unable to add tournament';

          setTimeout(() => {
            this.errorMessage = '';
          }, 3000);
        },
      });
  }
  openCreateModal() {
    this.isEditMode = false;

    this.showCreateModal = true;

    this.tournamentForm.reset({
      name: '',

      start_date: '',

      end_date: '',

      teams: [],
    });

    this.saveDraft();
  }

  closeCreateModal() {
    this.showCreateModal = false;

    this.isEditMode = false;

    this.selectedTournamentId = 0;

    this.tournamentForm.reset({
      name: '',

      start_date: '',

      end_date: '',

      teams: [],
    });

    this.clearDraft();
  }
  editTournament(tournament: any) {
    this.isEditMode = true;

    this.showCreateModal = true;

    this.selectedTournamentId = tournament.id;

    this.tournamentForm.patchValue({
      name: tournament.name,

      start_date: tournament.start_date,

      end_date: tournament.end_date,

      // status: tournament.status,

      teams: tournament.teams.map((team: any) => team.id),
    });
    this.saveDraft();
  }
  updateTournament() {
    this.tournamentService

      .updateTournament(
        this.selectedTournamentId,

        this.tournamentForm.value,
      )

      .subscribe({
        next: (response: any) => {
          this.successMessage = response.message;

          this.clearDraft();

          this.loadTournaments();

          this.closeCreateModal();

          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
        },

        error: (error) => {
          this.errorMessage =
            error.error?.message ||
            'Unable to update tournament';

          setTimeout(() => {
            this.errorMessage = '';
          }, 3000);
        },
      });
  }
  deleteTournament(id: number) {
    if (!confirm('Delete Tournament?')) return;

    this.tournamentService

      .deleteTournament(id)

      .subscribe({
        next: (response: any) => {
          this.successMessage = response.message;

          this.loadTournaments();
        },
        error: (error) => {
          this.errorMessage =
            error.error?.message ||
            'Unable to delete tournament';

          setTimeout(() => {
            this.errorMessage = '';
          }, 3000);
        },
      });
  }

  viewTournament(id: number) {
    this.router.navigate(['/admin/tournaments', id]);
  }

  //search tournaments
  get filteredTournaments() {
    return this.tournaments.filter((tournament: any) =>
      tournament.name
        .toLowerCase()
        .includes(this.searchText.toLowerCase()),
    );
  }

  //pagination
  get paginatedTournaments() {
    const start =
      (this.currentPage - 1) * this.itemsPerPage;

    return this.filteredTournaments.slice(
      start,
      start + this.itemsPerPage,
    );
  }

  get totalPages() {
    return Math.ceil(
      this.filteredTournaments.length / this.itemsPerPage,
    );
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  //rehydration
  saveDraft() {
    const draft = {
      form: this.tournamentForm.value,

      showCreateModal: this.showCreateModal,

      isEditMode: this.isEditMode,

      selectedTournamentId: this.selectedTournamentId,
    };

    localStorage.setItem(
      'tournamentFormDraft',

      JSON.stringify(draft),
    );
  }
  loadDraft() {
    const draft = localStorage.getItem(
      'tournamentFormDraft',
    );

    return draft ? JSON.parse(draft) : null;
  }
  restoreDraft() {
    const draft = this.loadDraft();

    if (!draft) {
      return;
    }

    this.tournamentForm.patchValue(draft.form);

    this.showCreateModal = draft.showCreateModal;

    this.isEditMode = draft.isEditMode;

    this.selectedTournamentId = draft.selectedTournamentId;
  }
  clearDraft() {
    localStorage.removeItem('tournamentFormDraft');
  }
}
