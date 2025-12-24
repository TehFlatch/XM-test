import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, merge, map, filter, tap, toArray } from 'rxjs';
import { Photo } from '@core/models/photo.model';
import { FetchedImage } from '@core/models/fetched-image.model';
import { ImageFetchService } from '@core/services/image-fetch.service';

@Injectable({
  providedIn: 'root',
})
export class PhotoService {
  private readonly DEFAULT_PHOTO_COUNT = 12;
  private readonly PHOTO_DIMENSIONS = { width: 300, height: 300 };

  private photosSubject = new BehaviorSubject<Photo[]>([]);
  public readonly photos$: Observable<Photo[]> =
    this.photosSubject.asObservable();

  private imageFetchService = inject(ImageFetchService);

  getPhotos(): Photo[] {
    return this.photosSubject.value;
  }

  loadMorePhotos(count: number = this.DEFAULT_PHOTO_COUNT): Observable<Photo[]> {
    const requests = Array.from({ length: count }, () => 
      this.imageFetchService.fetchRandomPhoto()
    );

    return merge(...requests).pipe(
      filter((result): result is FetchedImage => result !== null),
      map((result) => this.convertFetchedImageToPhoto(result)),
      tap((photo) => this.addPhotoToStore(photo)),
      toArray()
    );
  }

  clearPhotos(): void {
    this.photosSubject.next([]);
  }

  private convertFetchedImageToPhoto(result: FetchedImage): Photo {
    return {
      id: `photo-${result.picsumId}-${Date.now()}-${Math.random().toString(36)}`,
      picsumId: result.picsumId,
      url: result.url,
      thumbnailUrl: result.url,
      isFavorite: false,
      ...this.PHOTO_DIMENSIONS,
    };
  }

  private addPhotoToStore(photo: Photo): void {
    const currentPhotos = this.getPhotos();
    this.photosSubject.next([...currentPhotos, photo]);
  }
}
