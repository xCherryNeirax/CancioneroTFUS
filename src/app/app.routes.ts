import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'perfil',
    loadComponent: () => import('./perfil/perfil.page').then((m) => m.PerfilPage),
  },
  {
    path: 'cancion/:nombre',
    loadComponent: () => import('./cancion-detalle/cancion-detalle.page').then((m) => m.CancionDetallePage),
  },
  {
    path: 'busqueda',
    loadComponent: () => import('./busqueda/busqueda.page').then((m) => m.BusquedaPage),
  },
  {
    path: 'inicio',
    loadComponent: () => import('./inicio/inicio.page').then((m) => m.InicioPage),
  },
  {
    path: 'registro',
    loadComponent: () => import('./registro/registro.page').then((m) => m.RegistroPage),
  },
];
