import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { categories } from './core/catalogue';
import { telLink } from './core/contact-links';
import { Order } from './core/order';
import { shop } from './core/shop.config';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <button type="button" class="skip" (click)="main.focus()">Skip to content</button>
    <header>
      <a class="brand" routerLink="/">{{ shop.name }}</a>
      <nav aria-label="Products">
        @for (c of categories; track c.slug) {
          <a [routerLink]="['/', c.slug]" routerLinkActive="on">{{ c.name }}</a>
        }
      </nav>
      <a class="order" routerLink="/order">
        Your order
        <span class="count">{{ order.count() }}</span>
      </a>
    </header>
    <main #main tabindex="-1"><router-outlet /></main>
    <footer>
      <div>
        <p class="brand">
          {{ shop.name }}
        </p>
        <p>{{ shop.tagline }}</p>
      </div>
      <p>
        @for (line of shop.addressLines; track line) {
          {{ line }}<br />
        }
      </p>
      <p>
        <a [href]="tel">{{ shop.phone }}</a><br />
        <a [href]="'mailto:' + shop.email">{{ shop.email }}</a><br />
        <a routerLink="/contact">Contact and how to order</a>
      </p>
    </footer>
  `,
  styleUrl: './app.scss',
})
export class App {
  protected readonly shop = shop;
  protected readonly categories = categories;
  protected readonly order = inject(Order);
  protected readonly tel = telLink(shop.phone);
}
