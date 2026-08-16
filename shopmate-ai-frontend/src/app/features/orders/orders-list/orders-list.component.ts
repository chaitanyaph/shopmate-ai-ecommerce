import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Order } from '../../../core/models/order.model';
import { OrderService } from '../../../core/services/order.service';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ListRowSkeletonComponent } from '../../../shared/components/skeleton/list-row-skeleton.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-orders-list',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, StatusBadgeComponent, EmptyStateComponent, ListRowSkeletonComponent],
  templateUrl: './orders-list.component.html',
})
export class OrdersListComponent implements OnInit {
  protected readonly orderService = inject(OrderService);
  private readonly router = inject(Router);

  protected readonly cancellingId = signal<number | null>(null);
  protected readonly skeletonRange = Array.from({ length: 3 });

  ngOnInit(): void {
    this.orderService.refresh();
  }

  canCancel(order: Order): boolean {
    return order.status === 'CREATED' || order.status === 'CONFIRMED';
  }

  cancel(order: Order): void {
    this.cancellingId.set(order.id);
    this.orderService.cancelOrder(order.id).subscribe({
      complete: () => this.cancellingId.set(null),
      error: () => this.cancellingId.set(null),
    });
  }

  goToProducts(): void {
    this.router.navigate(['/products']);
  }
}
