import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TournamentService } from '../../services/tournament';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-match-players',
  imports: [],
  templateUrl: './match-players.html',
  styleUrl: './match-players.css',
})
export class AdminMatchPlayersComponent {
  constructor(
    private route: ActivatedRoute,
    private cdr : ChangeDetectorRef,
    private tournamentService: TournamentService,
  ) {}
  matchId = 0;

  match: any;

  team1Players: any[] = [];

  team2Players: any[] = [];

  selectedPlayers: number[] = [];
  ngOnInit() {
    this.matchId = +this.route.snapshot.params['id'];

    this.tournamentService
      .getMatchPlayers(this.matchId)
      .subscribe((response: any) => {
        this.match = response.match;
        console.log(response);
        this.team1Players = response.team1Players;

        this.team2Players = response.team2Players;

        this.selectedPlayers = response.selectedPlayers;
        this.cdr.detectChanges();
      });
  }
  togglePlayer(playerId: number, event: any) {
    if (event.target.checked) {
      this.selectedPlayers.push(playerId);
    } else {
      this.selectedPlayers = this.selectedPlayers.filter(
        (id) => id !== playerId,
      );
    }
  }
  savePlayers() {
    if (this.selectedPlayers.length != 22) {
      alert('Select exactly 22 players');

      return;
    }

    this.tournamentService
      .savePlayingXI(this.matchId, this.selectedPlayers)
      .subscribe({
        next: (response: any) => {
          alert(response.message);
          this.cdr.detectChanges();
        },
      });
  }
}
