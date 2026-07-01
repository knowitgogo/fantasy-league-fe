import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Tournament } from '../models/tournament';

@Injectable({
  providedIn: 'root',
})
export class TournamentService {
  constructor(private http: HttpClient) {}
  //user
  getTournaments() {
    return this.http.get<Tournament>(
      'http://127.0.0.1:8000/api/tournaments-data',
    );
  }

  // Admin
  getAdminTournaments(page: number = 1) {
    return this.http.get(
      `http://127.0.0.1:8000/api/admin/tournaments-api?page=${page}`,
    );
  }
  getTeams() {
    return this.http.get(
      'http://127.0.0.1:8000/api/admin/teams-list-api',
    );
  }
  addTournament(data: any) {
    return this.http.post(
      'http://127.0.0.1:8000/api/add-tournament-api',
      data,
    );
  }
  updateTournament(id: number, data: any) {
    return this.http.put(
      `http://127.0.0.1:8000/api/update-tournament-api/${id}`,

      data,
    );
  }
  deleteTournament(id: number) {
    return this.http.delete(
      `http://127.0.0.1:8000/api/delete-tournament-api/${id}`,
    );
  }
  getTournament(id: number) {
    return this.http.get(
      `http://127.0.0.1:8000/api/admin/tournaments-api/${id}`,
    );
  }
  createMatch(tournamentId: number, data: any) {
    return this.http.post(
      `http://127.0.0.1:8000/api/tournaments/${tournamentId}/matches-api`,
      data,
    );
  }
  deleteMatch(id: number) {
    return this.http.delete(
      `http://127.0.0.1:8000/api/delete-match-api/${id}`,
    );
  }
  updateMatch(id: number, data: any) {
    return this.http.put(
      `http://127.0.0.1:8000/api/update-match-api/${id}`,

      data,
    );
  }
  getMatchPlayers(matchId: number) {
    return this.http.get(
      `http://127.0.0.1:8000/api/matches/${matchId}/players-api`,
    );
  }

  savePlayingXI(matchId: number, players: number[]) {
    return this.http.post(
      `http://127.0.0.1:8000/api/matches/${matchId}/save-players-api`,

      {
        players,
      },
    );
  }
  getMatchScores(matchId: number) {
    return this.http.get(
      `http://127.0.0.1:8000/api/matches/${matchId}/scores-api`,
    );
  }

  saveScores(matchId: number, scores: any) {
    return this.http.post(
      `http://127.0.0.1:8000/api/matches/${matchId}/scores-api`,
      {
        scores,
      },
    );
  }
  getLeaderboard(matchId: number) {
    return this.http.get(
      `http://127.0.0.1:8000/api/matches/${matchId}/leaderboard-api`,
    );
  }
  generateLeaderboard(matchId: number) {
    return this.http.post(
      `http://127.0.0.1:8000/api/matches/${matchId}/generate-leaderboard-api`,

      {},
    );
  }
  getGlobalLeaderboard() {
    return this.http.get(
      'http://127.0.0.1:8000/api/AdminGlobal-leaderboard-api',
    );
  }
}
