import { Component } from '@angular/core';
import { telLink, whatsappLink } from '../core/contact-links';
import { shop } from '../core/shop.config';

@Component({
  selector: 'app-contact',
  template: `
    <div class="words">
      <h1>Contact us</h1>
      <p class="lead">
        Every order is confirmed by a person. Ask about prices, fabric samples, custom sizes or
        delivery to your area.
      </p>
      <div class="ways">
        <a class="btn primary" [href]="whatsapp" target="_blank" rel="noopener"
          >Message on WhatsApp</a
        >
        <a class="btn" [href]="tel">Call {{ shop.phone }}</a>
        <a class="btn" [href]="shop.map" target="_blank" rel="noopener">Find us on Google</a>
        @if (shop.email) {
          <a class="btn" [href]="'mailto:' + shop.email">Email {{ shop.email }}</a>
        }
      </div>
      <dl>
        <div>
          <dt>Visit</dt>
          <dd>
            @for (line of shop.addressLines; track line) {
              {{ line }}<br />
            }
          </dd>
        </div>
        <div>
          <dt>Hours</dt>
          <dd>{{ shop.hours }}</dd>
        </div>
        <div>
          <dt>How to order</dt>
          <dd>
            Add pieces to your order, fill in your address and send it on WhatsApp. We reply with
            the price and delivery date.
          </dd>
        </div>
      </dl>
    </div>
    <img
      src="assets/images/contact.webp"
      alt="A sitting room with a tan leather chair, plants and shelves"
      width="1600"
      height="900"
    />
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    }
    .words {
      padding: clamp(2rem, 5vw, 4rem) clamp(1.5rem, 4vw, 4rem) 4rem var(--gutter);
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
      min-height: 260px;
      object-fit: cover;
      object-position: 38% 50%;
    }
    @media (max-width: 860px) {
      :host {
        grid-template-columns: minmax(0, 1fr);
      }
      .words {
        padding-right: var(--gutter);
      }
      img {
        order: -1;
        height: 260px;
      }
    }
    .lead {
      max-width: 52ch;
      margin: 1.25rem 0 2rem;
      font-size: 1.2rem;
    }
    .ways {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    dl {
      max-width: 52rem;
      margin: 3rem 0 0;
    }
    dl div {
      display: grid;
      grid-template-columns: minmax(7rem, 1fr) 3fr;
      gap: 1rem;
      padding: 1.1rem 0;
      border-top: 1px solid var(--line);
    }
    dt {
      font: 400 1.35rem/1.2 var(--display);
    }
    dd {
      margin: 0;
    }
  `,
})
export class Contact {
  protected readonly shop = shop;
  protected readonly tel = telLink(shop.phone);
  protected readonly whatsapp = whatsappLink(
    shop.whatsapp,
    `Hello ${shop.name}, I have a question.`,
  );
}
