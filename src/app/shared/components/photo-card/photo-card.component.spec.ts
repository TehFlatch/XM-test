import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { PhotoCardComponent } from './photo-card.component';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';
import { Photo } from '@core/models/photo.model';

describe('PhotoCardComponent', () => {
  let component: PhotoCardComponent;
  let fixture: ComponentFixture<PhotoCardComponent>;
  let mockPhoto: Photo;

  beforeEach(async () => {
    mockPhoto = {
      id: 'test-1',
      picsumId: '401',
      url: 'https://picsum.photos/id/401/600/600',
      thumbnailUrl: 'https://picsum.photos/id/401/300/300',
      width: 300,
      height: 300,
      isFavorite: false
    };

    await TestBed.configureTestingModule({
      imports: [
        PhotoCardComponent,
        SkeletonComponent,
        MatCardModule,
        MatIconModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhotoCardComponent);
    component = fixture.componentInstance;
    component.photo = mockPhoto;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit photoClick event when clicked', () => {
    spyOn(component.photoClick, 'emit');
    
    component.onPhotoClick();
    
    expect(component.photoClick.emit).toHaveBeenCalledWith(mockPhoto);
  });

  it('should set imageLoaded to true on image load', () => {
    expect(component.imageLoaded).toBe(false);
    
    component.onImageLoad();
    
    expect(component.imageLoaded).toBe(true);
  });

  it('should set imageError to true on image error', () => {
    expect(component.imageError).toBe(false);
    
    component.onImageError();
    
    expect(component.imageError).toBe(true);
  });
});

