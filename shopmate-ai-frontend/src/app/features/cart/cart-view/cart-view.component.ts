import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, output, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CartItem } from '../../../core/models/cart.model';
import { CartService } from '../../../core/services/cart.service';
import { OrderService } from '../../../core/services/order.service';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ListRowSkeletonComponent } from '../../../shared/components/skeleton/list-row-skeleton.component';
import { gradientForProduct, iconForCategory } from '../../../shared/utils/product-visual.util';

@Component({
  selector: 'app-cart-view',
  standalone: true,
  imports: [CurrencyPipe, EmptyStateComponent, ListRowSkeletonComponent],
  templateUrl: './cart-view.component.html',
})
export class CartViewComponent implements OnInit {
  protected readonly cartService = inject(CartService);
  private readonly orderService = inject(OrderService);
  private readonly router = inject(Router);

  readonly checkoutComplete = output<void>();
  readonly browseProducts = output<void>();

  protected readonly placing = signal(false);
  protected readonly pendingProductId = signal<number | null>(null);

  protected readonly gradientFor = gradientForProduct;
  protected readonly iconFor = iconForCategory;

  ngOnInit(): void {
    this.cartService.refresh();
  }

  increment(item: CartItem): void {
    this.mutate(item.productId, () => this.cartService.updateQuantity(item.productId, item.quantity + 1));
  }

  decrement(item: CartItem): void {
    if (item.quantity <= 1) {
      this.remove(item);
      return;
    }
    this.mutate(item.productId, () => this.cartService.updateQuantity(item.productId, item.quantity - 1));
  }

  remove(item: CartItem): void {
    this.mutate(item.productId, () => this.cartService.removeFromCart(item.productId));
  }

  private mutate(productId: number, action: () => ReturnType<CartService['removeFromCart']>) {
    this.pendingProductId.set(productId);
    action().subscribe({
      complete: () => this.pendingProductId.set(null),
      error: () => this.pendingProductId.set(null),
    });
  }

  checkout(): void {
    if (this.placing() || this.cartService.items().length === 0) return;
    this.placing.set(true);
    this.orderService.createOrder().subscribe({
      next: () => {
        this.placing.set(false);
        this.cartService.refresh();
        this.checkoutComplete.emit();
        this.router.navigate(['/orders']);
      },
      error: () => this.placing.set(false),
    });
  }

  goToProducts(): void {
    this.browseProducts.emit();
    this.router.navigate(['/products']);
  }
}
