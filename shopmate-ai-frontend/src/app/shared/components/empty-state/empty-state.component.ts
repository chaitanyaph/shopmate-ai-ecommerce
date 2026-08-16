import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <div
        class="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-100 to-brand-50 text-3xl dark:from-brand-900 dark:to-zinc-900"
      >
        {{ icon() }}
      </div>
      <h3 class="text-base font-semibold text-zinc-900 dark:text-zinc-50">{{ title() }}</h3>
      @if (subtitle()) {
        <p class="max-w-sm text-sm text-zinc-500 dark:text-zinc-400">{{ subtitle() }}</p>
      }
      <ng-content />
    </div>
  `,
})
export class EmptyStateComponent {
  readonly icon = input('🔍');
  readonly title = input.required<string>();
  readonly subtitle = input<string | null>(null);
}
