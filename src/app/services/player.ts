import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PlayerService {
  constructor(private http: HttpClient) {}

  getPlayingPlayers(matchId: number) {
    return this.http.get(
      `http://127.0.0.1:8000/api/players-data/${matchId}`,
    );
  }

  getPlayers(page: number = 1) {
    return this.http.get(
      `http://127.0.0.1:8000/api/admin/players-api?page=${page}`,
    );
  }

  addPlayer(player: any) {
    return this.http.post(
      'http://127.0.0.1:8000/api/add-player-api',
      player,
    );
  }
  updatePlayer(id: number, player: any) {
    return this.http.post(
      `http://127.0.0.1:8000/api/update-player-api/${id}`,
      player,
    );
  }
  deletePlayer(id: number) {
    return this.http.delete(
      `http://127.0.0.1:8000/api/delete-player-api/${id}`,
    );
  }
}
