import {
  ChangeDetectorRef,
  Component,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { PlayerService } from '../services/player';
import { Player } from '../models/player';
import { FantasyTeamService } from '../services/fantasy-team';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-team',
  imports: [Navbar, FormsModule],
  templateUrl: './create-team.html',
  styleUrl: './create-team.css',
})
export class CreateTeam {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private playerService: PlayerService,
    private fantasyTeamService: FantasyTeamService,
    private cdr: ChangeDetectorRef,
  ) {}
  matchId = 0;
  successMessage = '';
  team1Players: any[] = [];

  team2Players: any[] = [];

  team1Name = '';

  team2Name = '';
  isEditMode = false;
  teamName = '';
  //to store the fantasy team players oif users
  selectedPlayers: Player[] = [];
  errorMessage = '';

  captain: Player | null = null;

  viceCaptain: Player | null = null;

  totalBudget = 100;

  remainingBudget = 100;

  usedBudget = 0;
  ngOnInit() {
    this.matchId = Number(
      this.route.snapshot.paramMap.get('id'),
    );

    this.playerService
      .getPlayingPlayers(this.matchId)
      .subscribe((data: any) => {
        this.team1Name = data.team1Name;

        this.team2Name = data.team2Name;

        this.team1Players = data.team1Players;

        this.team2Players = data.team2Players;
        this.restoreDraft();
        this.cdr.detectChanges();
      });

    this.matchId = Number(
      this.route.snapshot.paramMap.get('id'),
    );

    //if user click edit team then the data previosly entered by user should be
    // visible so we write this in ngonit

    // const editingTeam = this.fantasyTeamService.editingTeam;
    // if (editingTeam) {
    //   this.selectedPlayers = editingTeam.players;

    //   this.captain = editingTeam.captain;

    //   this.viceCaptain = editingTeam.viceCaptain;
    // }

    const editingTeam = this.fantasyTeamService.editingTeam;
    this.isEditMode = !!editingTeam;
    if (editingTeam) {
      this.teamName = editingTeam.team_name;

      this.selectedPlayers = editingTeam.players;

      this.captain =
        editingTeam.players.find(
          (player: any) => player.pivot.is_captain === 1,
        ) || null;

      this.viceCaptain =
        editingTeam.players.find(
          (player: any) =>
            player.pivot.is_vice_captain === 1,
        ) || null;

      this.usedBudget = editingTeam.players.reduce(
        (total: number, player: any) =>
          total + Number(player.player_price),

        0,
      );

      this.remainingBudget =
        this.totalBudget - this.usedBudget;
    }
  }

  togglePlayer(player: Player) {
    //check the player already exists in selected players
    const exists = this.selectedPlayers.find(
      (p) => p.id === player.id,
    );

    //checking player exists if exist remove him or else add him
    if (exists) {
      this.selectedPlayers = this.selectedPlayers.filter(
        (p) => p.id !== player.id,
      );
      const price = Number((player as any).player_price);

      this.usedBudget -= price;

      this.remainingBudget += price;

      //if player was captain or vice captain if he is not in team remove from captain and vice captain
      if (this.captain && this.captain.id === player.id) {
        this.captain = null;
      }
      if (
        this.viceCaptain &&
        this.viceCaptain.id === player.id
      ) {
        this.viceCaptain = null;
      }
    } else {
      if (this.selectedPlayers.length >= 11) {
        this.errorMessage = 'Maximum 11 players allowed';

        return;
      }

      const price = Number((player as any).player_price);

      if (this.remainingBudget < price) {
        this.errorMessage =
          'Not enough budget to select this player';

        return;
      }

      this.selectedPlayers.push(player);

      this.usedBudget += price;

      this.remainingBudget -= price;
    }
    this.saveDraft();
    this.clearMessages();
  }

  //these methods for disabling the checkboxes after team becomes full
  isSelected(player: Player): boolean {
    return this.selectedPlayers.some(
      (p) => p.id === player.id,
    );
  }
  isDisabled(player: Player): boolean {
    if (
      this.selectedPlayers.length >= 11 &&
      !this.isSelected(player)
    ) {
      return true;
    }

    return false;
  }

  //captain and vice captain
  setCaptain(player: Player) {
    if (
      this.viceCaptain &&
      this.viceCaptain.id === player.id
    ) {
      this.errorMessage =
        'Captain and Vice Captain cannot be same';

      return;
    }
    this.captain = player;
    this.saveDraft();
    this.clearMessages();
  }

  setViceCaptain(player: Player) {
    if (this.captain && this.captain.id === player.id) {
      this.errorMessage =
        'Captain and Vice Captain cannot be same';

      return;
    }
    this.viceCaptain = player;
    this.saveDraft();
    this.clearMessages();
  }

  //validating the fantasy team and sending to the fantasy team service
  saveTeam() {
    if (!this.teamName.trim()) {
      this.errorMessage = 'Please enter team name';

      return;
    }
    if (this.selectedPlayers.length !== 11) {
      this.errorMessage = 'Please select 11 players';

      return;
    }

    if (!this.captain) {
      this.errorMessage = 'Please select captain';

      return;
    }

    if (!this.viceCaptain) {
      this.errorMessage = 'Please select vice captain';

      return;
    }

    this.errorMessage = '';
    this.successMessage = 'Team Saved Successfully';

    // const team = {
    //   teamName: this.teamName,
    //   matchId: this.matchId,

    //   players: this.selectedPlayers,

    //   captain: this.captain,

    //   viceCaptain: this.viceCaptain,
    // };

    // //if we are editing then we are doing like savedteams[editing team index] = team
    // if (this.fantasyTeamService.editingTeamIndex !== -1) {
    //   this.fantasyTeamService.savedTeams[
    //     this.fantasyTeamService.editingTeamIndex
    //   ] = team;
    // } else {
    //   //if we are editing update existing or else create new
    //   this.fantasyTeamService.saveTeam(team);
    // }

    // localStorage.setItem(
    //   'teams',
    //   JSON.stringify(this.fantasyTeamService.savedTeams),
    // );

    // this.fantasyTeamService.editingTeam = null;

    // this.fantasyTeamService.editingTeamIndex = -1;

    const teamData = {
      team_name: this.teamName,

      players: this.selectedPlayers.map(
        (player) => player.id,
      ),

      captain: this.captain?.id,

      vice_captain: this.viceCaptain?.id,
    };

    const editingTeam = this.fantasyTeamService.editingTeam;

    if (editingTeam) {
      this.fantasyTeamService
        .updateTeamApi(editingTeam.id, teamData)
        .subscribe({
          next: (response) => {
            this.successMessage =
              'Team Updated Successfully';
            this.clearDraft();
            this.fantasyTeamService.editingTeam = null;
            console.log('Navigating...');
            setTimeout(() => {
              this.router.navigate(['/my-teams']);
            }, 1000);
          },

          error: (error) => {
            if (error.status === 403) {
              this.errorMessage = error.error.message;

              return;
            }

            this.errorMessage = 'Unable to save team';
          },
        });
    } else {
      this.fantasyTeamService
        .saveTeamApi(this.matchId, teamData)
        .subscribe({
          next: (response) => {
            this.successMessage = 'Team Saved Successfully';
             this.clearDraft();
            setTimeout(() => {
              this.router.navigate(['/my-teams']);
            }, 1000);
          },

          error: (error) => {
            if (
              error.status === 403 ||
              error.status === 409
            ) {
              this.errorMessage = error.error.message;

              return;
            }

            this.errorMessage = 'Unable to save team';
          },
        });
    }

    this.clearMessages();
  }
  clearMessages() {
    this.errorMessage = '';

    this.successMessage = '';
  }

  //Rehydration
  saveDraft() {
    const draft = {
      teamName: this.teamName,

      selectedPlayers: this.selectedPlayers,

      captain: this.captain,

      viceCaptain: this.viceCaptain,

      usedBudget: this.usedBudget,

      remainingBudget: this.remainingBudget,
    };

    localStorage.setItem(
      'fantasyTeamDraft',
      JSON.stringify(draft),
    );
  }
  loadDraft() {
    const draft = localStorage.getItem('fantasyTeamDraft');

    if (!draft) {
      return null;
    }

    return JSON.parse(draft);
  }
  restoreDraft() {
    const draft = this.loadDraft();

    if (!draft) {
      return;
    }

    this.teamName = draft.teamName;

    this.selectedPlayers = draft.selectedPlayers;

    this.captain = draft.captain;

    this.viceCaptain = draft.viceCaptain;

    this.usedBudget = draft.usedBudget;

    this.remainingBudget = draft.remainingBudget;
  }
  clearDraft() {
    localStorage.removeItem('fantasyTeamDraft');
  }
}
