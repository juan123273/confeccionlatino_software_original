// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Rutas públicas
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'registro',
    loadComponent: () => import('./pages/registro/registro.component').then(m => m.RegistroComponent)
  },

  // Rutas protegidas (requieren estar logueado)
  {
    path: 'inicio',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/inicio/inicio.component').then(m => m.InicioComponent)
  },
  {
    path: 'busos-colegio',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/busos-colegio/busos-colegio.component').then(m => m.BusosColegioComponent)
  },
  {
    path: 'reserva',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/reserva/reserva.component').then(m => m.ReservaComponent)
  },
  {
    path: 'seguimiento',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/seguimiento/seguimiento.component').then(m => m.SeguimientoComponent)
  },

  // Rutas SOLO para administrador
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin/admin.component').then(m => m.AdminComponent)
  },
  {
    path: 'reporte',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/reporte/reporte.component').then(m => m.ReporteComponent)
  },

  { path: '**', redirectTo: 'login' }
];