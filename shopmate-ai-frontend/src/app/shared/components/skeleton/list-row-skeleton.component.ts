import { Component } from '@angular/core';

@Component({
  selector: 'app-list-row-skeleton',
  standalone: true,
  template: `
    <div class="flex items-center gap-4 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
      <div class="h-14 w-14 shrink-0 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800"></div>
      <div class="flex flex-1 flex-col gap-2">
        <div class="h-4 w-1/2 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800"></div>
        <div class="h-3 w-1/3 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800"></div>
      </div>
      <div class="h-6 w-16 animate-pulse rounded-full bg-zinc-100 dark:bg-zinc-800"></div>
    </div>
  `,
})
export class ListRowSkeletonComponent {}
