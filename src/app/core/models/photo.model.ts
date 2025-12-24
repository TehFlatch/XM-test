export interface Photo {
  id: string;
  picsumId: string;
  url: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  isFavorite?: boolean;
  addedToFavoritesAt?: number;
}

