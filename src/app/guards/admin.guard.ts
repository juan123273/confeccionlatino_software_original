// src/app/guards/admin.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const usuario = await auth.usuarioActual();
  if (!usuario) { router.navigate(['/login']); return false; }
  const rol = await auth.obtenerRol(usuario.uid);
  if (rol === 'administrador') return true;
  router.navigate(['/inicio']);
  return false;
};