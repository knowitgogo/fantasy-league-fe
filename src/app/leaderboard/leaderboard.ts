import {
  ChangeDetectorRef,
  Component,
} from '@angular/core';

import { Navbar } from '../navbar/navbar';
import { FantasyTeamService } from '../services/fantasy-team';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-leaderboard',
  imports: [Navbar, FormsModule],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.css',
})
export class Leaderboard {
  leaderboards: any[] = [];
  currentUserId = 0;
  searchText = '';
  //pagination
  currentPage = 1;

  itemsPerPage = 10;
  constructor(
    private fantasyTeamService: FantasyTeamService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    const user = JSON.parse(
      localStorage.getItem('user') || '{}',
    );

    this.currentUserId = user.id;
    //console.log(this.currentUserId);
    this.fantasyTeamService
      .getGlobalLeaderboard()
      .subscribe((data: any) => {
        this.leaderboards = data;
        this.cdr.detectChanges();
        //console.log(data);
      });
  }

  get filteredUsers() {
    return this.leaderboards.filter((user) =>
      user.name
        .toLowerCase()
        .includes(this.searchText.toLowerCase()),
    );
  }
  get paginatedUsers() {
    const start =
      (this.currentPage - 1) * this.itemsPerPage;

    const end = start + this.itemsPerPage;

    return this.filteredUsers.slice(start, end);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
  get totalPages() {
    return Math.ceil(
      this.filteredUsers.length / this.itemsPerPage,
    );
  }
}
