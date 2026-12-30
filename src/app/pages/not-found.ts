import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <h1>We don’t have that page</h1>
    <p>The link may be old, or the piece may no longer be sold.</p>
    <a class="btn" routerLink="/">Back to the shop</a>
  `,
  styles: `
    :host {
      display: block;
      padding: 5rem var(--gutter);
    }
    p {
      margin: 1.25rem 0 2rem;
    }
  `,
})
export class NotFound {}
