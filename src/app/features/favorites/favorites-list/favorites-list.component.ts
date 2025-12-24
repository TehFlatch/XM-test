import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FavoritesService } from '@core/services/favorites.service';
import { Photo } from '@core/models';
import { PhotoCardComponent } from '@app/shared/components/photo-card/photo-card.component';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-favorites-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule, PhotoCardComponent],
  templateUrl: './favorites-list.component.html',
  styleUrls: ['./favorites-list.component.scss']
})
export class FavoritesListComponent {
  favoritesService = inject(FavoritesService);
  private router = inject(Router);

  sortedFavorites$: Observable<Photo[]> = this.favoritesService.favorites$.pipe(
    map(favorites => [...favorites].sort((a, b) => 
      (b.addedToFavoritesAt || 0) - (a.addedToFavoritesAt || 0)
    ))
  );

  onPhotoClick(photo: Photo): void {
    this.router.navigate(['/photos', photo.id]);
  }

  trackByPhotoId(index: number, photo: Photo): string {
    return photo.id;
  }
}

