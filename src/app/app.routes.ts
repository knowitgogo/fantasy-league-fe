import { Routes } from '@angular/router';

import { LoginComponent } from './login/login';
import { Leaderboard } from './leaderboard/leaderboard';
import { Profile } from './profile/profile';
import { authGuard } from './guards/auth-guard';
// import { Dashboard } from './dashboard/dashboard';
// import { Tournaments } from './tournaments/tournaments';
// import { MyTeams } from './my-teams/my-teams';
// import { Matches } from './matches/matches';
// import { CreateTeam } from './create-team/create-team';
// import { Register } from './register/register';

export const routes: Routes = [
  {
    path: '',
    component: LoginComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./register/register').then((m) => m.Register),
  },

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard').then(
        (m) => m.Dashboard,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'tournaments',
    loadComponent: () =>
      import('./tournaments/tournaments').then(
        (m) => m.Tournaments,
      ),
    // canActivate: [authGuard],
  },

  {
    path: 'my-teams',
    loadComponent: () =>
      import('./my-teams/my-teams').then((m) => m.MyTeams),

    // canActivate: [authGuard],
  },
  {
    path: 'matches',
    loadComponent: () =>
      import('./matches/matches').then((m) => m.Matches),
    // canActivate: [authGuard],
  },
  {
    path: 'matches/:id',
    loadComponent: () =>
      import('./matches/matches').then((m) => m.Matches),
    // canActivate: [authGuard],
  },
  {
    path: 'create-team/:id',
    loadComponent: () =>
      import('./create-team/create-team').then(
        (m) => m.CreateTeam,
      ),
    // canActivate: [authGuard],
  },
  {
    path: 'leaderboard',
    component: Leaderboard,
  },
  {
    path: 'profile',
    component: Profile,
  },
];
