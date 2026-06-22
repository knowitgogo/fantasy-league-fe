import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatchService } from '../services/match';
import { Match } from '../models/match';
import { Navbar } from '../navbar/navbar';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-matches',
  imports: [Navbar],
  standalone: true,
  templateUrl: './matches.html',
  styleUrl: './matches.css',
})
export class Matches {
  tournamentId = 0;
  matches: Match[] = [];
  constructor(
    private route: ActivatedRoute,
    private matchService: MatchService,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}

  ngOnInit() {
    //to get tournament id from tournament page
    this.tournamentId = Number(
      this.route.snapshot.paramMap.get('id'),
    );

    //to get tournament matches from service
    this.matchService
      .getMatches(this.tournamentId)
      .subscribe((data) => {
        this.matches = data;

        this.cdr.detectChanges();
      });
  }
  createTeam(matchId: number) {
    this.router.navigate(['/create-team', matchId]);
  }
}
