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
  matchId = 0;
  successMessage = '';
  team1Players: any[] = [];

  team2Players: any[] = [];

  team1Name = '';

  team2Name = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private playerService: PlayerService,
    private fantasyTeamService: FantasyTeamService,
    private cdr: ChangeDetectorRef,
  ) {}

  teamName = '';

  //to store the fantasy team players oif users
  selectedPlayers: Player[] = [];
  //error message t show when selectedplayers limit reached
  errorMessage = '';

  captain: Player | null = null;

  viceCaptain: Player | null = null;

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
        this.cdr.detectChanges();
        // console.log(data);
        // console.log('Team1', this.team1Players.length);
        // console.log('Team2', this.team2Players.length);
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
    }
  }

  togglePlayer(player: Player) {
    console.log(player);
    //check the player already exists in selected players
    const exists = this.selectedPlayers.find(
      (p) => p.id === player.id,
    );

    //checking player exists if exist remove him or else add him
    if (exists) {
      this.selectedPlayers = this.selectedPlayers.filter(
        (p) => p.id !== player.id,
      );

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
      this.selectedPlayers.push(player);
    }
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

    this.errorMessage = '';

    this.captain = player;
  }

  setViceCaptain(player: Player) {
    if (this.captain && this.captain.id === player.id) {
      this.errorMessage =
        'Captain and Vice Captain cannot be same';

      return;
    }

    this.errorMessage = '';

    this.viceCaptain = player;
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

            console.log(response);
            this.fantasyTeamService.editingTeam = null;

            this.router.navigate(['/my-teams']);
          },

          error: (error) => {
            console.log(error);

            this.errorMessage = 'Unable to update team';
          },
        });
    } else {
      this.fantasyTeamService
        .saveTeamApi(this.matchId, teamData)
        .subscribe({
          next: (response) => {
            this.successMessage = 'Team Saved Successfully';

            console.log(response);
          },

          error: (error) => {
            console.log(error);

            this.errorMessage = 'Unable to save team';
          },
        });
    }
  }
}
