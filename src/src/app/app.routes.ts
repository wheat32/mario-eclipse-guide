import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    title: 'Super Mario Eclipse — Guide',
  },
  {
    path: 'checklist',
    loadComponent: () => import('./pages/checklist/checklist').then((m) => m.Checklist),
    title: 'Checklist — Super Mario Eclipse',
  },
  {
    path: 'guides',
    loadComponent: () => import('./pages/guides/guides').then((m) => m.Guides),
    title: 'Guides — Super Mario Eclipse',
  },
  {
    path: 'guides/:id',
    loadComponent: () =>
      import('./pages/guide-detail/guide-detail').then((m) => m.GuideDetail),
    title: 'Guide — Super Mario Eclipse',
  },
  { path: '**', redirectTo: '' },
];
