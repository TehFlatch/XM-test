import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/photos/photos-list/photos-list.component').then(m => m.PhotosListComponent),
    pathMatch: 'full'
  },
  {
    path: 'favorites',
    loadComponent: () => import('./features/favorites/favorites-list/favorites-list.component').then(m => m.FavoritesListComponent)
  },
  {
    path: 'photos/:id',
    loadComponent: () => import('./features/photo-detail/photo-detail/photo-detail.component').then(m => m.PhotoDetailComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
