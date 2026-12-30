import { computed, effect, Service, signal } from '@angular/core';
import { findCategory, findProduct } from './catalogue';
import { mailLink, whatsappLink } from './contact-links';
import { shop } from './shop.config';

export interface OrderLine {
  category: string;
  product: string;
  finish: string;
  size: string;
  quantity: number;
}

export interface Customer {
  name: string;
  phone: string;
  address: string;
  note: string;
}

const STORAGE_KEY = 'order-list';
export const MAX_QUANTITY = 99;

const sameItem = (a: OrderLine, b: OrderLine) =>
  a.category === b.category &&
  a.product === b.product &&
  a.finish === b.finish &&
  a.size === b.size;

/**
 * The customer's list. It lives in their browser only: the site has no backend, so the order
 * reaches the shop when the customer sends it from their own WhatsApp or email.
 */
@Service()
export class Order {
  readonly lines = signal<OrderLine[]>(this.load());
  readonly count = computed(() => this.lines().reduce((sum, l) => sum + l.quantity, 0));

  constructor() {
    effect(() => {
      const json = JSON.stringify(this.lines());
      try {
        localStorage.setItem(STORAGE_KEY, json);
      } catch {
        // Storage can be blocked; the list then lasts until the page is closed.
      }
    });
  }

  add(line: OrderLine): void {
    this.lines.update((lines) => {
      const at = lines.findIndex((l) => sameItem(l, line));
      if (at < 0) return [...lines, line];
      const quantity = Math.min(MAX_QUANTITY, lines[at].quantity + line.quantity);
      return lines.map((l, i) => (i === at ? { ...l, quantity } : l));
    });
  }

  setQuantity(index: number, quantity: number): void {
    const safe = Math.max(1, Math.min(MAX_QUANTITY, quantity));
    this.lines.update((lines) => lines.map((l, i) => (i === index ? { ...l, quantity: safe } : l)));
  }

  remove(index: number): void {
    this.lines.update((lines) => lines.filter((_, i) => i !== index));
  }

  clear(): void {
    this.lines.set([]);
  }

  private load(): OrderLine[] {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      // Drops anything that is no longer in the catalogue.
      return Array.isArray(saved)
        ? saved.filter((l) => l?.quantity >= 1 && !!findProduct(l.category, l.product))
        : [];
    } catch {
      return [];
    }
  }
}

export function orderMessage(lines: OrderLine[], customer?: Customer): string {
  const items = lines.map((line, i) => {
    const category = findCategory(line.category);
    const product = findProduct(line.category, line.product);
    return [
      `${i + 1}. ${product?.name} (${category?.name})`,
      `   ${category?.finishLabel}: ${line.finish}`,
      `   Size: ${line.size}`,
      `   Quantity: ${line.quantity}`,
    ].join('\n');
  });
  const from = customer && [
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Delivery address: ${customer.address}`,
    ...(customer.note ? [`Note: ${customer.note}`] : []),
  ];
  return [
    `Hello ${shop.name}, I would like to order:`,
    items.join('\n\n'),
    ...(from ? [from.join('\n')] : []),
    'Please confirm the price and delivery date.',
  ].join('\n\n');
}

export const orderWhatsapp = (lines: OrderLine[], customer?: Customer): string =>
  whatsappLink(shop.whatsapp, orderMessage(lines, customer));

export const orderEmail = (lines: OrderLine[], customer: Customer): string =>
  mailLink(shop.email, `Order from ${customer.name}`, orderMessage(lines, customer));
