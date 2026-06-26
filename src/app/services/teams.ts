import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TeamsService {
  constructor(private http: HttpClient) {}

  getAdminTeams() {
    return this.http.get(
      'http://127.0.0.1:8000/api/admin/teams-api',
    );
  }

  addTeam(data: any) {
    return this.http.post(
      'http://127.0.0.1:8000/api/add-team-api',
      data,
    );
  }

  updateTeam(id: number, data: any) {
    return this.http.put(
      `http://127.0.0.1:8000/api/update-team-api/${id}`,
      data,
    );
  }

  deleteTeam(id: number) {
    return this.http.delete(
      `http://127.0.0.1:8000/api/delete-team-api/${id}`,
    );
  }

  //get a particularteam
  getTeam(id: number) {
    return this.http.get(
      `http://127.0.0.1:8000/api/admin/teams-api/${id}`,
    );
  }
}
