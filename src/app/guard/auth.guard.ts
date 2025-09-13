import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  //  Vérifie la connexion
  if (!auth.isLoggedIn()) {
    router.navigateByUrl('/login');
    return false;
  }

  //  Vérifie le rôle si spécifié dans la route
  const rolesAutorises = route.data?.['roles'] as string[] | undefined;
  const userRole = auth.getRole();

  if (rolesAutorises && !rolesAutorises.includes(userRole)) {
    //  accès interdit
    router.navigateByUrl('/notfound'); // ou une vraie page "Accès refusé"
    return false;
  }

  return true;
};
