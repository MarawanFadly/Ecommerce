import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { loginService } from '../auth/loginservice';

export const LoggedInGuard: CanActivateFn = (route, state) => {
  const auth = inject(loginService);
  const router = inject(Router);
  if (auth.userData.getValue() !== null) {
    
    return router.parseUrl('/home');
  } else {
    return true;
  }
};
