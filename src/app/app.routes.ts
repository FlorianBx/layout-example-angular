import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login').then(c => c.Login)
  },
  {
    path: 'agenda',
    loadComponent: () => import('./agenda/agenda').then(c => c.Agenda)
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile').then(c => c.Profile)
  },
  {
    path: '**',
    redirectTo: '/not-found'
  }
];
