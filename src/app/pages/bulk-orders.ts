import { Component } from '@angular/core';
import { telLink, whatsappLink } from '../core/contact-links';
import { shop } from '../core/shop.config';

@Component({
  selector: 'app-bulk-orders',
  template: `
    <section class="top">
      <div>
        <h1>Bulk and custom orders</h1>
        <p>
          We take orders of many pieces at once, and make furniture to your own design. Tell us what
          you need and we will reply with a price for the whole order.
        </p>
        <div class="go">
          <a class="btn light" [href]="bulk" target="_blank" rel="noopener">Ask for a bulk price</a>
          <a class="btn line" [href]="custom" target="_blank" rel="noopener">Send us a design</a>
        </div>
      </div>
      <img
        src="assets/images/products/chaupal.webp"
        alt="A round wooden table with six matching grey chairs"
        width="1200"
        height="900"
      />
    </section>

    <section class="row">
      <h2>Who it suits</h2>
      <ul>
        <li>
          <strong>Hotels and guest houses.</strong> Sofas, mattresses and curtains that match.
        </li>
        <li><strong>Restaurants and cafes.</strong> Tables and chairs in one finish.</li>
        <li><strong>Offices.</strong> Reception sofas, chairs and tables.</li>
        <li>
          <strong>Builders and interior designers.</strong> Furniture for show flats and homes.
        </li>
        <li><strong>Families.</strong> A whole new home, ordered together.</li>
      </ul>
    </section>

    <section class="row">
      <h2>Your own design</h2>
      <div>
        <p>
          Send a photo, a sketch or a drawing. You can choose the size, the fabric, the colour, the
          wood finish and the firmness of the seat.
        </p>
        <p>Not sure about sizes? Send photos of the room with its measurements and ask us.</p>
      </div>
    </section>

    <section class="row">
      <h2>What to send us</h2>
      <ul>
        <li>The pieces you want, and how many of each</li>
        <li>Sizes, or the measurements of the room</li>
        <li>Fabric, colour or wood finish, if you have chosen</li>
        <li>The delivery area and the date you need it by</li>
      </ul>
    </section>

    <section class="last">
      <h2>Ready to talk?</h2>
      <a class="btn primary" [href]="bulk" target="_blank" rel="noopener">Message on WhatsApp</a>
      <a class="btn" [href]="tel">Call {{ shop.phone }}</a>
    </section>
  `,
  styles: `
    .top {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: center;
      background: var(--brand);
      color: #fff;
    }
    .top > div {
      padding: 2.5rem clamp(1.5rem, 4vw, 4rem) 2.5rem var(--gutter);
    }
    .top p {
      margin: 1.25rem 0 0;
      font-size: 1.15rem;
    }
    img {
      display: block;
      width: 100%;
      height: clamp(260px, 60vh, 560px);
      object-fit: cover;
    }
    .go,
    .last {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    .go {
      margin-top: 1.75rem;
    }
    .row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
      gap: 0.75rem 3rem;
      margin-inline: var(--gutter);
      padding: 2.25rem 0;
      border-bottom: 1px solid var(--line);
    }
    ul {
      margin: 0;
      padding-left: 1.1rem;
      list-style: square;
    }
    li {
      margin-bottom: 0.5rem;
    }
    li::marker {
      color: var(--accent);
    }
    .row p {
      max-width: 62ch;
    }
    .last {
      align-items: center;
      padding: 2.5rem var(--gutter) 4.5rem;
    }
    .last h2 {
      margin-right: 1.5rem;
    }
    @media (max-width: 800px) {
      .top,
      .row {
        grid-template-columns: minmax(0, 1fr);
      }
      .top > div {
        padding-right: var(--gutter);
      }
    }
  `,
})
export class BulkOrders {
  protected readonly shop = shop;
  protected readonly tel = telLink(shop.phone);
  protected readonly bulk = whatsappLink(
    shop.whatsapp,
    `Hello ${shop.name}, I would like a price for a bulk order.\n\nPieces and quantity: \nSizes: \nDelivery area: \nNeeded by: `,
  );
  protected readonly custom = whatsappLink(
    shop.whatsapp,
    `Hello ${shop.name}, I would like furniture made to my own design. I will send a photo or drawing here.\n\nPiece: \nSize: \nDelivery area: `,
  );
}
