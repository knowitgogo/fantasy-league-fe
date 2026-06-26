import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Match } from '../models/match';

@Injectable({
  providedIn: 'root',
})
export class MatchService {

  constructor(
    private http: HttpClient
  ) {}

  getMatches(
    tournamentId: number
  ) {

    return this.http.get<Match[]>(

      `http://127.0.0.1:8000/api/matches-data/${tournamentId}`

    );

  }

}