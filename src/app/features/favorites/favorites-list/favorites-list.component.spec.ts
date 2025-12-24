import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { FavoritesListComponent } from './favorites-list.component';
import { FavoritesService } from '@core/services/favorites.service';
import { Photo } from '@core/models/photo.model';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('FavoritesListComponent', () => {
  let component: FavoritesListComponent;
  let fixture: ComponentFixture<FavoritesListComponent>;
  let mockFavoritesService: any;
  let mockRouter: jasmine.SpyObj<Router>;
  let favoritesSubject: BehaviorSubject<Photo[]>;

  const mockFavorites: Photo[] = [
    {
      id: 'photo-1',
      picsumId: '101',
      url: 'https://picsum.photos/id/101/600/600',
      thumbnailUrl: 'https://picsum.photos/id/101/300/300',
      width: 300,
      height: 300,
      isFavorite: true,
      addedToFavoritesAt: Date.now() - 1000
    },
    {
      id: 'photo-2',
      picsumId: '102',
      url: 'https://picsum.photos/id/102/600/600',
      thumbnailUrl: 'https://picsum.photos/id/102/300/300',
      width: 300,
      height: 300,
      isFavorite: true,
      addedToFavoritesAt: Date.now()
    }
  ];

  beforeEach(async () => {
    favoritesSubject = new BehaviorSubject<Photo[]>(mockFavorites);
    
    mockFavoritesService = {
      favorites$: favoritesSubject.asObservable()
    };
    
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [ FavoritesListComponent ],
      providers: [
        { provide: FavoritesService, useValue: mockFavoritesService },
        { provide: Router, useValue: mockRouter }
      ],
      schemas: [ NO_ERRORS_SCHEMA ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FavoritesListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should expose sortedFavorites$ observable', (done) => {
    component.sortedFavorites$.subscribe(favorites => {
      expect(favorites.length).toBe(2);
      done();
    });
  });

  it('should sort favorites by most recently added', (done) => {
    component.sortedFavorites$.subscribe(favorites => {
      expect(favorites[0].id).toBe('photo-2');
      expect(favorites[1].id).toBe('photo-1');
      done();
    });
  });

  it('should navigate to photo detail when clicked', () => {
    const photo = mockFavorites[0];
    
    component.onPhotoClick(photo);
    
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/photos', photo.id]);
  });

  it('should track photos by id', () => {
    const photo = mockFavorites[0];
    const trackResult = component.trackByPhotoId(0, photo);
    
    expect(trackResult).toBe(photo.id);
  });
});

