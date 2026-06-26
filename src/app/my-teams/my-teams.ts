import {
  ChangeDetectorRef,
  Component,
} from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { FantasyTeamService } from '../services/fantasy-team';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-teams',
  imports: [Navbar],
  templateUrl: './my-teams.html',
  styleUrl: './my-teams.css',
})
export class MyTeams {
  constructor(
    private fantasyTeamService: FantasyTeamService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}
  // ngOnInit() {
  //   this.savedTeams = this.fantasyTeamService.getMyTeams();
  // }
  ngOnInit() {
    this.fantasyTeamService
      .getMyTeamsApi()
      .subscribe((data: any) => {
        this.savedTeams = data;
        this.cdr.detectChanges();
        //console.log(data);
      });
  }
  savedTeams: any[] = [];

  selectedTeam = '';
  viewTeam(team: any) {
    this.selectedTeam = team;
  }

  //for editing

  // editTeam(team: any, index: number) {
  //   this.fantasyTeamService.editingTeamIndex = index;
  //   this.fantasyTeamService.editingTeam = team;
  //   this.router.navigate(['/create-team', team.matchId]);
  // }

  // deleteTeam(index: number) {
  //   console.log(index);
  //   const confirmed = confirm(
  //     'Are you sure you want to delete this team?',
  //   );
  //   if (!confirmed) {
  //     return;
  //   }
  //   this.fantasyTeamService.deleteTeam(index);
  // }

  deleteTeam(teamId: number) {
    const confirmed = confirm(
      'Are you sure you want to delete this team?',
    );

    if (!confirmed) {
      return;
    }

    this.fantasyTeamService
      .deleteTeamApi(teamId)
      .subscribe({
        next: () => {
          this.savedTeams = this.savedTeams.filter(
            (team) => team.id !== teamId,
          );

          this.cdr.detectChanges();
        },

        error: (err) => {
          console.log(err);
        },
      });
  }

  //expanded team index is used to show the players of selected match card
  expandedTeamId = -1;

  //click the viewteam button in a particular team card toggles this method
  toggleTeam(teamId: number) {
    if (this.expandedTeamId === teamId) {
      this.expandedTeamId = -1;
    } else {
      this.expandedTeamId = teamId;
    }
  }

  editTeam(teamId: number) {
    this.fantasyTeamService
      .getTeamForEdit(teamId)
      .subscribe((data: any) => {
        this.fantasyTeamService.editingTeam = data;

        this.router.navigate([
          '/create-team',
          data.match_id,
        ]);
      });
  }
}
