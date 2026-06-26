import { Routes } from '@angular/router';

import { LoginComponent } from './login/login';
import { roleGuard } from './guards/role-guard';
import { Leaderboard } from './leaderboard/leaderboard';
import { Profile } from './profile/profile';
import { authGuard } from './guards/auth-guard';
import { tournamentsResolver } from './resolvers/tournaments-resolver';
import { Tournaments } from './tournaments/tournaments';
import { AdminDashboardComponent } from './admin/dashboard/dashboard';
import { AdminLayoutComponent } from './admin/layout/layout';
import { AdminPlayersComponent } from './admin/players/players';
import { AdminTournamentsComponent } from './admin/tournaments/tournaments';
import { AdminTournamentDetailsComponent } from './admin/tournament-details/tournament-details';
import { AdminMatchPlayersComponent } from './admin/match-players/match-players';
import { AdminMatchScoresComponent } from './admin/match-scores/match-scores';
import { AdminMatchLeaderboardComponent } from './admin/match-leaderboard/match-leaderboard';
import { GlobalLeaderboard } from './admin/global-leaderboard/global-leaderboard';
import { AdminTeamsComponent } from './admin/teams/teams';
import { AdminTeamDetailsComponent } from './admin/team-details/team-details';
import { AdminUsersComponent } from './admin/users/users';
import { AdminRecycleBinComponent } from './admin/recycle-bin/recycle-bin';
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
  // {
  //   path: 'tournaments',
  //   loadComponent: () =>
  //     import('./tournaments/tournaments').then(
  //       (m) => m.Tournaments,
  //     ),
  //   // canActivate: [authGuard],
  // },
  {
    path: 'tournaments',

    component: Tournaments,
    canActivate: [authGuard],
    // resolve: {
    //   tournaments: tournamentsResolver,
    // },
  },
  {
    path: 'my-teams',
    loadComponent: () =>
      import('./my-teams/my-teams').then((m) => m.MyTeams),

    canActivate: [authGuard],
  },
  {
    path: 'matches',
    loadComponent: () =>
      import('./matches/matches').then((m) => m.Matches),
    canActivate: [authGuard],
  },
  {
    path: 'matches/:id',
    loadComponent: () =>
      import('./matches/matches').then((m) => m.Matches),
    canActivate: [authGuard],
  },
  {
    path: 'create-team/:id',
    loadComponent: () =>
      import('./create-team/create-team').then(
        (m) => m.CreateTeam,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'leaderboard',
    component: Leaderboard,
  },
  {
    path: 'profile',
    component: Profile,
  },

  //admin routes

  {
    path: 'admin',

    component: AdminLayoutComponent,

    canActivate: [authGuard, roleGuard],

    data: {
      role: 'admin',
    },

    children: [
      {
        path: 'dashboard',

        component: AdminDashboardComponent,
      },
      {
        path: 'players',
        component: AdminPlayersComponent,
      },
      {
        path: 'tournaments',
        component: AdminTournamentsComponent,
      },
      {
        path: 'tournaments/:id',
        component: AdminTournamentDetailsComponent,
      },
      {
        path: 'matches/:id/players',
        component: AdminMatchPlayersComponent,
      },
      {
        path: 'matches/:id/scores',
        component: AdminMatchScoresComponent,
      },
      {
        path: 'matches/:id/leaderboard',
        component: AdminMatchLeaderboardComponent,
      },
      {
        path: 'global-leaderboard',
        component: GlobalLeaderboard,
      },
      {
        path: 'teams',
        component: AdminTeamsComponent,
      },
      {
        path: 'teams/:id',
        component: AdminTeamDetailsComponent,
      },
      {
        path: 'users',
        component: AdminUsersComponent,
      },
      {
        path: 'recycle-bin',
        component: AdminRecycleBinComponent,
      },
    ],
  },
];
