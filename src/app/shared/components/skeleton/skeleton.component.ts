import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  standalone: true,
  templateUrl: './skeleton.component.html',
  styleUrls: ['./skeleton.component.scss']
})
export class SkeletonComponent implements OnInit {
  @Input() width?: string | number;
  @Input() height?: string | number;
  @Input() borderRadius?: string;

  computedWidth?: number;
  computedHeight?: number;

  ngOnInit(): void {
    if (this.width) {
      this.computedWidth = typeof this.width === 'string' ? parseInt(this.width, 10) : this.width;
    }
    
    if (this.height) {
      this.computedHeight = typeof this.height === 'string' ? parseInt(this.height, 10) : this.height;
    }
  }
}
