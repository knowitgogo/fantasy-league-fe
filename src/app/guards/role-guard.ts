import { inject } from '@angular/core';

import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth';

export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);

  const router = inject(Router);

  const user = authService.getUser();

  const requiredRole = route.data?.['role'];

  if (user && user.role === requiredRole) {
    return true;
  }

  router.navigate(['/dashboard']);

  return false;
};
