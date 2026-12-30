import { DOCUMENT, inject, Service } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { findCategory, findProduct } from './catalogue';
import { shop } from './shop.config';

/** Pages with nothing to find in a search: the customer's own list and the error page. */
const HIDDEN = ['order', '**'];

const ABOUT: Record<string, string> = {
  'bulk-orders': `Bulk furniture orders and custom designs from ${shop.name} in Bhiwandi, for hotels, restaurants, offices and homes.`,
  products: `Sofas, chairs, dining tables, mattresses, curtains and pillows from ${shop.name}, made to order in Bhiwandi. Order on WhatsApp.`,
  policies: `How orders, prices, custom sizes, delivery, returns and your details work at ${shop.name}.`,
  contact: `Contact ${shop.name} in Narpoli, Bhiwandi. Call or WhatsApp ${shop.phone} about prices, custom sizes and delivery.`,
};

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
      : `${shop.name} | Sofas, dining tables, mattresses and curtains in Bhiwandi`;
    const about = product?.summary ?? category?.intro;
    const description = about
      ? `${product ? `${product.name}: ` : ''}${about} Choose your colour and size, and order on WhatsApp from ${shop.name}.`
      : (ABOUT[path] ??
        `${shop.name} makes sofas, chairs, dining tables, mattresses and curtains to order in Bhiwandi. Bulk orders and custom designs welcome. Order on WhatsApp.`);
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
