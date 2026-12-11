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
    path: 'content',
    loadComponent: () => import('./ionic/content/content.component').then((c) => c.ContentComponent),
  },
  {
    path: 'perfil',
    loadComponent: () => import('./perfil/perfil.page').then((m) => m.PerfilPage),
  },
  {
    path: 'cancion/:nombre',
    loadComponent: () => import('./cancion-detalle/cancion-detalle.page').then((m) => m.CancionDetallePage),
  },
];
