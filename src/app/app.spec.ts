import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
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

  it('shows the main tabs', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const links = [...fixture.nativeElement.querySelectorAll('header nav a')].map(
      (a) => a.textContent,
    );
    expect(links).toEqual(['Home', 'Products', 'Bulk orders', 'Policies', 'Contact us']);
  });

  it.each([
    ['/products', 'Products'],
    ['/curtains/lehar', 'Products'],
    ['/contact', 'Contact us'],
  ])('marks the right tab at %s', async (url, tab) => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    const on = [...fixture.nativeElement.querySelectorAll('header nav a.on')];
    expect(on.map((a) => a.textContent)).toEqual([tab]);
  });

  it('shows four products from every category, and all of them on the category page', async () => {
    const harness = await RouterTestingHarness.create('/products');
    const page = harness.routeNativeElement!;
    expect(page.querySelectorAll('app-category-nav a').length).toBe(7);
    expect(page.querySelectorAll('app-product-card').length).toBe(24);
    await harness.navigateByUrl('/sofas');
    expect(harness.routeNativeElement!.querySelectorAll('app-product-card').length).toBe(8);
  });

  it.each([
    ['/sofas', 'Sofas'],
    ['/curtains/lehar', 'Lehar pleated curtains'],
    ['/products', 'Our products'],
    ['/policies', 'Policies'],
    ['/bulk-orders', 'Bulk and custom orders'],
    ['/', 'Furniture for the room everyone sits in'],
    ['/contact', 'Contact us'],
    ['/order', 'Your order'],
    ['/wardrobes', 'We don’t have that page'],
    ['/sofas/lehar', 'We don’t have that page'],
  ])('shows the right page at %s', async (url, heading) => {
    const harness = await RouterTestingHarness.create(url);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(heading);
  });
});
