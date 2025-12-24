import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { PhotoDetailComponent } from './photo-detail.component';
import { FavoritesService } from '@core/services/favorites.service';
import { NotificationService } from '@core/services/notification.service';
import { Photo } from '@core/models/photo.model';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('PhotoDetailComponent', () => {
  let component: PhotoDetailComponent;
  let fixture: ComponentFixture<PhotoDetailComponent>;
  let mockFavoritesService: jasmine.SpyObj<FavoritesService>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockActivatedRoute: any;
  let mockNotificationService: jasmine.SpyObj<NotificationService>;

  const mockPhoto: Photo = {
    id: 'photo-1',
    picsumId: '201',
    url: 'https://picsum.photos/id/201/600/600',
    thumbnailUrl: 'https://picsum.photos/id/201/300/300',
    width: 300,
    height: 300,
    isFavorite: true
  };

  beforeEach(async () => {
    mockFavoritesService = jasmine.createSpyObj('FavoritesService', ['getFavoriteById', 'removeFromFavorites']);
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockNotificationService = jasmine.createSpyObj('NotificationService', ['show']);
    mockActivatedRoute = {
      snapshot: {
        paramMap: {
          get: jasmine.createSpy('get').and.returnValue('photo-1')
        }
      }
    };

    mockFavoritesService.getFavoriteById.and.returnValue(mockPhoto);
    mockNotificationService.show.and.returnValue(of());

    await TestBed.configureTestingModule({
      imports: [ PhotoDetailComponent ],
      providers: [
        { provide: FavoritesService, useValue: mockFavoritesService },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: NotificationService, useValue: mockNotificationService }
      ],
      schemas: [ NO_ERRORS_SCHEMA ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhotoDetailComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load photo on init', () => {
    fixture.detectChanges();
    
    expect(component.photoId).toBe('photo-1');
    expect(component.photo).toEqual(mockPhoto);
  });

  it('should navigate to favorites if no photo ID', () => {
    mockActivatedRoute.snapshot.paramMap.get.and.returnValue(null);
    
    fixture.detectChanges();
    
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/favorites']);
  });

  it('should navigate to favorites if photo not found', () => {
    mockFavoritesService.getFavoriteById.and.returnValue(undefined);
    
    fixture.detectChanges();
    
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/favorites']);
  });

  it('should remove photo from favorites and navigate back', () => {
    fixture.detectChanges();
    
    component.removeFromFavorites();
    
    expect(mockFavoritesService.removeFromFavorites).toHaveBeenCalledWith('photo-1');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/favorites']);
  });

  it('should navigate back to favorites', () => {
    component.goBack();
    
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/favorites']);
  });

  it('should set imageLoaded to true on image load', () => {
    expect(component.imageLoaded).toBe(false);
    
    component.onImageLoad();
    
    expect(component.imageLoaded).toBe(true);
  });

  it('should return 800x800 image URL for detail view', () => {
    fixture.detectChanges();
    
    const detailUrl = component.getDetailImageUrl();
    
    expect(detailUrl).toBe('https://picsum.photos/id/201/800/800');
  });

  it('should return empty string if photo is null', () => {
    component.photo = null;
    
    const detailUrl = component.getDetailImageUrl();
    
    expect(detailUrl).toBe('');
  });
});

