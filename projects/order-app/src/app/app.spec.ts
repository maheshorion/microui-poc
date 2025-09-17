// projects/order-app/src/app/app.spec.ts
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('OrderApp', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    // guard for undefined with ??
    const headingText = compiled.querySelector('h1')?.textContent ?? '';
    // Adjust expected string to match the app
    expect(headingText).toContain('Welcome to order-app!');
  });
});
