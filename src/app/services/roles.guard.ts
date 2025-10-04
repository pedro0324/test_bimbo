import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const RoleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const requiredRoles = route.data['role'] as string[];
  const userRole = auth.currentUser()?.role;

  if (userRole && requiredRoles.includes(userRole)) {
    console.log(`Acceso concedido. Rol: ${userRole}`);
    return true; // Acceso permitido
  }

  console.log(
    `Acceso denegado. Rol requerido: ${requiredRoles.join(
      ', '
    )}, Rol de usuario: ${userRole || 'ninguno'}`
  );
  return router.parseUrl('/login');
};
