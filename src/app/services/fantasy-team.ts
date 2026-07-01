import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class FantasyTeamService {
  errorMessage = '';
  savedTeams: any[] = [];
  editingTeam: any = null;
  editingTeamIndex = -1;

  constructor(
    private router: Router,
    private http: HttpClient,
  ) {
    const teams = localStorage.getItem('teams');
    if (teams) {
      this.savedTeams = JSON.parse(teams);
    }
  }

  //saving teams in service as well as local storage to implement rehydration
  // saveTeam(Team: any) {
  //   this.savedTeams.push(Team);
  //   localStorage.setItem(
  //     'teams',
  //     JSON.stringify(this.savedTeams),
  //   );
  // }
  saveTeamApi(matchId: number, teamData: any) {
    return this.http.post(
      `http://127.0.0.1:8000/api/store-team-api/${matchId}`,

      teamData,
    );
  }

  // geMyTeams() {
  //   return this.savedTeams;
  // }
  // //when user click delete team in my teams, the my-teams component calls this
  // deleteTeam(index: number) {
  //   //splice method start at index and remove 1 item
  //   this.savedTeams.splice(index, 1);
  //   //splice only removes from array or the object but not from local storage so we are using the below method
  //   localStorage.setItem(
  //     'teams',
  //     JSON.stringify(this.savedTeams),
  //   );
  // }
  getMyTeamsApi() {
    return this.http.get(
      'http://127.0.0.1:8000/api/my-teams-api',
    );
  }

  deleteTeamApi(id: number) {
    return this.http.delete(
      `http://127.0.0.1:8000/api/delete-fantasy-team-api/${id}`,
    );
  }

  getTeamForEdit(id: number) {
    return this.http.get(
      `http://127.0.0.1:8000/api/edit-team-api/${id}`,
    );
  }
  updateTeamApi(teamId: number, teamData: any) {
    return this.http.put(
      `http://127.0.0.1:8000/api/update-fantasy-team-api/${teamId}`,
      teamData,
    );
  }

  getGlobalLeaderboard() {
    return this.http.get(
      'http://127.0.0.1:8000/api/global-leaderboard-api',
    );
  }
}
