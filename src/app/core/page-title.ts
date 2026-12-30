import { DOCUMENT, inject, Service } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { findCategory, findProduct } from './catalogue';
import { shop } from './shop.config';

/** Pages with nothing to find in a search: the customer's own list and the error page. */
const HIDDEN = ['order', '**'];

/** Sets the title, description and other search tags from the route. */
@Service()
export class PageTitle extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(state: RouterStateSnapshot): void {
    const route = state.root.firstChild;
    const path = route?.routeConfig?.path ?? '';
    const category = findCategory(route?.params['category'] ?? '');
    const product = findProduct(category?.slug ?? '', route?.params['product'] ?? '');

    const page =
      product && category
        ? `${product.name} | ${category.name}`
        : (category?.name ?? this.buildTitle(state));
    const title = page
      ? `${page} | ${shop.name}`
      : `${shop.name} | Sofas, chairs, dining tables, mattresses and curtains`;
    const about = product?.summary ?? category?.intro;
    const description = about
      ? `${product ? `${product.name}: ` : ''}${about} See it in 3D and order on WhatsApp from ${shop.name}.`
      : path === 'contact'
        ? `Contact ${shop.name} about prices, fabric samples, custom sizes and delivery for furniture and curtains.`
        : `${shop.name} sells sofas, chairs, dining tables, mattresses, curtains and pillows. See each piece in 3D, choose the colour and order on WhatsApp.`;
    // Leaves out ?query and #fragment, so shared links all count as the same page.
    const url = this.document.location.origin + state.url.split(/[?#]/)[0];

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({
      name: 'robots',
      content: HIDDEN.includes(path) ? 'noindex, follow' : 'index, follow',
    });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.canonical(url);
  }

  private canonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.append(link);
    }
    link.href = url;
  }
}
