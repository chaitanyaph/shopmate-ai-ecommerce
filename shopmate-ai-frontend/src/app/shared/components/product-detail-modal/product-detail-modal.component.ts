import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { CartService } from '../../../core/services/cart.service';
import { ProductDetailService } from '../../../core/services/product-detail.service';
import { gradientForProduct, iconForCategory } from '../../utils/product-visual.util';

@Component({
  selector: 'app-product-detail-modal',
  standalone: true,
  imports: [CurrencyPipe, NgClass],
  templateUrl: './product-detail-modal.component.html',
})
export class ProductDetailModalComponent {
  protected readonly detail = inject(ProductDetailService);
  private readonly cartService = inject(CartService);

  protected readonly adding = signal(false);
  protected readonly added = signal(false);
  protected readonly imageFailed = signal(false);

  protected readonly gradient = computed(() => {
    const p = this.detail.selected();
    return p ? gradientForProduct(p.id) : '';
  });

  protected readonly icon = computed(() => {
    const p = this.detail.selected();
    return p ? iconForCategory(p.category, p.name) : '';
  });

  constructor() {
    effect(() => {
      this.detail.selected();
      this.imageFailed.set(false);
    });
  }

  close(): void {
    this.detail.close();
  }

  addToCart(): void {
    const product = this.detail.selected();
    if (!product || this.adding()) return;
    this.adding.set(true);
    this.cartService.addToCart(product.id, 1, product.name).subscribe({
      next: () => {
        this.adding.set(false);
        this.added.set(true);
        setTimeout(() => this.added.set(false), 1800);
      },
      error: () => this.adding.set(false),
    });
  }
}
