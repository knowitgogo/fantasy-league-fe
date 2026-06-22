import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Tournament } from '../models/tournament';

@Injectable({
  providedIn: 'root',
})
export class TournamentService {
  constructor(private http: HttpClient) {}

  getTournaments() {
    return this.http.get<Tournament>(
      'http://127.0.0.1:8000/tournaments-data',
    );
  }
}
