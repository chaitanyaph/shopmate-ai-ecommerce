import { Component, computed, input } from '@angular/core';
import { OrderStatus } from '../../../core/models/order.model';

const STATUS_STYLES: Record<OrderStatus, string> = {
  CREATED: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
  CONFIRMED: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  SHIPPED: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  DELIVERED: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  CANCELLED: 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300',
};

const STATUS_DOTS: Record<OrderStatus, string> = {
  CREATED: 'bg-zinc-400',
  CONFIRMED: 'bg-blue-500',
  SHIPPED: 'bg-amber-500',
  DELIVERED: 'bg-emerald-500',
  CANCELLED: 'bg-rose-500',
};

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `
    <span
      class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
      [class]="style()"
    >
      <span class="h-1.5 w-1.5 rounded-full" [class]="dot()"></span>
      {{ status() }}
    </span>
  `,
})
export class StatusBadgeComponent {
  readonly status = input.required<OrderStatus>();

  protected readonly style = computed(() => STATUS_STYLES[this.status()]);
  protected readonly dot = computed(() => STATUS_DOTS[this.status()]);
}
