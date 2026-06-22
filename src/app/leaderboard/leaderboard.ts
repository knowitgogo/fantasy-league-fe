import { ChangeDetectorRef, Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { FantasyTeamService } from '../services/fantasy-team';

@Component({
  selector: 'app-leaderboard',
  imports: [Navbar],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.css',
})
export class Leaderboard {
  leaderboards: any[] = [];

  constructor(
    private fantasyTeamService: FantasyTeamService,
    private cdr :ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.fantasyTeamService
      .getGlobalLeaderboard()
      .subscribe((data: any) => {
        this.leaderboards = data;
        this.cdr.detectChanges();
        console.log(data);
      });
  }
}
