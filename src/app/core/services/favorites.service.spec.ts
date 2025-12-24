import { TestBed } from '@angular/core/testing';
import { FavoritesService } from './favorites.service';
import { Photo } from '@core/models/photo.model';

describe('FavoritesService', () => {
  let service: FavoritesService;
  let mockPhoto: Photo;

  beforeEach(() => {
    localStorage.clear();
    
    TestBed.configureTestingModule({});
    service = TestBed.inject(FavoritesService);
    
    mockPhoto = {
      id: 'test-photo-1',
      picsumId: '123',
      url: 'https://picsum.photos/id/123/600/600',
      thumbnailUrl: 'https://picsum.photos/id/123/300/300',
      width: 300,
      height: 300,
      isFavorite: false
    };
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with empty favorites', () => {
    const favorites = service.getFavorites();
    expect(favorites).toEqual([]);
  });

  it('should add photo to favorites', (done) => {
    service.addToFavorites(mockPhoto);
    
    service.favorites$.subscribe(favorites => {
      expect(favorites.length).toBeGreaterThan(0);
      expect(favorites[0].id).toBe(mockPhoto.id);
      expect(favorites[0].isFavorite).toBe(true);
      expect(favorites[0].addedToFavoritesAt).toBeTruthy();
      done();
    });
  });

  it('should not add duplicate favorites', () => {
    service.addToFavorites(mockPhoto);
    service.addToFavorites(mockPhoto);
    
    const favorites = service.getFavorites();
    expect(favorites.length).toBe(1);
  });

  it('should remove photo from favorites', () => {
    service.addToFavorites(mockPhoto);
    expect(service.getFavorites().length).toBe(1);
    
    service.removeFromFavorites(mockPhoto.id);
    expect(service.getFavorites().length).toBe(0);
  });

  it('should check if photo is favorite', () => {
    expect(service.isFavorite(mockPhoto.id)).toBe(false);
    
    service.addToFavorites(mockPhoto);
    expect(service.isFavorite(mockPhoto.id)).toBe(true);
    
    service.removeFromFavorites(mockPhoto.id);
    expect(service.isFavorite(mockPhoto.id)).toBe(false);
  });

  it('should get favorite by ID', () => {
    service.addToFavorites(mockPhoto);
    
    const favorite = service.getFavoriteById(mockPhoto.id);
    expect(favorite).toBeTruthy();
    expect(favorite?.id).toBe(mockPhoto.id);
  });

  it('should return undefined for non-existent favorite', () => {
    const favorite = service.getFavoriteById('non-existent-id');
    expect(favorite).toBeUndefined();
  });

  it('should clear all favorites', () => {
    service.addToFavorites(mockPhoto);
    service.addToFavorites({ ...mockPhoto, id: 'test-photo-2' });
    
    expect(service.getFavorites().length).toBe(2);
    
    service.clearAllFavorites();
    expect(service.getFavorites().length).toBe(0);
  });

  it('should persist favorites to localStorage', (done) => {
    service.addToFavorites(mockPhoto);
    
    // Give it a tick for async operations
    setTimeout(() => {
      const stored = localStorage.getItem('photo-favorites');
      expect(stored).toBeTruthy();
      
      if (stored) {
        const parsed = JSON.parse(stored);
        expect(parsed.length).toBe(1);
        expect(parsed[0].id).toBe(mockPhoto.id);
      }
      done();
    }, 10);
  });

  it('should load favorites from localStorage', () => {
    // Add to localStorage directly
    const storedFavorites = [mockPhoto];
    localStorage.setItem('photo-favorites', JSON.stringify(storedFavorites));
    
    // Create new service instance
    const newService = new FavoritesService();
    
    const favorites = newService.getFavorites();
    expect(favorites.length).toBe(1);
    expect(favorites[0].id).toBe(mockPhoto.id);
  });

  it('should emit changes through favorites$ observable', (done) => {
    let emissionCount = 0;
    
    service.favorites$.subscribe(favorites => {
      emissionCount++;
      
      if (emissionCount === 1) {
        // Initial emission (empty)
        expect(favorites.length).toBe(0);
      } else if (emissionCount === 2) {
        // After adding photo
        expect(favorites.length).toBe(1);
        done();
      }
    });
    
    // Trigger change
    setTimeout(() => {
      service.addToFavorites(mockPhoto);
    }, 10);
  });
});

