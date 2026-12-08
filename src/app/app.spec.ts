import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should navigate from the home page to patient login', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    const home = fixture.nativeElement as HTMLElement;
    expect(home.querySelector('a[routerLink="/login"]')?.textContent).toContain('Patient Login');

    await router.navigateByUrl('/login');
    fixture.detectChanges();
    await fixture.whenStable();

    const login = fixture.nativeElement as HTMLElement;
    expect(login.querySelector('#login-title')?.textContent).toContain('Patient Login');
  });
});
