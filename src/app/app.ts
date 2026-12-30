import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { categories, findCategory } from './core/catalogue';
import { telLink, whatsappLink } from './core/contact-links';
import { Order } from './core/order';
import { shop } from './core/shop.config';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <button type="button" class="skip" (click)="main.focus()">Skip to content</button>
    <header>
      <a class="brand" routerLink="/"
        ><img src="assets/images/logo.webp" alt="" width="359" height="241" />{{ shop.name }}</a
      >
      <nav aria-label="Main">
        <a routerLink="/" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: true }">Home</a>
        <a routerLink="/products" [class.on]="inProducts()">Products</a>
        <a routerLink="/bulk-orders" routerLinkActive="on">Bulk orders</a>
        <a routerLink="/policies" routerLinkActive="on">Policies</a>
        <a routerLink="/contact" routerLinkActive="on">Contact us</a>
      </nav>
      <a class="order" routerLink="/order">
        Your order
        <span class="count">{{ order.count() }}</span>
      </a>
    </header>
    <main #main tabindex="-1"><router-outlet /></main>
    <footer>
      <div class="cols">
        <div class="about">
          <p class="brand">
            <img src="assets/images/logo.webp" alt="" width="359" height="241" />{{ shop.name }}
          </p>
          <p>
            Furniture and furnishings made to order in Bhiwandi. One piece or a bulk order, in our
            designs or yours.
          </p>
          <a class="btn line" [href]="whatsapp" target="_blank" rel="noopener"
            >Message on WhatsApp</a
          >
        </div>
        <nav aria-labelledby="foot-products">
          <h2 id="foot-products">Products</h2>
          <ul class="two">
            @for (c of categories; track c.slug) {
              <li>
                <a [routerLink]="['/', c.slug]">{{ c.name }}</a>
              </li>
            }
          </ul>
        </nav>
        <nav aria-labelledby="foot-help">
          <h2 id="foot-help">Ordering</h2>
          <ul>
            <li><a routerLink="/bulk-orders">Bulk orders</a></li>
            <li><a routerLink="/bulk-orders">Custom designs</a></li>
            <li><a routerLink="/order">Your order</a></li>
            <li><a routerLink="/policies">Policies</a></li>
            <li><a routerLink="/contact">Contact us</a></li>
          </ul>
        </nav>
        <div>
          <h2>Visit us</h2>
          <p>
            @for (line of shop.addressLines; track line) {
              {{ line }}<br />
            }
            <a [href]="shop.map" target="_blank" rel="noopener">Find us on Google</a>
          </p>
          <p>{{ shop.hours }}</p>
          <p>
            <a [href]="tel">{{ shop.phone }}</a>
            @if (shop.email) {
              <br /><a [href]="'mailto:' + shop.email">{{ shop.email }}</a>
            }
          </p>
        </div>
      </div>
      <p class="end">
        © {{ year }} {{ shop.name }}. Prices and delivery dates are confirmed on WhatsApp.
      </p>
    </footer>
  `,
  styleUrl: './app.scss',
})
export class App {
  protected readonly shop = shop;
  protected readonly order = inject(Order);
  private readonly url = toSignal(
    inject(Router).events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: '/' },
  );
  /** Category and product pages count as part of Products. */
  protected readonly inProducts = computed(() => {
    const first = this.url().split(/[/?#]/)[1] ?? '';
    return first === 'products' || !!findCategory(first);
  });
  protected readonly categories = categories;
  protected readonly year = new Date().getFullYear();
  protected readonly whatsapp = whatsappLink(
    shop.whatsapp,
    `Hello ${shop.name}, I have a question.`,
  );
  protected readonly tel = telLink(shop.phone);
}
