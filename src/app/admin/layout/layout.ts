import { Component } from '@angular/core';

import { RouterOutlet } from '@angular/router';

import { AdminSidebarComponent } from '../components/admin-sidebar/admin-sidebar';

import { AdminHeaderComponent } from '../components/admin-header/admin-header';

@Component({
  selector: 'app-admin-layout',
  standalone: true,

  imports: [
    RouterOutlet,
    AdminSidebarComponent,
    AdminHeaderComponent,
  ],

  templateUrl: './layout.html',

  styleUrl: './layout.css',
})
export class AdminLayoutComponent {}
