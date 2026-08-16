import { Injectable, computed, inject, signal } from '@angular/core';
import { catchError, finalize, of, tap } from 'rxjs';
import { CartItem } from '../models/cart.model';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';
import { ToastService } from './toast.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly api = inject(ApiService);
  private readonly authService = inject(AuthService);
  private readonly toast = inject(ToastService);

  readonly items = signal<CartItem[]>([]);
  readonly loading = signal(false);

  readonly itemCount = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0),
  );

  readonly subtotal = computed(() =>
    this.items().reduce((sum, item) => sum + item.price * item.quantity, 0),
  );

  refresh(): void {
    const userId = this.authService.currentUser()!.id;
    this.loading.set(true);
    this.api
      .get<CartItem[]>(`/api/cart/${userId}`)
      .pipe(
        catchError(() => of<CartItem[]>([])),
        finalize(() => this.loading.set(false)),
      )
      .subscribe((items) => this.items.set(items ?? []));
  }

  addToCart(productId: number, quantity: number, productName?: string) {
    const userId = this.authService.currentUser()!.id;
    return this.api
      .post(`/api/cart/add`, null, { userId, productId, quantity })
      .pipe(
        tap(() => {
          this.refresh();
          this.toast.success(`${productName ?? 'Item'} added to cart`);
        }),
        catchError((err) => {
          this.toast.error('Unable to add product to cart');
          throw err;
        }),
      );
  }

  updateQuantity(productId: number, quantity: number) {
    const userId = this.authService.currentUser()!.id;
    return this.api.put(`/api/cart/update`, null, { userId, productId, quantity }).pipe(
      tap(() => this.refresh()),
      catchError((err) => {
        this.toast.error('Unable to update quantity');
        throw err;
      }),
    );
  }

  removeFromCart(productId: number) {
    const userId = this.authService.currentUser()!.id;
    return this.api.delete(`/api/cart/remove`, { userId, productId }).pipe(
      tap(() => {
        this.refresh();
        this.toast.info('Item removed from cart');
      }),
      catchError((err) => {
        this.toast.error('Unable to remove product');
        throw err;
      }),
    );
  }

  clearCart() {
    const userId = this.authService.currentUser()!.id;
    return this.api.delete(`/api/cart/clear/${userId}`).pipe(
      tap(() => this.items.set([])),
      catchError((err) => {
        this.toast.error('Unable to clear cart');
        throw err;
      }),
    );
  }
}
