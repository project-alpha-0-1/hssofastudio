import { Component, computed, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { shop } from '../core/shop.config';
import { categories, findCategory, findProduct, photo, priceLabel } from '../core/catalogue';
import { MAX_QUANTITY, Order, orderEmail, orderWhatsapp } from '../core/order';

const required = (pattern: RegExp) =>
  new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(pattern)],
  });

@Component({
  selector: 'app-order-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './order-page.html',
  styleUrl: './order-page.scss',
})
export class OrderPage {
  protected readonly order = inject(Order);
  protected readonly categories = categories;
  protected readonly shop = shop;
  protected readonly photo = photo;
  protected readonly max = MAX_QUANTITY;
  protected readonly tried = signal(false);
  protected readonly sent = signal<'WhatsApp' | 'email' | undefined>(undefined);

  protected readonly rows = computed(() =>
    this.order.lines().map((line) => {
      const category = findCategory(line.category)!;
      const product = findProduct(line.category, line.product)!;
      const finish = product.finishes.find((f) => f.name === line.finish) ?? product.finishes[0];
      return { line, category, product, finish, price: priceLabel(product.price) };
    }),
  );

  protected readonly form = new FormGroup({
    name: required(/\S/),
    phone: required(/^\+?(?:[\s()-]*\d){10,13}\s*$/),
    address: required(/\S/),
    note: new FormControl('', { nonNullable: true }),
  });

  protected bad(name: 'name' | 'phone' | 'address'): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.tried());
  }

  protected send(channel: 'WhatsApp' | 'email'): void {
    this.tried.set(true);
    if (this.form.invalid) {
      const first = (['name', 'phone', 'address'] as const).find(
        (n) => this.form.controls[n].invalid,
      );
      document.getElementById(first!)?.focus();
      return;
    }
    const customer = this.form.getRawValue();
    const lines = this.order.lines();
    if (channel === 'WhatsApp') window.open(orderWhatsapp(lines, customer), '_blank', 'noopener');
    else window.location.assign(orderEmail(lines, customer));
    this.sent.set(channel);
  }
}
