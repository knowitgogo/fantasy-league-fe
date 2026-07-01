import {
  ChangeDetectorRef,
  Component,
  OnInit,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { PlayerService } from '../../services/player';

@Component({
  selector: 'app-admin-players',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './players.html',
  styleUrl: './players.css',
})
export class AdminPlayersComponent implements OnInit {
  players: any[] = [];

  searchText = '';

  currentPage = 1;

  itemsPerPage = 10;
  successMessage = '';

  errorMessage = '';

  constructor(
    private playerService: PlayerService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadPlayers();
    this.restoreDraft();

    this.playerForm.valueChanges.subscribe(() => {
      this.saveDraft();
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

  showCreateModal = false;

  playerForm = new FormGroup({
    player_name: new FormControl('', [Validators.required]),

    player_price: new FormControl('', [
      Validators.required,
    ]),

    age: new FormControl(''),

    country: new FormControl(''),
  });
  openCreateModal() {
    this.showCreateModal = true;
    this.saveDraft();
  }

  closeCreateModal() {
    this.showCreateModal = false;

    this.isEditMode = false;

    this.editingPlayerId = 0;

    this.playerForm.reset();
    this.clearDraft();
  }
  addPlayer() {
    if (this.playerForm.invalid) {
      return;
    }

    this.playerService
      .addPlayer(this.playerForm.value)
      .subscribe({
        next: (response: any) => {
          this.successMessage = response.message;
          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
          this.loadPlayers();
          this.clearDraft();
          this.closeCreateModal();
        },

        error: (err) => {
          this.errorMessage =
            err.error?.message || 'Unable to add player';

          setTimeout(() => {
            this.errorMessage = '';
          }, 3000);
        },
      });
  }

  get filteredPlayers() {
    return this.players.filter((player) =>
      player.player_name
        .toLowerCase()
        .includes(this.searchText.toLowerCase()),
    );
  }

  get paginatedPlayers() {
    const start =
      (this.currentPage - 1) * this.itemsPerPage;

    const end = start + this.itemsPerPage;

    return this.filteredPlayers.slice(start, end);
  }

  get totalPages() {
    return Math.ceil(
      this.filteredPlayers.length / this.itemsPerPage,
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

  onSearchChange() {
    this.currentPage = 1;
  }

  //edit player
  isEditMode = false;

  editingPlayerId = 0;
  editPlayer(player: any) {
    this.isEditMode = true;

    this.editingPlayerId = player.id;

    this.playerForm.patchValue({
      player_name: player.player_name,

      player_price: player.player_price,

      age: player.age,

      country: player.country,
    });

    this.showCreateModal = true;
    this.saveDraft();
  }
  updatePlayer() {
    if (this.playerForm.invalid) {
      return;
    }

    this.playerService
      .updatePlayer(
        this.editingPlayerId,
        this.playerForm.value,
      )
      .subscribe({
        next: () => {
          this.successMessage =
            'Player Updated Successfully';

          this.clearDraft();

          this.loadPlayers();

          this.closeCreateModal();

          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
        },

        error: (err) => {
          this.errorMessage =
            err.error?.message || 'Unable to update player';

          setTimeout(() => {
            this.errorMessage = '';
          }, 3000);
        },
      });
  }

  //delete
  deletePlayer(id: number) {
    if (
      !confirm(
        'Are you sure you want to delete this player?',
      )
    ) {
      return;
    }

    this.playerService.deletePlayer(id).subscribe({
      next: (response: any) => {
        this.successMessage = response.message;

        this.loadPlayers();
      },

      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Unable to delete player';

        setTimeout(() => {
          this.errorMessage = '';
        }, 3000);
      },
    });
  }

  //rehydration
  loadDraft() {
    const draft = localStorage.getItem('playerFormDraft');

    return draft ? JSON.parse(draft) : null;
  }
  restoreDraft() {
    const draft = this.loadDraft();

    if (!draft) {
      return;
    }

    this.playerForm.patchValue(draft.form);

    this.showCreateModal = draft.showCreateModal;

    this.isEditMode = draft.isEditMode;

    this.editingPlayerId = draft.editingPlayerId;
  }
  saveDraft() {
    const draft = {
      form: this.playerForm.value,

      showCreateModal: this.showCreateModal,

      isEditMode: this.isEditMode,

      editingPlayerId: this.editingPlayerId,
    };

    localStorage.setItem(
      'playerFormDraft',

      JSON.stringify(draft),
    );
  }
  clearDraft() {
    localStorage.removeItem('playerFormDraft');
  }
}
