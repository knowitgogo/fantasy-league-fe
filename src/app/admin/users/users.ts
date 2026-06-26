import { ChangeDetectorRef, Component } from '@angular/core';
import { UsersService } from '../../services/users';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common'

@Component({
  selector: 'app-users',
  imports: [FormsModule,DatePipe],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class AdminUsersComponent {
  constructor(private userService: UsersService,
    private cdr:ChangeDetectorRef
  ) {}
  users: any[] = [];

  searchText = '';

  currentPage = 1;

  itemsPerPage = 10;
  ngOnInit() {
    this.loadUsers();
  }
  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (response: any) => {
        this.users = response;
        this.cdr.detectChanges();
      },
    });
  }
  get filteredUsers() {
    return this.users.filter(
      (user: any) =>
        user.name
          .toLowerCase()
          .includes(this.searchText.toLowerCase()) ||
        user.email
          .toLowerCase()
          .includes(this.searchText.toLowerCase()),
    );
  }
  get paginatedUsers() {
    const start =
      (this.currentPage - 1) * this.itemsPerPage;

    return this.filteredUsers.slice(
      start,

      start + this.itemsPerPage,
    );
  }

  get totalPages() {
    return Math.ceil(
      this.filteredUsers.length / this.itemsPerPage,
    );
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }
}
