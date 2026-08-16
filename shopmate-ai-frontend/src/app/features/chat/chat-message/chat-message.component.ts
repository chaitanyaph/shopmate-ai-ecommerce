import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { ChatMessage } from '../../../core/models/chat.model';
import { ProductCarouselComponent } from '../../../shared/components/product-carousel/product-carousel.component';
import { renderMarkdown } from '../../../shared/utils/markdown.util';
import { TypingIndicatorComponent } from '../typing-indicator/typing-indicator.component';

@Component({
  selector: 'app-chat-message',
  standalone: true,
  imports: [DatePipe, TypingIndicatorComponent, ProductCarouselComponent],
  templateUrl: './chat-message.component.html',
})
export class ChatMessageComponent {
  readonly message = input.required<ChatMessage>();
  readonly retry = output<void>();

  protected readonly isUser = computed(() => this.message().role === 'user');
  protected readonly html = computed(() => renderMarkdown(this.message().content));
}
