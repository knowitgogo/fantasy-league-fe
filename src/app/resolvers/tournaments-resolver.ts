import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

import { TournamentService }
from '../services/tournament';

export const tournamentsResolver:
ResolveFn<any> = () => {

  const tournamentService =
    inject(TournamentService);

  return tournamentService
    .getTournaments();

};