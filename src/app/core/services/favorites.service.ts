import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Photo } from '@core/models/photo.model';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private readonly STORAGE_KEY = 'photo-favorites';
  private favoritesSubject: BehaviorSubject<Photo[]>;
  public favorites$: Observable<Photo[]>;

  constructor() {
    const storedFavorites = this.loadFromStorage();
    this.favoritesSubject = new BehaviorSubject<Photo[]>(storedFavorites);
    this.favorites$ = this.favoritesSubject.asObservable();
  }

  getFavorites(): Photo[] {
    return this.favoritesSubject.value;
  }

  addToFavorites(photo: Photo): void {
    if (this.isFavorite(photo.id)) {
      return;
    }

    const updatedPhoto = { ...photo, isFavorite: true, addedToFavoritesAt: Date.now() };
    this.updateFavorites([...this.getFavorites(), updatedPhoto]);
  }

  removeFromFavorites(photoId: string): void {
    this.updateFavorites(this.getFavorites().filter(f => f.id !== photoId));
  }

  isFavorite(photoId: string): boolean {
    return this.getFavorites().some(f => f.id === photoId);
  }

  getFavoriteById(photoId: string): Photo | undefined {
    return this.getFavorites().find(f => f.id === photoId);
  }

  clearAllFavorites(): void {
    this.updateFavorites([]);
  }

  private updateFavorites(favorites: Photo[]): void {
    this.favoritesSubject.next(favorites);
    this.saveToStorage(favorites);
  }

  private loadFromStorage(): Photo[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(favorites: Photo[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(favorites));
    } catch {}
  }
}

