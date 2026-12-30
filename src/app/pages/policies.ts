import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { whatsappLink } from '../core/contact-links';
import { shop } from '../core/shop.config';

/** Describes how the shop and site work today. Add fixed terms here once the owner sets them. */
@Component({
  selector: 'app-policies',
  imports: [RouterLink],
  template: `
    <h1>Policies</h1>
    <p class="lead">
      How ordering works, what to agree with us first, and what happens to your details.
    </p>

    <section>
      <h2>Orders and prices</h2>
      <div>
        <p>
          Sending an order from this site is a request, not a purchase. We reply on WhatsApp with
          the price and delivery date, and nothing is made or charged until you agree.
        </p>
        <p>No payment is taken on this site. Agree how and when you will pay with us directly.</p>
      </div>
    </section>
    <section>
      <h2>Custom sizes</h2>
      <div>
        <p>
          We make furniture to order. Check your measurements, including doors, stairs and lifts,
          before you confirm. For curtains, send us the width and the drop.
        </p>
      </div>
    </section>
    <section>
      <h2>Colours and photos</h2>
      <div>
        <p>
          Photos are a guide. Fabric and wood vary from piece to piece, and screens show colours
          differently. Ask to see a sample if the exact shade matters.
        </p>
      </div>
    </section>
    <section>
      <h2>Delivery</h2>
      <div>
        <p>
          The delivery date and any charge depend on the piece and your address. We confirm both
          before you agree to the order.
        </p>
      </div>
    </section>
    <section>
      <h2>Cancellations, returns and warranty</h2>
      <div>
        <p>
          These depend on the piece, and on whether it is made to your size. Ask us before you
          confirm, and keep our written reply. If something arrives damaged, send us photos on
          WhatsApp as soon as you can.
        </p>
      </div>
    </section>
    <section>
      <h2>Your details</h2>
      <div>
        <p>
          Your order list is kept in your own browser. Your name, phone and address reach us only
          when you press send in WhatsApp. We do not use tracking cookies on this site.
        </p>
      </div>
    </section>

    <div class="ask">
      <a class="btn primary" [href]="whatsapp" target="_blank" rel="noopener">Ask on WhatsApp</a>
      <a class="btn" routerLink="/contact">Contact us</a>
    </div>
  `,
  styles: `
    :host {
      display: block;
      padding: clamp(2rem, 5vw, 4rem) var(--edge) 5rem;
    }
    .lead {
      max-width: 52ch;
      margin: 1rem 0 2.5rem;
      font-size: 1.2rem;
    }
    section {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
      gap: 0.75rem 3rem;
      padding: 1.75rem 0;
      border-top: 1px solid var(--line);
    }
    h2 {
      font-size: 1.5rem;
    }
    section p {
      max-width: 65ch;
    }
    section p:last-child {
      margin: 0;
    }
    .ask {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      padding-top: 1.75rem;
      border-top: 1px solid var(--line);
    }
    @media (max-width: 760px) {
      section {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class Policies {
  protected readonly whatsapp = whatsappLink(
    shop.whatsapp,
    `Hello ${shop.name}, I have a question about your policies.`,
  );
}
