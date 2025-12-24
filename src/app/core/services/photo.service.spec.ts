import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { PhotoService } from './photo.service';
import { ImageFetchService } from './image-fetch.service';

describe('PhotoService', () => {
  let service: PhotoService;
  let mockImageFetchService: jasmine.SpyObj<ImageFetchService>;

  beforeEach(() => {
    mockImageFetchService = jasmine.createSpyObj('ImageFetchService', ['fetchRandomPhoto']);
    
    TestBed.configureTestingModule({
      providers: [
        PhotoService,
        { provide: ImageFetchService, useValue: mockImageFetchService }
      ]
    });
    service = TestBed.inject(PhotoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load more photos and update store', (done) => {
    const count = 5;
    const mockFetchedImage = {
      picsumId: '123',
      url: 'https://picsum.photos/id/123/300/300',
      isFavorite: false
    };
    
    mockImageFetchService.fetchRandomPhoto.and.returnValue(of(mockFetchedImage));
    
    service.loadMorePhotos(count).subscribe(() => {
      const photos = service.getPhotos();
      expect(photos).toBeTruthy();
      expect(photos.length).toBe(count);
      
      photos.forEach(photo => {
        expect(photo.id).toBeTruthy();
        expect(photo.picsumId).toBe('123');
        expect(photo.url).toContain('picsum.photos');
        expect(photo.thumbnailUrl).toContain('picsum.photos');
        expect(photo.width).toBe(300);
        expect(photo.height).toBe(300);
        expect(photo.isFavorite).toBe(false);
      });
      
      done();
    });
  });

  it('should fetch images using ImageFetchService', (done) => {
    const mockFetchedImage = {
      picsumId: '456',
      url: 'https://picsum.photos/id/456/300/300',
      isFavorite: false
    };
    
    mockImageFetchService.fetchRandomPhoto.and.returnValue(of(mockFetchedImage));
    
    service.loadMorePhotos(3).subscribe(() => {
      expect(mockImageFetchService.fetchRandomPhoto).toHaveBeenCalledTimes(3);
      done();
    });
  });

  it('should handle null results from image fetch', (done) => {
    mockImageFetchService.fetchRandomPhoto.and.returnValue(of(null));
    
    service.loadMorePhotos(5).subscribe(() => {
      const photos = service.getPhotos();
      expect(photos.length).toBe(0);
      done();
    });
  });

  it('should use default count of 12 when not specified', (done) => {
    const mockFetchedImage = {
      picsumId: '789',
      url: 'https://picsum.photos/id/789/300/300',
      isFavorite: false
    };
    
    mockImageFetchService.fetchRandomPhoto.and.returnValue(of(mockFetchedImage));
    
    service.loadMorePhotos().subscribe(() => {
      expect(mockImageFetchService.fetchRandomPhoto).toHaveBeenCalledTimes(12);
      done();
    });
  });

  it('should append new photos to existing ones', (done) => {
    const mockFetchedImage = {
      picsumId: '999',
      url: 'https://picsum.photos/id/999/300/300',
      isFavorite: false
    };
    
    mockImageFetchService.fetchRandomPhoto.and.returnValue(of(mockFetchedImage));
    
    service.loadMorePhotos(5).subscribe(() => {
      expect(service.getPhotos().length).toBe(5);
      
      service.loadMorePhotos(5).subscribe(() => {
        expect(service.getPhotos().length).toBe(10);
        done();
      });
    });
  });

  it('should emit photos through observable', (done) => {
    const mockFetchedImage = {
      picsumId: '111',
      url: 'https://picsum.photos/id/111/300/300',
      isFavorite: false
    };
    
    let emissionCount = 0;
    
    service.photos$.subscribe(photos => {
      emissionCount++;
      
      if (emissionCount === 4) {
        expect(photos.length).toBe(3);
        done();
      }
    });
    
    mockImageFetchService.fetchRandomPhoto.and.returnValue(of(mockFetchedImage));
    service.loadMorePhotos(3).subscribe();
  });

  it('should clear photos', (done) => {
    const mockFetchedImage = {
      picsumId: '888',
      url: 'https://picsum.photos/id/888/300/300',
      isFavorite: false
    };
    
    mockImageFetchService.fetchRandomPhoto.and.returnValue(of(mockFetchedImage));
    
    service.loadMorePhotos(5).subscribe(() => {
      expect(service.getPhotos().length).toBe(5);
      
      service.clearPhotos();
      expect(service.getPhotos().length).toBe(0);
      done();
    });
  });
});
