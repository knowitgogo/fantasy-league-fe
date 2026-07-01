import {
  ChangeDetectorRef,
  Component,
} from '@angular/core';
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
  imports: [FormsModule, ReactiveFormsModule],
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

  errorMessage = '';

  teamForm = new FormGroup({
    name: new FormControl(''),

    players: new FormControl<number[] | null>([]),
  });
  ngOnInit() {
    this.loadTeams();

    this.loadPlayers();
    this.restoreDraft();

    this.teamForm.valueChanges.subscribe(() => {
      this.saveDraft();
    });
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
          this.clearDraft();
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
          this.clearDraft();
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
    this.saveDraft();
  }

  closeCreateModal() {
    this.showCreateModal = false;

    this.teamForm.reset({
      name: '',
      players: [],
    });

    this.editingTeamId = 0;
    this.clearDraft();
    this.isEditMode = false;
  }
  editTeam(team: any) {
    this.isEditMode = true;

    this.showCreateModal = true;

    this.editingTeamId = team.id;

    this.teamForm.patchValue({
      name: team.team_name,

      players: team.players.map((player: any) => player.id),
    });
    this.saveDraft();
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
        this.errorMessage =
          error.error?.message || 'Unable to delete team';

        setTimeout(() => {
          this.errorMessage = '';
        }, 3000);
      },
    });
  }
  viewTeam(id: number) {
    this.router.navigate(['/admin/teams', id]);
  }

  //rehydration
  loadDraft() {
    const draft = localStorage.getItem('teamFormDraft');

    return draft ? JSON.parse(draft) : null;
  }

  saveDraft() {
    const draft = {
      form: this.teamForm.value,

      showCreateModal: this.showCreateModal,

      isEditMode: this.isEditMode,

      editingTeamId: this.editingTeamId,
    };

    localStorage.setItem(
      'teamFormDraft',

      JSON.stringify(draft),
    );
  }

  restoreDraft() {
    const draft = this.loadDraft();

    if (!draft) {
      return;
    }

    this.teamForm.patchValue(draft.form);

    this.showCreateModal = draft.showCreateModal;

    this.isEditMode = draft.isEditMode;

    this.editingTeamId = draft.editingTeamId;
  }

  clearDraft() {
    localStorage.removeItem('teamFormDraft');
  }
}
