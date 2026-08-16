import { Injectable, inject, signal } from '@angular/core';
import { catchError, finalize, of, tap } from 'rxjs';
import { Order, OrderStatus } from '../models/order.model';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';
import { ToastService } from './toast.service';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly api = inject(ApiService);
  private readonly authService = inject(AuthService);
  private readonly toast = inject(ToastService);

  readonly orders = signal<Order[]>([]);
  readonly loading = signal(false);

  refresh(): void {
    const userId = this.authService.currentUser()!.id;
    this.loading.set(true);
    this.api
      .get<Order[]>(`/api/orders/user/${userId}`)
      .pipe(
        catchError(() => of<Order[]>([])),
        finalize(() => this.loading.set(false)),
      )
      .subscribe((orders) => {
        const sorted = [...(orders ?? [])].sort(
          (a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime(),
        );
        this.orders.set(sorted);
      });
  }

  createOrder() {
    const userId = this.authService.currentUser()!.id;
    return this.api.post<Order>(`/api/orders`, null, { userId }).pipe(
      tap((order) => {
        this.orders.update((list) => [order, ...list]);
        this.toast.success('Order placed successfully');
      }),
      catchError((err) => {
        this.toast.error('Unable to place order');
        throw err;
      }),
    );
  }

  getOrder(orderId: number) {
    return this.api.get<Order>(`/api/orders/${orderId}`);
  }

  updateStatus(orderId: number, status: OrderStatus) {
    return this.api.put<Order>(`/api/orders/${orderId}/status`, null, { status }).pipe(
      tap((updated) => {
        this.orders.update((list) => list.map((o) => (o.id === orderId ? updated : o)));
      }),
    );
  }

  cancelOrder(orderId: number) {
    return this.api.delete(`/api/orders/${orderId}`).pipe(
      tap(() => {
        this.orders.update((list) =>
          list.map((o) => (o.id === orderId ? { ...o, status: 'CANCELLED' as OrderStatus } : o)),
        );
        this.toast.info('Order cancelled');
      }),
      catchError((err) => {
        this.toast.error('Unable to cancel order');
        throw err;
      }),
    );
  }
}
