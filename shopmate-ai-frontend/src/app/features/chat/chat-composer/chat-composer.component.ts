import { FormsModule } from '@angular/forms';
import { Component, ElementRef, input, output, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-chat-composer',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chat-composer.component.html',
})
export class ChatComposerComponent {
  readonly disabled = input(false);
  readonly send = output<string>();

  protected readonly text = signal('');
  private readonly textareaRef = viewChild<ElementRef<HTMLTextAreaElement>>('textarea');

  onInput(): void {
    this.autoResize();
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.submit();
    }
  }

  submit(): void {
    const value = this.text().trim();
    if (!value || this.disabled()) return;
    this.send.emit(value);
    this.text.set('');
    queueMicrotask(() => this.autoResize());
  }

  private autoResize(): void {
    const el = this.textareaRef()?.nativeElement;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }
}
