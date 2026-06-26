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

  constructor(
    private playerService: PlayerService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadPlayers();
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
  }

  closeCreateModal() {
    this.showCreateModal = false;

    this.isEditMode = false;

    this.editingPlayerId = 0;

    this.playerForm.reset();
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

          this.closeCreateModal();
        },

        error: (err) => {
          console.log(err);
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
          this.loadPlayers();

          this.closeCreateModal();

          this.isEditMode = false;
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
        console.log(error);
      },
    });
  }
}
