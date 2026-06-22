import { ChangeDetectorRef, Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { ProfileService } from '../services/profile';

@Component({
  selector: 'app-profile',
  imports: [Navbar],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  profile: any = null;

  constructor(private profileService: ProfileService,
    private cdr:ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.profileService.getProfile().subscribe({
      next: (data: any) => {
        this.profile = data;
        this.cdr.detectChanges();
        console.log(data);
      },

      error: (err) => {
        console.log(err);
      },
    });
  }
}
