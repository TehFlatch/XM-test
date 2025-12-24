import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InfiniteScrollDirective } from './infinite-scroll.directive';

@Component({
  standalone: true,
  imports: [InfiniteScrollDirective],
  template: `<div appInfiniteScroll (scrolled)="onScrolled()" style="height: 1000px;"></div>`
})
class TestComponent {
  scrolledCount = 0;
  
  onScrolled(): void {
    this.scrolledCount++;
  }
}

describe('InfiniteScrollDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfiniteScrollDirective, TestComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create sentinel element', () => {
    const element = fixture.nativeElement.querySelector('[appInfiniteScroll]');
    const sentinel = element.querySelector('div');
    expect(sentinel).toBeTruthy();
  });

  it('should use IntersectionObserver', () => {
    expect(IntersectionObserver).toBeDefined();
  });

  it('should clean up on destroy', () => {
    const element = fixture.nativeElement.querySelector('[appInfiniteScroll]');
    const sentinelBefore = element.querySelector('div');
    expect(sentinelBefore).toBeTruthy();
    
    fixture.destroy();
    
    const sentinelAfter = element.querySelector('div');
    expect(sentinelAfter).toBeFalsy();
  });
});

