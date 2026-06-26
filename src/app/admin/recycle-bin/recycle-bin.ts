import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecycleBin } from '../../services/recycle-bin';

@Component({
  selector: 'app-recycle-bin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recycle-bin.html',
  styleUrl: './recycle-bin.css',
})
export class AdminRecycleBinComponent {
  tournaments: any[] = [];

  matches: any[] = [];

  teams: any[] = [];

  players: any[] = [];

  users: any[] = [];

  constructor(private recycleService: RecycleBin,
    private cdr:ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.recycleService.getRecycleBin().subscribe({
      next: (response: any) => {
        this.tournaments = response.tournaments;

        this.matches = response.matches;

        this.teams = response.teams;

        this.players = response.players;

        this.users = response.users;
        this.cdr.detectChanges();
      },
    });
  }
}
