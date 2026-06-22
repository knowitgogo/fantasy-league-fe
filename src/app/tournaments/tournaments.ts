import {
  Component,
  OnInit,
  ChangeDetectorRef,
} from '@angular/core';
import { Router } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { TournamentService } from '../services/tournament';
import { Tournament } from '../models/tournament';
import { TournamentCard } from '../tournament-card/tournament-card';

@Component({
  selector: 'app-tournaments',
  standalone: true,
  imports: [Navbar, TournamentCard],
  templateUrl: './tournaments.html',
  styleUrl: './tournaments.css',
})
export class Tournaments implements OnInit {
  tournaments: Tournament[] = [];

  constructor(
    private router: Router,
    private tournamentService: TournamentService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.tournamentService
      .getTournaments()
      .subscribe((data: any) => {
        this.tournaments = data;

        this.cdr.detectChanges();
      });
  }

  viewMatches(id: number) {
    this.router.navigate(['/matches', id]);
  }
}
