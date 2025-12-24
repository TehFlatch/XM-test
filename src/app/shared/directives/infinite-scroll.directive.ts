import { AfterViewInit, DestroyRef, Directive, ElementRef, EventEmitter, Input, Output, inject } from '@angular/core';

@Directive({
  selector: '[appInfiniteScroll]',
  standalone: true
})
export class InfiniteScrollDirective implements AfterViewInit {
  @Input() scrollThreshold = 100;
  @Output() scrolled = new EventEmitter<void>();

  private elementRef = inject(ElementRef);
  private destroyRef = inject(DestroyRef);
  private observer?: IntersectionObserver;
  private sentinel?: HTMLElement;

  ngAfterViewInit(): void {
    this.createSentinel();
    this.setupIntersectionObserver();
  }

  private createSentinel(): void {
    this.sentinel = document.createElement('div');
    this.sentinel.style.height = `${this.scrollThreshold}px`;
    this.sentinel.style.width = '100%';
    this.sentinel.style.pointerEvents = 'none';
    this.elementRef.nativeElement.appendChild(this.sentinel);
  }

  private setupIntersectionObserver(): void {
    if (!this.sentinel) {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.scrolled.emit();
          }
        });
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
      }
    );

    this.observer.observe(this.sentinel);

    this.destroyRef.onDestroy(() => {
      if (this.observer) {
        this.observer.disconnect();
      }
      
      if (this.sentinel) {
        this.sentinel.remove();
      }
    });
  }
}

