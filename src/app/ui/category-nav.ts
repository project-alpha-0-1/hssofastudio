import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { categories } from '../core/catalogue';

/** Links to every product category, shown on the products and category pages. */
@Component({
  selector: 'app-category-nav',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav aria-label="Product categories">
      <a
        routerLink="/products"
        routerLinkActive="on"
        [routerLinkActiveOptions]="{ exact: true }"
        ariaCurrentWhenActive="page"
        >All</a
      >
      @for (c of categories; track c.slug) {
        <a [routerLink]="['/', c.slug]" routerLinkActive="on" ariaCurrentWhenActive="page">{{
          c.name
        }}</a>
      }
    </nav>
  `,
  styles: `
    nav {
      display: flex;
      gap: 1.75rem;
      padding-inline: var(--edge);
      border-bottom: 1px solid var(--line);
      overflow-x: auto;
      scrollbar-width: none;
    }
    a {
      padding: 0.9rem 0 0.7rem;
      border-bottom: 3px solid transparent;
      text-decoration: none;
      white-space: nowrap;
    }
    a:hover {
      border-color: var(--line);
    }
    a.on {
      border-color: var(--brand);
      font-weight: 600;
    }
    a:focus-visible {
      outline-offset: -3px;
    }
  `,
})
export class CategoryNav {
  protected readonly categories = categories;
}
