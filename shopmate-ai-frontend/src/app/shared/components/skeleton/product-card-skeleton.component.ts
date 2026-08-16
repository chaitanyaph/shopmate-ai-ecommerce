import { Component } from '@angular/core';

@Component({
  selector: 'app-product-card-skeleton',
  standalone: true,
  template: `
    <div class="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div class="h-40 animate-pulse bg-zinc-100 dark:bg-zinc-800"></div>
      <div class="flex flex-col gap-3 p-4">
        <div class="h-4 w-4/5 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800"></div>
        <div class="h-3 w-2/5 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800"></div>
        <div class="h-5 w-1/3 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800"></div>
        <div class="mt-1 flex gap-2">
          <div class="h-8 flex-1 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800"></div>
          <div class="h-8 flex-1 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800"></div>
        </div>
      </div>
    </div>
  `,
})
export class ProductCardSkeletonComponent {}
