import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, NavigationEnd } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from './header.component';
import { Subject } from 'rxjs';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let mockRouter: any;
  let routerEventsSubject: Subject<any>;

  beforeEach(async () => {
    routerEventsSubject = new Subject();
    
    mockRouter = {
      events: routerEventsSubject.asObservable(),
      navigate: jasmine.createSpy('navigate')
    };

    await TestBed.configureTestingModule({
      imports: [
        HeaderComponent,
        MatToolbarModule,
        MatButtonModule,
        MatIconModule
      ],
      providers: [
        { provide: Router, useValue: mockRouter }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default active route as "/"', () => {
    expect(component.activeRoute).toBe('/');
  });

  it('should update active route on navigation', () => {
    const navEndEvent = new NavigationEnd(1, '/favorites', '/favorites');
    routerEventsSubject.next(navEndEvent);
    
    expect(component.activeRoute).toBe('/favorites');
  });

  it('should navigate to specified route', () => {
    component.navigateTo('/favorites');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/favorites']);
  });

  it('should check if route is active', () => {
    component.activeRoute = '/';
    expect(component.isActive('/')).toBe(true);
    expect(component.isActive('/favorites')).toBe(false);
  });
});

