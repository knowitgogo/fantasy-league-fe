import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PlayerService {
  constructor(private http: HttpClient) {}

  getPlayers(matchId: number) {
    return this.http.get(
      `http://127.0.0.1:8000/players-data/${matchId}`,
    );
  }
}
