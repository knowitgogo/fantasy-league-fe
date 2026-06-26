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
  ngOnInit(): void {
    this.loadTournaments();
    this.loadTeams();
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

  //to load teams in tournament
  loadTeams() {
    this.tournamentService.getTeams().subscribe({
      next: (response: any) => {
        this.teams = response;
      },
    });
  }
  tournamentForm = new FormGroup({
    name: new FormControl(''),

    start_date: new FormControl(''),

    end_date: new FormControl(''),

    status: new FormControl('Upcoming'),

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

  showCreateModal = false;

  isEditMode = false;

  selectedTournamentId = 0;

  successMessage = '';
  addTournament() {
    this.tournamentService
      .addTournament(this.tournamentForm.value)
      .subscribe({
        next: (response: any) => {
          this.successMessage = response.message;

          this.closeCreateModal();

          this.loadTournaments();
        },

        error: (error) => {
          console.log(error);
        },
      });
  }
  openCreateModal() {
    this.isEditMode = false;

    this.showCreateModal = true;

    this.tournamentForm.reset({
      status: 'Upcoming',

      teams: [],
    });
  }

  closeCreateModal() {
    this.showCreateModal = false;
  }
  editTournament(tournament: any) {
    this.isEditMode = true;

    this.showCreateModal = true;

    this.selectedTournamentId = tournament.id;

    this.tournamentForm.patchValue({
      name: tournament.name,

      start_date: tournament.start_date,

      end_date: tournament.end_date,

      status: tournament.status,

      teams: tournament.teams.map((team: any) => team.id),
    });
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

          this.loadTournaments();

          this.closeCreateModal();

          this.isEditMode = false;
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
      });
  }

  
  viewTournament(id: number) {
    this.router.navigate(['/admin/tournaments', id]);
  }
}
