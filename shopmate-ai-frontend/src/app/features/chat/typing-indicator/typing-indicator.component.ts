import { Component } from '@angular/core';

@Component({
  selector: 'app-typing-indicator',
  standalone: true,
  template: `
    <div class="flex items-center gap-2">
      <span class="text-xs font-medium text-zinc-400">AI is thinking</span>
      <span class="flex items-center gap-1">
        <span class="h-1.5 w-1.5 animate-bounce-dot rounded-full bg-brand-500" style="animation-delay: 0ms"></span>
        <span class="h-1.5 w-1.5 animate-bounce-dot rounded-full bg-brand-500" style="animation-delay: 150ms"></span>
        <span class="h-1.5 w-1.5 animate-bounce-dot rounded-full bg-brand-500" style="animation-delay: 300ms"></span>
      </span>
    </div>
  `,
})
export class TypingIndicatorComponent {}
