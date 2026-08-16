import { CurrencyPipe, DecimalPipe, NgClass } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { CartService } from '../../../core/services/cart.service';
import { ProductDetailService } from '../../../core/services/product-detail.service';
import { Product } from '../../../core/models/product.model';
import { gradientForProduct, iconForCategory } from '../../utils/product-visual.util';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, DecimalPipe, NgClass],
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent {
  private readonly cartService = inject(CartService);
  private readonly productDetail = inject(ProductDetailService);

  readonly product = input.required<Product>();
  /** Tighter card used inside chat bubbles / carousels. */
  readonly compact = input(false);

  protected readonly adding = signal(false);
  protected readonly added = signal(false);
  protected readonly imageFailed = signal(false);

  protected readonly gradient = computed(() => gradientForProduct(this.product().id));
  protected readonly icon = computed(() => iconForCategory(this.product().category, this.product().name));
  protected readonly specLine = computed(() => {
    const p = this.product();
    return [p.brand, p.category].filter(Boolean).join(' • ');
  });
  protected readonly outOfStock = computed(() => this.product().quantity === 0);

  openDetails(): void {
    this.productDetail.open(this.product());
  }

  onAddToCart(event: Event): void {
    event.stopPropagation();
    if (this.adding() || this.outOfStock()) return;
    this.adding.set(true);
    this.cartService.addToCart(this.product().id, 1, this.product().name).subscribe({
      next: () => {
        this.adding.set(false);
        this.added.set(true);
        setTimeout(() => this.added.set(false), 1800);
      },
      error: () => this.adding.set(false),
    });
  }
}
