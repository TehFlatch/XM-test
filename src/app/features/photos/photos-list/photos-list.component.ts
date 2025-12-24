import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PhotoService } from '@core/services/photo.service';
import { FavoritesService } from '@core/services/favorites.service';
import { NotificationService } from '@core/services/notification.service';
import { Photo } from '@core/models';
import { PhotoCardComponent } from '@app/shared/components/photo-card/photo-card.component';
import { SkeletonComponent } from '@app/shared/components/skeleton/skeleton.component';
import { InfiniteScrollDirective } from '@app/shared/directives/infinite-scroll.directive';

@Component({
  selector: 'app-photos-list',
  standalone: true,
  imports: [CommonModule, PhotoCardComponent, SkeletonComponent, InfiniteScrollDirective],
  templateUrl: './photos-list.component.html',
  styleUrls: ['./photos-list.component.scss']
})
export class PhotosListComponent implements OnInit {
  loadingCount = 0;

  photoService = inject(PhotoService);
  private favoritesService = inject(FavoritesService);
  private notificationService = inject(NotificationService);
  private destroyRef = inject(DestroyRef);

  get isLoading(): boolean {
    return this.loadingCount > 0;
  }

  get totalSkeletons(): number[] {
    return Array(this.loadingCount * 12).fill(0);
  }

  ngOnInit(): void {
    this.loadMorePhotos();
  }

  loadMorePhotos(): void {
    this.loadingCount++;
    this.photoService.loadMorePhotos(12)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.loadingCount = Math.max(0, this.loadingCount - 1));
  }

  onPhotoClick(photo: Photo): void {
    if (this.favoritesService.isFavorite(photo.id)) {
      this.notificationService.show('Photo already in favorites');
      return;
    }
    
    this.favoritesService.addToFavorites(photo);
    this.notificationService.show('Added to favorites', 'View', 3000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => window.location.href = '/favorites');
  }

  onScrolled(): void {
    this.loadMorePhotos();
  }

  trackByPhotoId(index: number, photo: Photo): string {
    return photo.id;
  }
}

