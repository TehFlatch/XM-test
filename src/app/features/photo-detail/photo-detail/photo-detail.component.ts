import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { FavoritesService } from '@core/services/favorites.service';
import { NotificationService } from '@core/services/notification.service';
import { Photo } from '@core/models';
import { SkeletonComponent } from '@app/shared/components/skeleton/skeleton.component';

@Component({
  selector: 'app-photo-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule, MatCardModule, SkeletonComponent],
  templateUrl: './photo-detail.component.html',
  styleUrls: ['./photo-detail.component.scss']
})
export class PhotoDetailComponent implements OnInit {
  photo: Photo | null = null;
  photoId = '';
  imageLoaded = false;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private favoritesService = inject(FavoritesService);
  private notificationService = inject(NotificationService);

  ngOnInit(): void {
    this.photoId = this.route.snapshot.paramMap.get('id') || '';
    if (!this.photoId) {
      this.router.navigate(['/favorites']);
      return;
    }

    this.photo = this.favoritesService.getFavoriteById(this.photoId) || null;
    if (!this.photo) {
      this.router.navigate(['/favorites']);
    }
  }

  removeFromFavorites(): void {
    if (!this.photoId) {
      return;
    }
    
    this.favoritesService.removeFromFavorites(this.photoId);
    this.notificationService.show('Removed from favorites');
    this.router.navigate(['/favorites']);
  }

  onImageLoad(): void {
    this.imageLoaded = true;
  }

  goBack(): void {
    this.router.navigate(['/favorites']);
  }

  getDetailImageUrl(): string {
    return this.photo ? `https://picsum.photos/id/${this.photo.picsumId}/800/800` : '';
  }
}

