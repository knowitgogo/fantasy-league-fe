import {
  ChangeDetectorRef,
  Component,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TeamsService } from '../../services/teams';

@Component({
  selector: 'app-team-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team-details.html',
  styleUrl: './team-details.css',
})
export class AdminTeamDetailsComponent {
  team: any;

  constructor(
    private route: ActivatedRoute,
    private teamService: TeamsService,
    private cdr: ChangeDetectorRef,  
    private router: Router
  ) {}

  ngOnInit() {
    const id = +this.route.snapshot.params['id'];

    this.teamService.getTeam(id).subscribe({
      next: (response: any) => {
        this.team = response;
        this.cdr.detectChanges();
      },
    });
  }
  goBack() {
    this.router.navigate(['/admin/teams']);
  }
}
