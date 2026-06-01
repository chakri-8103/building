import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn) {
    return true;
  }

  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
};

export const authChildGuard: CanActivateChildFn = (route, state) => authGuard(route, state);

export const superAdminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isSuperAdmin || router.createUrlTree(['/dashboard']);
};

export const superAdminChildGuard: CanActivateChildFn = (route, state) => superAdminGuard(route, state);

export const clientGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isClient || router.createUrlTree(['/super-admin/dashboard']);
};

export const clientChildGuard: CanActivateChildFn = (route, state) => clientGuard(route, state);
