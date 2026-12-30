import { TestBed } from '@angular/core/testing';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';
import { PageTitle } from './page-title';

const content = (selector: string) =>
  document.head.querySelector(selector)?.getAttribute('content');

describe('search tags', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useExisting: PageTitle },
      ],
    });
  });

  it.each([
    ['/', 'index, follow'],
    ['/sofas', 'index, follow'],
    ['/sofas/aangan?from=ad', 'index, follow'],
    ['/contact', 'index, follow'],
    ['/products', 'index, follow'],
    ['/policies', 'index, follow'],
    ['/bulk-orders', 'index, follow'],
    ['/order', 'noindex, follow'],
    ['/wardrobes', 'noindex, follow'],
  ])('names the shop and sets robots at %s', async (url, robots) => {
    await RouterTestingHarness.create(url);
    expect(document.title).toContain('HS Sofa Studio');
    expect(content('meta[name="description"]')).toContain('HS Sofa Studio');
    expect(content('meta[name="robots"]')).toBe(robots);
    const links = document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
    expect(links.length).toBe(1);
    expect(links[0].href).toBe(location.origin + url.split('?')[0]);
  });
});
