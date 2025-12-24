import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, map, catchError, of, delay, retry } from 'rxjs';
import { FetchedImage } from '@core/models/fetched-image.model';

@Injectable({
  providedIn: 'root'
})
export class ImageFetchService {
  private readonly PICSUM_API_URL = 'https://picsum.photos/300/300';
  private readonly RETRY_COUNT = 3;
  private readonly RETRY_DELAY = 300;
  private readonly API_DELAY_MIN = 200;
  private readonly API_DELAY_MAX = 300;
  
  private http = inject(HttpClient);

  fetchRandomPhoto(): Observable<FetchedImage | null> {
    const randomDelay = Math.random() * (this.API_DELAY_MAX - this.API_DELAY_MIN) + this.API_DELAY_MIN;
    
    return this.http.get<Blob>(this.PICSUM_API_URL, {
      observe: 'response',
      responseType: 'blob' as 'json'
    }).pipe(
      delay(randomDelay),
      retry({ count: this.RETRY_COUNT, delay: this.RETRY_DELAY }),
      map((response) => this.processImageResponse(response)),
      catchError(() => of(null))
    );
  }

  private processImageResponse(response: HttpResponse<Blob>): FetchedImage | null {
    const picsumId = this.extractPicsumId(response.headers);
    return picsumId ? { picsumId, url: `https://picsum.photos/id/${picsumId}/300/300`, isFavorite: false } : null;
  }

  private extractPicsumId(headers: any): string | null {
    const picsumId = headers.get('picsum-id');
    if (picsumId) {
      return picsumId;
    }

    const location = headers.get('location');
    return location?.match(/\/id\/(\d+)\//)?.[1] || null;
  }
}

