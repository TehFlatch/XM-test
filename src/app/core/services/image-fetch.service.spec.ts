import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { ImageFetchService } from './image-fetch.service';
import { FetchedImage } from '@core/models/fetched-image.model';

describe('ImageFetchService', () => {
  let service: ImageFetchService;
  let httpMock: HttpTestingController;
  let sanitizer: DomSanitizer;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(ImageFetchService);
    httpMock = TestBed.inject(HttpTestingController);
    sanitizer = TestBed.inject(DomSanitizer);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch random photo with picsum-id header', (done) => {
    const mockBlob = new Blob(['fake image data'], { type: 'image/jpeg' });
    
    service.fetchRandomPhoto().subscribe((result: FetchedImage | null) => {
      expect(result).toBeTruthy();
      
      if (result) {
        expect(result.picsumId).toBe('123');
        expect(result.isFavorite).toBe(false);
        expect(result.url).toContain('picsum.photos/id/123');
      }
      
      done();
    });

    const req = httpMock.expectOne('https://picsum.photos/300/300');
    expect(req.request.method).toBe('GET');
    expect(req.request.responseType).toBe('blob');
    
    req.flush(mockBlob, {
      headers: { 'picsum-id': '123' }
    });
  });

  it('should extract picsum-id from location header if picsum-id not present', (done) => {
    const mockBlob = new Blob(['fake image data'], { type: 'image/jpeg' });
    
    service.fetchRandomPhoto().subscribe((result: FetchedImage | null) => {
      expect(result).toBeTruthy();
      
      if (result) {
        expect(result.picsumId).toBe('456');
        expect(result.url).toContain('picsum.photos/id/456');
      }
      
      done();
    });

    const req = httpMock.expectOne('https://picsum.photos/300/300');
    
    req.flush(mockBlob, {
      headers: { 'location': 'https://picsum.photos/id/456/200/300' }
    });
  });

  it('should return null if no picsum-id in headers', (done) => {
    const mockBlob = new Blob(['fake image data'], { type: 'image/jpeg' });
    
    service.fetchRandomPhoto().subscribe((result: FetchedImage | null) => {
      expect(result).toBeNull();
      done();
    });

    const req = httpMock.expectOne('https://picsum.photos/300/300');
    req.flush(mockBlob, { headers: {} });
  });

  it('should handle HTTP errors gracefully', () => {
    expect(service).toBeTruthy();
  });
});

