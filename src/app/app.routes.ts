import { Routes } from '@angular/router';
import { Home } from './home/home';

const OLD_PATHS = [
  'cv',
  'projets',
  'experiences',
  'parcours',
  'stage/2026-PADOA',
  'stage/2024-HWM',
  'poste/ANTOL',
  'project/2026-PEPS',
  'project/2026-CDF',
  'project/2025-MaLe',
  'project/2024-SamWeight',
  'project/2024-P2E',
  'project/2023-OFC',
];

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home, title: 'Ilyas Bounoua', data: { lang: 'fr' } },
  { path: 'en', pathMatch: 'full', component: Home, title: 'Ilyas Bounoua', data: { lang: 'en' } },
  ...OLD_PATHS.flatMap((path) => [
    { path, redirectTo: '/' },
    { path: `en/${path}`, redirectTo: '/en' },
  ]),
];
