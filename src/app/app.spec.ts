import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
  });

  it('links to all six categories', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const links = [...fixture.nativeElement.querySelectorAll('nav a')].map((a) => a.textContent);
    expect(links).toEqual([
      'Sofas',
      'Chairs',
      'Dining tables',
      'Mattresses',
      'Curtains',
      'Pillows',
    ]);
  });

  it.each([
    ['/sofas', 'Sofas'],
    ['/curtains/lehar', 'Lehar pleated curtains'],
    ['/order', 'Your order'],
    ['/wardrobes', 'We don’t have that page'],
    ['/sofas/lehar', 'We don’t have that page'],
  ])('shows the right page at %s', async (url, heading) => {
    const harness = await RouterTestingHarness.create(url);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(heading);
  });
});
