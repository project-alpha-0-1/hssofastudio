import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findCategory, findProduct, priceLabel } from '../core/catalogue';
import { MAX_QUANTITY, Order, OrderLine, orderWhatsapp } from '../core/order';
import { ModelViewer } from '../ui/model-viewer';
import { ProductCard } from '../ui/product-card';

@Component({
  selector: 'app-product-page',
  imports: [RouterLink, ModelViewer, ProductCard],
  templateUrl: './product-page.html',
  styleUrl: './product-page.scss',
})
export class ProductPage {
  readonly category = input.required<string>();
  readonly product = input.required<string>();

  protected readonly max = MAX_QUANTITY;
  private readonly order = inject(Order);

  /** The route only matches products that exist. */
  protected readonly group = computed(() => findCategory(this.category())!);
  protected readonly item = computed(() => findProduct(this.category(), this.product())!);
  protected readonly price = computed(() => priceLabel(this.item().price));
  protected readonly others = computed(() =>
    this.group()
      .products.filter((p) => p !== this.item())
      .slice(0, 3),
  );
  protected readonly canReveal = computed(() => {
    const { spec } = this.item();
    return !(spec.kind === 'curtain' && spec.style === 'tieback');
  });

  protected readonly finish = linkedSignal(() => this.item().finishes[0]);
  protected readonly size = linkedSignal(() => this.item().sizes[0]);
  protected readonly quantity = linkedSignal({ source: this.item, computation: () => 1 });
  protected readonly open = linkedSignal({ source: this.item, computation: () => false });

  private readonly line = computed<OrderLine>(() => ({
    category: this.category(),
    product: this.product(),
    finish: this.finish().name,
    size: this.size(),
    quantity: this.quantity(),
  }));
  protected readonly whatsapp = computed(() => orderWhatsapp([this.line()]));
  /** Cleared as soon as the choice changes, so the message always matches what was added. */
  protected readonly added = linkedSignal({ source: this.line, computation: () => false });

  protected add(): void {
    this.order.add(this.line());
    this.added.set(true);
  }
}
