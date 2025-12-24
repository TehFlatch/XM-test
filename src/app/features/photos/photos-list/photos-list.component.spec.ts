import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { BehaviorSubject, of, tap } from 'rxjs';
import { PhotosListComponent } from './photos-list.component';
import { PhotoService } from '@core/services/photo.service';
import { FavoritesService } from '@core/services/favorites.service';
import { NotificationService } from '@core/services/notification.service';
import { Photo } from '@core/models/photo.model';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('PhotosListComponent', () => {
  let component: PhotosListComponent;
  let fixture: ComponentFixture<PhotosListComponent>;
  let mockPhotoService: jasmine.SpyObj<PhotoService>;
  let mockFavoritesService: jasmine.SpyObj<FavoritesService>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockNotificationService: jasmine.SpyObj<NotificationService>;

  const mockPhotos: Photo[] = [
    {
      id: 'photo-1',
      picsumId: '301',
      url: 'https://picsum.photos/id/301/600/600',
      thumbnailUrl: 'https://picsum.photos/id/301/300/300',
      width: 300,
      height: 300,
      isFavorite: false
    },
    {
      id: 'photo-2',
      picsumId: '302',
      url: 'https://picsum.photos/id/302/600/600',
      thumbnailUrl: 'https://picsum.photos/id/302/300/300',
      width: 300,
      height: 300,
      isFavorite: false
    }
  ];

  beforeEach(async () => {
    const photosSubject = new BehaviorSubject<Photo[]>([]);
    
    mockPhotoService = jasmine.createSpyObj('PhotoService', ['loadMorePhotos', 'getPhotos'], {
      photos$: photosSubject.asObservable()
    });
    mockFavoritesService = jasmine.createSpyObj('FavoritesService', ['addToFavorites', 'isFavorite']);
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockNotificationService = jasmine.createSpyObj('NotificationService', ['show']);

    mockPhotoService.loadMorePhotos.and.returnValue(of(mockPhotos).pipe(tap(() => {
      photosSubject.next(mockPhotos);
    })));
    mockPhotoService.getPhotos.and.returnValue([]);
    mockFavoritesService.isFavorite.and.returnValue(false);
    mockNotificationService.show.and.returnValue(of());

    await TestBed.configureTestingModule({
      imports: [ PhotosListComponent ],
      providers: [
        { provide: PhotoService, useValue: mockPhotoService },
        { provide: FavoritesService, useValue: mockFavoritesService },
        { provide: Router, useValue: mockRouter },
        { provide: NotificationService, useValue: mockNotificationService }
      ],
      schemas: [ NO_ERRORS_SCHEMA ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhotosListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load photos on init', () => {
    fixture.detectChanges();
    
    expect(mockPhotoService.loadMorePhotos).toHaveBeenCalledWith(12);
  });

  it('should add photo to favorites when clicked', () => {
    const photo = mockPhotos[0];
    
    component.onPhotoClick(photo);
    
    expect(mockFavoritesService.addToFavorites).toHaveBeenCalledWith(photo);
  });

  it('should load more photos when scrolled', () => {
    fixture.detectChanges();
    mockPhotoService.loadMorePhotos.calls.reset();
    
    component.onScrolled();
    
    expect(mockPhotoService.loadMorePhotos).toHaveBeenCalled();
  });

  it('should allow loading more photos while already loading', () => {
    expect(component.loadingCount).toBe(0);
    
    component.loadingCount = 1;
    component.loadMorePhotos();
    
    expect(component.loadingCount).toBeGreaterThan(0);
    expect(mockPhotoService.loadMorePhotos).toHaveBeenCalled();
  });

  it('should track photos by id', () => {
    const photo = mockPhotos[0];
    const trackResult = component.trackByPhotoId(0, photo);
    
    expect(trackResult).toBe(photo.id);
  });
});

