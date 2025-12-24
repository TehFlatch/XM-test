import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Photo } from '@core/models';
import { SkeletonComponent } from '../skeleton/skeleton.component';

@Component({
  selector: 'app-photo-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, SkeletonComponent],
  templateUrl: './photo-card.component.html',
  styleUrls: ['./photo-card.component.scss']
})
export class PhotoCardComponent {
  @Input() photo!: Photo;
  @Output() photoClick = new EventEmitter<Photo>();

  imageLoaded = false;
  imageError = false;

  onPhotoClick(): void {
    this.photoClick.emit(this.photo);
  }

  onImageLoad(): void {
    this.imageLoaded = true;
  }

  onImageError(): void {
    this.imageError = true;
  }
}
