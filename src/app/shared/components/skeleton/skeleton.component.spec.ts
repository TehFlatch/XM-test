import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkeletonComponent } from './skeleton.component';

describe('SkeletonComponent', () => {
  let component: SkeletonComponent;
  let fixture: ComponentFixture<SkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ SkeletonComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkeletonComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should precompute width and height on init', () => {
    component.width = 800;
    component.height = 600;
    
    component.ngOnInit();
    
    expect(component.computedWidth).toBe(800);
    expect(component.computedHeight).toBe(600);
  });

  it('should parse string width and height to numbers', () => {
    component.width = '800';
    component.height = '600';
    
    component.ngOnInit();
    
    expect(component.computedWidth).toBe(800);
    expect(component.computedHeight).toBe(600);
  });

  it('should apply computed dimensions to element', () => {
    component.width = 800;
    component.height = 600;
    
    component.ngOnInit();
    fixture.detectChanges();
    
    const element = fixture.nativeElement.querySelector('.skeleton');
    expect(element.style.width).toBe('800px');
    expect(element.style.height).toBe('600px');
  });
});

