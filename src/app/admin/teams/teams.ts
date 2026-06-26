import {
  ChangeDetectorRef,
  Component,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TeamsService } from '../../services/teams';
import { PlayerService } from '../../services/player';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-teams',
  imports: [FormsModule, ReactiveFormsModule,RouterLink],
  templateUrl: './teams.html',
  styleUrl: './teams.css',
})
export class AdminTeamsComponent {
  constructor(
    private teamService: TeamsService,
    private playerService: PlayerService,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}
  teams: any[] = [];

  players: any[] = [];

  searchText = '';

  currentPage = 1;

  itemsPerPage = 10;

  showCreateModal = false;

  isEditMode = false;

  editingTeamId = 0;

  successMessage = '';

  teamForm = new FormGroup({
    name: new FormControl(''),

    players: new FormControl<number[] | null>([]),
  });
  ngOnInit() {
    this.loadTeams();

    this.loadPlayers();
  }
  loadTeams() {
    this.teamService.getAdminTeams().subscribe({
      next: (response: any) => {
        this.teams = response;
        this.cdr.detectChanges();
      },
    });
  }
  loadPlayers() {
    this.playerService.getPlayers().subscribe({
      next: (response: any) => {
        this.players = response;
        this.cdr.detectChanges();
      },
    });
  }
  get filteredTeams() {
    return this.teams.filter((team: any) =>
      team.team_name
        .toLowerCase()
        .includes(this.searchText.toLowerCase()),
    );
  }
  get paginatedTeams() {
    const start =
      (this.currentPage - 1) * this.itemsPerPage;

    return this.filteredTeams.slice(
      start,

      start + this.itemsPerPage,
    );
  }

  get totalPages() {
    return Math.ceil(
      this.filteredTeams.length / this.itemsPerPage,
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
  onPlayerChange(event: any) {
    const selectedPlayers: number[] =
      (this.teamForm.value.players as number[]) || [];

    if (event.target.checked) {
      selectedPlayers.push(+event.target.value);
    } else {
      const index = selectedPlayers.indexOf(
        +event.target.value,
      );

      if (index > -1) {
        selectedPlayers.splice(index, 1);
      }
    }

    this.teamForm.patchValue({
      players: selectedPlayers,
    });
  }
  addTeam() {
    this.teamService
      .addTeam(this.teamForm.value)
      .subscribe({
        next: (response: any) => {
          this.successMessage = response.message;

          this.closeCreateModal();

          this.loadTeams();
        },

        error: (error) => {
          console.log(error);
        },
      });
  }
  updateTeam() {
    this.teamService
      .updateTeam(this.editingTeamId, this.teamForm.value)
      .subscribe({
        next: (response: any) => {
          this.successMessage = response.message;

          this.closeCreateModal();

          this.loadTeams();
        },

        error: (error) => {
          console.log(error);
        },
      });
  }
  openCreateModal() {
    this.showCreateModal = true;
    this.isEditMode = false;
  }

  closeCreateModal() {
    this.showCreateModal = false;

    this.teamForm.reset({
      name: '',
      players: [],
    });

    this.editingTeamId = 0;
  }
  editTeam(team: any) {
    this.isEditMode = true;

    this.showCreateModal = true;

    this.editingTeamId = team.id;

    this.teamForm.patchValue({
      name: team.team_name,

      players: team.players.map((player: any) => player.id),
    });
  }
  deleteTeam(id: number) {
    if (!confirm('Delete this team?')) {
      return;
    }

    this.teamService.deleteTeam(id).subscribe({
      next: (response: any) => {
        this.successMessage = response.message;

        this.loadTeams();
      },

      error: (error) => {
        console.log(error);
      },
    });
  }
  viewTeam(id: number) {
    this.router.navigate(['/admin/teams', id]);
  }
}
